const User = require('../models/user');
const bcrypt = require('bcrypt');

exports.getUsers = (req, res) => {
    User.fetchAll()
        .then(([rows]) => res.json(rows))
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.postAddUser = (req, res) => {
    const { roleId, email, password, firstName, lastName, phone } = req.body;

    if (!roleId || !email || !password || !firstName || !lastName) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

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
exports.getMechanics = (req, res) => {
    User.fetchMechanics()
        .then(([rows]) => res.json(rows))
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.deleteUser = (req, res) => {
    const id = req.params.id;

    User.deleteById(id)
        .then(([result]) => {
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.json({ message: 'User deleted' });
        })
        .catch(err => {
            console.log(err);


            if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.errno === 1451) {
                return res.status(409).json({
                    message: 'Nie można usunąć użytkownika, bo ma powiązane dane (np. pojazdy lub zlecenia).'
                });
            }

            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.putUpdateUser = (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Invalid id' });

    const { roleId, email, firstName, lastName, phone } = req.body;

    const rid = parseInt(roleId, 10);
    const e = (email || '').trim();
    const fn = (firstName || '').trim();
    const ln = (lastName || '').trim();
    const ph = phone == null ? null : String(phone).trim();



    User.updateById(id, rid, e, fn, ln, ph)
        .then(([result]) => {
            if (result.affectedRows === 0) return res.status(404).json({ message: 'User not found' });
            res.json({ message: 'Updated' });
        })
        .catch(err => {
            console.log(err);
            if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Email already exists' });
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};



