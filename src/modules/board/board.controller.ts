import { Request, Response } from "express"
import { createBoard, getBoardsByWorkspace } from "./board.service"

export const create = async (req: Request, res: Response) => {
  const { workspaceId, name } = req.body
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" })
  }
  const board = await createBoard(workspaceId, name, req.user.userId)
  res.status(201).json(board)
}

export const getBoards= async (req: Request, res: Response) => {
  const { workspaceId } = req.body
  const boards = await getBoardsByWorkspace(
      workspaceId,
      req.user!.userId
    )

    res.json(boards)
}
