import Workspace from "../../models/Workspace.model"
import WorkspaceMember from "../../models/WorkspaceMember.model"
import mongoose from "mongoose"

export const createWorkspace = async (name: string, userId: string) => {
  const session = await mongoose.startSession()
  session.startTransaction()

  try {
    const workspace = await Workspace.create(
      [{ name, ownerId: userId }],
      { session }
    )

    await WorkspaceMember.create(
      [
        {
          workspaceId: workspace[0]._id,
          userId,
          role: "admin"
        }
      ],
      { session }
    )

    await session.commitTransaction()
    session.endSession()

    return workspace[0]
  } catch (err) {
    await session.abortTransaction()
    session.endSession()
    throw err
  }
}

export const getMyWorkspaces = async (userId: string) => {
  return Workspace.find({ ownerId: userId }).sort({ createdAt: -1 })
}
