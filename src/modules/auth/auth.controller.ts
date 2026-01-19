import { Request, Response } from "express"
import { registerUser, loginUser } from "./auth.service"

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body
  const result = await registerUser(name, email, password)
  res.status(201).json(result)
}

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body
  const result = await loginUser(email, password)
  res.status(200).json(result)
}

export const deleteUser = async (req: Request, res: Response) => {
  const userId = req.params.id
  // Logic to delete user by userId
  res.status(200).json({ message: `User with ID ${userId} deleted.` })
}
