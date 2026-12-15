
const tg = window.Telegram?.WebApp;
tg?.ready();
tg?.expand();

let currentQuestions = [];
let currentQuestion = 0;
let answers = [];
let previousQuestionIds = [];

function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

// 30 ta savol tanlash
function getRandomQuestions() {
    let available = questionBank.filter(
        q => !previousQuestionIds.includes(q.id)
    );

    if (available.length < 30) {
        previousQuestionIds = [];
        available = [...questionBank];
    }

    const selected = shuffle(available).slice(0, 30);

    previousQuestionIds.push(
        ...selected.map(q => q.id)
    );

    return selected;
}

// Ekranlarni almashtirish
function showScreen(screen) {
    ["home", "quiz", "result"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });

    document.getElementById(screen).classList.remove("hidden");
}

// O‘yinni boshlash
function startGame() {
    if (
        typeof questionBank === "undefined" ||
        questionBank.length === 0
    ) {
        alert("Savollar bazasi topilmadi!");
        return;
    }

    currentQuestions = getRandomQuestions();
    currentQuestion = 0;
    answers = [];

    showScreen("quiz");
    showQuestion();
}

// Savol va uning izohini ko‘rsatish
function showQuestion() {
    const q = currentQuestions[currentQuestion];
    const total = currentQuestions.length;

    document.getElementById("questionNumber").textContent =
        `${currentQuestion + 1} / ${total}`;

    document.getElementById("progress").style.width =
        `${((currentQuestion + 1) / total) * 100}%`;

    document.getElementById("questionIcon").textContent = "🧠";

    document.getElementById("question").textContent =
        q.question;

    // Savol izohi
    const descriptionBox =
        document.getElementById("questionDescription");

    if (descriptionBox) {
        descriptionBox.textContent =
            q.description || "Bu savol bolalik xotiralaringizni eslashga yordam beradi.";
    }

    const answersBox = document.getElementById("answers");
    answersBox.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = option.text;

        button.onclick = () => selectAnswer(option);

        answersBox.appendChild(button);
    });
}

// Javobni tanlash
function selectAnswer(option) {
    answers.push({
        questionId: currentQuestions[currentQuestion].id,
        score: option.score
    });

    currentQuestion++;

    if (currentQuestion < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// Median hisoblash
function getMedian(numbers) {
    const sorted = [...numbers].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);

    if (sorted.length % 2 === 0) {
        return (sorted[middle - 1] + sorted[middle]) / 2;
    }

    return sorted[middle];
}

// Natijani chiqarish
function showResult() {
    const validAnswers = answers.filter(answer =>
        Number.isFinite(answer.score) &&
        answer.score >= 1900 &&
        answer.score <= new Date().getFullYear()
    );

    if (validAnswers.length < 3) {
        document.getElementById("ageResult").textContent = "?";

        document.getElementById("resultText").textContent =
            "Javoblar yetarli bo‘lmadi. Yana urinib ko‘ring!";

        showScreen("result");
        return;
    }

    const currentYear = new Date().getFullYear();

    const medianYear = getMedian(
        validAnswers.map(answer => answer.score)
    );

    let estimatedAge = Math.round(
        currentYear - medianYear + 10
    );

    estimatedAge = Math.max(5, Math.min(100, estimatedAge));

    document.getElementById("ageResult").textContent =
        estimatedAge;

    document.getElementById("resultText").textContent =
        `${validAnswers.length} ta javobingiz asosida taxmin qilindi. Bu aniq yosh emas, ko‘ngilochar natija!`;

    showScreen("result");

    tg?.HapticFeedback?.notificationOccurred("success");
}

// Qayta o‘ynash
function restartGame() {
    startGame();
}
