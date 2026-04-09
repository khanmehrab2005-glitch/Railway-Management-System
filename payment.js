document.addEventListener("DOMContentLoaded", () => {

    const paymentForm = document.getElementById("paymentForm");
    const amountInput = document.getElementById("amount");

    // 1. Get booking data from localStorage
    const bookingDataJSON = localStorage.getItem("bookingDetails");

    if (!bookingDataJSON) {
        alert("Session expired or data missing. Please start over.");
        window.location.href = "index.html";
        return;
    }

    const bookingData = JSON.parse(bookingDataJSON);
    
    // 2. Auto-fill the amount
    if (bookingData.price) {
        amountInput.value = `₹${bookingData.price}`;
    } else {
        alert("Error: Price not found.");
        window.location.href = "index.html"; // Send back if price is missing
    }

    // 3. Handle the 'Pay Now' button click
    paymentForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop the form from refreshing the page

        // Get the payment details (in a real app, we'd send this to a payment gateway)
        const bankBranch = document.getElementById("bankBranch").value;
        const cardNo = document.getElementById("cardNo").value;

        // --- SIMULATE PAYMENT ---
        // We'll just check that the fields aren't empty
        if (bankBranch === "" || cardNo === "") {
             alert("Please fill in all payment details.");
             return; // Stop here
        }

        // If all good, show a success message
        alert("Payment Successful! 🎉 Your ticket is confirmed.");

        // 4. Clean up the session
        // This is important! We clear localStorage so the next user starts fresh.
        localStorage.clear();

        // 5. Send the user back to the homepage
        window.location.href = "index.html";
    });

});