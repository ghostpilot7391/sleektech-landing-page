// Grab our Interactive Elements
const themeButton = document.getElementById('theme-btn');
const ctaButton = document.getElementById('cta-btn');

// 1. Add Dark Mode Toggle functionality
themeButton.addEventListener('click', () => {
    // .classList.toggle dynamically adds or removes the class name
    document.body.classList.toggle('dark-theme');
});

// 2. Add an alert pop-up to the call to action button
ctaButton.addEventListener('click', () => {
    alert('🚀 Welcome to the future! Registration will open soon.');

    // Grab our Newsletter Elements
const newsletterForm = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email-input');
const formMessage = document.getElementById('form-message');

// Listen for the Form Submission
newsletterForm.addEventListener('submit', (event) => {
    // Stops the browser from reloading the page automatically when submitting a form
    event.preventDefault(); 

    const emailValue = emailInput.value.trim();

    // A simple check to ensure they didn't just type spaces
    if (emailValue !== "") {
        // Success feedback
        formMessage.textContent = `🎉 Thank you! We've sent a verification link to ${emailValue}`;
        formMessage.style.color = "#2ecc71"; // Success Green
        
        // Clear input field
        emailInput.value = "";
    } else {
        // Error feedback
        formMessage.textContent = "❌ Please enter a valid email address.";
        formMessage.style.color = "#e74c3c"; // Error Red
    }
});
});