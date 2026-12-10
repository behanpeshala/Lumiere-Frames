
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Category = {
  id: string;
  name: string;
};

type Photo = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  storage_path: string;
  category_id: string;
  is_featured: boolean;
  is_published: boolean;
  categories?: { name: string } | null;
};

export default function PhotoManager() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(true);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function initialize() {
      const { data: { user }, error } =
        await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/admin/login");
        return;
      }

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

      if (profileError || profile?.role !== "admin") {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      await loadCategories();
      await loadPhotos();
      setLoading(false);
    }

    initialize();
  }, [supabase, router]);

  async function loadCategories() {
    const { data, error } = await supabase
      .from("categories")
      .select("id, name")
      .eq("is_active", true)
      .order("name");

    if (error) {
      setMessage("Unable to load categories: " + error.message);
      return;
    }

    setCategories(data || []);

    if (data?.length) {
      setCategoryId(data[0].id);
    }
  }

  async function loadPhotos() {
    const { data, error } = await supabase
      .from("photos")
      .select(`
        id,
        title,
        description,
        image_url,
        storage_path,
        category_id,
        is_featured,
        is_published,
        categories ( name )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Unable to load photos: " + error.message);
      return;
    }

    setPhotos((data || []) as unknown as Photo[]);
  }

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!file) {
      setMessage("Please select a photograph.");
      return;
    }

    if (!title.trim() || !categoryId) {
      setMessage("Please enter a title and select a category.");
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Only JPEG, PNG and WebP images are allowed.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("Image size must be less than 10 MB.");
      return;
    }

    setUploading(true);

    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const storagePath = `${crypto.randomUUID()}.${extension}`;

    try {
      const { error: uploadError } = await supabase.storage
        .from("portfolio-photos")
        .upload(storagePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicData } = supabase.storage
        .from("portfolio-photos")
        .getPublicUrl(storagePath);

      const { error: insertError } = await supabase
        .from("photos")
        .insert({
          title: title.trim(),
          description: description.trim() || null,
          image_url: publicData.publicUrl,
          storage_path: storagePath,
          category_id: categoryId,
          is_featured: featured,
          is_published: published,
        });

      if (insertError) {
        await supabase.storage
          .from("portfolio-photos")
          .remove([storagePath]);

        throw insertError;
      }

      setMessage("Photograph uploaded successfully!");

      setTitle("");
      setDescription("");
      setFile(null);
      setFeatured(false);
      setPublished(true);

      const input = document.getElementById(
        "photo-file"
      ) as HTMLInputElement | null;

      if (input) input.value = "";

      await loadPhotos();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown error";

      setMessage("Upload failed: " + message);
    } finally {
      setUploading(false);
    }
  }

  async function togglePublished(photo: Photo) {
    const { error } = await supabase
      .from("photos")
      .update({ is_published: !photo.is_published })
      .eq("id", photo.id);

    if (error) {
      setMessage("Update failed: " + error.message);
      return;
    }

    await loadPhotos();
  }

  async function toggleFeatured(photo: Photo) {
    const { error } = await supabase
      .from("photos")
      .update({ is_featured: !photo.is_featured })
      .eq("id", photo.id);

    if (error) {
      setMessage("Update failed: " + error.message);
      return;
    }

    await loadPhotos();
  }

  async function deletePhoto(photo: Photo) {
    const confirmed = window.confirm(
      `Delete "${photo.title}" permanently?`
    );

    if (!confirmed) return;

    const { error: storageError } = await supabase.storage
      .from("portfolio-photos")
      .remove([photo.storage_path]);

    if (storageError) {
      setMessage("Storage delete failed: " + storageError.message);
      return;
    }

    const { error } = await supabase
      .from("photos")
      .delete()
      .eq("id", photo.id);

    if (error) {
      setMessage("Database delete failed: " + error.message);
      return;
    }

    setMessage("Photograph deleted.");
    await loadPhotos();
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center text-[#c5a572]">
        Checking admin access...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white px-5 py-10">
      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => router.push("/admin/dashboard")}
          className="text-sm text-[#c5a572] mb-8 hover:text-white"
        >
          ← Back to Dashboard
        </button>

        <p className="text-[#c5a572] text-sm tracking-[0.25em]">
          LUMIERE FRAMES
        </p>

        <h1 className="text-3xl font-light mt-3 mb-10">
          Photo Manager
        </h1>

        <form
          onSubmit={handleUpload}
          className="bg-[#111] border border-white/10 p-6 md:p-8 space-y-5"
        >
          <h2 className="text-xl mb-5">Upload New Photograph</h2>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Photograph
            </label>

            <input
              id="photo-file"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-400 file:mr-4 file:rounded file:border-0 file:bg-[#c5a572] file:px-4 file:py-2 file:text-black"
            />

            <p className="text-xs text-gray-500 mt-2">
              JPEG, PNG or WebP · Maximum 10 MB
            </p>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Photo Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter photo title"
              className="w-full bg-[#090909] border border-white/10 p-3 outline-none focus:border-[#c5a572]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a short description..."
              rows={3}
              className="w-full bg-[#090909] border border-white/10 p-3 outline-none focus:border-[#c5a572]"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Category
            </label>

            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full bg-[#090909] border border-white/10 p-3 outline-none"
              required
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-3 text-sm text-gray-300">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="accent-[#c5a572]"
            />
            Featured photograph
          </label>

          <label className="flex items-center gap-3 text-sm text-gray-300">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="accent-[#c5a572]"
            />
            Publish immediately
          </label>

          <button
            type="submit"
            disabled={uploading || categories.length === 0}
            className="bg-[#c5a572] text-black px-7 py-3 text-sm tracking-wider hover:bg-white disabled:opacity-50"
          >
            {uploading ? "UPLOADING..." : "UPLOAD PHOTOGRAPH"}
          </button>

          {categories.length === 0 && (
            <p className="text-red-400 text-sm">
              No active categories found.
            </p>
          )}

          {message && (
            <p className="text-sm text-[#c5a572] break-words">
              {message}
            </p>
          )}
        </form>

        <section className="mt-14">
          <h2 className="text-2xl font-light mb-6">
            Uploaded Photographs ({photos.length})
          </h2>

          {photos.length === 0 ? (
            <p className="text-gray-500">
              No photographs uploaded yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-[#111] border border-white/10 overflow-hidden"
                >
                  <img
                    src={photo.image_url}
                    alt={photo.title}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-4">
                    <h3 className="text-lg">{photo.title}</h3>

                    <p className="text-xs text-[#c5a572] mt-1">
                      {photo.categories?.name || "Uncategorized"}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      <button
                        onClick={() => togglePublished(photo)}
                        className="text-xs border border-white/20 px-3 py-2 hover:border-[#c5a572]"
                      >
                        {photo.is_published ? "Unpublish" : "Publish"}
                      </button>

                      <button
                        onClick={() => toggleFeatured(photo)}
                        className="text-xs border border-white/20 px-3 py-2 hover:border-[#c5a572]"
                      >
                        {photo.is_featured ? "Remove Featured" : "Feature"}
                      </button>

                      <button
                        onClick={() => deletePhoto(photo)}
                        className="text-xs border border-red-500/40 text-red-400 px-3 py-2 hover:bg-red-500/10"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
