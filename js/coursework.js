function getCourseworkCards() {
    return document.querySelectorAll("#coursework .coursework-card");
}

function showCoursework(index) {
    var cards = getCourseworkCards();
    var previousButton = document.getElementById("coursework-prev");
    var nextButton = document.getElementById("coursework-next");

    if (!cards.length || !previousButton || !nextButton) {
        return;
    }

    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.toggle("is-active", i === index);
    }

    previousButton.disabled = index === 0;
    nextButton.disabled = index === cards.length - 1;
    previousButton.dataset.index = String(index);
}

function setupCourseworkControls() {
    var previousButton = document.getElementById("coursework-prev");
    var nextButton = document.getElementById("coursework-next");

    if (!previousButton || !nextButton || !getCourseworkCards().length) {
        return;
    }

    showCoursework(0);

    previousButton.addEventListener("click", function () {
        var index = Number(previousButton.dataset.index || "0");
        showCoursework(Math.max(index - 1, 0));
    });

    nextButton.addEventListener("click", function () {
        var index = Number(previousButton.dataset.index || "0");
        showCoursework(Math.min(index + 1, getCourseworkCards().length - 1));
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupCourseworkControls);
} else {
    setupCourseworkControls();
}
