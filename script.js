console.log('Script loaded successfully.');
let strbutton=document.querySelector('.start');
let stopbutton=document.querySelector('.stop');
let resetbutton=document.querySelector('.reset');
let lapbutton=document.querySelector('.lap');
let laps=document.querySelector('.laps');
let display=document.querySelector('.main');
let seconds=0;
let minutes=0;
let hours=0;
let timer=null;
let lapCount=0;
function updateTimer(){
    seconds++;
    minutes=Math.floor(seconds/60);
    hours=Math.floor(minutes/60);
    let sec=seconds%60;
    let min=minutes%60;
    let hr=hours;
    display.textContent=String(hr).padStart(2,'0')+':'+String(min).padStart(2,'0')+':'+String(sec).padStart(2,'0');

}
strbutton.addEventListener('click',function(){
    if(timer!==null){
        return;
    }
    timer=setInterval(updateTimer,1000);
    lapbutton.hidden=false;
});
stopbutton.addEventListener('click',function(){
    clearInterval(timer);
    timer=null; 
    lapbutton.hidden=false;
     

});
resetbutton.addEventListener('click',function(){
    clearInterval(timer);
    timer=null;
    seconds=0;
    minutes=0;
    hours=0;
    display.textContent='00:00:00';
    lapbutton.hidden=true;
    laps.innerHTML='';
    laps.style.display='none';     
    lapCount=0; 
});
lapbutton.addEventListener('click',function(){
    lapCount++;
    let li=document.createElement('li');
    li.textContent='Lap'+lapCount+'-'+display.textContent;
    laps.appendChild(li);
    laps.style.display='block';
});
