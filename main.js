window.NEXTDEV_AI_API_URL = "https://nextdev-ai-api.jainkshitiz310312.workers.dev/api/chat";

document.documentElement.classList.add("js");

/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

/* SCROLL PROGRESS */

const progress = document.getElementById("scrollProgress");

let ticking = false;

function updateProgress() {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const current = window.scrollY;

    const percentage = scrollable > 0
        ? (current / scrollable) * 100
        : 0;

    progress.style.width = percentage + "%";
    ticking = false;
}

window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
    }
}, { passive: true });

updateProgress();

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}
