// validation functions for email, name, and country for the authors table

export function isValidEmail(email) {
    if (email === undefined || email === null || email === "") {
        return "Email is required";
    }
    if (typeof email !== "string") {
        return "Email must be a string";
    }
    if (email.length > 255) {
        return "Email must be at most 255 characters";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return "Invalid email format";
    }
    return null;
}

export const isEmailValid = isValidEmail;

export function isvalidName(name) {
    if (!name) {
        return "Name is required";
    }
    if (typeof name !== "string") {
        return "Name must be a string";
    }
    if (name.trim().length == 0) {
        return "Name cannot be empty";
    }
    if (name.trim().length < 2 || name.trim().length > 100) {
        return "Name must be between 3 and 100 characters";
    }
    return null;
}

export function iscountryValid(country) {
    if (!country) {
        return "Country is required";
    }
    if (typeof country !== "string") {
        return "Country must be a string";
    }
    if (country.trim().length == 0) {
        return "Country cannot be empty";
    }
    if (country.trim().length > 100) {
        return "Country must be at most 100 characters";
    }
    return null;
}

// validation for title and content for the posts table

export function istitleValid(title) {
    if (!title) {
        return "Title is required";
    }
    if (typeof title !== "string") {
        return "Title must be a string";
    }
    if (title.trim().length == 0) {
        return "Title cannot be empty";
    }
    if (title.trim().length > 255) {
        return "Title must be at most 255 characters";
    }
    return null;
}

export function iscontentValid(content) {
    if (!content) {
        return "Content is required";
    }
    if (typeof content !== "string") {
        return "Content must be a string";
    }
    if (content.trim().length == 0) {
        return "Content cannot be empty";
    }
    return null;
}

export function isauthorIdValid(authorId) {
    if (authorId === undefined || authorId === null || authorId === "") {
        return "Author ID is required";
    }
    if (typeof authorId !== "string" && typeof authorId !== "number") {
        return "Author ID must be a positive integer";
    }
    const numericId = Number(authorId);
    if (!Number.isInteger(numericId) || numericId < 1 || numericId > 2147483647) {
        return "Author ID must be a positive integer";
    }
    return null;
}

export function isValidId(id) {
    if (typeof id !== "string" || !/^\d+$/.test(id)) {
        return "ID must be a positive integer";
    }
    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId) || numericId < 1 || numericId > 2147483647) {
        return "ID must be a positive integer";
    }
    return null;
}

