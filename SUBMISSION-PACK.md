# SUBMISSION PACK — Long-Stay Lifeline (PetFinder.my AI Fur Good)

Status: built, deployed, **retrained on real Kaggle starter data 19 Dec 2026**. **Not filed.** Filing needs the owner's explicit go (deadline 28 Feb 2027; file by 26 Feb).

## Links
- Live demo: https://longstay-lifeline-petfinder.vercel.app
- Repository: https://github.com/pintu544/longstay-lifeline-petfinder
- Demo video: `demo.mp4` in repo root; also served at https://longstay-lifeline-petfinder.vercel.app/demo.mp4
- Training notebook: `notebook/longstay_lifeline.ipynb` (real-data; mirrors `notebook/train_real.py`)
- Tests: `node --test` — 12/12 passing

## What it does
1. Scores a fresh pet listing → long-wait probability, 0–100 risk score + band (high ≥0.50 / medium ≥0.25 / low).
2. Ranks fixable listing drivers (photos, video, description, health/vaccination records) with individual counterfactual risk drops. Age, size, sex, coat darkness, fee and sterilisation are never suggested as fixes (fee/sterilisation associations are negative/confounded in the data).
3. Ranks a fictional sample sponsor queue longest-wait first (real model output: 71, 60, 55, 31, 28, 19).
4. Sponsor page: RM10/25/50 monthly, risk-band match multiplier (1× / 1.5× / 2×), 92% retention → 7.90 expected retained months; RM25 at highest band = RM50/month effective, RM395.00 estimated 12-month matched impact.
5. Cost panel: RM2 hosting + RM0 inference per 1,000 monthly users vs an estimated RM500/month pledges at 2% conversion, RM25 average (assumptions labelled).
6. English / Bahasa Melayu toggle, mobile-first, fully client-side — no build step, no API keys, no external calls.

## Real-data results (19 Dec 2026)
- Source: Kaggle `petfinder-ai-fur-good` starter data, `petfinder-adoption-prediction/train/train.csv`, 14,993 rows, downloaded via Kaggle API with the fresh token (saved in Doppler as `KAGGLE_API_TOKEN`; the older `KAGGLE_API_KEY` value is dead — do not use). Account shows entered; no account-mismatch failure. Nothing scraped.
- Label: AdoptionSpeed==4 (no adoption within ~100 days), prevalence 28.0%.
- Split: 80/20 grouped by RescuerID (train 11,501 / test 3,492).
- Holdout: **AUC 0.654**, Brier 0.178, ECE 0.055, mean predicted 0.297 vs prevalence 0.242 (over-predicts on unseen rescuers).
- Subgroups (Brier): older ≥60mo 0.245 (n=131) vs younger 0.175; dark coat 0.173 (n=2,048) vs lighter 0.185.
- Coefficients: `notebook/coefficients_real.json`, embedded exactly in `model.js` (parity test).

## Honest disclosure (use verbatim in the writeup)
- Model is trained on real Kaggle starter data with a proxy label; sample pets are fictional and labelled.
- Sponsorship checkout is a sandbox. No payment details are requested; no real donation, match or fund transfer occurs.
- Costs and conversion are planning estimates, not supplier quotes or observed results.
- Driver drops are model-based counterfactual estimates, not causal effects.

## Remaining before filing
- [ ] Publish notebook on Kaggle (public) with the real-data run.
- [ ] Final writeup ≤1,500 words (`WRITEUP-DRAFT.md` is ready; ~520 words).
- [ ] Redeploy + verify every submitted link returns 200.
- [ ] **Owner go required before filing. File by 26 Feb 2027.**
