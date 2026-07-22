const DATA_URL = "challenges.json";

function $(id) {
    return document.getElementById(id);
}

function formatPoints(points) {
    return points == null ? "N/A" : `${points} PTS`;
}

function formatSolves(solves) {
    return solves == null ? "N/A" : `${solves} SOLVES`;
}

function renderFiles(files) {
    const downloads = $("downloads");

    if (!files || files.length === 0) {
        downloads.innerHTML = `<li><span>No source files archived.</span></li>`;
        return;
    }

    downloads.innerHTML = "";
    files.forEach((file) => {
        const li = document.createElement("li");
        const label = document.createElement("span");
        label.textContent = file.label;
        li.appendChild(label);

        if (file.path) {
            const path = document.createElement("span");
            path.className = "file-path";
            path.textContent = file.path;
            li.appendChild(path);
        }

        downloads.appendChild(li);
    });
}

function renderLinks(links) {
    const panel = $("links-panel");
    const list = $("links");

    if (!links || links.length === 0) {
        panel.hidden = true;
        list.innerHTML = "";
        return;
    }

    panel.hidden = false;
    list.innerHTML = "";
    links.forEach((link) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = link.href;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = link.label;
        li.appendChild(a);
        list.appendChild(li);
    });
}

function renderHints(hints) {
    const container = $("hints");

    if (!hints || hints.length === 0) {
        container.innerHTML = `<p>No hints archived.</p>`;
        return;
    }

    container.innerHTML = "";
    hints.forEach((hint, index) => {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        const content = document.createElement("p");

        summary.textContent = `Hint #${index + 1}`;
        content.textContent = hint;

        details.append(summary, content);
        container.appendChild(details);
    });
}

function renderTopics(topics) {
    const panel = $("topics-panel");
    const container = $("topics");

    if (!topics || topics.length === 0) {
        panel.hidden = true;
        container.innerHTML = "";
        return;
    }

    panel.hidden = false;
    container.innerHTML = "";
    topics.forEach((topic) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = topic;
        container.appendChild(tag);
    });
}

function renderConnection(connection) {
    const panel = $("connection-panel");
    const code = $("connection");

    if (!connection || !connection.value) {
        panel.hidden = true;
        code.textContent = "";
        return;
    }

    panel.hidden = false;
    code.textContent = `${connection.label}: ${connection.value}`;
}

function renderChallenge(challenge) {
    document.title = `${challenge.title} - HxuuVault`;

    $("window-name").textContent = `C:\\> RUN ${challenge.filename.toUpperCase()}`;
    $("title").textContent = challenge.title;
    $("event").textContent = challenge.event;
    $("category").textContent = challenge.category;
    $("difficulty").textContent = challenge.difficulty;
    $("points").textContent = formatPoints(challenge.points);
    $("solves").textContent = formatSolves(challenge.solves);
    $("author").textContent = challenge.author;
    $("status").textContent = challenge.status || "Archived";
    $("description").textContent = challenge.description;

    $("stat-event").textContent = challenge.event;
    $("stat-difficulty").textContent = challenge.difficulty;
    $("stat-category").textContent = challenge.category;

    const thumbnail = $("thumbnail");
    thumbnail.src = challenge.thumbnail;
    thumbnail.alt = challenge.thumbnailAlt;

    renderTopics(challenge.topics);
    renderFiles(challenge.files);
    renderConnection(challenge.connection);
    renderLinks(challenge.links);
    renderHints(challenge.hints);

    $("loading-state").classList.add("hidden");
    $("challenge-content").classList.remove("hidden");
    $("challenge-window").setAttribute("aria-busy", "false");
}

function renderError(message) {
    $("loading-state").textContent = message;
    $("challenge-window").setAttribute("aria-busy", "false");
}

async function init() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        window.location.href = "browse.html";
        return;
    }

    try {
        const response = await fetch(DATA_URL, { cache: "no-store" });
        if (!response.ok) throw new Error(`Failed to load ${DATA_URL}`);

        const data = await response.json();
        const challenge = (data.challenges || []).find((entry) => entry.id === id);

        if (!challenge) {
            renderError("challenge not found. returning to browse...");
            window.setTimeout(() => {
                window.location.href = "browse.html";
            }, 900);
            return;
        }

        renderChallenge(challenge);
    } catch (error) {
        renderError("could not load challenge briefing.");
        console.error(error);
    }
}

$("submit-btn").addEventListener("click", () => {
    const flag = $("flag").value.trim();

    if (!flag) {
        window.alert("Enter a flag.");
        return;
    }

    $("submit-btn").textContent = "VERIFYING...";
    $("submit-btn").disabled = true;

    window.setTimeout(() => {
        window.alert("Backend verification is not implemented on the static archive.");
        $("submit-btn").textContent = "SUBMIT";
        $("submit-btn").disabled = false;
    }, 700);
});

$("close-btn").addEventListener("click", () => {
    window.location.href = "browse.html";
});

$("maximize-btn").addEventListener("click", () => {
    $("challenge-window").classList.toggle("maximized");
});

$("minimize-btn").addEventListener("click", () => {
    $("challenge-content").classList.toggle("hidden");
});

init();
