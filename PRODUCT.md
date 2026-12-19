# Product

<!-- impeccable:product-schema 1 -->

## Platform
web

## Stack
Delegated in the approved brief: static HTML/CSS/JavaScript and pure Python standard library, no npm dependencies, client-side scoring.

## Users
- Rescuers use listing scores and practical improvements to make pets easier to discover.
- Donors choose monthly sponsorships for pets with higher predicted waiting risk.
- Judges enter fresh listings and inspect the scoring, sample queue, and sandbox flow.

## Product Purpose
Long-Stay Lifeline demonstrates a way to direct listing improvements and hypothetical sponsorship attention toward pets predicted to wait longer for adoption.

## Positioning
The demo pairs a transparent, locally scored listing with fixable listing suggestions and a risk-ranked sponsor queue.

## Operating Context
The product is a static Malaysia-focused fundraising demo with RM pledge amounts, English and Bahasa Melayu content, and an offline-capable client scoring model.

## Capabilities and Constraints
The model is trained only on seeded synthetic examples generated from stated priors. Sponsorship checkout is sandbox-only; no real donation is collected. No PetFinder.my scraping, accounts, external services, or third-party assets are used. Real-data retraining is planned for February.

## Evidence on Hand
The project has written requirements and synthetic training assumptions, but no real shelter outcomes, donor data, payment integration, or validated model evidence. All demo pets and performance metrics are illustrative.

## Product Principles
- Label synthetic data and estimated costs wherever they appear.
- Keep scoring local, deterministic, and inspectable.
- Recommend listing improvements a rescuer can act on.
- Make sponsor amounts and sandbox behavior clear before action.
