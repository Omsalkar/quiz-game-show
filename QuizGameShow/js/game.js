/* =========================================
   QUIZ GAME SHOW - MAIN GAME ENGINE
========================================= */

"use strict";


/* =========================================
   GAME VARIABLES
========================================= */

let playerName = "Player";
let currentQuestion = null;

let gameQuestions = [];
let currentQuestionIndex = 0;

let score = 0;
let correctCount = 0;
let wrongCount = 0;

let hasAnswered = false;
let timerInterval = null;
let timeLeft = 30;

const QUESTION_TIME = 30;
const POINTS_PER_QUESTION = 100;


/* =========================================
   DOM ELEMENTS
========================================= */

const screens = {
    home: document.getElementById("homeScreen"),
    game: document.getElementById("gameScreen"),
    result: document.getElementById("resultScreen"),
    leaderboard: document.getElementById("leaderboardScreen"),
    instructions: document.getElementById("instructionsScreen")
};


/* =========================================
   SCREEN NAVIGATION
========================================= */

function showScreen(screenName) {

    Object.values(screens).forEach(screen => {
        if (screen) {
            screen.classList.remove("active");
        }
    });

    if (screens[screenName]) {
        screens[screenName].classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   INITIALIZE GAME
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeGame();

});


function initializeGame() {

    document.getElementById("startGameBtn")
        .addEventListener("click", startGame);

    document.getElementById("leaderboardBtn")
        .addEventListener("click", showLeaderboard);

    document.getElementById("instructionsBtn")
        .addEventListener("click", function () {
            showScreen("instructions");
        });

    document.getElementById("homeBtn")
        .addEventListener("click", returnHome);

    document.getElementById("resultHomeBtn")
        .addEventListener("click", returnHome);

    document.getElementById("playAgainBtn")
        .addEventListener("click", function () {
            showScreen("home");
        });

    document.getElementById("leaderboardHomeBtn")
        .addEventListener("click", returnHome);

    document.getElementById("instructionsHomeBtn")
        .addEventListener("click", returnHome);

    document.getElementById("instructionsStartBtn")
        .addEventListener("click", function () {
            showScreen("home");
            document.getElementById("playerName").focus();
        });

    document.getElementById("soundBtn")
        .addEventListener("click", toggleSound);

    document.getElementById("themeBtn")
        .addEventListener("click", toggleTheme);

    document.getElementById("nextQuestionBtn")
        .addEventListener("click", nextQuestion);

    document.getElementById("fiftyFiftyBtn")
        .addEventListener("click", useFiftyFifty);

    document.getElementById("audienceBtn")
        .addEventListener("click", useAudience);

    document.getElementById("skipBtn")
        .addEventListener("click", useSkip);

    loadSavedTheme();

    updateSoundButton();

    console.log("Quiz Game Show initialized successfully!");

}


/* =========================================
   START GAME
========================================= */

function startGame() {

    const nameInput = document.getElementById("playerName");

    const category = document.getElementById("categorySelect").value;

    const difficulty = document.getElementById("difficultySelect").value;

    playerName = nameInput.value.trim() || "Player";

    gameQuestions = getGameQuestions(category, difficulty);

    if (!gameQuestions || gameQuestions.length === 0) {

        alert("No questions available. Please choose another category or difficulty.");

        return;

    }

    // Reset game variables.

    currentQuestionIndex = 0;

    score = 0;

    correctCount = 0;

    wrongCount = 0;

    hasAnswered = false;

    resetLifelines();

    document.getElementById("currentPlayer").textContent = playerName;

    updateScore();

    showScreen("game");

    loadQuestion();

    playSound("click");

}


/* =========================================
   LOAD QUESTION
========================================= */

function loadQuestion() {

    stopTimer();

    if (currentQuestionIndex >= gameQuestions.length) {

        finishGame();

        return;

    }

    hasAnswered = false;

    currentQuestion = gameQuestions[currentQuestionIndex];

    const questionNumber = currentQuestionIndex + 1;

    document.getElementById("questionNumber").textContent =
        `Question ${questionNumber} of ${gameQuestions.length}`;

    const percentage = Math.round(
        (currentQuestionIndex / gameQuestions.length) * 100
    );

    document.getElementById("progressPercentage").textContent =
        `${percentage}%`;

    document.getElementById("progressBar").style.width =
        `${percentage}%`;

    document.getElementById("questionCategory").textContent =
        currentQuestion.category;

    document.getElementById("questionDifficulty").textContent =
        currentQuestion.difficulty;

    document.getElementById("questionText").textContent =
        currentQuestion.question;

    document.getElementById("answerFeedback").hidden = true;

    document.getElementById("answerFeedback").className =
        "answer-feedback";

    const nextButton = document.getElementById("nextQuestionBtn");

    nextButton.hidden = true;

    nextButton.textContent =
        currentQuestionIndex === gameQuestions.length - 1
            ? "VIEW RESULTS →"
            : "NEXT QUESTION →";

    // Reset answer buttons.

    const optionButtons = document.querySelectorAll(".option-btn");

    optionButtons.forEach((button, index) => {

        button.disabled = false;

        button.classList.remove(
            "correct",
            "wrong",
            "eliminated"
        );

        button.querySelector(".option-text").textContent =
            currentQuestion.options[index];

        button.onclick = function () {
            selectAnswer(index);
        };

    });

    resetLifelines();

    updateScore();

    startTimer();

}


/* =========================================
   ANSWER SELECTION
========================================= */

function selectAnswer(selectedIndex) {

    if (hasAnswered) return;

    if (!currentQuestion) return;

    hasAnswered = true;

    stopTimer();

    const correctAnswer = currentQuestion.answer;

    const optionButtons = document.querySelectorAll(".option-btn");

    // Disable every option after an answer.

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    // Always show the correct answer.

    optionButtons[correctAnswer].classList.add("correct");

    if (selectedIndex === correctAnswer) {

        score += POINTS_PER_QUESTION;

        correctCount++;

        showFeedback(
            true,
            "🎉 Correct Answer!",
            currentQuestion.explanation
        );

        playSound("correct");

    } else {

        wrongCount++;

        optionButtons[selectedIndex].classList.add("wrong");

        showFeedback(
            false,
            "❌ Incorrect Answer!",
            `Correct answer: ${currentQuestion.options[correctAnswer]}. ${currentQuestion.explanation}`
        );

        playSound("wrong");

    }

    updateScore();

    updateNextButton();

}


/* =========================================
   SHOW ANSWER FEEDBACK
========================================= */

function showFeedback(isCorrect, title, explanation) {

    const feedback = document.getElementById("answerFeedback");

    document.getElementById("feedbackTitle").textContent = title;

    document.getElementById("feedbackExplanation").textContent =
        explanation;

    feedback.hidden = false;

    feedback.className = isCorrect
        ? "answer-feedback correct-feedback"
        : "answer-feedback wrong-feedback";

}


/* =========================================
   NEXT BUTTON
========================================= */

function updateNextButton() {

    const nextButton = document.getElementById("nextQuestionBtn");

    nextButton.hidden = false;

    nextButton.textContent =
        currentQuestionIndex === gameQuestions.length - 1
            ? "VIEW RESULTS →"
            : "NEXT QUESTION →";

}


function nextQuestion() {

    if (!hasAnswered) return;

    currentQuestionIndex++;

    if (currentQuestionIndex >= gameQuestions.length) {

        finishGame();

        return;

    }

    loadQuestion();

    playSound("click");

}


/* =========================================
   TIMER
========================================= */

function startTimer() {

    stopTimer();

    timeLeft = QUESTION_TIME;

    updateTimerDisplay();

    timerInterval = setInterval(function () {

        if (hasAnswered) {

            stopTimer();

            return;

        }

        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 5 && timeLeft > 0) {

            playSound("tick");

        }

        if (timeLeft <= 0) {

            stopTimer();

            handleTimeout();

        }

    }, 1000);

}


function stopTimer() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;

    }

}


function updateTimerDisplay() {

    const timerDisplay = document.getElementById("timerDisplay");

    const timerCircle = document.querySelector(".timer-circle");

    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 5) {

        timerCircle.classList.add("warning");

    } else {

        timerCircle.classList.remove("warning");

    }

}


/* =========================================
   TIMEOUT HANDLING
========================================= */

function handleTimeout() {

    if (hasAnswered) return;

    hasAnswered = true;

    wrongCount++;

    const correctAnswer = currentQuestion.answer;

    const optionButtons = document.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    optionButtons[correctAnswer].classList.add("correct");

    showFeedback(
        false,
        "⏰ Time's Up!",
        `Correct answer: ${currentQuestion.options[correctAnswer]}. ${currentQuestion.explanation}`
    );

    playSound("timeout");

    updateNextButton();

}


/* =========================================
   SKIP QUESTION
========================================= */

function skipCurrentQuestion() {

    if (hasAnswered) return;

    hasAnswered = true;

    stopTimer();

    const optionButtons = document.querySelectorAll(".option-btn");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    showFeedback(
        false,
        "⏭️ Question Skipped",
        "You skipped this question. No points were awarded."
    );

    updateNextButton();

}


/* =========================================
   SCORE
========================================= */

function updateScore() {

    document.getElementById("scoreDisplay").textContent = score;

}


/* =========================================
   FINISH GAME
========================================= */

function finishGame() {

    stopTimer();

    const totalQuestions = gameQuestions.length;

    const accuracy = totalQuestions > 0
        ? Math.round((correctCount / totalQuestions) * 100)
        : 0;

    document.getElementById("resultPlayerName").textContent =
        `Congratulations, ${playerName}!`;

    document.getElementById("finalScore").textContent = score;

    document.getElementById("correctAnswers").textContent =
        correctCount;

    document.getElementById("wrongAnswers").textContent =
        wrongCount;

    document.getElementById("accuracy").textContent =
        `${accuracy}%`;

    let message;

    if (accuracy === 100) {

        message = "🏆 Perfect score! You are a quiz champion!";

    } else if (accuracy >= 70) {

        message = "🔥 Excellent performance! Keep it up!";

    } else if (accuracy >= 40) {

        message = "👏 Good effort! You can do even better!";

    } else {

        message = "💪 Keep practising. Your next game can be better!";

    }

    document.getElementById("resultMessage").textContent = message;

    // Save leaderboard result.

    saveGameResult(
        playerName,
        score,
        correctCount,
        totalQuestions
    );

    showScreen("result");

    playSound("win");

}


/* =========================================
   LEADERBOARD
========================================= */

function showLeaderboard() {

    const leaderboardBody =
        document.getElementById("leaderboardBody");

    const leaderboard = getLeaderboard();

    leaderboardBody.innerHTML = "";

    if (leaderboard.length === 0) {

        leaderboardBody.innerHTML = `
            <tr>
                <td colspan="3">No scores available yet. Play a game first!</td>
            </tr>
        `;

    } else {

        leaderboard.forEach((player, index) => {

            const row = document.createElement("tr");

            const rank = document.createElement("td");

            const name = document.createElement("td");

            const points = document.createElement("td");

            rank.textContent = index + 1;

            name.textContent = player.name;

            points.textContent = player.score;

            row.appendChild(rank);

            row.appendChild(name);

            row.appendChild(points);

            leaderboardBody.appendChild(row);

        });

    }

    showScreen("leaderboard");

}


/* =========================================
   HOME NAVIGATION
========================================= */

function returnHome() {

    stopTimer();

    showScreen("home");

}


/* =========================================
   DARK / LIGHT THEME
========================================= */

function toggleTheme() {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    document.getElementById("themeBtn").textContent =
        isLight ? "☀️" : "🌙";

    saveSettings({
        theme: isLight ? "light" : "dark"
    });

    playSound("click");

}


function loadSavedTheme() {

    const settings = getSettings();

    if (settings.theme === "light") {

        document.body.classList.add("light-theme");

        document.getElementById("themeBtn").textContent = "☀️";

    } else {

        document.body.classList.remove("light-theme");

        document.getElementById("themeBtn").textContent = "🌙";

    }

}


/* =========================================
   FINAL INITIALIZATION MESSAGE
========================================= */

console.log("Quiz Game Show game engine loaded successfully!");
console.log("Total available questions:", QUESTION_BANK.length);