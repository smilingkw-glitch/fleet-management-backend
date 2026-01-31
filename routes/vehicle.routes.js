const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle.controller');

// GET all vehicles
router.get('/', vehicleController.getAllVehicles);

// GET vehicle by ID
router.get('/:id', vehicleController.getVehicleById);

// CREATE new vehicle
router.post('/', vehicleController.createVehicle);

// UPDATE vehicle
router.put('/:id', vehicleController.updateVehicle);

// DELETE vehicle
router.delete('/:id', vehicleController.deleteVehicle);

module.exports = router;
