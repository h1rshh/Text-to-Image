import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios';
// ✅ 1. IMPORT 'useNavigate'
import { useNavigate } from 'react-router-dom';

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [credit, setCredit] = useState(0);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  // This hook is now correctly imported and can be used
  const navigate = useNavigate();

  const loadCreditsData = async () => {
    const currentToken = localStorage.getItem('token');
    if (!currentToken) return;

    try {
      const { data } = await axios.get(`${backendUrl}/api/user/credits`, {
        headers: {
          Authorization: `Bearer ${currentToken}`
        },
      });

      if (data.success) {
        setCredit(data.credits);
        setUser(data.user);
      }
    } catch (error) {
      console.error("Failed to load user data:", error);
      if (error.response && error.response.status === 401) {
        logout();
      }
    }
  };

  // ✅ 2. REVISED 'generateImage' FUNCTION
  const generateImage = async (prompt) => {
    // First, check if the user has credits on the frontend
    if (credit <= 0) {
        toast.error("You have no credits left. Please buy more.");
        navigate('/buy-credit');
        return; // Stop the function
    }

    const currentToken = localStorage.getItem('token');
    if (!currentToken) {
        toast.error("Please log in to generate images.");
        setShowLogin(true);
        return;
    }

    try {
        // Use the CORRECT Authorization header for this request
        const { data } = await axios.post(`${backendUrl}/api/image/generate-image`, { prompt }, {
            headers: { Authorization: `Bearer ${currentToken}` }
        });

        if (data.success) {
            // Update credit state immediately on the frontend for a faster UI response
            setCredit(prevCredit => prevCredit - 1);
            return data.resultImage;
        } else {
            // This 'else' block might be for non-credit related errors
            toast.error(data.message);
        }

    } catch (error) {
        console.log(error);
        // Display specific error messages from the backend (e.g., 'Insufficient credits')
        toast.error(error.response?.data?.message || "Image generation failed.");
        // If the error specifically indicates insufficient credits, redirect
        if (error.response?.data?.message === 'Insufficient credits') {
            navigate('/buy-credit');
        }
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    toast.info("You have been logged out.");
    navigate('/'); // Redirect to home on logout
  };

  // The 'deductUserCredit' function is still here and can be used for other features if needed.
  const deductUserCredit = async () => {
    const currentToken = localStorage.getItem('token');
    if (!currentToken) {
        toast.error("You must be logged in to perform this action.");
        return false;
    }
    try {
        const { data } = await axios.post(`${backendUrl}/api/user/deduct-credit`, {}, {
            headers: {
                Authorization: `Bearer ${currentToken}`
            }
        });
        if (data.success) {
            setCredit(data.credits);
            return true;
        } else {
            toast.error(data.message);
            return false;
        }
    } catch (error) {
        toast.error(error.response?.data?.message || "Failed to deduct credit.");
        return false;
    }
  };


  useEffect(() => {
    if (localStorage.getItem('token')) {
      loadCreditsData();
    }
  }, []);

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    backendUrl,
    token,
    setToken,
    credit,
    setCredit,
    loadCreditsData,
    logout,
    deductUserCredit,
    generateImage // The 'generateImage' function is now fixed
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;