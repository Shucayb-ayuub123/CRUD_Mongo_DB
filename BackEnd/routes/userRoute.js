import express from "express"
import { create, DeleteUser, getAllusers, getUserby, Update } from "../controller/userController.js"
const route = express.Router()

route.post("/create", create)
route.get("/getUsers", getAllusers)
route.get("/getUser/:id" , getUserby)
route.patch("/updateUser/:id" , Update)
route.delete("/DeleteUser/:id" , DeleteUser)

export default route