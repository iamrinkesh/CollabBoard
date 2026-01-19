import WorkspaceMember from "../../models/WorkspaceMember.model"
import BoardMember from "../../models/BoardMember.model"

export const canManageTasks = async (
  workspaceId: string,
  boardId: string,
  userId: string
) => {
  // Workspace admin
  const workspaceAdmin = await WorkspaceMember.findOne({
    workspaceId,
    userId,
    role: "admin"
  })
  if (workspaceAdmin) return true

  // Board admin
  const boardAdmin = await BoardMember.findOne({
    boardId,
    userId,
    role: "admin"
  })
  return !!boardAdmin
}

export const canViewTasks = async (
  workspaceId: string,
  boardId: string,
  userId: string
) => {
  const workspaceMember = await WorkspaceMember.findOne({
    workspaceId,
    userId
  })
  if (workspaceMember) return true

  const boardMember = await BoardMember.findOne({
    boardId,
    userId
  })
  return !!boardMember
}
