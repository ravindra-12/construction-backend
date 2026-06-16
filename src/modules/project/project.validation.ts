import { z } from 'zod';
import { ProjectStatus } from '@prisma/client';

export const createProjectSchema =
  z.object({
    title: z
      .string()
      .min(3),

    description:
      z.string().optional(),

    location: z
      .string()
      .min(2),

    budget: z
      .number()
      .positive()
      .optional(),

    startDate: z
      .string()
      .datetime()
      .optional(),

    endDate: z
      .string()
      .datetime()
      .optional(),

    status: z
      .nativeEnum(
        ProjectStatus
      )
      .optional(),

    clientId:
      z.string().uuid(),

    managerId:
      z
        .string()
        .uuid()
        .optional(),
  });