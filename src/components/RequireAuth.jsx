import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@context/AuthContext";

const RequireAuth = ({ children }) => {
  const { isAuthed, isBootstrapped } = useAuth();
  const location = useLocation();

  if (!isBootstrapped) return null; 
  if (!isAuthed)
    return <Navigate to="/auth" replace state={{ from: location.pathname }} />;

  return children;
};

export default RequireAuth;
