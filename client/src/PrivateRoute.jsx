import React from "react";
import { Navigate } from "react-router-dom";

// if user is not logged in  then send to login page ,  if  user doesn't have correct role  block access.

const PrivateRoute = ({ element, requiredRole = null }) => {

  // check if user logged in , by checking token
  const isAuthenticated = localStorage.getItem("token");
  
  // if not token , not logged in , then redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }


  // role based access .
  if (requiredRole !== null) {
    const userData = JSON.parse(localStorage.getItem("userData") || "{}");
    if (userData.role !== requiredRole) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return element;
};

export default PrivateRoute;