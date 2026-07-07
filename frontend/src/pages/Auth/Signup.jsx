import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { AuthLayout } from "../../components/layout/AuthLayout/AuthLayout";
import { Input } from "../../components/ui/Input/Input";
import { Button } from "../../components/ui/Button/Button";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../context/ToastContext";
import { emailRule, passwordRule, fullNameRule, confirmPasswordRule } from "../../utils/validators";
import { ROUTES } from "../../utils/constants";

export function Signup() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({ mode: "onBlur" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register: registerUser, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await registerUser({
        full_name: data.full_name,
        email: data.email,
        password: data.password,
      });
      await login({ email: data.email, password: data.password });
      showToast("Account created. Welcome to CareerAI!", "success");
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (error) {
      const message =
        error?.response?.data?.detail || "Something went wrong creating your account.";
      showToast(message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start building a job search that works for you."
      footer={
        <>
          Already have an account?{" "}
          <Link to={ROUTES.LOGIN} className="text-primary font-medium hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Full name"
          placeholder="Jordan Lee"
          icon={<FiUser size={18} />}
          error={errors.full_name?.message}
          {...register("full_name", fullNameRule)}
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<FiMail size={18} />}
          error={errors.email?.message}
          {...register("email", emailRule)}
        />
        <Input
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          icon={<FiLock size={18} />}
          error={errors.password?.message}
          {...register("password", passwordRule)}
        />
        <Input
          label="Confirm password"
          type="password"
          placeholder="Re-enter your password"
          icon={<FiLock size={18} />}
          error={errors.confirm_password?.message}
          {...register("confirm_password", confirmPasswordRule(() => getValues("password")))}
        />

        <Button type="submit" fullWidth isLoading={isSubmitting} className="mt-2">
          Create account
        </Button>

        <p className="text-xs text-text-muted text-center pt-1">
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </p>
      </form>
    </AuthLayout>
  );
}
