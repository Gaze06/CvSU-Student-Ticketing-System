
const style = document.createElement("style");

style.textContent = `
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: Arial, sans-serif;
}

body {
    background: #edf3fa;
    color: #172d49;
}

button, input {
    font: inherit;
}

button {
    cursor: pointer;
}

#app {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

/* LOGO */

.school-logo {
    width: 100px;
    height: 100px;
    object-fit: contain;
    display: block;
    margin: 15px auto 25px;
}

/* Logo inside dashboard header */
.brand .school-logo {
    width: 55px;
    height: 55px;
    margin: 0;
    flex-shrink: 0;
}

.logo span {
    transform: rotate(-45deg);
    font-size: 30px;
}

/* LOGIN PAGE */

.login-container {
    width: 100%;
    max-width: 390px;
    min-height: 565px;
    background: #fff;
    border: 1px solid #8ba4bc;
    border-radius: 12px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 5px 20px #cbd8e6;
}

.login-title {
    background: #dceafa;
    padding: 17px;
    text-align: center;
    font-size: 21px;
    font-weight: bold;
    margin: 10px;
    border-radius: 10px;
}

.login-content {
    padding: 30px 27px;
    text-align: center;
}

.system-name {
    font-size: 20px;
    font-weight: bold;
    line-height: 1.4;
    margin-bottom: 65px;
}

.login-content h2 {
    text-align: left;
    font-size: 20px;
    margin-bottom: 15px;
}

.login-input {
    width: 100%;
    padding: 14px;
    margin-bottom: 12px;
    border: 1px solid #b8c7d7;
    border-radius: 8px;
    outline: none;
}

.login-input:focus {
    border-color: #2864a8;
}

.login-btn {
    width: 100%;
    padding: 13px;
    background: #2863a9;
    color: white;
    border: none;
    border-radius: 7px;
    margin-top: 12px;
    font-weight: bold;
}

.login-btn:hover, .primary-btn:hover {
    background: #174b87;
}

/* STUDENT GOOGLE LOGIN DESIGN */

.student-login-section {
    background: #eef5fc;
    border: 1px solid #c5d9ef;
    border-radius: 12px;
    padding: 18px 14px;
    margin-top: 10px;
    text-align: center;
}

.student-login-section h2 {
    font-size: 19px;
    color: #174a7e;
    margin-bottom: 10px;
    text-align: center;
}

.student-login-section p {
    color: #53677d;
    font-size: 13px;
    line-height: 1.5;
    margin-bottom: 16px;
}

#googleSignInButton {
    display: flex;
    justify-content: center;
    width: 100%;
}

.login-content .system-name {
    margin-bottom: 30px;
}

.forgot {
    display: block;
    margin-top: 22px;
    color: #285c92;
    font-size: 13px;
    cursor: pointer;
}

.wave {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 65px;
    background: #dceafa;
    border-radius: 50% 50% 0 0 / 25% 25% 0 0;
}

/* DASHBOARD */

.dashboard {
    width: 100%;
    max-width: 1100px;
    min-height: 690px;
    background: white;
    border: 1px solid #9eb2c6;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 5px 20px #cbd8e6;
}

.dashboard-header {
    background: #183d68;
    color: white;
    padding: 16px 22px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.brand {
    display: flex;
    align-items: center;
    gap: 17px;
    font-weight: bold;
    line-height: 1.4;
}

.brand .logo {
    width: 43px;
    height: 43px;
    margin: 0;
    flex-shrink: 0;
}

.brand .logo span {
    font-size: 19px;
}

.user-profile {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
}

.avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: white;
    color: #183d68;
    display: grid;
    place-items: center;
    font-size: 23px;
}

.dashboard-body {
    display: flex;
    min-height: 630px;
}

/* SIDEBAR */

.sidebar {
    width: 195px;
    flex-shrink: 0;
    background: #eaf1f9;
    padding: 20px 10px;
}

.nav-item {
    display: block;
    width: 100%;
    text-align: left;
    padding: 14px 12px;
    margin-bottom: 8px;
    border: none;
    background: transparent;
    color: #243b56;
    border-radius: 7px;
    font-size: 14px;
}

.nav-item:hover, .nav-item.active {
    background: #cfe1f5;
    color: #174d85;
    font-weight: bold;
}

/* MAIN CONTENT */

.main-content {
    flex: 1;
    min-width: 0;
    padding: 23px;
    background: #f8fafc;
}

.welcome-card {
    background: white;
    border: 1px solid #d4dfe9;
    border-radius: 9px;
    padding: 20px;
    margin-bottom: 15px;
}

.welcome-card h2 {
    font-size: 20px;
    margin-bottom: 8px;
}

.welcome-card p {
    color: #53677d;
    font-size: 14px;
    margin-bottom: 18px;
}

.primary-btn {
    background: #2863a9;
    color: white;
    border: none;
    border-radius: 7px;
    padding: 13px 20px;
    font-weight: bold;
}

.stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 15px;
}

.stat-card {
    background: white;
    border: 1px solid #d4dfe9;
    border-radius: 9px;
    padding: 17px 10px;
    text-align: center;
}

.stat-icon {
    font-size: 27px;
    margin-bottom: 8px;
}

.stat-card h3 {
    font-size: 14px;
    margin-bottom: 7px;
}

.stat-card strong {
    font-size: 23px;
}

.green {
    color: #199b65;
}

.recent-card {
    background: white;
    border: 1px solid #d4dfe9;
    border-radius: 9px;
    padding: 17px;
    overflow: hidden;
}

.recent-heading {
    display: flex;
    justify-content: space-between;
    margin-bottom: 17px;
}

.recent-heading a {
    color: #2863a9;
    cursor: pointer;
    font-size: 13px;
}

table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
}

th, td {
    text-align: left;
    padding: 15px 8px;
    border-bottom: 1px solid #e4eaf0;
}

th {
    background: #f2f6fa;
}

.status {
    padding: 5px 9px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: bold;
}

.pending {
    background: #dceafa;
    color: #2863a9;
}

.progress {
    background: #fff0c9;
    color: #a87813;
}

.resolved {
    background: #d8f2e6;
    color: #168557;
}

/* OTHER PAGES */

.page-card {
    background: white;
    padding: 25px;
    border: 1px solid #d4dfe9;
    border-radius: 9px;
}

.page-card h2 {
    margin-bottom: 15px;
}

.ticket-form input,
.ticket-form textarea,
.ticket-form select {
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    border: 1px solid #b8c7d7;
    border-radius: 7px;
}

.ticket-form textarea {
    min-height: 110px;
    resize: vertical;
}

/* MOBILE RESPONSIVE */

@media (max-width: 650px) {
    #app {
        padding: 8px;
    }

    .dashboard-body {
        flex-direction: column;
    }

    .sidebar {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
    padding: 10px;
    overflow: visible;
    }
}
    .user-table-scroll {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}

    .user-table-scroll table {
    min-width: 650px;
    width: 100%;
    border-collapse: collapse;
}
    .status-select {
    width: 100%;
    max-width: 140px;
    box-sizing: border-box;
    font-size: 12px;
    padding: 6px;
}

    .ticket-table-scroll {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}

    .ticket-table-scroll table {
    min-width: 750px;
    width: 100%;
}


.nav-item {
    width: 100%;
    min-width: 0;
    text-align: center;
    margin: 0;
    padding: 12px 5px;
    font-size: 13px;
}

    .main-content {
        padding: 12px;
    }

    .dashboard-header {
    padding: 14px;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    }

    .brand {
    gap: 10px;
    font-size: 14px;
    }

    .brand .school-logo {
    width: 48px;
    height: 48px;
    }

    .user-profile {
    align-self: flex-end;
    }

    .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    }

    .stat-card {
        padding: 12px 4px;
    }

    .stat-card h3 {
        font-size: 11px;
    }

    .stat-card strong {
        font-size: 19px;
    }

    .recent-card {
        overflow-x: auto;
    }

    table {
        min-width: 480px;
    }
}
    .recent-card table {
    min-width: 0;
    width: 100%;
    table-layout: fixed;
    font-size: 11px;
    }

    .recent-card th,
    .recent-card td {
    padding: 12px 4px;
    }

    .recent-card th:first-child,
    .recent-card td:first-child {
    overflow-wrap: anywhere;
}
    

.notification-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 20px;
}

.notification-item {
    background: #f1f6fc;
    border: 1px solid #d8e4f2;
    border-left: 5px solid #1d4e89;
    border-radius: 10px;
    padding: 16px 18px;
    transition: 0.2s ease;
}

.notification-item:hover {
    background: #e7f0fb;
    transform: translateY(-2px);
}

.notification-item p {
    color: #193653;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 10px;
}

.notification-item small {
    color: #718096;
    font-size: 12px;
    display: block;
}

.notification-item span {
    display: inline-block;
    margin-top: 10px;
    padding: 5px 12px;
    border-radius: 20px;
    background: #dceafe;
    color: #1d4e89;
    font-size: 11px;
    font-weight: bold;
}

/* TERMS AND CONDITIONS MODAL */
#termsModal {
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(0, 0, 0, 0.65);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.terms-modal-content {
    background: #ffffff;
    width: 100%;
    max-width: 550px;
    max-height: 85vh;
    padding: 28px;
    border-radius: 14px;
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.terms-modal-content h2 {
    color: #174a7e;
    font-size: 23px;
    margin: 0;
    text-align: center;
}

.terms-modal-body {
    overflow-y: auto;
    max-height: 45vh;
    padding: 15px;
    background: #f5f8fc;
    border: 1px solid #dce5ef;
    border-radius: 8px;
    color: #34465a;
    font-size: 14px;
    line-height: 1.7;
}

.terms-checkbox {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    color: #34465a;
    font-size: 14px;
    line-height: 1.5;
}

.terms-checkbox input {
    margin-top: 3px;
    width: 17px;
    height: 17px;
    flex-shrink: 0;
}

#acceptTermsButton {
    width: 100%;
    padding: 13px;
    border: none;
    border-radius: 8px;
    background: #174a7e;
    color: white;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
}

#acceptTermsButton:disabled {
    background: #aab7c5;
    cursor: not-allowed;
}

@media (max-width: 600px) {
    .terms-modal-content {
        padding: 20px;
        max-height: 90vh;
    }

    .terms-modal-content h2 {
        font-size: 20px;
    }

    .terms-modal-body {
        max-height: 50vh;
    }
}

/* DATA PRIVACY FOOTER */
.privacy-footer {
    width: 100%;
    margin: 20px auto 0;
    padding: 18px 22px;
    background: #ffffff;
    border-top: 1px solid #d4dfe9;
    color: #53677d;
    font-size: 12px;
    line-height: 1.6;
    text-align: center;
    box-sizing: border-box;
}

.privacy-footer h3 {
    color: #174a7e;
    font-size: 15px;
    margin-bottom: 8px;
}

.privacy-footer p {
    margin-bottom: 7px;
}

`;

document.head.appendChild(style);

// MAIN APP CONTAINER
const app = document.getElementById("app");

// LOGO
function logo() {
    return `
        <img
            src="cvsu-logo.png"
            class="school-logo"
            alt="Cavite State University Logo"
        >
    `;
}

// DATA PRIVACY FOOTER
function privacyFooter() {
    return `
        <footer class="privacy-footer">
            <h3>Data Privacy</h3>
            <p>
                The CvSU Student Concern and Request Ticketing System
                collects and processes information such as student account
                details, submitted concerns, ticket updates, and notifications
                to manage student requests.
            </p>
            <p>
                Access to system information is restricted according to
                user roles. Please provide accurate information and avoid
                including unnecessary sensitive personal information in
                your submissions.
            </p>
            <p>
                By using this system, you acknowledge that your submitted
                information will be used for handling your concerns and
                requests.
            </p>
        </footer>
    `;
}

// LOGIN PAGE
function showLogin() {

    currentUser = null;

    app.innerHTML = `
        <div class="login-container">

            <div class="login-title">
                Student Concern & Request
            </div>

            <div class="login-content">

                <img src="cvsu-logo.png"
                     class="school-logo"
                     alt="CvSU Logo">

                <div class="system-name">
                    Student Concern &<br>
                    Request Ticketing System
                </div>

                <div class="student-login-section">

                 <h2>Student Login</h2>

                <p>
                    Welcome, CvSU student!<br>
                     Sign in using your official @cvsu.edu.ph Google account.
                 </p>

                    <div id="googleSignInButton"></div>

                </div>

                <hr style="margin:25px 0;">

                <h2>Admin / Staff Login</h2>

                <form id="loginForm">

                    <input class="login-input"
                        id="username"
                        placeholder="Username"
                        required>

                    <input class="login-input"
                        id="password"
                        type="password"
                        placeholder="Password"
                        required>

                    <button class="login-btn" type="submit">
                        Login
                    </button>

                </form>

                <span class="forgot" id="forgot">
                    Forgot Password?
                </span>
                
            </div>
            ${privacyFooter()}
        </div>
    `;

    // ADMIN / STAFF LOGIN
    document.getElementById("loginForm").onsubmit =
    async function(event) {

        event.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value;

        try {

            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Login failed.");
                return;
            }

            currentUser = data.user;
            showDashboard();

        } catch (error) {

            console.error("LOGIN ERROR:", error);

            alert("Cannot connect to the server. Please try again.");

        }
    };

    document.getElementById("forgot").onclick = function() {
        alert("Please contact the system administrator.");
    };
    initializeGoogleSignIn();
}


 // GOOGLE STUDENT SIGN-IN
async function handleGoogleCredential(response) {

    try {

        const result = await fetch("/api/auth/google", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                credential: response.credential
            })
        });

        const data = await result.json();

        if (!result.ok) {
            alert(data.message || "Google Sign-In failed.");
            return;
        }

currentUser = data.user;

console.log("GOOGLE LOGIN RESPONSE:", data);
console.log("REQUIRES TERMS:", data.requiresTermsAcceptance);

if (data.requiresTermsAcceptance) {
    showTermsModal();
} else {
    showDashboard();
}

    } catch (error) {

        console.error("GOOGLE LOGIN ERROR:", error);

        alert("Unable to connect to the server. Please try again.");

    }
}


function showTermsModal() {
    const modal = document.createElement("div");

    modal.id = "termsModal";

    modal.innerHTML = `
        <div class="terms-modal-content">
            <h2>Terms and Conditions</h2>

            <div class="terms-modal-body">
                <p>
                    Welcome to the CvSU Student Concern and Request
                    Ticketing System.
                </p>

                <p>
                    By using this system, you agree to provide accurate
                    information when submitting concerns and requests.
                </p>

                <p>
                    You are responsible for keeping your account secure
                    and using the system appropriately.
                </p>

                <p>
                    Information submitted through this system will be
                    used to process and manage your student concerns
                    and requests.
                </p>

                <p>
                    Please read the Data Privacy information before
                    continuing.
                </p>
            </div>

            <label class="terms-checkbox">
                <input type="checkbox" id="acceptTermsCheckbox">
                I have read and agree to the Terms and Conditions.
            </label>

            <button id="acceptTermsButton" disabled>
                Continue
            </button>
        </div>
    `;

    document.body.appendChild(modal);

    const checkbox = document.getElementById("acceptTermsCheckbox");
    const button = document.getElementById("acceptTermsButton");

    checkbox.addEventListener("change", () => {
        button.disabled = !checkbox.checked;
    });

    button.addEventListener("click", acceptTermsAndContinue);
}

// SAVE TERMS ACCEPTANCE AND CONTINUE
async function acceptTermsAndContinue() {
    const button = document.getElementById("acceptTermsButton");

    button.disabled = true;
    button.textContent = "Saving...";

    try {
        const result = await fetch("/api/terms/accept", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        });

        const data = await result.json();

        if (!result.ok) {
            alert(data.message || "Unable to save acceptance.");
            button.disabled = false;
            button.textContent = "Continue";
            return;
        }

        document.getElementById("termsModal").remove();

        showDashboard();

    } catch (error) {
        console.error("TERMS ACCEPTANCE ERROR:", error);

        alert("Unable to connect to the server. Please try again.");

        button.disabled = false;
        button.textContent = "Continue";
    }
}


// INITIALIZE GOOGLE SIGN-IN

async function initializeGoogleSignIn() {

    const button = document.getElementById("googleSignInButton");

    if (!button) return;

    try {

        const configResponse = await fetch("/api/auth/google-config");
        const config = await configResponse.json();

        if (!configResponse.ok) {
            throw new Error(config.message || "Google configuration failed.");
        }

        if (!window.google || !window.google.accounts) {
            throw new Error("Google Identity Services has not loaded.");
        }

        window.google.accounts.id.initialize({
            client_id: config.clientId,
            callback: handleGoogleCredential,
            hd: "cvsu.edu.ph"
        });

        window.google.accounts.id.renderButton(button, {
            theme: "outline",
            size: "large",
            text: "signin_with",
            shape: "rectangular",
            width: 280
        });

    } catch (error) {

        console.error("GOOGLE SIGN-IN ERROR:", error);

        button.innerHTML =
            "<p>Google Sign-In is currently unavailable.</p>";

    }
}

// Demo accounts
let users = JSON.parse(localStorage.getItem("users")) || [
    {
        username: "admin",
        password: "admin123",
        name: "System Administrator",
        role: "Admin"
    },
    {
        username: "staff",
        password: "staff123",
        name: "CvSU Staff",																												
        role: "Staff"
    }
];

// Sample tickets
let tickets = JSON.parse(localStorage.getItem("tickets")) || [
    {
        id: "#001",
        type: "COR Correction",
        description: "Request for correction of COR.",
        username: "student",
        status: "In Progress",
        date: "Apr 25"
    },																																				
    {
        id: "#002",
        type: "School Email",
        description: "Unable to access school email.",
        username: "student",
        status: "Pending",
        date: "Apr 23"
    },
    {
        id: "#003",
        type: "ID Request",
        description: "Request for student ID.",
        username: "student",
        status: "Resolved",
        date: "Apr 20"
    }
];


let currentUser = null;
let mysqlAllTickets = [];
let mysqlTickets = [];
let mysqlNotifications = [];
let mysqlUsers = [];
let mysqlStaff = [];
let activePage = "Dashboard";

// LOAD ADMIN DASHBOARD STATISTICS
async function loadAdminStats() {
    try {
        const response = await fetch("/api/admin/stats");
        const data = await response.json();

        if (!response.ok) {
            console.error(data.message);
            return;
        }

        const stats = data.stats;

        const totalUsers = document.getElementById("totalUsers");
        const totalTickets = document.getElementById("totalTickets");
        const pendingTickets = document.getElementById("pendingTickets");
        const resolvedTickets = document.getElementById("resolvedTickets");

        if (totalUsers) totalUsers.textContent = stats.totalUsers;
        if (totalTickets) totalTickets.textContent = stats.totalTickets;
        if (pendingTickets) pendingTickets.textContent = stats.pendingTickets;
        if (resolvedTickets) resolvedTickets.textContent = stats.resolvedTickets;

    } catch (error) {
        console.error("LOAD ADMIN STATS ERROR:", error);
    }
}

// LOAD STUDENT TICKETS
async function loadMyTickets() {
    try {
        const response = await fetch("/api/tickets/mine");
        const data = await response.json();

        if (!response.ok) {
            console.error("TICKET FETCH ERROR:", data.message);
            return;
        }

        mysqlTickets = data.tickets.map(ticket => ({
            id: ticket.ticket_number,
            type: ticket.concern_type,
            description: ticket.description,
            status: ticket.status,
            date: new Date(ticket.created_at).toLocaleDateString(
                "en-US",
                {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                }
            )
        }));

        const content = document.getElementById("mainContent");

        if (!content) return;

        if (activePage === "My Tickets") {
            const container = content.querySelector("#ticketTableContainer");

            if (container) {
                container.innerHTML = ticketTable();
            }

        } else if (activePage === "Dashboard") {
            content.innerHTML = roleDashboard();
        }

    } catch (error) {
        console.error("LOAD TICKETS ERROR:", error);
    }
}

// LOAD ALL TICKETS
async function loadAllTickets() {
    try {
        const response = await fetch("/api/tickets/all");
        const data = await response.json();

        if (!response.ok) {
            console.error("LOAD ALL TICKETS ERROR:", data.message);
            return;
        }
        
        await loadStaff();
        
            mysqlAllTickets = data.tickets.map(ticket => ({
            id: ticket.ticket_number,
            type: ticket.concern_type,
            description: ticket.description,
            username: ticket.full_name,
             studentId: ticket.student_id,
            status: ticket.status,
            assignedStaff: ticket.assigned_staff,
            assignedStaffName: ticket.assigned_staff_name,
            date: new Date(ticket.created_at).toLocaleDateString(
                "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    )
        }));


        const content = document.getElementById("mainContent");

        if (!content) return;

        if (activePage === "Dashboard") {
            content.innerHTML = roleDashboard();
        } else if (
            activePage === "All Tickets" ||
            activePage === "In Progress" ||
            activePage === "Resolved"
        ) {
            showPage(activePage);
        }

    } catch (error) {
        console.error("LOAD ALL TICKETS ERROR:", error);
    }
}


async function loadAssignedTickets() {
    try {
        const response = await fetch("/api/tickets/assigned");
        const data = await response.json();

        if (!response.ok) {
            console.error("LOAD ASSIGNED TICKETS ERROR:", data.message);
            return;
        }

        mysqlAllTickets = data.tickets.map(ticket => ({
            id: ticket.ticket_number,
            type: ticket.concern_type,
            description: ticket.description,
            username: ticket.full_name,
            studentId: ticket.student_id,
            status: ticket.status,
            date: new Date(ticket.created_at).toLocaleDateString(
                "en-US",
                {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                }
            )
        }));

        const content = document.getElementById("mainContent");

        if (!content) return;

        content.innerHTML = roleDashboard();

    } catch (error) {
        console.error("LOAD ASSIGNED TICKETS ERROR:", error);
    }
}


// LOAD USERS
async function loadUsers(filter = "All") {
    try {
        const response = await fetch("/api/users");
        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to load users.");
            return;
        }

        mysqlUsers = data.users.map(user => ({
            id: user.user_id,
            name: user.full_name,
            username: user.username,
            role: user.role
        }));

        const usersContent = document.getElementById("usersContent");

        if (usersContent) {
            usersContent.innerHTML = userTable(filter);
        }

    } catch (error) {
        console.error("LOAD USERS ERROR:", error);
        alert("Unable to load users.");
    }
}

// LOAD STAFF ACCOUNTS
async function loadStaff() {
    try {
        const response = await fetch("/api/staff");
        const data = await response.json();

        if (!response.ok) {
            console.error("LOAD STAFF ERROR:", data.message);
            return;
        }

        mysqlStaff = data.staff.map(staff => ({
            id: staff.user_id,
            name: staff.full_name
        }));

    } catch (error) {
        console.error("LOAD STAFF ERROR:", error);
    }
}



// LOAD NOTIFICATIONS FROM MYSQL

async function loadNotifications() {

    try {
        const response = await fetch("/api/notifications");
        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to load notifications.");
            return;
        }

        mysqlNotifications = data.notifications;

        // CHECK IF THERE ARE UNREAD NOTIFICATIONS
        const hasUnread = mysqlNotifications.some(
            notification => !notification.is_read
        );

        // MARK ALL AS READ
        if (hasUnread) {
            const readResponse = await fetch(
                "/api/notifications/read-all",
                {
                    method: "PATCH"
                }
            );

            if (readResponse.ok) {
                mysqlNotifications = mysqlNotifications.map(
                    notification => ({
                        ...notification,
                        is_read: 1
                    })
                );
            }
        }

        renderNotifications();

    } catch (error) {
        console.error("LOAD NOTIFICATIONS ERROR:", error);
    }
}


function renderNotifications() {

    const list = document.getElementById("notificationList");

    if (!list) return;

    if (mysqlNotifications.length === 0) {
        list.innerHTML = "<p>No notifications yet.</p>";
        return;
    }

    list.innerHTML = mysqlNotifications.map(notification => `
        <div class="notification-item">
            <p>${escapeHTML(notification.message)}</p>

            <small>
                ${new Date(notification.created_at).toLocaleString()}
            </small>

            <span>
                ${notification.is_read ? "Read" : "Unread"}
            </span>
        </div>
    `).join("");
}


// Save data
function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("tickets", JSON.stringify(tickets));
}




// ROLE-BASED DASHBOARD
function showDashboard() {

    let menu = "";

    if (currentUser.role === "Student") {
        menu = `
            <button class="nav-item active" data-page="Dashboard">
                🏠 Dashboard
            </button>
            <button class="nav-item" data-page="My Tickets">
                📄 My Tickets
            </button>
            <button class="nav-item" data-page="Submit Ticket">
                ➕ Submit Ticket
            </button>
            <button class="nav-item" data-page="Notifications">
                🔔 Notifications
            </button>
        `;
    }

    else if (currentUser.role === "Staff") {
        menu = `
            <button class="nav-item active" data-page="Dashboard">
                🏠 Dashboard
            </button>
            <button class="nav-item" data-page="All Tickets">
                📋 All Student Tickets
            </button>
            <button class="nav-item" data-page="In Progress">
                ⏳ In Progress
            </button>
            <button class="nav-item" data-page="Resolved">
                ✔ Resolved Tickets
            </button>
        `;
    }

    else if (currentUser.role === "Admin") {
        menu = `
            <button class="nav-item active" data-page="Dashboard">
                🏠 Dashboard
            </button>
            <button class="nav-item" data-page="All Tickets">
                📋 Manage Tickets
            </button>
            <button class="nav-item" data-page="Manage Users">
                👥 Manage Users
            </button>
            <button class="nav-item" data-page="Staff">
                🧑‍💼 Staff Accounts
            </button>
        `;
    }

    app.innerHTML = `
        <div class="dashboard">

            <header class="dashboard-header">

                <div class="brand">
                    <img src="cvsu-logo.png"
                         class="school-logo"
                         alt="CvSU Logo">

                    <span>
                        Student Concern & Request<br>
                        Ticketing System
                    </span>
                </div>

                <div class="user-profile">
                    <div class="avatar">👤</div>
                    <span>
                        Hello, ${escapeHTML(currentUser.name)}<br>
                        ${escapeHTML(currentUser.role)}
                    </span>
                </div>

            </header>

            <div class="dashboard-body">

                <aside class="sidebar">

                    ${menu}

                    <button class="nav-item" data-page="Logout">
                        ↪ Logout
                    </button>

                </aside>

               <main class="main-content" id="mainContent">
                    ${roleDashboard()}
                </main>
            </div>
            ${privacyFooter()}
        </div>
    `;


       // SET DEFAULT PAGE
    activePage = "Dashboard";
// LOAD TICKETS BASED ON ROLE
if (currentUser.role === "Student") {
    loadMyTickets();
} else if (
    currentUser.role === "Staff" ||
    currentUser.role === "Admin"
) {
    loadAllTickets();
}

    // NAVIGATION BUTTONS
    document.querySelectorAll(".nav-item").forEach(button => {

        button.addEventListener("click", function() {

            const page = this.dataset.page;

            if (page === "Logout") {
                if (confirm("Are you sure you want to logout?")) {
                    logout();
                }
                return;
            }

            document.querySelectorAll(".nav-item")
                .forEach(item => item.classList.remove("active"));

            this.classList.add("active");

            showPage(page);
        });

    });
}

// DASHBOARD CONTENT BY ROLE

function roleDashboard() {

    if (currentUser.role === "Student") {
        return `
            ${dashboardContent(currentUser.username)}
        `;
    }

if (currentUser.role === "Staff") {
    return `
        <div class="welcome-card">
            <h2>Welcome, Staff!</h2>
            <p>Manage and review student concerns.</p>
        </div>

        <div class="stats">

            <div class="stat-card">
                <h3>Total Tickets</h3>
                <strong>${mysqlAllTickets.length}</strong>
            </div>

            <div class="stat-card">
                <h3>Pending</h3>
                <strong>${mysqlAllTickets.filter(t => t.status === "Pending").length}</strong>
            </div>

            <div class="stat-card">
                <h3>Resolved</h3>
                <strong>${mysqlAllTickets.filter(t => t.status === "Resolved").length}</strong>
            </div>

        </div>

        <div class="recent-card">
        <h3>Recent Student Concerns</h3>

        <div class="ticket-table-scroll">
        ${managementTable()}
        </div>
        </div>
    `;
}
    if (currentUser.role === "Admin") {
    return `
        <div class="welcome-card">
            <h2>Welcome, Administrator!</h2>
            <p>System overview and management dashboard.</p>
        </div>

        <div class="stats">

            <div class="stat-card">
                <h3>Total Users</h3>
                <strong id="totalUsers">0</strong>
            </div>

            <div class="stat-card">
                <h3>Total Tickets</h3>
                <strong id="totalTickets">0</strong>
            </div>

            <div class="stat-card">
                <h3>Pending</h3>
                <strong id="pendingTickets">0</strong>
            </div>

            <div class="stat-card">
                <h3>Resolved</h3>
                <strong id="resolvedTickets">0</strong>
            </div>

        </div>

        <div class="recent-card">
            <h3>System Ticket Overview</h3>
            ${ticketTable()}
        </div>
          
        `;
    }
}



// PAGE NAVIGATION
function showPage(page) {

    const content = document.getElementById("mainContent");

   if (!content || !currentUser) return;

    activePage = page;

    if (page === "Dashboard") {

    content.innerHTML = roleDashboard();

    if (currentUser.role === "Student") {
        loadMyTickets();
    }

    else if (currentUser.role === "Staff") {
        loadAssignedTickets();
    }

    else if (currentUser.role === "Admin") {
    loadAllTickets().then(() => {
        loadAdminStats();
        });
    }
}
 
    else if (page === "My Tickets") {

        content.innerHTML = `
            <div class="page-card">
                <h2>My Tickets</h2>

                <div id="ticketTableContainer">
                    ${ticketTable()}
                </div>
            </div>
        `;

        if (currentUser.role === "Student") {
            loadMyTickets();
        }
    }

    else if (page === "Submit Ticket") {
        content.innerHTML = submitForm();
    }


    else if (page === "Notifications") {

    content.innerHTML = `
        <div class="page-card">
            <h2>Notifications</h2>

            <div class="notification-list" id="notificationList">
                <p>Loading notifications...</p>
            </div>
        </div>
    `;

    loadNotifications();
}


    else if (page === "All Tickets") {
    content.innerHTML = `
        <div class="page-card">
            <h2>All Student Tickets</h2>

            <div class="ticket-table-scroll">
                ${managementTable()}
            </div>

        </div>
    `;
}

    else if (page === "In Progress") {
    content.innerHTML = `
        <div class="page-card">
            <h2>Tickets In Progress</h2>

            <div class="ticket-table-scroll">
                ${managementTable("In Progress")}
            </div>

        </div>
    `;
}

    else if (page === "Resolved") {
    content.innerHTML = `
        <div class="page-card">
            <h2>Resolved Tickets</h2>

            <div class="ticket-table-scroll">
                ${managementTable("Resolved")}
            </div>

        </div>
    `;
}

    else if (page === "Manage Users") {
    content.innerHTML = `
        <div class="page-card">
            <h2>Manage Users</h2>

            <div id="usersContent">
                <p>Loading users...</p>
            </div>
        </div>
    `;

    loadUsers("All");
}

    else if (page === "Staff") {
    content.innerHTML = `
        <div class="page-card">
            <h2>Staff Accounts</h2>

            <div id="usersContent">
                <p>Loading staff accounts...</p>
            </div>
        </div>
    `;

    loadUsers("Staff");
}
}


// STAFF AND ADMIN TICKET MANAGEMENT


function managementTable(filter = "All") {

    let displayedTickets = mysqlAllTickets;

    if (filter !== "All") {
        displayedTickets = mysqlAllTickets.filter(
            ticket => ticket.status === filter
        );
    }

    if (displayedTickets.length === 0) {
        return "<p>No tickets found.</p>";
    }

    return `
        <table>
            <thead>
                <tr>
                    <th>Ticket</th>
                    <th>Student</th>
                    <th>Student ID</th>
                    <th>Concern</th>
                    <th>Status</th>
                    <th>Assigned Staff</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                ${displayedTickets.map(ticket => `
                    <tr>
                        <td>${escapeHTML(ticket.id)}</td>
                        <td>${escapeHTML(ticket.username)}</td>
                        <td>${escapeHTML(ticket.studentId || "N/A")}</td>
                        <td>${escapeHTML(ticket.type)}</td>
                        <td>${escapeHTML(ticket.status)}</td>

                        <td>
                            ${
                                currentUser.role === "Admin"
                                ? `
                                    <select
                                        style="padding:6px"
                                        onchange="assignTicket('${escapeHTML(ticket.id)}', this.value)"
                                    >
                                        <option value="">Select Staff</option>

                                        ${mysqlStaff.map(staff => `
                                            <option
                                                value="${staff.id}"
                                                ${Number(ticket.assignedStaff) === Number(staff.id) ? "selected" : ""}
                                            >
                                                ${escapeHTML(staff.name)}
                                            </option>
                                        `).join("")}
                                    </select>
                                `
                                : escapeHTML(ticket.assignedStaffName || "Not Assigned")
                            }
                        </td>

                        <td>
                            <select
                                class="status-select"
                                onchange="updateTicketStatus('${escapeHTML(ticket.id)}', this.value)"
                            >
                                <option value="Pending"
                                    ${ticket.status === "Pending" ? "selected" : ""}>
                                    Pending
                                </option>

                                <option value="In Progress"
                                    ${ticket.status === "In Progress" ? "selected" : ""}>
                                    In Progress
                                </option>

                                <option value="Resolved"
                                    ${ticket.status === "Resolved" ? "selected" : ""}>
                                    Resolved
                                </option>
                            </select>
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}



// OLD LOCAL STORAGE UPDATE FUNCTION
function updateTicket(id, newStatus) {

    if (!["Pending", "In Progress", "Resolved"].includes(newStatus)) {
        return;
    }

    if (!currentUser ||
        !["Staff", "Admin"].includes(currentUser.role)) {
        alert("You are not authorized to update tickets.");
        return;
    }

    const ticket = tickets.find(t => t.id === id);

    if (ticket) {
        ticket.status = newStatus;
        saveData();

        alert("Ticket status updated!");

        showPage("All Tickets");
    }
}


// MYSQL UPDATE TICKET STATUS
async function updateTicketStatus(ticketNumber, newStatus) {

    if (!currentUser ||
        !["Staff", "Admin"].includes(currentUser.role)) {
        alert("You are not authorized to update tickets.");
        return;
    }

    // ASK FOR STAFF REMARKS
    const remarks = prompt(
        "Enter remarks for this ticket (optional):"
    );

    // CANCEL IF USER PRESSES CANCEL
    if (remarks === null) {
        return;
    }

    try {
        const response = await fetch(
            `/api/tickets/${encodeURIComponent(ticketNumber)}/status`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: newStatus,
                    remarks: remarks.trim()
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to update ticket.");
            await loadAllTickets();
            return;
        }

        alert("Ticket status and remarks updated successfully!");

        await loadAllTickets();

    } catch (error) {
        console.error("UPDATE TICKET STATUS ERROR:", error);
        alert("Unable to update ticket. Please try again.");
    }
}



async function assignTicket(ticketNumber, staffId) {

    if (!staffId) {
        alert("Please select a staff member.");
        return;
    }

    try {
        const response = await fetch(
            `/api/tickets/${encodeURIComponent(ticketNumber)}/assign`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    staffId: Number(staffId)
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to assign ticket.");
            return;
        }

        alert("Ticket assigned successfully!");

        await loadAllTickets();

    } catch (error) {
        console.error("ASSIGN TICKET ERROR:", error);
        alert("Something went wrong while assigning the ticket.");
    }
}


// ADMIN USER MANAGEMENT
function userTable(filter = "All") {

    let filteredUsers = mysqlUsers;

    if (filter !== "All") {
        filteredUsers = mysqlUsers.filter(
            user => user.role === filter
        );
    }

    return `
        <div class="page-card">

            <h3>Registered Accounts</h3>
            <div class="user-table-scroll">
            <table>
            
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Current Role</th>
                        <th>Change Role</th>
                        <th>Delete Account</th>
                    </tr>
                </thead>

                <tbody>
                    ${filteredUsers.map(user => `
                        <tr>
                            <td>${escapeHTML(user.name)}</td>
                            <td>${escapeHTML(user.username)}</td>
                            <td>${escapeHTML(user.role)}</td>

                            <td>
                                <select
                                    onchange="changeUserRole(${user.id}, this.value)"
                                    ${user.id === currentUser.userId ? "disabled" : ""}
                                >
                                    <option value="Student"
                                        ${user.role === "Student" ? "selected" : ""}>
                                        Student
                                    </option>

                                    <option value="Staff"
                                        ${user.role === "Staff" ? "selected" : ""}>
                                        Staff
                                    </option>

                                    <option value="Admin"
                                        ${user.role === "Admin" ? "selected" : ""}>
                                        Admin
                                    </option>
                                </select>
                            </td>

                            <td>
                                <button
                                    class="delete-btn"
                                    onclick="deleteUser(${user.id}, '${escapeHTML(user.username)}')"
                                    ${user.id === currentUser.userId ? "disabled" : ""}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
            </div>

            <hr style="margin:25px 0">

            <h3>Create Staff Account</h3>

            <form id="staffForm" class="ticket-form">

                <input id="staffName"
                    placeholder="Staff Full Name" required>

                <input id="staffUsername"
                    placeholder="Staff Username" required>

                <input id="staffPassword"
                    type="password"
                    placeholder="Staff Password" required>

                <button class="primary-btn" type="submit">
                    Create Staff Account
                </button>

            </form>
        
        </div>
    `;
}



// CHANGE USER ROLE IN MYSQL
async function changeUserRole(userId, newRole) {

    if (!currentUser || currentUser.role !== "Admin") {
        alert("Only administrators can change user roles.");
        return;
    }

    try {
        const response = await fetch(
            `/api/users/${userId}/role`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    role: newRole
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to update user role.");
        } else {
            alert("User role updated successfully!");
        }

        // Reload the current user list
        if (activePage === "Staff") {
            await loadUsers("Staff");
        } else {
            await loadUsers("All");
        }

    } catch (error) {
        console.error("CHANGE ROLE ERROR:", error);
        alert("Unable to update user role.");
    }
}


async function deleteUser(userId, username) {

    if (!currentUser || currentUser.role !== "Admin") {
        alert("Only administrators can delete accounts.");
        return;
    }

    const confirmDelete = confirm(
        `Are you sure you want to delete the account "${username}"?`
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`/api/users/${userId}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to delete account.");
            return;
        }

        alert("User account deleted successfully!");

        if (activePage === "Staff") {
            await loadUsers("Staff");
        } else {
            await loadUsers("All");
        }

    } catch (error) {
        console.error("DELETE USER ERROR:", error);
        alert("Unable to delete user account.");
    }
}




// ADMIN CREATES STAFF IN MYSQL
document.addEventListener("submit", async function(event) {
    if (event.target.id === "staffForm") {
        event.preventDefault();

        if (!currentUser || currentUser.role !== "Admin") {
            alert("Only administrators can create staff accounts.");
            return;
        }

        const fullName = document.getElementById("staffName").value.trim();
        const username = document.getElementById("staffUsername").value.trim();
        const password = document.getElementById("staffPassword").value;

        try {
            const response = await fetch("/api/staff", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullName,
                    username,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to create staff account.");
                return;
            }

            alert("Staff account created successfully!");
            showPage("Staff");

        } catch (error) {
            console.error("CREATE STAFF ERROR:", error);
            alert("Unable to create staff account.");
        }
    }
});

// DASHBOARD CONTENT
function dashboardContent(username) {

    const inProgress = mysqlTickets.filter(
        ticket => ticket.status === "In Progress"
    ).length;

    const resolved = mysqlTickets.filter(
        ticket => ticket.status === "Resolved"
    ).length;

    return `
        <section class="welcome-card">

            <h2>Welcome, ${escapeHTML(username)}!</h2>

            <p>Here's an overview of your requests.</p>

            <button class="primary-btn" onclick="openSubmitPage()">
                ＋ Submit New Ticket
            </button>

        </section>

        <section class="stats">

            <div class="stat-card">
                <div class="stat-icon">📄</div>
                <h3>My Tickets</h3>
                <strong>${mysqlTickets.length}</strong>
            </div>

            <div class="stat-card">
                <div class="stat-icon">◷</div>
                <h3>In Progress</h3>
                <strong>${inProgress}</strong>
            </div>

            <div class="stat-card">
                <div class="stat-icon green">✔</div>
                <h3>Resolved</h3>
                <strong>${resolved}</strong>
            </div>

        </section>

        <section class="recent-card">

            <div class="recent-heading">
                <h3>Recent Tickets</h3>

                <a onclick="openTicketsPage()">
                    View All
                </a>
            </div>

            ${ticketTable()}

        </section>
    `;
}

// TICKET TABLE

function ticketTable() {

    let displayedTickets = tickets;

    if (currentUser && currentUser.role === "Student") {
        displayedTickets = mysqlTickets;
    }

    else if (currentUser && currentUser.role === "Admin") {
        displayedTickets = mysqlAllTickets;
    }

    if (displayedTickets.length === 0) {
        return "<p>No tickets available.</p>";
    }

    return `
        <div class="ticket-table-scroll">
            <table>
                <thead>
                    <tr>
                        <th>Ticket #</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Date</th>
                        ${currentUser && currentUser.role === "Student" ? "<th>History</th>" : ""}
                    </tr>
                </thead>

                <tbody>
                    ${displayedTickets.map(ticket => {

                        let statusClass = "pending";

                        if (ticket.status === "In Progress") {
                            statusClass = "progress";
                        }

                        if (ticket.status === "Resolved") {
                            statusClass = "resolved";
                        }

                        return `
                            <tr>
                                <td>${escapeHTML(ticket.id)}</td>
                                <td>${escapeHTML(ticket.type)}</td>

                                <td>
                                    <span class="status ${statusClass}">
                                        ${escapeHTML(ticket.status)}
                                    </span>
                                </td>

                                <td>${escapeHTML(ticket.date)}</td>

                                ${currentUser && currentUser.role === "Student" ? `
                                    <td>
                                        <button onclick="viewTicketHistory('${escapeHTML(ticket.id)}')">
                                            View History
                                        </button>
                                    </td>
                                ` : ""}
                            </tr>
                        `;

                    }).join("")}
                </tbody>
            </table>
        </div>
    `;
}


async function viewTicketHistory(ticketNumber) {
    try {
        const response = await fetch(
            `/api/tickets/${encodeURIComponent(ticketNumber)}/history`
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to load ticket history.");
            return;
        }

        if (data.history.length === 0) {
            alert("No update history available for this ticket yet.");
            return;
        }

        const historyText = data.history.map(item => `
        Status: ${item.old_status} → ${item.new_status}
        Remarks: ${item.remarks || "No remarks"}
        Date: ${new Date(item.updated_at).toLocaleString()}
        `).join("\n\n");

        alert(
            `Ticket History: ${ticketNumber}\n\n${historyText}`
        );

    } catch (error) {
        console.error("TICKET HISTORY ERROR:", error);
        alert("Unable to load ticket history.");
    }
}



// SUBMIT TICKET FORM

function submitForm() {

    return `
        <div class="page-card">

            <h2>Submit New Ticket</h2>

            <p>Fill out the form to submit your concern.</p>

            <form class="ticket-form" id="ticketForm">

                <select
                    id="ticketType"
                    required
                >
                    <option value="" disabled selected>
                        Select Concern Type
                    </option>

                    <option value="Academic Concern">
                        Academic Concern
                    </option>

                    <option value="Enrollment/Registration">
                        Enrollment/Registration
                    </option>

                    <option value="School Email">
                        School Email
                    </option>

                    <option value="ID Request">
                        ID Request
                    </option>

                    <option value="Others">
                        Others
                    </option>
                </select>

                <textarea
                    id="ticketDescription"
                    placeholder="Describe your concern..."
                    required
                ></textarea>

                <button class="primary-btn" type="submit">
                    Submit Ticket
                </button>

            </form>

        </div>
    `;
}


// OPEN SUBMIT PAGE
function openSubmitPage() {
    document.querySelector('[data-page="Submit Ticket"]').click();
}

// OPEN TICKETS PAGE
function openTicketsPage() {
    document.querySelector('[data-page="My Tickets"]').click();
}

// STUDENT TICKET SUBMISSION

document.addEventListener("submit", async function(event) {

    if (event.target.id === "ticketForm") {

        event.preventDefault();

        if (!currentUser ||
            currentUser.role !== "Student") {
            alert("Only students can submit tickets.");
            return;
        }

        const type =
            document.getElementById("ticketType").value;

        const description =
            document.getElementById("ticketDescription").value;

        try {

            const response = await fetch("/api/tickets", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    concernType: type,
                    description: description
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Ticket submission failed.");
                return;
            }

            alert(
                "Your ticket has been submitted successfully!\nTicket Number: " +
                data.ticketNumber
            );

            document.querySelector(
                '[data-page="Dashboard"]'
            ).click();

        } catch (error) {

            console.error("SUBMISSION ERROR:", error);

            alert("Unable to submit ticket. Please try again.");

        }
    }
});

// LOGOUT FUNCTION
async function logout() {
    try {
        const response = await fetch("/api/logout", {
            method: "POST"
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Logout failed.");
            return;
        }

        currentUser = null;
        showLogin();

    } catch (error) {
        console.error("LOGOUT ERROR:", error);
        alert("Unable to logout. Please try again.");
    }
}


// BASIC HTML ESCAPING
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// START APPLICATION
showLogin();
