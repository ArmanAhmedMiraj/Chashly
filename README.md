# Chashly (চাষলি)

**Bangla AI plant doctor and farm advisor for farmers in Bangladesh.**
Team NeuroNex · Aethermind 2026 National Innovation Challenge · Category: Agro/Agritech · UN SDG target 2.4

**Live mockup:** https://armanahmedmiraj.github.io/Chashly/

> **Round 1 status.** This repository contains only the static frontend mockup and documentation, as the Round 1 rules require. Every screen works in the browser on built-in sample data. Anything that needs a backend, a database, an outside service or the AI model shows a **"Not built yet"** notice. Those parts will be written fresh in this repository from 11 December 2026, 12:00 PM, and deployed in the build round.

![Chashly home screen](docs/screenshots/01-home.png)

## The problem

Farmers lose crops to diseases such as potato late blight and rice blast. They often notice late, cannot name the disease from a leaf, and spray at the wrong time so rain washes the medicine off. Agriculture officers are far away and few.

- Late blight is the main potato disease in Bangladesh, with estimated yearly yield losses of 25 to 57 percent (FAO e-Agriculture, GEOPOTATO project).
- About 45 percent of Bangladesh's workers are in agriculture (2025 labour data).
- The national Krishi Call Centre (16123) is the main free advice line and works office hours.

## What a judge can try in the mockup

Open the live link and follow this path. It takes about two minutes.

1. **Plant Doctor.** Press a sample leaf, press **Check**, read the diagnosis, then press **Save this scan**.
2. **Spray or wait.** See whether the forecast allows a spray. Change the field in the top bar and watch the verdict change.
3. **Disease alerts.** Drag the humidity and temperature sliders and watch the risk change.
4. Switch the language between **বাংলা** and **English** with the buttons at the bottom of the menu.
5. Press any button marked with a notice, such as **Use my location**. It explains what will be built later.

## Pages, one by one

### 1. Today (home)
Shows the farmer's chosen field, today's spray verdict, disease risk for the field's crop, today's watering need and a 7-day weather strip. Three sample fields (Rangpur, Jessore, Mymensingh) change every number on the site.

![Home](docs/screenshots/01-home.png)

### 2. Plant Doctor (the new main feature)
The farmer picks a crop, adds a leaf photo or a sample leaf, and presses Check. The result shows the disease name, confidence, severity, why it happens, what to look for, natural steps, treatment, and a spray-or-wait verdict from the forecast. From here the farmer can save the scan, ask an officer, or find shops that sell the treatment.

![Plant Doctor result](docs/screenshots/02-plant-doctor-result.png)

**Ask an officer** opens a request form:

![Expert request form](docs/screenshots/03-expert-request.png)

Sending shows what is not built yet:

![Not built yet notice](docs/screenshots/04-not-built-notice.png)

### 3. Spray or wait
Reads the next 24 hours of rain and wind. A spray needs about six dry hours and light wind. The page says "Spray now", "Wait, then spray at a given time", or "Do not spray in the next 24 hours".

![Spray or wait](docs/screenshots/05-spray-or-wait.png)

### 4. Disease alerts
Weather rules for potato late blight, rice blast and tomato early blight. Sliders show how temperature and humidity change the risk.

![Disease alerts](docs/screenshots/06-disease-alerts.png)

### 5. What to grow
Ranks seven crops by how well they fit the soil pH, temperature and yearly rain.

![What to grow](docs/screenshots/07-what-to-grow.png)

### 6. Crop rotation
Pick the crop grown now and get a three-season plan that changes crop family and adds a legume where it helps the soil.

![Crop rotation](docs/screenshots/08-crop-rotation.png)

### 7. Irrigation plan
Estimates the water the soil has lost since the last watering and says whether to water today.

![Irrigation plan](docs/screenshots/09-irrigation-plan.png)

### 8. Field map
Tap a zone of the sample field to see its soil moisture and plant health.

![Field map](docs/screenshots/10-field-map.png)

### 9. Shops and prices
Nearby shops that sell fungicide, sprayers, fertiliser, seed or pumps, filtered by need, plus today's sample market prices.

![Shops and prices](docs/screenshots/11-shops-and-prices.png)

### 10. Ask Chashly
A Bangla and English assistant. The mockup answers a few sample questions. Other questions show a "Not built yet" notice.

![Ask Chashly](docs/screenshots/12-ask-chashly.png)

### 11. My scans
Saved scans stay in the browser on that phone.

![My scans](docs/screenshots/13-my-scans.png)

## Bangla and mobile

Every screen works in Bangla and English, and the layout adapts to a phone.

| Home in Bangla | Plant Doctor in Bangla |
|---|---|
| ![Home in Bangla](docs/screenshots/14-home-bangla.png) | ![Plant Doctor in Bangla](docs/screenshots/15-plant-doctor-bangla.png) |

| Phone home | Phone Plant Doctor |
|---|---|
| <img src="docs/screenshots/16-mobile-home.png" width="260"> | <img src="docs/screenshots/17-mobile-plant-doctor.png" width="260"> |

## What is real and what is not built yet

| Part | In this mockup | Built from 11 December |
|---|---|---|
| Screens, navigation, Bangla and English | Working | Same |
| Spray-or-wait, disease risk, crop fit, rotation, irrigation rules | Working in the browser on sample weather and soil | Run on live forecast and soil data through the API |
| Plant Doctor diagnosis | Pre-written sample cases | Image classifier on real leaf photos |
| Photo upload | Photo is shown in the browser only, not sent or analysed | Photo analysed by the classifier |
| Bangla assistant | A few scripted answers | Assistant with a farming knowledge base |
| Use my location, SMS alerts, directions, draw boundary, satellite view | Show a "Not built yet" notice | Real location, SMS, maps and satellite data |
| Ask an officer, account backup | Show a "Not built yet" notice | Backend, database and sign-in |
| Shops and prices | Sample entries | Real shop and market data |

![Not built yet notice for location](docs/screenshots/18-not-built-gps.png)

## Business model

Free for farmers. Revenue comes from agro-input shops that pay to be listed and to receive treatment-demand leads, from cooperatives and NGOs that pay for a field-officer dashboard, and from input and insurance partners later. Prices in our deck are planning assumptions that will be tested in a pilot.

## Planned architecture (built from 11 December)

- **Frontend:** this mockup, connected to live data.
- **Backend:** serverless API for weather, soil and market data and for accounts.
- **AI:** a plant-disease image classifier for common Bangladesh crops, and a retrieval-based Bangla assistant with its own farming notes.
- **Decision logic:** spray-or-wait from the forecast, disease risk from weather, crop suitability and irrigation balance.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Project files

- `index.html`: page structure.
- `styles.css`: design.
- `data.js`: all sample data (fields, forecasts, diseases, crops, shops, prices, assistant answers).
- `app.js`: screens, language switch and in-browser rules.
- `docs/screenshots/`: the pictures used in this README.

## AI use and third-party tools (disclosure)

- An AI coding assistant (a large language model) was used to help write the code, sample data and this README.
- Fonts: Anek Bangla and Hind Siliguri from Google Fonts, loaded from the Google Fonts service.
- No outside APIs, AI model APIs or open-source libraries are used in this mockup.
- Leaf pictures are drawn in code as SVG and are not AI-generated images.
- Screenshots are taken from this mockup.

## License

Apache License 2.0. See [LICENSE](LICENSE).
