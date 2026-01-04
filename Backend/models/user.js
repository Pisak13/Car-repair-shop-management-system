const db = require('../config/database');

class User {
    constructor(roleId, email, password, firstName, lastName, phone) {
        this.roleId = roleId;
        this.email = email;
        this.password = password;
        this.firstName = firstName;
        this.lastName = lastName;
        this.phone = phone;
    }

    save() {
        return db.execute(
            `INSERT INTO User (Role_id, Email, Password, FirstName, LastName, Phone)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [this.roleId, this.email, this.password, this.firstName, this.lastName, this.phone ?? null]
        );
    }

    static findByEmail(email) {
        return db.execute(
            `SELECT u.*, r.Role
       FROM User u
       JOIN Role r ON r.id = u.Role_id
       WHERE u.Email = ?`,
            [email]
        );
    }

    static findById(id) {
        return db.execute(
            `SELECT u.*, r.Role
       FROM User u
       JOIN Role r ON r.id = u.Role_id
       WHERE u.Id = ?`,
            [id]
        );
    }

    static fetchAll() {
        return db.execute(
            `SELECT u.Id, u.Email, u.FirstName, u.LastName, u.Phone, r.Role
       FROM User u
       JOIN Role r ON r.id = u.Role_id
       ORDER BY u.Id DESC`
        );
    }
    static fetchMechanics() {
        return db.execute(
            `SELECT u.Id, u.FirstName, u.LastName, u.Email
     FROM User u
     JOIN Role r ON r.id = u.Role_id
     WHERE r.Role = 'Mechanic'
     ORDER BY u.LastName, u.FirstName`
        );
    }
    static deleteById(id) {
        return db.execute('DELETE FROM User WHERE Id = ?', [id]);
    }
    static updateById(id, roleId, email, firstName, lastName, phone) {
        return db.execute(
            `UPDATE User
     SET Role_id=?, Email=?, FirstName=?, LastName=?, Phone=?
     WHERE Id=?`,
            [roleId, email, firstName, lastName, phone ?? null, id]
        );
    }



}

module.exports = User;
