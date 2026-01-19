import BoardMember from "../../models/BoardMember.model"
import WorkspaceMember from "../../models/WorkspaceMember.model"

export const addBoardMember = async (
  workspaceId: string,
  boardId: string,
  targetUserId: string,
  actorUserId: string
) => {
  // Only workspace admin can add members
  const admin = await WorkspaceMember.findOne({
    workspaceId,
    userId: actorUserId,
    role: "admin"
  })

  if (!admin) throw new Error("Not authorized")

  return BoardMember.create({
    boardId,
    userId: targetUserId,
    role: "member"
  })
}
