// Import express
const express = require('express');
// Inisialisasi aplikasi
const app = express();
// Port server
const PORT = 8001;

// Middleware untuk parsing JSON
app.use(express.json());

// Route GET utama
app.get('/', (req, res) => {
    res.send('Hello, World');
});

// Routes untuk user
const userRoutes = require('./routes/user.routes');
app.use('/api/users', userRoutes);

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
