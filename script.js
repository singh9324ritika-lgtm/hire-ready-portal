const startBtn = document.getElementById("startBtn");
const roleSelect = document.getElementById("roleSelect");
const questionSection = document.getElementById("questionSection");
const questionText = document.getElementById("questionText");
const nextQuestion = document.getElementById("nextQuestion");

const quizSection = document.getElementById("quizSection");
const quizQuestion = document.getElementById("quizQuestion");
const optionBtns = document.querySelectorAll(".optionBtn");
const scoreDisplay = document.getElementById("scoreDisplay");

const highScoreDisplay = document.getElementById("highScore");

let score = 0;

const questions = {
    frontend: [
        "What is closure in JavaScript?",
        "Explain event bubbling.",
        "What is Flexbox in CSS?"
    ],
    datascience: [
        "What is overfitting?",
        "Explain bias vs variance.",
        "What is linear regression?"
    ],
    java: [
        "What is JVM?",
        "Explain OOP principles.",
        "What is multithreading?"
    ]
};

const quizData = [
    {
        question: "Which language runs in browser?",
        options: ["Python", "C++", "JavaScript", "Java"],
        answer: "JavaScript"
    },
    {
        question: "Which is styling language?",
        options: ["HTML", "CSS", "C#", "SQL"],
        answer: "CSS"
    }
];

let currentQuizIndex = 0;

startBtn.addEventListener("click", () => {
    const role = roleSelect.value;
    if (!role) {
        alert("Please select a role!");
        return;
    }

    questionSection.classList.remove("hidden");
    quizSection.classList.remove("hidden");
    showRandomQuestion(role);
    loadQuiz();
});

function showRandomQuestion(role) {
    const roleQuestions = questions[role];
    const randomIndex = Math.floor(Math.random() * roleQuestions.length);
    questionText.textContent = roleQuestions[randomIndex];
}

nextQuestion.addEventListener("click", () => {
    const role = roleSelect.value;
    showRandomQuestion(role);
});

function loadQuiz() {
    const currentQuiz = quizData[currentQuizIndex];
    quizQuestion.textContent = currentQuiz.question;

    optionBtns.forEach((btn, index) => {
        btn.textContent = currentQuiz.options[index];
        btn.onclick = () => checkAnswer(btn.textContent);
    });
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuizIndex].answer) {
        score++;
    }

    scoreDisplay.textContent = "Score: " + score;

    currentQuizIndex++;
    if (currentQuizIndex < quizData.length) {
        loadQuiz();
    } else {
        localStorage.setItem("highScore", score);
        highScoreDisplay.textContent = 
            "High Score: " + localStorage.getItem("highScore");
        alert("Quiz Completed!");
    }
}