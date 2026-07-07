import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FiLock, FiAlertTriangle } from "react-icons/fi";
import { AuthLayout } from "../../components/layout/AuthLayout/AuthLayout";
import { Input } from "../../components/ui/Input/Input";
import { Button } from "../../components/ui/Button/Button";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../context/ToastContext";
import { passwordRule, confirmPasswordRule } from "../../utils/validators";
import { ROUTES } from "../../utils/constants";

export function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({ mode: "onBlur" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { resetPassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await resetPassword(token, data.password);
      showToast("Password reset successfully. Please log in.", "success");
      navigate(ROUTES.LOGIN, { replace: true });
    } catch (error) {
      const message =
        error?.response?.data?.detail || "This reset link is invalid or has expired.";
      showToast(message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!token) {
    return (
      <AuthLayout title="Invalid reset link" subtitle="">
        <div className="flex flex-col items-center text-center">
          <span className="flex items-center justify-center w-14 h-14 rounded-full bg-danger/10 text-danger mb-5">
            <FiAlertTriangle size={26} />
          </span>
          <p className="text-sm text-text-secondary mb-6">
            This password reset link is missing its token. Please request a new one.
          </p>
          <Link to={ROUTES.FORGOT_PASSWORD}>
            <Button variant="secondary">Request new link</Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Set a new password" subtitle="Choose a strong password you haven't used before.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="New password"
          type="password"
          placeholder="At least 8 characters"
          icon={<FiLock size={18} />}
          error={errors.password?.message}
          {...register("password", passwordRule)}
        />
        <Input
          label="Confirm new password"
          type="password"
          placeholder="Re-enter your new password"
          icon={<FiLock size={18} />}
          error={errors.confirm_password?.message}
          {...register("confirm_password", confirmPasswordRule(() => getValues("password")))}
        />
        <Button type="submit" fullWidth isLoading={isSubmitting} className="mt-2">
          Reset password
        </Button>
      </form>
    </AuthLayout>
  );
}
