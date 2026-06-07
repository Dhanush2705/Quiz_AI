const level = localStorage.getItem("level");
const questions = quizData[level];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const levelName = document.getElementById("level-name");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const questionCard = document.getElementById("question-card");

levelName.innerText = level.toUpperCase() + " LEVEL";

loadQuestion();

function loadQuestion() {

    const q = questions[currentQuestion];

    questionNumber.innerText = 
        `Question ${currentQuestion + 1} / ${questions.length}`;

    questionText.innerText = q.question;

    // Image handling
    if (q.image) {
        questionImage.src = q.image;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    optionsContainer.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.innerText = option;

        btn.onclick = () => {
            document.querySelectorAll(".option-btn")
                .forEach(b => b.classList.remove("selected"));

            btn.classList.add("selected");
            selectedOption = option;
        };

        optionsContainer.appendChild(btn);
    });
}

nextBtn.onclick = () => {

    if (!selectedOption) return;

    if (selectedOption === questions[currentQuestion].answer) {
        score++;
    }

    selectedOption = null;

    questionCard.classList.add("slide-out");

    setTimeout(() => {

        questionCard.classList.remove("slide-out");

        currentQuestion++;

        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            localStorage.setItem("score", score);
            localStorage.setItem("total", questions.length);
            window.location.href = "result.html";
        }

    }, 400);
};