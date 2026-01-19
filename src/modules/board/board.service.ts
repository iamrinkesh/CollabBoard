import Board from "../../models/Board.model"
import WorkspaceMember from "../../models/WorkspaceMember.model"
import { Types } from "mongoose"
import { canAccessBoard } from "./board.permission"

export const createBoard = async (
  name: string,
  workspaceId: string,
  userId: string
) => {
  const member = await WorkspaceMember.findOne({
    workspaceId: new Types.ObjectId(workspaceId),
    userId: new Types.ObjectId(userId)
  })

  if (!member) {
    throw new Error("Not a workspace member")
  }
  if (member.role !== "admin") {
    throw new Error("Only admins can create boards")
  }
  const board = await Board.create({
    name,
    workspaceId,
    createdBy: userId
  })

  return board
}

export const getBoardsByWorkspace = async (
  workspaceId: string,
  userId: string
) => {
  const member = await WorkspaceMember.findOne({
    workspaceId,
    userId
  })

  if (!member) {
    throw new Error("Not authorized")
  }
  return Board.find({ workspaceId }).sort({ createdAt: -1 })
}

export const getBoardById = async (
  boardId: string,
  workspaceId: string,
  userId: string
) => {
  const allowed = await canAccessBoard(workspaceId, boardId, userId)
  if (!allowed) throw new Error("Access denied")

  return Board.findById(boardId)
}
