import type { PrismaClient } from "../generated/prisma/client";
import bcrypt from "bcrypt";
import { hashPassword } from "../helpers";

interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

export const getAllUsers = async () => {
  return [];
};

export const registerUser = async (
  prisma: PrismaClient,
  data: RegisterUserInput,
) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    throw new Error("Email Already Exists");
  }

  const hashedPassword = await hashPassword(data.password)

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      email: true,
      created_at: true,
      updated_at: true,
    },
  });

  return user;
};
