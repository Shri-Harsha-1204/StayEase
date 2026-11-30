
let selectedRole = "customer";

// Select Customer or Admin
function selectRole(role, button) {

    selectedRole = role;

    document.querySelectorAll(".role-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

// Login functionality


document.getElementById("login-form")?.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (selectedRole === "customer") {

        // Default demo customer
        if (email === "customer123@gmail.com" && password === "customer123") {

            const customer = {
                name: "Demo Customer",
                email: email,
                phone: "0000000000"
            };

            localStorage.setItem("loggedInCustomer", JSON.stringify(customer));

            const roomToBook = new URLSearchParams(window.location.search).get("room");
window.location.href = roomToBook
    ? "booking.html?room=" + encodeURIComponent(roomToBook)
    : "index.html";
            return;
        }

        // Registered customers
        let customers = JSON.parse(localStorage.getItem("customers")) || [];

        const customer = customers.find(
            c => c.email === email && c.password === password
        );

        if (customer) {

            const loggedInCustomer = {
                name: customer.name,
                email: customer.email,
                phone: customer.phone
            };

            localStorage.setItem("loggedInCustomer", JSON.stringify(loggedInCustomer));
const roomToBook = new URLSearchParams(window.location.search).get("room");

window.location.href = roomToBook
    ? "booking.html?room=" + encodeURIComponent(roomToBook)
    : "index.html";
return;
        }
    }

    else if (
    selectedRole === "admin" &&
    email === "admin@stayease.com" &&
    password === "admin123"
) {
    localStorage.removeItem("loggedInCustomer");
    localStorage.setItem("loggedInAdmin", "true");

    window.location.href = "index.html";
    return;
}

    document.getElementById("login-message").textContent =
        "Invalid email or password!";
});

// Customer Registration
document.getElementById("register-form")?.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("reg-name").value.trim();
    const age = document.getElementById("reg-age").value;
    const place = document.getElementById("reg-place").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const phone = document.getElementById("reg-phone").value;
    const password = document.getElementById("reg-password").value;
    const confirmPassword = document.getElementById("reg-confirm").value;

    const message = document.getElementById("register-message");

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    let customers = JSON.parse(localStorage.getItem("customers")) || [];

    if (customers.some(customer => customer.email === email)) {
        message.textContent = "Email already registered!";
        return;
    }

    customers.push({
        name: name,
        age: age,
        place: place,
        email: email,
        phone: phone,
        password: password
    });

    localStorage.setItem("customers", JSON.stringify(customers));

    alert("Registration successful!");

    window.location.href = "login.html";
});

// StayEase Booking Module

let calculatedBooking = null;
// Display the room selected on the Rooms page

const selectedRoom = new URLSearchParams(window.location.search).get("room");

const roomNames = {
    Standard: "Standard Room - ₹1,500/night",
    Deluxe: "Deluxe Room - ₹2,500/night",
    Suite: "Luxury Suite - ₹4,000/night"
};

const roomDisplay = document.getElementById("selected-room");

if (roomDisplay) {
    roomDisplay.textContent = roomNames[selectedRoom] || "No room selected";
}
function calculateBooking() {

    const roomType = new URLSearchParams(window.location.search).get("room");
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const guests = Number(document.getElementById("guests").value);
    const rooms = Number(document.getElementById("rooms").value);

    const prices = {
        Standard: 1500,
        Deluxe: 2500,
        Suite: 4000
    };

    const summary = document.getElementById("booking-summary");

    // Validate booking details
    if (
        !roomType ||
        !prices[roomType] ||
        !checkin ||
        !checkout ||
        guests < 1 || guests > 30 ||
        rooms < 1 || rooms > 15
    ) {
        alert("Please enter all booking details correctly.");
        return;
    }

    // Validate room capacity
    if (!validateRoomCapacity()) {
        return;
    }

    // Calculate stay duration
    const startDate = new Date(checkin);
    const endDate = new Date(checkout);

    const days = Math.round(
        (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    if (days <= 0) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    // Calculate total including rooms
    const total = days * prices[roomType] * rooms;

    calculatedBooking = {
        roomType,
        checkin,
        checkout,
        guests,
        rooms,
        days,
        total
    };

    summary.innerHTML = `
        <h3>Booking Summary</h3>
        <p>Room: ${roomType}</p>
        <p>Number of Rooms: ${rooms}</p>
        <p>Duration: ${days} night(s)</p>
        <p>Guests: ${guests}</p>
        <h3>Total Amount: ₹${total.toLocaleString("en-IN")}</h3>
    `;
}


// Confirm Booking
document.getElementById("booking-form")?.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!calculatedBooking) {
        alert("Please calculate the total before confirming.");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("stayeaseBookings")) || [];

   
    const customer = JSON.parse(localStorage.getItem("loggedInCustomer"));

    if (!customer) {
        alert("Please login before booking a room!");
        window.location.href = "login.html";
        return;
    }

    const booking = {
        bookingId: "SE" + Date.now(),
        customerName: customer.name,
        customerEmail: customer.email,
        ...calculatedBooking,
        status: "Confirmed"
    };
bookings.push(booking);

localStorage.setItem("stayeaseBookings", JSON.stringify(bookings));

// Send booking to Java backend
fetch("http://localhost:8080/api/bookings", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(booking)
})
.then(response => response.json())
.then(data => {
    console.log(data.message);
})
.catch(error => {
    alert("Java Backend Connection Failed: " + error);
});

    document.getElementById("booking-message").textContent =
        "Booking confirmed successfully! Booking ID: " + booking.bookingId;

    calculatedBooking = null;
        this.reset();
    document.getElementById("booking-summary").innerHTML = "";

});



async function showBookings() {

   const result = document.getElementById("customer-result");
    const customer = JSON.parse(localStorage.getItem("loggedInCustomer"));

    if (!customer) {
        result.innerHTML = "<h3>Please login first!</h3>";
        return;
    }

    result.innerHTML = "<p>Loading your bookings...</p>";

    try {
        const response = await fetch("http://localhost:8080/api/all-bookings");
        if (!response.ok) throw new Error("Failed to load bookings");

        const allBookings = await response.json();

        const bookings = allBookings.filter(booking =>
            booking.customerEmail?.toLowerCase() === customer.email.toLowerCase()
        );

        if (bookings.length === 0) {
            result.innerHTML = `
                <div class="booking-card empty-state">
                    <h3>No Reservations Yet</h3>
                    <p>Your reservations will appear here after booking.</p>
                    <a href="rooms.html" class="login-btn">Explore Rooms</a>
                </div>`;
            return;
        }

        result.innerHTML = "";

        bookings.forEach(booking => {
            const card = document.createElement("div");
            card.className = "booking-card";

            const details = [
                ["Booking ID", booking.bookingId],
                ["Room", booking.roomType],
                ["Check-in", booking.checkin],
                ["Check-out", booking.checkout],
                ["Nights", booking.days],
                ["Guests", booking.guests],
                ["Total", "₹" + Number(booking.total).toLocaleString("en-IN")],
                ["Status", booking.status]
            ];

            details.forEach(([label, value]) => {
                const p = document.createElement("p");
                p.textContent = label + ": " + (value ?? "");
                card.appendChild(p);
            });

            result.appendChild(card);
        });

    } catch (error) {
        result.innerHTML = "<h3>Unable to load bookings. Please check your Java server.</h3>";
        console.error(error);
    }
}


// MY BILLS


async function showBills() {

    const result = document.getElementById("customer-result");
    const customer = JSON.parse(localStorage.getItem("loggedInCustomer"));

    if (!customer) {
        result.innerHTML = "<h3>Please login first!</h3>";
        return;
    }

    result.innerHTML = "<p>Loading your bills...</p>";

    try {
        const response = await fetch("http://localhost:8080/api/all-bookings");
        if (!response.ok) throw new Error("Failed to load bills");

        const allBookings = await response.json();

        const bookings = allBookings.filter(booking =>
            booking.customerEmail?.toLowerCase() === customer.email.toLowerCase()
        );

        if (bookings.length === 0) {
            result.innerHTML = `
                <div class="booking-card empty-state">
                    <h3>No Payment Receipts Yet</h3>
                    <p>Your receipts will appear here after booking.</p>
                    <a href="rooms.html" class="login-btn">Explore Rooms</a>
                </div>`;
            return;
        }

        result.innerHTML = "";

        bookings.forEach(booking => {
            const card = document.createElement("div");
            card.className = "booking-card";

            const heading = document.createElement("h3");
            heading.textContent = "Payment Receipt";
            card.appendChild(heading);

            const details = [
                ["Booking ID", booking.bookingId],
                ["Customer Name", booking.customerName],
                ["Room", booking.roomType],
                ["Check-in", booking.checkin],
                ["Check-out", booking.checkout],
                ["Total Paid", "₹" + Number(booking.total).toLocaleString("en-IN")]
            ];

            details.forEach(([label, value]) => {
                const p = document.createElement("p");
                p.textContent = label + ": " + (value ?? "");
                card.appendChild(p);
            });

            // QR Code Information
            const qrData = `
StayEase Payment Receipt
Booking ID: ${booking.bookingId}
Customer: ${booking.customerName}
Room: ${booking.roomType}
Check-in: ${booking.checkin}
Check-out: ${booking.checkout}
Total Paid: Rs. ${booking.total}
`;

            const qrHeading = document.createElement("h4");
            qrHeading.textContent = "Scan QR Code for Booking Details";
            qrHeading.style.marginTop = "20px";
            card.appendChild(qrHeading);

            const qrImage = document.createElement("img");
            qrImage.src =
                "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" +
                encodeURIComponent(qrData);

            qrImage.alt = "Booking QR Code";
            qrImage.style.width = "160px";
            qrImage.style.height = "160px";
            qrImage.style.display = "block";
            qrImage.style.margin = "15px auto";

            card.appendChild(qrImage);

            result.appendChild(card);
        });

    } catch (error) {
        result.innerHTML = "<h3>Unable to load bills. Please check your Java server.</h3>";
        console.error(error);
    }
}

// ADMIN BOOKING MANAGEMENT

async function showAdminBookings() {

   const result = document.getElementById("booking-list");

    result.innerHTML = "<p>Loading bookings...</p>";

    try {
        const response = await fetch("http://localhost:8080/api/all-bookings");

        if (!response.ok) {
            throw new Error("Unable to load bookings");
        }

        const bookings = await response.json();

        if (bookings.length === 0) {
            result.innerHTML = `
                <div class="booking-card empty-state">
                    <h3>No Bookings Available Yet</h3>
                    <p>Customer reservations will appear here once a booking is completed.</p>
                </div>
            `;
            return;
        }

        result.innerHTML = "";

        bookings.forEach((booking, index) => {

            const card = document.createElement("div");
            card.className = "booking-card";

            const heading = document.createElement("h3");
            heading.textContent = "Booking #" + (index + 1);
            card.appendChild(heading);

            Object.entries(booking).forEach(([key, value]) => {

                const detail = document.createElement("p");
                detail.textContent =
                    key.replace(/([A-Z])/g, " $1") + ": " + value;

                card.appendChild(detail);
            });

            result.appendChild(card);
        });

    } catch (error) {
        result.innerHTML = `
            <div class="booking-card">
                <h3>Unable to Load Bookings</h3>
                <p>Please make sure the Java backend is running.</p>
            </div>
        `;

        console.error(error);
    }
}


function adminAction(action) {

    if (action === "rooms") {
        window.location.href = "room-management.html";
    }

    else if (action === "bookings") {
        window.location.href = "booking-management.html";
    }

    else if (action === "customers") {
        window.location.href = "customer-management.html";
    }

}
function logout() {

    const popup = document.createElement("div");

    popup.id = "logout-popup";

    popup.innerHTML = `
        <div class="logout-box">
            <h2>Confirm Logout</h2>
            <p>Are you sure you want to end your session?</p>

            <div class="logout-buttons">
                <button onclick="confirmLogout()">Yes, Logout</button>
                <button onclick="closeLogout()">Cancel</button>
            </div>
        </div>
    `;

    document.body.appendChild(popup);
}
function confirmLogout() {

    localStorage.removeItem("loggedInCustomer");
    localStorage.removeItem("loggedInAdmin");

    window.location.replace("index.html");
}

function closeLogout() {
    document.getElementById("logout-popup").remove();
}
function resetStayEase() {
    localStorage.clear();
    alert("StayEase has been reset successfully!");
    window.location.href = "index.html";
}

// Test connection with Java Backend
fetch("http://localhost:8080/api/test")
    .then(response => response.json())
    .then(data => {
        console.log(data.message);
    })
    .catch(error => {
        console.error("Java Backend Connection Failed:", error);
    });

// Homepage Navigation Controller

function updateNavbar() {

    const customer = JSON.parse(
        localStorage.getItem("loggedInCustomer")
    );

    const admin = localStorage.getItem("loggedInAdmin");

    const authLink = document.getElementById("auth-link");
    const dashboardLink = document.getElementById("dashboard-link");
    const contactLink = document.getElementById("contact-link");

    if (!authLink || !dashboardLink || !contactLink) return;

    if (admin) {

        contactLink.style.display = "none";

        dashboardLink.style.display = "block";
        dashboardLink.innerHTML =
            '<a href="admin.html">Admin Dashboard</a>';

        authLink.innerHTML =
            '<a href="#" id="logout-link">Logout</a>';

    } else if (customer) {

        contactLink.style.display = "block";

        dashboardLink.style.display = "block";
        dashboardLink.innerHTML =
            '<a href="customer.html">Customer Dashboard</a>';

        authLink.innerHTML =
            '<a href="#" id="logout-link">Logout</a>';

    } else {

        contactLink.style.display = "block";
        dashboardLink.style.display = "none";

        authLink.innerHTML =
            '<a href="login.html">Login</a>';
    }

    document.getElementById("logout-link")?.addEventListener("click", function(event) {
        event.preventDefault();
        logout();
    });
}
document.addEventListener("DOMContentLoaded", function() {
    updateNavbar();
});
// Login Required Popup and Admin Booking Restriction

let selectedBookingRoom = "";

// Hide Book Now buttons for Admin
if (localStorage.getItem("loggedInAdmin")) {
    document.querySelectorAll(".room-card .btn").forEach(button => {
        button.style.display = "none";
    });
}

document.addEventListener("click", function(event) {

    const button = event.target.closest(".room-card .btn");

    if (!button) return;

    const customer = localStorage.getItem("loggedInCustomer");

    if (!customer) {
        event.preventDefault();

        selectedBookingRoom = new URL(button.href).searchParams.get("room");

        const modal = document.getElementById("login-modal");

        if (modal) {
            modal.style.display = "flex";
        }
    }
});

document.getElementById("login-now-btn")?.addEventListener("click", function() {
    window.location.href = "login.html?room=" + encodeURIComponent(selectedBookingRoom);
});

document.getElementById("cancel-login-btn")?.addEventListener("click", function() {
    document.getElementById("login-modal").style.display = "none";
});
// Room Availability Management

const roomAvailabilityState = JSON.parse(
    localStorage.getItem("roomAvailability")
) || {
    standard: true,
    deluxe: true,
    suite: true
};

// Update availability text on dashboard
function updateRoomAvailability() {

    document.getElementById("standard-status").textContent =
        roomAvailabilityState.standard ? "Available" : "Unavailable";

    document.getElementById("deluxe-status").textContent =
        roomAvailabilityState.deluxe ? "Available" : "Unavailable";

    document.getElementById("suite-status").textContent =
        roomAvailabilityState.suite ? "Available" : "Unavailable";
}

// Toggle room availability
function toggleAvailability(room) {

    roomAvailabilityState[room] = !roomAvailabilityState[room];

    localStorage.setItem(
        "roomAvailability",
        JSON.stringify(roomAvailabilityState)
    );

    updateRoomAvailability();
}

// Display saved availability when page loads
if (document.getElementById("standard-status")) {
    updateRoomAvailability();
}
// Calculate rooms based on guests
document.getElementById("guests")?.addEventListener("input", function () {

    const guests = Number(this.value);
    const roomsInput = document.getElementById("rooms");

    if (guests >= 1 && guests <= 10) {
        roomsInput.value = Math.ceil(guests / 2);
    } else {
        roomsInput.value = 0;
    }

});
// Validate Guest and Room Capacity
function validateRoomCapacity() {

    const guests = Number(document.getElementById("guests").value);
    const rooms = Number(document.getElementById("rooms").value);
    const status = document.getElementById("room-status");

    if (guests < 1 || guests > 30 || rooms < 1 || rooms > 15) {

        status.textContent = "Please enter valid guest and room numbers.";
        status.style.color = "red";
        return false;
    }

    if (guests > rooms * 2) {

        status.textContent =
            "Maximum 2 guests allowed per room. Please select more rooms.";

        status.style.color = "red";
        return false;
    }

    status.textContent = "✓ Proceed – Room capacity verified!";
    status.style.color = "green";

    return true;
}