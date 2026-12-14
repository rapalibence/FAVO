import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

const enabled = process.env.NODE_ENV !== "production" || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);
const handler = makeRouteHandler({ config });
const notFound = () => new Response("Not found", { status: 404 });

export const GET = enabled ? handler.GET : notFound;
export const POST = enabled ? handler.POST : notFound;
