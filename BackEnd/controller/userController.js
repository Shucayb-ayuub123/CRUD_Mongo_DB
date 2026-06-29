import Users from "../model/userModel.js";


export const create = async (req, res) => {
    try {
        const newUser = await Users(req.body)

        const { name , email , address } = newUser

        
        const userExists = await Users.findOne({ email })

        if (userExists) {
            return res.status(400).json({ message: "User already exists" })
        }

        const savedData = await newUser.save()
        res.status(200).json({message : "User created successfully"})

    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }

}

export const getAllusers = async (req, res) => {
    try {

        const userData = await Users.find()

        if (!userData || userData.length == 0) {
            return res.status(404).json({ message: "User not found" })
        }

        res.status(200).json(userData)
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }
}

export const getUserby = async (req, res) => {


    try {

        const Id = req.params.id
        const ExistUser = await Users.findById(Id)

        if (!ExistUser) {

            return res.status(404).json({ message: "User not found" })
        }

        res.status(200).json(ExistUser)
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }

}
export const Update = async (req, res) => {


    try {

        const Id = req.params.id
        const ExistUser = await Users.findById(Id)

        if (!ExistUser) {

            return res.status(404).json({ message: "User not found" })
        }

        const updateUser = await Users.findByIdAndUpdate(Id, { $set: req.body }, { new: true })

        res.status(200).json({message : "User updated successfully"})
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }

}
export const DeleteUser = async (req, res) => {



    try {

        const Id = req.params.id
        const ExistUser = await Users.findById(Id)

        if (!ExistUser) {

            return res.status(404).json({ message: "User not found" })
        }

        await Users.findByIdAndDelete(Id)

        res.status(200).json({ message: "User Deleted successfully" })
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }

}