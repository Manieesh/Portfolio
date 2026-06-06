"use strict";

const form = document.querySelector("#contact-form");

if (form) {
    const status = document.querySelector("#form-status");
    const fields = [...form.querySelectorAll("input, textarea")];

    const messages = {
        name: "Enter your full name.",
        email: "Enter a valid email address.",
        subject: "Enter a subject.",
        message: "Enter a message of at least 20 characters."
    };

    function validateField(field) {
        const error = document.querySelector(`#${field.id}-error`);
        const isValid = field.checkValidity();

        field.setAttribute("aria-invalid", String(!isValid));
        error.textContent = isValid ? "" : messages[field.name];
        return isValid;
    }

    fields.forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
        field.addEventListener("input", () => {
            if (field.getAttribute("aria-invalid") === "true") {
                validateField(field);
            }
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalidFields = fields.filter((field) => !validateField(field));

        if (invalidFields.length > 0) {
            status.className = "form-status error";
            status.textContent = `Please correct ${invalidFields.length} highlighted field${invalidFields.length === 1 ? "" : "s"}.`;
            invalidFields[0].focus();
            return;
        }

        status.className = "form-status success";
        status.textContent = "Thank you. Your message has passed validation and is ready to send.";
        form.reset();
        fields.forEach((field) => field.setAttribute("aria-invalid", "false"));
    });
}
