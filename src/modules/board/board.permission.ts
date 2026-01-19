import WorkspaceMember from "../../models/WorkspaceMember.model"
import BoardMember from "../../models/BoardMember.model"

export const canAccessBoard = async (
  workspaceId: string,
  boardId: string,
  userId: string
) => {
  // 1️⃣ Workspace admin always allowed
  const workspaceAdmin = await WorkspaceMember.findOne({
    workspaceId,
    userId,
    role: "admin"
  })

  if (workspaceAdmin) return true

  // 2️⃣ Check board membership
  const boardMember = await BoardMember.findOne({
    boardId,
    userId
  })

  return !!boardMember
}
