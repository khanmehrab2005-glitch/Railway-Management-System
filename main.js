// Wait for the page to load
document.addEventListener("DOMContentLoaded", () => {
    
    const userForm = document.getElementById("userForm");
    const generateIdBtn = document.getElementById("generateIdBtn");
    const submitBtn = document.getElementById("submitBtn");
    const userIdDisplay = document.getElementById("userIdDisplay");
    const newUserIdSpan = document.getElementById("newUserId");

    let generatedUserId = null;

    // 1. Logic for "Generate User ID" button
    generateIdBtn.addEventListener("click", () => {
        // Check if form is valid (basic check)
        if (userForm.checkValidity()) {
            // Generate a temporary, frontend-only User ID
            // In a real app, the database creates this after submission.
            generatedUserId = "USER" + Date.now(); 
            
            // Display it on the page
            newUserIdSpan.textContent = generatedUserId;
            userIdDisplay.style.display = "block";
            
            // Show the submit button and hide this one
            submitBtn.style.display = "block";
            generateIdBtn.style.display = "none";

        } else {
            // Tell the user to fill the form
            alert("Please fill out all fields before generating an ID.");
            userForm.reportValidity(); // Shows which fields are missing
        }
    });

    // 2. Logic for "Submit" button
    userForm.addEventListener("submit", (event) => {
        // Stop the form from actually submitting (which would refresh the page)
        event.preventDefault(); 

        // Create an object to store all the user data
        const userData = {
            userId: generatedUserId,
            firstName: document.getElementById("fname").value,
            lastName: document.getElementById("lname").value,
            dob: document.getElementById("dob").value,
            age: document.getElementById("age").value,
            gender: document.getElementById("gender").value,
            mobile: document.getElementById("mob_no").value,
            address: document.getElementById("address").value,
            city: document.getElementById("city").value
        };

        // Store this data in the browser's localStorage
        // This is how we'll pass data to the next page
        localStorage.setItem("currentUser", JSON.stringify(userData));

        // Alert to show it's working
        alert("User registered successfully! Redirecting to train booking...");

        // Redirect to the next page
        window.location.href = "book_train.html";
    });

});