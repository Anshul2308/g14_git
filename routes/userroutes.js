const express = require('express');
const router = express.Router();
const User = require('../Model/user');  
// User model import

// User signup route
router.post('/signup', async (req, res) => {
    let { username, email, password } = req.body;
    let UserExists = await User
        .findOne({ email: email });
    if (UserExists) {
        return res.json({   
            success: false,
            message: "User already exists, please login to continue"
        });
    }
    let newUser = await User.create({
        username: username,
        email: email,
        password: password
    });
    res.json({
        success: true,
        message: "New user created successfully"
    });
});

// User login route
router.post('/login', async (req, res) => {
    let { email, password } = req.body;
    let UserExists = await User.findOne({ email: email });
    if (!UserExists) {
        return res.json({
            success: false,
            message: "Email not registered, please signup"
        });
    }
    if (UserExists.password != password) {
        return res.json({
            success: false,
            message: "Incorrect password"
        });
    }
    res.json({
        success: true,
        message: "Login successfully"
    });
});

module.exports = router;