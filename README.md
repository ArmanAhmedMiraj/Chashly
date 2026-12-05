# Chashly (চাষলি)

Bangla AI farm advisor and plant doctor for farmers in Bangladesh.
Team NeuroNex · Aethermind 2026 National Innovation Challenge · Category: Agro/Agritech · UN SDG target 2.4

**Live mockup:** add the deployed link here after publishing (GitHub Pages or Vercel).

## The problem

Farmers lose crops to diseases such as potato late blight and rice blast. They often notice late, cannot name the disease, and spray at the wrong time so rain washes the medicine off. Agriculture officers are far away and few.

## What Chashly does

1. **Plant Doctor.** Take a photo of a sick leaf and get the disease name, severity, natural steps and treatment in Bangla.
2. **Spray or wait.** Reads the rain and wind forecast and says if a spray will hold or wash off.
3. **Disease alerts.** Warns when humidity and temperature make a disease likely.
4. **What to grow and crop rotation.** Matches soil and weather to suitable crops and plans the next three seasons.
5. **Irrigation plan.** Says if the field needs water today and how much.
6. **Field map.** Shows moisture and plant health by zone.
7. **Shops and prices.** Finds nearby shops that sell the treatment needed and shows market prices.
8. **Ask Chashly.** A Bangla and English farming assistant.
9. **My scans and expert handoff.** Saves scans and lets a farmer send a case to an agriculture officer.

## Status of this repository (Round 1)

This repository holds **only the static frontend mockup and documentation**, as the Round 1 rules require.

- Plain HTML, CSS and JavaScript. No build step, no backend, no database, no API calls and no AI model.
- Every weather value, soil value, disease result, shop and price is hard-coded sample data in `data.js`.
- The Plant Doctor result is a pre-written sample case. Photos you choose stay in your browser and are not uploaded.
- Backend, database, real data sources and AI features will be written fresh in this repository from 11 December 2026, 12:00 PM, with commits from every team member.

## Planned architecture (built from 11 December)

- Frontend: this mockup, connected to live data.
- Backend: serverless API for weather, soil and market data and for account storage.
- AI: a plant-disease image classifier for common Bangladesh crops plus a retrieval-based Bangla assistant with its own farming knowledge base.
- Decision logic: spray-or-wait from the forecast, disease risk from weather, crop suitability and irrigation balance.

## Business model

Free for farmers. Revenue from agro-input shops that pay to be listed and to receive treatment-demand leads, from cooperatives and NGOs that pay for a field-officer dashboard, and from agri-input and insurance partners. 

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## AI use and third-party tools (disclosure)

- An AI coding assistant (a large language model) was used to help write the code and sample data of this mockup.
- Fonts: Anek Bangla and Hind Siliguri from Google Fonts, loaded from the Google Fonts service.
- No outside APIs, AI model APIs or open-source libraries are used in this mockup.
- Illustrations (leaf pictures) are drawn in code as SVG and are not AI-generated images.

## License

Apache License 2.0. See [LICENSE](LICENSE).
