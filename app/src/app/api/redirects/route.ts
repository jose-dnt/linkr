import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { addRedirect } from "@/services/redirects.server"

import { ApiError } from "@/lib/errors";

export function validatePublicUrl(input: string): string {
    let url = input.trim();

    if (!/^https?:\/\//i.test(url)) {
        url = `https://${url}`;
    }

    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        throw new ApiError(400, "INVALID_URL");
    }

    if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new ApiError(400, "INVALID_PROTOCOL");
    }

    const host = parsed.hostname.toLowerCase();

    if (
        host === "localhost" ||
        /^\d{1,3}(\.\d{1,3}){3}$/.test(host) ||
        !host.includes(".") ||
        host.startsWith(".") ||
        host.endsWith(".") ||
        host.split(".").some(p => p.length === 0)
    ) {
        throw new ApiError(400, "INVALID_DOMAIN");
    }

    return parsed.toString();
}


export async function POST(req: Request) {

    const user = await getCurrentUser();

    if (!user) return null

    const { name, link } = await req.json();

    try {

        const normalizedLink = validatePublicUrl(link);

        const redirect = await addRedirect(user.id, name, normalizedLink);

        return Response.json(redirect);

    } catch (err: any) {

        if (err.code === "23505") {
            return Response.json({status: 409});
        }

        return Response.json({status: 400})

    }
}