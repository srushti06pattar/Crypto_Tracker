import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(()=>
  JSON.parse(localStorage.getItem("user")));

  // Login function
  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      }, { withCredentials: true });
      const userWithToken={
       ...res.data.user,
       token:res.data.token, // Adjust based on your backend response
    } ;
    localStorage.setItem("user",JSON.stringify(userWithToken));
    setCurrentUser(userWithToken);
  }catch (err) {
      console.error(err);
      throw err;
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      const res = await axios.post("http://localhost:4000/api/auth/register", userData, { withCredentials: true });
      if (!res.data.success) {
      throw new Error(res.data.message);
    }
    return res.data;
    

    }
     catch (err) {
      console.error(err);
      throw err;
    }
  };

  // Logout function
  // Logout function
const logout = async () => {
  try {
    await axios.post("http://localhost:4000/api/auth/logout", {}, { withCredentials: true });
  } catch (err) {
    console.log("logout error", err);
  } finally {
    localStorage.removeItem("user");
    setCurrentUser(null);
  }
};





  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
