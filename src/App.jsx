import { Routes, Route, Navigate } from "react-router-dom"

import Login from "./pages/Login"
import LoginSuccess from "./pages/LoginSuccess"
import Dashboard from "./pages/Dashboard"
import Users from "./pages/Users"

import { getToken } from "./utils/auth"

function App(){

const token = getToken()

return(

<Routes>

<Route
path="/"
element={ token ? <Navigate to="/dashboard"/> : <Login/> }
/>

<Route path="/login-success" element={<LoginSuccess/>} />

<Route
path="/dashboard"
element={ token ? <Dashboard/> : <Navigate to="/"/> }
/>

<Route
path="/users"
element={ token ? <Users/> : <Navigate to="/"/> }
/>

</Routes>

)

}

export default App