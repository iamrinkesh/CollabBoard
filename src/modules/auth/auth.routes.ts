import { Router } from "express"
import { deleteUser, login, register } from "./auth.controller"
import { authenticate, authorize } from "../../common/middlewares/auth.middleware"
import User from "../../models/User.model"

const router = Router()

router.post("/register", register)
router.post("/login", login)

/* GET CURRENT USER */
router.get("/me", authenticate, async (req, res) => {
  const user = await User.findById(req.user!.userId).select("-passwordHash")
  res.json({ user })
})

router.delete(
  "/admin/delete-user/:id",
  authenticate,
  authorize("ADMIN"),
  deleteUser
)


export default router
