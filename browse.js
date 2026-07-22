const DATA_URL = "challenges.json";

const state = {
    events: [],
    challenges: [],
    query: "",
    selectedEvents: new Set(),
    selectedDifficulties: new Set()
};

const els = {
    search: document.getElementById("challenge-search"),
    eventFilters: document.getElementById("event-filters"),
    difficultyFilters: document.getElementById("difficulty-filters"),
    list: document.getElementById("challenge-list"),
    stats: document.getElementById("vault-stats"),
    modal: document.getElementById("challenge-modal")
};

function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function formatPoints(points) {
    return points == null ? "N/A" : `${points} PTS`;
}

function formatSolves(solves) {
    return solves == null ? "N/A" : `${solves} SOLVES`;
}

function challengeText(challenge) {
    return [
        challenge.title,
        challenge.event,
        challenge.category,
        challenge.difficulty,
        challenge.description,
        ...(challenge.topics || [])
    ].join(" ").toLowerCase();
}

function filteredChallenges() {
    const query = state.query.trim().toLowerCase();

    return state.challenges.filter((challenge) => {
        const eventMatch = state.selectedEvents.size === 0 || state.selectedEvents.has(challenge.eventId);
        const difficultyMatch = state.selectedDifficulties.size === 0 || state.selectedDifficulties.has(challenge.difficulty);
        const searchMatch = !query || challengeText(challenge).includes(query);

        return eventMatch && difficultyMatch && searchMatch;
    });
}

function renderEventFilters() {
    const counts = state.challenges.reduce((acc, challenge) => {
        acc[challenge.eventId] = (acc[challenge.eventId] || 0) + 1;
        return acc;
    }, {});

    els.eventFilters.innerHTML = state.events.map((event) => `
        <label>
            <input type="checkbox" value="${escapeHTML(event.id)}">
            <span>${escapeHTML(event.name)}</span>
            <span class="count">${counts[event.id] || 0}</span>
        </label>
    `).join("");
}

function renderStats(visibleCount) {
    const total = state.challenges.length;
    const eventCount = state.events.length;

    els.stats.innerHTML = `
        <span><strong>${total}</strong> challenges indexed</span>
        <span><strong>${eventCount}</strong> events archived</span>
        <span><strong>${visibleCount}</strong> visible now</span>
    `;
}

function renderCards() {
    const challenges = filteredChallenges();
    els.list.setAttribute("aria-busy", "false");
    renderStats(challenges.length);

    if (challenges.length === 0) {
        els.list.innerHTML = `<div class="empty-state">No challenges match the current filters.</div>`;
        return;
    }

    els.list.innerHTML = challenges.map((challenge) => {
        const topics = (challenge.topics || []).slice(0, 3).map((topic) => `<span class="tag">${escapeHTML(topic)}</span>`).join("");
        return `
            <article class="challenge-window">
                <div class="window-titlebar">
                    <div class="window-title">
                        <span class="window-icon" aria-hidden="true">#</span>
                        <span>${escapeHTML(challenge.filename)}</span>
                    </div>
                    <button type="button" class="window-close challenge-card" data-id="${escapeHTML(challenge.id)}" aria-label="Open ${escapeHTML(challenge.title)}">x</button>
                </div>
                <div class="card-body">
                    <img class="thumbnail" src="${escapeHTML(challenge.thumbnail)}" alt="${escapeHTML(challenge.thumbnailAlt)}" loading="lazy" decoding="async" width="320" height="200">
                    <div class="challenge-info">
                        <h2>${escapeHTML(challenge.title)}</h2>
                        <div class="challenge-meta-line">
                            <span class="event-pill">${escapeHTML(challenge.event)}</span>
                            <span>${escapeHTML(challenge.category)}</span>
                            <span>${escapeHTML(challenge.difficulty)}</span>
                        </div>
                        <p class="challenge-desc">${escapeHTML(challenge.description)}</p>
                    </div>
                </div>
                <div class="window-footer">
                    <a href="challenge.html?id=${encodeURIComponent(challenge.id)}" data-id="${escapeHTML(challenge.id)}" class="run-command challenge-card">
                        <span class="prompt">&gt;</span> open ${escapeHTML(challenge.filename)}
                    </a>
                    <div class="tag-row" aria-label="Topics">${topics}</div>
                </div>
            </article>
        `;
    }).join("");
}

function renderFileList(container, files) {
    if (!files || files.length === 0) {
        container.innerHTML = `<li><span>No source files archived.</span></li>`;
        return;
    }

    container.innerHTML = files.map((file) => {
        const label = escapeHTML(file.label);
        const path = file.path ? `<span class="file-path">${escapeHTML(file.path)}</span>` : "";
        if (file.href) {
            return `<li><a href="${escapeHTML(file.href)}" target="_blank" rel="noopener">${label}</a>${path}</li>`;
        }
        return `<li><span>${label}</span>${path}</li>`;
    }).join("");
}

function renderLinks(container, panel, links) {
    if (!links || links.length === 0) {
        panel.hidden = true;
        container.innerHTML = "";
        return;
    }

    panel.hidden = false;
    container.innerHTML = links.map((link) => `
        <li><a href="${escapeHTML(link.href)}" target="_blank" rel="noopener">${escapeHTML(link.label)}</a></li>
    `).join("");
}

function renderHints(container, hints) {
    if (!hints || hints.length === 0) {
        container.innerHTML = `<p>No hints archived.</p>`;
        return;
    }

    container.innerHTML = hints.map((hint, index) => `
        <details>
            <summary>Hint #${index + 1}</summary>
            <p>${escapeHTML(hint)}</p>
        </details>
    `).join("");
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
}

function openChallengeModal(id) {
    const challenge = state.challenges.find((entry) => entry.id === id);
    if (!challenge) return;

    setText("modal-window-name", `C:\\> RUN ${challenge.filename.toUpperCase()}`);
    setText("modal-title", challenge.title);
    setText("modal-event", challenge.event);
    setText("modal-category", challenge.category);
    setText("modal-difficulty", challenge.difficulty);
    setText("modal-points", formatPoints(challenge.points));
    setText("modal-solves", formatSolves(challenge.solves));
    setText("modal-author", challenge.author);
    setText("modal-description", challenge.description);

    const thumb = document.getElementById("modal-thumbnail");
    thumb.src = challenge.thumbnail;
    thumb.alt = challenge.thumbnailAlt;

    renderFileList(document.getElementById("modal-downloads"), challenge.files);
    renderLinks(document.getElementById("modal-links"), document.getElementById("modal-links-panel"), challenge.links);
    renderHints(document.getElementById("modal-hints"), challenge.hints);

    const connectionPanel = document.getElementById("modal-connection-panel");
    const connection = document.getElementById("modal-connection");
    if (challenge.connection && challenge.connection.value) {
        connectionPanel.hidden = false;
        connection.textContent = `${challenge.connection.label}: ${challenge.connection.value}`;
    } else {
        connectionPanel.hidden = true;
        connection.textContent = "";
    }

    document.getElementById("modal-full-link").href = `challenge.html?id=${encodeURIComponent(challenge.id)}`;
    els.modal.classList.remove("hidden");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeChallengeModal() {
    els.modal.classList.add("hidden");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function bindEvents() {
    document.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            els.search.focus();
        }

        if (event.key === "Escape" && !els.modal.classList.contains("hidden")) {
            closeChallengeModal();
        }
    });

    els.search.addEventListener("input", () => {
        state.query = els.search.value;
        renderCards();
    });

    els.eventFilters.addEventListener("change", (event) => {
        if (event.target.matches("input[type='checkbox']")) {
            event.target.checked ? state.selectedEvents.add(event.target.value) : state.selectedEvents.delete(event.target.value);
            renderCards();
        }
    });

    els.difficultyFilters.addEventListener("change", (event) => {
        if (event.target.matches("input[type='checkbox']")) {
            event.target.checked ? state.selectedDifficulties.add(event.target.value) : state.selectedDifficulties.delete(event.target.value);
            renderCards();
        }
    });

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest(".challenge-card");
        if (!trigger) return;

        event.preventDefault();
        openChallengeModal(trigger.dataset.id);
    });

    document.getElementById("modal-close-btn").addEventListener("click", closeChallengeModal);
    els.modal.addEventListener("click", (event) => {
        if (event.target === els.modal) closeChallengeModal();
    });
}

async function init() {
    bindEvents();

    try {
        const response = await fetch(DATA_URL, { cache: "no-store" });
        if (!response.ok) throw new Error(`Failed to load ${DATA_URL}`);

        const data = await response.json();
        state.events = data.events || [];
        state.challenges = data.challenges || [];

        renderEventFilters();
        renderCards();
    } catch (error) {
        els.list.setAttribute("aria-busy", "false");
        els.list.innerHTML = `<div class="error-state">Could not load challenge index.</div>`;
        els.stats.textContent = "index unavailable";
        console.error(error);
    }
}

init();
