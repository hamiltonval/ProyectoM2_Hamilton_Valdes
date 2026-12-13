import pool from "../db/config.js";

export const getAllAuthors = async (req, res, next) => {
    try {
        const result = await pool.query("SELECT * FROM authors ORDER BY name ASC");
        res.status(200).json(result.rows);
    } catch (error) {
        next(error);
    }
};

export const getAuthorById = async (req, res, next) => {
    const { id } = req.params;
    try {
        const result = await pool.query("SELECT * FROM authors WHERE id = $1", [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Author not found" });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
}; 

export const createAuthor = async (req, res, next) => {
    try {
        const { name, email, bio, country } = req.body;  
        if (!name || !email || country === undefined) {
            return res.status(400).json({ message: "Name, email, and country are required" });
        }                                                                               
        const result = await pool.query(
            "INSERT INTO authors (name, email, bio, country) VALUES ($1, $2, $3, $4) RETURNING *",
            [name, email, bio || null, country  ],
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
      if (error.code === "23505") { // Unique violation error code for PostgreSQL
        return res.status(409).json({ message: "Email already exists" });
      }  
        next(error);
    }   
};

export const updateAuthor = async (req, res, next) => {
    try {
        const { name, email, bio, country } = req.body;
        const result = await pool.query(
            `UPDATE authors 
             SET name =    COALESCE($1, name),
                 email =   COALESCE($2, email), 
                 bio =     COALESCE($3, bio), 
                 country = COALESCE($4, country) 
             WHERE id = $5 
             RETURNING *`, 
            [name, email, bio, country, req.params.id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Author not found" });
        }
        res.status(200).json(result.rows[0]);       
    } catch (error) {

        if (error.code === "23505") { // Unique violation error code for PostgreSQL
        return res.status(409).json({ message: "Email already exists" });
      }  
        next(error);
    }    
}; 

export const deleteAuthor = async (req, res, next) => {
    try {
        const result = await pool.query("DELETE FROM authors WHERE id = $1 RETURNING *", [req.params.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Author not found" });
        }
        res.status(200).json({ message: "Author deleted successfully" });
    } catch (error) {
        next(error);
    }   
};