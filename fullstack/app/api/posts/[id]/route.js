import { posts } from "../../../../data/posts";

export async function GET(request, { params }) {
    // ✅ unwrap id
    const id = Number((await params).id);

    const post = posts.find((p) => p.id === id);

    if (!post) {
        return new Response(JSON.stringify({ message: "Post not found" }), { status: 404 });
    }

    return new Response(JSON.stringify(post), { status: 200 });
}
