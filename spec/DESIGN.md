# DESIGN
Architecture: index.html + styles.css + app.js (UI) + model.js (pure scoring/sponsor/cost logic, Node-testable) + i18n in app.js. notebook/longstay_lifeline.ipynb + train.py (pure Python logistic regression on synthetic data, prints AUC/calibration, writes coefficients.json; model.js embeds same coefficients).
Data: listing object; sample pets fixtures in model.js (stable IDs).
Decisions: no framework (deploy reliability, $0 cost — Budget award); client inference; coefficients as JSON not ONNX (tiny, auditable).
Risks: synthetic≠real (label + Feb retrain plan); matching pool has no real sponsor (frame as organiser/sponsor-pool mechanism, sandbox); fairness dark/older pets (subgroup check in notebook, drivers only fixable factors in UI).
Audience design: shelter/rescuer fundraising pages — warm, photo-card, big sponsor CTA, trust badges, RM amounts, mobile-first (Malaysia donors).
