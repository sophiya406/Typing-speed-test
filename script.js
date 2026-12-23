
const quoteElement = document.getElementById("quote");
const inputElement = document.getElementById("input");

const timerElement = document.getElementById("timer");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const errorsElement = document.getElementById("errors");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");

const messageElement = document.getElementById("message");
const resultElement = document.getElementById("result");

const finalWpm = document.getElementById("finalWpm");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalErrors = document.getElementById("finalErrors");
const finalCorrect = document.getElementById("finalCorrect");

const paragraphs = [
    "The quick brown fox jumps over the lazy dog. Practice makes a person perfect. Keep learning and improve your skills every day.",

    "Technology is changing the world every day. Learning new skills helps us grow and achieve our goals. Never stop exploring new ideas.",

    "Success comes to those who work hard and never give up. Believe in yourself and stay focused on your dreams.",

    "Programming is the art of solving problems using logic and creativity. Practice regularly to become a better developer.",

    "A good programmer writes code that is easy to understand. Learning something new every day makes you better."
];

let currentQuote = "";
let timer = 60;
let interval = null;
let startTime = null;
let testStarted = false;

// Select random paragraph
function getRandomQuote() {
    const randomIndex = Math.floor(
        Math.random() * paragraphs.length
    );

    return paragraphs[randomIndex];
}

// Display paragraph
function displayQuote() {
    currentQuote = getRandomQuote();

    quoteElement.innerHTML = "";

    currentQuote.split("").forEach(character => {
        const span = document.createElement("span");

        span.textContent = character;

        quoteElement.appendChild(span);
    });
}

// Update character colors
function updateQuote() {
    const characters = quoteElement.querySelectorAll("span");
    const typedText = inputElement.value;

    let correct = 0;
    let errors = 0;

    characters.forEach((span, index) => {
        const typedCharacter = typedText[index];

        span.classList.remove("correct", "incorrect", "active");

        if (typedCharacter == null) {
            // Character not typed yet
        }
        else if (typedCharacter === currentQuote[index]) {
            span.classList.add("correct");
            correct++;
        }
        else {
            span.classList.add("incorrect");
            errors++;
        }
    });

    // Count extra characters as errors
    if (typedText.length > currentQuote.length) {
        errors += typedText.length - currentQuote.length;
    }

    // Highlight next character
    if (typedText.length < characters.length) {
        characters[typedText.length].classList.add("active");
    }

    errorsElement.textContent = errors;

    const accuracy = typedText.length > 0
        ? Math.round((correct / typedText.length) * 100)
        : 100;

    accuracyElement.textContent = accuracy + "%";

    // Calculate WPM
    const elapsedTime = startTime
        ? (Date.now() - startTime) / 1000
        : 0;

    const minutes = Math.max(elapsedTime / 60, 1 / 60);

    const wpm = Math.round((correct / 5) / minutes);

    wpmElement.textContent = wpm;

    // Finish when paragraph is completed
    if (typedText.length >= currentQuote.length) {
        finishTest();
    }
}

// Start test
function startTest() {
    if (testStarted) return;

    testStarted = true;

    inputElement.disabled = false;
    inputElement.value = "";

    inputElement.focus();

    startBtn.disabled = true;
    startBtn.textContent = "Test Running";

    resultElement.classList.add("hidden");

    messageElement.textContent = "Start typing the paragraph!";

    startTime = Date.now();

    interval = setInterval(() => {

        timer--;

        timerElement.textContent = timer;

        if (timer <= 0) {
            finishTest();
        }

    }, 1000);
}

// Finish test
function finishTest() {
    if (!testStarted) return;

    testStarted = false;

    clearInterval(interval);

    inputElement.disabled = true;
    startBtn.disabled = false;
    startBtn.textContent = "Start Test";

    const typedText = inputElement.value;

    const characters = quoteElement.querySelectorAll("span");

    let correct = 0;
    let errors = 0;

    for (let i = 0; i < typedText.length; i++) {

        if (typedText[i] === currentQuote[i]) {
            correct++;
        } else {
            errors++;
        }

    }

    const elapsedTime = startTime
        ? (Date.now() - startTime) / 1000
        : 0;

    const minutes = Math.max(elapsedTime / 60, 1 / 60);

    const wpm = Math.round((correct / 5) / minutes);

    const accuracy = typedText.length > 0
        ? Math.round((correct / typedText.length) * 100)
        : 0;

    timerElement.textContent = timer;

    wpmElement.textContent = wpm;
    accuracyElement.textContent = accuracy + "%";
    errorsElement.textContent = errors;

    finalWpm.textContent = wpm;
    finalAccuracy.textContent = accuracy + "%";
    finalErrors.textContent = errors;
    finalCorrect.textContent = correct;

    resultElement.classList.remove("hidden");

    messageElement.textContent = "Your typing test is completed!";
}

// Restart test
function restartTest() {

    clearInterval(interval);

    timer = 60;
    startTime = null;
    testStarted = false;

    timerElement.textContent = "60";
    wpmElement.textContent = "0";
    accuracyElement.textContent = "100%";
    errorsElement.textContent = "0";

    inputElement.value = "";
    inputElement.disabled = true;

    startBtn.disabled = false;
    startBtn.textContent = "Start Test";

    resultElement.classList.add("hidden");

    messageElement.textContent = "Click Start Test to begin!";

    displayQuote();
}

// Event listeners
startBtn.addEventListener("click", startTest);

restartBtn.addEventListener("click", restartTest);

tryAgainBtn.addEventListener("click", restartTest);

inputElement.addEventListener("input", updateQuote);

// Initialize project
displayQuote();
