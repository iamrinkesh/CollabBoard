import mongoose from "mongoose"

const workspaceMemberSchema = new mongoose.Schema(
  {
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    role: {
      type: String,
      enum: ["admin", "member", "viewer"],
      default: "member"
    }
  },
  { timestamps: true }
)

workspaceMemberSchema.index({ workspaceId: 1, userId: 1 }, { unique: true })

export default mongoose.model("WorkspaceMember", workspaceMemberSchema)
