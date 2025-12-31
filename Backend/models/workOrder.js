const db = require('../config/database');

class WorkOrder {
    constructor(customerUserId, vehicleId, statusId, description, estimatedCost) {
        this.customerUserId = customerUserId;
        this.vehicleId = vehicleId;
        this.statusId = statusId;
        this.description = description;
        this.estimatedCost = estimatedCost;
    }

    save() {
        return db.execute(
            `INSERT INTO WorkOrder
       (CustomerUser_Id, Vehicle_Id, Status_Id, CreatedAt, Description, EstimatedCost, FinalCost)
       VALUES (?, ?, ?, NOW(), ?, ?, NULL)`,
            [this.customerUserId, this.vehicleId, this.statusId, this.description, this.estimatedCost]
        );
    }

    static fetchAll() {
        return db.execute(`
      SELECT 
        wo.Id, wo.CreatedAt, wo.Description, wo.EstimatedCost, wo.FinalCost,
        s.Status,
        v.Brand, v.Model, v.PlateNumber
      FROM WorkOrder wo
      JOIN Status s ON s.Id = wo.Status_Id
      JOIN Vehicle v ON v.Id = wo.Vehicle_Id
      ORDER BY wo.CreatedAt DESC
    `);
    }

    static findById(id) {
        return db.execute(
            `
      SELECT 
        wo.*,
        s.Status,
        v.Brand, v.Model, v.Year, v.Mileage, v.PlateNumber, v.VIN
      FROM WorkOrder wo
      JOIN Status s ON s.Id = wo.Status_Id
      JOIN Vehicle v ON v.Id = wo.Vehicle_Id
      WHERE wo.Id = ?
      `,
            [id]
        );
    }
    static fetchByCustomerId(customerUserId) {
        return db.execute(
            `
    SELECT 
      wo.Id, wo.CreatedAt, wo.Description, wo.EstimatedCost, wo.FinalCost,
      s.Status,
      v.Brand, v.Model, v.PlateNumber
    FROM WorkOrder wo
    JOIN Status s ON s.Id = wo.Status_Id
    JOIN Vehicle v ON v.Id = wo.Vehicle_Id
    WHERE wo.CustomerUser_Id = ?
    ORDER BY wo.CreatedAt DESC
    `,
            [customerUserId]
        );
    }
    static update(id, statusId, description, estimatedCost, finalCost) {
        return db.execute(
            `UPDATE WorkOrder
     SET Status_Id = ?,
         Description = ?,
         EstimatedCost = ?,
         FinalCost = ?
     WHERE Id = ?`,
            [
                statusId,
                description ?? null,
                estimatedCost ?? null,
                finalCost ?? null,
                id
            ]
        );
    }
    static deleteById(id) {
        return db.execute('DELETE FROM WorkOrder WHERE Id = ?', [id]);
    }

}


module.exports = WorkOrder;
