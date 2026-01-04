const db=require('../config/database');

class Vehicle {
    constructor(ownerUserId, brand, model, year, mileage, plateNumber, vin) {
        this.ownerUserId = ownerUserId;
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
        this.plateNumber = plateNumber;
        this.vin = vin;

    }

    save() {
        return db.execute(
            `INSERT INTO Vehicle
                 (OwnerUserId, Brand, Model, Year, Mileage, PlateNumber, VIN)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                this.ownerUserId,
                this.brand,
                this.model,
                this.year,
                this.mileage,
                this.plateNumber,
                this.vin
            ]
        );
    }
    static fetchAll() {
        return db.execute(`
      SELECT
        v.Id, v.OwnerUserId,
        v.Brand, v.Model, v.Year, v.Mileage,
        v.PlateNumber, v.VIN,
        u.FirstName, u.LastName, u.Email
      FROM Vehicle v
      JOIN User u ON u.Id = v.OwnerUserId
      ORDER BY v.Id DESC
    `);
    }

    static findById(id) {
        return db.execute(
            `
      SELECT
        v.*,
        u.FirstName, u.LastName, u.Email, u.Phone
      FROM Vehicle v
      JOIN User u ON u.Id = v.OwnerUserId
      WHERE v.Id = ?
      `,
            [id]
        );
    }

    static findByOwner(ownerUserId) {
        return db.execute(
            `SELECT * FROM Vehicle WHERE OwnerUserId = ? ORDER BY Id DESC`,
            [ownerUserId]
        );
    }
    static deleteById(id) {
        return db.execute('DELETE FROM Vehicle WHERE Id = ?', [id]);
    }
    static updateByIdForOwner(id, brand, model, year, mileage, plateNumber, vin) {
        return db.execute(
            `UPDATE Vehicle
     SET Brand=?, Model=?, Year=?, Mileage=?, PlateNumber=?, VIN=?
     WHERE Id=?`,
            [brand, model, year, mileage, plateNumber, vin, id]
        );
    }



}

module.exports = Vehicle;

