let display = document.getElementById("display");
let toggleBtn = document.getElementById("toggleScientific");
let scientificPanel = document.getElementById("scientificPanel");
toggleBtn.addEventListener("click",()=>{
     scientificPanel.classList.toggle("show");
     if (scientificPanel.classList.contains("show")) {
        toggleBtn.innerText = "Scientific ▲";
     } else {
        toggleBtn.innerText = "Scientific ▼";
     }
});
function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value="";
}

function deleteLast() {
    display.value = display.value.slice(0,-1);
}

function calculate() {
    try {
        display.value = eval(display.value)
    } catch {
        display.value = "Error";
    }
}

let themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeBtn.innerText="Light Mode"
    } else {
        themeBtn.innerText="Dark Mode"
    }
});

document.addEventListener("keydown",(event)=>{
    let key = event.key;
    if (isNaN(key)||['+','-','*','/','%','.'].includes(key)) {
        appendValue(key);
    }
    else if (key==="Enter") {
        calculate();
    }
    else if (key === "Backspace") {
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});