import { useEffect, useState } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

const resolveImageUrl = (imagePath) => {
  if (!imagePath) return "";
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  return `${API_BASE}/${imagePath.replace(/^\/+/, "")}`;
};

function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  const loadGallery = async () => {
    const response = await fetch(`${API_BASE}/api/gallery`);
    if (!response.ok) throw new Error("Failed to load gallery");
    return response.json();
  };

  const refreshGallery = async () => {
    const data = await loadGallery();
    setItems(data);
  };

  useEffect(() => {
    const keywords =
      "travel gallery, bike tour photos, adventure images, Leh Ladakh gallery, Spiti ride photos, travel website gallery";
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement("meta");
      keywordsMeta.setAttribute("name", "keywords");
      document.head.appendChild(keywordsMeta);
    }
    keywordsMeta.setAttribute("content", keywords);

    const bootstrapGallery = async () => {
      try {
        let data = await loadGallery();

        if (!data.length) {
          await fetch(`${API_BASE}/api/gallery/seed`, { method: "POST" });
          data = await loadGallery();
        }

        setItems(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    bootstrapGallery();
  }, []);

  const handleUpload = async (event) => {
    event.preventDefault();
    setUploadMessage("");

    if (!title.trim() || !file) {
      setUploadMessage("Title aur image file dono required hain.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("image", file);

    try {
      setUploading(true);
      const response = await fetch(`${API_BASE}/api/gallery`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      setTitle("");
      setFile(null);
      setUploadMessage("Photo upload ho gayi.");
      await refreshGallery();
    } catch (err) {
      setUploadMessage(err.message || "Upload error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white py-20 sm:py-24 px-4 sm:px-6 page-enter">
      <div className="max-w-7xl mx-auto section-enter">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4">Travel Gallery</h1>
        <p className="text-center text-gray-300 mb-10 sm:mb-12 text-sm sm:text-base">
          Live photos from backend MongoDB gallery collection
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-sm">
            Travel Photo Gallery
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-sm">
            Travel Images Gallery
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-sm">
            Travel Gallery India
          </span>
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-sm">
            Adventure Travel Gallery
          </span>
        </div>

        <form
          onSubmit={handleUpload}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-4 sm:p-6 mb-10 grid md:grid-cols-[2fr_2fr_1fr] gap-4 items-end"
        >
          <div>
            <label className="block text-sm text-gray-300 mb-2">Photo Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Mountain ride name"
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-3 text-white outline-none focus:border-orange-400"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Image File</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-3 text-white file:mr-3 file:border-0 file:bg-orange-500 file:text-white file:px-3 file:py-1 file:rounded"
            />
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold w-full md:w-auto"
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </form>

        {uploadMessage && <p className="text-center text-orange-300 mb-6">{uploadMessage}</p>}

        {loading && <p className="text-center text-gray-300">Loading photos...</p>}
        {error && <p className="text-center text-red-400">{error}</p>}

        {!loading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <div key={item._id} className="rounded-2xl overflow-hidden bg-gray-900 shadow-xl lift-hover">
                <img
                  src={resolveImageUrl(item.image)}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-5">
                  <h2 className="text-xl font-semibold text-orange-400">{item.title}</h2>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Gallery;
