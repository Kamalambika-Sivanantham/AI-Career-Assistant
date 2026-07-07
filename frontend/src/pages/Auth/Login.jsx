import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import { AuthLayout } from "../../components/layout/AuthLayout/AuthLayout";
import { Input } from "../../components/ui/Input/Input";
import { Button } from "../../components/ui/Button/Button";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../context/ToastContext";
import { emailRule, loginPasswordRule } from "../../utils/validators";
import { ROUTES } from "../../utils/constants";

export function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onBlur" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || ROUTES.DASHBOARD;

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await login(data);
      showToast("Welcome back!", "success");
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message =
        error?.response?.data?.detail || "Something went wrong. Please try again.";
      showToast(message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue your job search."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link to={ROUTES.SIGNUP} className="text-primary font-medium hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<FiMail size={18} />}
          error={errors.email?.message}
          {...register("email", emailRule)}
        />
        <div>
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            icon={<FiLock size={18} />}
            error={errors.password?.message}
            {...register("password", loginPasswordRule)}
          />
          <div className="flex justify-end mt-1.5">
            <Link
              to={ROUTES.FORGOT_PASSWORD}
              className="text-xs text-primary font-medium hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" fullWidth isLoading={isSubmitting} className="mt-2">
          Log in
        </Button>
      </form>
    </AuthLayout>
  );
}
