import { describe, test, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/db/config.js';

// lean up the database connection after all tests

// test/authors.test.js  

beforeEach(async () => {
  // Reset the authors table before each test
  await pool.query('TRUNCATE TABLE authors RESTART IDENTITY CASCADE');
  await pool.query(`INSERT INTO authors (name, email, bio, country) VALUES
    ('John Doe', 'vlddes@example.com', 'A brief bio', 'USA'),
    ('Jane Smith', 'mara@gmail.com', 'Another brief bio', 'Canada')`);
});



describe("GET /authors", () => {
  test("should return all authors", async () => {
    const response = await request(app).get("/authors");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(2); // Assuming there are 2 authors in the test database
  });
});

describe("GET /authors/:id", () => {
    test("should return a specific author by ID", async () => {
      const response = await request(app).get("/authors/1");
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("id", 1);

      expect(response.body).toHaveProperty("name");
      expect(response.body).toHaveProperty("email", "vlddes@example.com");
      expect(response.body).toHaveProperty("bio");
      expect(response.body).toHaveProperty("country");
    });

    test("should return 404 for a non-existent author", async () => {
      const response = await request(app).get("/authors/999");
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("message", "Author not found");
    });
});

describe("POST /authors", () => {
    test("should create a new author", async () => {
      const newAuthor = {
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
        bio: "A brief bio for Alice Johnson",
        country: "USA"
      };
      const response = await request(app).post("/authors").send(newAuthor);
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("id");
      expect(response.body).toHaveProperty("name", newAuthor.name);
      expect(response.body).toHaveProperty("email", newAuthor.email);
      expect(response.body).toHaveProperty("bio", newAuthor.bio);
      expect(response.body).toHaveProperty("country", newAuthor.country);
    });

    test("should return 400 for missing required fields", async () => {
      const newAuthor = {
        email: "alice.johnson@example.com"
      };
      const response = await request(app).post("/authors").send(newAuthor);
      expect(response.status).toBe(400);
    });

    test("should return 409 for duplicate email", async () => {
      const newAuthor = {
        name: "Duplicate Email",
        email: "vlddes@example.com",
        bio: "A brief bio for Duplicate Email",
        country: "USA"
      };
      const response = await request(app).post("/authors").send(newAuthor);
      expect(response.status).toBe(409);
    });

});

describe("PUT /authors/:id", () => {
    test("should update an existing author", async () => {
      const updatedAuthor = {
        name: "John Doe Updated",
        email: "vlddes@example.com",
        bio: "An updated brief bio",
        country: "USA"
      };
      const response = await request(app).put("/authors/1").send(updatedAuthor);
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("id", 1);
      expect(response.body).toHaveProperty("name", updatedAuthor.name);
      expect(response.body).toHaveProperty("email", updatedAuthor.email);
      expect(response.body).toHaveProperty("bio", updatedAuthor.bio);
      expect(response.body).toHaveProperty("country", updatedAuthor.country);
    });

    test("should return 404 for a non-existent author", async () => {
      const updatedAuthor = {
        name: "Non-existent Author",
        email: "non.existent@example.com",
        bio: "A brief bio for a non-existent author",
        country: "USA"
      };
      const response = await request(app).put("/authors/999").send(updatedAuthor);
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("message", "Author not found");
    });

    test("should return 409 for duplicate email", async () => {
      const updatedAuthor = {
        name: "Jane Smith Updated",
        email: "mara@gmail.com",
        bio: "An updated brief bio",
        country: "USA"
      };
      const response = await request(app).put("/authors/1").send(updatedAuthor);
      expect(response.status).toBe(409);
    });
      
});

describe("DELETE /authors/:id", () => {
    test("should delete an existing author", async () => {
      const response = await request(app).delete("/authors/1");
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("message", "Author deleted successfully");

    });

    test("should return 404 for a non-existent author", async () => {
      const response = await request(app).delete("/authors/999");
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("message", "Author not found");
    });
  });

  
afterAll(async () => {
  await pool.end();
});