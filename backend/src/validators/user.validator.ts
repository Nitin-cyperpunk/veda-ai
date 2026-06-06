import { z } from "zod";

import { UserRole } from "../types/user.types.js";

export const createUserSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  image: z.string().url("Image must be a valid URL").optional(),
  role: z.nativeEnum(UserRole).default(UserRole.TEACHER),
});

export const updateUserSchema = z
  .object({
    name: z.string().trim().min(2).optional(),
    image: z.string().url().optional(),
    role: z.nativeEnum(UserRole).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export const userIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user id"),
});

export type CreateUserBody = z.infer<typeof createUserSchema>;
export type UpdateUserBody = z.infer<typeof updateUserSchema>;
