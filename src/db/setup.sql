CREATE TABLE IF NOT EXISTS authors(
    
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    email           VARCHAR(255) UNIQUE NOT NULL,
    bio             TEXT,
    country         VARCHAR(100) NOT NULL,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS posts (
    id              SERIAL PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    content         TEXT NOT NULL,
    author_id       INTEGER NOT NULL,
    published       BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY     (author_id) REFERENCES authors(id) ON DELETE CASCADE
);

