import { Request, Response } from "express"
import { createWorkspace, getMyWorkspaces } from "./workspace.service"

export const create = async (req: Request, res: Response) => {
  const { name } = req.body
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" })
  }
  const workspace = await createWorkspace(name, req.user.userId)
  res.status(201).json(workspace)
}

export const getAllMyWorkspaces = async (req: Request, res: Response) => {
  try {
    const workspaces = await getMyWorkspaces(
      req.user!.userId
    )

    res.json(workspaces)
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch workspaces" })
  }
}
