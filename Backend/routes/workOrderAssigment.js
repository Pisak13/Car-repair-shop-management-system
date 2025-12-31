const express = require('express');
const router = express.Router();

const workOrderAssigmentsController = require('../controllers/workOrderAssigmentController');


router.get('/workorders/:workOrderId/assignments', workOrderAssigmentsController.getAssignmentsForWorkOrder);
router.post('/assignments', workOrderAssigmentsController.postAddAssignment);
router.put('/assignments/:id/hours', workOrderAssigmentsController.putUpdateHours);
router.delete('/assignments/:id', workOrderAssigmentsController.deleteAssignment);
router.put('/assignments/:id', workOrderAssigmentsController.putUpdateAssignmentHours);



module.exports = router;
