import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import db from "../../db";

export const checkHealth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await db.raw("SELECT 1");
    res.status(StatusCodes.OK).json({
      status: "success",
      message: "Server is healthy",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};