import { Router } from "express"
import { authenticate } from "../../common/middlewares/auth.middleware"
import { create } from "./task.controller"

const router = Router()
router.post("/", authenticate, create)

export default router
