import { Router } from "express"
import { authenticate } from "../../common/middlewares/auth.middleware"
import { create, getAllMyWorkspaces } from "./workspace.controller"

const router = Router()

router.post("/", authenticate, create)
router.get("/", authenticate, getAllMyWorkspaces)

export default router
