import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { FiMail, FiCheckCircle, FiArrowLeft } from "react-icons/fi";
import { AuthLayout } from "../../components/layout/AuthLayout/AuthLayout";
import { Input } from "../../components/ui/Input/Input";
import { Button } from "../../components/ui/Button/Button";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../context/ToastContext";
import { emailRule } from "../../utils/validators";
import { ROUTES } from "../../utils/constants";

export function ForgotPassword() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({ mode: "onBlur" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { forgotPassword } = useAuth();
  const { showToast } = useToast();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await forgotPassword(data.email);
      setIsSent(true);
    } catch {
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSent) {
    return (
      <AuthLayout title="Check your inbox" subtitle="">
        <div className="flex flex-col items-center text-center">
          <span className="flex items-center justify-center w-14 h-14 rounded-full bg-success/10 text-success mb-5">
            <FiCheckCircle size={26} />
          </span>
          <p className="text-sm text-text-secondary mb-6">
            If an account exists for <span className="text-text-primary font-medium">{getValues("email")}</span>,
            we&apos;ve sent a link to reset your password. The link expires in 30 minutes.
          </p>
          <Link to={ROUTES.LOGIN}>
            <Button variant="secondary" leftIcon={<FiArrowLeft size={16} />}>
              Back to login
            </Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link."
      footer={
        <Link to={ROUTES.LOGIN} className="text-primary font-medium hover:underline inline-flex items-center gap-1">
          <FiArrowLeft size={14} /> Back to login
        </Link>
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
        <Button type="submit" fullWidth isLoading={isSubmitting} className="mt-2">
          Send reset link
        </Button>
      </form>
    </AuthLayout>
  );
}
