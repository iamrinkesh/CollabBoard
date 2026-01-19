import { Request, Response } from "express"
import { createTask } from "./task.service"

export const create = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" })
  }
  const task = await createTask(
      req.params.workspaceId as string,
      req.params.boardId as string,
      req.body.title,
      req.user!.userId
  )
  res.status(201).json(task)
}
