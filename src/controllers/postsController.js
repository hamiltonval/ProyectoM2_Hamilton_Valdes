import pool from "../db/config.js";
import { isValidId, isauthorIdValid, iscontentValid, istitleValid } from "../utils/validators.js";

export const getAllPosts = async (req, res, next) => {
    try {
        const result = await pool.query("SELECT * FROM posts ORDER BY title ASC");
        res.status(200).json(result.rows);
    } catch (error) {
        next(error);
    }
};

export const getPostById = async (req, res, next) => {
    const { id } = req.params;
    const idError = isValidId(id);
    if (idError) {
        return res.status(400).json({ message: idError });
    }
    try {
        const result = await pool.query("SELECT * FROM posts WHERE id = $1", [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

export const createPost = async (req, res, next) => {
    try {
        const { title, content, author_id, published } = req.body ?? {};
        if (title === undefined || content === undefined || author_id === undefined) {
            return res.status(400).json({ message: "Title, content, and author_id are required" });
        }
        const validationError = istitleValid(title)
            || iscontentValid(content)
            || isauthorIdValid(author_id)
            || (published !== undefined && typeof published !== "boolean"
                ? "Published must be a boolean"
                : null);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }
        const result = await pool.query(
            "INSERT INTO posts (title, content, author_id, published) VALUES ($1, $2, $3, $4) RETURNING *",
            [title, content, author_id, published ?? false],
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        if (error.code === "23503") { // foreign key violation error code for PostgreSQL
        return res.status(409).json({ message: "Author not found" });
      }  
        next(error);
    }   
};

export const updatePost = async (req, res, next) => {
    const { id } = req.params;
    try {
        const { title, content, author_id, published } = req.body ?? {};
        if (title === undefined || content === undefined || author_id === undefined) {
            return res.status(400).json({ message: "Title, content, and author_id are required" });
        }
        const validationError = istitleValid(title)
            || iscontentValid(content)
            || isauthorIdValid(author_id)
            || (published !== undefined && typeof published !== "boolean"
                ? "Published must be a boolean"
                : null);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }
        const idError = isValidId(id);
        if (idError) {
            return res.status(400).json({ message: idError });
        }
        const result = await pool.query(
            "UPDATE posts SET title = $1, content = $2, author_id = $3, published = $4 WHERE id = $5 RETURNING *",
            [title, content, author_id, published ?? false, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        if (error.code === "23503") { // foreign key violation error code for PostgreSQL
            return res.status(409).json({ message: "Author not found" });
        }
        next(error);
    }
};

export const deletePost = async (req, res, next) => {
    const { id } = req.params;  
    const idError = isValidId(id);
    if (idError) {
        return res.status(400).json({ message: idError });
    }
    try {
        const result = await pool.query("DELETE FROM posts WHERE id = $1 RETURNING *", [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

