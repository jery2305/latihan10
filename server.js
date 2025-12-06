// Import express
const express = require('express');
const cors = require('cors');
require("dotenv").config();

// Inisialisasi aplikasi
const app = express();

// Port server
const PORT = 8001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Accept plain text bodies (useful if a client sends raw strings)
app.use(express.text({ type: ['text/plain', 'text/*'] }));

// Handle JSON parse errors from express.json()
app.use((err, req, res, next) => {
    if (err && err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Invalid JSON payload', error: err.message });
    }
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ message: 'Invalid JSON payload', error: err.message });
    }
    next(err);
});

// Route utamanya
app.get("/", (req, res) => {
    res.send("Server berjalan dengan baik!");
});

// Route Auth
const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);

// Routes User
// const authRoutes = require("./routes/auth.routes");
// app.use('/api/auth', authRoutes);

// Routes Product
const productRoutes = require("./routes/products.routes");
app.use("/api/products", productRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
