const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "library_management_system"
});

conn.connect(err => {
    if (err) console.error("DB Error:", err);
    else console.log("✅ Database Connected");
});

// ====================== REGISTER ======================
app.post('/api/register', async (req, res) => {
    const { firstName, lastName, contact, userName, password, library_id = 1 } = req.body;

    if (!firstName || !lastName || !userName || !password) {
        return res.status(400).json({ message: "Required fields missing" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = `INSERT INTO register (firstName, lastName, contact, userName, password, library_id) 
                     VALUES (?, ?, ?, ?, ?, ?)`;

        conn.query(sql, [firstName, lastName, contact, userName, hashedPassword, library_id], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: "Username already exists" });
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ message: "Admin registered successfully" });
        });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// ====================== LOGIN ======================
app.post('/api/login', (req, res) => {
    const { userName, password } = req.body;

    const sql = `SELECT r.*, l.name as libraryName 
                 FROM register r 
                 LEFT JOIN libraries l ON r.library_id = l.id 
                 WHERE r.userName = ?`;

    conn.query(sql, [userName], async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: "User not found" });

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) return res.status(401).json({ message: "Invalid password" });

        res.json({
            message: "Login successful",
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                userName: user.userName,
                library_id: user.library_id || 1,
                libraryName: user.libraryName || "Main Library"
            }
        });
    });
});

// ====================== LIBRARIES ======================
app.get('/api/libraries', (req, res) => {
    conn.query("SELECT * FROM libraries", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// ====================== BOOKS ======================
app.get('/api/books', (req, res) => {
    const library_id = req.query.library_id;
    const sql = library_id ? 
        "SELECT * FROM booksin WHERE library_id = ? ORDER BY id DESC" : 
        "SELECT * FROM booksin ORDER BY id DESC";

    conn.query(sql, library_id ? [library_id] : [], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.post('/api/books', (req, res) => {
    const { Author, Title, Ammount = 1, trade, Level, library_id } = req.body;
    if (!Author || !Title || !library_id) return res.status(400).json({ message: "Missing fields" });

    const checkSql = "SELECT * FROM booksin WHERE Author = ? AND Title = ? AND library_id = ?";
    conn.query(checkSql, [Author, Title, library_id], (err, results) => {
        if (err) return res.status(500).json(err);

        if (results.length > 0) {
            const newAmount = results[0].Ammount + parseInt(Ammount);
            conn.query("UPDATE booksin SET Ammount = ? WHERE id = ?", [newAmount, results[0].id], (err2) => {
                if (err2) return res.status(500).json(err2);
                res.json({ message: "Quantity updated successfully" });
            });
        } else {
            const insertSql = `INSERT INTO booksin (Author, Title, Ammount, trade, Level, library_id) VALUES (?, ?, ?, ?, ?, ?)`;
            conn.query(insertSql, [Author, Title, Ammount, trade, Level, library_id], (err3, result) => {
                if (err3) return res.status(500).json(err3);
                res.status(201).json({ message: "Book added successfully" });
            });
        }
    });
});

app.delete('/api/books/:id', (req, res) => {
    conn.query("DELETE FROM booksin WHERE id = ?", [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Book deleted" });
    });
});

// ====================== ISSUE & RETURN ======================
app.post('/api/issue', (req, res) => {
    const { studentName, studentClass, Author, Title, booksTaken, returnDate, library_id } = req.body;
    const sql = `INSERT INTO booksout (studentName, studentClass, Author, Title, booksTaken, returnDate, returned, library_id) 
                 VALUES (?, ?, ?, ?, ?, ?, false, ?)`;
    conn.query(sql, [studentName, studentClass, Author, Title, booksTaken, returnDate, library_id], (err) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ message: "Book issued successfully" });
    });
});

app.get('/api/issued', (req, res) => {
    const library_id = req.query.library_id;
    const sql = library_id ? 
        "SELECT * FROM booksout WHERE library_id = ? ORDER BY id DESC" : 
        "SELECT * FROM booksout ORDER BY id DESC";
    conn.query(sql, library_id ? [library_id] : [], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.put('/api/return/:id', (req, res) => {
    conn.query("UPDATE booksout SET returned = true WHERE id = ?", [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Book returned" });
    });
});

app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));