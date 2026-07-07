export const emailRule = {
  required: "Email is required",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Enter a valid email address",
  },
};

export const passwordRule = {
  required: "Password is required",
  minLength: {
    value: 8,
    message: "Password must be at least 8 characters",
  },
  pattern: {
    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
    message: "Password needs an uppercase letter, a lowercase letter, and a number",
  },
};

export const loginPasswordRule = {
  required: "Password is required",
};

export const fullNameRule = {
  required: "Full name is required",
  minLength: {
    value: 2,
    message: "Full name must be at least 2 characters",
  },
};

export function confirmPasswordRule(getPasswordValue) {
  return {
    required: "Please confirm your password",
    validate: (value) => value === getPasswordValue() || "Passwords do not match",
  };
}
