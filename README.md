# Chashly (চাষলি)

**Bangla AI plant doctor and farm advisor for farmers in Bangladesh.**
Team NeuroNex · Aethermind 2026 National Innovation Challenge · Category: Agro/Agritech · UN SDG target 2.4

**Live mockup:** https://armanahmedmiraj.github.io/Chashly/

> **Round 1 status.** This repository contains only the static frontend mockup and documentation, as the Round 1 rules require. Every screen works in the browser on built-in sample data. Anything that needs a backend, a database, an outside service or the AI model shows a **"Not built yet"** notice. Those parts will be written fresh in this repository from 11 December 2026, 12:00 PM, and deployed in the build round.

![Chashly landing page](docs/screenshots/01-landing-top.png)

## The problem

Farmers lose crops to diseases such as potato late blight and rice blast. They often notice late, cannot name the disease from a leaf, and spray at the wrong time so rain washes the medicine off. Agriculture officers are far away.

- Late blight is the main potato disease in Bangladesh, with estimated yearly yield losses of 25 to 57 percent (FAO e-Agriculture, GEOPOTATO project).
- About 45 percent of Bangladesh's workers are in agriculture (2025 labour data).
- The national Krishi Call Centre (16123) is the main free advice line and works office hours (ITU e-Agriculture Bangladesh).

## Try it in two minutes

1. Open the live link. Press **Open the app**.
2. **Plant Doctor.** Press a sample leaf, press **Check**, read the diagnosis, then press **Save this scan**.
3. **Spray or wait.** See if the forecast allows a spray. Change the field in the top bar and watch the verdict change.
4. **Disease alerts.** Drag the humidity and temperature sliders.
5. Switch between **বাংলা** and **English** with the language buttons.
6. Press any button with a notice, such as **My location**. It explains what will be built later.

## Design

The interface is mobile-first and Bangla-first.

- **Look:** deep paddy green, turmeric amber and a warm paper background, with Anek Bangla headings and Hind Siliguri text.
- **Readability in sunlight:** high-contrast text, large type, buttons at least 48 px tall, and icons paired with words.
- **Never colour alone:** every risk, severity and spray verdict also says its meaning in words.
- **Navigation:** the app is organised around the five questions a farmer asks, and a bottom tab bar on phones puts Today, Spray, Plant Doctor, Shops and More under the thumb.
- **Honest labels:** every sample number says it is a sample, and every unbuilt action says "Not built yet".

## Pages, one by one

### Landing page
Explains the product in one screen, with sourced numbers, a four-step flow, the five farmer questions, the disease radar idea, the officer console idea and trust promises.

![Landing: five questions](docs/screenshots/02-landing-five-questions.png)
![Landing: officers](docs/screenshots/03-landing-officers.png)

### What do I do today?

**Today** shows the spray verdict, disease risk, watering need, the next seven days and alerts.
![Today](docs/screenshots/04-today.png)

**Spray or wait** reads the next 24 hours of rain and wind. A spray needs about six dry hours and light wind.
![Spray or wait](docs/screenshots/08-spray-or-wait.png)

**Disease alerts** show weather-based risk for potato late blight, rice blast and tomato early blight.
![Disease alerts](docs/screenshots/09-disease-alerts.png)

**Hazards and rivers** list flood, storm and river-level news (sample).
![Hazards](docs/screenshots/10-hazards.png)

### What is wrong with my plant?

**Plant Doctor** is the main new feature. The farmer picks a crop, adds a leaf photo or a sample leaf and presses Check. The result shows the disease, confidence, severity, why it happens, what to look for, natural steps, treatment, a safety note and a forecast-based spray verdict.
![Plant Doctor result](docs/screenshots/05-plant-doctor-result.png)

**Ask an officer** opens a request form, and sending shows what is not built yet.
![Ask an officer](docs/screenshots/06-ask-officer-form.png)
![Not built yet notice](docs/screenshots/07-not-built-notice.png)

**My scans** keep saved results in the browser.
![My scans](docs/screenshots/11-my-scans.png)

**Disease Radar** shows scan counts by union with no names (sample).
![Disease Radar](docs/screenshots/12-disease-radar.png)

### How is my field?

**Map and boundary:** tap a zone to see moisture and plant health.
![Map](docs/screenshots/13-map.png)

**Soil, Satellite view and Weather:** soil type and pH, greenness and moisture by zone, and weather for 48 hours, 7 days and the season.
![Soil](docs/screenshots/14-soil.png)
![Satellite](docs/screenshots/15-satellite.png)
![Weather](docs/screenshots/16-weather.png)

### What to plant, when to water?

![What to grow](docs/screenshots/17-what-to-grow.png)
![Next seasons](docs/screenshots/18-next-seasons.png)
![Irrigation](docs/screenshots/19-irrigation.png)

### Where to buy, who to ask?

![Shops and prices](docs/screenshots/20-shops-and-prices.png)
![Ask Chashly](docs/screenshots/21-ask-chashly.png)
![Agriculture officer](docs/screenshots/22-agriculture-officer.png)

### For agriculture offices

**Officer console** shows a sample request queue with the urgent cases first.
![Officer console](docs/screenshots/23-officer-console.png)

### Data, sources and privacy
![About](docs/screenshots/24-about.png)

## Bangla and phone

| Today in Bangla | Plant Doctor in Bangla |
|---|---|
| ![Today in Bangla](docs/screenshots/25-today-bangla.png) | ![Plant Doctor in Bangla](docs/screenshots/26-plant-doctor-bangla.png) |

![Landing in Bangla](docs/screenshots/27-landing-bangla.png)

| Phone landing | Phone Today | Phone Plant Doctor | Phone menu |
|---|---|---|---|
| <img src="docs/screenshots/28-phone-landing.png" width="180"> | <img src="docs/screenshots/29-phone-today.png" width="180"> | <img src="docs/screenshots/30-phone-plant-doctor.png" width="180"> | <img src="docs/screenshots/31-phone-menu.png" width="180"> |

## What is real and what is not built yet

| Part | In this mockup | Built from 11 December |
|---|---|---|
| Screens, navigation, Bangla and English, phone layout | Working | Same |
| Spray-or-wait, disease risk, crop fit, rotation, irrigation rules | Working in the browser on sample weather and soil | Run on live forecast and soil data through the API |
| Plant Doctor diagnosis | Pre-written sample cases | Image classifier on real leaf photos |
| Photo upload | Photo is shown in the browser only, not sent or analysed | Photo analysed by the classifier |
| Bangla assistant | A few scripted answers | Assistant with a farming knowledge base |
| My location, SMS alerts, directions, draw boundary, real satellite imagery | "Not built yet" notice | Real location, SMS, maps and satellite data |
| Ask an officer, officer console, Disease Radar, account backup | Sample screens and notices | Backend, database and sign-in |
| Shops, prices, hazards | Sample entries | Real shop, market and hazard data |

## Business model

Free for farmers. Revenue comes from agro-input shops that pay to be listed and to receive treatment-demand leads, from cooperatives, NGOs and agriculture offices that pay for the officer console, and from input and insurance partners later. Prices in our deck are planning assumptions to be tested in a pilot.

## Planned architecture (built from 11 December)

- **Frontend:** this mockup, connected to live data.
- **Backend:** serverless API for weather, soil and market data and for accounts.
- **AI:** a plant-disease image classifier for common Bangladesh crops, and a retrieval-based Bangla assistant with its own farming notes.
- **Decision logic:** spray-or-wait from the forecast, disease risk from weather, crop suitability and irrigation balance.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Project files

- `index.html`: page structure, icons and all screens.
- `styles.css`: design.
- `data.js`: sample data (fields, forecasts, diseases, crops, shops, prices, assistant answers).
- `app.js`: screens, navigation, language switch and in-browser rules.
- `docs/screenshots/`: the pictures used in this README.

## AI use and third-party tools (disclosure)

- An AI coding assistant (a large language model) was used to help write the code, sample data, design and this README.
- Fonts: Anek Bangla and Hind Siliguri from Google Fonts, loaded from the Google Fonts service.
- No outside APIs, AI model APIs or open-source libraries are used in this mockup.
- Leaf pictures and icons are drawn in code as SVG and are not AI-generated images.
- Screenshots are taken from this mockup.

## License

Apache License 2.0. See [LICENSE](LICENSE).
