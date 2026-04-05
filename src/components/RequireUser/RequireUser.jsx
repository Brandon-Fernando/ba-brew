import { Navigate } from "react-router-dom";

export default function RequireUser({ children }) {
  const userId = localStorage.getItem("userId");

  // if no user → send to name page
  if (!userId) {
    return <Navigate to="/user-info" replace />;
  }

  return children;
}