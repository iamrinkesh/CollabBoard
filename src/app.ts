import express from "express"
import cors from "cors"
import helmet from "helmet"
import authRoutes from "./modules/auth/auth.routes"
import workspaceRoutes from "./modules/workspace/workspace.routes"
import boardRoutes from "./modules/board/board.routes"
import taskRoutes from "./modules/task/task.routes"

const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

app.use("/auth", authRoutes)
app.use("/workspaces", workspaceRoutes)
app.use("/boards", boardRoutes)
app.use("/tasks", taskRoutes)

export default app
