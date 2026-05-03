# 🏏 Simulated Match Intelligence (IPL Dashboard)

![Dashboard Banner](./assets/Screenshot%202026-05-03%20110420.png)

An **Explainable IPL Cricket AI Dashboard** built with React and Vite. This application simulates a T20/IPL cricket match, providing real-time analytics, predictive modeling, and deep explainability behind every prediction.

## ✨ Features

![Dashboard Screenshot](./assets/Screenshot%202026-05-03%20110440.png)

- **Live Scoreboard**: Real-time tracking of runs, wickets, overs, current run rate (CRR), and required run rate (RRR).
- **Dynamic Probability Chart**: A live visualization of win probabilities that updates after every ball.
- **What-If Simulator**: Take control of the simulation! Predict what happens if the next ball is a boundary, a wicket, or a dot ball, and see how the probabilities shift.
- **AI Insights**: Gain actionable insights into match momentum, projected scores, and human-readable explainability for the current state of the game.
- **Live Commentary**: Ball-by-ball event logging with highlights for turning points like wickets and boundaries.
- **Data Transparency Panel**: Look under the hood of the AI. See the exact inputs, mathematical calculations, and resulting outputs that drive the predictive engine.

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 + Vite
- **Styling**: Vanilla CSS with modern UI/UX principles (Glassmorphism, Dark Mode)
- **Charts**: Recharts for dynamic data visualization
- **Icons**: Lucide React

## 🚀 Getting Started

Follow these instructions to run the dashboard on your local machine.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd ipl_dashboard
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL provided in the terminal (usually `http://localhost:5173/`).

## 🧠 How it Works

The application relies on two core utility engines:
- **Match Simulator**: Handles the probabilistic generation of cricket events (runs, wickets, extras) based on current match context.
- **Intelligence Engine**: Calculates complex metrics like win probability, momentum, and projected scores using current match data and historical context.

## 📸 Screenshots

Here are more views from the application:

<div style="display: flex; flex-wrap: wrap; gap: 10px;">
  <img src="./assets/Screenshot%202026-05-03%20110500.png" width="48%" />
  <img src="./assets/Screenshot%202026-05-03%20105119.png" width="48%" />
  <img src="./assets/Screenshot%202026-05-03%20105057.png" width="48%" />
  <img src="./assets/Screenshot%202026-05-03%20105037.png" width="48%" />
  <img src="./assets/Screenshot%202026-05-03%20105023.png" width="48%" />
  <img src="./assets/Screenshot%202026-05-03%20105013.png" width="48%" />
</div>

## 📄 License

This project is open-source and available for educational and developmental purposes.
