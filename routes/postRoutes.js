const express = require("express");

const {
    createPost,
    updatePost,
    deletePost,
    getPostById,
    getPost 
} = require("../controllers/postController");

const router = express.Router();

router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
router.get("/:id", getPostById);
router.get("/", getPost);

module.exports = router;
