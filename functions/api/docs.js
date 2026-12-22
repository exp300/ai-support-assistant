import { DOCS } from "../../docs.js";
export const onRequestGet = () => new Response(DOCS, { headers: { "content-type": "text/plain; charset=utf-8" } });
