import { Schema, model, Types } from "mongoose"

const boardMemberSchema = new Schema(
  {
    boardId: {
      type: Types.ObjectId,
      ref: "Board",
      required: true
    },
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: true
    },
    role: {
      type: String,
      enum: ["admin", "member"],
      default: "member"
    }
  },
  { timestamps: true }
)

boardMemberSchema.index({ boardId: 1, userId: 1 }, { unique: true })

export default model("BoardMember", boardMemberSchema)