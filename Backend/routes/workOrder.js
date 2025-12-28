const express = require('express');
const router = express.Router();
const workOrdersController = require('../controllers/workOrdersController');

router.get('/workorders', workOrdersController.getWorkOrders);
router.get('/workorders/:id', workOrdersController.getWorkOrderDetails);
router.post('/workorders', workOrdersController.postAddWorkOrder);

module.exports = router;