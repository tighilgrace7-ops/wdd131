
// Tighil's Haven - Main JavaScript

// Select the newsletter form and message area.
const newsletterForm = document.querySelector("#newsletter-form");
const formMessage = document.querySelector("#form-message");

// Retrieve saved subscribers from localStorage.
function getSubscribers() {
    try {
        const storedSubscribers = localStorage.getItem("tighilsSubscribers");

        if (!storedSubscribers) {
            return [];
        }

        const subscribers = JSON.parse(storedSubscribers);

        return Array.isArray(subscribers) ? subscribers : [];

    } catch (error) {
        return [];
    }
}

// Display a message to the website visitor.
function displayMessage(message) {
    if (formMessage) {
        formMessage.textContent = message;
    }
}

// Process newsletter form submissions.
function handleNewsletterSubmit(event) {
    event.preventDefault();

    const visitorName = document.querySelector("#visitor-name").value.trim();
    const visitorEmail = document.querySelector("#visitor-email").value.trim();

    // Check that both fields contain information.
    if (!visitorName || !visitorEmail) {
        displayMessage("Please complete both fields.");
        return;
    }

    // Create a subscriber object.
    const subscriber = {
        name: visitorName,
        email: visitorEmail,
        date: new Date().toISOString()
    };

    // Retrieve the existing subscriber array.
    const subscribers = getSubscribers();

    // Check whether this email is already registered.
    const alreadySubscribed = subscribers.some(
        (person) => person.email.toLowerCase() === visitorEmail.toLowerCase()
    );

    if (alreadySubscribed) {
        displayMessage("This email address is already subscribed.");
        return;
    }

    // Add the new subscriber to the array.
    subscribers.push(subscriber);

    // Save the updated array in localStorage.
    try {
        localStorage.setItem("tighilsSubscribers", JSON.stringify(subscribers));

        displayMessage(`Thank you, ${visitorName}! Your subscription has been saved.`);

        newsletterForm.reset();
    } catch (error) {
        displayMessage("Sorry, your subscription could not be saved.");
    }
}

// Listen for newsletter form submissions.
if (newsletterForm) {
    newsletterForm.addEventListener("submit", handleNewsletterSubmit);
}

// Select the mobile navigation elements.
const menuButton = document.querySelector(".menu-toggle");
const siteHeader = document.querySelector(".site-header");

// Open and close the mobile navigation menu.
if (menuButton && siteHeader) {
    menuButton.addEventListener("click", () => {
        const isOpen = siteHeader.classList.toggle("menu-open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = isOpen ? "×" : "☰";
    });
}