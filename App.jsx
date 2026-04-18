import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Classic Hausa Leather Shoes",
    price: 25000,
    image: "https://images.unsplash.com/photo-1520256862855-398228c41684",
    category: "Traditional",
  },
  {
    id: 2,
    name: "Modern Embroidered Hausa Shoes",
    price: 30000,
    image: "https://images.unsplash.com/photo-1528701800489-20be3c5f0c8b",
    category: "Modern",
  },
  {
    id: 3,
    name: "Wedding Hausa Luxury Shoes",
    price: 45000,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    category: "Wedding",
  },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert("Added to cart!");
  };

  return (
    <div className="min-h-screen bg-white text-black">
      
      {/* Navbar */}
      <header className="flex justify-between items-center p-4 shadow">
        <h1 className="font-bold text-lg">JIBOJR GLOBAL VENTURES</h1>
        <div>🛒 {cart.length}</div>
      </header>

      {/* Hero */}
      <section className="text-center py-16 bg-gray-100">
        <h2 className="text-3xl font-bold">
          Premium Hausa Shoes for Every Occasion
        </h2>
        <p className="text-gray-600 mt-2">
          Step into culture, style, and tradition with confidence
        </p>
      </section>

      {/* Products */}
      <section className="p-6 grid md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="border rounded-xl shadow">
            <img
              src={p.image}
              alt={p.name}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.category}</p>
              <p className="font-bold mt-2">₦{p.price}</p>
              <button
                onClick={() => addToCart(p)}
                className="mt-3 w-full bg-black text-white py-2 rounded"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center p-6 border-t mt-10">
        © 2026 JIBOJR GLOBAL VENTURES
      </footer>
    </div>
  );
    }
