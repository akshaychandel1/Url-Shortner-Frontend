import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Profile from "../pages/profile/Profile";

import NotFound from "../pages/NotFound";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";

import ProtectedRoute from "./ProtectedRoute";


function AppRoutes() {


return (

<Routes>


{/* Public Routes */}

<Route 
path="/" 
element={<Dashboard />} 
/>


<Route 
path="/login" 
element={<Login />} 
/>



<Route 
path="/register" 
element={<Register />} 
/>





{/* Protected Routes */}


<Route

path="/dashboard"

element={

<ProtectedRoute>

<Dashboard />

</ProtectedRoute>

}

/>



<Route

path="/profile"

element={

<ProtectedRoute>

<Profile />

</ProtectedRoute>

}

/>





{/* Footer Pages */}


<Route

path="/privacy"

element={<Privacy />}

/>



<Route

path="/terms"

element={<Terms />}

/>





{/* 404 */}

<Route

path="*"

element={<NotFound />}

/>



</Routes>

)

}


export default AppRoutes;