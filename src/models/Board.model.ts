import mongoose from "mongoose"

const boardSchema = new mongoose.Schema(
  {
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace", required: true },
    name: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
)

boardSchema.index({ workspaceId: 1 })

export default mongoose.model("Board", boardSchema)
