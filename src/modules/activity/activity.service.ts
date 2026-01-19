import mongoose from "mongoose"
import ActivityLog from "../../models/ActivityLog.model"

export const logActivity = async (
  workspaceId: string,
  action: string,
  entityType: string,
  entityId: string,
  userId: string,
  session?: mongoose.ClientSession
) => {
  const date = new Date().toISOString().split("T")[0]

  await ActivityLog.updateOne(
    { workspaceId, date },
    {
      $push: {
        logs: {
          action,
          entityType,
          entityId,
          userId,
          timestamp: new Date()
        }
      }
    },
    {
      upsert: true,
      session
    }
  )
}
