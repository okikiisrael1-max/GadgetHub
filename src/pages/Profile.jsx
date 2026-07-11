import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, admin, logout } = useAuth();

  if (!user) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <h1 className="text-3xl font-semibold text-slate-900">Please sign in</h1>
        <p className="mt-3 text-slate-600">Your profile will appear here after login.</p>
        <div className="mt-6 flex justify-center gap-4">
          <Link to="/login" className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white">Login</Link>
          <Link to="/signup" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">Create account</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Account</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Hello, {user.displayName || "there"}</h1>
            <p className="mt-3 text-slate-600">{user.email}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Role</p>
            <p>{admin ? "Administrator" : "Customer"}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Profile overview</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>• Manage your account details</li>
              <li>• Track your latest orders</li>
              <li>• Access admin tools when authorized</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900">Quick actions</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {admin ? (
                <Link to="/dashboard" className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white">Open dashboard</Link>
              ) : null}
              <Link to="/products" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Shop gadgets</Link>
              <button onClick={() => void logout()} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Logout</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;