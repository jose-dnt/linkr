import 'server-only';

import { authLogin } from '@/services/auth.server';
import { newSession } from '@/lib/sessions';

export async function POST(
    req: Request
) {

    const { username, password } = await req.json();

    const user = await authLogin(username, password);

    if (!user) return null;

    await newSession(user.id);

    return Response.json(user);

};