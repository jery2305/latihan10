const db = require('./db.config');

// Model User (berisi query dasar)
const User = {

    // Get all users
    getAll: callback => {
        db.query('SELECT * FROM users', callback);
    },

    // Get user by ID
    getById: (id, callback) => {
        db.query('SELECT * FROM users WHERE id = ?', [id], callback);
    },

    // Create new user
    create: (data, callback) => {
        db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [data.name, data.email, data.password],
            callback
        );
    },

    // Update existing user
    update: (id, data, callback) => {
        db.query(
            'UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?',
            [data.name, data.email, data.password, id],
            callback
        );
    },

    // Delete user
    delete: (id, callback) => {
        db.query('DELETE FROM users WHERE id = ?', [id], callback);
    },

    // GET user by email (for authentication)
    findByEmail: (email, callback) => {
        db.query('SELECT * FROM users WHERE email = ?', [email], callback);
    },

};

module.exports = User;
