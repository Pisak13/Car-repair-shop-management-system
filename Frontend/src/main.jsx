import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Dashboard from './pages/dashboard.jsx';
import Login from './pages/login.jsx';
import Vehicles from './pages/vehicles.jsx';
import WorkOrders from './pages/workOrders.jsx';
import AddWorkOrder from './pages/addWorkOrder.jsx';
import Register from './pages/register.jsx';

import RequireAuth from './components/requireAuth';
import RequireRole from './components/RequireRole';

import MyVehicles from './pages/MyVehicles';
import AddMyVehicle from './pages/AddMyVehicle';
import MyWorkOrders from './pages/MyWorkOrders';
import AddAssignment from './pages/addAssigment.jsx';
import UpdateWorkOrder from './pages/updateWorkOrder.jsx';



ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/vehicles" element={<Vehicles />} />
                <Route path="/workorders" element={<WorkOrders />} />
                <Route path="/workorders/add" element={<AddWorkOrder />} />

                <Route path="/register" element={<Register />} />

                <Route path="/my/vehicles" element={
                    <RequireRole allowed={['Customer']}>
                        <MyVehicles />
                    </RequireRole>
                } />

                <Route path="/my/vehicles/add" element={
                    <RequireRole allowed={['Customer']}>
                        <AddMyVehicle />
                    </RequireRole>
                } />

                <Route path="/my/workorders" element={
                    <RequireRole allowed={['Customer']}>
                        <MyWorkOrders />
                    </RequireRole>
                } />
                <Route path="/assignments/add" element={
                    <RequireRole allowed={['Mechanic', 'Admin']}>
                        <AddAssignment />
                    </RequireRole>
                } />
                <Route path="/workorders/update" element={
                    <RequireRole allowed={['Mechanic', 'Admin']}>
                        <UpdateWorkOrder />
                    </RequireRole>
                } />


            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);
