const startBtn = document.querySelector('.timerStart')
const pauseBtn = document.querySelector('.timerpause')
const resetBtn = document.querySelector('.timerreset')
const timerPar = document.querySelector('.timerPar')
let RunTimer = null
let countSS = 0

startBtn.addEventListener('click', () =>{
    clearInterval(RunTimer)
    RunTimer = setInterval(() =>{
        ++countSS
        timerPar.innerText = (Math.floor(countSS/3600)<10 ? '0' + Math.floor(countSS/3600) : Math.floor(countSS/3600)) +':'+ (Math.floor((countSS/60))%60<10 ? '0' + Math.floor((countSS/60))%60 : Math.floor((countSS/60))%60) +':'+ (countSS%60 < 10 ? '0' + countSS % 60 : countSS % 60) 
    },1000)
})  
pauseBtn.addEventListener('click', () =>{
    clearInterval(RunTimer)
    console.log("Timer stop");
    
})  
resetBtn.addEventListener('click', () =>{
    clearInterval(RunTimer)
    countSS = 0
    timerPar.innerText = "00:00:00"
})  