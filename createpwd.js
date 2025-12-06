const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('jery1234', 10);

console.log(hash);
