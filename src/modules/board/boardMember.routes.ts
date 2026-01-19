import { Router } from "express"
import { authenticate } from "../../common/middlewares/auth.middleware"
import { addBoardMember } from "./boardMember.controller"

const router = Router({ mergeParams: true })

router.use(authenticate)
router.post("/", addBoardMember)

export default router
