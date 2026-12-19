const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);
});

const dropdown = document.querySelector(".dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");

dropdownToggle.addEventListener("click", (event) => {
    if (window.innerWidth <= 768) {
        event.preventDefault();
        dropdown.classList.toggle("open");
    }
});

const navItems = document.querySelectorAll(
    ".nav-link:not(.dropdown-toggle), .dropdown-menu a"
);
navItems.forEach((item) => {
    item.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
            navLinks.classList.remove("active");
            dropdown.classList.remove("open");

            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");

            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
});

document.addEventListener("click", (event) => {
    if (
        window.innerWidth <= 768 &&
        !event.target.closest(".navbar")
    ) {
        navLinks.classList.remove("active");
        dropdown.classList.remove("open");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

        menuToggle.setAttribute("aria-expanded", "false");
    }
});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
    }

    alert("Thank you for contacting Nexora! Your message has been received.");
    contactForm.reset();
});
