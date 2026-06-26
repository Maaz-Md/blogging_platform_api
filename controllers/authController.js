const bcrypt = require("bcrypt");
const db = require("../config/db");
const jwt = require("jsonwebtoken");



const registerUser = async (req, res) =>  {
    try {

        const { username, email, password } = req.body;

        if (!username || !email || !password ) {
            return res.status(400).json({
                message: "All(username, email, password) fields are required"
            });
        }

        if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({
                message: "Invalid data types"
            });

        }

        if (username.trim() === "" || email.trim() === "" || password.trim() === "") {
            return res.status(400).json({
                message: "fields cannot be empty string"
            })
        }

        const [existingUser] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

        if (existingUser.length > 0) {
            return res.status(409).json({message: "Email already registered"});
        }

        // hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // insert into DB
        await db.query(`INSERT INTO users (username, email, password) 
                        VALUES (?, ?, ?)`,
                        [username, email, hashedPassword])
                    
        
        res.status(201).json({
            message: 'User registered successfully'
        });

    } catch (error) {
        res.status(500).json({
        message: "Internal server error"
        });
    }
}

const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "email and password are required"
            });
        }

        const [users] = await db.query(`SELECT * FROM users WHERE email = ?`, [email])

        if (users.length === 0) {
            return res.status(401).json({
                message: "user not found"
            })
        }

        const user = users[0];

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json({
                message: "Incorrect password"
            })
        }

        //generate token 
        const token = jwt.sign(
            { id: user.id},
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: 'Login successful',
            token: token
        });



    } catch (error) {
        res.status(500).json({
        message: "Internal server error"
        });
    }

}

module.exports = {
    registerUser,
    loginUser
}