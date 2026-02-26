import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { RotatingSquare} from "react-loader-spinner";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const checkLogin = async (e) => {
      try {
        const res = await api.checkLogin();
        console.log(res.data);
        setIsAuth(true);
      } catch (error) {
        console.dir(error.response?.data.message);
      } finally{
        setLoading(false);
      }
    };
    checkLogin();
  }, []);
  if(loading) return <RotatingSquare/>
  if(!isAuth) return <Navigate to="/login" />;
  return children;
}
