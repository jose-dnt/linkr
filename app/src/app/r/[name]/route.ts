import { redirect } from 'next/navigation';
import { findRedirectByName } from '@/services/redirects.server';
import { Redirect } from '@/types';

export async function GET(
    _req: Request,
    context: { params: Promise<{ name: string }> }
) {

    const { name } = await context.params;

    const redirectData : Redirect = await findRedirectByName(name);

    if (!redirectData) {
        return new Response('Not found', { status: 404 });
    };

    redirect(redirectData.link);
}
