import type { PostProps } from "../types/PostProps";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "https://jsonplaceholder.typicode.com";

export async function getPosts(): Promise<PostProps[]> {
  const response = await fetch(`${API_BASE_URL}/posts?_limit=5`);

  if (!response.ok) {
    throw new Error("تعذر جلب المنشورات من API.");
  }

  return (await response.json()) as PostProps[];
}
