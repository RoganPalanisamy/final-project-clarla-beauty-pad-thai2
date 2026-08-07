"use strict";

const workTabs = document.querySelectorAll(".work-tab");
const portfolioPanels = document.querySelectorAll(".portfolio-panel");

workTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        workTabs.forEach((item) => item.classList.remove("active"));
        tab.classList.add("active");

        const target = tab.dataset.panel;

        portfolioPanels.forEach((panel) => {
            panel.classList.toggle("active", panel.id === `panel-${target}`);
        });
    });
});

const tipsFilters = document.querySelectorAll(".tips-filter");
const tipCards = document.querySelectorAll(".tip-card");

tipsFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
        tipsFilters.forEach((item) => item.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.dataset.filter;

        tipCards.forEach((card) => {
            const match = category === "all" || card.dataset.category === category;
            card.classList.toggle("hidden", !match);
        });
    });
});

const classVariants = document.querySelectorAll(".class-variant");

if (classVariants.length > 0) {
    const params = new URLSearchParams(window.location.search);
    const selected = params.get("class") || "master";

    let hasMatch = false;

    classVariants.forEach((variant) => {
        const match = variant.id === `variant-${selected}`;

        if (match) {
            hasMatch = true;
        }

        variant.style.display = match ? "block" : "none";
    });

    if (!hasMatch) {
        classVariants.forEach((variant) => {
            variant.style.display = variant.id === "variant-master" ? "block" : "none";
        });
    }
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const flowServices = contactForm.querySelector(".flow-services");
    const flowClasses = contactForm.querySelector(".flow-classes");
    const contactTabs = contactForm.querySelectorAll(".booking-tab");

    function showStep(flow, step) {
        flow.querySelectorAll(".form-step").forEach((el) => {
            el.classList.toggle("active", el.dataset.step === step);
        });
    }

    function refreshSelectOptions(flow) {
        flow.querySelectorAll(".select-option").forEach((option) => {
            const radio = option.querySelector('input[type="radio"]');
            option.classList.toggle("active", Boolean(radio && radio.checked));
        });
    }

    function validateContact(nameId, phoneId, nameErrorId, phoneErrorId) {
        let valid = true;

        const nameField = contactForm.querySelector(nameId);
        const phoneField = contactForm.querySelector(phoneId);
        const nameError = contactForm.querySelector(nameErrorId);
        const phoneError = contactForm.querySelector(phoneErrorId);

        if (nameError) {
            nameError.textContent = "";
        }

        if (phoneError) {
            phoneError.textContent = "";
        }

        if ((nameField?.value.trim() ?? "").length < 2) {
            valid = false;

            if (nameError) {
                nameError.textContent = "Please enter your name using at least 2 characters.";
            }
        }

        const cleanPhone = (phoneField?.value.trim() ?? "").replace(/\D/g, "");

        if (cleanPhone.length < 7) {
            valid = false;

            if (phoneError) {
                phoneError.textContent = "Please enter a valid mobile number.";
            }
        }

        return valid;
    }

    contactTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const target = tab.dataset.tab;

            flowServices.classList.toggle("active", target === "services");
            flowClasses.classList.toggle("active", target === "classes");

            if (target === "services") {
                showStep(flowServices, "s1");
                refreshSelectOptions(flowServices);
            } else {
                showStep(flowClasses, "c1");
                refreshSelectOptions(flowClasses);
            }
        });
    });

    contactForm.querySelectorAll("[data-counter]").forEach((counter) => {
        const value = counter.querySelector(".counter-value");

        counter.querySelector(".counter-up").addEventListener("click", () => {
            value.textContent = Number(value.textContent) + 1;
        });

        counter.querySelector(".counter-down").addEventListener("click", () => {
            value.textContent = Math.max(0, Number(value.textContent) - 1);
        });
    });

    const classDateUndecided = contactForm.querySelector("#class-date-undecided");
    const classDate = contactForm.querySelector("#class-date");

    classDateUndecided?.addEventListener("change", () => {
        if (!classDate) {
            return;
        }

        classDate.disabled = classDateUndecided.checked;

        if (classDateUndecided.checked) {
            classDate.value = "";
        }
    });

    const locationUndecided = contactForm.querySelector("#location-undecided");
    const eventLocation = contactForm.querySelector("#event-location");

    locationUndecided?.addEventListener("change", () => {
        if (!eventLocation) {
            return;
        }

        eventLocation.disabled = locationUndecided.checked;

        if (locationUndecided.checked) {
            eventLocation.value = "";
        }
    });

    contactForm.querySelector("#services-next")?.addEventListener("click", () => {
        if (!validateContact("#client-name", "#phone-number", "#name-error", "#phone-error")) {
            return;
        }

        showStep(flowServices, "s2");
    });

    contactForm.querySelector("#services-back")?.addEventListener("click", () => {
        showStep(flowServices, "s1");
    });

    contactForm.querySelector("#services-edit")?.addEventListener("click", () => {
        showStep(flowServices, "s1");
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const isServices = flowServices.classList.contains("active");

        if (isServices) {
            if (!validateContact("#client-name", "#phone-number", "#name-error", "#phone-error")) {
                showStep(flowServices, "s1");
                return;
            }
        } else if (!validateContact("#client-name-2", "#phone-number-2", "#name-error-2", "#phone-error-2")) {
            return;
        }

        const formData = new FormData(contactForm);
        const bookingDetails = Object.fromEntries(formData.entries());

        console.log("Contact booking request:", bookingDetails);
        alert("Thank you! Your booking request has been received.");

        if (isServices) {
            showStep(flowServices, "s3");
        } else {
            showStep(flowClasses, "c2");
        }
    });
}
