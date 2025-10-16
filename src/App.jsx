import React from "react"
import { Button } from "./components/ui/button"
import { Route, Routes } from "react-router-dom"
import Home from "./views/home"
import Login from "./views/login"
import DashboardLayout from "./layout/dashboardLayout"


function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/*" element={<DashboardLayout />} />
      </Routes>
  
    </>
  )
}

export default App
