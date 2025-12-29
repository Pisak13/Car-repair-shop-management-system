const WorkOrder = require('../models/workOrder');

exports.getWorkOrders = (req, res) => {
    WorkOrder.fetchAll()
        .then(([rows, meta]) => {
            res.json(rows);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.getWorkOrderDetails = (req, res) => {
    const id = req.params.id;

    WorkOrder.findById(id)
        .then(([rows]) => {
            if (rows.length === 0) {
                return res.status(404).json({ message: 'WorkOrder not found' });
            }
            res.json(rows[0]);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.postAddWorkOrder = (req, res) => {
    const { customerUserId, vehicleId, statusId, description, estimatedCost } = req.body;

    const wo = new WorkOrder(customerUserId, vehicleId, statusId, description, estimatedCost);

    wo.save()
        .then(([result]) => {
            res.status(201).json({ id: result.insertId });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.getWorkOrdersByCustomer = (req, res) => {
    const customerUserId = req.params.customerUserId;

    WorkOrder.fetchByCustomerId(customerUserId)
        .then(([rows]) => res.json(rows))
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.putUpdateWorkOrder = (req, res) => {
    const id = req.params.id;
    const { statusId, description, estimatedCost, finalCost } = req.body;

    if (!statusId) {
        return res.status(400).json({ message: 'statusId is required' });
    }

    WorkOrder.update(id, statusId, description, estimatedCost, finalCost)
        .then(([result]) => {
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'WorkOrder not found' });
            }
            res.json({ message: 'Updated' });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

