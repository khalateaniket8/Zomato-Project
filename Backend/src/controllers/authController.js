const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
    const{name, email, password} = req.body

    const isEmailAlreadyExist = await userModel.findOne({
        email
    })
    
    
    if(isEmailAlreadyExist) {
        return res.status(409).json({
            message: "email already exists. please Login."
        })
    };

    const hash = await bcrypt.hash(password, 10)
    
    const user = await userModel.create({
        name,
        email,
        password: hash
    });

    const token = await jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token)

    return res.status(201).json({
        message: "registration created successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        },
        token
    })
}

async function loginUser(req, res) {
    const {email, password} = req.body

    const user = await userModel.findOne({
        email
    })
    .select("+password");


if(!user) {
    return res.status(403).json({
        message: "user is not available"
    })
}

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(403).json({
            message: "password not valid"
        })
    }

    const token = jwt.sign({
        id:user._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token)

    return res.status(201).json({
        message: "Login Successfully",
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        token
    })
}

async function logOutUser(req, res) {
   res.clearCookie("token");

   return res.status(201).json({
    message: "Log Out Successfully"
   });
}

module.exports = {registerUser, loginUser, logOutUser}
