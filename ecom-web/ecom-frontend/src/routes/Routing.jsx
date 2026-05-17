import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../components/Dashboard";
import Category from "../components/Category";
import Register from "../auth/Register";
import Login from "../auth/Login";
import AddProduct from "../admin-components/AddProduct"; 
import AddCategory from "../admin-components/AddCategory";
const Routing = () => {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/category/:categoryName" element={<Category />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/add-category" element={<AddCategory/>} />
        </Route>
      </Routes>
    </Router>
  );
};

export default Routing;
