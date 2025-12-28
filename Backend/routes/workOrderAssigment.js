const express = require('express');
const router = express.Router();

const workOrderAssigmentsController = require('../controllers/workOrderAssigmentController');


router.get('/workorders/:workOrderId/assignments', workOrderAssigmentsController.getAssignmentsForWorkOrder);


router.post('/assignments', workOrderAssigmentsController.postAddAssignment);


router.put('/assignments/:id/hours', workOrderAssigmentsController.putUpdateHours);

module.exports = router;
