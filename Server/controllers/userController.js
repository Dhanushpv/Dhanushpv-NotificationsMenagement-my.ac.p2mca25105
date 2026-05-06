const { successResponce, errorResponce } = require('../utils/userResponce');
const User = require('../db/models/user');
const bcrypt = require('bcrypt');

exports.CreateUser = async(req,res)=>{
    try{
        let name = req.body.name;
        let email = req.body.email;
        let phoneNumber = req.body.phoneNumber;
        let password = req.body.password;

        // validation
        if (!name || !email || !phoneNumber || !password) {

            return res.status(400).json(errorResponce({
                data : null,
                message : "All fields are required"
            }))
        }

        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const data = {
            name,
            email,
            phoneNumber,
            password: hashedPassword
        };

        let userData = await User.create(data);


        return res.status(201).json(successResponce({
            data: userData,
            message: "User created successfully"
        }))

    }catch(error){

        return res.status(500).json(errorResponce({
            data: null,
            message: error.message || "Error creating user"
        }))

    }
}

exports.getAllUsers = async(req,res)=>{
    try{

        let users = await User.find();

        return res.status(200).json(successResponce({
            data: users,
            message: "Users fetched successfully"
        }))

    }catch(error){

         return res.status(500).json(errorResponce({
            data: null,
            message: error.message || "Error fetching users"
        }))
    }
}

exports.getSingleUser = async(req,res)=>{
     try{

        let users = await User.findById(req.params.id);

        if (!users) {
            return res.status(404).json(errorResponce({
                data: null,
                message: "User not found"
            }));
        }

        return res.status(200).json(successResponce({
            data: users,
            message: "User fetched successfully"
        }))

    }catch(error){

         return res.status(500).json(errorResponce({
            data: null,
            message: error.message || "Error fetching user"
        }))
    }
}

exports.deleteUser = async(req,res)=>{
    try {

        let user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json(errorResponce({
                data: null,
                message: "User not found"
            }));
        }

        return res.status(200).json(successResponce({
            data: user,
            message: "User deleted successfully"
        }))
        return;
        
    } catch (error) {
         res.status(400).json(errorResponce({
            data : null,
            message : "Error deleting user"
        }))
    }
}

exports.updateUser = async(req,res)=>{

    try {
         let name = req.body.name;
        let email = req.body.email;
        let phoneNumber = req.body.phoneNumber;


        // validation
        if (!name || !email || !phoneNumber) {

            return res.status(400).json(errorResponce({
                data : null,
                message : "All fields are required"
            }))
        }

        let user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json(errorResponce({
                data: null,
                message: "User not found"
            }));
        }

        user.name = name;
        user.email = email;
        user.phoneNumber = phoneNumber;

        let updatedUser = await user.save();

        return res.status(200).json(successResponce({
            data: updatedUser,
            message: "User updated successfully"
        }))

        return; 
        
    } catch (error) {
        res.status(400).json(errorResponce({
            data : null,
            message : "Error updating user"
        }))

        return;
    }
}