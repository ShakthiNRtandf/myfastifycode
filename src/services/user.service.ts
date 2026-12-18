import type { PrismaClient } from "../generated/prisma/client";
import { hashPassword } from "../helpers";
import { AppError } from "../utils";
import { RegisterUserInput } from "../types/users";
import {
  createUser,
  existingUser,
  findAllUsers,
  findUserById,
} from "../repositories";

export const getAllUsers = async () => {
  const users = await findAllUsers();
  return users;
};

export const registerUser = async (data: RegisterUserInput) => {
  const isUserThere = await existingUser(data.email);

  if (isUserThere) {
    throw new AppError("Email already exists", 409);
  }

  const hashedPassword = await hashPassword(data.password);
  const userData = {
    ...data,
    password: hashedPassword,
  };

  const user = await createUser(userData);

  return user;
};

export const getUserById = async (id: number) => {
  const user = await findUserById(id);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
};
