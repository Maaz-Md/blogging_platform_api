const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
    createPost,
    updatePost,
    deletePost,
    getPostById,
    getPost 
} = require("../controllers/postController");

const router = express.Router();

router.post("/", authMiddleware, createPost);
router.put("/:id", authMiddleware, updatePost);
router.delete("/:id", authMiddleware, deletePost);
router.get("/:id", getPostById);
router.get("/", getPost);

module.exports = router;
