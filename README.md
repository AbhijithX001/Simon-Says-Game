# Simon Says Game

A modern, web-based recreation of the classic electronic memory game **"Simon Says"**.
This project demonstrates the use of fundamental front-end technologies to create an interactive and visually appealing game experience.

---

## Overview

The game challenges the player's memory and focus.
Each round, the computer highlights a sequence of colored buttons.
The player must repeat the sequence in the correct order to progress.
With every correct round, the sequence grows longer, increasing the difficulty and testing the player's retention skills.

---

## Features

### 1. 3D Visual Design

The game interface is styled using advanced **CSS** techniques:

* Layered shadows and gradients for a realistic, 3D appearance.
* A dark, modern color theme for visual contrast.
* Smooth hover and click transitions for better user interaction.

### 2. Interactive Sound Effects

* Integrated **Tone.js** library to provide responsive sound feedback.
* Each button produces a distinct tone when activated.
* A unique sound plays when the player loses, enhancing the user experience.

### 3. Dynamic Game Logic

* Built with **vanilla JavaScript** to manage all game mechanics.
* Generates random sequences of colors dynamically.
* Tracks current level, player progress, and handles user inputs.
* Detects incorrect sequences and triggers the "Game Over" state.

---

## Technologies Used

| Technology           | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| **HTML5**            | Provides the structural foundation for the game layout. |
| **CSS3**             | Handles visual design, animations, and 3D effects.      |
| **JavaScript (ES6)** | Implements the game logic and interactivity.            |
| **Tone.js**          | Adds audio functionality for feedback and effects.      |

---

## How to Play

1. Open the game in your browser.
2. Wait for the sequence of lights to play.
3. Repeat the sequence by clicking the buttons in the same order.
4. Each correct round adds a new color to the sequence.
5. The game continues until you make a mistake.

---

## Setup Instructions

1. Clone this repository:

   ```bash
   git clone https://github.com/AbhijithX001/Simon-Says-Game
   ```
2. Navigate to the project folder:

   ```bash
   cd simon-says-game
   ```
3. Open `index.html` in your browser to start the game.

No additional setup or dependencies are required other than the included `Tone.js` library.

---

## Project Structure

```
simon-says-game/
│
├── index.html          # Main HTML structure
├── style.css           # Visual design and animations
├── script.js           # Game logic and interactivity
└── assets/             # Optional folder for audio or visual assets
```

---

## Future Enhancements

* Add difficulty levels (easy, medium, hard)
* Include scoreboards or leaderboards
* Add timer-based challenges
* Support mobile and touch input

---

## Repository

GitHub Repository: [https://github.com/AbhijithX001/Simon-Says-Game](https://github.com/AbhijithX001/Simon-Says-Game)
