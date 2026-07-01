import { z } from "zod";


// Constants
const ADMIN_ACCESS_CODE = "GOHAUL2024"; // Your hardcoded admin code

// Login schema (unchanged)
export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Shared fields for both User and Admin
const sharedFields = {
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(15, "First name must be less than 15 characters"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(15, "Last name must be less than 15 characters"),
  email: z.string().email("Please enter a valid email address"),
  username: z.string().min(1, "Username is required"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(15, "Password must be less than 15 characters"),

  confirmPassword: z.string().min(6, "Confirm Password is required"),
};

// User-specific fields
const userFields = {
  phone: z.string().optional(),
  address: z.string().optional(),
  age: z.preprocess((val) => parseInt(val as string, 10), z.number().min(18, "You must be at least 18 years old")),
  drivingLicenseId: z.string().optional(),
};

// Admin-specific fields
const adminFields = {
  adminCode: z
    .string()
    .optional()
    .refine((val) => {
      if (val === undefined) return true;
      return val === "UHAUL2024"; // Admin registration code
    }, "Invalid admin code"),
};

// Full schema with role-specific validations
export const signupSchema = z
  .object({
    role: z.enum(["user", "admin"], {
      required_error: "Please select a role",
    }),
    ...sharedFields,
    ...userFields,
    ...adminFields,
  })
  .refine(
    (data) => {
      // Validate confirmPassword matches password
      if (data.password !== data.confirmPassword) {
        return false;
      }
      return true;
    },
    {
      message: "Passwords must match",
      path: ["confirmPassword"],
    }
  )
  .refine(
    (data) => {
      // If role is admin, adminCode is required
      if (data.role === "admin" && !data.adminCode) {
        return false;
      }
      return true;
    },
    {
      message: "Admin code is required for admin signup",
      path: ["adminCode"],
    }
  );

export type SignupFormData = z.infer<typeof signupSchema>;
