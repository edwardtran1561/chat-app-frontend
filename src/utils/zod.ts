import { z } from 'zod';

export const passwordValidation =
  z.string({
    message: "Please enter the valid password"
  })
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password is too long")
    // Regex for complexity
    .regex(/[A-Z]/, "Requires at least one uppercase letter")
    .regex(/[a-z]/, "Requires at least one lowercase letter")
    .regex(/[0-9]/, "Requires at least one number")
    .regex(/[^A-Za-z0-9]/, "Requires at least one special character");
