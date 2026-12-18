import type { PrismaClient } from "../generated/prisma/client";
import { hashPassword } from "../helpers";
import { AppError } from "../utils";
import { RegisterUserInput } from "../types/users";
import { createUser, existingUser, findAllUsers, findUserById } from "../repositories";

export const getAllUsers = async (prisma: PrismaClient) => {
  const users = await findAllUsers(prisma);
  return users
};

export const registerUser = async (
  prisma: PrismaClient,
  data: RegisterUserInput,
) => {
  const isUserThere = await existingUser(prisma, data.email);

  if (isUserThere) {
    throw new AppError("Email already exists", 409);
  }

  const hashedPassword = await hashPassword(data.password);
  const userData = {
    ...data,
    password: hashedPassword,
  };

  const user = await createUser(prisma, userData);

  return user;
};

export const getUserById = async (prisma: PrismaClient, id: number) => {
  const user = await findUserById(prisma, id);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
};
