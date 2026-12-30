// CHANGE THESE MESSAGES TO YOUR OWN WORDS

const flowerMessages = [

    "You make even my ordinary days feel special. 🌸",

    "I hope you always find a reason to smile ofc (me). ❤️",

    "If happiness had a face, I think it would remind me of you. 🌷",

    "Thank you for all the little moments that mean so much to me. 💗",

    "No matter how busy life gets, you will always be important to me. 🌻",

    "I hope this little garden makes your day a little brighter . 🪻"

];


// CHANGE SCREENS

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// FLOWER MESSAGES

function showMessage(index) {

    const messageBox = document.getElementById("messageBox");

    const messageText = document.getElementById("messageText");

    messageText.textContent = flowerMessages[index];

    messageBox.classList.add("show");

}


function closeMessage() {

    document.getElementById("messageBox")
        .classList.remove("show");

}


// OPEN THE LOVE LETTER

let letterOpened = false;

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    const envelope = document.getElementById("envelope");

    const openButton = document.getElementById("openButton");

    const finalButton = document.getElementById("finalButton");

    const hint = document.getElementById("letterHint");

    envelope.classList.add("open");

    openButton.classList.add("hidden");

    hint.textContent = "I hope you like my little letter. ❤️";

    setTimeout(() => {

        finalButton.classList.remove("hidden");

    }, 1800);

}


// FLOATING PETALS

const petalsContainer = document.getElementById("petals");

const petalSymbols = ["🌸", "🌷", "💗", "🌺"];

function createPetal() {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.textContent =
        petalSymbols[Math.floor(Math.random() * petalSymbols.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    petal.style.fontSize =
        (12 + Math.random() * 15) + "px";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 11000);

}


// CREATE PETALS EVERY 500 MILLISECONDS

setInterval(createPetal, 500);

// ===== GARDEN UPGRADE =====

// Messages for the 3 new flowers (change them if you like)
flowerMessages.push(
    "Official notice: you are cuter than this flower. The flower is upset about it. 🌼",
    "A whole bouquet, because one flower was not enough drama for you. 💐",
    "I'm a cactus. I can't hug you, so Kushal has to do it. he got something to poke with 🌵"
);

// little burst of hearts
function burst(x, y, amount = 8) {
    for (let i = 0; i < amount; i++) {
        const s = document.createElement("span");
        s.className = "pop";
        s.textContent = ["💗", "✨", "🌸"][i % 3];
        s.style.left = x + "px";
        s.style.top = y + "px";
        s.style.setProperty("--x", (Math.random() * 160 - 80) + "px");
        s.style.setProperty("--y", (Math.random() * 160 - 100) + "px");
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 900);
    }
}
document.addEventListener("click", e => e.clientX && burst(e.clientX, e.clientY, 5));

// flower counter
const picked = new Set();
const flowers = document.querySelectorAll(".flower");
flowers.forEach((flower, i) => flower.addEventListener("click", () => {
    picked.add(i);
    flower.classList.add("picked");
    document.querySelector(".message-flower").textContent = flower.firstChild.textContent.trim();
    document.getElementById("counter").textContent = picked.size === flowers.length
        ? "You picked all 9! Prize: one hug, collect from Kushal 🤗"
        : `Flowers picked: ${picked.size} / ${flowers.length}`;
}));

// unfold the letter after the envelope opens, and reset on replay
const area = document.querySelector(".envelope-area");
let unfoldTimer;
document.getElementById("openButton").addEventListener("click", () => {
    unfoldTimer = setTimeout(() => area.classList.add("unfolded"), 1500);
});

const originalShowScreen = showScreen;
showScreen = function (id) {
    closeMessage();
    originalShowScreen(id);
    if (id !== "welcome") return;
    clearTimeout(unfoldTimer);
    letterOpened = false;
    area.classList.remove("unfolded");
    document.getElementById("envelope").classList.remove("open");
    document.getElementById("openButton").classList.remove("hidden");
    document.getElementById("finalButton").classList.add("hidden");
    document.getElementById("letterHint").textContent = "Tap the button to open your letter.";
};

// the "no" button that refuses to be pressed
const no = document.getElementById("no");
const excuses = ["nope 😜", "too slow!", "are you sure??", "wrong button 🙈", "the bee saw that 🐝", "ok just press yes"];
let tries = 0;
function runAway(e) {
    e.preventDefault();
    no.textContent = excuses[tries % excuses.length];
    tries++;
    no.style.translate = `${Math.random() * 100 - 50}px ${Math.random() * 100 - 50}px`;
    document.getElementById("yes").style.scale = Math.min(1 + tries * 0.08, 1.5);
}
["pointerenter", "pointerdown", "click"].forEach(type => no.addEventListener(type, runAway));

document.getElementById("yes").addEventListener("click", () => {
    document.getElementById("question").textContent = "I KNEW IT!! 🎉 No take-backs.";
    no.style.display = "none";
    burst(innerWidth / 2, innerHeight / 2, 40);
});

// the gossiping bee
const beeLines = ["bzz... he likes you a LOT", "I'm not a flower, stop tapping", "he owes you snacks. I heard it",
    "bzz bzz (that means cutie)", "I work here. pay me in honey"];
let beeIndex = 0;
document.getElementById("bee").addEventListener("click", () => {
    document.getElementById("beeTalk").textContent = beeLines[beeIndex++ % beeLines.length];
});
