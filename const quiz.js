const quiz=[
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        answer: 1
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Jupiter", "Saturn", "Mars"],
        answer: 0
    }
];
let index=0;
let score=0;
let timer=60;
let iscomp=false;
const questionElement=document.getElementById("question");
const optionsElement=document.getElementById("options");
const scoreElement=document.getElementById("score");
const timerElement=document.getElementById("timer");
const nextButton=document.getElementById("next-btn");
function loadQuestion(){
    questionElement.textContent=quiz[index].question;
    optionsElement.innerHTML="";
    quiz[index].options.forEach((option, i)=>{
        optionsElement.innerHTML+=`<input type="radio" name="option" value="${i}" id="option${i}">
        <label for="option${i}">${option}</label><br>`;
    });
}
function nextQuestion(){
    const selectedOption=document.querySelector('input[name="option"]:checked');    
    if(selectedOption){
        const answer=parseInt(selectedOption.value);
        if(answer===quiz[index].answer){
            score++;
        }
        index++;
        if(index<quiz.length){
            loadQuestion();
        }else{
            questionElement.textContent="Quiz completed!";
            iscomp=true;
            nextButton.innerHTML="Restart";
            optionsElement.innerHTML="";
            scoreElement.textContent=`Your score is: ${score}/${quiz.length}`;
            timerElement.innerHTML="";
            timer=0;
        }
    }
}   
loadQuestion();
setInterval(()=>{
    timer--;
    timerElement.textContent=`Time left: ${timer}s`;
    if(timer<0){
     questionElement.textContent="Time's up!";
        optionsElement.innerHTML="";
        scoreElement.textContent=`Your score is: ${score}/${quiz.length}`;
        timerElement.innerHTML="";
        timer=0;
    }
}, 1000);