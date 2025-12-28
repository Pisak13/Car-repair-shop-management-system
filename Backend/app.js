
const express=require('express');
const cors=require('cors');

const userRoutes=require('./routes/user');
const authRoutes = require('./routes/auth');
const vehicleRoutes=require('./routes/vehicle');
const workOrderRoutes=require('./routes/workOrder');
const workOrderAssignedRoutes=require('./routes/workOrderAssigment');


const app=express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api', workOrderRoutes);
app.use('/api',vehicleRoutes);
app.use('/api',workOrderAssignedRoutes);
app.use('/api',userRoutes);
app.use('/api',authRoutes);

app.use((req, res) => res.status(404).json({ message: 'Not found' }));
const PORT = Number(3000);
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));