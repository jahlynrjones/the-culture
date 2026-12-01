// The Culture - Week 12 JavaScript

// Event Category Filter
const eventCategory = document.getElementById("event-category");
const eventCards = document.querySelectorAll(".event-card");
const filterMessage = document.getElementById("filter-message");

// Display events that match the selected category
function filterEvents() {
    const selectedCategory = eventCategory.value;
    let visibleEvents = 0;

    eventCards.forEach(function(card) {
        const category = card.dataset.category;

        if (selectedCategory === "all" || category === selectedCategory) {
            card.hidden = false;
            visibleEvents++;
        } else {
            card.hidden = true;
        }
    });

    // Update the message based on the selected category
    if (selectedCategory === "all") {
        filterMessage.textContent = "Showing all " + visibleEvents + " events.";
    } else if (visibleEvents === 1) {
        filterMessage.textContent = "Showing 1 event.";
    } else {
        filterMessage.textContent = "Showing " + visibleEvents + " events.";
    }
}

// Run the filter when the selected category changes
eventCategory.addEventListener("change", filterEvents);
filterEvents();

// Expandable Frequently Asked Questions
const faqQuestions = document.querySelectorAll(".faq-question");

// Open or close an answer when a question is selected
faqQuestions.forEach(function(question) {
    question.addEventListener("click", function() {
        const answerId = question.getAttribute("aria-controls");
        const answer = document.getElementById(answerId);
        const icon = question.querySelector(".faq-icon");
        const isExpanded = question.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            answer.hidden = true;
            question.setAttribute("aria-expanded", "false");
            icon.textContent = "+";
        } else {
            answer.hidden = false;
            question.setAttribute("aria-expanded", "true");
            icon.textContent = "-";
        }
    });
});