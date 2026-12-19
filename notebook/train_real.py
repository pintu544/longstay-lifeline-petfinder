#!/usr/bin/env python3
"""Retrain Long-Stay Lifeline on legitimate Kaggle starter data.

Usage: python3 notebook/train_real.py --data-dir data/
Expects a tabular CSV (train.csv) with AdoptionSpeed (0-4) or a long-stay
label. Label = AdoptionSpeed==4 (no adoption within ~100 days), the closest
starter-data proxy for wait>90d. Never scrapes PetFinder.my; data must come
from the Kaggle competition download (rules accepted) or a licensed mirror.
Exports notebook/coefficients_real.json in the app's 14-feature order.
"""
import argparse, csv, json, math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from train import FEATURE_NAMES, sigmoid, train, auc, calibration_bins

DARK = {1:0.9,2:0.5,3:0.8,4:0.6,5:0.4,6:0.3,7:0.2}  # Color1 codes approx darkness

def find_csv(d):
    cands = sorted(Path(d).rglob('*.csv'))
    for c in cands:
        with open(c, newline='', encoding='utf-8', errors='ignore') as f:
            head = f.readline()
        if 'AdoptionSpeed' in head: return c
    raise SystemExit(f'No CSV with AdoptionSpeed under {d}; files: {[str(c) for c in cands]}')

def row_features(r):
    def num(k, default=0):
        try: return float(r.get(k) or default)
        except ValueError: return default
    desc = r.get('Description') or ''
    health = num('Health', 0)
    return [1.0,
        float(num('Type') == 2),                       # 1 dog 2 cat
        math.log1p(min(num('Age'),180))/math.log1p(180),
        float(num('MaturitySize') == 2), float(num('MaturitySize') >= 3),
        float(num('Gender') == 1),
        float(num('Vaccinated') != 1), float(num('Sterilized') != 1),
        float(health == 0 or num('Dewormed') == 3),
        min(num('PhotoAmt'),10)/10, float(num('VideoAmt') > 0),
        min(len(desc.split()),200)/200, min(num('Fee'),500)/500,
        DARK.get(int(num('Color1',7)),0.5)]

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--data-dir', default='data')
    ap.add_argument('--seed', type=int, default=20261219); a = ap.parse_args()
    path = find_csv(a.data_dir)
    with open(path, newline='', encoding='utf-8', errors='ignore') as f:
        rows = list(csv.DictReader(f))
    data = [(row_features(r), int(float(r['AdoptionSpeed'])) == 4, r) for r in rows]
    data = [(x,int(y),r) for x,y,r in data]
    # Grouped split by RescuerID when present (no rescuer leakage), else seeded shuffle
    rng = random.Random(a.seed)
    if rows and 'RescuerID' in rows[0]:
        groups = sorted({r['RescuerID'] for r in rows}); rng.shuffle(groups)
        test_g = set(groups[:int(len(groups)*0.2)])
        tr = [d for d in data if d[2]['RescuerID'] not in test_g]
        te = [d for d in data if d[2]['RescuerID'] in test_g]
        split = 'grouped by RescuerID 80/20'
    else:
        rng.shuffle(data); cut = int(len(data)*0.8); tr, te = data[:cut], data[cut:]; split='seeded shuffle 80/20'
    coef = train(tr)
    labels = [y for _,y,_ in te]
    probs = [sigmoid(sum(w*x for w,x in zip(coef,row))) for row,_,_ in te]
    def sub(pred):
        m = [(y,p) for (_,y,r),p in zip(te,probs) if pred(r)]
        return {'n':len(m),'prevalence':round(sum(y for y,_ in m)/len(m),6) if m else None,
                'brier':round(sum((p-y)**2 for y,p in m)/len(m),6) if m else None}
    out = {'sourceFile':path.name,'source':'Kaggle petfinder-ai-fur-good competition starter data (petfinder-adoption-prediction/train/train.csv), downloaded via Kaggle API 19 Dec 2026; not scraped','dataLabel':'REAL STARTER DATA — Kaggle competition train.csv; label AdoptionSpeed==4 proxy','label':'AdoptionSpeed==4 (no adoption within ~100 days)',
           'split':split,'featureNames':FEATURE_NAMES,
           'coefficients':[round(c,12) for c in coef],
           'metrics':{'auc':round(auc(labels,probs),6),'trainN':len(tr),'testN':len(te),
                      'prevalence':round(sum(labels)/len(labels),6),'meanPredicted':round(sum(probs)/len(probs),6),'brier':round(sum((p-y)**2 for p,y in zip(probs,labels))/len(labels),6),'ece':round(sum(abs(b['meanPredicted']-b['prevalence'])*b['n'] for b in calibration_bins(labels,probs) if b['n'])/len(labels),6),
                      'calibrationBins':calibration_bins(labels,probs),
                      'subgroups':{'older60Plus':sub(lambda r: float(r.get('Age') or 0)>=60),
                                   'darkCoat':sub(lambda r: int(float(r.get('Color1') or 7)) in (1,3)),'youngerUnder60':sub(lambda r: float(r.get('Age') or 0)<60),'lighterCoat':sub(lambda r: int(float(r.get('Color1') or 7)) not in (1,3))}}}
    Path('notebook/coefficients_real.json').write_text(json.dumps(out,indent=2)+'\n')
    Path('notebook/coefficients.json').write_text(json.dumps(out,indent=2)+'\n')
    print(json.dumps(out['metrics'],indent=2)); print('coefficients:',out['coefficients'])
if __name__ == '__main__': main()
