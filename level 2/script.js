/**
 * Cognifyz Web Development Internship - Level 2 JS Tasks
 * Extends the Bootstrap & Custom responsive layout with interactive behaviors.
 */

document.addEventListener("DOMContentLoaded", function() {
    // Select all navigation link elements
    const navLinks = document.querySelectorAll(".custom-navbar .nav-link");
    // Select the hamburger menu toggle checkbox
    const menuCheckbox = document.getElementById("menu-toggle");

    // Close mobile hamburger menu automatically when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            // Uncheck the checkbox to close the menu
            if (menuCheckbox) {
                menuCheckbox.checked = false;
            }

            // Remove active class from all links
            navLinks.forEach(item => item.classList.remove("active"));
            // Add active class to the clicked link
            link.classList.add("active");
        });
    });
});

/**
 * Handles program selection when users click "Explore Track".
 * Demonstrates basic interactive JavaScript events.
 */
function selectProgram(trackName) {
    alert(`💡 You selected the ${trackName} Internship track!\n\nThis responsive module will guide you through building industrial-grade applications using modern web practices. Register in Level 3 to apply!`);
}
