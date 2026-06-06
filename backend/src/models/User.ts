import { Schema, model, type Document, type HydratedDocument } from "mongoose";

import { UserRole, type IUser } from "../types/user.types.js";

export interface IUserDocument extends IUser, Document {}

const userSchema = new Schema<IUserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    image: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.TEACHER,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "users",
  },
);

// Supports fast teacher lookups and enforces one account per email.
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ role: 1, createdAt: -1 });

export type UserDocument = HydratedDocument<IUserDocument>;

export const User = model<IUserDocument>("User", userSchema);
