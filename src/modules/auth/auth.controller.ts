import { Request, Response } from 'express';
import {
  loginUser,
  registerUser,
} from './auth.service';
import { loginSchema, registerSchema } from './auth.validation';

export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerSchema.safeParse(req.body);

    if (!validatedData.success) {
      return res.status(400).json({
        success: false,
        errors: validatedData.error.flatten(),
      });
    }

    const result = await registerUser(validatedData.data);
    console.log("Result", result);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (
  req: Request,
  res: Response
) => {
  try {

    const validatedData = loginSchema.safeParse(req.body);

     if (!validatedData.success) {
      return res.status(400).json({
        success: false,
        errors: validatedData.error.flatten(),
      });
    }

    const { email, password } =
        validatedData.data;

    const result =
      await loginUser(
        email,
        password
      );

    res.status(200).json({
      success: true,
      message:
        'Login successful',
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message:
        error.message,
    });
  }
};