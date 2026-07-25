import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";


// Register User

export const register = async(req,res)=>{

    try{

        const {
            name,
            email,
            password,
            role
        } = req.body;


        const existingUser =
            await User.findOne({email});


        if(existingUser){

            return res.status(400).json({
                message:"User already exists"
            });

        }


        const hashedPassword =
            await bcrypt.hash(password,10);



        const user =
        await User.create({

            name,

            email,

            password:hashedPassword,

            role:role || "MEMBER"

        });



        res.status(201).json({

            message:"User created",

            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};




// Login User

export const login = async(req,res)=>{

    try{

        const {
            email,
            password
        }=req.body;



        const user =
        await User.findOne({email});


        if(!user){

            return res.status(401).json({
                message:"Invalid credentials"
            });

        }



        const match =
        await bcrypt.compare(
            password,
            user.password
        );


        if(!match){

            return res.status(401).json({
                message:"Invalid credentials"
            });

        }



        const token =
        generateToken(
            user._id,
            user.role
        );



        res.json({

            token,

            user:{
                id:user._id,
                name:user.name,
                role:user.role
            }

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};