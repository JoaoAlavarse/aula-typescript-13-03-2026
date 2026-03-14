export interface User {
  name?: string | undefined | null;
  age: number;
  email: string;
  isAdmin: boolean;
  status: UserStatus;
  role?: UserRole;
}

export type UserList = User[];

export interface Admin extends User {
  role: UserRole.Admin;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

export type UserWithoutEmail = Omit<User, "email">;

export type UserWithOptionalEmail = Partial<User>;

export type UserWithRequiredEmail = Required<User>;

export type UserWithPassword = User & { password: string };

export type UserWithAddress = User & Address;


export type UserStatus = "active" | "inactive" | "pending";

export enum UserRole {
  Admin = "admin",
  User = "user"
}