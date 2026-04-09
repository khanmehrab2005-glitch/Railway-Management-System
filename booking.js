document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Greet the User ---
    const welcomeMessage = document.getElementById("welcomeMessage");
    const currentUserData = localStorage.getItem("currentUser");
    
    if (currentUserData) {
        // Parse the JSON string back into an object
        const user = JSON.parse(currentUserData);
        welcomeMessage.textContent = `Welcome, ${user.firstName}!`;
    } else {
        // This is a fallback in case someone lands here directly
        welcomeMessage.textContent = "Book Your Train";
    }

    // --- 2. Dummy Train Database ---
    // In the real project, we will fetch this from our PHP/MySQL backend
    const allTrains = [
        { trainNo: "12001", name: "Shatabdi Express", source: "Mumbai", destination: "Delhi", departure: "06:00 AM", arrival: "01:00 PM", seatsAvailable: 120 },
        { trainNo: "12002", name: "Rajdhani Express", source: "Mumbai", destination: "Delhi", departure: "04:00 PM", arrival: "09:00 AM", seatsAvailable: 50 },
        { trainNo: "12951", name: "Mumbai Rajdhani", source: "Mumbai", destination: "Jaipur", departure: "05:00 PM", arrival: "10:00 AM", seatsAvailable: 75 },
        { trainNo: "12424", name: "Dibrugarh Rajdhani", source: "Delhi", destination: "Mumbai", departure: "04:25 PM", arrival: "11:50 AM", seatsAvailable: 40 },
        { trainNo: "22221", name: "NZM Rajdhani", source: "Jaipur", destination: "Mumbai", departure: "08:00 AM", arrival: "01:00 AM", seatsAvailable: 200 }
    ];

    // --- 3. Handle Train Search ---
    const searchForm = document.getElementById("searchForm");
    const trainListDiv = document.getElementById("trainList");
    const trainOptionsDiv = document.getElementById("trainOptions");
    const nextBtn = document.getElementById("nextBtn");

    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const source = document.getElementById("source").value.trim().toLowerCase();
        const destination = document.getElementById("destination").value.trim().toLowerCase();

        // Filter the dummy database
        const availableTrains = allTrains.filter(train => 
            train.source.toLowerCase() === source && 
            train.destination.toLowerCase() === destination
        );

        // Clear previous results
        trainOptionsDiv.innerHTML = "";
        
        if (availableTrains.length > 0) {
            // Found trains, now display them
            availableTrains.forEach(train => {
                const trainHtml = `
                    <div classclass="train-option" style="border: 1px solid #ddd; padding: 10px; margin-bottom: 10px; border-radius: 4px;">
                        <input type="radio" id="${train.trainNo}" name="selectedTrain" value='${JSON.stringify(train)}' required>
                        <label for="${train.trainNo}">
                            <strong>${train.name} (${train.trainNo})</strong><br>
                            Departs: ${train.departure} | Arrives: ${train.arrival}<br>
                            Seats Available: ${train.seatsAvailable}
                        </label>
                    </div>
                `;
                trainOptionsDiv.innerHTML += trainHtml;
            });

            trainListDiv.style.display = "block";
            nextBtn.style.display = "block";

        } else {
            // No trains found
            trainOptionsDiv.innerHTML = "<p>No trains found for this route. Try 'Mumbai' to 'Delhi'.</p>";
            trainListDiv.style.display = "block";
            nextBtn.style.display = "none";
        }
    });

    // --- 4. Handle Train Selection ---
    const selectTrainForm = document.getElementById("selectTrainForm");
    
    selectTrainForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Find the selected radio button
        const selectedRadio = document.querySelector('input[name="selectedTrain"]:checked');
        
        if (selectedRadio) {
            // Get the train data (which we stored as a JSON string in the 'value' attribute)
            const selectedTrainData = JSON.parse(selectedRadio.value);
            
            // Save the source, destination, and selected train data to localStorage
            const bookingDetails = {
                source: document.getElementById("source").value,
                destination: document.getElementById("destination").value,
                selectedTrain: selectedTrainData
            };
            
            localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails));

            // Alert and redirect
            alert("Train selected! Now, please select your class.");
            window.location.href = "class_selection.html"; // Go to the next page

        } else {
            alert("Please select a train.");
        }
    });

});