const express = require("express");
const db = require("./db");

const app = express();

// middleWare to converts json to js object 
app.use(express.json());


app.post('/posts', async (req, res) => {
    
    try {
        const {title, content, category, tags} = req.body;


        //check for existence of fields
        if (!title || !content || !category) {
            return res.status(400).json({
                message: "Fields(title, content, category) must not be empty"
            });
        }

        // check for field data types 
        if (typeof title !== "string" || typeof content !== "string" || typeof category !== "string") {
            return res.status(400).json({
            message: 'Title, content and category must be strings'
            });
        }

        //Check empty strings
        if (title.trim() === "" ||  content.trim() === "" || category.trim() === "") {
            return res.status(400).json({
            message: "Fields cannot be empty strings"
            });
        }

        //check if tag is an empty array 
        if (!Array.isArray(tags) || tags.length === 0) {
            return res.status(400).json({
                message: "Tags must be an array and cannot be empty"
            })
        }   


        // check if elements inside the tags array are non empty strings
        if (!tags.every(tag => typeof tag === "string" && tag.trim() !== "")) { 
            return res.status(400).json({ 
            message: 'Each tag must be a non-empty string' 
            });
        }

        //SQL part 
        const query = `INSERT INTO  posts (title, content, category, tags) VALUES(?, ?, ?, ?)`;

        const values = [title, content, category, JSON.stringify(tags)];
        
        const [result] = await db.query(query, values);

        // Fetch row to send response 
        const [rows] = await db.query(`SELECT * FROM posts WHERE id = ?`, [result.insertId]);
        

        const post = rows[0];
       
        

        //Response
        res.status(201).json(post);
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
        message: 'Internal server error'
        });
    }
})

app.listen(3000, () => {
  console.log('Server running on port 3000');
});