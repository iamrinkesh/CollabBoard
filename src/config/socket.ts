import { Server } from "socket.io"
import jwt from "jsonwebtoken"
import { createAdapter } from "@socket.io/redis-adapter"
import { pubClient, subClient } from "./redis"

let io: Server

export const initSocket = (server: any) => {
  io = new Server(server, {
    cors: { origin: true }
  })

  io.use((socket, next) => {
    const token = socket.handshake.auth.token
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!)
      socket.data.user = decoded
      next()
    } catch {
      next(new Error("Unauthorized"))
    }
  })

  io.on("connection", (socket) => {
    socket.on("JOIN_WORKSPACE", (workspaceId: string) => {
        socket.join(workspaceId)
    })

    socket.on("disconnect", () => {
        console.log("Socket disconnected", socket.id)
    })
  })

  io.adapter(createAdapter(pubClient, subClient))

}

export { io }
