// Selecting elements from the HTML
const startButton = document.getElementById("startButton");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("timer");
const difficultySelect = document.getElementById("difficulty");
const holes = document.querySelectorAll(".hole");

// Difficulty settings
const difficultySettings = {
    easy: { minTime: 1000, maxTime: 2500, maxActive: 1 },
    medium: { minTime: 500, maxTime: 1500, maxActive: 1 },
    hard: { minTime: 200, maxTime: 800, maxActive: 2 }
};

let score = 0;
let time = 30;
let isPlaying = false;
let countdown;
let activeHoles = new Set();

// Function to generate a random time interval
function randomTime(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to display images in holes
function displayImage() {
    if (!isPlaying) return;
    
    const difficulty = difficultySelect.value;
    const settings = difficultySettings[difficulty];
    
    // For hard mode, allow multiple active faces
    const maxActive = Math.min(settings.maxActive, holes.length - activeHoles.size);
    const facesToShow = Math.floor(Math.random() * maxActive) + 1;
    
    for (let i = 0; i < facesToShow; i++) {
        const availableHoles = Array.from(holes).filter(hole => !activeHoles.has(hole));
        if (availableHoles.length === 0) break;
        
        const randomHole = availableHoles[Math.floor(Math.random() * availableHoles.length)];
        activeHoles.add(randomHole);
        randomHole.classList.add("active");
        
        const displayTime = randomTime(settings.minTime, settings.maxTime);
        
        setTimeout(() => {
            randomHole.classList.remove("active");
            activeHoles.delete(randomHole);
        }, displayTime);
    }
    
    // Schedule next face appearance
    if (isPlaying) {
        const nextAppearance = randomTime(settings.minTime / 2, settings.maxTime / 2);
        setTimeout(displayImage, nextAppearance);
    }
}

// Function to start the game
function startGame() {
    score = 0;
    time = 30;
    isPlaying = true;
    activeHoles.clear();
    startButton.disabled = true;
    difficultySelect.disabled = true;
    startButton.textContent = "Playing...";

    // Clear any active faces
    holes.forEach(hole => hole.classList.remove("active"));

    // Display the initial score and time
    scoreDisplay.textContent = `Score: ${score}`;
    timeDisplay.textContent = `Time left: ${time}`;

    // Start the countdown timer
    countdown = setInterval(() => {
        time--;
        timeDisplay.textContent = `Time left: ${time}`;
        
        // End the game when time is up
        if (time === 0) {
            clearInterval(countdown);
            isPlaying = false;
            activeHoles.clear();
            holes.forEach(hole => hole.classList.remove("active"));
            startButton.disabled = false;
            difficultySelect.disabled = false;
            startButton.textContent = "Start Game";
            timeDisplay.textContent = getMessage();
        }
    }, 1000);

    // Start displaying images
    displayImage();
}

// Event listener for the start button
startButton.addEventListener("click", startGame);

// Event listener for clicking on images
holes.forEach(hole => {
    hole.addEventListener("click", () => {
        if (hole.classList.contains("active") && isPlaying) {
            hole.classList.remove("active");
            activeHoles.delete(hole);
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
            
            // Add a red border to the clicked image
            const image = hole.querySelector("img");
            image.classList.add("clicked");
            
            // Remove the red border after a short delay
            setTimeout(() => {
                image.classList.remove("clicked");
            }, 300);
        }
    });
});

// Function to get a fun message based on the score
function getMessage() {
    if (score === 0) {
        return "You blinked, didn't you?";
    } else if (score < 10) {
        return "Nice effort! Keep practicing!";
    } else if (score < 20) {
        return "You're getting good at this!";
    } else {
        return "Wow, you're a FaceBomp champion!";
    }
}
