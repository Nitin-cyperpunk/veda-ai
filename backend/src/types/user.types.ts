export enum UserRole {
  TEACHER = "teacher",
}

export interface IUser {
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  name: string;
  email: string;
  image?: string;
  role?: UserRole;
}

export interface UpdateUserInput {
  name?: string;
  image?: string;
  role?: UserRole;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}
