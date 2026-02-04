import 'server-only';

import bcrypt from 'bcrypt';
import { addUser, findUserByUsername } from './users.server';
import { User } from '@/types';

const SALT_ROUNDS = 10;

export async function authRegister(username: string, password: string): Promise<User | null> {

    const exists = await findUserByUsername(username);
    if (exists) return null;

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await addUser(username, hashedPassword);
    if (!user) return null;

    return {id: user.id, username};

};

export async function authLogin(username: string, password: string): Promise<User | null> {
    
    const user = await findUserByUsername(username);
    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) return null;

    return {id: user.id, username};

}