const CHALLENGES = {
    "oauth": {
        filename: "oauth.exe",
        title: "OAuth Account Takeover",

        thumbnail: "thumbs/oauth.webp",

        category: "Web",
        difficulty: "Hard",
        points: 500,
        author: "hxuu",
        solves: 12,

        description:
            "Exploit an OAuth2 implementation with subtle flaws involving redirect URI validation, authorization code handling and token exchange.",

        files: [
            "chall.tar.gz",
            "docker-compose.yml"
        ],

        hints: [
            "Read RFC6749 carefully.",
            "Pay attention to redirect_uri validation."
        ]
    },

    "funny-lfr": {

        filename: "funny_lfr.exe",

        title: "Funny LFR",

        thumbnail: "thumbs/funny-lfr.webp",

        category: "Web",

        difficulty: "Easy",

        points: 100,

        author: "hxuu",

        solves: 142,

        description:
            "Recover the hidden flag from a vulnerable PHP application exposing an unusual local file retrieval primitive.",

        files: [
            "chall.zip"
        ],

        hints: [
            "PHP streams are interesting.",
            "Not every path is normalized."
        ]
    },

    "serial-killer": {

        filename: "serial_killer.exe",

        title: "Serial Killer",

        thumbnail: "thumbs/serial.webp",

        category: "Reverse",

        difficulty: "Medium",

        points: 300,

        author: "hxuu",

        solves: 38,

        description:
            "Reverse engineer a stripped executable and recover the serial verification routine.",

        files: [
            "serial.zip"
        ],

        hints: [
            "Look for strcmp.",
            "The validation routine is not obfuscated."
        ]
    }
};


/****************************************************/
/* Helpers                                           */
/****************************************************/

function $(id) {
    return document.getElementById(id);
}

const params = new URLSearchParams(window.location.search);

const id = params.get("id");


if (!id || !(id in CHALLENGES)) {

    window.location.href = "challenges.html";

}

const challenge = CHALLENGES[id];


/****************************************************/
/* Populate page                                    */
/****************************************************/

document.title = challenge.title + " • HxuuVault";

$("window-name").textContent = challenge.filename;

$("title").textContent = challenge.title;

$("thumbnail").src = challenge.thumbnail;

$("thumbnail").alt = challenge.title;

$("category").textContent = challenge.category;

$("difficulty").textContent = challenge.difficulty;

$("points").textContent = challenge.points;

$("author").textContent = challenge.author;

$("solves").textContent = challenge.solves;

$("description").textContent = challenge.description;


/****************************************************/
/* Downloads                                         */
/****************************************************/

const downloads = $("downloads");

downloads.innerHTML = "";

challenge.files.forEach(file => {

    const li = document.createElement("li");

    const a = document.createElement("a");

    a.href = "#";

    a.textContent = file;

    li.appendChild(a);

    downloads.appendChild(li);

});


/****************************************************/
/* Hints                                             */
/****************************************************/

const hints = $("hints");

hints.innerHTML = "";

challenge.hints.forEach((hint, index) => {

    const details = document.createElement("details");

    const summary = document.createElement("summary");

    summary.textContent = `Hint #${index + 1}`;

    details.appendChild(summary);

    details.append(hint);

    hints.appendChild(details);

});


/****************************************************/
/* Statistics                                        */
/****************************************************/

const stats = document.querySelector(".stats");

stats.innerHTML = `

<div>

    <strong>${challenge.solves}</strong>

    Solves

</div>

<div>

    <strong>${challenge.difficulty}</strong>

    Difficulty

</div>

<div>

    <strong>${challenge.points}</strong>

    Points

</div>

`;


/****************************************************/
/* Submit                                            */
/****************************************************/

const button = document.querySelector(".submit-row button");

button.addEventListener("click", () => {

    const flag = $("flag").value.trim();

    if (!flag) {

        alert("Enter a flag.");

        return;

    }

    button.textContent = "Verifying...";

    button.disabled = true;

    setTimeout(() => {

        alert("Backend not implemented yet.");

        button.textContent = "Submit";

        button.disabled = false;

    }, 900);

});


/****************************************************/
/* Window buttons                                    */
/****************************************************/

const windowButtons = document.querySelectorAll(".window-buttons button");

windowButtons[2].addEventListener("click", () => {

    window.location.href = "challenges.html";

});

windowButtons[1].addEventListener("click", () => {

    document.querySelector(".window").classList.toggle("maximized");

});

windowButtons[0].addEventListener("click", () => {

    document.querySelector(".window-body").classList.toggle("hidden");

});
