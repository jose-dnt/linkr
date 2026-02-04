import 'server-only';

import crypto from 'crypto';
import pool from '@/lib/db/pool'


export async function addUser(username: string, password: string) {

    const userId = crypto.randomUUID();

    const { rows } = await pool.query(
        `
        INSERT INTO users (id, username, password_hash) 
        VALUES ($1, $2, $3)
        RETURNING (id, username)
        `, 
        [userId, username, password]
    )

    return rows[0] ?? null;

}

export async function findUserById(id: string) {
    
    const { rows } = await pool.query(
        `SELECT * FROM users WHERE id=$1`,
        [id]
    )

    return rows[0] ?? null;

}

export async function findUserByUsername(username: string) {
    
    const { rows } = await pool.query(
        `SELECT * FROM users WHERE username=$1`,
        [username]
    )

    return rows[0] ?? null;

}