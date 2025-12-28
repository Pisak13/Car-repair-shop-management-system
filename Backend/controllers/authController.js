const User = require('../models/user');
const bcrypt = require('bcrypt');

exports.postLogin = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'email and password required' });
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
