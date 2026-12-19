# Long-Stay Lifeline — Writeup (≤1,500 words)

## Problem
Shelters lose money on the pets who wait longest, yet donor attention flows to
the youngest, cutest listings. Long-Stay Lifeline reverses that: it predicts
which fresh listings will wait, shows rescuers the fixable reasons, and routes
monthly sponsor money to the longest-wait pets first.

## Approach
One screen, three steps: score → fix → sponsor. A logistic-regression model
estimates long-wait probability from listing features — age, type, size, sex,
vaccination/sterilisation/health completeness, photo and video count,
description length, fee, coat darkness. The app ranks individual
counterfactual fixes (more photos, a video, a fuller description, completed
health fields) by expected risk drop; age, size, sex and coat are never
suggested as fixes. A sponsor queue ranks pets longest-wait first, and each
pet gets a sponsor page (RM10/25/50 monthly) with a risk-band match
multiplier (1×/1.5×/2×). At 92% monthly retention (7.90 expected retained
months in a year), RM25 at the highest band is RM50/month effective and an
estimated RM395 matched impact over 12 months.

## Data & model
Trained on the competition starter data
(`petfinder-adoption-prediction/train/train.csv`, 14,993 rows, downloaded via
the Kaggle API; nothing scraped). Label = AdoptionSpeed==4 (no adoption
within ~100 days), the closest proxy for wait > 90 days; prevalence 28.0%.
The 80/20 split is grouped by RescuerID (train 11,501 / test 3,492) so no
rescuer leaks across sides. Held-out AUC is **0.654**, Brier 0.178, ECE
0.055; mean predicted 0.297 vs observed 0.242, so the model over-predicts on
unseen rescuers — reported openly rather than recalibrated on the test set.
Subgroup Brier: older pets (≥60 months, n=131) 0.245 vs younger 0.175; dark
coat (n=2,048) 0.173 vs lighter 0.185. Coat darkness is retained only to
raise sponsor priority for overlooked pets, with those subgroup checks; it
is never a suggested fix. Fee and sterilisation associations are
negative/confounded in this data, so the app never suggests changing them.
Sample pets in the demo are fictional and labelled; the model is real.

## Impact mechanism
Monthly sustainers retain far better than one-time givers, so the product is
built around converting a moment of sympathy into a small recurring pledge
aimed at the highest-need pet. Anti-abuse by design: verified rescuer
identity, sponsor funds pooled rather than cashed out per pet, duplicate
listing checks, and auditable fund handling in a real deployment. Checkout in
this demo is a labelled sandbox — no payment details, no real donations.

## Cost
Static hosting + client-side inference: an estimated RM2 per 1,000 monthly
users (RM0 inference) versus an estimated RM500/month in pledges at 2%
conversion and RM25 average — planning assumptions, stated in the app, not
observed results. That margin is the Budget Deployment case.

## UX
English/Bahasa Melayu toggle, mobile-first, works offline after load, judges
can score any fresh listing end-to-end with no sign-up or API key.

## Limitations
The label is a proxy, not an exact 90-day wait. Starter data is historical;
shift to current listings is unmeasured. AUC 0.654 is modest and calibration
over-predicts for unseen rescuers, especially older pets. Driver drops are
model-based estimates, not causal effects. Next steps before filing: publish
the notebook on Kaggle, refresh the demo, final link checks, file by 26 Feb.
