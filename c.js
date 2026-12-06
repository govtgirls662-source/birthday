const noButton = document.getElementById("noButton");
const yesButton = document.getElementById("yesButton");

const question = document.getElementById("question");
const subtext = document.getElementById("subtext");

const buttons = document.getElementById("buttons");
const content = document.querySelector(".content");
const nextScreen = document.getElementById("nextScreen");

let noClicks = 0;

const messages = [
    "Wait... why did you click no? ",
    "Are you really sure? ♡",
    "Please reconsider...",
    "The cat is getting sad now...",
    "Okay, now you have to say yes!"
];

noButton.addEventListener("click", function () {

    noClicks++;
    document.getElementById("happyCat").style.display = "none";
    document.getElementById("angryCat").style.display = "block";
    const messageIndex = Math.min(
        noClicks - 1,
        messages.length - 1
    );

    subtext.textContent = messages[messageIndex];

    // Make the No button smaller each time
    const newScale = Math.max(
        0,
        1 - noClicks * 0.2
    );

    noButton.style.transform = `scale(${newScale})`;

    // Make it disappear after several clicks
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