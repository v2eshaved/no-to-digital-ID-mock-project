document.addEventListener("DOMContentLoaded", function () {

    // Mock campaign data
    const campaign = {
        signatures: 128450
    };

    // Animate the signature counter
    function animateCounter(elementId, target) {

        const element = document.getElementById(elementId);

        if (!element) {
            console.error("Counter element not found!");
            return;
        }

        let count = 0;

        const duration = 2000;
        const steps = 60;
        const increment = target / steps;

        const timer = setInterval(function () {

            count += increment;

            if (count >= target) {
                count = target;
                clearInterval(timer);
            }

            element.textContent =
                Math.floor(count).toLocaleString("en-AU");

        }, duration / steps);
    }

    animateCounter("counter", campaign.signatures);

});