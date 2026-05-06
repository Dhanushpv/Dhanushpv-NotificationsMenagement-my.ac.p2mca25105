const { successResponce, errorResponce } = require('../utils/userResponce');
const User = require('../db/models/user');
const bcrypt = require('bcrypt');


exports.loginUser = async(req,res)=>{
    try{
        let email = req.body.email;
        let password = req.body.password;

        // validation
        if (!email || !password) {
            return res.status(400).json(errorResponce({
                data: null,
                message: "Email and password are required"
            }));
        }

        let user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json(errorResponce({
                data: null,
                message: "Invalid email or password"
            }));
        }

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json(errorResponce({
                data: null,
                message: "Invalid email or password"
            }));
        }

        return res.status(200).json(successResponce({
            data: user,
            message: "Login successful"
        }));

        

    }catch(error){
         return res.status(500).json(errorResponce({
            data: null,
            message: error.message || "Error creating user"
        }))

    }
}
        