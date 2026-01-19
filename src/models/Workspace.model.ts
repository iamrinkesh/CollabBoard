import mongoose from "mongoose"

const workspaceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: {
      type: String
    },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
)

export default mongoose.model("Workspace", workspaceSchema)
