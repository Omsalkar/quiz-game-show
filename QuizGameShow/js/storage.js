/* =====================================
   QUIZ GAME SHOW - LOCAL STORAGE
===================================== */

const STORAGE_KEYS = {
    LEADERBOARD: "quizGameShowLeaderboard",
    SETTINGS: "quizGameShowSettings"
};


/* =====================================
   SAVE GAME RESULT
===================================== */

function saveGameResult(playerName, score, correct, total) {

    try {

        const leaderboard = getLeaderboard();

        const result = {
            name: playerName || "Player",
            score: Number(score) || 0,
            correct: Number(correct) || 0,
            total: Number(total) || 0,
            accuracy: total > 0
                ? Math.round((correct / total) * 100)
                : 0,
            date: new Date().toISOString()
        };

        leaderboard.push(result);

        leaderboard.sort((a, b) => {
            return b.score - a.score ||
                b.accuracy - a.accuracy;
        });

        const topPlayers = leaderboard.slice(0, 50);

        localStorage.setItem(
            STORAGE_KEYS.LEADERBOARD,
            JSON.stringify(topPlayers)
        );

        return true;

    } catch (error) {

        console.error("Unable to save game result:", error);
        return false;

    }

}


/* =====================================
   GET LEADERBOARD
===================================== */

function getLeaderboard() {

    try {

        const savedData = localStorage.getItem(
            STORAGE_KEYS.LEADERBOARD
        );

        if (!savedData) {
            return [];
        }

        const leaderboard = JSON.parse(savedData);

        if (!Array.isArray(leaderboard)) {
            return [];
        }

        return leaderboard;

    } catch (error) {

        console.error("Unable to load leaderboard:", error);
        return [];

    }

}


/* =====================================
   CLEAR LEADERBOARD
===================================== */

function clearLeaderboard() {

    try {

        localStorage.removeItem(STORAGE_KEYS.LEADERBOARD);

        return true;

    } catch (error) {

        console.error("Unable to clear leaderboard:", error);
        return false;

    }

}


/* =====================================
   SAVE SETTINGS
===================================== */

function saveSettings(settings) {

    try {

        localStorage.setItem(
            STORAGE_KEYS.SETTINGS,
            JSON.stringify(settings)
        );

        return true;

    } catch (error) {

        console.error("Unable to save settings:", error);
        return false;

    }

}


/* =====================================
   GET SETTINGS
===================================== */

function getSettings() {

    try {

        const savedSettings = localStorage.getItem(
            STORAGE_KEYS.SETTINGS
        );

        return savedSettings
            ? JSON.parse(savedSettings)
            : {};

    } catch (error) {

        console.error("Unable to load settings:", error);
        return {};

    }

}


console.log("Quiz Game Show storage initialized successfully!");