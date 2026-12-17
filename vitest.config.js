import dotenv from 'dotenv';
import { defineConfig } from 'vitest/config';

const testEnv = dotenv.config({ path: '.env.test' });
if (testEnv.error && testEnv.error.code !== 'ENOENT') {
    throw testEnv.error;
}

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error('DATABASE_URL is required for tests. Configure it in .env.test.');
}

let database;
try {
    database = new URL(databaseUrl);
} catch {
    throw new Error('DATABASE_URL in .env.test must be a valid PostgreSQL URL.');
}

const databaseName = decodeURIComponent(database.pathname.slice(1));
if (!['postgres:', 'postgresql:'].includes(database.protocol) || !databaseName.toLowerCase().endsWith('_test')) {
    throw new Error('Tests require a PostgreSQL database whose name ends with "_test".');
}

export default defineConfig({
    test: {
        globals: true,
        environment: 'node',
        fileParallelism: false,
    },
});