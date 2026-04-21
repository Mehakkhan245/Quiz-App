const quizData = [
  {question:"HTML stands for?",options:["Hyper Text Markup Language","Home Tool Markup Language","Hyperlinks Text","None"],correct:0},
  {question:"CSS is used for?",options:["Structure","Styling","Logic","Database"],correct:1},
  {question:"JavaScript is used for?",options:["Design","Structure","Functionality","None"],correct:2},
  {question:"&lt;h1&gt; is used for?",options:["Paragraph","Heading","Link","Image"],correct:1},
  {question:"Which is a CSS property?",options:["color","print","write","log"],correct:0},
  {question:"Which tag is for image?",options:["&lt;img&gt","&lt;pic&gt;","&lt;image&gt;","&lt;src&gt;"],correct:0},
  {question:"JS can run in?",options:["Browser","Server","Both","None"],correct:2},
  {question:"Which is not HTML tag?",options:["&lt;div&gt;","&lt;span&gt;","&lt;abc&gt","&lt;p&gt;"],correct:2},
  {question:"CSS stands for?",options:["Cascading Style Sheets","Creative Style","Computer Style","None"],correct:0},
  {question:"Which is JS keyword?",options:["var","style","design","color"],correct:0},
  {question:"Which tag creates link?",options:["&lt;a&gt;","&lt;link&gt;","&lt;href&gt;","&lt;url&gt;"],correct:0},
  {question:"Which is correct CSS syntax?",options:["color:red;","color=red","color:red","None"],correct:0},
  {question:"Which is array in JS?",options:["[]","{}","()","<>"],correct:0},
  {question:"Which is loop?",options:["for","style","html","css"],correct:0},
  {question:"Which is input type?",options:["text","write","code","design"],correct:0},
  {question:"Which is heading tag?",options:["&lt;h2&gt;","&lt;p&gt;","&lt;div&gt;","&lt;span&gt;"],correct:0},
  {question:"Which is correct JS output?",options:["console.log()","print()","echo()","write()"],correct:0},
  {question:"Which is CSS selector?",options:[".class","#id","*","All"],correct:3},
  {question:"Which is HTML list?",options:["&lt;ul&gt;","&lt;li&gt;","Both","None"],correct:2},
  {question:"Which is JS event?",options:["onclick","onstyle","oncss","None"],correct:0}
];

let currentQuestion = 0;
let score = 0;

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");
const progress = document.getElementById("progress");

function loadQuestion() {
  const q = quizData[currentQuestion];

  progress.innerText = `Question ${currentQuestion + 1} / ${quizData.length}`;

  quiz.innerHTML = `
    <div class="question">${q.question}</div>
    ${q.options.map((opt, i) => `
      <label class="option">
        <input type="radio" name="answer" value="${i}"> ${opt}
      </label>
    `).join("")}
  `;
}

nextBtn.onclick = function () {
  const selected = document.querySelector('input[name="answer"]:checked');

  if (!selected) {
    alert("Select an option");
    return;
  }

  if (parseInt(selected.value) === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    quiz.innerHTML = "";
    nextBtn.style.display = "none";
    progress.innerText = "";
    result.innerText = `Your Score: ${score}/${quizData.length}`;
  }
};

loadQuestion();
