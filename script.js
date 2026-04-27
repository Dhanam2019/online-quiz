const questions = [
    {
        question: "What is 2 + 2?",
        correct: "A"
    },
    {
        question: "Capital of India?",
        correct: "B"
    }
];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = questions[index].question;
}

function checkAnswer(option) {
    if (option === questions[index].correct) {
        score++;
    }

    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz-container").innerHTML =
            "Quiz Finished! Score: " + score;
    }
}

loadQuestion();