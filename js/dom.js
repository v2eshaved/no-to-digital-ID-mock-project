document.addEventListener("DOMContentLoaded", function () {

    // Petition form
    const petitionForm = document.getElementById("petitionForm");
    const successMessage = document.getElementById("success");

    if (petitionForm && successMessage) {

        petitionForm.addEventListener("submit", function (e) {
            e.preventDefault();

            successMessage.style.display = "block";

            petitionForm.reset();
        });
    }

    // Demonstration campaign statistics
    const campaign = {
        signatures: 128450
    };

    // Animated counter
    function animateCounter(elementId, target) {

        const element = document.getElementById(elementId);

        if (!element) return;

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