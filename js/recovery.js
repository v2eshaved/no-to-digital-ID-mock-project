document.addEventListener("DOMContentLoaded", function () {

    // Recovery method selection
    const recoveryForm =
        document.getElementById("recoveryForm");

    if (recoveryForm) {

        recoveryForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const selectedMethod = document.querySelector(
                'input[name="recoveryMethod"]:checked'
            );

            const message =
                document.getElementById("recoveryMessage");

            if (!selectedMethod) {
                message.textContent =
                    "Please select a recovery method.";
                return;
            }

            const methods = {
                email: "Recovery email selected.",
                phone: "Recovery phone selected.",
                device: "Trusted device selected.",
                manual: "Manual recovery assistance selected."
            };

            message.textContent =
                methods[selectedMethod.value] +
                " This is a demonstration only.";

        });
    }

    // Forgot password demonstration
    const forgotForm =
        document.getElementById("forgotPasswordForm");

    if (forgotForm) {

        forgotForm.addEventListener("submit", function (e) {

            e.preventDefault();

            document.getElementById("forgotMessage")
                .textContent =
                "Demo only. No reset link has been sent.";

            forgotForm.reset();

        });
    }

    // Restricted Recovery Session
    const endRecovery =
        document.getElementById("endRecovery");

    if (endRecovery) {

        endRecovery.addEventListener("click", function () {

            document.getElementById("rrsStatus")
                .textContent =
                "Demonstration recovery session ended.";

            endRecovery.disabled = true;

        });
    }

});