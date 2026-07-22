const categories = [
  { id: "c1", name: "Smartphones", slug: "smartphones", icon: "📱", description: "Latest models from top brands." },
  { id: "c2", name: "Laptops", slug: "laptops", icon: "💻", description: "High-performance machines for work and play." },
  { id: "c3", name: "Audio", slug: "audio", icon: "🎧", description: "Premium headphones and speakers." },
  { id: "c4", name: "Wearables", slug: "wearables", icon: "⌚", description: "Smartwatches and fitness trackers." },
  { id: "c5", name: "Accessories", slug: "accessories", icon: "🔌", description: "Essential tech add-ons." },
  { id: "c6", name: "Tablets", slug: "tablets", icon: "📱", description: "Portable powerhouses for creativity." },
  { id: "c7", name: "Smart Home", slug: "smart-home", icon: "🏠", description: "Automate your living space." },
  { id: "c8", name: "Gaming", slug: "gaming", icon: "🎮", description: "Next-gen consoles and gear." },
];

const brands = ["Apple", "Samsung", "Sony", "Dell", "Google", "Microsoft", "Bose", "Asus", "Nothing", "OnePlus"];

const products = [
  // Smartphones
  {
    id: "p1",
    name: "iPhone 16 Pro",
    brand: "Apple",
    category: "Smartphones",
    price: 129999,
    originalPrice: 139999,
    discount: 7,
    rating: 4.9,
    reviews: 1245,
    stock: 50,
    isNew: true,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/81SigpKqUaL._SX679_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/81SigpKqUaL._SX679_.jpg",
      "https://m.media-amazon.com/images/I/812WEXw3E+L._SX679_.jpg"
    ],
    description: "The ultimate iPhone featuring a stunning titanium design, A18 Pro chip, and advanced camera system.",
    specs: { Display: "6.3-inch Super Retina XDR", Processor: "A18 Pro", Camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto", Battery: "Up to 29 hours" }
  },
  {
    id: "p2",
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 129999,
    originalPrice: 134999,
    discount: 4,
    rating: 4.8,
    reviews: 890,
    stock: 30,
    isNew: true,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/71CXhVhpM0L._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/71CXhVhpM0L._SX679_.jpg"],
    description: "Experience the next era of AI with Galaxy S25 Ultra. Titanium exterior and the most powerful processor.",
    specs: { Display: "6.8-inch Dynamic AMOLED 2X", Processor: "Snapdragon 8 Gen 4", Camera: "200MP Main + 50MP Periscope", Battery: "5000mAh" }
  },
  {
    id: "p6",
    name: "Google Pixel 9 Pro",
    brand: "Google",
    category: "Smartphones",
    price: 99999,
    originalPrice: 109999,
    discount: 9,
    rating: 4.6,
    reviews: 320,
    stock: 45,
    isNew: true,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/71Xm1XN3TfL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/71Xm1XN3TfL._SX679_.jpg"],
    description: "The pro Google phone. Powered by Google Tensor G4 and built-in AI.",
    specs: { Display: "6.7-inch Super Actua", Processor: "Tensor G4", Camera: "50MP Main + 48MP Ultrawide", Battery: "5050mAh" }
  },
  {
    id: "p9",
    name: "Nothing Phone (2)",
    brand: "Nothing",
    category: "Smartphones",
    price: 44999,
    originalPrice: 49999,
    discount: 10,
    rating: 4.5,
    reviews: 412,
    stock: 60,
    isNew: false,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/71120h4YgRL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/71120h4YgRL._SX679_.jpg"],
    description: "Come to the bright side. Featuring the new Glyph Interface and Snapdragon 8+ Gen 1.",
    specs: { Display: "6.7-inch OLED", Processor: "Snapdragon 8+ Gen 1", Camera: "50MP + 50MP", Battery: "4700mAh" }
  },

  // Laptops
  {
    id: "p3",
    name: "MacBook Pro 14\"",
    brand: "Apple",
    category: "Laptops",
    price: 169900,
    originalPrice: null,
    discount: 0,
    rating: 4.9,
    reviews: 450,
    stock: 15,
    isNew: false,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/618d5bS2lUL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/618d5bS2lUL._SX679_.jpg"],
    description: "Supercharged by M3 Pro. Mind-blowing performance and battery life.",
    specs: { Display: "14.2-inch Liquid Retina XDR", Processor: "Apple M3 Pro", Memory: "18GB Unified", Storage: "512GB SSD" }
  },
  {
    id: "p7",
    name: "Dell XPS 15",
    brand: "Dell",
    category: "Laptops",
    price: 189999,
    originalPrice: 219999,
    discount: 13,
    rating: 4.7,
    reviews: 145,
    stock: 25,
    isNew: false,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/71m0R2sC2RL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/71m0R2sC2RL._SX679_.jpg"],
    description: "Unleash your creativity with a stunning 4K OLED display and Intel Core i9.",
    specs: { Display: "15.6-inch 4K OLED Touch", Processor: "Intel Core i9 13th Gen", Memory: "32GB DDR5", Storage: "1TB NVMe SSD" }
  },
  {
    id: "p10",
    name: "Asus ROG Zephyrus G14",
    brand: "Asus",
    category: "Laptops",
    price: 149990,
    originalPrice: 169990,
    discount: 12,
    rating: 4.8,
    reviews: 560,
    stock: 10,
    isNew: true,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/71rOzaOOH1L._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/71rOzaOOH1L._SX679_.jpg"],
    description: "The world's most powerful 14-inch gaming laptop.",
    specs: { Display: "14-inch QHD 165Hz", Processor: "AMD Ryzen 9", GPU: "RTX 4070", Memory: "16GB DDR5" }
  },

  // Audio
  {
    id: "p4",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Audio",
    price: 29990,
    originalPrice: 34990,
    discount: 14,
    rating: 4.7,
    reviews: 2100,
    stock: 120,
    isNew: false,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/61vJtKabIQL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/61vJtKabIQL._SX679_.jpg"],
    description: "Industry leading noise canceling headphones with Auto NC Optimizer.",
    specs: { Type: "Over-ear wireless", Battery: "Up to 30 hours", NoiseCancellation: "Industry Leading ANC", Weight: "250g" }
  },
  {
    id: "p8",
    name: "AirPods Pro (2nd Gen)",
    brand: "Apple",
    category: "Audio",
    price: 24900,
    originalPrice: null,
    discount: 0,
    rating: 4.9,
    reviews: 4300,
    stock: 200,
    isNew: false,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/61f1YfTkTDL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/61f1YfTkTDL._SX679_.jpg"],
    description: "Rich, high-quality audio and magic like you've never heard.",
    specs: { Type: "In-ear wireless", Battery: "Up to 6 hours", NoiseCancellation: "Active Noise Cancellation", Chip: "H2 chip" }
  },
  {
    id: "p11",
    name: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "Audio",
    price: 35900,
    originalPrice: 39900,
    discount: 10,
    rating: 4.8,
    reviews: 800,
    stock: 75,
    isNew: true,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/51rPq4Ttb+L._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/51rPq4Ttb+L._SX679_.jpg"],
    description: "World-class noise cancellation, quieter than ever before. Breakthrough spatial audio.",
    specs: { Type: "Over-ear wireless", Battery: "Up to 24 hours", NoiseCancellation: "World-Class ANC", Weight: "252g" }
  },

  // Wearables
  {
    id: "p5",
    name: "Apple Watch Series 10",
    brand: "Apple",
    category: "Wearables",
    price: 41900,
    originalPrice: 44900,
    discount: 6,
    rating: 4.8,
    reviews: 670,
    stock: 80,
    isNew: true,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/71XMTGW2LWL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/71XMTGW2LWL._SX679_.jpg"],
    description: "A thinner, lighter design with our most advanced health tracking features yet.",
    specs: { Display: "Always-On Retina display", Processor: "S10 SiP", WaterResistance: "50m", Battery: "18 hours" }
  },
  {
    id: "p12",
    name: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    category: "Wearables",
    price: 29999,
    originalPrice: 34999,
    discount: 14,
    rating: 4.6,
    reviews: 420,
    stock: 90,
    isNew: true,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/61M-1T6B1yL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/61M-1T6B1yL._SX679_.jpg"],
    description: "Your health, enhanced by Galaxy AI. Super sleek and incredibly smart.",
    specs: { Display: "Super AMOLED", Sensors: "BioActive Sensor", WaterResistance: "5ATM", Battery: "40 hours" }
  },

  // Tablets
  {
    id: "p13",
    name: "iPad Pro 13-inch (M4)",
    brand: "Apple",
    category: "Tablets",
    price: 129900,
    originalPrice: null,
    discount: 0,
    rating: 4.9,
    reviews: 890,
    stock: 40,
    isNew: true,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/61bM-P4gWQL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/61bM-P4gWQL._SX679_.jpg"],
    description: "The ultimate iPad experience with the most advanced display and the incredibly powerful M4 chip.",
    specs: { Display: "13-inch Ultra Retina XDR", Processor: "Apple M4", Storage: "256GB", Camera: "12MP Wide" }
  },
  {
    id: "p14",
    name: "Samsung Galaxy Tab S9 Ultra",
    brand: "Samsung",
    category: "Tablets",
    price: 108999,
    originalPrice: 119999,
    discount: 9,
    rating: 4.7,
    reviews: 310,
    stock: 55,
    isNew: false,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/81xU2p6A5gL._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/81xU2p6A5gL._SX679_.jpg"],
    description: "The new standard for premium tablets. Dynamic AMOLED 2X and S Pen included.",
    specs: { Display: "14.6-inch Dynamic AMOLED", Processor: "Snapdragon 8 Gen 2", Storage: "256GB", Pen: "S Pen Included" }
  },

  // Gaming
  {
    id: "p15",
    name: "PlayStation 5 Pro",
    brand: "Sony",
    category: "Gaming",
    price: 49990,
    originalPrice: 54990,
    discount: 9,
    rating: 4.9,
    reviews: 5000,
    stock: 12,
    isNew: true,
    isFeatured: true,
    image: "https://m.media-amazon.com/images/I/51051FiD9AQ._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/51051FiD9AQ._SX679_.jpg"],
    description: "The PlayStation 5 Pro console unleashes new gaming possibilities that you never anticipated.",
    specs: { Resolution: "4K @ 120fps", Storage: "1TB Custom SSD", Controller: "DualSense", Audio: "Tempest 3D AudioTech" }
  },
  {
    id: "p16",
    name: "Xbox Series X",
    brand: "Microsoft",
    category: "Gaming",
    price: 49990,
    originalPrice: 54990,
    discount: 9,
    rating: 4.8,
    reviews: 4200,
    stock: 20,
    isNew: false,
    isFeatured: false,
    image: "https://m.media-amazon.com/images/I/51JGKh1JZ2L._SX679_.jpg",
    images: ["https://m.media-amazon.com/images/I/51JGKh1JZ2L._SX679_.jpg"],
    description: "The fastest, most powerful Xbox ever.",
    specs: { Resolution: "True 4K", Storage: "1TB Custom NVMe", Performance: "12 TFLOPS", FrameRate: "Up to 120 fps" }
  }
];

const deals = [
  { id: "d1", title: "Apple Days Sale", description: "Up to 15% off on all MacBooks and iPads.", image: "https://m.media-amazon.com/images/I/618d5bS2lUL._SX679_.jpg", endDate: "2026-10-31T23:59:59" },
  { id: "d2", title: "Audio Fest", description: "Flat ₹5000 off on Sony & Bose premium headphones.", image: "https://m.media-amazon.com/images/I/61vJtKabIQL._SX679_.jpg", endDate: "2026-11-05T23:59:59" },
  { id: "d3", title: "Gaming Weekend", description: "Get 3 free games with PS5 or Xbox.", image: "https://m.media-amazon.com/images/I/51051FiD9AQ._SX679_.jpg", endDate: "2026-10-25T23:59:59" },
];

const faqs = [
  { question: "What is your return policy?", answer: "We offer a 15-day return policy on all electronics, provided they are in original condition with intact packaging." },
  { question: "Do you offer international shipping?", answer: "Currently, we only ship within India. We are looking to expand internationally soon." },
  { question: "How can I track my order?", answer: "You can track your order using the 'Track Order' page by entering your Order ID, or checking your account dashboard." },
  { question: "Are your products authentic?", answer: "Yes, 100%. We are authorized retailers for all the brands we carry. Every product comes with an official brand warranty." },
];

const blogPosts = [
  { id: "b1", title: "The Future of AI in Smartphones", date: "Oct 20, 2026", image: "https://m.media-amazon.com/images/I/71CXhVhpM0L._SX679_.jpg", excerpt: "How Apple and Google are changing the way we interact with our phones using localized AI models." },
  { id: "b2", title: "Top 5 Noise Canceling Headphones in 2026", date: "Oct 15, 2026", image: "https://m.media-amazon.com/images/I/51rPq4Ttb+L._SX679_.jpg", excerpt: "We compare Sony, Bose, Apple, and Sennheiser to find the ultimate quiet space for your ears." },
  { id: "b3", title: "Is the iPad Pro a laptop replacement?", date: "Oct 10, 2026", image: "https://m.media-amazon.com/images/I/61bM-P4gWQL._SX679_.jpg", excerpt: "With the M4 chip, the iPad Pro has more power than ever. But does it have the software?" }
];

// Helper methods
const getProducts = () => products;
const getProductById = (id) => products.find(p => p.id === id);
const getFeaturedProducts = () => products.filter(p => p.isFeatured);
const getNewArrivals = () => products.filter(p => p.isNew);
const getCategories = () => categories;
const getBrands = () => brands;
const getProductsByCategory = (categorySlug) => products.filter(p => p.category.toLowerCase() === categorySlug.toLowerCase());
const searchProducts = (query) => {
  if (!query) return [];
  const q = query.toLowerCase();
  return products.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
};
const getDeals = () => deals;
const getFaqs = () => faqs;
const getBlogPosts = () => blogPosts;

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
};


module.exports = { products, brands, categories };
