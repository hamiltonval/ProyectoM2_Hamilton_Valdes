import { describe, test, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/db/config.js';

// lean up the database connection after all tests

// test/posts.test.js  

beforeEach(async () => {
  // Reset authors and posts so the foreign-key references are deterministic.
  await pool.query('TRUNCATE TABLE authors RESTART IDENTITY CASCADE');
  await pool.query(`INSERT INTO authors (name, email, country) VALUES
    ('Author One', 'author.one@example.com', 'USA'),
    ('Author Two', 'author.two@example.com', 'Canada')`);
  await pool.query(`INSERT INTO posts (title, content, author_id) VALUES
    ('My First Post', 'This is the content of my first post.', 1),
    ('My Second Post', 'This is the content of my second post.', 2)`);
});

describe("GET /posts", () => {
  test("should return all posts", async () => {
    const response = await request(app).get("/posts");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(2); // Assuming there are 2 posts in the test database
  });
});

describe("GET /posts/:id", () => {
    test("should return a specific post by ID", async () => {
      const response = await request(app).get("/posts/1");
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("id", 1);
      expect(response.body).toHaveProperty("title");
      expect(response.body).toHaveProperty("content");
      expect(response.body).toHaveProperty("author_id");
    });
}); 

describe("POST /posts", () => {
    test("should create a new post", async () => {
      const newPost = {
        title: "My Third Post",
        content: "This is the content of my third post.",
        author_id: 1    
    };
        const response = await request(app).post("/posts").send(newPost);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body).toHaveProperty("title", newPost.title);
        expect(response.body).toHaveProperty("content", newPost.content);
        expect(response.body).toHaveProperty("author_id", newPost.author_id);
    });

    test("should return 400 when required fields are missing", async () => {
      const newPost = {
        title: "Incomplete post",
        content: "This post has no author."
      };
      const response = await request(app).post("/posts").send(newPost);
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty(
        "message",
        "Title, content, and author_id are required"
      );
    });
});

afterAll(async () => {
  await pool.end();
});