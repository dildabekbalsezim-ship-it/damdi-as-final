
CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(30) NOT NULL,
    time INTEGER NOT NULL CHECK (time BETWEEN 1 AND 300),
    level VARCHAR(20) NOT NULL,
    image TEXT NOT NULL,
    text TEXT NOT NULL,
    link TEXT DEFAULT ''
);

CREATE TABLE submissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(30) NOT NULL,
    time INTEGER NOT NULL CHECK (time BETWEEN 1 AND 300),
    ingredients TEXT NOT NULL,
    instructions TEXT NOT NULL,
    author VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
