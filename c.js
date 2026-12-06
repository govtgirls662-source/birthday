const noButton = document.getElementById("noButton");
const yesButton = document.getElementById("yesButton");

const subtext = document.getElementById("subtext");

const content = document.querySelector(".content");
const nextScreen = document.getElementById("nextScreen");

const happyCat = document.getElementById("happyCat");
const sadCat = document.getElementById("sadCat");
const angryCat = document.getElementById("angryCat");

let noClicks = 0;

const messages = [
    "Wait... why did you click no?",
    "Are you really sure? ♡",
    "Please reconsider...",
    "The cat is getting sad now...",
    "Okay, now you have to say yes!"
];

noButton.addEventListener("click", function () {

    noClicks++;

    const messageIndex = Math.min(
        noClicks - 1,
        messages.length - 1
    );

    subtext.textContent = messages[messageIndex];

    // Hide all cats
    happyCat.style.display = "none";
    sadCat.style.display = "none";
    angryCat.style.display = "none";

    // Show the sad cat only with the sad message
    if (noClicks === 4) {
        sadCat.style.display = "block";
    } else {
        angryCat.style.display = "block";
    }

    // Make the No button smaller
    const newScale = Math.max(
        0,
        1 - noClicks * 0.2
    );

    noButton.style.transform = `scale(${newScale})`;

    // Hide No after 5 clicks
    if (noClicks >= 5) {
        noButton.style.display = "none";

        subtext.textContent =
            "Looks like Yes is your only choice now ♡";
    }

});

yesButton.addEventListener("click", function () {

    content.style.display = "none";

    nextScreen.classList.add("show");

});