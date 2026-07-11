import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { openWhatsAppOrder } from "../utils/whatsapp";
import { formatPrice, subscribeToProductById } from "../services/products";

const ProductDetails = () => {
  const { _id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToProductById(_id, (item) => {
      setProduct(item);
    });

    return () => unsubscribe();
  }, [_id]);

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <h1 className="text-3xl font-semibold text-slate-900">Product not found</h1>
        <p className="mt-3 text-slate-600">The product you are looking for is unavailable.</p>
        <Link to="/products" className="mt-6 inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white">
          Back to products
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Link to="/products" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          ← Back to products
        </Link>

        <div className="mt-8 grid gap-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
          <div className="overflow-hidden rounded-3xl bg-slate-100">
            <img src={product.imageUrl || "/vite.svg"} alt={product.name} className="h-full w-full object-cover" />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Featured product</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">{product.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">
                ★ {product.rating}
              </span>
              <span className="text-3xl font-semibold text-slate-900">{formatPrice(product.price)}</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openWhatsAppOrder(product)}
                className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
              >
                Order via WhatsApp
              </button>
              <Link to="/contact" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600">
                Ask a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetails;