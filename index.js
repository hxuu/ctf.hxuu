const video = document.querySelector(".hero-video");

function loadHeroVideo() {
    if (!video || video.dataset.loaded === "true") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const source = document.createElement("source");
    source.src = video.dataset.src;
    source.type = "video/webm";
    video.appendChild(source);
    video.dataset.loaded = "true";
    video.load();

    video.addEventListener("canplay", () => {
        video.classList.add("ready");
        video.play().catch(() => {});
    }, { once: true });
}

window.addEventListener("load", () => {
    if ("requestIdleCallback" in window) {
        window.requestIdleCallback(loadHeroVideo, { timeout: 1600 });
    } else {
        window.setTimeout(loadHeroVideo, 800);
    }
});
