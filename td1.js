const revealElements = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    revealElements.forEach(el => {
        let topPosition = el.getBoundingClientRect().top;
        if (topPosition < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});


function scrollToSection(sectionId) {
    let section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}


const insights = [
    { text: "The doctor of the future will give no medicine, but will interest his patients in the care of the human frame, in diet, and in the cause and prevention of disease.", author: "— Thomas Edison" },
    { text: "Let food be thy medicine and medicine be thy food.", author: "— Hippocrates" },
    { text: "Healing is a matter of time, but it is sometimes also a matter of opportunity.", author: "— Hippocrates" },
    { text: "The natural healing force within each of us is the greatest force in getting well.", author: "— Hippocrates" },
    { text: "Traditional medicine is not just about herbs — it is a worldview that respects nature, ancestors, and the subtle energies of life.", author: "— African Proverb" },
    { text: "When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.", author: "— Ayurvedic Proverb" }
];

let currentInsight = 0;


function updateInsightDisplay() {
    let insightText = document.getElementById("insightText");
    let insightAuthor = document.querySelector(".insight-author");
    if (insightText && insightAuthor) {
        insightText.textContent = `“${insights[currentInsight].text}”`;
        insightAuthor.textContent = insights[currentInsight].author;
    }
    updateDots();
}

function nextInsight() {
    currentInsight = (currentInsight + 1) % insights.length;
    updateInsightDisplay();
}

function prevInsight() {
    currentInsight = (currentInsight - 1 + insights.length) % insights.length;
    updateInsightDisplay();
}

function goToInsight(index) {
    currentInsight = index;
    updateInsightDisplay();
}

function updateDots() {
    let dotsContainer = document.getElementById("insightDots");
    if (dotsContainer) {
        dotsContainer.innerHTML = "";
        insights.forEach((_, idx) => {
            let dot = document.createElement("span");
            dot.classList.add("dot");
            if (idx === currentInsight) dot.classList.add("active");
            dot.onclick = () => goToInsight(idx);
            dotsContainer.appendChild(dot);
        });
    }
}


document.addEventListener("DOMContentLoaded", () => {
    updateInsightDisplay();
});