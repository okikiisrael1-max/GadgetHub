import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { deleteProduct, formatPrice, subscribeToProducts } from "../../services/products";

const DashBoard = () => {
  const { admin } = useAuth();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToProducts((items) => {
      setProducts(items);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (productId) => {
    const confirmed = window.confirm("Delete this product from the store?");
    if (!confirmed) return;

    try {
      await deleteProduct(productId);
    } catch (error) {
      window.alert(error.message || "Unable to delete product.");
    }
  };

  if (!admin) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <h1 className="text-3xl font-semibold text-slate-900">Access denied</h1>
        <p className="mt-3 text-slate-600">Only users with admin access can view this page.</p>
        <Link to="/profile" className="mt-6 inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white">
          Back to profile
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Admin panel</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Dashboard</h1>
            <p className="mt-3 text-slate-600">Manage product uploads and keep the store up to date.</p>
          </div>
          <Link to="/upload" className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white">
            Upload product
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-6">
            <p className="text-sm font-semibold text-slate-500">Products</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{products.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <p className="text-sm font-semibold text-slate-500">Orders</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">0</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <p className="text-sm font-semibold text-slate-500">Customers</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">0</p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
            Manage products
          </div>
          <div className="divide-y divide-slate-200">
            {products.length === 0 ? (
              <div className="px-4 py-6 text-sm text-slate-500">No products yet. Upload your first one to get started.</div>
            ) : (
              products.map((product) => (
                <div key={product.id} className="flex flex-col gap-3 px-4 py-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{product.name}</p>
                    <p className="text-slate-500">{product.category}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-semibold text-slate-900">{formatPrice(product.price)}</p>
                    <Link to={`/upload/${product.id}`} className="rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600">
                      Edit
                    </Link>
                    <button onClick={() => void handleDelete(product.id)} className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-red-600 transition hover:bg-red-50">
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default DashBoard;