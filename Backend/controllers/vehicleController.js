const Vehicle = require('../models/vehicle');

exports.getVehicles = (req, res) => {
    Vehicle.fetchAll()
        .then(([rows]) => {
            res.json(rows);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.getVehicleDetails = (req, res) => {
    const id = req.params.id;

    Vehicle.findById(id)
        .then(([rows]) => {
            if (rows.length === 0) {
                return res.status(404).json({ message: 'Vehicle not found' });
            }
            res.json(rows[0]);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.getVehiclesByOwner = (req, res) => {
    const ownerUserId = req.params.ownerUserId;

    Vehicle.findByOwner(ownerUserId)
        .then(([rows]) => {
            res.json(rows);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'DB error', error: err.message });
        });
};

exports.postAddVehicle = (req, res) => {
    const { ownerUserId, brand, model, year, mileage, plateNumber, vin } = req.body;

    if (!ownerUserId || !brand || !model || !year || !mileage || !plateNumber || !vin) {
        return res.status(400).json({
            message: 'Missing required fields (ownerUserId, brand, model, year, mileage, plateNumber, vin)'
        });
    }

    const vehicle = new Vehicle(ownerUserId, brand, model, year, mileage, plateNumber, vin);

    vehicle.save()
        .then(([result]) => {
            res.status(201).json({ id: result.insertId });
        })
        .catch(err => {
            console.log(err);


            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: 'PlateNumber or VIN already exists' });
            }

            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.deleteVehicle = (req, res) => {
    const id = req.params.id;

    Vehicle.deleteById(id)
        .then(([result]) => {
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Vehicle not found' });
            }
            res.json({ message: 'Vehicle deleted' });
        })
        .catch(err => {
            console.log(err);

            if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.errno === 1451) {
                return res.status(409).json({
                    message: 'Nie można usunąć pojazdu, bo ma powiązane zlecenia.'
                });
            }

            res.status(500).json({ message: 'DB error', error: err.message });
        });
};
exports.putUpdateMyVehicle = (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Invalid vehicle id' });

    const brand = (req.body.brand || '').trim();
    const model = (req.body.model || '').trim();
    const plateNumber = (req.body.plateNumber || '').trim();
    const vin = (req.body.vin || '').trim();
    const year = parseInt(req.body.year, 10);
    const mileage = parseInt(req.body.mileage, 10);

    Vehicle.findById(id)
        .then(([rows]) => {
            const vehicle = rows[0];
            if (!vehicle) return res.status(404).json({ message: 'Not found' });



            return Vehicle.updateByIdForOwner(id, brand, model, year, mileage, plateNumber, vin)
                .then(() => res.json({ message: 'Updated' }));
        })
        .catch(err => res.status(500).json({ message: 'DB error', error: err.message }));
};


