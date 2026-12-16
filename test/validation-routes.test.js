import { beforeEach, describe, expect, test, vi } from "vitest";
import request from "supertest";

const query = vi.hoisted(() => vi.fn());

vi.mock("../src/db/config.js", () => ({
    default: { query },
}));

import app from "../src/app.js";

beforeEach(() => {
    query.mockReset();
});

describe("author validation routes", () => {
    test("rejects an invalid email before querying the database", async () => {
        const response = await request(app)
            .post("/authors")
            .send({ name: "Jane Doe", email: "not-an-email", country: "Canada" });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Invalid email format");
        expect(query).not.toHaveBeenCalled();
    });

    test("creates an author when its required fields are valid", async () => {
        const author = {
            id: 1,
            name: "Jane Doe",
            email: "jane@example.com",
            bio: null,
            country: "Canada",
        };
        query.mockResolvedValueOnce({ rows: [author] });

        const response = await request(app)
            .post("/authors")
            .send({ name: author.name, email: author.email, country: author.country });

        expect(response.status).toBe(201);
        expect(response.body).toEqual(author);
        expect(query).toHaveBeenCalledWith(
            expect.stringContaining("INSERT INTO authors"),
            [author.name, author.email, null, author.country],
        );
    });
});

describe("post validation routes", () => {
    test("rejects an invalid route ID before querying the database", async () => {
        const response = await request(app).get("/posts/not-an-id");

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("ID must be a positive integer");
        expect(query).not.toHaveBeenCalled();
    });

    test("rejects an invalid author ID before querying the database", async () => {
        const response = await request(app)
            .post("/posts")
            .send({ title: "A post", content: "Content", author_id: 0 });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Author ID must be a positive integer");
        expect(query).not.toHaveBeenCalled();
    });

    test("rejects a non-boolean published value before querying the database", async () => {
        const response = await request(app)
            .post("/posts")
            .send({ title: "A post", content: "Content", author_id: 1, published: "false" });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Published must be a boolean");
        expect(query).not.toHaveBeenCalled();
    });

    test("preserves published false when creating a valid post", async () => {
        const post = {
            id: 1,
            title: "A post",
            content: "Content",
            author_id: 1,
            published: false,
        };
        query.mockResolvedValueOnce({ rows: [post] });

        const response = await request(app)
            .post("/posts")
            .send({
                title: post.title,
                content: post.content,
                author_id: post.author_id,
                published: false,
            });

        expect(response.status).toBe(201);
        expect(response.body).toEqual(post);
        expect(query).toHaveBeenCalledWith(
            expect.stringContaining("INSERT INTO posts"),
            [post.title, post.content, post.author_id, false],
        );
    });

    test("updates a post with valid fields", async () => {
        const post = {
            id: 1,
            title: "Updated post",
            content: "Updated content",
            author_id: 1,
            published: true,
        };
        query.mockResolvedValueOnce({ rows: [post] });

        const response = await request(app)
            .put("/posts/1")
            .send({
                title: post.title,
                content: post.content,
                author_id: post.author_id,
                published: post.published,
            });

        expect(response.status).toBe(200);
        expect(response.body).toEqual(post);
        expect(query).toHaveBeenCalledWith(
            expect.stringContaining("UPDATE posts"),
            [post.title, post.content, post.author_id, true, "1"],
        );
    });

    test("returns 404 when updating a post that does not exist", async () => {
        query.mockResolvedValueOnce({ rows: [] });

        const response = await request(app)
            .put("/posts/999")
            .send({ title: "Updated post", content: "Content", author_id: 1 });

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Post not found");
    });

    test("deletes an existing post", async () => {
        const post = {
            id: 1,
            title: "A post",
            content: "Content",
            author_id: 1,
            published: false,
        };
        query.mockResolvedValueOnce({ rows: [post] });

        const response = await request(app).delete("/posts/1");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(post);
        expect(query).toHaveBeenCalledWith(
            expect.stringContaining("DELETE FROM posts"),
            ["1"],
        );
    });

    test("returns 404 when deleting a post that does not exist", async () => {
        query.mockResolvedValueOnce({ rows: [] });

        const response = await request(app).delete("/posts/999");

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Post not found");
    });
});
