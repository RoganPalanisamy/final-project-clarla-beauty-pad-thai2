"use strict";

/**
 * Mobile navigation
 */
const menuButton = document.querySelector(".menu-button");
const mobileNavigation = document.querySelector(".mobile-navigation");

if (menuButton && mobileNavigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = mobileNavigation.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
    });

    mobileNavigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileNavigation.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        });
    });

    document.addEventListener("keyup", (event) => {
        if (event.key === "Escape") {
            mobileNavigation.classList.remove("is-open");
            menuButton.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        }
    });
}

/**
 * Testimonial slider
 */
const testimonials = [
    {
        message:
            "Carla is the best! She made me the night's brightest star! She stayed with me the whole wedding ensuring I always looked and felt wonderful!!",
        name: "Janny"
    },
    {
        message:
            "My makeup looked beautiful from the ceremony until the end of the reception. Carla made me feel confident and completely comfortable.",
        name: "Amanda"
    },
    {
        message:
            "Carla understood exactly what I wanted. The final look was elegant, natural, and even better than I imagined.",
        name: "Sofia"
    }
];

const testimonialText = document.querySelector("#testimonial-text");
const testimonialName = document.querySelector("#testimonial-name");
const previousTestimonial = document.querySelector("#previous-testimonial");
const nextTestimonial = document.querySelector("#next-testimonial");

let testimonialIndex = 0;

function displayTestimonial() {
    if (!testimonialText || !testimonialName) {
        return;
    }

    testimonialText.textContent = testimonials[testimonialIndex].message;
    testimonialName.textContent = testimonials[testimonialIndex].name;
}

previousTestimonial?.addEventListener("click", () => {
    testimonialIndex =
        (testimonialIndex - 1 + testimonials.length) %
        testimonials.length;

    displayTestimonial();
});

nextTestimonial?.addEventListener("click", () => {
    testimonialIndex =
        (testimonialIndex + 1) % testimonials.length;

    displayTestimonial();
});

/**
 * Booking tabs
 */
const bookingTabs = document.querySelectorAll(".booking-tab");

bookingTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        bookingTabs.forEach((item) => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        console.log(`Selected booking type: ${tab.dataset.tab}`);
    });
});

/**
 * Event type buttons
 */
const eventOptions = document.querySelectorAll(".select-option");

eventOptions.forEach((option) => {
    const radio = option.querySelector('input[type="radio"]');

    option.addEventListener("click", () => {
        eventOptions.forEach((item) => {
            item.classList.remove("active");
        });

        option.classList.add("active");

        if (radio) {
            radio.checked = true;
        }
    });
});

/**
 * Disable date or time when "Not decided" is selected
 */
const dateUndecided = document.querySelector("#date-undecided");
const timeUndecided = document.querySelector("#time-undecided");
const eventDate = document.querySelector("#event-date");
const eventTime = document.querySelector("#event-time");

dateUndecided?.addEventListener("change", () => {
    if (!eventDate) {
        return;
    }

    eventDate.disabled = dateUndecided.checked;

    if (dateUndecided.checked) {
        eventDate.value = "";
    }
});

timeUndecided?.addEventListener("change", () => {
    if (!eventTime) {
        return;
    }

    eventTime.disabled = timeUndecided.checked;
});

/**
 * Booking form validation
 */
const bookingForm = document.querySelector("#booking-form");
const nameInput = document.querySelector("#client-name");
const phoneInput = document.querySelector("#phone-number");
const nameError = document.querySelector("#name-error");
const phoneError = document.querySelector("#phone-error");
const formMessage = document.querySelector("#form-message");

bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    const clientName = nameInput?.value.trim() ?? "";
    const phoneNumber = phoneInput?.value.trim() ?? "";

    if (nameError) {
        nameError.textContent = "";
    }

    if (phoneError) {
        phoneError.textContent = "";
    }

    if (formMessage) {
        formMessage.textContent = "";
    }

    if (clientName.length < 2) {
        isValid = false;

        if (nameError) {
            nameError.textContent =
                "Please enter your name using at least 2 characters.";
        }
    }

    const cleanPhoneNumber = phoneNumber.replace(/\D/g, "");

    if (cleanPhoneNumber.length < 7) {
        isValid = false;

        if (phoneError) {
            phoneError.textContent =
                "Please enter a valid mobile number.";
        }
    }

    if (!isValid) {
        return;
    }

    const formData = new FormData(bookingForm);
    const bookingDetails = Object.fromEntries(formData.entries());

    console.log("Booking request:", bookingDetails);

    if (formMessage) {
        formMessage.textContent =
            "Thank you! Your request has been received.";
    }

    bookingForm.reset();

    eventOptions.forEach((option, index) => {
        option.classList.toggle("active", index === 0);
    });

    if (eventDate) {
        eventDate.disabled = false;
    }

    if (eventTime) {
        eventTime.disabled = false;
    }
});