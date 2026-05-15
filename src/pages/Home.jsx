import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Home({ user }) {
  const currentUser = user || JSON.parse(localStorage.getItem("user"));

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletePostId, setDeletePostId] = useState(null);

  async function getPosts() {
    try {
      const response = await axios.get("http://localhost:5000/posts");
      setPosts(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    try {
      await axios.delete(`http://localhost:5000/posts/${deletePostId}`);

      setPosts(posts.filter((post) => post.id !== deletePostId));

      toast.success("Post deleted successfully");

      setDeletePostId(null);
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete post");
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
              Posts App
            </p>

            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Welcome
              {currentUser
                ? `, ${currentUser.name || currentUser.userName}`
                : ""}
              !
            </h1>

            <p className="mt-2 max-w-2xl text-gray-600">
              Browse posts from different authors, or create your own post after
              logging in.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center text-gray-500">
            Loading posts...
          </div>
        ) : posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const isOwner =
                currentUser && currentUser.email === post.authorEmail;

              return (
                <article
                  key={post.id}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      src={post.imageUrl}
                      alt={post.title}
                    />
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        By {post.author}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {post.description}
                    </p>

                    {isOwner && (
                      <div className="mt-5 flex gap-3">
                        <Link
                          to={`/edit-post/${post.id}`}
                          className="flex-1 rounded-xl bg-amber-500 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-amber-600"
                        >
                          Edit
                        </Link>

                        <button
                          type="button"
                          onClick={() => setDeletePostId(post.id)}
                          className="flex-1 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No posts available
            </h2>

            <p className="mt-2 text-gray-500">
              There are no posts yet. Please check back later.
            </p>

            {currentUser && (
              <Link
                to="/create-post"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Create your first post
              </Link>
            )}
          </div>
        )}

        {currentUser && (
          <Link
            to="/create-post"
            className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-3xl font-light text-white shadow-lg transition hover:bg-blue-700"
          >
            +
          </Link>
        )}
      </section>

      {deletePostId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <span className="text-2xl font-bold">!</span>
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Delete this post?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              This action cannot be undone. The post will be permanently removed
              from the list.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeletePostId(null)}
                className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}