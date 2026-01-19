import { Request, Response } from "express"
import * as service from "./board.member.service"

export const addBoardMember = async (req: Request, res: Response) => {
  try {
    const member = await service.addBoardMember(
      req.params.workspaceId as string,
      req.params.boardId as string,
      req.body.userId,
      req.user!.userId
    )

    res.status(201).json(member)
  } catch (err: any) {
    res.status(403).json({ message: err.message })
  }
}
