import {Router} from "express"
import bcrypt from "bcrypt"
const route1=Router()
const user=new Map()

route1.post('/signup', async (req, res) => {
    try {
        const { username, password, email } = req.body;

        if (!username || !password || !email) {
            return res.status(400).json({
                msg: "Enter all input fields"
            });
        }

        // Check if user already exists
        if (user.has(username)) {
            console.log("user already exists");

            return res.status(400).json({
                msg: "user already exists"
            });
        }

        // Hash password
        const newPassword = await bcrypt.hash(password, 10);

        console.log("hashed password", newPassword);

        // Store user
        user.set(username, {
            username,
            email,
            newPassword
        });

        return res.status(201).json({
            msg: "user successfully created"
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            msg: "Internal server error"
        });
    }
});




export default route1