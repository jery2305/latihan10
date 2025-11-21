// Import express
const express = require('express');
const cors = require('cors');

// Inisialisasi aplikasi
const app = express();

// Port server
const PORT = 8001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route utamanya
app.get("/", (req, res) => {
    res.send("Server berjalan dengan baik!");
});

// Routes User
const userRoutes = require("./routes/user.routes");
app.use("/api/users", userRoutes);

// Routes Product
const productRoutes = require("./routes/products.routes");
app.use("/api/products", productRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
