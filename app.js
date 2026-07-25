let num1;
let num2;
let correctAnswer;
let score = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const result = document.getElementById("result");
const scoreText = document.getElementById("score");
const checkBtn = document.getElementById("checkBtn");

function newQuestion() {

    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;

    correctAnswer = num1 + num2;

    question.innerHTML = `${num1} + ${num2} = ?`;

    answer.value = "";
}

checkBtn.addEventListener("click", function () {

    let userAnswer = Number(answer.value);

    if (userAnswer === correctAnswer) {

        result.innerHTML = "✅ Correct!";
        score++;
    }
    else {

        result.innerHTML = `❌ Wrong! Answer is ${correctAnswer}`;
    }

    scoreText.innerHTML = score;

    newQuestion();

});

newQuestion();