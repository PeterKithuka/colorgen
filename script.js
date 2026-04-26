
//DOM Element
const startScreen=document.getElementById("start-screen");
const quizScreen=document.getElementById("quiz-screen");
const resultScreen=document.getElementById("result-screen");
const startButton=document.getElementById("start-btn");
const questionText=document.getElementById("question-text");
const answersContainer=document.getElementById("answer-container");
const currentQuestionSpan=document.getElementById("current-question");
const totalQuestionSpan=document.getElementById("total-question");
const scoreSpan=document.getElementById("score");
const finalScoreSpan=document.getElementById("final-score");
const maxScoreSpan=document.getElementById("max-score");
const resultMessage=document.getElementById("result-message");
const restartButton=document.getElementById("restart-btn");
const progressBar=document.getElementById("progress");



const quizQuestions=[
    {
        question:"What is the capital city of France?",
        answer:[
            {text:"London", correct:false},
            {text:"Berlin", correct:false},
            {text:"paris",correct:true},
            {text:"Madrid",correct:false},
        ],
    },
    {
        question:"Which planet is known as the red planet?",
        answer:[
            {text:"Venus",correct:false},
            {text:"Mars",correct:true},
            {text:"Jupiter",correct:false},
            {text:"Saturn",correct:false},

        ],
    },
    {
        question:"What is the largest ocean on Earth?",
        answer:[
            {text:"Atlantic ocean",correct:false},
            {text:"Idian Ocean",correct:false},
            {text:"Arctic Ocean",correct:false},
            {text:"Pacific ocean",correct:true},
        ],
    },
        {
            question:"What is the largest is not a programming language?",
            answer:[
                {text:"Java",correct:false},
                {text:"python",correct:false},
                {text:"Banana",correct:true},
                {text:"Javascript",correct:false},
            ],
        },
    {
        question:"What is the chemical  symbol for gold?",
        answer: [
            {text:"Go",correct:false},
            {text:"Gd",correct:false},
            {text:"Au",correct:true},
            {text:"Ag",correct:false},
        ],
    },
];

//Quiz state vars
let currentQuestionIndex= 0;
let score= 0;
let answersDisabled= false;

totalQuestionSpan.textContent= quizQuestions.length;
maxScoreSpan.textContent= quizQuestions.length;

//even listerner
startButton.addEventListener("click",startQuiz);
restartButton.addEventListener("click",restartQuiz);

function startQuiz(){
    //Reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent=score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    //reset state
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestion + 1;

    const progresspercent=(currentQuestionIndex/quizQuestions.length)*100;
    progressBar.style.width = progresspercent + "%";

    questionText.textContent = currentQuestion.question



    //todo:explain this in a second
    answersContainer.innerHTML = "";

    currentQuestion.answer.forEach(answer=>{
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        //what dataset? it propety of the button element that allows you to store custom dat
        button.dataset.correct=answer.correct;
        button.addEventListener("click", selectAnswer);
        answerConntainer.appendChild(button);
    });



}
function selectAnswer(event){
    if (answersDisabled)return;

    answersDisabled=true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    //todo:explain this in a sec
    Array.from(answerContainer.children).forEach(button=>{
        if(button.dataset.correct== "true"){
            button.classList.add("correct");

        } else if(button === selectedButton){
            button.classList.add("incorrect");
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent=score;
    }
    setTimeout(()=>{
        currentQuestionIndex++;
        //check if there are question
        if(currentQuestionIndex<quizQuestions.length){
            showQuestion();
        }
        else{
            showResults();
        }
    }, 1000);
}
function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent=score;

    const percentage=(score/quizQuestions.length)*100;

    if (percentage===100){
        resultMessage.textContent="Perfect!Your a Genius!";
    }
    else if(percentage>=80){
        resultMessage.textContent="Great job!You know your stuff!";
    }
    else if(percentage>=60){
        resultMessage.textContent="Great effort!Keep learning!";
    }
    else if(percentage>=40){
        resultMessage.textContent="Not  bad!Try again to improve!";
    }
    else {
        resultMessage.textContent="Keep studying!You`ll  get better!";
    }

}

function restartQuiz(){
    resultScreen.classList.remove("active");
    startQuiz();
}
