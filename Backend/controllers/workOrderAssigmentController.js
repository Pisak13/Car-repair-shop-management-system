const WorkOrderAssigment = require('../models/workOrderAssigment');

exports.getAssignmentsForWorkOrder = (req, res) => {
    const workOrderId = req.params.workOrderId;

    WorkOrderAssigment.fetchByWorkOrderId(workOrderId)
        .then(([rows]) => res.json(rows))
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.postAddAssignment = (req, res) => {
    const { workOrderId, mechanicUserId, plannedHours } = req.body;

    if (!workOrderId || !mechanicUserId) {
        return res.status(400).json({ message: 'workOrderId and mechanicUserId are required' });
    }

    const assignment = new WorkOrderAssigment(workOrderId, mechanicUserId, plannedHours);

    assignment.save()
        .then(([result]) => {
            res.status(201).json({ id: result.insertId });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.putUpdateHours = (req, res) => {
    const id = req.params.id;
    const { plannedHours, actualHours } = req.body;

    WorkOrderAssigment.updateHours(id, plannedHours, actualHours)
        .then(([result]) => {
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Assignment not found' });
            }
            res.json({ message: 'Updated' });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.deleteAssignment = (req, res) => {
    const id = req.params.id;

    WorkOrderAssigment.deleteById(id)
        .then(([result]) => {
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Assignment not found' });
            res.json({ message: 'Assignment deleted' });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.putUpdateAssignmentHours = (req, res) => {
    const id = req.params.id;
    const { plannedHours, actualHours } = req.body;

    // plannedHours i actualHours mogą być null, więc walidujemy tylko typ jeśli podane
    const ph = plannedHours === null || plannedHours === undefined ? null : Number(plannedHours);
    const ah = actualHours === null || actualHours === undefined ? null : Number(actualHours);

    if (ph !== null && Number.isNaN(ph)) return res.status(400).json({ message: 'plannedHours must be a number or null' });
    if (ah !== null && Number.isNaN(ah)) return res.status(400).json({ message: 'actualHours must be a number or null' });

    WorkOrderAssigment.updateHours(id, ph, ah)
        .then(([result]) => {
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Assignment not found' });
            res.json({ message: 'Assignment updated' });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};


