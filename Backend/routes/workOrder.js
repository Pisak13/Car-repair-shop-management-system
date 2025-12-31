const express = require('express');
const router = express.Router();
const workOrdersController = require('../controllers/workOrdersController');

router.get('/workorders', workOrdersController.getWorkOrders);
router.get('/workorders/:id', workOrdersController.getWorkOrderDetails);
router.post('/workorders', workOrdersController.postAddWorkOrder);
router.get('/customers/:customerUserId/workorders', workOrdersController.getWorkOrdersByCustomer);
router.put('/workorders/:id', workOrdersController.putUpdateWorkOrder);
router.delete('/workorders/:id', workOrdersController.deleteWorkOrder);
router.get('/workorders/:id/assignments', workOrdersController.getWorkOrderAssignments);



module.exports = router;