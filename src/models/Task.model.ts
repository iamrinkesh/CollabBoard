import mongoose from "mongoose"

const taskSchema = new mongoose.Schema(
  {
    boardId: { type: mongoose.Schema.Types.ObjectId, ref: "Board", required: true },
    title: { type: String, required: true },
    description: String,
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo"
    },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
)

taskSchema.index({ boardId: 1 })
taskSchema.set("optimisticConcurrency", true)

export default mongoose.model("Task", taskSchema)
