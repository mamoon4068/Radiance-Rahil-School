
import { useState } from "react";
import { UploadCloud } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

export default function MediaUploader({ token }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [uploadedMedia, setUploadedMedia] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a file.");
      return;
    }

    if (!token) {
      setMessage("Please login as admin.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(`${API_URL}/api/media`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setUploadedMedia(data.media);
      setMessage("Upload successful!");
      setFile(null);
      setTitle("");
      e.target.reset();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="leading-[1.15] mb-5 text-2xl font-bold text-[#102C50]">
        Upload School Media
      </h2>

      <form onSubmit={handleUpload} className="space-y-4">
        <input
          type="text"
          placeholder="Photo or video title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
        />

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
          onChange={(e) => {
            setFile(e.target.files?.[0] || null);
          }}
          className="w-full rounded-lg border border-gray-300 p-3"
        />

        <button
          disabled={loading}
          type="submit"
          className="text-sm flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#102C50] px-3 py-2 font-semibold text-white transition hover:bg-[#3975F6] disabled:opacity-50"
        >
          <UploadCloud size={20} />
          {loading ? "Uploading..." : "Upload to Cloudinary"}
        </button>
      </form>

      {message && (
        <p role="status" className="leading-[1.35] mt-4 text-sm text-gray-700">
          {message}
        </p>
      )}

      {uploadedMedia && (
        <div className="mt-6">
          {uploadedMedia.resourceType === "image" ? (
            <img
              src={uploadedMedia.url}
              alt={uploadedMedia.title}
              className="w-full rounded-lg object-cover"
            />
          ) : (
            <video
              src={uploadedMedia.url}
              controls
              className="w-full rounded-lg"
            />
          )}
        </div>
      )}
    </section>
  );
}
