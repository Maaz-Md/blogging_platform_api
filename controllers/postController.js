const db = require("../config/db");

// create post
const createPost =  async (req, res) => {
    
    try {
        const {title, content, category, tags} = req.body;

        const user_id = req.user.id;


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
        const query = `INSERT INTO  posts (title, content, category, tags, user_id) VALUES(?, ?, ?, ?, ?)`;

        const values = [title, content, category, JSON.stringify(tags), user_id];
        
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
}

// update post 
const updatePost =  async (req, res) => {
    
    try {
        const { id } = req.params;
        const {title, content, category, tags} = req.body;

        // check for fields only if they are provided
        if (title !== undefined) {
            if (typeof title !== 'string' || title.trim() === "") {
                return res.status(400).json({message: 'Title must be a non-empty string'})
            }
        }

        if (content !== undefined) {
            if (typeof content !== 'string' || content.trim() === "") {
                return res.status(400).json({message: 'Content must be a non-empty string'});
            }
        }

        if (category !== undefined) {
            if (typeof category !== 'string' || category.trim() === "") {
                return res.status(400).json({message: 'Category must be a non-empty string' });
                     
            }
        }

        if (tags !== undefined) {
            if (!Array.isArray(tags) || tags.length === 0) {
                return res.status(400).json({message: 'Tags must be a non-empty array'});
                
            }

            if (!tags.every(tag => typeof tag === 'string' && tag.trim() !== '')) {
                return res.status(400).json({message: 'Each tag must be a non-empty string'});
                
            }
        }

        //Fetch existing row for partial update
        const [rows] = await db.query(`SELECT * FROM posts WHERE id = ?`, [id]);

        //Check if the request post is present 
        if (rows.length === 0) {
            return res.status(404).json({message: "Post not found"});
        }

        const existingPost = rows[0];

        if (existingPost.user_id !== req.user.id) {
            return res.status(403).json({
                message: "You are not authorized to update this post"
            });
        }

        const updatedTitle = title ?? existingPost.title;
        const updatedContent = content ?? existingPost.content;
        const updatedCategory = category ?? existingPost.category;
        const updatedTags = tags ?? existingPost.tags;

        //Update query
        const query = `UPDATE posts 
                       SET title = ?, content = ?, category = ?, tags = ?, updated_at = CURRENT_TIMESTAMP
                       WHERE id = ?`

        const values = [updatedTitle, updatedContent, updatedCategory, JSON.stringify(updatedTags), id];


        await db.query(query, values)


        //Fetch updated row 
        const [updatedRows] = await db.query(`SELECT * FROM posts WHERE id = ?`, [id]);

        const post = updatedRows[0];

        //Response
        res.status(200).json(post);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Internal server error'
        });
    }

}


// delete post
const deletePost =  async (req, res) => {
    try {
        const id = Number(req.params.id);

        //validate id 
        if (!Number.isInteger(id) || id <= 0 ) {
            return res.status(400).json({message: "Invalid post id"});
        }

        const [posts] = await db.query('SELECT * FROM posts WHERE id = ?', [id]);

        if (posts.length === 0) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        const post = posts[0];

        if (post.user_id !== req.user.id) {
            return res.status(403).json({
                message: 'You are not authorized to delete this post'
        });
        }
  


        const [result] = await db.query('DELETE FROM posts WHERE id = ?', [id]);

        res.status(204).send();


    } catch (error) {
        res.status(500).json({
        message: 'Internal server error'
        });
    }
}

// get single post by id 
const getPostById =  async (req, res) => {
  try {
        const id = Number(req.params.id);

        //Validate id
        if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid post ID'
        });
        }

        const [result] = await db.query('SELECT * FROM posts WHERE id = ?', [id]);
        
        
        if (result.length === 0) {
        return res.status(404).json({message: 'Post not found'});
        }

        res.status(200).json(result[0]);

    } catch (error) {
        res.status(500).json({
        message: 'Internal server error'
        });
    }
};


// get all  posts + filter 
const getPost =  async (req, res) => {
  try {

    const  { term } = req.query;

    let query = 'SELECT * FROM posts';
    let values = [];

    if (term) {

      query += ` WHERE title LIKE ? OR content LIKE ? OR category LIKE ?`;
       
      const searchTerm = `%${term}%`;

      values.push(searchTerm, searchTerm, searchTerm);

    }

    const [result] = await db.query(query, values);


    
    if (result.length === 0) {
        return res.status(200).json({message: "No posts found. Please add one"})
    }

    res.status(200).json(result);

  } catch (error) {
    res.status(500).json({
      message: 'Internal server error'
    });
  }
};

module.exports = {
    createPost,
    updatePost,
    deletePost,
    getPostById,
    getPost
};