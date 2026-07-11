
const ContactPage = () => {
  const contactItems = [
    {
      title: "Phone",
      value: "+234 810 000 0000",
      detail: "Call or WhatsApp us for orders and support",
      icon: "📞",
    },
    {
      title: "Email",
      value: "hello@gadgetdemo.com",
      detail: "Send us questions, feedback, or product enquiries",
      icon: "✉️",
    },
    {
      title: "Address",
      value: "12 Victoria Island, Lagos",
      detail: "Visit our showroom or pickup point",
      icon: "📍",
    },
  ];

  const socials = [
    { name: "Instagram", value: "@gadgetdemo", url: "https://instagram.com" },
    { name: "Facebook", value: "Gadget Demo", url: "https://facebook.com" },
    { name: "X", value: "@gadgetdemo", url: "https://x.com" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Contact Us
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            We’re here to help with your next gadget purchase.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Reach out for product questions, support, or to place an order. We reply quickly across phone, email, and social media.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-semibold text-slate-900">Get in touch</h2>
            <div className="space-y-4">
              {contactItems.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-1 font-medium text-slate-700">{item.value}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Follow us</h2>
            <p className="mt-3 text-slate-600">
              Stay updated on new arrivals, deals, and product launches.
            </p>
            <div className="mt-6 space-y-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600"
                >
                  <span>{social.name}</span>
                  <span>{social.value}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage