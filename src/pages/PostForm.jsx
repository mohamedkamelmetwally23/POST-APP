import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function PostForm({ user }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  const currentUser = user || JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
  });

  const [loading, setLoading] = useState(isEditMode);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleImageUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData({
        ...formData,
        imageUrl: reader.result,
      });
    };

    reader.readAsDataURL(file);
  }

  async function getPostById() {
    try {
      const response = await axios.get(`http://localhost:5000/posts/${id}`);

      const post = response.data;

      if (currentUser && post.authorEmail !== currentUser.email) {
        toast.error("You can only edit your own posts");
        navigate("/");
        return;
      }

      setFormData({
        title: post.title,
        description: post.description,
        imageUrl: post.imageUrl,
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to load post");
      navigate("/");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!currentUser) {
      toast.error("You must login first");
      navigate("/auth");
      return;
    }

    if (!formData.title || !formData.description || !formData.imageUrl) {
      toast.error("Please fill all fields");
      return;
    }

    const postData = {
      title: formData.title,
      description: formData.description,
      imageUrl: formData.imageUrl,
      author: currentUser.name || currentUser.userName || currentUser.email,
      authorEmail: currentUser.email,
    };

    try {
      if (isEditMode) {
        await axios.put(`http://localhost:5000/posts/${id}`, postData);
        toast.success("Post updated successfully");
      } else {
        await axios.post("http://localhost:5000/posts", postData);
        toast.success("Post created successfully");
      }

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(
        isEditMode
          ? "Something went wrong while updating the post"
          : "Something went wrong while creating the post"
      );
    }
  }

  useEffect(() => {
    if (isEditMode) {
      getPostById();
    }
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="rounded-2xl bg-white p-8 text-gray-600 shadow-sm ring-1 ring-gray-200">
          Loading post...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-gray-50 to-indigo-100 px-4 py-10">
      <section className="mx-auto max-w-2xl">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            Back to posts
          </button>

          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            {isEditMode ? "Edit Post" : "Create New Post"}
          </h1>

          <p className="mt-2 text-gray-600">
            {isEditMode
              ? "Update your post details below."
              : "Add a title, description, and image for your new post."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-gray-200"
        >
          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter post title"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write post description"
                rows="5"
                className="w-full resize-none rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Image URL
              </label>

              <input
                type="text"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Or Upload Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {formData.imageUrl && (
              <div>
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Image Preview
                </p>

                <img
                  src={formData.imageUrl}
                  alt="Preview"
                  className="h-64 w-full rounded-xl object-cover ring-1 ring-gray-200"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              {isEditMode ? "Update Post" : "Save Post"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}