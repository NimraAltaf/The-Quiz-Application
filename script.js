// Define Global State Variables
let indexNumber = 0;
let userScore = 0;
let countDown = null;
let remainingSec = 15;
// Grab the DOM Elements
const welcomeScreen = document.getElementById("welcome");
const quizScreen = document.getElementById("quiz");
const endScreen = document.getElementById('end');
const startBtn = document.getElementById('start-btn');
const NextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const currentProgress = document.getElementById('current-progress');
const timer = document.getElementById('timer');
const question = document.getElementById("question-text");
const options = document.getElementById('option-container');
const correctAnswers = document.getElementById('correct-answers');
const totalQuestions = document.getElementById('total-questions');
// Quizz Questions array
const quizQuestions = [
   {
    question:"Which keyword is used to declare a block-scoped variable that CANNOT be reassigned?",
    choices:['var','let','const','asign'],
    answer:'const'
   },
   {
    question:"What is the correct syntax of template litteral?",
    choices:[
       "'Sum is ${x}'", 
      "\"Sum is ${x}\"", 
      "`Sum is ${x}`", 
      "(Sum is ${x})"],
      answer:"`Sum is ${x}`"
   },
   {
    question:"What does the DOM Stands for in web development?",
    choices:[
        "Document Object Model",
        "Data Object Management",
        "Digital Output Mechanism",
        "Desktop Online Matrix"
    ],
    answer:"Document Object Model"
   },
   {
    question:'Which array method creates a new array filled with all elements that pass a specific test?',
    choices:[
        ".forEach()", ".map()", ".find()", ".filter()"
    ],
    answer:".filter()"
   },
   {
    question: "What is the output of: console.log(typeof NaN);",
    choices: ["number", "NaN", "undefined", "object"],
    answer: "number"
  }, 
  {
    question: "Which of the following is a correct way to write an arrow function?",
    choices: [
      "const myFunc = () => {}",
      "function myFunc = () => {}",
      "const myFunc => () {}",
      "arrow myFunc() {}"
    ],
    answer: "const myFunc = () => {}"
  },
  {
    question: "What method is used to attach a click event listener to an HTML element in JavaScript?",
    choices: [
      ".clickListener()",
      ".addEventListener()",
      ".attachEvent()",
      ".on('click')"
    ],
    answer: ".addEventListener()"
  },
  {
    question: "What is the result of the expression: '5' + 3?",
    choices: ["8", "\"53\"", "NaN", "TypeError"],
    answer: "\"53\""
  },
  {
    question: "Which comparison operator checks for both equal value AND equal data type?",
    choices: ["==", "=", "===", "!="],
    answer: "==="
  },
  {
    question: "What does the '.querySelector()' method return if no matching elements are found?",
    choices: ["undefined", "null", "[]", "an empty element"],
    answer: "null"
  }
]
// Start Quizz
startBtn.addEventListener('click',()=>{
  welcomeScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  loadQuestion()
})
function loadQuestion(){
  clearInterval(countDown);
  options.innerHTML = "";
  NextBtn.classList.add('hidden');
  currentProgress.textContent = `Question ${indexNumber+1} of ${quizQuestions.length}`;
  const currentData = quizQuestions[indexNumber];
  question.textContent = currentData.question;
  currentData.choices.forEach(function(choice){
    let button = document.createElement('button');
      button.classList.add('option-btn');
      button.textContent = choice;
        button.addEventListener('click',selectAnswer)
      options.appendChild(button); 
    })
    startTimer();
}
function selectAnswer(e){
let selectedBtn = e.target;
const currentData = quizQuestions[indexNumber];
          if(selectedBtn.textContent === currentData.answer){
            selectedBtn.classList.add('correct');
            userScore++;
          }
          else{
            selectedBtn.classList.add('incorrect');
          }
          clearInterval(countDown);
        let optionBtn = document.querySelectorAll('.option-btn');
        optionBtn.forEach(function(btn){
          btn.disabled = true;
        })
          NextBtn.classList.remove('hidden');
}
NextBtn.addEventListener('click',()=>{
    indexNumber++;
    if(indexNumber<quizQuestions.length){
      loadQuestion();
    }
    else{
      showScoreScreen();
    }
})
function showScoreScreen(){
  quizScreen.classList.add('hidden');
  endScreen.classList.remove('hidden');
  correctAnswers.textContent = userScore;
  totalQuestions.textContent = quizQuestions.length;
}
restartBtn.addEventListener('click',()=>{
  indexNumber = 0;
  userScore =0;
  quizScreen.classList.remove('hidden');
  endScreen.classList.add('hidden');
  loadQuestion();
})
function startTimer(){
  remainingSec = 15;
  timer.textContent = `Time: ${remainingSec}s`;
 countDown= setInterval(function(){
      remainingSec = remainingSec-1;
       timer.textContent = `Time: ${remainingSec}s`;
       if(remainingSec === 0){
        clearInterval(countDown);
        let optionBtn = document.querySelectorAll('.option-btn');
        optionBtn.forEach(function(btn){
          btn.disabled = true;
        })
          NextBtn.classList.remove('hidden');
       }
       if(selectedBtn.disabled){
        return;
       }
  },1000)
}