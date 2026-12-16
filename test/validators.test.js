import { describe, test, expect } from 'vitest';
import { isEmailValid, isvalidName, iscountryValid, istitleValid, iscontentValid, isauthorIdValid, isValidId } from '../src/utils/validators.js';

// Test cases for the validation functions
// validation for email 
describe("isEmailValid", () => {
  test('isEmailValid should return null for valid email', () => {
    expect(isEmailValid('test@example.com')).toBeNull();
  });

    test('isEmailValid should return error message for invalid email', () => {
      expect(isEmailValid("textexample.com")).toContain('Invalid email format');
    });

    test('isEmailValid should return error message for empty email', () => {
      expect(isEmailValid("")).toContain('Email is required');
    });

    test('isEmailValid should return error message for null email', () => {
      expect(isEmailValid(null)).toContain('Email is required');
    });

    test('isEmailValid should return error message for undefined email', () => {
        expect(isEmailValid(undefined)).toContain('Email is required');
    });

    test('isEmailValid should reject non-string values', () => {
      expect(isEmailValid(123)).toContain('Email must be a string');
    });

});

// validation for name

describe("isvalidName", () => {
    test('isvalidName should return null for valid name', () => {
        expect(isvalidName('John Doe')).toBeNull();
    });

    test('isvalidName should return error message for empty name', () => {
        expect(isvalidName("")).toContain('Name is required');
    });

    test('isvalidName should return error message for null name', () => {
        expect(isvalidName(null)).toContain('Name is required');
    }); 

    test('isvalidName should return error message for undefined name', () => {
        expect(isvalidName(undefined)).toContain('Name is required');
    });

    test('isvalidName should return error message for name with less than 2 characters', () => {
        expect(isvalidName("A")).toContain('Name must be between 3 and 100 characters');
    });

    test('isvalidName should return error message for name with more than 100 characters', () => {
        const longName = 'A'.repeat(101);
        expect(isvalidName(longName)).toContain('Name must be between 3 and 100 characters');
    });

    test('isvalidName should return error message for name that is not a string', () => {
        expect(isvalidName(123)).toContain('Name must be a string');
    });

});    

// validation for country

describe("iscountryValid", () => {
    test('iscountryValid should return null for valid country', () => {
        expect(iscountryValid('USA')).toBeNull();
    });

    test('iscountryValid should return error message for empty country', () => {
        expect(iscountryValid("")).toContain('Country is required');
    });

    test('iscountryValid should return error message for null country', () => {
        expect(iscountryValid(null)).toContain('Country is required');
    });

     test('iscountryValid should return error message for name that is not a string', () => {
        expect(iscountryValid(123)).toContain('Country must be a string');
    });

});

// validation for posts table 

// validation for title

describe("istitleValid", () => {
    test('istitleValid should return null for valid title', () => {
        expect(istitleValid('My Title')).toBeNull();
    });

    test('istitleValid should return error message for empty title', () => {
        expect(istitleValid("")).toContain('Title is required');
    });

    test('istitleValid should return error message for null title', () => {
        expect(istitleValid(null)).toContain('Title is required');
    });

    test('istitleValid should return error message for name that is not a string', () => {
        expect(istitleValid(123)).toContain('Title must be a string');
    });

});

// validation for content

describe("iscontentValid", () => {
    test('iscontentValid should return null for valid content', () => {
        expect(iscontentValid('This is the content.')).toBeNull();
    }); 

    test('iscontentValid should return error message for empty content', () => {
        expect(iscontentValid("")).toContain('Content is required');
    });

    test('iscontentValid should return error message for null content', () => {
        expect(iscontentValid(null)).toContain('Content is required');
    });     

    test('iscontentValid should return error message for name that is not a string', () => {
        expect(iscontentValid(123)).toContain('Content must be a string');
    });
     
});

// validation for author_id

describe("isauthorIdValid", () => {
    test('isauthorIdValid should return null for valid author ID', () => {
        expect(isauthorIdValid('1')).toBeNull();
        expect(isauthorIdValid(1)).toBeNull();
    });
    test('isauthorIdValid should return error message for empty author ID', () => {
        expect(isauthorIdValid("")).toContain('Author ID is required');
    });
    test('isauthorIdValid should reject non-positive integers', () => {
        expect(isauthorIdValid(0)).toContain('positive integer');
        expect(isauthorIdValid(1.5)).toContain('positive integer');
    });
});

describe("isValidId", () => {
    test('isValidId should accept positive integer route IDs', () => {
        expect(isValidId('1')).toBeNull();
    });

    test('isValidId should reject invalid route IDs', () => {
        expect(isValidId('0')).toContain('positive integer');
        expect(isValidId('abc')).toContain('positive integer');
    });
});