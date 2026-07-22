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
        description: "Exploit an OAuth2 implementation with subtle flaws involving redirect URI validation, authorization code handling, and token exchange.",
        files: ["chall.tar.gz", "docker-compose.yml"],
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
        description: "Recover the hidden flag from a vulnerable PHP application exposing an unusual local file retrieval primitive.",
        files: ["chall.zip"],
        hints: [
            "PHP streams are interesting.",
            "Not every path is normalized."
        ]
    }
};

const modal = document.getElementById("challenge-modal");
const closeBtn = document.getElementById("modal-close-btn");

function openChallengeModal(id) {
    const challenge = CHALLENGES[id];
    if (!challenge) return;

    // Populate modal fields
    document.getElementById("modal-window-name").textContent = `C:\\> RUN ${challenge.filename.toUpperCase()}`;
    document.getElementById("modal-title").textContent = challenge.title;
    document.getElementById("modal-thumbnail").src = challenge.thumbnail;
    document.getElementById("modal-category").textContent = challenge.category;
    document.getElementById("modal-difficulty").textContent = challenge.difficulty;
    document.getElementById("modal-points").textContent = `${challenge.points} PTS`;
    document.getElementById("modal-author").textContent = challenge.author;
    document.getElementById("modal-description").textContent = challenge.description;

    // Populate Stats
    const stats = document.getElementById("modal-stats");
    if (stats) {
        stats.innerHTML = `
            <div><strong>${challenge.solves}</strong> Solves</div>
            <div><strong>${challenge.difficulty}</strong> Difficulty</div>
            <div><strong>${challenge.points}</strong> Points</div>
        `;
    }

    // Populate Downloads
    const downloads = document.getElementById("modal-downloads");
    if (downloads) {
        downloads.innerHTML = "";
        challenge.files.forEach(file => {
            const li = document.createElement("li");
            li.innerHTML = `<a href="#" download="${file}"><span class="icon">💾</span> ${file}</a>`;
            downloads.appendChild(li);
        });
    }

    // Populate Hints
    const hints = document.getElementById("modal-hints");
    if (hints) {
        hints.innerHTML = "";
        challenge.hints.forEach((hintText, index) => {
            const details = document.createElement("details");
            details.innerHTML = `<summary>Hint #${index + 1}</summary><p>${hintText}</p>`;
            hints.appendChild(details);
        });
    }

    // Reset input
    const flagInput = document.getElementById("modal-flag");
    if (flagInput) flagInput.value = "";

    // Display modal
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Prevent background scrolling
}

function closeChallengeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
}

// Event Listeners for Open Buttons
document.querySelectorAll(".open-challenge-btn").forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const challengeId = button.getAttribute("data-id");
        openChallengeModal(challengeId);
    });
});

// Close Modal Events
if (closeBtn) closeBtn.addEventListener("click", closeChallengeModal);

modal.addEventListener("click", (e) => {
    if (e.target === modal) closeChallengeModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeChallengeModal();
    }
    // Ctrl+K / Cmd+K Hotkey
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('challenge-search');
        if (searchInput) searchInput.focus();
    }
});

// Flag Submission Handling
const submitBtn = document.getElementById("modal-submit-btn");
if (submitBtn) {
    submitBtn.addEventListener("click", () => {
        const flagInput = document.getElementById("modal-flag");
        const flag = flagInput ? flagInput.value.trim() : "";

        if (!flag) {
            alert("Please enter a flag.");
            return;
        }

        submitBtn.textContent = "Verifying...";
        submitBtn.disabled = true;

        setTimeout(() => {
            alert("Backend verification not implemented yet.");
            submitBtn.textContent = "SUBMIT";
            submitBtn.disabled = false;
        }, 900);
    });
}
