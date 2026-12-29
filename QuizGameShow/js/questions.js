/* =====================================
   QUIZ GAME SHOW - QUESTION BANK
===================================== */

const QUESTION_BANK = [

    // ================= TECHNOLOGY =================

    {
        id: 1,
        category: "Technology",
        difficulty: "Easy",
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0,
        explanation: "CPU stands for Central Processing Unit. It executes instructions and processes data."
    },

    {
        id: 2,
        category: "Technology",
        difficulty: "Easy",
        question: "Which language is used to structure web pages?",
        options: ["Python", "HTML", "Java", "SQL"],
        answer: 1,
        explanation: "HTML stands for HyperText Markup Language and defines the structure of web pages."
    },

    {
        id: 3,
        category: "Technology",
        difficulty: "Easy",
        question: "What does RAM stand for?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Active Memory",
            "Remote Access Machine"
        ],
        answer: 1,
        explanation: "RAM is temporary memory used by a computer while programs are running."
    },

    {
        id: 4,
        category: "Technology",
        difficulty: "Medium",
        question: "Which language is primarily used for styling web pages?",
        options: ["HTML", "Python", "CSS", "SQL"],
        answer: 2,
        explanation: "CSS stands for Cascading Style Sheets and controls the appearance of web pages."
    },

    {
        id: 5,
        category: "Technology",
        difficulty: "Medium",
        question: "Which protocol is commonly used for secure websites?",
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        answer: 2,
        explanation: "HTTPS uses encryption through TLS to protect communication between browsers and servers."
    },

    {
        id: 6,
        category: "Technology",
        difficulty: "Medium",
        question: "What does SQL stand for?",
        options: [
            "Structured Query Language",
            "Simple Question Language",
            "System Query Logic",
            "Standard Quick Language"
        ],
        answer: 0,
        explanation: "SQL is used to manage and query data in relational databases."
    },

    {
        id: 7,
        category: "Technology",
        difficulty: "Hard",
        question: "Which data structure follows LIFO?",
        options: ["Queue", "Stack", "Tree", "Graph"],
        answer: 1,
        explanation: "A stack follows Last In, First Out. The most recently added item is removed first."
    },

    {
        id: 8,
        category: "Technology",
        difficulty: "Hard",
        question: "What does API stand for?",
        options: [
            "Application Programming Interface",
            "Advanced Program Integration",
            "Application Process Internet",
            "Automated Programming Instruction"
        ],
        answer: 0,
        explanation: "An API allows different software applications to communicate with each other."
    },

    {
        id: 9,
        category: "Technology",
        difficulty: "Easy",
        question: "Which company developed the Windows operating system?",
        options: ["Apple", "Google", "Microsoft", "IBM"],
        answer: 2,
        explanation: "Microsoft developed the Windows operating system."
    },

    {
        id: 10,
        category: "Technology",
        difficulty: "Medium",
        question: "Which of these is a JavaScript framework?",
        options: ["React", "MySQL", "Linux", "Photoshop"],
        answer: 0,
        explanation: "React is a JavaScript library commonly used to build user interfaces."
    },

    {
        id: 11,
        category: "Technology",
        difficulty: "Hard",
        question: "What is the default port number for HTTPS?",
        options: ["21", "80", "443", "3306"],
        answer: 2,
        explanation: "HTTPS commonly uses TCP port 443."
    },

    {
        id: 12,
        category: "Technology",
        difficulty: "Easy",
        question: "Which device connects multiple devices in a LAN?",
        options: ["Monitor", "Network switch", "Keyboard", "Printer"],
        answer: 1,
        explanation: "A network switch connects devices within a local area network."
    },


    // ================= SCIENCE =================

    {
        id: 13,
        category: "Science",
        difficulty: "Easy",
        question: "What is the chemical formula of water?",
        options: ["CO2", "H2O", "O2", "NaCl"],
        answer: 1,
        explanation: "Water contains two hydrogen atoms and one oxygen atom."
    },

    {
        id: 14,
        category: "Science",
        difficulty: "Easy",
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Jupiter", "Mars", "Mercury"],
        answer: 2,
        explanation: "Mars appears reddish because of iron oxide on its surface."
    },

    {
        id: 15,
        category: "Science",
        difficulty: "Medium",
        question: "What is the approximate speed of light in vacuum?",
        options: [
            "300,000 km/s",
            "150,000 km/s",
            "30,000 km/s",
            "3,000 km/s"
        ],
        answer: 0,
        explanation: "Light travels at approximately 300,000 kilometres per second in a vacuum."
    },

    {
        id: 16,
        category: "Science",
        difficulty: "Medium",
        question: "Which gas do plants absorb during photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: 2,
        explanation: "Plants absorb carbon dioxide and use light energy to make sugars."
    },

    {
        id: 17,
        category: "Science",
        difficulty: "Hard",
        question: "What is the SI unit of electric current?",
        options: ["Volt", "Ampere", "Ohm", "Watt"],
        answer: 1,
        explanation: "The ampere is the SI base unit of electric current."
    },

    {
        id: 18,
        category: "Science",
        difficulty: "Easy",
        question: "Which organ pumps blood throughout the human body?",
        options: ["Lungs", "Brain", "Heart", "Kidney"],
        answer: 2,
        explanation: "The heart pumps blood through the circulatory system."
    },

    {
        id: 19,
        category: "Science",
        difficulty: "Medium",
        question: "What is the centre of an atom called?",
        options: ["Electron", "Nucleus", "Proton", "Orbit"],
        answer: 1,
        explanation: "The nucleus is the central part of an atom and contains protons and neutrons."
    },

    {
        id: 20,
        category: "Science",
        difficulty: "Hard",
        question: "Which particle has a negative electric charge?",
        options: ["Proton", "Neutron", "Electron", "Photon"],
        answer: 2,
        explanation: "Electrons carry a negative electric charge."
    },

    {
        id: 21,
        category: "Science",
        difficulty: "Easy",
        question: "What is the boiling point of water at sea level?",
        options: ["50°C", "75°C", "100°C", "150°C"],
        answer: 2,
        explanation: "Pure water boils at approximately 100°C at standard atmospheric pressure."
    },

    {
        id: 22,
        category: "Science",
        difficulty: "Medium",
        question: "Which vitamin can the human body produce with sunlight exposure?",
        options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
        answer: 3,
        explanation: "The skin can produce vitamin D when exposed to ultraviolet B sunlight."
    },

    {
        id: 23,
        category: "Science",
        difficulty: "Hard",
        question: "What is the most abundant gas in Earth's atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"],
        answer: 1,
        explanation: "Nitrogen makes up approximately 78% of Earth's atmosphere."
    },


    // ================= SPORTS =================

    {
        id: 24,
        category: "Sports",
        difficulty: "Easy",
        question: "How many players are on the field for one football team?",
        options: ["9", "10", "11", "12"],
        answer: 2,
        explanation: "A standard football team has 11 players on the field."
    },

    {
        id: 25,
        category: "Sports",
        difficulty: "Easy",
        question: "Which sport uses a shuttlecock?",
        options: ["Tennis", "Badminton", "Cricket", "Hockey"],
        answer: 1,
        explanation: "Badminton is played using a shuttlecock and rackets."
    },

    {
        id: 26,
        category: "Sports",
        difficulty: "Medium",
        question: "How many rings are there in the Olympic symbol?",
        options: ["Four", "Five", "Six", "Seven"],
        answer: 1,
        explanation: "The Olympic symbol contains five interlocking rings."
    },

    {
        id: 27,
        category: "Sports",
        difficulty: "Medium",
        question: "In cricket, how many legal deliveries are in a standard over?",
        options: ["4", "5", "6", "8"],
        answer: 2,
        explanation: "A standard over consists of six legal deliveries."
    },

    {
        id: 28,
        category: "Sports",
        difficulty: "Hard",
        question: "Which country hosted the first modern Olympic Games in 1896?",
        options: ["France", "Greece", "Italy", "United Kingdom"],
        answer: 1,
        explanation: "The first modern Olympic Games were held in Athens, Greece, in 1896."
    },

    {
        id: 29,
        category: "Sports",
        difficulty: "Easy",
        question: "How many points is a free throw worth in basketball?",
        options: ["1", "2", "3", "4"],
        answer: 0,
        explanation: "A successful free throw is worth one point."
    },

    {
        id: 30,
        category: "Sports",
        difficulty: "Medium",
        question: "Which sport is associated with Wimbledon?",
        options: ["Golf", "Tennis", "Cricket", "Badminton"],
        answer: 1,
        explanation: "Wimbledon is one of the four Grand Slam tennis tournaments."
    },

    {
        id: 31,
        category: "Sports",
        difficulty: "Hard",
        question: "How many minutes are in a standard football match, excluding added time?",
        options: ["60", "70", "80", "90"],
        answer: 3,
        explanation: "A standard football match has two halves of 45 minutes each."
    },

    {
        id: 32,
        category: "Sports",
        difficulty: "Easy",
        question: "Which sport is played in the IPL?",
        options: ["Football", "Cricket", "Hockey", "Kabaddi"],
        answer: 1,
        explanation: "IPL stands for Indian Premier League, a professional cricket league."
    },

    {
        id: 33,
        category: "Sports",
        difficulty: "Medium",
        question: "What is the maximum score with one dart in a standard dartboard?",
        options: ["20", "40", "50", "60"],
        answer: 3,
        explanation: "The triple 20 section scores 60 points with one dart."
    },

    {
        id: 34,
        category: "Sports",
        difficulty: "Hard",
        question: "Which country won the first FIFA World Cup in 1930?",
        options: ["Brazil", "Argentina", "Uruguay", "Italy"],
        answer: 2,
        explanation: "Uruguay won the first FIFA World Cup, held in 1930."
    },


    // ================= GENERAL KNOWLEDGE =================

    {
        id: 35,
        category: "General",
        difficulty: "Easy",
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        answer: 1,
        explanation: "New Delhi is the capital of India."
    },

    {
        id: 36,
        category: "General",
        difficulty: "Easy",
        question: "Which is the largest ocean on Earth?",
        options: [
            "Atlantic Ocean",
            "Indian Ocean",
            "Pacific Ocean",
            "Arctic Ocean"
        ],
        answer: 2,
        explanation: "The Pacific Ocean is the largest ocean on Earth."
    },

    {
        id: 37,
        category: "General",
        difficulty: "Medium",
        question: "Who wrote the Indian national anthem?",
        options: [
            "Mahatma Gandhi",
            "Rabindranath Tagore",
            "Jawaharlal Nehru",
            "Subhas Chandra Bose"
        ],
        answer: 1,
        explanation: "Rabindranath Tagore wrote Jana Gana Mana."
    },

    {
        id: 38,
        category: "General",
        difficulty: "Medium",
        question: "Which is the largest continent by area?",
        options: ["Africa", "Europe", "Asia", "Australia"],
        answer: 2,
        explanation: "Asia is the world's largest continent by land area."
    },

    {
        id: 39,
        category: "General",
        difficulty: "Hard",
        question: "Which is the smallest country in the world by area?",
        options: ["Monaco", "Maldives", "Vatican City", "Singapore"],
        answer: 2,
        explanation: "Vatican City is the smallest internationally recognized country by area."
    },

    {
        id: 40,
        category: "General",
        difficulty: "Easy",
        question: "How many days are there in a leap year?",
        options: ["364", "365", "366", "367"],
        answer: 2,
        explanation: "A leap year has 366 days, including February 29."
    },

    {
        id: 41,
        category: "General",
        difficulty: "Medium",
        question: "Which currency is used in Japan?",
        options: ["Won", "Yuan", "Yen", "Dollar"],
        answer: 2,
        explanation: "The Japanese yen is the official currency of Japan."
    },

    {
        id: 42,
        category: "General",
        difficulty: "Hard",
        question: "Which is the longest river in South America?",
        options: ["Nile", "Amazon", "Yangtze", "Mississippi"],
        answer: 1,
        explanation: "The Amazon River is the longest river in South America."
    },

    {
        id: 43,
        category: "General",
        difficulty: "Easy",
        question: "Which animal is known as the King of the Jungle?",
        options: ["Tiger", "Elephant", "Lion", "Leopard"],
        answer: 2,
        explanation: "The lion is popularly known as the King of the Jungle."
    },

    {
        id: 44,
        category: "General",
        difficulty: "Medium",
        question: "How many colours are traditionally listed in a rainbow?",
        options: ["Five", "Six", "Seven", "Eight"],
        answer: 2,
        explanation: "A rainbow is traditionally described as having seven colours."
    },

    {
        id: 45,
        category: "General",
        difficulty: "Hard",
        question: "Which language has the largest number of native speakers worldwide?",
        options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
        answer: 2,
        explanation: "Mandarin Chinese has the largest number of native speakers worldwide."
    }

];


/* =====================================
   SHUFFLE QUESTIONS
===================================== */

function shuffleQuestions(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

    }

    return shuffled;
}


/* =====================================
   GET GAME QUESTIONS
===================================== */

function getGameQuestions(category = "All", difficulty = "All") {

    const filteredQuestions = QUESTION_BANK.filter(question => {

        const categoryMatch =
            category === "All" ||
            question.category.toLowerCase() === category.toLowerCase();

        const difficultyMatch =
            difficulty === "All" ||
            question.difficulty.toLowerCase() === difficulty.toLowerCase();

        return categoryMatch && difficultyMatch;

    });

    if (filteredQuestions.length === 0) {
        return [];
    }

    // Return 15 questions when available.
    // If a filter has fewer than 15, use all available questions.
    return shuffleQuestions(filteredQuestions).slice(0, 15);

}


/* =====================================
   QUESTION BANK VALIDATION
===================================== */

function validateQuestionBank() {

    const ids = new Set();

    for (const question of QUESTION_BANK) {

        if (ids.has(question.id)) {
            console.error("Duplicate question ID:", question.id);
            return false;
        }

        ids.add(question.id);

        if (
            !question.question ||
            !Array.isArray(question.options) ||
            question.options.length !== 4 ||
            !Number.isInteger(question.answer) ||
            question.answer < 0 ||
            question.answer > 3
        ) {
            console.error("Invalid question:", question);
            return false;
        }

    }

    console.log("Question bank loaded:", QUESTION_BANK.length, "questions.");

    return true;

}

validateQuestionBank();