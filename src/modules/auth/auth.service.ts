import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../../models/User.model"

export const registerUser = async (name: string, email: string, password: string) => {
  const existing = await User.findOne({ email })
  if (existing) throw new Error("User already exists")

  const passwordHash = await bcrypt.hash(password, 12)

  const user = await User.create({
    name,
    email,
    passwordHash
  })

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET!,
    { expiresIn: "15m" }
  )

  return { token, user }
}

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email })
  if (!user) throw new Error("Invalid credentials")

  const isMatch = await bcrypt.compare(password, user.passwordHash)
  if (!isMatch) throw new Error("Invalid credentials")

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET!,
    { expiresIn: "15m" }
  )

  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email
    }
  }
}


