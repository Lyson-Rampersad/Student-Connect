alert("Welcome to Student Connect. Please complete your profile.");

document.getElementById("signupForm").addEventListener("submit", function(event) {

    let email = document.getElementById("email").value;

    let studentNumber = document.getElementById("studentNumber").value;

    /* Email Validation */
    if (!email.includes("@") || !email.includes(".")) {

        alert("Please enter a valid email address.");

        event.preventDefault();

        return;
    }

    /* Student Number Validation */
    if (isNaN(studentNumber) || studentNumber.length !== 9) {

        alert("Student number MUST contain 9 digits.");

        event.preventDefault();

        return;
    }

    alert("Account created successfully!");

});