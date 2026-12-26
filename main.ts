// Boost X round of 27 Dec 2026: list the quote posts handed in.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const parsed = JSON.parse(raw);
const links: string[] = Array.isArray(parsed) ? parsed : parsed.posts ?? [];
links.forEach((link, index) => console.log(`post ${index + 1}: ${link}`));
console.log(`handed in ${links.length} of 4 posts`);
