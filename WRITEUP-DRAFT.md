# Long-Stay Lifeline — Writeup draft (≤1,500 words, fill [REAL] after retrain)

## Problem
Shelters lose money on the pets who wait longest, yet donor attention flows to
the youngest, cutest listings. Long-Stay Lifeline reverses that: it predicts
which fresh listings will wait, shows rescuers the fixable reasons, and routes
monthly sponsor money to the longest-wait pets first.

## Approach
One screen, three steps: score → fix → sponsor. A logistic-regression model
estimates P(wait > 90 days) from listing features a rescuer controls or can
record — age, type, size, sex, vaccination/sterilisation/health completeness,
photo and video count, description length, fee, coat darkness. The app ranks
individual counterfactual fixes (more photos, a video, a fuller description,
completed health fields) by expected risk drop; age, size, sex and coat are
never suggested as fixes. A sponsor queue ranks pets longest-wait first, and
each pet gets a sponsor page (RM10/25/50 monthly) with a risk-band match
multiplier (1×/1.5×/2×). At 92% monthly retention (7.90 expected retained
months in a year), RM25 at the highest band is RM50/month effective and an
estimated RM395 matched impact over 12 months.

## Data & model
[REAL: starter dataset source, licence, n, date coverage, label =
AdoptionSpeed==4 as >90-day proxy, grouped-by-rescuer 80/20 split, held-out
AUC, calibration, older/dark-coat subgroup Brier — from
notebook/coefficients_real.json after retrain.]
Until that retrain lands, the deployed demo model is trained on 8,000 seeded
synthetic records (held-out synthetic AUC 0.714) and labelled synthetic
everywhere; no real-world accuracy is claimed for it. Coat darkness is kept
as a feature only with subgroup checks, because black/older pets are exactly
who this system exists to fund — it raises their sponsor priority, never
penalises the rescuer.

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
[REAL: starter-data limits, label proxy, missingness, fairness review.]
Synthetic demo numbers describe the generator only. The February plan:
retrain on the approved starter data, re-evaluate, publish the notebook,
refresh the demo, file by 26 Feb.
