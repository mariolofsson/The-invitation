document.addEventListener("DOMContentLoaded", () => {

const screens = document.querySelectorAll(".screen");
const curtains = document.getElementById("curtains");
const mask = document.getElementById("mask");
const cta = document.getElementById("cta");
const ticket = document.getElementById("ticket");
const button = document.getElementById("openButton");

let current = 0;


function nextScreen(){

if(current < screens.length){
screens[current].classList.remove("active");
}

current++;

if(current < screens.length){

screens[current].classList.add("active");

}

else{

curtains.classList.add("show");


setTimeout(()=>{

mask.classList.add("show");

},2000);



setTimeout(()=>{

cta.classList.add("show");

},4000);

}

}



setInterval(nextScreen,2500);



button.addEventListener("click",()=>{

ticket.classList.add("show");

cta.classList.remove("show");

});



});



function openVoucher(){

window.open(
"voucher/Phantom-Voucher.pdf",
"_blank"
);

}