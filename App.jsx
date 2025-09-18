/*
Jezreel Farm — Single-file React App
File: JezreelFarmApp.jsx

Instructions:
1. Requires: React 18+, react-router-dom, Tailwind CSS (or use the included inline fallback styles).
2. To run locally:
   - create-react-app my-app
   - Replace src/App.jsx with this file, import Tailwind or remove tailwind classes.
   - npm install react-router-dom
   - npm start
3. To deploy to GitHub Pages:
   - build: npm run build
   - follow GitHub Pages deployment steps or use gh-pages package.

This file is a clean, single-file React component that implements a small PWA-friendly website/app based on the provided Google Sites page. It includes: Navbar, Products page, Product detail modal, Contact form stub, and simple offline-ready service-worker registration stub.

You can edit the `DATA` array below to match your real product details, images, and prices.
*/

import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

// -- SAMPLE DATA: replace with real content from your site --
const DATA = [
  {
    id: "wheat",
    name: "Harvested Wheat",
    short: "Premium harvested wheat — cleaned & graded.",
    desc: "High-quality wheat harvested and processed for delivery. Suitable for flour milling and animal feed.",
    price: " negotiable",
    img: "https://via.placeholder.com/800x450?text=Harvested+Wheat",
  },
  {
    id: "beans",
    name: "Highly Nutritious Beans",
    short: "Protein-rich beans — sorted and packed.",
    desc: "Cleaned, moisture-tested beans packed for wholesale and retail.",
    price: " negotiable",
    img: "https://via.placeholder.com/800x450?text=Beans",
  },
  {
    id: "maize",
    name: "Ready Maize",
    short: "Dried maize ready for market.",
    desc: "Field-dried maize, graded and ready for milling or sale.",
    price: " negotiable",
    img: "https://via.placeholder.com/800x450?text=Maize",
  },
];

// Basic fallback styles in case Tailwind isn't connected.
const styles = {
  container: {
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    color: "#0f172a",
    lineHeight: 1.5,
    padding: 0,
    margin: 0,
  },
  header: {
    background: "linear-gradient(90deg,#16a34a,#059669)",
    color: "white",
    padding: "1rem 1.25rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nav: { display: "flex", gap: "1rem", alignItems: "center" },
  hero: { padding: "3rem 1.25rem", textAlign: "center" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1rem" },
  card: { border: "1px solid #e6e6e6", borderRadius: 12, overflow: "hidden", background: "white" },
  footer: { padding: "1rem", textAlign: "center", fontSize: 14, color: "#475569" },
};

function Nav() {
  return (
    <header style={styles.header}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <img src="https://via.placeholder.com/48x48?text=JF" alt="logo" style={{ borderRadius: 8 }} />
        <div>
          <div style={{ fontWeight: 700 }}>Jezreel Farm Empire</div>
          <small style={{ opacity: 0.9 }}>Quality crops • Direct from farm</small>
        </div>
      </div>
      <nav style={styles.nav}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: 600 }}>Home</Link>
        <Link to="/products" style={{ color: "white", textDecoration: "none", fontWeight: 600 }}>Products</Link>
        <Link to="/contact" style={{ color: "white", textDecoration: "none", fontWeight: 600 }}>Contact</Link>
      </nav>
    </header>
  );
}

function Home() {
  const navigate = useNavigate();
  return (
    <main style={{ padding: "1.25rem" }}>
      <section style={styles.hero}>
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>Fresh farm produce direct to you</h1>
        <p style={{ maxWidth: 720, margin: "0 auto 1rem" }}>Welcome to Jezreel Farm Empire — we grow, harvest and deliver high-quality crops (wheat, beans, maize) with sustainable farming practices.</p>
        <div>
          <button onClick={() => navigate('/products')} style={{ padding: "0.6rem 1rem", borderRadius: 8, border: "none", background: "#065f46", color: "white", fontWeight: 700 }}>Browse Products</button>
        </div>
      </section>

      <section style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: 20, marginBottom: 12 }}>Featured products</h2>
        <div style={styles.grid}>
          {DATA.map((p) => (
            <article key={p.id} style={styles.card}>
              <img src={p.img} alt={p.name} style={{ width: "100%", height: 160, objectFit: "cover" }} />
              <div style={{ padding: 12 }}>
                <h3 style={{ margin: 0 }}>{p.name}</h3>
                <p style={{ marginTop: 6, marginBottom: 8 }}>{p.short}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>{p.price}</strong>
                  <Link to={`/products#${p.id}`} style={{ textDecoration: "none", color: "#065f46", fontWeight: 700 }}>View</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Products() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const filtered = DATA.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()) || d.short.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    // If route has hash, open modal for that product
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const found = DATA.find((d) => d.id === hash);
      if (found) setSelected(found);
    }
  }, []);

  return (
    <main style={{ padding: "1.25rem" }}>
      <h2 style={{ fontSize: 20, marginBottom: 12 }}>Our products</h2>
      <div style={{ marginBottom: 12, display: "flex", gap: 8 }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." style={{ padding: 8, borderRadius: 8, border: "1px solid #e2e8f0", flex: 1 }} />
      </div>

      <div style={styles.grid}>
        {filtered.map((p) => (
          <div key={p.id} style={styles.card}>
            <img src={p.img} alt={p.name} style={{ width: "100%", height: 160, objectFit: "cover" }} />
            <div style={{ padding: 12 }}>
              <h3 style={{ margin: 0 }}>{p.name}</h3>
              <p style={{ marginTop: 6 }}>{p.short}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <strong>{p.price}</strong>
                <button onClick={() => setSelected(p)} style={{ padding: "0.45rem 0.75rem", borderRadius: 8, border: "none", background: "#10b981", color: "white", fontWeight: 700 }}>Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}

function ProductModal({ product, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(2,6,23,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ width: 840, maxWidth: "100%", borderRadius: 12, overflow: "hidden", background: "white" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <img src={product.img} alt={product.name} style={{ width: "100%", height: 360, objectFit: "cover" }} />
          </div>
          <div style={{ flex: 1, padding: 18 }}>
            <h3>{product.name}</h3>
            <p style={{ marginTop: 8 }}>{product.desc}</p>
            <p style={{ marginTop: 12 }}><strong>Price:</strong> {product.price}</p>
            <div style={{ marginTop: 14 }}>
              <a href={`tel:+254700000000`} style={{ textDecoration: "none" }}>
                <button style={{ padding: "0.6rem 1rem", borderRadius: 8, border: "none", background: "#065f46", color: "white", fontWeight: 700 }}>Call to order</button>
              </a>
              <button onClick={onClose} style={{ marginLeft: 8, padding: "0.6rem 1rem", borderRadius: 8, border: "1px solid #e6e6e6", background: "white" }}>Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  function submit(e) {
    e.preventDefault();
    // In a real app: POST to your server / Zapier / Google Forms endpoint.
    console.log('contact submit', form);
    setStatus('Thanks! We will contact you shortly.');
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <main style={{ padding: "1.25rem" }}>
      <h2>Contact</h2>
      <p>Send us a message and we'll get back to you about orders and pricing.</p>
      <form onSubmit={submit} style={{ maxWidth: 720 }}>
        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Your name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={{ padding: 8, width: '100%', borderRadius: 8, border: '1px solid #e2e8f0' }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Email or phone</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required style={{ padding: 8, width: '100%', borderRadius: 8, border: '1px solid #e2e8f0' }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', marginBottom: 6 }}>Message</label>
          <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} style={{ padding: 8, width: '100%', borderRadius: 8, border: '1px solid #e2e8f0' }} />
        </div>
        <div>
          <button type="submit" style={{ padding: '0.6rem 1rem', borderRadius: 8, border: 'none', background: '#047857', color: 'white', fontWeight: 700 }}>Send message</button>
        </div>
        {status && <p style={{ marginTop: 12, color: '#065f46' }}>{status}</p>}
      </form>

      <section style={{ marginTop: 20 }}>
        <h3>Quick contact</h3>
        <p>Phone: +254 700 000 000</p>
        <p>Email: info@jezreelfarm.co.ke</p>
        <p>Location: (Replace with your farm address)</p>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <div>© {new Date().getFullYear()} Jezreel Farm Empire — All rights reserved</div>
      <div style={{ marginTop: 6 }}>Built with ❤️ — Convert this to a PWA or host on GitHub Pages.</div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    // Optional: register a simple service worker if you add one to public/sw.js
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        // noop — leave for developer
      }).catch(() => {});
    }
  }, []);

  return (
    <div style={styles.container}>
      <Router>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}
