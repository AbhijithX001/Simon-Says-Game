const levelDisplay = document.getElementById('level-display');
const startBtn = document.getElementById('start-btn');
const simonBoard = document.getElementById('simon-board');
const colorBtns = document.querySelectorAll('.simon-btn');
const messageEl = document.getElementById('message');
const body = document.body;

let gameSequence = [];
let playerSequence = [];
let level = 0;
let isGameRunning = false;
let isPlayerTurn = false;

let synth; // Declare synth, but don't initialize it yet.
const sounds = {
    green: 'C4',
    red: 'E4',
    yellow: 'G4',
    blue: 'C5',
    error: 'G2'
};

startBtn.addEventListener('click', startGame);
simonBoard.addEventListener('click', handlePlayerInput);

async function startGame() {
    // Try to initialize audio only on the first start, if it hasn't been already.
    if (typeof Tone !== 'undefined' && !synth) {
        try {
            await Tone.start();
            synth = new Tone.Synth().toDestination();
            console.log("Audio context started successfully.");
        } catch (e) {
            console.error("Could not start audio. Game will run without sound.", e);
            // If it fails, synth remains undefined, and the game will proceed silently.
        }
    }

    console.log("Game started");

    isGameRunning = true;
    startBtn.disabled = true;
    startBtn.style.display = 'none';
    messageEl.textContent = 'Watch carefully...';
    
    level = 0;
    gameSequence = [];
    playerSequence = [];

    setTimeout(nextLevel, 1000);
}

function nextLevel() {
    isPlayerTurn = false;
    simonBoard.classList.add('unclickable');
    playerSequence = [];
    level++;
    levelDisplay.textContent = level;
    
    const colors = ['green', 'red', 'yellow', 'blue'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    gameSequence.push(randomColor);

    playSequence();
}

function playSequence() {
    let delay = 0;
    for (let i = 0; i < gameSequence.length; i++) {
        const color = gameSequence[i];
        setTimeout(() => {
            activateButton(color);
        }, delay);
        delay += 700;
    }

    setTimeout(() => {
        isPlayerTurn = true;
        simonBoard.classList.remove('unclickable');
        messageEl.textContent = 'Your Turn!';
    }, delay);
}

function handlePlayerInput(event) {
    if (!isPlayerTurn || !event.target.classList.contains('simon-btn')) {
        return;
    }

    const clickedColor = event.target.dataset.color;
    if (clickedColor) {
        playerSequence.push(clickedColor);
        activateButton(clickedColor);
        checkPlayerAnswer();
    }
}

function checkPlayerAnswer() {
    const lastIndex = playerSequence.length - 1;

    if (playerSequence[lastIndex] !== gameSequence[lastIndex]) {
        gameOver();
        return;
    }

    if (playerSequence.length === gameSequence.length) {
        isPlayerTurn = false;
        messageEl.textContent = 'Correct!';
        simonBoard.classList.add('unclickable');
        setTimeout(nextLevel, 1500);
    }
}

function gameOver() {
    console.log("Game over");
    isGameRunning = false;
    isPlayerTurn = false;
    
    // Only play sound if the synth was successfully created.
    if (synth) {
        synth.triggerAttackRelease(sounds.error, '0.5s');
    }

    messageEl.innerHTML = `Game Over! <br> You reached level ${level}.`;
    body.classList.add('game-over');
    
    setTimeout(() => {
        body.classList.remove('game-over');
        levelDisplay.textContent = '-';
        startBtn.disabled = false;
        startBtn.style.display = 'block';
        startBtn.textContent = 'Play Again';
    }, 1000);
}

function activateButton(color) {
    const button = document.querySelector(`.simon-btn[data-color="${color}"]`);
    if (button) {
        button.classList.add('active');
        
        // Only play sound if the synth was successfully created.
        if (synth) {
            synth.triggerAttackRelease(sounds[color], '0.4s');
        }

        setTimeout(() => {
            button.classList.remove('active');
        }, 300);
    }
}

