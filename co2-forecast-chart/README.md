# CO2 Emission Forecast Visualization

A reusable React component that visualizes CO2 emission forecast data using Chart.js.

## Setup

```bash
npm create vite@latest . -- --template react
yarn add react-chartjs-2 chart.js react-is --ignore-engines
```

Replace `src/App.jsx` with `App.jsx` and add `CO2ForecastChart.jsx` to `src/`.

## Run

```bash
yarn dev
```

## Component Usage

```jsx
import CO2ForecastChart from "./CO2ForecastChart";

const forecastData = [
  { date: "Jan 2025", value: 412.3 },
  { date: "Feb 2025", value: 408.7 },
  // ... more months
];

<CO2ForecastChart forecastData={forecastData} />
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `forecastData` | `Array<{date: string, value: number}>` | Array of forecast data points |

## Features

- Line chart with smooth curves
- Tooltips showing date and CO2 value on hover
- Labeled axes (Date, CO2 Emissions in Mt)
- Chart title
- Responsive layout