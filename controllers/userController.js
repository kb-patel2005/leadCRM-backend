import User from "../models/User.js";
import bcrypt from "bcryptjs";


// Get All Users (Admin Only)

export const getUsers = async (req, res) => {

    try {

        const users = await User.find()
            .select("-password")
            .sort({
                createdAt: -1
            });


        res.status(200).json({
            count: users.length,
            users
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



// Get Single User

export const getUserById = async (req, res) => {

    try {

        const user = await User.findById(req.params.id)
            .select("-password");


        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }


        res.status(200).json(user);


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};




// Update User Role (Admin)

export const updateUserRole = async (req, res) => {

    try {


        const {
            role
        } = req.body;



        if (!["ADMIN", "MEMBER"].includes(role)) {

            return res.status(400).json({
                message: "Invalid role"
            });

        }



        const user =
            await User.findById(req.params.id);



        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }



        user.role = role;


        await user.save();



        res.status(200).json({

            message: "User role updated",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }

        });



    } catch (error) {


        res.status(500).json({
            message: error.message
        });


    }

};




// Update User Profile

export const updateUser = async (req, res) => {

    try {


        const {
            name,
            email,
            password
        } = req.body;



        const user =
            await User.findById(req.params.id);



        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }



        if(name)
            user.name = name;


        if(email)
            user.email = email;



        if(password){

            user.password =
                await bcrypt.hash(password,10);

        }



        await user.save();



        res.status(200).json({

            message:"User updated",

            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }

        });



    } catch(error){


        res.status(500).json({
            message:error.message
        });


    }

};





// Delete User (Admin)

export const deleteUser = async (req,res)=>{

    try {


        const user =
        await User.findById(req.params.id);



        if(!user){

            return res.status(404).json({
                message:"User not found"
            });

        }



        await user.deleteOne();



        res.status(200).json({

            message:"User deleted"

        });



    } catch(error){


        res.status(500).json({
            message:error.message
        });


    }

};