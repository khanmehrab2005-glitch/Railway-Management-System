document.addEventListener("DOMContentLoaded", () => {

    const trainDetailsDiv = document.getElementById("trainDetails");
    const classForm = document.getElementById("classForm");

    // 1. Get data from localStorage
    const bookingDetailsJSON = localStorage.getItem("bookingDetails");

    // Check if data exists. If not, send user back to booking page.
    if (!bookingDetailsJSON) {
        alert("No train selected. Redirecting you to the booking page.");
        window.location.href = "book_train.html";
        return; // Stop running the rest of the code
    }

    const bookingDetails = JSON.parse(bookingDetailsJSON);
    const train = bookingDetails.selectedTrain;

    // 2. Display the selected train details
    if (train) {
        trainDetailsDiv.innerHTML = `
            <p><strong>Your Selected Train:</strong></p>
            <p>
                ${train.name} (${train.trainNo})<br>
                ${train.source} to ${train.destination}<br>
                Departs: ${train.departure} | Arrives: ${train.arrival}
            </p>
        `;
    }

    // 3. Handle form submission
    classForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Find the selected radio button
        const selectedClassRadio = document.querySelector('input[name="trainClass"]:checked');

        if (selectedClassRadio) {
            const selectedClass = selectedClassRadio.value;
            // We store the price in a 'data-price' attribute in the HTML
            const price = selectedClassRadio.getAttribute("data-price");

            // 4. Save the new info (class and price) to localStorage
            // We add it to the existing bookingDetails object
            bookingDetails.selectedClass = selectedClass;
            bookingDetails.price = parseFloat(price); // Convert price string to a number

            // Save the updated object back to localStorage
            localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails));

            // Alert and redirect to the next page
            alert('Class selected: ${selectedClass}. Price: ₹${price}');
            window.location.href = "ticket.html"; // Go to the next page

        } else {
            alert("Please select a class.");
        }
    });

});