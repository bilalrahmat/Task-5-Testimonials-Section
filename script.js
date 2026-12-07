
const cards = document.querySelectorAll(".testimonial-card");
const dotsContainer = document.querySelector(".dots");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

// Create navigation dots
cards.forEach((card, index) => {
    const dot = document.createElement("button");

    dot.classList.add("dot");

    dot.addEventListener("click", () => {
        showTestimonial(index);
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Display selected testimonial
function showTestimonial(index) {

    cards.forEach(card => {
        card.style.display = "none";
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    cards[index].style.display = "block";
    dots[index].classList.add("active");

    currentIndex = index;
}

// Next button
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= cards.length) {
        currentIndex = 0;
    }

    showTestimonial(currentIndex);
});

// Previous button
prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = cards.length - 1;
    }

    showTestimonial(currentIndex);
});

// Initial testimonial
showTestimonial(0);
