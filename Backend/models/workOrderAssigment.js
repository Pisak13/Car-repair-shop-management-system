const db = require('../config/database');

class WorkOrderAssigment {
    constructor(workOrderId, mechanicUserId, plannedHours) {
        this.workOrderId = workOrderId;
        this.mechanicUserId = mechanicUserId;
        this.plannedHours = plannedHours;
    }

    save() {
        return db.execute(
            `INSERT INTO WorkOrderAssigment
       (WorkOrder_Id, Mechanic_User_Id, PlannedHours, ActualHours)
       VALUES (?, ?, ?, NULL)`,
            [this.workOrderId, this.mechanicUserId, this.plannedHours ?? null]
        );
    }

    static fetchByWorkOrderId(workOrderId) {
        return db.execute(
            `
      SELECT 
        a.Id,
        a.WorkOrder_Id,
        a.Mechanic_User_Id,
        a.PlannedHours,
        a.ActualHours,
        u.FirstName,
        u.LastName,
        u.Email
      FROM WorkOrderAssigment a
      JOIN User u ON u.Id = a.Mechanic_User_Id
      WHERE a.WorkOrder_Id = ?
      ORDER BY a.Id DESC
      `,
            [workOrderId]
        );
    }

    static updateHours(id, plannedHours, actualHours) {
        return db.execute(
            `
      UPDATE WorkOrderAssigment
      SET PlannedHours = ?, ActualHours = ?
      WHERE Id = ?
      `,
            [plannedHours ?? null, actualHours ?? null, id]
        );
    }
    static fetchByWorkOrderId(workOrderId) {
        return db.execute(
            `SELECT 
       a.Id,
       a.WorkOrder_Id,
       a.Mechanic_User_Id,
       a.PlannedHours,
       a.ActualHours,
       u.FirstName,
       u.LastName,
       u.Email
     FROM WorkOrderAssigment a
     JOIN User u ON u.Id = a.Mechanic_User_Id
     WHERE a.WorkOrder_Id = ?
     ORDER BY a.Id DESC`,
            [workOrderId]
        );
    }
    static deleteById(id) {
        return db.execute('DELETE FROM WorkOrderAssigment WHERE Id = ?', [id]);
    }
    static updateHours(id, plannedHours, actualHours) {
        return db.execute(
            `UPDATE WorkOrderAssigment
     SET PlannedHours = ?, ActualHours = ?
     WHERE Id = ?`,
            [
                plannedHours ?? null,
                actualHours ?? null,
                id
            ]
        );
    }


}

module.exports = WorkOrderAssigment;