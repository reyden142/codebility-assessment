import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./PostPage.module.css";

async function getPost(id: string) {
    // Use absolute URL for server fetch
    const res = await fetch(`http://localhost:3000/api/posts/${id}`, {
        cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
}

type Params = {
    id: string;
};

export default async function PostPage({ params }: { params: Params }) {
    const { id } = await params; // ✅ id is now typed as string

    const post = await getPost(id);

    if (!post) notFound();

    return (
        <main className={styles.container}>
            <Link href="/" className={styles.backLink}>← Back to Home</Link>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.date}>{post.date}</p>
            <article className={styles.content}>{post.content}</article>
        </main>
    );
}

