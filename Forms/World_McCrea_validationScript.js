// JavaScript code for form validation

// Retrieve form and input field elements
let form = document.getElementById("myForm");
let inputField = document.getElementById("inputField");

// Add submit event listener
form.addEventListener("submit", function(event) {

    // Prevent form from submitting
    event.preventDefault();

    // Retrieve the input field value
    let inputValue = inputField.value;

    // Regular expression pattern for alphanumeric input
    let alphanumericPattern = /^(?=.*[A-Za-z])(?=.*[0-9])[A-Za-z0-9]+$/;


    // Check if the input value matches the pattern
    if (alphanumericPattern.test(inputValue)) {

        // Valid input: display confirmation and submit the form
        alert("Form submitted successfully! Input is valid.");

    } else {

        // Invalid input: display error message
        alert("Error: Please enter alphanumeric characters only (letters and numbers).");

    }

});