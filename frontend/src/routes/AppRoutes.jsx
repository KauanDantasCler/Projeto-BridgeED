import Dashboard from "../pages/Dashboard"
import Login from "../pages/Login"
import NotFound from "../pages/NotFound"
import Painel from "../pages/painel"
import Profile from "../pages/Profile"
import Register from "../pages/Register"
import PrivateRoute from "./PrivateRoute"

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/painel" element={<PrivateRoute />}>
                    <Route index element={<Painel />} />
                </Route>

                <Route path="/dashboard" element={<PrivateRoute />}>
                    <Route index element={<Dashboard />} />
                    <Route path="profile" element={<Profile />} />
                </Route>

                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
