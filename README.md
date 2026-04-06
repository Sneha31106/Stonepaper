# SPS (Stone Paper Scissor)

A clean, minimalist React implementation of the classic Stone Paper Scissor game.

## 🌟 Features

- **Math.random() Logic**: The computer fairly selects its moves using standard random distributions (`Stone < 0.33`, `Paper < 0.67`, `Scissor > 0.67`).
- **Match History**: A scrollable list at the bottom tracks every round's layout and outcome so you can review your gameplay.
- **Stats & Streak Tracker**: The top header tracks the total number of rounds played and your current consecutive winning streak.
- **Winner Display**: Directly below the playing stage, it clearly displays the outcome of each matchup.
- **Reset Functionality**: A handy reset button restores the game state, rounds, streak, and history back to the start.
- **Minimalist Aesthetic**: Designed with a clean, classic, layout using pure CSS. It focuses on functional spacing, system fonts, and straightforward geometry without excessive styling.

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/zaheer-zee/SPS.git
   cd SPS
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Play!** Open your browser to `http://localhost:5173` to enjoy the game.

## 🛠️ Built With

- **React.js** (via Vite)
- **Vanilla CSS**
- **JavaScript (ES6+)**
