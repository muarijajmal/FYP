import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { backend_Url } from "../../../Config";

const AuthContext = createContext();

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Page refresh par token check karo
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // Token verify karo backend se
      axios
        .get(`${backend_Url}/api/verify`, {
          headers: { "x-auth-token": token },
        })
        .then((res) => {
          setUser(res.data.user);
          setIsAuthenticated(true);
        })
        .catch(() => {
          localStorage.removeItem("token");
          setUser(null);
          setIsAuthenticated(false);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Login function
  const login = async (loginData) => {
    try {
      const res = await axios.post(`${backend_Url}/api/login`, loginData);
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      setUser(user);
      setIsAuthenticated(true);
      return user;
    } catch (error) {
      console.error(
        "Login error:",
        error.response ? error.response.data : error.message,
      );
      throw error;
    }
  };

  // Signup function
  const signup = async (userData) => {
    try {
      const res = await axios.post(`${backend_Url}/api/signup`, userData);
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      setUser(user);
      setIsAuthenticated(true);
      return user;
    } catch (error) {
      console.error(
        "Signup error:",
        error.response ? error.response.data : error.message,
      );
      throw error;
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        signup,
        logout,
      }}      
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, useAuth };
