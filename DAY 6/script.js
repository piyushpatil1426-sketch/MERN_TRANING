let counter = 0;
const counter_display=document.getElementById("counter");

const positiveValueElement = document.getElementById("increment");
positiveValueElement.addEventListener("click",()=>{
    counter++;
    counter_display.innerHTML=counter;
});
const negativeValueElement = document.getElementById("decrement");
negativeValueElement.addEventListener("click",()=>{
    counter--;
    counter_display.innerHTML=counter;
});
const resetvalue = document.getElementById("reset");
resetvalue.addEventListener("click",()=>{
    counter=0;
    counter_display.innerHTML=counter;
});