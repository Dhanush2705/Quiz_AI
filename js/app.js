function startQuiz() {
    window.location.href = "level.html";
}
function selectLevel(level) {

    if (level === "medium" && !localStorage.getItem("mediumUnlocked")) {
        return;
    }

    if (level === "hard" && !localStorage.getItem("hardUnlocked")) {
        return;
    }

    localStorage.setItem("level", level);

    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "quiz.html";
    }, 400);
}
function restartQuiz() {
    window.location.href = "level.html";
}

// Result page logic
if (window.location.pathname.includes("result.html")) {

    const score = parseInt(localStorage.getItem("score"));
    const total = parseInt(localStorage.getItem("total"));
    const level = localStorage.getItem("level");

    const percent = Math.round((score / total) * 100);
    // Unlock logic
if (level === "easy" && percent >= 60) {
    localStorage.setItem("mediumUnlocked", "true");
}

if (level === "medium" && percent >= 70) {
    localStorage.setItem("hardUnlocked", "true");
}

    document.getElementById("level-played").innerText =
        level.toUpperCase() + " LEVEL";

    document.getElementById("score-text").innerText =
        `You scored ${score} out of ${total}`;

    const percentText = document.getElementById("score-percent");
    const circle = document.querySelector(".score-circle");

    let current = 0;

    const interval = setInterval(() => {
        if (current >= percent) {
            clearInterval(interval);
        } else {
            current++;
            percentText.innerText = current + "%";
            circle.style.background =
                `conic-gradient(#ff512f ${current * 3.6}deg, rgba(255,255,255,0.1) 0deg)`;
        }
    }, 15);
}
// Level page unlock check
if (window.location.pathname.includes("level.html")) {

    const mediumUnlocked = localStorage.getItem("mediumUnlocked");
    const hardUnlocked = localStorage.getItem("hardUnlocked");

    const mediumCard = document.getElementById("medium-card");
    const hardCard = document.getElementById("hard-card");

    if (!mediumUnlocked) {
        mediumCard.classList.add("locked");
    } else {
        document.getElementById("medium-lock").style.display = "none";
    }

    if (!hardUnlocked) {
        hardCard.classList.add("locked");
    } else {
        document.getElementById("hard-lock").style.display = "none";
    }
}