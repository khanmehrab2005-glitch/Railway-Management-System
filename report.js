// File: report.js

document.addEventListener("DOMContentLoaded", () => {

    // 1. Get all the HTML elements we need to fill
    const totalUsersEl = document.getElementById("totalUsers");
    const totalBookingsEl = document.getElementById("totalBookings");
    const totalRevenueEl = document.getElementById("totalRevenue");
    const popularTrainEl = document.getElementById("popularTrain");

    // 2. Fetch the report data from our new PHP file
    fetch('api/get_report.php')
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                const report = data.data;

                // 3. Fill in the stat cards with the data
                totalUsersEl.textContent = report.total_users;
                totalBookingsEl.textContent = report.total_tickets;
                
                // Format the revenue as currency
                totalRevenueEl.textContent =` ₹${parseFloat(report.total_revenue).toFixed(2)}`;
                
                // Format the popular train
                popularTrainEl.textContent = `${report.popular_train.name} (${report.popular_train.booking_count} bookings)`;
            
            } else {
                alert("Error: Could not load report data.");
            }
        })
        .catch(error => {
            console.error('Fetch Error:', error);
            alert('Error connecting to the server.');
        });
});