/* =====================================
   QUIZ GAME SHOW - LIFELINES
===================================== */

let lifelinesUsed = {
    fiftyFifty: false,
    audience: false,
    skip: false
};


/* =====================================
   RESET LIFELINES
===================================== */

function resetLifelines() {

    lifelinesUsed = {
        fiftyFifty: false,
        audience: false,
        skip: false
    };

    updateLifelineButtons();

}


/* =====================================
   UPDATE LIFELINE BUTTONS
===================================== */

function updateLifelineButtons() {

    const buttons = {
        fiftyFiftyBtn: lifelinesUsed.fiftyFifty,
        audienceBtn: lifelinesUsed.audience,
        skipBtn: lifelinesUsed.skip
    };

    Object.keys(buttons).forEach(id => {

        const button = document.getElementById(id);

        if (button) {
            button.disabled = buttons[id];
        }

    });

}


/* =====================================
   50:50 LIFELINE
===================================== */

function useFiftyFifty() {

    if (lifelinesUsed.fiftyFifty) return;

    if (typeof currentQuestion === "undefined" || !currentQuestion) return;

    if (typeof hasAnswered !== "undefined" && hasAnswered) return;

    const correctAnswer = currentQuestion.answer;

    const wrongOptions = [0, 1, 2, 3].filter(index => {
        return index !== correctAnswer;
    });

    // Randomly choose two incorrect answers to remove.
    for (let i = wrongOptions.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [wrongOptions[i], wrongOptions[j]] =
            [wrongOptions[j], wrongOptions[i]];

    }

    const options = document.querySelectorAll(".option-btn");

    wrongOptions.slice(0, 2).forEach(index => {

        if (options[index]) {
            options[index].classList.add("eliminated");
            options[index].disabled = true;
        }

    });

    lifelinesUsed.fiftyFifty = true;

    updateLifelineButtons();

    if (typeof playSound === "function") {
        playSound("click");
    }

}


/* =====================================
   ASK AUDIENCE LIFELINE
===================================== */

function useAudience() {

    if (lifelinesUsed.audience) return;

    if (typeof currentQuestion === "undefined" || !currentQuestion) return;

    if (typeof hasAnswered !== "undefined" && hasAnswered) return;

    const correctAnswer = currentQuestion.answer;

    // Generate a simulated audience poll.
    const percentages = [0, 0, 0, 0];

    const correctPercentage = Math.floor(
        Math.random() * 21
    ) + 55;

    percentages[correctAnswer] = correctPercentage;

    let remaining = 100 - correctPercentage;

    const wrongIndices = [0, 1, 2, 3].filter(index => {
        return index !== correctAnswer;
    });

    wrongIndices.forEach((index, position) => {

        if (position === wrongIndices.length - 1) {

            percentages[index] = remaining;

        } else {

            const value = Math.floor(
                Math.random() * (remaining + 1)
            );

            percentages[index] = value;
            remaining -= value;

        }

    });

    const letters = ["A", "B", "C", "D"];

    const pollMessage = percentages.map((percentage, index) => {
        return `${letters[index]}: ${percentage}%`;
    }).join("\n");

    alert(
        "📊 AUDIENCE POLL\n\n" +
        pollMessage +
        "\n\nThe audience has voted!"
    );

    lifelinesUsed.audience = true;

    updateLifelineButtons();

    if (typeof playSound === "function") {
        playSound("click");
    }

}


/* =====================================
   SKIP LIFELINE
===================================== */

function useSkip() {

    if (lifelinesUsed.skip) return;

    if (typeof hasAnswered !== "undefined" && hasAnswered) return;

    lifelinesUsed.skip = true;

    updateLifelineButtons();

    if (typeof playSound === "function") {
        playSound("click");
    }

    // Move to the next question without scoring.
    if (typeof skipCurrentQuestion === "function") {

        skipCurrentQuestion();

    }

}


console.log("Quiz Game Show lifelines initialized successfully!");