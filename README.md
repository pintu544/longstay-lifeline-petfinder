# Long-Stay Lifeline

Long-Stay Lifeline is a static, Malaysia-focused fundraising demo for the PetFinder.my AI Fur Good competition. It estimates the probability a fresh listing waits a long time, suggests practical listing changes, and lets a visitor try a monthly sponsorship flow for a ranked sample pet.

**Live:** https://longstay-lifeline-petfinder.vercel.app

## Run it

Retrain on the Kaggle starter data (download `train.csv` first with the Kaggle CLI after entering the competition and accepting its rules):

```sh
kaggle competitions download petfinder-ai-fur-good -f petfinder-adoption-prediction/train/train.csv -p data
python3 notebook/train_real.py --data-dir data
node --test
python3 -m http.server 8000
```

No build step, npm dependencies, external assets, or external service calls. `notebook/longstay_lifeline.ipynb` documents the same real-data training and evaluation.

## Model and data honesty

- **Training data is real starter data**: `petfinder-adoption-prediction/train/train.csv` from the Kaggle `petfinder-ai-fur-good` competition (14,993 rows), downloaded via the Kaggle API on 19 Dec 2026. No PetFinder.my records were scraped.
- **Label proxy**: `AdoptionSpeed == 4` (no adoption within ~100 days) is the closest starter-data proxy for wait > 90 days. Overall prevalence 28.0%.
- **Model**: logistic regression (deterministic Newton/IRLS, small L2) on 14 listing features. Split is 80/20 **grouped by RescuerID** (train 11,501 / test 3,492) so no rescuer appears on both sides.
- **Held-out results**: AUC **0.654**, Brier 0.178, ECE 0.055. Mean predicted 0.297 vs observed prevalence 0.242 — the model **over-predicts on unseen rescuers**; this is reported, not hidden by test-set recalibration.
- **Subgroups (holdout Brier)**: older pets (≥60 months, n=131) 0.245 vs younger 0.175; dark coat (Color1 black/brown, n=2,048) 0.173 vs lighter 0.185.
- **Sample pets are fictional** and labelled as such; only the model is real-data trained. Ranked sample queue scores: 71, 60, 55, 31, 28, 19.
- Risk bands use the real score distribution: high ≥ 0.50, medium ≥ 0.25, low below.
- Drivers are limited to fixable listing factors with positive model-based drops (photos, video, description, health/vaccination records). Fee and sterilisation associations in this data are negative/confounded, so the app never suggests changing them. Age, size, sex and coat darkness are never suggested as fixes. Driver drops are individual counterfactual estimates, not causal effects and not additive.
- Starter data is a historical corpus; distribution shift to current listings is unmeasured. AUC 0.654 is modest — prioritisation support, not precise individual prediction.

The browser model embeds exactly the coefficients in `notebook/coefficients_real.json`; a Node test asserts parity. The earlier synthetic trainer (`notebook/train.py`) is retained for history only and is no longer used by the app.

## Sponsorship disclosure

Checkout is a sandbox interaction. No payment details are requested and no real donation, match, or fund transfer takes place. The matching pool is illustrative; any future program would need verified rescuers and auditable fund handling.

## Estimated costs

Planning estimate per 1,000 monthly users: RM2 static hosting, RM0 inference (browser scoring), RM500 estimated monthly pledges if 2% of users sponsor at RM25 average. Assumptions, not quotes or observed conversion. Sponsor impact assumes 92% monthly retention (7.90 expected retained months); RM25 at the 2× band estimates RM395.00 matched impact over 12 months.
