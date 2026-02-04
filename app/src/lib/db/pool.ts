import 'server-only';

import { Pool } from 'pg';

const config = {
    host: 'db',
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    port: Number(process.env.POSTGRES_PORT)
}

const pool = new Pool(config);

export default pool;