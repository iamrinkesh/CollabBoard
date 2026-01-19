import { Router } from "express"
import { authenticate } from "../../common/middlewares/auth.middleware"
import { create, getBoards } from "./board.controller"

const router = Router()
router.post("/", authenticate, create)
router.get("/", getBoards)

export default router
