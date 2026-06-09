/**
 * Cognifyz Web Development Internship - Level 1 JS Tasks
 */

/**
 * Greets the user with an alert dialog depending on their current system hour.
 */
function showGreeting() {
    const currentHour = new Date().getHours();
    let greetingMessage = "";

    if (currentHour < 12) {
        greetingMessage = "🌅 Good Morning! Welcome to Cognifyz Technologies.";
    } else if (currentHour < 18) {
        greetingMessage = "☀️ Good Afternoon! Welcome to Cognifyz Technologies.";
    } else {
        greetingMessage = "🌙 Good Evening! Welcome to Cognifyz Technologies.";
    }

    alert(greetingMessage);
}

/**
 * Adds two numbers and displays the result.
 */
function addNumbers() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const resultElement = document.getElementById("result");

    if (isNaN(num1) || isNaN(num2)) {
        resultElement.innerHTML = "Invalid Input";
        resultElement.style.color = "#ef4444";
        return;
    }

    const sum = num1 + num2;
    resultElement.innerHTML = sum;
    resultElement.style.color = "#10b981";
}

/**
 * Handles form submission and changes Submit button color.
 */
function handleFormSubmit(event) {
    event.preventDefault();

    const inputElement = document.getElementById("userName");
    const nameOrEmail = inputElement.value;

    const submitBtn = document.getElementById("submitBtn");

    const colors = [
        "#10b981",
        "#8b5cf6",
        "#ec4899",
        "#f59e0b",
        "#3b82f6",
        "#ef4444"
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    submitBtn.style.backgroundColor = randomColor;

    alert(`🎉 Thank you, ${nameOrEmail}! You have successfully subscribed to Cognifyz updates.`);

    inputElement.value = "";
}