#!/usr/bin/env python3
"""Train the Long-Stay Lifeline demo model on labelled synthetic data only."""

import json
import math
import random
import time
from pathlib import Path

SEED = 20261219
N_SAMPLES = 8000
FEATURE_NAMES = [
    "intercept", "isCat", "ageLog", "isMedium", "isLarge", "isMale",
    "notVaccinated", "notSterilized", "healthIncomplete", "photoScore",
    "hasVideo", "descScore", "feeScore", "darkness",
]

# Stated priors used only as synthetic assumptions; these are not findings.
TRUE_COEFFICIENTS = [
    -1.4, -0.15, 2.2, 0.25, 0.55, 0.1, 0.5,
    0.45, 0.6, -1.1, -0.5, -0.7, 0.8, 0.65,
]


def sigmoid(value):
    if value >= 0:
        z = math.exp(-value)
        return 1 / (1 + z)
    z = math.exp(value)
    return z / (1 + z)


def features_for(pet):
    return [
        1.0,
        float(pet["type"] == "cat"),
        math.log1p(pet["ageMonths"]) / math.log1p(180),
        float(pet["size"] == "medium"),
        float(pet["size"] == "large"),
        float(pet["sex"] == "male"),
        float(not pet["vaccinated"]),
        float(not pet["sterilized"]),
        float(not pet["healthComplete"]),
        min(pet["photoCount"], 10) / 10,
        float(pet["hasVideo"]),
        min(pet["descriptionWords"], 200) / 200,
        min(pet["feeRM"], 500) / 500,
        pet["darkness"],
    ]


def generate_data(n=N_SAMPLES, seed=SEED):
    rng = random.Random(seed)
    rows = []
    for _ in range(n):
        # Shelter-style covariates: mostly young pets, with a meaningful older tail.
        age = min(180, int(rng.expovariate(1 / 30)))
        pet = {
            "type": "cat" if rng.random() < 0.54 else "dog",
            "ageMonths": age,
            "size": rng.choices(["small", "medium", "large"], [0.48, 0.34, 0.18])[0],
            "sex": "male" if rng.random() < 0.51 else "female",
            "vaccinated": rng.random() < 0.69,
            "sterilized": rng.random() < 0.57,
            "healthComplete": rng.random() < 0.63,
            "photoCount": min(15, int(rng.expovariate(1 / 4.2))),
            "hasVideo": rng.random() < 0.24,
            "descriptionWords": min(260, int(rng.expovariate(1 / 72))),
            "feeRM": min(650, int(rng.expovariate(1 / 150))),
            "darkness": rng.random(),
        }
        row = features_for(pet)
        # Outcome label is 1 for synthetic wait > 90 days, 0 otherwise.
        logit = sum(a * b for a, b in zip(row, TRUE_COEFFICIENTS))
        label = int(rng.random() < sigmoid(logit))
        rows.append((row, label, pet))
    return rows


def solve_linear(matrix, vector):
    """Solve a small dense system with partial-pivot Gaussian elimination."""
    size = len(vector)
    augmented = [list(matrix[i]) + [vector[i]] for i in range(size)]
    for column in range(size):
        pivot = max(range(column, size), key=lambda row: abs(augmented[row][column]))
        augmented[column], augmented[pivot] = augmented[pivot], augmented[column]
        divisor = augmented[column][column]
        if abs(divisor) < 1e-14:
            raise ArithmeticError("Singular logistic-regression Hessian")
        for j in range(column, size + 1):
            augmented[column][j] /= divisor
        for row in range(size):
            if row == column:
                continue
            factor = augmented[row][column]
            for j in range(column, size + 1):
                augmented[row][j] -= factor * augmented[column][j]
    return [augmented[i][size] for i in range(size)]


def train(rows, l2=0.0008, max_iterations=30, tolerance=1e-8):
    """Fit regularized logistic regression with deterministic Newton/IRLS steps."""
    weights = [0.0] * len(FEATURE_NAMES)
    size = len(rows)
    for _ in range(max_iterations):
        gradient = [0.0] * len(weights)
        hessian = [[0.0] * len(weights) for _ in weights]
        for row, label, _ in rows:
            probability = sigmoid(sum(w * x for w, x in zip(weights, row)))
            residual = probability - label
            curvature = probability * (1 - probability)
            for i, value in enumerate(row):
                gradient[i] += residual * value
                for j in range(i, len(weights)):
                    hessian[i][j] += curvature * value * row[j]
        for i in range(len(weights)):
            if i:
                gradient[i] += size * l2 * weights[i]
                hessian[i][i] += size * l2
            for j in range(i):
                hessian[i][j] = hessian[j][i]
        step = solve_linear(hessian, gradient)
        weights = [weight - delta for weight, delta in zip(weights, step)]
        if max(abs(value) for value in step) < tolerance:
            break
    return weights


def auc(labels, scores):
    positives = sum(labels)
    negatives = len(labels) - positives
    ordered = sorted(zip(scores, labels))
    rank_sum = 0.0
    i = 0
    while i < len(ordered):
        j = i + 1
        while j < len(ordered) and ordered[j][0] == ordered[i][0]:
            j += 1
        average_rank = (i + 1 + j) / 2
        rank_sum += average_rank * sum(label for _, label in ordered[i:j])
        i = j
    return (rank_sum - positives * (positives + 1) / 2) / (positives * negatives)


def calibration_bins(labels, scores, count=10):
    bins = []
    for index in range(count):
        members = [(y, p) for y, p in zip(labels, scores)
                   if min(count - 1, int(p * count)) == index]
        bins.append({
            "bin": index + 1,
            "n": len(members),
            "meanPredicted": round(sum(p for _, p in members) / len(members), 6) if members else None,
            "prevalence": round(sum(y for y, _ in members) / len(members), 6) if members else None,
        })
    return bins


def subgroup_metrics(rows, weights, predicate):
    members = [(row, label) for row, label, pet in rows if predicate(pet)]
    predictions = [sigmoid(sum(w * x for w, x in zip(weights, row))) for row, _ in members]
    labels = [label for _, label in members]
    return {
        "n": len(members),
        "prevalence": round(sum(labels) / len(labels), 6) if labels else None,
        "meanPredicted": round(sum(predictions) / len(predictions), 6) if predictions else None,
        "brier": round(sum((p - y) ** 2 for p, y in zip(predictions, labels)) / len(labels), 6) if labels else None,
    }


def main():
    started = time.perf_counter()
    rows = generate_data()
    split = int(len(rows) * 0.8)
    train_rows, test_rows = rows[:split], rows[split:]
    coefficients = train(train_rows)
    if coefficients[2] <= 0 or coefficients[9] >= 0:
        raise RuntimeError("Training failed sign constraints for ageLog/photoScore; increase data or reduce noise.")
    labels = [label for _, label, _ in test_rows]
    probabilities = [sigmoid(sum(w * x for w, x in zip(coefficients, row))) for row, _, _ in test_rows]
    older = subgroup_metrics(test_rows, coefficients, lambda pet: pet["ageMonths"] >= 60)
    younger = subgroup_metrics(test_rows, coefficients, lambda pet: pet["ageMonths"] < 60)
    dark = subgroup_metrics(test_rows, coefficients, lambda pet: pet["darkness"] >= 0.7)
    lighter = subgroup_metrics(test_rows, coefficients, lambda pet: pet["darkness"] < 0.7)
    metrics = {
        "auc": round(auc(labels, probabilities), 6),
        "calibrationBins": calibration_bins(labels, probabilities),
        "subgroups": {
            "olderPetsAge60Plus": older,
            "youngerPetsUnderAge60": younger,
            "darkCoatsDarkness70Plus": dark,
            "lighterCoatsUnderDarkness70": lighter,
        },
        "trainN": len(train_rows),
        "testN": len(test_rows),
    }
    output = {
        "featureNames": FEATURE_NAMES,
        "coefficients": [round(value, 12) for value in coefficients],
        "metrics": metrics,
        "dataLabel": "SYNTHETIC ONLY — generated from stated priors; not real shelter or adoption data.",
        "seed": SEED,
        "n": len(rows),
    }
    preferred_path = Path(__file__).with_name("coefficients.json")
    out_path = preferred_path if preferred_path.parent.exists() else Path.cwd() / "coefficients.json"
    out_path.write_text(json.dumps(output, indent=2) + "\n", encoding="utf-8")
    runtime = time.perf_counter() - started
    print("Outcome label: 1 when the synthetic pet waits more than 90 days; 0 otherwise.")
    print(f"AUC: {metrics['auc']:.6f}")
    print("Calibration bins (predicted vs observed):")
    for item in metrics["calibrationBins"]:
        print(item)
    print("Older pets (age >= 60 months):", older)
    print("Younger pets (age < 60 months):", younger)
    print("Darker coats (darkness >= 0.70):", dark)
    print("Lighter coats (darkness < 0.70):", lighter)
    print(f"Runtime: {runtime:.3f}s")
    print(f"Wrote {out_path} ({len(rows)} SYNTHETIC records; seed {SEED})")


if __name__ == "__main__":
    main()
