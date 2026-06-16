import { Request, Response } from "express";

import { createProject } from "./project.service";

import { createProjectSchema } from "./project.validation";

export const create = async (req: Request, res: Response) => {
  try {
    const validatedData = createProjectSchema.safeParse(req.body);

    if (!validatedData.success) {
      return res.status(400).json({
        success: false,
        errors: validatedData.error.flatten(),
      });
    }

    const result = await createProject(validatedData.data);

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
