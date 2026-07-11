import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { openWhatsAppOrder } from "../utils/whatsapp";
import { formatPrice, subscribeToProducts } from "../services/products";

const categories = ["All", "Audio", "Phones", "Cameras", "Laptops", "Gaming", "Wearables"];

const getCategory = (product) => {
  const name = product.name.toLowerCase();

  if (name.includes("earphone") || name.includes("headphone") || name.includes("airbud")) return "Audio";
  if (name.includes("s23") || name.includes("galaxy")) return "Phones";
  if (name.includes("canon") || name.includes("camera")) return "Cameras";
  if (name.includes("macbook") || name.includes("asus") || name.includes("laptop")) return "Laptops";
  if (name.includes("playstation")) return "Gaming";
  if (name.includes("watch") || name.includes("venu")) return "Wearables";

  return "All";
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const unsubscribe = subscribeToProducts((items) => {
      setProducts(items);
    });

    return () => unsubscribe();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || getCategory(product) === activeCategory;
      const searchText = search.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Browse gadgets</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Discover devices built for everyday brilliance.
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-600">
                Search across premium tech, compare features, and find the right gadget for work, play, and travel.
              </p>
            </div>

            <div className="w-full max-w-xl">
              <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="search-products">
                Search products
              </label>
              <input
                id="search-products"
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Try headphones, camera, laptop..."
                className="w-full rounded-full border border-slate-300 px-4 py-3 text-sm outline-none ring-0 transition focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <img src={product.imageUrl || "/vite.svg"} alt={product.name} className="h-52 w-full object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-slate-900">{product.name}</h2>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-sm font-medium text-amber-700">
                    ★ {product.rating}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-lg font-semibold text-slate-900">{formatPrice(product.price)}</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openWhatsAppOrder(product)}
                      className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                      Order via WhatsApp
                    </button>
                    <Link to={`/products/${product.id}`} className="text-sm font-semibold text-slate-700 hover:text-emerald-700">
                      View details
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
            No products match your search yet. Try a broader keyword.
          </div>
        )}
      </section>
    </main>
  );
};

export default Products;