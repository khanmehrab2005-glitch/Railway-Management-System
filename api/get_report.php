<?php
// File: api/get_report.php

include 'db_connect.php';

// We will store all our results in this one array
$reportData = [];

// Query 1: Get Total Number of Users
$sql_users = "SELECT COUNT(*) AS total_users FROM users";
$result_users = $conn->query($sql_users);
$reportData['total_users'] = $result_users->fetch_assoc()['total_users'];

// Query 2: Get Total Number of Tickets Booked
$sql_tickets = "SELECT COUNT(*) AS total_tickets FROM tickets";
$result_tickets = $conn->query($sql_tickets);
$reportData['total_tickets'] = $result_tickets->fetch_assoc()['total_tickets'];

// Query 3: Get Total Revenue (Sum of all completed tickets)
// We use ?? 0 to show 0 instead of NULL if no tickets are sold
$sql_revenue = "SELECT SUM(total_amount) AS total_revenue FROM tickets WHERE status = 'Confirmed'";
$result_revenue = $conn->query($sql_revenue);
$reportData['total_revenue'] = $result_revenue->fetch_assoc()['total_revenue'] ?? 0;

// Query 4: Get Most Popular Train (requires a JOIN and GROUP BY)
$sql_popular_train = "SELECT 
                            t.name, 
                            COUNT(tk.ticket_id) AS booking_count 
                        FROM tickets tk
                        JOIN trains t ON tk.train_no = t.train_no
                        GROUP BY t.name
                        ORDER BY booking_count DESC
                        LIMIT 1";

$result_popular_train = $conn->query($sql_popular_train);
if ($result_popular_train->num_rows > 0) {
    $reportData['popular_train'] = $result_popular_train->fetch_assoc();
} else {
    // What to show if no tickets are booked yet
    $reportData['popular_train'] = [
        'name' => 'N/A',
        'booking_count' => 0
    ];
}

// Finally, send all the data back as one big JSON object
echo json_encode(['status' => 'success', 'data' => $reportData]);

$conn->close();
?>