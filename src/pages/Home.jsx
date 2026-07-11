import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { subscribeToProducts, formatPrice } from "../services/products";


const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToProducts((products) => {
      setFeaturedProducts(products.slice(0, 6));
    }, 6);

    return () => unsubscribe();
  }, []);

  return (
    <main className="bg-slate-50">
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 py-6 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <span className="mb-4 inline-flex w-fit rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
            New season • Smart gadgets
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Upgrade your everyday with premium gadgets.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            From immersive audio to powerful laptops, explore devices that blend design, performance, and convenience.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"
            >
              Shop Now
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600"
            >
              Contact Us
            </Link>
          </div>
        </div>

        
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Trending Now</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Featured gadgets</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
            View all →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <img src={product.imageUrl || "/vite.svg"} alt={product.name} className="h-52 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-sm font-medium text-amber-700">
                    ★ {product.rating}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-lg font-semibold text-slate-900">{formatPrice(product.price)}</span>
                  <Link to={`/products/${product.id}`} className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
                    See details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;