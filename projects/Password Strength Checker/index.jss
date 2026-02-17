function checkpassword() {
    const password = document.getElementById("password").value;
    const bar = document.getElementById("password-strength");
    const strengthText = document.getElementById("strength-text");
    const errorMsg = document.getElementById("error-message");
    const submitBtn = document.getElementById("submit-btn");
    
    if (!bar) return;

    // Check requirements
    const hasMinLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*()_\-+=\[\]{};:'",.<>?\/\\|`~]/.test(password);

    // Update requirement indicators
    updateRequirement("req-length", hasMinLength);
    updateRequirement("req-upper", hasUpper);
    updateRequirement("req-lower", hasLower);
    updateRequirement("req-number", hasNumber);
    updateRequirement("req-special", hasSpecial);

    // Show error if less than 8 characters
    if (password.length > 0 && password.length < 8) {
        errorMsg.classList.add("show");
    } else {
        errorMsg.classList.remove("show");
    }

    // Calculate strength percentage
    let strength = 0;
    if (hasMinLength) strength += 20;
    if (hasUpper) strength += 20;
    if (hasLower) strength += 20;
    if (hasNumber) strength += 20;
    if (hasSpecial) strength += 20;

    // Update progress bar
    bar.style.width = strength + "%";
    bar.setAttribute("aria-valuenow", strength);

    // Update color and strength text
    let strengthLabel = "";
    let strengthClass = "";

    if (strength === 0) {
        strengthLabel = "";
        strengthClass = "";
        bar.className = "progress-bar";
    } else if (strength <= 20) {
        strengthLabel = "Very Weak";
        strengthClass = "strength-weak";
        bar.className = "progress-bar bg-danger";
    } else if (strength <= 40) {
        strengthLabel = "Weak";
        strengthClass = "strength-weak";
        bar.className = "progress-bar bg-danger";
    } else if (strength <= 60) {
        strengthLabel = "Fair";
        strengthClass = "strength-fair";
        bar.className = "progress-bar bg-warning";
    } else if (strength <= 80) {
        strengthLabel = "Good";
        strengthClass = "strength-good";
        bar.className = "progress-bar bg-info";
    } else {
        strengthLabel = "Strong";
        strengthClass = "strength-strong";
        bar.className = "progress-bar bg-success";
    }

    strengthText.textContent = strengthLabel;
    strengthText.className = `strength-text ${strengthClass}`;

    // Enable/disable submit button - require 8 chars minimum
    submitBtn.disabled = !hasMinLength;
}

function updateRequirement(elementId, isMet) {
    const element = document.getElementById(elementId);
    if (isMet) {
        element.classList.add("met");
    } else {
        element.classList.remove("met");
    }
}

// Add event listener for form submission
document.getElementById("password-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    if (email && password.length >= 8) {
        alert(`Success!\nEmail: ${email}\nPassword strength validation passed!`);
        // You can add form submission logic here
    }
});


