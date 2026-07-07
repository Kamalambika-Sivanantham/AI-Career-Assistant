import { Routes, Route, Navigate } from "react-router-dom";
import { LandingPage } from "../pages/Landing/LandingPage";
import { Login } from "../pages/Auth/Login";
import { Signup } from "../pages/Auth/Signup";
import { ForgotPassword } from "../pages/Auth/ForgotPassword";
import { ResetPassword } from "../pages/Auth/ResetPassword";
import { ROUTES } from "../utils/constants";

export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.LANDING} element={<LandingPage />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.SIGNUP} element={<Signup />} />
      <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
      <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />

      {/* Dashboard and other authenticated pages arrive in a later module. */}
      <Route path="*" element={<Navigate to={ROUTES.LANDING} replace />} />
    </Routes>
  );
}
