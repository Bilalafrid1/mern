import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signup = async (req , res) => {
    try{
        const {name, email, password, role} = req.body;

        let user = await User.findOne({email});
        if(user) return res.status(400).json({msg: "User Already exists"});
        
        const hashed = await bcrypt.hash(password, 10);
        user = new User({name, email, password: hashed, role});
        await user.save();

        res.status(201).json({msg: "Signup seccessfully"});

    }catch(err) {
        res.status(500).json({msg: err.message});
    }
}

export const login = async (req, res) => {
    try{
        const{email , password} = req.body;
        
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({msg: "Invalid credentials"});

        const valid = await bcrypt.compare(password, user.password);
        if(!valid) return res.status(400).json({msg: "Invalid Credentials"});

        const token = Jwt.sign(
            {
                id: user._id, role: user.role
            },
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );
        res.json({
            token,
            user: {id: user._id, name: user.name, email: user.email, role: user.role},
        });
    }catch(err){
        res.status(500).json({msg: err.message});
    };
};