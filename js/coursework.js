var CAROUSEL_INTERVAL_MS = 5500;

function getCarouselCards(row) {
    return row.querySelectorAll(".coursework-card");
}

function getCarouselScope(row) {
    return row.closest(".related") || row;
}

function carouselWraps(row) {
    return Boolean(row.closest(".related"));
}

function updateCarouselCount(row, index, total) {
    var count = getCarouselScope(row).querySelector(".related-count");
    if (count) {
        count.textContent = String(index + 1) + "/" + String(total);
    }
}

function showCarouselCard(row, index) {
    var cards = getCarouselCards(row);
    var buttons = getCarouselScope(row).querySelectorAll(".coursework-arrow");
    var previousButton = buttons[0];
    var nextButton = buttons[1];
    var wraps = carouselWraps(row);

    if (!cards.length) {
        return;
    }

    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.toggle("is-active", i === index);
    }

    if (previousButton && nextButton && !wraps) {
        previousButton.disabled = index === 0;
        nextButton.disabled = index === cards.length - 1;
    }

    row.dataset.index = String(index);
    updateCarouselCount(row, index, cards.length);
}

function stopCarouselTimer(row) {
    if (row.carouselTimer) {
        window.clearTimeout(row.carouselTimer);
        row.carouselTimer = 0;
    }
}

function startCarouselTimer(row) {
    var cards = getCarouselCards(row);

    stopCarouselTimer(row);

    if (!carouselWraps(row) || cards.length < 2 || row.dataset.paused === "true") {
        return;
    }

    if (document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    row.carouselTimer = window.setTimeout(function () {
        var index = Number(row.dataset.index || "0");
        var nextIndex = index + 1;

        if (nextIndex >= getCarouselCards(row).length) {
            nextIndex = 0;
        }

        showCarouselCard(row, nextIndex);
        startCarouselTimer(row);
    }, CAROUSEL_INTERVAL_MS);
}

function pauseCarousel(row) {
    row.dataset.paused = "true";
    stopCarouselTimer(row);
}

function resumeCarousel(row) {
    var scope = getCarouselScope(row);

    if (scope.matches(":hover") || scope.contains(document.activeElement)) {
        return;
    }

    row.dataset.paused = "false";
    startCarouselTimer(row);
}

function setupCarousel(row) {
    var scope = getCarouselScope(row);
    var buttons = scope.querySelectorAll(".coursework-arrow");
    var previousButton = buttons[0];
    var nextButton = buttons[1];
    var cards = getCarouselCards(row);

    if (!cards.length) {
        return;
    }

    if (cards.length < 2) {
        scope.classList.add("is-single");
    }

    showCarouselCard(row, 0);

    if (previousButton && nextButton) {
        previousButton.addEventListener("click", function () {
            var index = Number(row.dataset.index || "0");
            var previousIndex = index - 1;

            if (carouselWraps(row) && previousIndex < 0) {
                previousIndex = cards.length - 1;
            }

            showCarouselCard(row, Math.max(previousIndex, 0));
            previousButton.blur();
            startCarouselTimer(row);
        });

        nextButton.addEventListener("click", function () {
            var index = Number(row.dataset.index || "0");
            var nextIndex = index + 1;

            if (carouselWraps(row) && nextIndex >= cards.length) {
                nextIndex = 0;
            }

            showCarouselCard(row, Math.min(nextIndex, cards.length - 1));
            nextButton.blur();
            startCarouselTimer(row);
        });
    }

    if (!carouselWraps(row) || cards.length < 2) {
        return;
    }

    scope.addEventListener("mouseenter", function () {
        pauseCarousel(row);
    });

    scope.addEventListener("mouseleave", function () {
        resumeCarousel(row);
    });

    scope.addEventListener("focusin", function () {
        pauseCarousel(row);
    });

    scope.addEventListener("focusout", function () {
        window.setTimeout(function () {
            resumeCarousel(row);
        }, 0);
    });

    startCarouselTimer(row);
}

function setupCarousels() {
    var rows = document.querySelectorAll(".coursework-row");
    for (var i = 0; i < rows.length; i++) {
        setupCarousel(rows[i]);
    }
}

function handleCarouselVisibility() {
    var rows = document.querySelectorAll(".coursework-row");
    for (var i = 0; i < rows.length; i++) {
        if (document.hidden) {
            stopCarouselTimer(rows[i]);
        } else {
            resumeCarousel(rows[i]);
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupCarousels);
} else {
    setupCarousels();
}

document.addEventListener("visibilitychange", handleCarouselVisibility);
