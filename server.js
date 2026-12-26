const session = require("express-session");
const express = require("express");
const mysql = require("mysql2/promise");
const helmet = require("helmet");
const { OAuth2Client } = require("google-auth-library");
require("dotenv").config();

const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

const path = require("path");
const fs = require("fs");

console.log("APP DIRECTORY:", __dirname);
console.log("PUBLIC DIRECTORY EXISTS:",
    fs.existsSync(path.join(__dirname, "public"))
);
console.log("INDEX FILE EXISTS:",
    fs.existsSync(path.join(__dirname, "public", "index.html"))
);

const app = express();
app.use(helmet({

    crossOriginOpenerPolicy: {
    policy: "same-origin-allow-popups"
},
    contentSecurityPolicy: {
        directives: {
            "script-src": [
                "'self'",
                "https://accounts.google.com/gsi/client"
            ],
            "script-src-attr": ["'unsafe-inline'"],
            "frame-src": [
                "'self'",
                "https://accounts.google.com/gsi/"
            ],
            "connect-src": [
                "'self'",
                "https://accounts.google.com/gsi/"
            ],
            "style-src": [
                "'self'",
                "'unsafe-inline'",
                "https://accounts.google.com/gsi/style"
            ],
            "img-src": [
                "'self'",
                "data:",
                "https://*.googleusercontent.com"
            ]
        }
    }
}));

app.use(express.json());
console.log(
    "SESSION_SECRET loaded:",
    Boolean(process.env.SESSION_SECRET)
);
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 1000 * 60 * 60 // 1 hour
    }
}));

// CSRF PROTECTION - CHECK REQUEST ORIGIN
app.use((req, res, next) => {
    const protectedMethods = ["POST", "PUT", "PATCH", "DELETE"];

    if (!protectedMethods.includes(req.method)) {
        return next();
    }

    const allowedOrigins = [
    "http://localhost:3000",
    "https://cvsu-student-ticketing-system-production.up.railway.app"
];

    const requestOrigin = req.get("origin");

    if (!allowedOrigins.includes(requestOrigin)) {
    return res.status(403).json({
        success: false,
        message: "Request origin not allowed."
    });
}

    next();
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// MYSQL CONNECTION
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    // Allow RSA public-key retrieval for local development
    // and Railway's private network connection
    ...(["localhost", "mysql.railway.internal"].includes(process.env.DB_HOST)
    ? { allowPublicKeyRetrieval: true }
    : {}),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});


// TEST DATABASE CONNECTION
db.getConnection()
    .then(connection => {
        console.log("DATABASE CONNECTED SUCCESSFULLY!");
        connection.release();
    })
    .catch(err => {
        console.error("DATABASE CONNECTION FAILED:", err);
    });

app.get("/api/db-test", async (req, res) => {
    try {

        // CHECK LOGIN
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in first."
            });
        }

        // ADMIN ACCESS ONLY
        if (req.session.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        const [rows] = await db.query("SHOW TABLES");

        res.json({
            success: true,
            message: "MySQL connected successfully!",
            tables: rows
        });

    } catch (error) {
        console.error("MYSQL ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed."
        });
    }
});

// AUTHENTICATION
const bcrypt = require("bcrypt");

// CURRENT TERMS AND CONDITIONS VERSION
const CURRENT_TERMS_VERSION = "1.0";


// CHECK IF STUDENT HAS ACCEPTED THE CURRENT TERMS VERSION
async function requireAcceptedTerms(req, res, next) {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in first."
            });
        }

        // Admin and Staff are not affected
        if (req.session.user.role !== "Student") {
            return next();
        }

        const [rows] = await db.execute(
            `SELECT terms_accepted_version
             FROM users
             WHERE user_id = ?`,
            [req.session.user.userId]
        );


        if (
            rows.length === 0 ||
            rows[0].terms_accepted_version !== CURRENT_TERMS_VERSION
        ) {
            return res.status(403).json({
                success: false,
                message: "Please accept the current Terms and Conditions first."
            });
        }

        next();

    } catch (error) {
        console.error("TERMS CHECK ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to verify Terms and Conditions acceptance."
        });
    }
}


// GOOGLE SIGN-IN CONFIGURATION
app.get("/api/auth/google-config", (req, res) => {

    if (!process.env.GOOGLE_CLIENT_ID) {
        return res.status(500).json({
            success: false,
            message: "Google Client ID is not configured."
        });
    }

    res.json({
        success: true,
        clientId: process.env.GOOGLE_CLIENT_ID
    });

});


// GOOGLE STUDENT SIGN-IN API
app.post("/api/auth/google", async (req, res) => {
    try {
        const { credential } = req.body;

        if (typeof credential !== "string" || !credential) {
            return res.status(400).json({
                success: false,
                message: "Google credential is required."
            });
        }

        // VERIFY GOOGLE ID TOKEN
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        // VERIFY GOOGLE ACCOUNT DETAILS
        if (
            !payload ||
            !payload.sub ||
            !payload.email ||
            payload.email_verified !== true
        ) {
            return res.status(401).json({
                success: false,
                message: "Unable to verify your Google account."
            });
        }

        const email = payload.email.trim().toLowerCase();

        // ONLY VERIFIED CVSU EMAILS ARE ALLOWED
        if (!email.endsWith("@cvsu.edu.ph")) {
            return res.status(403).json({
                success: false,
                message: "Please use your official CvSU Google account."
            });
        }

    // FIND EXISTING STUDENT USING GOOGLE ID OR EMAIL
    const [existingUsers] = await db.execute(
    `SELECT
        user_id,
        full_name,
        username,
        email,
        google_id,
        role,
        terms_accepted_version,
        terms_accepted_at
     FROM users
     WHERE google_id = ? OR email = ?
     LIMIT 1`,
    [payload.sub, email]
    );

    let user;

    if (existingUsers.length > 0) {
    user = existingUsers[0];

    // PREVENT LINKING A GOOGLE ACCOUNT TO ANOTHER USER
    if (
        user.role !== "Student" ||
        (user.google_id && user.google_id !== payload.sub) ||
        (user.email && user.email.toLowerCase() !== email)
    ) {
        return res.status(403).json({
            success: false,
            message: "This Google account cannot be linked to the existing account."
        });
    }

    // LINK GOOGLE ID IF THIS ACCOUNT HAS NOT BEEN LINKED
    if (!user.google_id) {
        await db.execute(
            `UPDATE users SET google_id = ? WHERE user_id = ?`,
            [payload.sub, user.user_id]
        );
    }
}

else {
    // GET STUDENT NAME FROM VERIFIED GOOGLE PROFILE
    const fullName = payload.name;

    if (!fullName || !fullName.trim()) {
        return res.status(400).json({
            success: false,
            message: "Your Google profile must have a name."
        });
    }

    // GENERATE A UNIQUE USERNAME
    const baseUsername = email.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "");
    const username = `${baseUsername}_${payload.sub.slice(-6)}`;

    // CREATE NEW STUDENT ACCOUNT
    const [result] = await db.execute(
        `INSERT INTO users
        (full_name, username, email, google_id, password, role)
        VALUES (?, ?, ?, ?, NULL, 'Student')`,
        [fullName.trim(), username, email, payload.sub]
    );

    user = {
        user_id: result.insertId,
        full_name: fullName.trim(),
        username,
        email,
        google_id: payload.sub,
        role: "Student"
    };
}
    // REGENERATE SESSION ID AFTER GOOGLE LOGIN
    req.session.regenerate((error) => {
    if (error) {
        console.error("GOOGLE SESSION ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }

    // CREATE STUDENT SESSION
    req.session.user = {
        userId: user.user_id,
        name: user.full_name,
        username: user.username,
        role: "Student"
    };

    // SAVE SESSION BEFORE RESPONDING
    req.session.save((error) => {
        if (error) {
            console.error("GOOGLE SESSION SAVE ERROR:", error);

            return res.status(500).json({
                success: false,
                message: "Login failed. Please try again."
            });
        }

    res.json({
        success: true,
        message: "Google sign-in successful!",
        user: req.session.user,
         requiresTermsAcceptance:
        user.terms_accepted_version !== CURRENT_TERMS_VERSION
        });
    });
});


    } catch (error) {
        console.error("GOOGLE SIGN-IN ERROR:", error);

        return res.status(401).json({
            success: false,
            message: "Google sign-in failed. Please try again."
        });
    }

    
});

// ACCEPT TERMS AND CONDITIONS
app.post("/api/terms/accept", async (req, res) => {
    try {
        // Check if the user is logged in
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please sign in first."
            });
        }

        // Only Students can accept student terms
        if (req.session.user.role !== "Student") {
            return res.status(403).json({
                success: false,
                message: "Only students can accept these terms."
            });
        }

        // Save acceptance in MySQL
        await db.execute(
            `UPDATE users
             SET terms_accepted_version = ?,
                 terms_accepted_at = NOW()
             WHERE user_id = ?`,
            [
                CURRENT_TERMS_VERSION,
                req.session.user.userId
            ]
        );

        res.json({
            success: true,
            message: "Terms and Conditions accepted."
        });

    } catch (error) {
        console.error("TERMS ACCEPTANCE ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Unable to save your acceptance."
        });
    }
});




// STUDENT / STAFF / ADMIN LOGIN API

app.post("/api/login", async (req, res) => {
    try {
        const { username, password } = req.body;

// CHECK INPUT TYPES
    if (
    typeof username !== "string" ||
    typeof password !== "string"
) {
    return res.status(400).json({
        success: false,
        message: "Invalid input format."
    });
}

// CHECK REQUIRED FIELDS
    if (!username.trim() || !password) {
    return res.status(400).json({
        success: false,
        message: "Please enter your username and password."
    });
}

// CHECK INPUT LENGTHS
    if (username.trim().length > 50 || password.length > 128) {
    return res.status(400).json({
        success: false,
        message: "Invalid username or password."
    });
}

        // FIND USER IN MYSQL
        const [rows] = await db.execute(
            `SELECT
                user_id,
                full_name,
                username,
                password,
                role
             FROM users
             WHERE username = ?`,
            [username.trim()]
        );

        // CHECK IF USER EXISTS
        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        const user = rows[0];

        // ONLY ADMIN AND STAFF CAN USE USERNAME/PASSWORD LOGIN
        if (!["Admin", "Staff"].includes(user.role)) {
            return res.status(403).json({
             success: false,
             message: "Students must sign in using their official CvSU Google account."
         });
    }

        // VERIFY PASSWORD USING BCRYPT
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }


   // REGENERATE SESSION ID AFTER LOGIN
    req.session.regenerate((error) => {
    if (error) {
        console.error("SESSION REGENERATION ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }

    // CREATE LOGIN SESSION
    req.session.user = {
        userId: user.user_id,
        name: user.full_name,
        username: user.username,
        role: user.role
    };

    // SAVE SESSION BEFORE RESPONDING
    req.session.save((error) => {
        if (error) {
            console.error("SESSION SAVE ERROR:", error);

            return res.status(500).json({
                success: false,
                message: "Login failed. Please try again."
            });
        }

        res.json({
            success: true,
            message: "Login successful!",
            user: req.session.user
        });
    });
});

    } catch (error) {
        console.error("LOGIN ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }
    });

    // STUDENT SUBMIT TICKET API
    app.post("/api/tickets", requireAcceptedTerms, async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Student") {
            return res.status(403).json({
                success: false,
                message: "Only students can submit tickets."
            });
        }

        const { concernType, description } = req.body;

        if (
            typeof concernType !== "string" ||
            typeof description !== "string" ||
            !concernType.trim() ||
            !description.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please complete all ticket fields."
            });
        }

        const ticketNumber = "TKT-" + Date.now();

        const [result] = await db.execute(
            `INSERT INTO tickets
            (ticket_number, user_id, concern_type, description, status)
            VALUES (?, ?, ?, ?, 'Pending')`,
            [
                ticketNumber,
                req.session.user.userId,
                concernType.trim(),
                description.trim()
            ]
        );

        res.status(201).json({
            success: true,
            message: "Ticket submitted successfully!",
            ticketId: result.insertId,
            ticketNumber
        });

    } catch (error) {
        console.error("TICKET SUBMISSION ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to submit ticket."
        });
    }
    });

 // STUDENT VIEW OWN TICKETS API
    app.get("/api/tickets/mine", requireAcceptedTerms, async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Student") {
            return res.status(403).json({
                success: false,
                message: "Only students can access this endpoint."
            });
        }

        const [rows] = await db.execute(
            `SELECT
                ticket_number,
                concern_type,
                description,
                status,
                created_at
             FROM tickets
             WHERE user_id = ?
             ORDER BY created_at DESC`,
            [req.session.user.userId]
        );

        res.json({
            success: true,
            tickets: rows
        });

    } catch (error) {
        console.error("FETCH TICKETS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve tickets."
        });
    }
    });

// STUDENT VIEW TICKET HISTORY API
app.get("/api/tickets/:ticketNumber/history", requireAcceptedTerms, async (req, res) => {
        
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Student") {
    return res.status(403).json({
        success: false,
        message: "Only students can access ticket history."
    });
}

        const { ticketNumber } = req.params;

        // VERIFY TICKET OWNERSHIP
        const [tickets] = await db.execute(
            `SELECT ticket_id
             FROM tickets
             WHERE ticket_number = ?
             AND user_id = ?`,
            [ticketNumber, req.session.user.userId]
        );

        if (tickets.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found."
            });
        }

        // GET TICKET UPDATE HISTORY
        const [history] = await db.execute(
            `SELECT
                old_status,
                new_status,
                remarks,
                updated_at
             FROM ticket_updates
             WHERE ticket_id = ?
             ORDER BY updated_at DESC`,
            [tickets[0].ticket_id]
        );

        res.json({
            success: true,
            history
        });

    } catch (error) {
        console.error("FETCH TICKET HISTORY ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve ticket history."
        });
    }
});


// GET ALL TICKETS - STAFF AND ADMIN
app.get("/api/tickets/all", async (req, res) => {
    try {

        // CHECK LOGIN
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        // CHECK USER ROLE
        if (!["Staff", "Admin"].includes(req.session.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Only Staff and Admin can access all tickets."
            });
        }

 // GET ALL TICKETS FROM MYSQL

const [rows] = await db.execute(`
    SELECT
        tickets.ticket_id,
        tickets.ticket_number,
        tickets.concern_type,
        tickets.description,
        tickets.status,
        tickets.created_at,

        users.full_name,
        users.username,
        users.student_id,

        tickets.assigned_staff,
        staff.full_name AS assigned_staff_name

    FROM tickets

    INNER JOIN users
        ON tickets.user_id = users.user_id

    LEFT JOIN users AS staff
        ON tickets.assigned_staff = staff.user_id

    ORDER BY tickets.created_at DESC
    `);


        res.json({
            success: true,
            tickets: rows
        });

    } catch (error) {

        console.error("FETCH ALL TICKETS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve all tickets."
        });

    }
});


// UPDATE TICKET STATUS - STAFF AND ADMIN
app.patch("/api/tickets/:ticketNumber/status", async (req, res) => {
    let connection;

    try {

        // CHECK LOGIN
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        // CHECK ROLE
        if (!["Staff", "Admin"].includes(req.session.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Only Staff and Admin can update tickets."
            });
        }

        const { status, remarks } = req.body;
        const { ticketNumber } = req.params;

        // VALIDATE REMARKS
    if (remarks !== undefined && typeof remarks !== "string") {
    return res.status(400).json({
        success: false,
        message: "Remarks must be text."
    });
}

    if (remarks && remarks.trim().length > 500) {
    return res.status(400).json({
        success: false,
        message: "Remarks cannot exceed 500 characters."
    });
}

        // VALIDATE STATUS
        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Resolved"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket status."
            });
        }

        connection = await db.getConnection();

        await connection.beginTransaction();

        // FIND TICKET
        const [rows] = await connection.execute(
            `SELECT ticket_id, user_id, status
             FROM tickets
             WHERE ticket_number = ?
             FOR UPDATE`,
            [ticketNumber]
        );

        if (rows.length === 0) {
            await connection.rollback();

            return res.status(404).json({
                success: false,
                message: "Ticket not found."
            });
        }

        const ticket = rows[0];
        const oldStatus = ticket.status;

        // UPDATE STATUS
        await connection.execute(
            `UPDATE tickets
             SET status = ?
             WHERE ticket_id = ?`,
            [status, ticket.ticket_id]
        );

        // SAVE TICKET UPDATE HISTORY
        await connection.execute(
             `INSERT INTO ticket_updates
             (ticket_id, updated_by, old_status, new_status, remarks)
            VALUES (?, ?, ?, ?, ?)`,
    [
        ticket.ticket_id,
        req.session.user.userId,
        oldStatus,
        status,
        remarks ? remarks.trim() : null
    ]
);

        // CREATE STUDENT NOTIFICATION
        await connection.execute(
            `INSERT INTO notifications
             (user_id, message)
             VALUES (?, ?)`,
            [
                ticket.user_id,
                `Your ticket ${ticketNumber} status changed to ${status}.`
            ]
        );

        await connection.commit();

        res.json({
            success: true,
            message: "Ticket status updated successfully.",
            oldStatus: oldStatus,
            newStatus: status
        });

    } catch (error) {

        if (connection) {
            await connection.rollback();
        }

        console.error("UPDATE TICKET ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update ticket status."
        });

    } finally {

        if (connection) {
            connection.release();
        }

    }
});

app.get("/api/notifications", requireAcceptedTerms, async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const [rows] = await db.execute(
            `SELECT notification_id, message, is_read, created_at
             FROM notifications
             WHERE user_id = ?
             ORDER BY created_at DESC`,
            [req.session.user.userId]
        );

        res.json({
            success: true,
            notifications: rows
        });

    } catch (error) {
        console.error("FETCH NOTIFICATIONS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve notifications."
        });
    }
});


// MARK ALL NOTIFICATIONS AS READ
app.patch("/api/notifications/read-all", requireAcceptedTerms, async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        await db.execute(
            `UPDATE notifications
             SET is_read = 1
             WHERE user_id = ?`,
            [req.session.user.userId]
        );

        res.json({
            success: true,
            message: "Notifications marked as read."
        });

    } catch (error) {
        console.error("MARK NOTIFICATIONS READ ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to mark notifications as read."
        });
    }
});


// GET TICKETS ASSIGNED TO LOGGED-IN STAFF
app.get("/api/tickets/assigned", async (req, res) => {
    try {
        // CHECK LOGIN
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in first."
            });
        }

        // CHECK STAFF ROLE
        if (req.session.user.role !== "Staff") {
            return res.status(403).json({
                success: false,
                message: "Staff access only."
            });
        }

        // GET ASSIGNED TICKETS
        const [rows] = await db.execute(`
            SELECT
                tickets.ticket_id,
                tickets.ticket_number,
                tickets.concern_type,
                tickets.description,
                tickets.status,
                tickets.created_at,
                users.full_name,
                users.username,
                users.student_id
            FROM tickets
            INNER JOIN users
                ON tickets.user_id = users.user_id
            WHERE tickets.assigned_staff = ?
            ORDER BY tickets.created_at DESC
        `, [req.session.user.userId]);

        res.json({
            success: true,
            tickets: rows
        });

    } catch (error) {
        console.error("FETCH ASSIGNED TICKETS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve assigned tickets."
        });
    }
});



// GET ALL USERS (ADMIN ONLY)
app.get("/api/users", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        const [users] = await db.execute(
            `SELECT user_id, full_name, username, email,
                    role, student_id, created_at
             FROM users
             ORDER BY user_id DESC`
        );

        res.json({
            success: true,
            users: users
        });

    } catch (error) {
        console.error("FETCH USERS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve users."
        });
    }
});


 // CREATE STAFF ACCOUNT (ADMIN ONLY)
app.post("/api/staff", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        const { fullName, username, password } = req.body;

        if (!fullName || !username || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters."
            });
        }

        const [existing] = await db.execute(
            "SELECT user_id FROM users WHERE username = ?",
            [username]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Username already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await db.execute(
            `INSERT INTO users (full_name, username, password, role)
             VALUES (?, ?, ?, 'Staff')`,
            [fullName, username, hashedPassword]
        );

        res.status(201).json({
            success: true,
            message: "Staff account created successfully."
        });

    } catch (error) {
        console.error("CREATE STAFF ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create staff account."
        });
    }
});

// ADMIN DASHBOARD STATISTICS
app.get("/api/admin/stats", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        const [users] = await db.execute(
            "SELECT COUNT(*) AS totalUsers FROM users"
        );

        const [tickets] = await db.execute(`
            SELECT
                COUNT(*) AS totalTickets,
                SUM(status = 'Pending') AS pendingTickets,
                SUM(status = 'Resolved') AS resolvedTickets
            FROM tickets
        `);

        res.json({
            success: true,
            stats: {
                totalUsers: users[0].totalUsers,
                totalTickets: tickets[0].totalTickets,
                pendingTickets: tickets[0].pendingTickets || 0,
                resolvedTickets: tickets[0].resolvedTickets || 0
            }
        });

    } catch (error) {
        console.error("ADMIN STATS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to load dashboard statistics."
        });
    }
});


// ADMIN CHANGES USER ROLE
app.patch("/api/users/:userId/role", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        const userId = Number(req.params.userId);
        const { role } = req.body;

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        if (!["Student", "Staff", "Admin"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role."
            });
        }

        if (userId === req.session.user.userId) {
            return res.status(400).json({
                success: false,
                message: "You cannot change your own role."
            });
        }

        const [result] = await db.execute(
            "UPDATE users SET role = ? WHERE user_id = ?",
            [role, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        res.json({
            success: true,
            message: "User role updated successfully."
        });

    } catch (error) {
        console.error("UPDATE USER ROLE ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update user role."
        });
    }
});


// ADMIN DELETES USER ACCOUNT
app.delete("/api/users/:userId", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Admin access required."
            });
        }

        const userId = Number(req.params.userId);

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        if (userId === req.session.user.userId) {
            return res.status(400).json({
                success: false,
                message: "You cannot delete your own account."
            });
        }

        const [result] = await db.execute(
            "DELETE FROM users WHERE user_id = ?",
            [userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        res.json({
            success: true,
            message: "User account deleted successfully."
        });

    
     } catch (error) {
     console.error("DELETE USER ERROR:", error);

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({
            success: false,
            message: "Cannot delete this account because it has existing ticket records. Preserve the account to keep its ticket history."
        });
    }

    res.status(500).json({
        success: false,
        message: "Failed to delete user account."
    });
}

});


app.patch("/api/tickets/:ticketNumber/assign", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (req.session.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Only Admin can assign tickets."
            });
        }

        const { staffId } = req.body;
        const { ticketNumber } = req.params;

        if (!Number.isInteger(Number(staffId)) || Number(staffId) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid staff ID."
            });
        }

        const [staff] = await db.execute(
            "SELECT user_id FROM users WHERE user_id = ? AND role = 'Staff'",
            [Number(staffId)]
        );

        if (staff.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Staff account not found."
            });
        }

        const [result] = await db.execute(
            "UPDATE tickets SET assigned_staff = ? WHERE ticket_number = ?",
            [Number(staffId), ticketNumber]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found."
            });
        }

        res.json({
            success: true,
            message: "Ticket assigned successfully."
        });

    } catch (error) {
        console.error("ASSIGN TICKET ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to assign ticket."
        });
    }
});


app.get("/api/staff", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        if (!["Admin", "Staff"].includes(req.session.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access denied."
            });
        }

        const [staff] = await db.execute(
            `SELECT user_id, full_name
             FROM users
             WHERE role = 'Staff'
             ORDER BY full_name ASC`
        );

        res.json({
            success: true,
            staff
        });

    } catch (error) {
        console.error("LOAD STAFF ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to load staff accounts."
        });
    }
});

 // LOGOUT API
app.post("/api/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("LOGOUT ERROR:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to logout."
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            success: true,
            message: "Logged out successfully."
        });
    });
});


// START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});