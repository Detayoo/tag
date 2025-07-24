import { string, z } from "zod";

export const loginSchema = z.object({
  email: string().nonempty({ message: "Email is required" }),
  password: string()
    .min(6, { message: "Password must be at least 6 characters" })
    .nonempty({ message: "Password is required" }),
});

export const forgotPasswordSchema = z.object({
  email: string().nonempty({ message: "Email is required" }),
});

export const resetPasswordSchema = z
  .object({
    code: string().nonempty({ message: "code is required" }).length(6, {
      message: "Code must be 6 digits",
    }),
    password: string()
      .nonempty({ message: "Password is required" })
      .min(6, "Password must not be less than 6 characters"),
    confirm_password: z
      .string()
      .nonempty({ message: "Confirm password is required" }),
  })
  .refine((data) => data.password === data.confirm_password, {
    path: ["confirm_password"],
    message: "Passwords do not match",
  });

export const inviteSchema = z
  .object({
    email: string().email({ message: "Invalid email address" }).nonempty({
      message: "Email is required",
    }),
    role: string().optional(),
    firstName: string().nonempty({ message: "First name is required" }),
    lastName: string().nonempty({ message: "Last name is required" }),
    sectorId: string().optional(),
  })
  .refine(
    (data) => (data.role?.trim() !== "opra" ? !!data.sectorId?.trim() : true),
    {
      path: ["sectorId"],
      message: "Sector is required when role is provided",
    }
  );

export const searchTag = z.object({
  tagNumber: string().nonempty({ message: "Enter Tag Number" }),
  carRegistrationNumber: string().nonempty({
    message: "Enter Tag Registration Number",
  }),
});

export const createTagSchema = z.object({
  name: string().nonempty({
    message: "Name is required",
  }),
  category: string().nonempty({
    message: "Select Category",
  }),

  address: string().nonempty({
    message: "Enter Address",
  }),
  carMake: string().nonempty({ message: "Enter Car Make" }),
  model: string().nonempty({ message: "Enter Car Model" }),
  registrationNumber: string().nonempty({
    message: "Enter Registration Number",
  }),
  carRegisteredName: string().nonempty({
    message: "Enter Car Registered Name",
  }),
  tagNumber: string().nonempty({
    message: "Enter Tag Number",
  }),
});

export const createFeeSchema = z.object({
  amount: string().nonempty({
    message: "Add Amount",
  }),

  description: string().nonempty({
    message: "Add Description",
  }),
});

export const createBulkTagSchema = z.object({
  sheets: z
    .any()
    .refine((file) => file?.length === 1, "File is required")
    .refine(
      (file) => file?.[0]?.type === "text/csv",
      "Only CSV files are accepted"
    ),
});

export const acceptInviteSchema = z.object({
  email: string().nonempty({ message: "Email is required" }),
  firstName: string().nonempty({ message: "First name is required" }),
  lastName: string().nonempty({ message: "Last name is required" }),
  password: string().min(8).nonempty({ message: "Password is required" }),
  role: string().nonempty({ message: "Role is required" }),
});

export const changePasswordSchema = z
  .object({
    oldPassword: string().nonempty({ message: "Old password is required" }),
    newPassword: string()
      .min(6, { message: "New password must be at least 6 characters" })
      .nonempty({ message: "New password is required" }),
    password: z.string().nonempty({ message: "Confirm password is required" }),
  })
  .refine((data) => data.newPassword === data.password, {
    path: ["password"],
    message: "Passwords do not match",
  });
