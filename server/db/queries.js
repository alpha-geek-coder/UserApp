import { pool } from './pool.js';

export async function getAllUsernames() {
    const { rows } = await pool.query('SELECT * FROM usernames');
    return rows;
}

export async function insertUsername(username) {
    await pool.query('INSERT INTO usernames (username) VALUES ($1)', [username]);
}

export async function getUserById(userId) {
    const { rows } = await pool.query('SELECT * FROM usernames WHERE id = $1', [userId]);
    console.log('get by id', userId, rows)
    return rows[0];
}