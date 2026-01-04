const express = require('express');
const router = express.Router();

const vehiclesController = require('../controllers/vehicleController');

router.get('/vehicles', vehiclesController.getVehicles);
router.get('/vehicles/:id', vehiclesController.getVehicleDetails);
router.get('/owners/:ownerUserId/vehicles', vehiclesController.getVehiclesByOwner);
router.post('/vehicles', vehiclesController.postAddVehicle);
router.delete('/vehicles/:id', vehiclesController.deleteVehicle);
router.put('/my/vehicles/:id', vehiclesController.putUpdateMyVehicle);



module.exports = router;
