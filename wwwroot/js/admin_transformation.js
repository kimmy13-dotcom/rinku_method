
"use strict";

// =========================================
// INITIALIZE TRANSFORMATION PAGE
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    initializeImageUploads();

    initializeTransformationForm();

    initializeDeleteConfirmation();

});

// =========================================
// IMAGE UPLOAD AND PREVIEW
// =========================================

function initializeImageUploads() {

    const fileInputs = document.querySelectorAll(
        'input[type="file"][data-preview]'
    );

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    const maxFileSize = 5 * 1024 * 1024;

    fileInputs.forEach(function (input) {

        const uploadZone = input.closest(".upload-zone");

        const preview = document.getElementById(
            input.dataset.preview
        );

        if (!uploadZone || !preview) {
            return;
        }

        let objectUrl = null;

        // =================================
        // CLEAR PREVIOUS PREVIEW
        // =================================

        function clearPreview() {

            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
                objectUrl = null;
            }

            preview.hidden = true;

            preview.removeAttribute("src");

            uploadZone.classList.remove("has-image");
        }

        // =================================
        // SHOW VALIDATION ERROR
        // =================================

        function showError(message) {

            input.value = "";

            clearPreview();

            uploadZone.classList.add("has-error");

            alert(message);

            setTimeout(function () {

                uploadZone.classList.remove("has-error");

            }, 2500);
        }

        // =================================
        // FILE SELECTED
        // =================================

        input.addEventListener("change", function () {

            const file = input.files[0];

            clearPreview();

            uploadZone.classList.remove("has-error");

            if (!file) {
                return;
            }

            // Validate image format

            if (!allowedTypes.includes(file.type)) {

                showError(
                    "Please select a JPG, PNG or WEBP image."
                );

                return;
            }

            // Validate image size

            if (file.size > maxFileSize) {

                showError(
                    "Image size must not exceed 5 MB."
                );

                return;
            }

            // Create temporary image URL

            objectUrl = URL.createObjectURL(file);

            preview.onload = function () {

                preview.hidden = false;

                uploadZone.classList.add("has-image");

            };

            preview.onerror = function () {

                showError(
                    "Unable to read this image. Please select another file."
                );

            };

            preview.src = objectUrl;

        });

        // =================================
        // DRAG AND DROP EFFECTS
        // =================================

        uploadZone.addEventListener("dragover", function (event) {

            event.preventDefault();

            uploadZone.classList.add("drag-over");

        });

        uploadZone.addEventListener("dragleave", function (event) {

            if (!uploadZone.contains(event.relatedTarget)) {

                uploadZone.classList.remove("drag-over");

            }

        });

        uploadZone.addEventListener("drop", function (event) {

            event.preventDefault();

            uploadZone.classList.remove("drag-over");

            const files = event.dataTransfer.files;

            if (files.length === 0) {
                return;
            }

            // Only accept one image per upload zone

            if (files.length > 1) {

                alert("Please upload only one image at a time.");

                return;
            }

            const transfer = new DataTransfer();

            transfer.items.add(files[0]);

            input.files = transfer.files;

            // Trigger image preview and validation

            input.dispatchEvent(
                new Event("change", { bubbles: true })
            );

        });

    });

}

// =========================================
// TRANSFORMATION FORM VALIDATION
// =========================================

function initializeTransformationForm() {

    const form = document.getElementById(
        "transformationForm"
    );

    const beforeYear = document.getElementById(
        "yearBefore"
    );

    const afterYear = document.getElementById(
        "yearAfter"
    );

    const submitButton = document.getElementById(
        "saveTransformation"
    );

    if (!form || !beforeYear || !afterYear || !submitButton) {
        return;
    }

    const originalButtonContent = submitButton.innerHTML;

    // =====================================
    // VALIDATE BEFORE AND AFTER YEAR
    // =====================================

    function validateYears() {

        afterYear.setCustomValidity("");

        const before = Number(beforeYear.value);

        const after = Number(afterYear.value);

        if (beforeYear.value && afterYear.value) {

            if (after < before) {

                afterYear.setCustomValidity(
                    "After year cannot be earlier than before year."
                );

                return false;

            }

        }

        return true;

    }

    beforeYear.addEventListener("change", validateYears);

    afterYear.addEventListener("change", validateYears);

    // =====================================
    // FORM SUBMISSION
    // =====================================

    form.addEventListener("submit", function (event) {

        if (submitButton.disabled) {

            event.preventDefault();

            return;

        }

        if (!validateYears() || !form.checkValidity()) {

            event.preventDefault();

            form.reportValidity();

            return;

        }

        // Prevent duplicate submission

        submitButton.disabled = true;

        submitButton.setAttribute("aria-busy", "true");

        // Show loading animation

        submitButton.innerHTML = `
            <span class="button-spinner"></span>
            Uploading images...
        `;

    });

    // =====================================
    // RESET BUTTON ON BACK NAVIGATION
    // =====================================

    window.addEventListener("pageshow", function () {

        submitButton.disabled = false;

        submitButton.removeAttribute("aria-busy");

        submitButton.innerHTML = originalButtonContent;

    });

}

// =========================================
// DELETE TRANSFORMATION CONFIRMATION
// =========================================

function initializeDeleteConfirmation() {

    const deleteForms = document.querySelectorAll(
        ".delete-transform-form"
    );

    deleteForms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            const confirmed = window.confirm(

                "Delete this client transformation?\n\n" +

                "Both before and after images will be removed.\n" +

                "This action cannot be undone."

            );

            if (!confirmed) {

                event.preventDefault();

                return;

            }

            const button = form.querySelector(
                'button[type="submit"]'
            );

            if (button) {

                button.disabled = true;

                button.innerHTML = `
                    <i class="bi bi-hourglass-split"></i>
                `;

            }

        });

    });

}
