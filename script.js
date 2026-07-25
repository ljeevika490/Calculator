const display = document.getElementById("display");
const scientific = document.getElementById("scientific");
const modeBtn = document.getElementById("modeBtn");
const angleBtn = document.getElementById("angleBtn");
const modeTitle = document.getElementById("modeTitle");

let scientificMode = false;
let degreeMode = true;
let lastAnswer = 0;
let memory = 0;

// ---------------- BASIC FUNCTIONS ----------------

function append(value){
    if(display.value === "Error")
        display.value = "";

    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function del(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = display.value;

        expression = expression.replace(/÷/g,"/");
        expression = expression.replace(/×/g,"*");

        lastAnswer = eval(expression);

        display.value = lastAnswer;

    }

    catch{

        display.value = "Error";

    }

}

// ---------------- MODE SWITCH ----------------

function toggleMode(){

    scientificMode = !scientificMode;

    if(scientificMode){

        scientific.style.display = "grid";

        modeBtn.innerHTML = "Normal";

        modeTitle.innerHTML = "Scientific Calculator";

    }

    else{

        scientific.style.display = "none";

        modeBtn.innerHTML = "Scientific";

        modeTitle.innerHTML = "Normal Calculator";

    }

}

// ---------------- DEG / RAD ----------------

function toggleAngle(){

    degreeMode = !degreeMode;

    angleBtn.innerHTML = degreeMode ? "DEG" : "RAD";

}

// ---------------- UTILITIES ----------------

function getValue(){

    return parseFloat(display.value);

}

function setValue(value){

    if(isNaN(value))
        display.value = "Error";
    else{
        display.value = value;
        lastAnswer = value;
    }

}

// ---------------- SCIENTIFIC FUNCTIONS ----------------

// π

function pi(){

    display.value += Math.PI;

}

// e

function e(){

    display.value += Math.E;

}

// Answer

function ans(){

    display.value += lastAnswer;

}

// Square

function square(){

    let x = getValue();

    setValue(x*x);

}

// Cube

function cube(){

    let x = getValue();

    setValue(x*x*x);

}

// Square Root

function sqrt(){

    let x = getValue();

    setValue(Math.sqrt(x));

}

// Cube Root

function cbrt(){

    let x = getValue();

    setValue(Math.cbrt(x));

}

// Power

function power(){

    append("**");

}

// Reciprocal

function inverse(){

    let x = getValue();

    setValue(1/x);

}

// Absolute

function abs(){

    let x = getValue();

    setValue(Math.abs(x));

}

// Percentage

function percent(){

    let x = getValue();

    setValue(x/100);

}

// ---------------- TRIGONOMETRIC FUNCTIONS ----------------

function toRadians(x){
    return degreeMode ? x * Math.PI / 180 : x;
}

function toDegrees(x){
    return degreeMode ? x * 180 / Math.PI : x;
}

// sin
function sin(){

    let x = getValue();

    setValue(Math.sin(toRadians(x)));

}

// cos
function cos(){

    let x = getValue();

    setValue(Math.cos(toRadians(x)));

}

// tan
function tan(){

    let x = getValue();

    setValue(Math.tan(toRadians(x)));

}

// sin⁻¹
function asin(){

    let x = getValue();

    setValue(toDegrees(Math.asin(x)));

}

// cos⁻¹
function acos(){

    let x = getValue();

    setValue(toDegrees(Math.acos(x)));

}

// tan⁻¹
function atan(){

    let x = getValue();

    setValue(toDegrees(Math.atan(x)));

}

// ---------------- LOGARITHMS ----------------

// log base 10
function log10(){

    let x = getValue();

    if(x <= 0){

        display.value = "Error";

        return;

    }

    setValue(Math.log10(x));

}

// natural log
function ln(){

    let x = getValue();

    if(x <= 0){

        display.value = "Error";

        return;

    }

    setValue(Math.log(x));

}

// ---------------- EXPONENTIALS ----------------

// e^x
function exp(){

    let x = getValue();

    setValue(Math.exp(x));

}

// 10^x
function tenPower(){

    let x = getValue();

    setValue(Math.pow(10,x));

}

// ---------------- FACTORIAL ----------------

function factorial(){

    let n = getValue();

    if(n < 0 || !Number.isInteger(n)){

        display.value = "Error";

        return;

    }

    let fact = 1;

    for(let i = 2; i <= n; i++){

        fact *= i;

    }

    setValue(fact);

}

// ---------------- MEMORY FUNCTIONS ----------------

function mc(){

    memory = 0;

}

function mr(){

    display.value = memory;

}

function mPlus(){

    memory += getValue();

}

function mMinus(){

    memory -= getValue();

}

// ---------------- EXTRA FUNCTIONS ----------------

// random number

function random(){

    setValue(Math.random());

}

// floor

function floor(){

    setValue(Math.floor(getValue()));

}

// ceil

function ceil(){

    setValue(Math.ceil(getValue()));

}

// round

function round(){

    setValue(Math.round(getValue()));

}

// ---------------- ADVANCED OPERATIONS ----------------

// nth root
function nthRoot(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value = "Use: x,y";

        return;

    }

    let x = Number(values[0]);
    let n = Number(values[1]);

    setValue(Math.pow(x,1/n));

}


// modulus
function mod(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value="Use:a,b";

        return;

    }

    setValue(Number(values[0]) % Number(values[1]));

}


// permutation nPr

function nPr(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value="Use:n,r";

        return;

    }

    let n = Number(values[0]);
    let r = Number(values[1]);

    setValue(fact(n)/fact(n-r));

}


// combination nCr

function nCr(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value="Use:n,r";

        return;

    }

    let n = Number(values[0]);
    let r = Number(values[1]);

    setValue(
        fact(n)/(fact(r)*fact(n-r))
    );

}


// factorial helper

function fact(n){

    let result=1;

    for(let i=2;i<=n;i++){

        result*=i;

    }

    return result;

}


// ---------------- KEYBOARD SUPPORT ----------------


document.addEventListener("keydown",function(event){

    let key = event.key;


    // Numbers and operators

    if(
        (key>="0" && key<="9") ||
        "+-*/.%()".includes(key)
    ){

        append(key);

    }


    // Enter = Calculate

    else if(key==="Enter"){

        calculate();

    }


    // Backspace

    else if(key==="Backspace"){

        del();

    }


    // Escape = Clear

    else if(key==="Escape"){

        clearDisplay();

    }


});


// ---------------- ENTER SUPPORT ----------------


display.addEventListener(
"keypress",
function(event){

    if(event.key==="Enter"){

        calculate();

    }

});


// ---------------- SAFE CALCULATION ----------------


function safeCalculate(){

    try{

        let result = Function(
            '"use strict";return ('+
            display.value+
            ')'
        )();

        setValue(result);

    }

    catch{

        display.value="Error";

    }

}


// ---------------- AUTO CLEAR ERROR ----------------


display.addEventListener(
"input",
function(){

    if(display.value==="Error"){

        display.value="";

    }

});

// ---------------- ADVANCED OPERATIONS ----------------

// nth root
function nthRoot(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value = "Use: x,y";

        return;

    }

    let x = Number(values[0]);
    let n = Number(values[1]);

    setValue(Math.pow(x,1/n));

}


// modulus
function mod(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value="Use:a,b";

        return;

    }

    setValue(Number(values[0]) % Number(values[1]));

}


// permutation nPr

function nPr(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value="Use:n,r";

        return;

    }

    let n = Number(values[0]);
    let r = Number(values[1]);

    setValue(fact(n)/fact(n-r));

}


// combination nCr

function nCr(){

    let values = display.value.split(",");

    if(values.length !== 2){

        display.value="Use:n,r";

        return;

    }

    let n = Number(values[0]);
    let r = Number(values[1]);

    setValue(
        fact(n)/(fact(r)*fact(n-r))
    );

}


// factorial helper

function fact(n){

    let result=1;

    for(let i=2;i<=n;i++){

        result*=i;

    }

    return result;

}


// ---------------- KEYBOARD SUPPORT ----------------


// ---------------- KEYBOARD SUPPORT ----------------

document.addEventListener("keydown", function(event){

    let key = event.key;

    // Prevent duplicate typing
    event.preventDefault();


    if(
        (key >= "0" && key <= "9") ||
        "+-*/.%()".includes(key)
    ){

        append(key);

    }


    else if(key === "Enter"){

        calculate();

    }


    else if(key === "Backspace"){

        del();

    }


    else if(key === "Escape"){

        clearDisplay();

    }

});


// ---------------- ENTER SUPPORT ----------------


display.addEventListener(
"keypress",
function(event){

    if(event.key==="Enter"){

        calculate();

    }

});


// ---------------- SAFE CALCULATION ----------------


function safeCalculate(){

    try{

        let result = Function(
            '"use strict";return ('+
            display.value+
            ')'
        )();

        setValue(result);

    }

    catch{

        display.value="Error";

    }

}


// ---------------- AUTO CLEAR ERROR ----------------


display.addEventListener(
"input",
function(){

    if(display.value==="Error"){

        display.value="";

    }

});