import { Navigate } from "react-router-dom";
import { useAuth } from "@context/AuthContext";
import LoadingScreen from "@features/loading/LoadingScreen";
export default function ProtectedRoute({ children }) {

  const { user, meLoading } = useAuth();

  if(meLoading) return <LoadingScreen/>;

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
