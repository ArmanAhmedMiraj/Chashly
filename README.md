# Chashly (চাষলি)

**Bangla AI plant doctor and farm advisor for farmers in Bangladesh.**
Team NeuroNex · Aethermind 2026 National Innovation Challenge · Category: Agro/Agritech · UN SDG target 2.4

**Live mockup:** https://chashly.vercel.app

> **Round 1 status.** This repository contains only the static frontend mockup and documentation, as the Round 1 rules require. Every screen works in the browser on built-in sample data. Anything that needs a backend, a database, an outside service or the AI model shows a **"Not built yet"** notice. Those parts will be written fresh in this repository from 11 December 2026, 12:00 PM, and deployed in the build round.

![Chashly landing page](docs/screenshots/01-landing.png)

## The problem

Farmers lose crops to diseases such as potato late blight and rice blast. They often notice late, cannot name the disease from a leaf, and spray at the wrong time so rain washes the medicine off. Agriculture officers are far away.

- Late blight is the main potato disease in Bangladesh, with estimated yearly yield losses of 25 to 57 percent (FAO e-Agriculture, GEOPOTATO project).
- About 45 percent of Bangladesh's workers are in agriculture (2025 labour data).
- The national Krishi Call Centre (16123) is the main free advice line and works office hours (ITU e-Agriculture Bangladesh).

## The idea

A farmer takes one photo of a sick leaf. Chashly says, in Bangla, what the disease is and how sure it is, how bad the damage is, what to do, and **when to spray** so that rain does not wash the treatment off. If the result is uncertain or the damage is high, the farmer can send the case to an agriculture officer in one tap. Around that, the same app tells the farmer what to do today (spray or wait, disease risk, watering), how the field is doing, what to plant next and where to buy inputs.

## Try it in two minutes

1. Open the live link. Press **Check a leaf** on the landing page.
2. **Plant Doctor.** Press a sample leaf, press **Check**, read the diagnosis, then press **Save this scan**.
3. **Spray or wait.** See whether the forecast allows a spray. Change the field in the top bar and watch the verdict change.
4. **Disease alerts.** Drag the humidity and temperature sliders.
5. Switch between **বাংলা** and **English** with the language buttons.
6. Press any button with a notice, such as **My location**. It explains what will be built later.

## Design

The interface is mobile-first and Bangla-first.

- **Look:** deep paddy green, turmeric amber and a warm paper background, with Anek Bangla headings and Hind Siliguri text.
- **One-screen landing page:** the whole story fits in one screen with no scrolling: the promise, the two main buttons, a sourced number, the four-step flow and the sample-data notice.
- **Readability in sunlight:** high-contrast text, large type, buttons at least 44 px tall, and icons paired with words.
- **Never colour alone:** every risk, severity and spray verdict also says its meaning in words.
- **Navigation:** the app is organised around the five questions a farmer asks. On phones a bottom tab bar puts Today, Spray, Plant Doctor, Shops and More under the thumb.
- **Consistent layout:** every page uses the same spacing, card style and heading order, and each page opens with a one-line answer.
- **Honest labels:** every sample number says it is a sample, and every unbuilt action says "Not built yet".

## Pages, one by one

### Landing page
One screen: top bar with links to Plant Doctor, Disease Radar and the Officer console, the language switch and **Open the app**; the headline and two buttons; a leaf illustration with a sample diagnosis and a sample spray time; the four-step strip; and a footer with the team, the SDG target and the sample-data notice.

![Landing page](docs/screenshots/01-landing.png)
![Landing page in Bangla](docs/screenshots/02-landing-bangla.png)

### What do I do today?

**Today** shows the spray verdict, disease risk, watering need, the next seven days and alerts.
![Today](docs/screenshots/03-today.png)

**Spray or wait** reads the next 24 hours of rain and wind. A spray needs about six dry hours and light wind.
![Spray or wait](docs/screenshots/04-spray-or-wait.png)

**Disease alerts** show weather-based risk for potato late blight, rice blast and tomato early blight.
![Disease alerts](docs/screenshots/05-disease-alerts.png)

**Hazards and rivers** list flood, storm and river-level news (sample).
![Hazards](docs/screenshots/06-hazards.png)

### What is wrong with my plant?

**Plant Doctor** is the main new feature. The farmer picks a crop, adds a leaf photo or a sample leaf and presses Check. The result shows the disease, confidence, severity, why it happens, what to look for, natural steps, treatment, a safety note and a forecast-based spray verdict.
![Plant Doctor result](docs/screenshots/07-plant-doctor-result.png)

**Ask an officer** opens a request form, and sending shows what is not built yet.
![Ask an officer](docs/screenshots/08-ask-officer-form.png)
![Not built yet notice](docs/screenshots/09-not-built-notice.png)

**My scans** keep saved results in the browser.
![My scans](docs/screenshots/10-my-scans.png)

**Disease Radar** shows scan counts by union with no names (sample).
![Disease Radar](docs/screenshots/11-disease-radar.png)

### How is my field?

**Map and boundary:** tap a zone to see moisture and plant health.
![Map](docs/screenshots/12-map.png)

**Soil, Satellite view and Weather:** soil type and pH, greenness and moisture by zone, and weather for 48 hours, 7 days and the season.
![Soil](docs/screenshots/13-soil.png)
![Satellite](docs/screenshots/14-satellite.png)
![Weather](docs/screenshots/15-weather.png)

### What to plant, when to water?

**What to grow** scores crops against the field's soil and weather. **Next seasons** plans a crop rotation. **Irrigation** says whether to water today.
![What to grow](docs/screenshots/16-what-to-grow.png)
![Next seasons](docs/screenshots/17-next-seasons.png)
![Irrigation](docs/screenshots/18-irrigation.png)

### Where to buy, who to ask?

**Shops and prices** list nearby shops by need and today's market prices. A listing is not a recommendation.
![Shops and prices](docs/screenshots/19-shops-and-prices.png)

**Ask Chashly** answers farming questions in Bangla or English (a few scripted answers in this mockup).
![Ask Chashly](docs/screenshots/20-ask-chashly.png)

**Agriculture officer** lets a farmer send a photo and a question to an officer.
![Agriculture officer](docs/screenshots/21-agriculture-officer.png)

### For agriculture offices

**Officer console** shows a sample request queue with the urgent cases first.
![Officer console](docs/screenshots/22-officer-console.png)

### Data, sources and privacy
![About](docs/screenshots/23-about.png)

## Bangla and phone

| Today in Bangla | Plant Doctor in Bangla |
|---|---|
| ![Today in Bangla](docs/screenshots/24-today-bangla.png) | ![Plant Doctor in Bangla](docs/screenshots/25-plant-doctor-bangla.png) |

| Phone landing | Phone Today | Phone Plant Doctor | Phone menu |
|---|---|---|---|
| <img src="docs/screenshots/26-phone-landing.png" width="180"> | <img src="docs/screenshots/27-phone-today.png" width="180"> | <img src="docs/screenshots/28-phone-plant-doctor.png" width="180"> | <img src="docs/screenshots/29-phone-menu.png" width="180"> |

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

Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000`. There is no build step and nothing to install.

## Hosting

The mockup is a static site (plain HTML, CSS and JavaScript) deployed on Vercel from this repository. Every push to `main` redeploys it.

## Project files

- `index.html`: page structure, icons and all screens.
- `styles.css`: design.
- `data.js`: sample data (fields, forecasts, diseases, crops, shops, prices, assistant answers).
- `app.js`: screens, navigation, language switch and in-browser rules.
- `assets/`: favicon.
- `docs/screenshots/`: the pictures used in this README.

## AI use and third-party tools (disclosure)

- An AI coding assistant (a large language model) was used to help write the code, sample data, design and this README.
- Fonts: Anek Bangla and Hind Siliguri from Google Fonts, loaded from the Google Fonts service.
- Hosting: Vercel (static hosting only).
- No outside APIs, AI model APIs or open-source libraries are used in this mockup.
- Leaf pictures and icons are drawn in code as SVG and are not AI-generated images.
- Screenshots are taken from this mockup.

## License

Apache License 2.0. See [LICENSE](LICENSE).
