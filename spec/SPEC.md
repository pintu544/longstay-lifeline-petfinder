# SPEC — Long-Stay Lifeline (PetFinder.my AI Fur Good)
Problem: pets predicted to wait longest drain shelter food/vet budgets and get least donor attention. Route sponsor money + listing fixes to them first, convert one-time givers to monthly sustainers.
Users: rescuer (score+fix listing), donor (sponsor monthly), judge (fresh-input test).
## Requirements (rubric-mapped)
- R1 (DS30) System SHALL score a fresh listing (type, age months, size, sex, vaccinated, sterilized, health fields complete, photo count, video, description words, fee RM, colour darkness) → P(wait>90d) 0-100 + band + top fixable drivers with expected risk drop.
- R2 (DS30) Notebook SHALL generate labelled synthetic data, train logistic regression, report AUC + calibration bins + subgroup (older/dark) error, export coefficients used by app.
- R3 (Impact30) System SHALL generate a sponsor page for the scored pet with RM10/25/50 monthly options, matching multiplier by risk band, pooled-funds + verified-rescuer anti-abuse copy, sandbox checkout clearly labelled, sustainer 12-month impact estimate.
- R4 (Impact30) Sample queue SHALL rank 6 sample pets by risk so donors fund longest-wait first.
- R5 (UX20) EN/Bahasa Melayu toggle; mobile-first; one-screen flow score→fix→sponsor.
- R6 (Cost10) Cost model SHALL show hosting+inference per 1,000 users vs funds raised at stated conversion assumptions (estimates labelled).
- R7 (Writeup10) README + submission pack with honest synthetic/sandbox disclosure, demo ≤3min.
Non-functional: static, no API keys, load <1s, tests for model monotonicity/bounds/drivers/sponsor math/i18n keys.
Out of scope: real payments, accounts, scraping PetFinder.my, photo CV, filing submission.
