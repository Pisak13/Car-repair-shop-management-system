import React from 'react';
import './i18n';
import ReactDOM from 'react-dom/client';
import './styles.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import AppLayout from "./layouts/appLayout.jsx";
import Dashboard from './pages/dashboard.jsx';
import Login from './pages/login.jsx';
import Vehicles from './pages/vehicles.jsx';
import WorkOrders from './pages/workOrders.jsx';
import AddWorkOrder from './pages/addWorkOrder.jsx';
import Register from './pages/register.jsx';
import AddVehicle from './pages/addVehicle.jsx';
import UsersList from './pages/UsersList.jsx';
import AddUserAdmin from './pages/AddUserAdmin.jsx';
import RequireAuth from './components/requireAuth';
import RequireRole from './components/RequireRole';
import MyVehicles from './pages/MyVehicles';
import AddMyVehicle from './pages/AddMyVehicle';
import MyWorkOrders from './pages/MyWorkOrders';
import AddAssignment from './pages/addAssigment.jsx';
import UpdateWorkOrder from './pages/updateWorkOrder.jsx';
import WorkOrderDetails from './pages/WorkOrderDetails.jsx';
import EditUserAdmin from './pages/editUserAdmin.jsx';
import EditMyVehicle from './pages/editMyVehicle.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>

                <Route element={<RequireAuth><AppLayout/></RequireAuth>}>
                    <Route path="/dashboard" element={<Dashboard/>}/>

                    <Route path="/my/vehicles" element={
                        <RequireRole allowed={['Customer']}><MyVehicles/></RequireRole>
                    }/>
                    <Route path="/my/vehicles/add" element={
                        <RequireRole allowed={['Customer']}><AddMyVehicle/></RequireRole>
                    }/>
                    <Route path="/my/workorders" element={
                        <RequireRole allowed={['Customer']}><MyWorkOrders/></RequireRole>
                    }/>

                    <Route path="/vehicles" element={
                        <RequireRole allowed={['Mechanic', 'Admin']}><Vehicles/></RequireRole>
                    }/>
                    <Route path="/vehicles/add" element={
                        <RequireRole allowed={['Mechanic', 'Admin']}><AddVehicle/></RequireRole>
                    }/>

                    <Route path="/workorders" element={
                        <RequireRole allowed={['Mechanic', 'Admin']}><WorkOrders/></RequireRole>
                    }/>
                    <Route path="/workorders/add" element={
                        <RequireRole allowed={['Mechanic', 'Admin']}><AddWorkOrder/></RequireRole>
                    }/>
                    <Route path="/workorders/:id" element={
                        <RequireRole allowed={['Mechanic', 'Admin']}><WorkOrderDetails/></RequireRole>
                    }
                    /> <Route path="/workorders/update" element={
                    <RequireRole allowed={['Mechanic', 'Admin']}><UpdateWorkOrder/></RequireRole>
                }/>
                    <Route path="/assignments/add" element={
                        <RequireRole allowed={['Mechanic', 'Admin']}><AddAssignment/></RequireRole>
                    }/>

                    <Route path="/admin/users" element={
                        <RequireRole allowed={['Admin']}><UsersList/></RequireRole>
                    }/>
                    <Route path="/admin/users/add" element={
                        <RequireRole allowed={['Admin']}><AddUserAdmin/></RequireRole>
                    }/>
                    <Route path="/admin/users/edit/:id" element={
                        <RequireRole allowed={['Admin']}><EditUserAdmin /></RequireRole>
                    } />
                    <Route path="/my/vehicles/edit/:id" element={
                        <RequireRole allowed={['Customer']}><EditMyVehicle /></RequireRole>
                    } />
                </Route>



            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);
