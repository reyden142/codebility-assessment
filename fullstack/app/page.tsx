import Link from "next/link";
import { posts } from "../data/posts";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>My Blog</h1>

      <div className={styles.posts}>
        {posts.map((post) => (
          <div key={post.id} className={styles.card}>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>

            <Link href={`/posts/${post.id}`} className={styles.readMore}>
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}