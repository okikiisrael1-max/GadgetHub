
import { Link } from "react-router-dom";

const footerSections = [
  {
    title: "Shop",
    links: [
      { label: "Products", to: "/products" },
      { label: "New Arrivals", to: "/products" },
      { label: "Best Sellers", to: "/products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/contact" },
      { label: "Contact", to: "/contact" },
      { label: "Profile", to: "/profile" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", to: "/login" },
      { label: "Create Account", to: "/signup" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-lg font-semibold text-white">
              G
            </span>
            <div>
              <p className="text-lg font-semibold text-white">GadgetHub</p>
              <p className="text-sm text-slate-400">Premium gadgets for modern life</p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            Discover innovative accessories, everyday essentials, and smart devices designed to make your routine smoother.
          </p>
        </div>

        {footerSections.map((section) => (
          <div key={section.title}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              {section.title}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="transition hover:text-emerald-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 GadgetHub. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="mailto:support@gadgethub.com" className="transition hover:text-emerald-400">
              support@gadgethub.com
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-emerald-400">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;