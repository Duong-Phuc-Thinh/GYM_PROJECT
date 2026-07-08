import { Navigate, useLocation } from "react-router";
import { getHomePathByRole, getSession } from "../lib/auth";

export default function RequireAuth({ children, roles }) {
  const location = useLocation();
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles?.length && !roles.includes(session.role)) {
    return <Navigate to={getHomePathByRole(session.role)} replace />;
  }

  return children;
}
