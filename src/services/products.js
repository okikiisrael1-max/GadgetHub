import { collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export const formatPrice = (value) => {
  const safeValue = Number(value ?? 0);
  if (!Number.isFinite(safeValue)) return "₦0";
  return `₦${safeValue.toLocaleString("en-NG")}`;
};

const normalizeProduct = (docSnapshot) => {
  const data = docSnapshot.data() || {};

  return {
    id: docSnapshot.id,
    name: data.name || "Untitled product",
    description: data.description || "A premium gadget from GadgetHub.",
    price: data.price ?? 0,
    priceText: formatPrice(data.price ?? 0),
    category: data.category || "General",
    imageUrl: data.imageUrl || "",
    rating: data.rating ?? 4.5,
    createdAt: data.createdAt,
    createdBy: data.createdBy || "",
  };
};

export const subscribeToProducts = (callback, maxResults = null) => {
  const productsRef = collection(db, "products");
  const constraints = [orderBy("createdAt", "desc")];

  if (maxResults) {
    constraints.push(limit(maxResults));
  }

  const q = query(productsRef, ...constraints);

  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map(normalizeProduct));
  });
};

export const subscribeToProductById = (productId, callback) => {
  const productRef = doc(db, "products", productId);

  return onSnapshot(productRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback(null);
      return;
    }

    callback(normalizeProduct(snapshot));
  });
};

export const deleteProduct = async (productId) => {
  if (!productId) {
    throw new Error("Missing product id.");
  }

  await deleteDoc(doc(db, "products", productId));
};

export const updateProduct = async (productId, data) => {
  if (!productId) {
    throw new Error("Missing product id.");
  }

  await updateDoc(doc(db, "products", productId), data);
};
