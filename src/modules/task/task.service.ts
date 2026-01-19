import Task from "../../models/Task.model"
import Board from "../../models/Board.model"
import { io } from "../../config/socket"
import { logActivity } from "../activity/activity.service"
import mongoose from "mongoose"
import { canManageTasks } from "./task.permission"

export const createTask = async (
  workspaceId: string,
  boardId: string,
  title: string,
  userId: string
) => {
  const allowed = await canManageTasks(workspaceId, boardId, userId)
  if (!allowed) throw new Error("Not authorized to create task")
  const session = await mongoose.startSession()

  try {
    session.startTransaction()

    const board = await Board.findById(boardId).session(session)
    if (!board) throw new Error("Board not found")

    const [task] = await Task.create(
      [{ boardId, title }],
      { session }
    )

    await logActivity(
      board.workspaceId.toString(),
      "TASK_CREATED",
      "Task",
      task._id.toString(),
      userId
    )

    await session.commitTransaction()

    io.to(board.workspaceId.toString()).emit("TASK_CREATED", {
      task,
      boardId
    })

    return task
  } catch (err) {
    await session.abortTransaction()
    throw err
  } finally {
    session.endSession()
  }
}

export const updateTask = async (
  workspaceId: string,
  boardId: string,
  taskId: string,
  updates: any,
  userId: string
) => {
  const allowed = await canManageTasks(workspaceId, boardId, userId)
  if (!allowed) throw new Error("Not authorized")

  return Task.findByIdAndUpdate(taskId, updates, { new: true })
}

