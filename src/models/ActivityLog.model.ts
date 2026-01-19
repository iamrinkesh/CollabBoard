import mongoose from "mongoose"

const activityLogSchema = new mongoose.Schema({
  workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace" },
  date: { type: String }, // YYYY-MM-DD
  logs: [
    {
      action: String,
      entityType: String,
      entityId: mongoose.Schema.Types.ObjectId,
      userId: mongoose.Schema.Types.ObjectId,
      timestamp: Date
    }
  ]
})

activityLogSchema.index({ workspaceId: 1, date: 1 })

export default mongoose.model("ActivityLog", activityLogSchema)
