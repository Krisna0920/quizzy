let score = localStorage.getItem("score");
let total = localStorage.getItem("total");
let mode = localStorage.getItem("mode");

document.getElementById("resultText").innerText =
    "Mode: " + mode.toUpperCase() + " | Score: " + score + "/" + total;

function goHome(){
    window.location.href = "index.html";
}