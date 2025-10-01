let body = document.querySelector("body");
let btng = document.querySelector("#G");
let btnr = document.querySelector("#R");
let btnb = document.querySelector("#B");
let btno = document.querySelector("#O");
let btnrd = document.querySelector("#Rd");



btng.addEventListener("click", function colorchange(){
    body.style.backgroundColor = "green"
    });
btnr.addEventListener("click",function colorchange(){
    body.style.backgroundColor = "red"
    });
btnb.addEventListener("click",function colorchange(){
    body.style.backgroundColor = "blue"
    });
btno.addEventListener("click",function colorchange(){
    body.style.backgroundColor = "orange"
    });
btnrd.addEventListener("click",function colorchange(){
const red = Math.round(Math.random() * 255);
const green = Math.round(Math.random() * 255);
const blue = Math.round(Math.random() * 255);
const color = `rgb(${red}, ${green}, ${blue})`
body.style.backgroundColor = color;});