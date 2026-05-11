let params = new URLSearchParams(window.location.search);
let mode = params.get("mode");

// ================= EASY MODE (5 SETS) =================
let easySets = [
    [
        {q: "2 + 2 = ?", options: ["2", "4", "6", "8"], ans: "4"},
        {q: "Capital of India?", options: ["Delhi", "Mumbai", "Pune", "Goa"], ans: "Delhi"},
        {q: "5 x 2 = ?", options: ["10", "15", "5", "20"], ans: "10"},
        {q: "Which is a fruit?", options: ["Carrot", "Apple", "Potato", "Onion"], ans: "Apple"},
        {q: "How many days in a week?", options: ["5", "6", "7", "8"], ans: "7"}
    ],
    [
        {q: "10 - 3 = ?", options: ["5", "6", "7", "8"], ans: "7"},
        {q: "Which is a color?", options: ["Dog", "Blue", "Chair", "Milk"], ans: "Blue"},
        {q: "Capital of Maharashtra?", options: ["Delhi", "Mumbai", "Nagpur", "Pune"], ans: "Mumbai"},
        {q: "3 x 3 = ?", options: ["6", "9", "12", "15"], ans: "9"},
        {q: "Which is an animal?", options: ["Lion", "Car", "Book", "Pen"], ans: "Lion"}
    ],
    [
        {q: "6 + 4 = ?", options: ["8", "9", "10", "11"], ans: "10"},
        {q: "Which is a vegetable?", options: ["Mango", "Potato", "Banana", "Apple"], ans: "Potato"},
        {q: "Sun rises in?", options: ["North", "South", "East", "West"], ans: "East"},
        {q: "How many months in a year?", options: ["10", "11", "12", "13"], ans: "12"},
        {q: "Opposite of Hot?", options: ["Warm", "Cold", "Cool", "Boil"], ans: "Cold"}
    ],
    [
        {q: "8 - 5 = ?", options: ["1", "2", "3", "4"], ans: "3"},
        {q: "Which is a shape?", options: ["Circle", "Tiger", "Table", "Water"], ans: "Circle"},
        {q: "Which is a day?", options: ["January", "Monday", "Blue", "Milk"], ans: "Monday"},
        {q: "4 x 2 = ?", options: ["6", "8", "10", "12"], ans: "8"},
        {q: "How many letters in English alphabet?", options: ["24", "25", "26", "27"], ans: "26"}
    ],
    [
        {q: "7 + 1 = ?", options: ["6", "7", "8", "9"], ans: "8"},
        {q: "Which is a bird?", options: ["Dog", "Cat", "Parrot", "Cow"], ans: "Parrot"},
        {q: "Which is a drink?", options: ["Water", "Stone", "Sand", "Wood"], ans: "Water"},
        {q: "9 - 2 = ?", options: ["6", "7", "8", "9"], ans: "7"},
        {q: "National animal of India?", options: ["Lion", "Tiger", "Elephant", "Horse"], ans: "Tiger"}
    ]
];


// ================= MEDIUM MODE (5 SETS) =================
let mediumSets = [
    [
        {q: "Which is the largest planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], ans: "Jupiter"},
        {q: "15 + 25 = ?", options: ["30", "40", "35", "45"], ans: "40"},
        {q: "HTML stands for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Mark Language", "None"], ans: "Hyper Text Markup Language"},
        {q: "5² = ?", options: ["10", "15", "20", "25"], ans: "25"},
        {q: "Which is a programming language?", options: ["HTML", "CSS", "Python", "HTTP"], ans: "Python"}
    ],
    [
        {q: "100 / 4 = ?", options: ["20", "25", "30", "40"], ans: "25"},
        {q: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], ans: "2"},
        {q: "CSS stands for?", options: ["Creative Style Sheet", "Cascading Style Sheets", "Computer Style Sheet", "None"], ans: "Cascading Style Sheets"},
        {q: "Which is used for database?", options: ["SQL", "HTML", "CSS", "PNG"], ans: "SQL"},
        {q: "Largest ocean?", options: ["Indian", "Pacific", "Atlantic", "Arctic"], ans: "Pacific"}
    ],
    [
        {q: "12 x 12 = ?", options: ["124", "144", "154", "164"], ans: "144"},
        {q: "Capital of Japan?", options: ["Beijing", "Tokyo", "Seoul", "Bangkok"], ans: "Tokyo"},
        {q: "Which is a search engine?", options: ["Chrome", "Google", "Windows", "Linux"], ans: "Google"},
        {q: "How many continents?", options: ["5", "6", "7", "8"], ans: "7"},
        {q: "Binary of 2 is?", options: ["10", "11", "01", "00"], ans: "10"}
    ],
    [
        {q: "50% of 200 = ?", options: ["50", "100", "150", "200"], ans: "100"},
        {q: "Which is a web browser?", options: ["Firefox", "Python", "MySQL", "Android"], ans: "Firefox"},
        {q: "RAM stands for?", options: ["Read Access Memory", "Random Access Memory", "Run Access Memory", "None"], ans: "Random Access Memory"},
        {q: "Which is NOT an OS?", options: ["Windows", "Linux", "Mac", "HTML"], ans: "HTML"},
        {q: "Speed of light approx?", options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10⁵ m/s", "3×10⁴ m/s"], ans: "3×10⁸ m/s"}
    ],
    [
        {q: "Which is a backend language?", options: ["CSS", "HTML", "Java", "PNG"], ans: "Java"},
        {q: "Square root of 81?", options: ["7", "8", "9", "10"], ans: "9"},
        {q: "Which is a cloud platform?", options: ["AWS", "Excel", "Paint", "Word"], ans: "AWS"},
        {q: "Which is a valid email symbol?", options: ["#", "@", "$", "&"], ans: "@"},
        {q: "Which is the largest desert?", options: ["Sahara", "Gobi", "Thar", "Kalahari"], ans: "Sahara"}
    ]
];


// ================= HARD MODE (5 SETS) =================
let hardSets = [
    [
        {q: "Who invented JavaScript?", options: ["Bill Gates", "Brendan Eich", "Elon Musk", "Mark Zuckerberg"], ans: "Brendan Eich"},
        {q: "Square root of 625?", options: ["15", "20", "25", "30"], ans: "25"},
        {q: "CSS property for bold text?", options: ["font-weight", "text-bold", "font-style", "weight"], ans: "font-weight"},
        {q: "What does DOM stand for?", options: ["Document Object Model", "Data Object Model", "Digital Output Mode", "None"], ans: "Document Object Model"},
        {q: "Which is NOT a JS data type?", options: ["String", "Boolean", "Float", "Undefined"], ans: "Float"}
    ],
    [
        {q: "Which company developed Java?", options: ["Sun Microsystems", "Google", "Microsoft", "Apple"], ans: "Sun Microsystems"},
        {q: "HTTP stands for?", options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "Hyper Transfer Text Process", "None"], ans: "HyperText Transfer Protocol"},
        {q: "What is 2³?", options: ["4", "6", "8", "10"], ans: "8"},
        {q: "Which is used for version control?", options: ["Git", "Chrome", "Excel", "Linux"], ans: "Git"},
        {q: "SQL command to fetch data?", options: ["SELECT", "GET", "FETCH", "PULL"], ans: "SELECT"}
    ],
    [
        {q: "What is the value of PI?", options: ["3.12", "3.14", "3.41", "3.24"], ans: "3.14"},
        {q: "Which is a NoSQL DB?", options: ["MySQL", "MongoDB", "Oracle", "Postgres"], ans: "MongoDB"},
        {q: "Which is a JS framework?", options: ["React", "Python", "C", "SQL"], ans: "React"},
        {q: "Which is fastest memory?", options: ["RAM", "Cache", "Hard Disk", "CD"], ans: "Cache"},
        {q: "Which is NOT a loop in JS?", options: ["for", "while", "repeat", "do-while"], ans: "repeat"}
    ],
    [
        {q: "Which tag is used for JS?", options: ["<js>", "<javascript>", "<script>", "<code>"], ans: "<script>"},
        {q: "Which is not a CSS unit?", options: ["px", "em", "kg", "%"], ans: "kg"},
        {q: "What does API mean?", options: ["Application Programming Interface", "App Program Internet", "Advanced Program Interface", "None"], ans: "Application Programming Interface"},
        {q: "Linux is an example of?", options: ["Hardware", "Operating System", "Browser", "Compiler"], ans: "Operating System"},
        {q: "What is 7! (factorial)?", options: ["5040", "720", "120", "840"], ans: "5040"}
    ],
    [
        {q: "Which protocol is secure?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], ans: "HTTPS"},
        {q: "What is 15²?", options: ["215", "225", "235", "245"], ans: "225"},
        {q: "Which is a Python framework?", options: ["Django", "React", "Bootstrap", "Node"], ans: "Django"},
        {q: "Which is used for styling?", options: ["HTML", "CSS", "JS", "SQL"], ans: "CSS"},
        {q: "1 byte = ?", options: ["4 bits", "8 bits", "16 bits", "32 bits"], ans: "8 bits"}
    ]
];


// ================= TIME ATTACK MODE (5 SETS) =================
let timeSets = [
    [
        {q: "Fastest animal?", options: ["Tiger", "Cheetah", "Lion", "Dog"], ans: "Cheetah"},
        {q: "10 x 10 = ?", options: ["10", "50", "100", "150"], ans: "100"},
        {q: "Which is a programming language?", options: ["HTML", "CSS", "Python", "HTTP"], ans: "Python"},
        {q: "5 + 7 = ?", options: ["10", "11", "12", "13"], ans: "12"},
        {q: "Which is a fruit?", options: ["Potato", "Apple", "Carrot", "Onion"], ans: "Apple"}
    ],
    [
        {q: "20 - 8 = ?", options: ["10", "11", "12", "13"], ans: "12"},
        {q: "Capital of USA?", options: ["New York", "Washington DC", "Texas", "California"], ans: "Washington DC"},
        {q: "3 x 5 = ?", options: ["10", "15", "20", "25"], ans: "15"},
        {q: "Largest continent?", options: ["Africa", "Asia", "Europe", "Australia"], ans: "Asia"},
        {q: "Opposite of Big?", options: ["Small", "Tall", "Fast", "Slow"], ans: "Small"}
    ],
    [
        {q: "Which is a browser?", options: ["Chrome", "Python", "Java", "C"], ans: "Chrome"},
        {q: "4 + 6 = ?", options: ["8", "9", "10", "11"], ans: "10"},
        {q: "National bird of India?", options: ["Peacock", "Parrot", "Crow", "Eagle"], ans: "Peacock"},
        {q: "12 / 3 = ?", options: ["2", "3", "4", "5"], ans: "4"},
        {q: "Which is a vegetable?", options: ["Banana", "Potato", "Mango", "Grapes"], ans: "Potato"}
    ],
    [
        {q: "9 + 8 = ?", options: ["15", "16", "17", "18"], ans: "17"},
        {q: "Which is a country?", options: ["Mumbai", "India", "Delhi", "Asia"], ans: "India"},
        {q: "How many hours in a day?", options: ["12", "18", "24", "30"], ans: "24"},
        {q: "7 x 6 = ?", options: ["36", "42", "48", "56"], ans: "42"},
        {q: "Which is a drink?", options: ["Water", "Stone", "Chair", "Paper"], ans: "Water"}
    ],
    [
        {q: "6 x 6 = ?", options: ["30", "32", "34", "36"], ans: "36"},
        {q: "Capital of France?", options: ["Berlin", "Paris", "London", "Rome"], ans: "Paris"},
        {q: "Which is an OS?", options: ["Windows", "Google", "Chrome", "HTML"], ans: "Windows"},
        {q: "100 - 55 = ?", options: ["35", "40", "45", "50"], ans: "45"},
        {q: "Which is a shape?", options: ["Circle", "Dog", "Car", "Pen"], ans: "Circle"}
    ]
];


// ================= FUNCTION: RANDOM SET PICK =================
function getRandomSet(sets){
    let randomIndex = Math.floor(Math.random() * sets.length);
    return sets[randomIndex];
}


// ================= MODE SETTINGS =================
let questions = [];
let timeLimit = 0;

if(mode === "easy"){
    questions = getRandomSet(easySets);
    timeLimit = 60;
}
else if(mode === "medium"){
    questions = getRandomSet(mediumSets);
    timeLimit = 45;
}
else if(mode === "hard"){
    questions = getRandomSet(hardSets);
    timeLimit = 30;
}
else if(mode === "time"){
    questions = getRandomSet(timeSets);
    timeLimit = 15;
}
else{
    alert("No mode selected! Returning home.");
    window.location.href = "index.html";
}


// ================= QUIZ VARIABLES =================
let currentIndex = 0;
let score = 0;
let selectedAnswer = "";


// ================= TIMER =================
let timer = timeLimit;
document.getElementById("time").innerText = timer;

let interval = setInterval(function(){
    timer--;
    document.getElementById("time").innerText = timer;

    if(timer <= 0){
        clearInterval(interval);
        finishQuiz();
    }
}, 1000);


// ================= LOAD QUESTION =================
function loadQuestion(){
    selectedAnswer = "";
    document.getElementById("options").innerHTML = "";

    document.getElementById("question").innerText = questions[currentIndex].q;

    questions[currentIndex].options.forEach(option => {
        let div = document.createElement("div");
        div.classList.add("option");
        div.innerText = option;

        div.onclick = function(){
            selectedAnswer = option;

            document.querySelectorAll(".option").forEach(btn => btn.classList.remove("selected"));
            div.classList.add("selected");
        };

        document.getElementById("options").appendChild(div);
    });
}


// ================= NEXT BUTTON =================
document.getElementById("nextBtn").addEventListener("click", function(){

    if(selectedAnswer === ""){
        alert("Please select an option!");
        return;
    }

    if(selectedAnswer === questions[currentIndex].ans){
        score++;
    }

    currentIndex++;

    if(currentIndex < questions.length){
        loadQuestion();
    }
    else{
        finishQuiz();
    }
});


// ================= FINISH QUIZ =================
function finishQuiz(){
    localStorage.setItem("score", score);
    localStorage.setItem("total", questions.length);
    localStorage.setItem("mode", mode);

    window.location.href = "result.html";
}

loadQuestion();