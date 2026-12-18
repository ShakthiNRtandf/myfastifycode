import type { PrismaClient } from "../generated/prisma/client";
import { RegisterUserInput } from "../types/users";

export const findUserById = (prisma: PrismaClient, id: number) => {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      created_at: true,
      updated_at: true,
    },
  });
};

export const existingUser = async (prisma: PrismaClient, email: string) => {
  return await prisma.user.findUnique({
    where: {
      email: email,
    },
  });
};

export const createUser = async (
  prisma: PrismaClient,
  data: RegisterUserInput,
) => {
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: data.password,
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

export const findAllUsers = async (prisma: PrismaClient) => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      created_at: true,
      updated_at: true,
    },
    orderBy: {
      created_at: "desc",
    },
  });
};
