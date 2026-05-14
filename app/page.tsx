import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-appear">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="14" stroke="#0066cc" strokeWidth="2"/>
              <path d="M16 8v16M12 12h8M12 16h8M12 20h8" stroke="#0066cc" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="text-xl font-medium text-gray-900">Hydra</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#product" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Product</a>
            <a href="#benefits" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Benefits</a>
            <a href="#reviews" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Reviews</a>
            <Link href="/checkout" className="text-sm px-6 py-2 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300">
              Shop Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Asymmetric Split (Product on RIGHT per design seed 9512) */}
      <section className="pt-32 pb-16 px-6 hero-fade">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse-soft"></div>
                <span className="text-sm text-blue-900">10,000+ Happy Customers</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-light text-gray-900 leading-tight">
                Stay hydrated,<br />stay simple
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                A water bottle designed for your everyday. Pure hydration, minimal waste, maximum wellness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/checkout" className="inline-flex items-center justify-center px-10 py-4 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 text-sm font-medium">
                  Shop Now
                </Link>
                <a href="#product" className="inline-flex items-center justify-center px-10 py-4 text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative hero-image">
              <img 
                src="/product-1.jpeg" 
                alt="Hydra Pure Water Bottle"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits - 4 Column Grid */}
      <section id="benefits" className="py-24 px-6 bg-blue-50 section-fade">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 stagger-1">
            <h2 className="text-4xl font-light text-gray-900 mb-4">Why Hydra</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Designed for those who value simplicity, sustainability, and everyday wellness</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border border-gray-200 hover:border-blue-600 transition-all duration-300 stagger-2">
              <div className="text-4xl mb-4">💧</div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Pure Hydration</h3>
              <p className="text-gray-600 leading-relaxed">Keeps water clean and fresh throughout your day with zero impact on taste.</p>
            </div>
            <div className="bg-white p-8 border border-gray-200 hover:border-blue-600 transition-all duration-300 stagger-3">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Sustainably Made</h3>
              <p className="text-gray-600 leading-relaxed">Eco-friendly materials that reduce plastic waste without compromising on quality.</p>
            </div>
            <div className="bg-white p-8 border border-gray-200 hover:border-blue-600 transition-all duration-300 stagger-4">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Built to Last</h3>
              <p className="text-gray-600 leading-relaxed">Durable construction means your bottle stays with you for years, not months.</p>
            </div>
            <div className="bg-white p-8 border border-gray-200 hover:border-blue-600 transition-all duration-300 stagger-5">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">Perfectly Simple</h3>
              <p className="text-gray-600 leading-relaxed">No unnecessary features—just a bottle that works exactly as it should.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase - Amazon Style */}
      <section id="product" className="py-24 px-6 bg-white section-fade">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Image Gallery */}
            <div className="space-y-6 stagger-1">
              <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
                <img 
                  src="/product-1.jpeg" 
                  alt="Hydra Pure Water Bottle - Main View"
                  className="w-full h-auto object-contain hover-scale"
                  id="mainProductImage"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                <button 
                  onClick={() => {
                    const img = document.getElementById('mainProductImage') as HTMLImageElement;
                    if (img) img.src = '/product-1.jpeg';
                  }}
                  className="bg-gray-50 border-2 border-blue-600 rounded overflow-hidden hover:border-blue-800 transition-colors"
                >
                  <img src="/product-1.jpeg" alt="View 1" className="w-full h-auto object-contain" />
                </button>
                <button 
                  onClick={() => {
                    const img = document.getElementById('mainProductImage') as HTMLImageElement;
                    if (img) img.src = '/product-2.jpeg';
                  }}
                  className="bg-gray-50 border-2 border-gray-200 rounded overflow-hidden hover:border-blue-600 transition-colors"
                >
                  <img src="/product-2.jpeg" alt="View 2" className="w-full h-auto object-contain" />
                </button>
                <button 
                  onClick={() => {
                    const img = document.getElementById('mainProductImage') as HTMLImageElement;
                    if (img) img.src = '/product-3.jpeg';
                  }}
                  className="bg-gray-50 border-2 border-gray-200 rounded overflow-hidden hover:border-blue-600 transition-colors"
                >
                  <img src="/product-3.jpeg" alt="View 3" className="w-full h-auto object-contain" />
                </button>
                <button 
                  onClick={() => {
                    const img = document.getElementById('mainProductImage') as HTMLImageElement;
                    if (img) img.src = '/product-4.jpeg';
                  }}
                  className="bg-gray-50 border-2 border-gray-200 rounded overflow-hidden hover:border-blue-600 transition-colors"
                >
                  <img src="/product-4.jpeg" alt="View 4" className="w-full h-auto object-contain" />
                </button>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-8 stagger-2">
              <div>
                <div className="text-sm text-gray-500 mb-2">Hydration & Drinkware</div>
                <h1 className="text-4xl font-light text-gray-900 mb-3">Hydra Pure Water Bottle</h1>
                <p className="text-lg text-blue-600 mb-4">Pure hydration, perfectly simple</p>
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-yellow-400">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  </div>
                  <span className="text-sm text-gray-600">(2,847 reviews)</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-4xl font-light text-gray-900">₹2,499</span>
                  <span className="text-xl text-gray-400 line-through">₹3,499</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded">Save ₹1,000</span>
                </div>
                <p className="text-sm text-gray-600">Inclusive of all taxes</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">Product Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  Crafted with sustainable materials and a leak-proof design, the Hydra bottle keeps your water fresh and your lifestyle cleaner. Lightweight, durable, and designed to go wherever you do—from the gym to your desk to the great outdoors.
                </p>
              </div>

              <div className="space-y-3 border-t border-gray-200 pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Key Features</h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span className="text-gray-700">Ergonomic design for easy grip</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span className="text-gray-700">Durable and lightweight material</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span className="text-gray-700">Leak-proof, secure screw cap</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span className="text-gray-700">Ideal for everyday hydration needs</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <Link 
                  href="/checkout"
                  className="block w-full py-4 px-8 bg-gray-900 text-white text-center hover:bg-gray-800 transition-colors text-lg font-medium"
                >
                  Buy Now
                </Link>
                <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                  <div className="space-y-1">
                    <div className="text-2xl">🚚</div>
                    <div className="text-xs text-gray-600">Free Delivery</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl">↩️</div>
                    <div className="text-xs text-gray-600">Easy Returns</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl">🔒</div>
                    <div className="text-xs text-gray-600">Secure Payment</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gray-50 section-fade">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 stagger-1">
            <h2 className="text-4xl font-light text-gray-900 mb-4">Simple, Sustainable Design</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Every detail considered for your daily hydration routine</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4 stagger-2">
              <div className="w-16 h-16 mx-auto bg-white border-2 border-blue-600 rounded-full flex items-center justify-center text-2xl font-light text-blue-600">1</div>
              <h3 className="text-xl font-medium text-gray-900">Fill & Go</h3>
              <p className="text-gray-600">Wide mouth opening makes filling easy, cleaning simple, and adding ice effortless</p>
            </div>
            <div className="text-center space-y-4 stagger-3">
              <div className="w-16 h-16 mx-auto bg-white border-2 border-blue-600 rounded-full flex items-center justify-center text-2xl font-light text-blue-600">2</div>
              <h3 className="text-xl font-medium text-gray-900">Carry Anywhere</h3>
              <p className="text-gray-600">Ergonomic grip fits comfortably in your hand or bag, perfect for any activity</p>
            </div>
            <div className="text-center space-y-4 stagger-4">
              <div className="w-16 h-16 mx-auto bg-white border-2 border-blue-600 rounded-full flex items-center justify-center text-2xl font-light text-blue-600">3</div>
              <h3 className="text-xl font-medium text-gray-900">Reuse Daily</h3>
              <p className="text-gray-600">Built to last years, reducing single-use plastic waste with every refill</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Card Layout */}
      <section id="reviews" className="py-24 px-6 bg-white section-fade">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 stagger-1">
            <h2 className="text-4xl font-light text-gray-900 mb-4">Loved by Thousands</h2>
            <p className="text-gray-600">Real stories from our community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 p-8 space-y-6 hover:border-blue-600 transition-all duration-300 stagger-2">
              <div className="flex text-yellow-400 text-sm">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="text-gray-700 leading-relaxed">I've tried so many bottles, but Hydra is the only one I actually use daily. It's simple, reliable, and I love that it's better for the planet.</p>
              <div>
                <div className="font-medium text-gray-900">Priya</div>
                <div className="text-sm text-gray-500">Mumbai</div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 p-8 space-y-6 hover:border-blue-600 transition-all duration-300 stagger-3">
              <div className="flex text-yellow-400 text-sm">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="text-gray-700 leading-relaxed">The design is clean, it doesn't leak, and it keeps my water at the perfect temperature. Worth every penny.</p>
              <div>
                <div className="font-medium text-gray-900">Rahul</div>
                <div className="text-sm text-gray-500">Delhi</div>
              </div>
            </div>
            <div className="bg-white border border-gray-200 p-8 space-y-6 hover:border-blue-600 transition-all duration-300 stagger-4">
              <div className="flex text-yellow-400 text-sm">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="text-gray-700 leading-relaxed">Finally a water bottle that matches my values. Sustainable, minimal, and actually fits my lifestyle.</p>
              <div>
                <div className="font-medium text-gray-900">Anita</div>
                <div className="text-sm text-gray-500">Ahmedabad</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Full Width Band */}
      <section className="py-24 px-6 bg-blue-600 section-fade">
        <div className="max-w-4xl mx-auto text-center space-y-8 stagger-1">
          <h2 className="text-4xl lg:text-5xl font-light text-white">Start Your Hydration Journey</h2>
          <p className="text-xl text-blue-100">Join 10,000+ customers who've made the switch to better hydration</p>
          <Link 
            href="/checkout"
            className="inline-block px-12 py-4 bg-white text-blue-600 hover:bg-gray-100 transition-colors text-lg font-medium"
          >
            Shop Hydra Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="14" stroke="white" strokeWidth="2"/>
                  <path d="M16 8v16M12 12h8M12 16h8M12 20h8" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span className="text-xl font-medium">Hydra</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">Hydra makes pure hydration accessible, sustainable, and effortlessly part of your everyday.</p>
            </div>
            <div>
              <h3 className="font-medium mb-4">Shop</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#product" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#benefits" className="hover:text-white transition-colors">Benefits</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 Hydra. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}