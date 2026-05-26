const elements = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});

function toggleText(button) {
    const card = button.parentElement;
    const summary = card.querySelector(".summary");
    const fullText = card.querySelector(".full-text");

    if (fullText.style.display === "block") {
        fullText.style.display = "none";
        summary.style.display = "block";
        button.textContent = "Read More";
    } else {
        fullText.style.display = "block";
        summary.style.display = "none";
        button.textContent = "Show Less";
    }
}

function scrollToFirstType() {
    const firstType = document.querySelector('.type-block');
    if (firstType) {
        firstType.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function toggleDropdown(element) {

    const dropdown = element.parentElement;

    dropdown.classList.toggle("active");
}



const cards = document.querySelectorAll(".plant-card");

let current = 0;

function updateCards() {

    cards.forEach((card, index) => {

        let position =
        (index - current + cards.length) % cards.length;

        card.style.transition = "all 0.7s ease";


        if(position === 0) {

            card.style.transform =
            "translate(-50%, -50%) scale(1)";

            card.style.zIndex = "5";
            card.style.opacity = "1";
            card.style.filter = "brightness(1)";
        }




        else if(position === 1) {

            card.style.transform =
            "translate(15%, -50%) scale(0.88)";

            card.style.zIndex = "4";
             card.style.opacity = "0.9";

            card.style.filter = "brightness(0.8)";
        }


        else if(position === 2) {
            card.style.transform =
            "translate(70%, -50%) scale(0.75)";
            card.style.zIndex = "3";

            card.style.opacity = "0.55";
            card.style.filter = "brightness(0.6)";
        }




        else if(position === cards.length - 1) {

            card.style.transform =
            "translate(-115%, -50%) scale(0.88)";

            card.style.zIndex = "4";
            card.style.opacity = "0.9";

            card.style.filter = "brightness(0.8)";
        }



        else if(position === cards.length - 2) {
            card.style.transform =
            "translate(-170%, -50%) scale(0.75)";
            card.style.zIndex = "3";

            card.style.opacity = "0.55";
            card.style.filter = "brightness(0.6)";
        }



        else {
            card.style.opacity = "0";
            card.style.zIndex = "1";
            card.style.transform =
            "translate(-50%, -50%) scale(0.5)";
        }
    });
}



function moveCards(direction) {

    current += direction;

    if(current < 0) {
        current = cards.length - 1;
    }

    if(current >= cards.length) {
        current = 0;
    }

    updateCards();
}

updateCards();


function showPoint(title, description, element) {

    document.getElementById("point-title").textContent = title;

    document.getElementById("point-description").textContent = description;

    const points = document.querySelectorAll(".point");

    points.forEach(point => {
        point.classList.remove("active");
    });

    element.classList.add("active");
}

