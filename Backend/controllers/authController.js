const User = require('../models/user');
const bcrypt = require('bcrypt');

exports.postLogin = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'email and password required' });
    }
    const e = String(email).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
        return res.status(400).json({ message: 'Invalid email format' });
    }


    let loadedUser;

    User.findByEmail(email)
        .then(([rows]) => {
            if (rows.length === 0) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            loadedUser = rows[0];
            return bcrypt.compare(password, loadedUser.Password);
        })
        .then(isMatch => {
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }


            res.json({
                id: loadedUser.Id,
                email: loadedUser.Email,
                role: loadedUser.Role,
                firstName: loadedUser.FirstName,
                lastName: loadedUser.LastName
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.postRegisterCustomer = (req, res) => {
    const { email, password, firstName, lastName, phone } = req.body;

    if (!email || !password || !firstName || !lastName) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const roleId = 1;

    bcrypt.hash(password, 10)
        .then(hashedPassword => {
            const user = new User(roleId, email, hashedPassword, firstName, lastName, phone);
            return user.save();
        })
        .then(([result]) => {
            res.status(201).json({ id: result.insertId });
        })
        .catch(err => {
            console.log(err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: 'Email already exists' });
            }
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
