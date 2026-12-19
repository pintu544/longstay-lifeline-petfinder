# Long-Stay Lifeline

Long-Stay Lifeline is a static, Malaysia-focused fundraising demo. It estimates P(wait > 90 days) for a pet listing, suggests practical listing changes, and lets a visitor try a monthly sponsorship flow for a ranked sample pet.

## Run it

Train the deterministic synthetic model and export its coefficients:

```sh
python3 notebook/train.py
```

Run the built-in model tests:

```sh
node --test
```

Run the standalone, inlined training workflow in `notebook/longstay_lifeline.ipynb`. It mirrors the Python standard-library-only script and can also run when uploaded on its own.

Serve the page locally from the repository root:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The page has no build step, npm dependencies, external assets, or external service calls.

## Model and data honesty

Every training row and sample pet is synthetic. The generator uses a fixed seed and 8,000 generated examples. The binary training label is 1 when the synthetic outcome is a wait longer than 90 days and 0 otherwise. Logistic regression is fit with deterministic Newton/IRLS steps and small L2 regularization on a seeded 80/20 train/test split. The stated coefficients are synthetic assumptions used to create labels, not measured findings about adoption or shelter outcomes:

| Feature | Assumed log-odds coefficient |
| --- | ---: |
| Intercept | -1.40 |
| Cat | -0.15 |
| Log-scaled age in months | +2.20 |
| Medium size | +0.25 |
| Large size | +0.55 |
| Male | +0.10 |
| Not vaccinated | +0.50 |
| Not sterilized | +0.45 |
| Incomplete health fields | +0.60 |
| Photo score | -1.10 |
| Has video | -0.50 |
| Description score | -0.70 |
| Fee score | +0.80 |
| Coat darkness | +0.65 |

The trainer reports AUC, ten calibration bins, and Brier scores for older and younger pets and darker and lighter coats on the held-out synthetic examples. Coat darkness affects the synthetic score, is checked in those subgroup metrics, and is never suggested as a fix. These metrics describe recovery of the generator's synthetic labels only. They do not establish real-world predictive accuracy, calibration, fairness, or adoption outcomes. The browser model embeds the coefficients exported to `notebook/coefficients.json`; rerun the trainer and tests together if training changes.

Risk drivers are limited to listing factors a rescuer can change: photos, video, description, health details, vaccination and sterilization records, and fee. Age, size, sex, and coat darkness never appear as suggested fixes. Driver drops are individual counterfactual estimates and are not additive.

## Sponsorship disclosure

Checkout is a sandbox interaction. No payment details are requested and no real donation, match, or fund transfer takes place. The matching pool is illustrative; any future program would need verified rescuers and auditable fund handling.

## Estimated costs

The comparison is an explicit planning estimate per 1,000 monthly users: RM2 static hosting, RM0 inference because scoring runs in the visitor's browser, and RM500 estimated monthly pledges if 2% of users sponsor at an average RM25 per month. These are assumptions, not supplier quotes or observed conversion results. Sponsor impact uses estimated monthly retention of 92%, or 7.90 expected retained months in the 12-month window (the first month is counted in full); for example, a RM25 pledge at a 2× band multiplier estimates RM395.00 matched impact. At the stated conversion assumption, gross annual pledges are RM6,000 per 1,000 users before operating or matching costs.

## February retraining plan

In February, replace the synthetic training set with an approved starter dataset if one is available and permitted. Document its source, license, outcome definition, date coverage, missingness, and privacy limits first. Re-evaluate calibration and subgroup errors on a held-out real-data split, review whether each feature is appropriate, and keep the synthetic demo clearly labeled until that review supports a real-data claim. Never scrape PetFinder.my.
