CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO todos (title) VALUES
    ('Next.js の仕組みを理解する'),
    ('TypeScript の型を学ぶ'),
    ('API Route を作ってみる');
