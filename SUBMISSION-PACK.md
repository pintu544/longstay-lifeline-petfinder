# SUBMISSION PACK — Long-Stay Lifeline (PetFinder.my AI Fur Good)

Status: built and deployed Dec 2026. **Not filed.** Filing needs the owner's explicit go (see February checklist).

## Links
- Live demo: https://longstay-lifeline-petfinder.vercel.app
- Repository: https://github.com/pintu544/longstay-lifeline-petfinder
- Demo video (80s, narrated, burned captions): `demo.mp4` in repo root; also served at https://longstay-lifeline-petfinder.vercel.app/demo.mp4
- Training notebook: `notebook/longstay_lifeline.ipynb` (standalone; mirrors `notebook/train.py`)
- Tests: `node --test` — 12/12 passing

## What it does
1. Scores a fresh pet listing → P(wait > 90 days), 0–100 risk score + band (low / elevated / highest).
2. Ranks fixable listing drivers (health details, photos, video, description, vaccination/sterilisation records, fee) with individual counterfactual risk drops. Age, size, sex and coat darkness are never suggested as fixes.
3. Ranks a sample sponsor queue longest-wait first (real model output: 95, 88, 61, 58, 57, 46).
4. Generates a sponsor page: RM10/25/50 monthly, risk-band match multiplier (1× / 1.5× / 2×), 92% retention → 7.90 expected retained months; RM25 at highest band = RM50/month effective, RM395.00 estimated 12-month matched impact.
5. Cost panel: RM2 hosting + RM0 inference per 1,000 monthly users vs an estimated RM500/month pledges at 2% conversion, RM25 average (assumptions labelled).
6. English / Bahasa Melayu toggle, mobile-first, fully client-side — no build step, no API keys, no external calls.

## Honest disclosure (use verbatim in the writeup)
- **All training data and sample pets are synthetic.** The model is logistic regression trained on 8,000 seeded synthetic records generated from stated priors (see README coefficient table). Held-out synthetic AUC is 0.714; calibration bins and older/younger, darker/lighter subgroup Brier scores describe recovery of the generator's labels only. **No real-world predictive accuracy, calibration, fairness or adoption outcome is claimed.**
- **Sponsorship checkout is a sandbox.** No payment details are requested; no real donation, match or fund transfer occurs. The matching pool is illustrative; a real program would need verified rescuers and auditable fund handling.
- **Costs and conversion are planning estimates**, not supplier quotes or observed results.
- No PetFinder.my records were scraped or used.

## Writeup outline (≤1,500 words total)
| Section | Budget | Content |
| --- | ---: | --- |
| Problem | 150w | Long-stay pets drain shelter budgets and get least donor attention; money and fixes should reach them first. |
| Approach | 250w | Score → fix → sponsor in one screen; logistic model, fixable-only drivers, risk-ranked queue, band-matched monthly sustainers. |
| Data & model | 300w | Synthetic generator + priors table, 80/20 split, AUC 0.714, calibration, subgroup checks, coat-darkness handling. Disclosure verbatim. |
| Impact mechanism | 250w | Queue ranking, match multipliers, retention math (RM25 → RM395 example), pooled-funds/verified-rescuer anti-abuse design. |
| Cost | 150w | RM2 + RM0 per 1,000 users vs RM500/month estimated pledges; assumptions stated. |
| UX | 150w | EN/BM, mobile-first, fresh-input judge flow, offline after load. |
| Limitations & February plan | 250w | Synthetic ≠ real; starter-data retrain, re-evaluation, what would change with real data. |

## February checklist
- [ ] Obtain approved starter dataset; document source, licence, outcome definition, date coverage, missingness, privacy limits. Never scrape PetFinder.my.
- [ ] Retrain on starter data; re-evaluate AUC/calibration/subgroup error on a held-out real-data split; review feature appropriateness (incl. coat darkness) before any real-data claim.
- [ ] Update coefficients in `model.js` from the retrained export; rerun `node --test` (12/12) and the trainer together.
- [ ] Publish the notebook (Kaggle) with the retrained run and honest metrics.
- [ ] Refresh demo video + screenshots if numbers change; keep ≤2:30, narration + burned captions.
- [ ] Final writeup ≤1,500 words from the outline above; disclosure verbatim.
- [ ] Redeploy, re-verify live URL + every submitted link returns 200.
- [ ] **Owner go required before filing. File by 26 Feb.**

## Update 19 Dec 2026 — starter-data attempt
- Competition slug verified: `petfinder-ai-fur-good` (Kaggle, entered solo, rules accepted).
- Kaggle API auth from this VM FAILED: stored token (`~/.kaggle/access_token` and Doppler `KAGGLE_API_KEY`, same 37-char value) returns 401 Bearer and Basic; unauthenticated download 401. Token is dead/rotated — Pintu must generate a fresh token at kaggle.com/settings/api (or OAuth `kaggle auth login` in his browser) and save to Doppler `KAGGLE_API_KEY`. Never paste in chat.
- Ready to run the moment data lands: `notebook/train_real.py` (auto-finds AdoptionSpeed CSV, label AdoptionSpeed==4, grouped-by-RescuerID split, AUC/calibration/subgroups, exports coefficients in app feature order) and `WRITEUP-DRAFT.md` (~430 words, [REAL] placeholders).
- Then: swap coefficients in model.js, update labels from synthetic to real, rerun tests, redeploy, refresh demo, publish notebook. No submission yet.
