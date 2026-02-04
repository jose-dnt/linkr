import 'server-only';

import crypto from 'crypto';
import pool from '@/lib/db/pool';
import { Redirect } from '@/types';

export async function addRedirect(userId: string, name: string, link: string): Promise<Redirect> {

    const id = crypto.randomUUID();

    const { rows } = await pool.query(
        `
        INSERT INTO redirects (id, user_id, name, link) 
        VALUES ($1, $2, $3, $4)
        RETURNING *
        `, 
        [id, userId, name, link]
    );

    return rows[0] ?? null;

};

export async function findRedirectByName(name: string): Promise<Redirect> {
    
    const { rows } = await pool.query(
        `SELECT * FROM redirects WHERE name=$1`,
        [name]
    );

    return rows[0] ?? null;

};