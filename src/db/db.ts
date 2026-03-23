import {type Database} from 'better-sqlite3';
import sqlite3 from 'better-sqlite3';

const path = process.env['NODE_ENV'] === 'test' ? ':memory:' : 'src/db/data.db';

const db: Database = sqlite3(path)

db.exec(`
    CREATE TABLE IF NOT EXISTS record(
        key INTEGER PRIMARY KEY,
        source TEXT,
        destination TEXT,
        amount REAL,
        createdAt TEXT
        updatedAt TEXT
    ) STRICT
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS balance(
        key INTEGER PRIMARY KEY,
        account TEXT,
        balance REAL,
        createdAt TEXT
        updatedAt TEXT
    ) STRICT
`);

export default db;
