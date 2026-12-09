# APEX — F1 Circuit Speed Visualizer

A React portfolio dashboard for exploring the supplied 2026 Bahrain qualifying telemetry attributed to Alexander Albon (ALB). All statistics are calculated from the included JSON, not hardcoded.

## Run locally
Install Node.js 22 LTS or a compatible modern Node version. Open this folder in VS Code and run:

```sh
npm install
npm run dev
```
Open the local URL printed by Vite. `npm test` checks the data and analytics. `npm run build` creates `dist/`; `npm run preview` serves the build. Deploy on Vercel using Vite preset, build command `npm run build`, output `dist`.

## Features
- Speed, braking and gear colour modes on the original coordinate scatter map.
- Click a map point or chart to inspect a sample; replay with a time slider and adjustable speed.
- Speed, throttle, brake and gear traces; sample-based statistics and distance-bin analysis.
- Responsive dark interface, no backend, no credentials.

## Structure
`public/f1_telemetry.json` contains the supplied data. `src/analytics.js` calculates metrics and nearest sample; `src/components/Charts.jsx` contains reusable SVG charts; `src/App.jsx` manages replay and dashboard state. `analysis/telemetry_analysis.ipynb` reproduces the analysis from the exported dataset.

## Data and limitations
Source attribution supplied during project development: https://github.com/TracingInsights/2026. Session and driver labels are based on that context, not metadata embedded in the JSON. Verify the upstream data redistribution terms before publishing the dataset publicly; this project does not grant rights to third-party data. Original coordinate values and gaps are retained. Coordinate units are not independently verified. Sample percentages and mean speed are not time-weighted; ten relative-distance bins are not official sectors. The recording is not verified as a complete timed lap. No driver comparisons or live feeds. Independent educational project, not affiliated with Formula 1.

## Stack
React, Vite, JavaScript, CSS, native SVG; Python/Pandas/Matplotlib for the notebook. Native SVG keeps dependencies small and supports linked replay without a chart library.
