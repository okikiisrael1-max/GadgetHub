import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { addDoc, collection, doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase/config";

const UploadProduct = () => {
  const { admin, user } = useAuth();
  const { productId } = useParams();
  const isEditing = Boolean(productId);
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "" });
  const [image, setImage] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!productId) {
      return;
    }

    const loadProduct = async () => {
      try {
        const snapshot = await getDoc(doc(db, "products", productId));
        if (!snapshot.exists()) {
          setMessage("Product not found.");
          return;
        }

        const data = snapshot.data();
        setForm({
          name: data.name || "",
          description: data.description || "",
          price: data.price?.toString() || "",
          category: data.category || "",
        });
        setExistingImageUrl(data.imageUrl || "");
      } catch (error) {
        setMessage(error.message || "Unable to load the product.");
      }
    };

    void loadProduct();
  }, [productId]);

  if (!admin) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <h1 className="text-3xl font-semibold text-slate-900">Access denied</h1>
        <p className="mt-3 text-slate-600">Only administrators can upload products.</p>
        <Link to="/dashboard" className="mt-6 inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white">
          Back to dashboard
        </Link>
      </main>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!admin || !user) {
      setMessage("Only admins can upload products.");
      return;
    }

    setUploading(true);
    setMessage("");

    try {
      let imageUrl = existingImageUrl;

      if (image) {
        const cloudName = "cxnxgjxr";
        const unsignedPreset = "ml_default";
        const formData = new FormData();
        formData.append("file", image);
        formData.append("upload_preset", unsignedPreset);

        const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        if (!response.ok || !data.secure_url) {
          throw new Error(data.error?.message || "Image upload failed");
        }
        imageUrl = data.secure_url;
      }

      if (isEditing && productId) {
        await updateDoc(doc(db, "products", productId), {
          name: form.name,
          description: form.description,
          price: Number(form.price),
          category: form.category,
          imageUrl,
          updatedAt: serverTimestamp(),
        });
        setMessage("Product updated successfully.");
      } else {
        await addDoc(collection(db, "products"), {
          name: form.name,
          description: form.description,
          price: Number(form.price),
          category: form.category,
          imageUrl,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
        });

        setMessage("Product uploaded successfully.");
        setForm({ name: "", description: "", price: "", category: "" });
        setImage(null);
        setExistingImageUrl("");
      }
    } catch (error) {
      setMessage(error.message || "Unable to upload product.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Admin tools</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">{isEditing ? "Edit product" : "Upload a new product"}</h1>
        <p className="mt-3 text-slate-600">{isEditing ? "Update the product details and image below." : "Upload product details and images to Firestore and Cloudinary. Prices are stored in Naira."}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="name">Product name</label>
            <input id="name" type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="image">Product image</label>
            <input id="image" type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0] || null)} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="description">Description</label>
            <textarea id="description" rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="price">Price (₦)</label>
              <input id="price" type="number" min="0" step="100" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="category">Category</label>
              <input id="category" type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500" />
            </div>
          </div>

          {message ? <p className={`rounded-2xl p-3 text-sm ${message.includes("success") ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>{message}</p> : null}

          <button type="submit" disabled={uploading} className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70">
            {uploading ? (isEditing ? "Updating..." : "Uploading...") : isEditing ? "Update product" : "Save product"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default UploadProduct;