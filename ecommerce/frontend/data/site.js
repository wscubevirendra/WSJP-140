// Saara static content yahan hai. Backend nahi hai, isliye arrays use kiye hain.
const IMG = "https://res.cloudinary.com/arerzgij/image/upload/f_auto,q_auto/v1790331650/ecommerce";
const img = (v, path) => `https://res.cloudinary.com/arerzgij/image/upload/f_auto,q_auto/${v}/ecommerce/${path}`;

export const logo = img("v1790331901", "root/logo.png");

export const heroSlides = [
  { image: img("v1790331656", "hero/image1.png"), eyebrow: "Utsav", title: "A Floral Celebration", href: "/shop" },
  { image: img("v1790331657", "hero/image2.png"), eyebrow: "New Arrivals", title: "Fresh Styles, Every Week", href: "/shop?collection=newarrival" },
  { image: img("v1790331657", "hero/image3.png"), eyebrow: "Best Sellers", title: "Loved by Thousands", href: "/shop?collection=bestseller" },
  { image: img("v1790331657", "hero/image4.png"), eyebrow: "Big Sale", title: "Up to 60% Off", href: "/shop?collection=onsale" },
];

export const marqueeItems = [
  "Free Shipping on Orders Above ₹999",
  "Cash on Delivery Available",
  "15-Day Easy Returns",
  "500+ Kurti Styles",
  "Authentic Indian Ethnic Wear",
  "Handcrafted with Love",
  "New Arrivals Every Week",
  "Secure & Encrypted Checkout",
];

export const categories = [
  { name: "Cotton Kurties", slug: "cotton", image: img("v1790331650", "category-grid/cotton.jpg") },
  { name: "Streight Kurties", slug: "suits", image: img("v1790331652", "category-grid/streight.jpg") },
  { name: "A-line Kurties", slug: "a-line", image: img("v1790331649", "category-grid/a-line.jpg") },
  { name: "Short Kurties", slug: "short", image: img("v1790331651", "category-grid/short.jpg") },
  { name: "Embroidered Kurties", slug: "embroidered", image: img("v1790331650", "category-grid/embroidery.jpg") },
  { name: "Festive Kurtis", slug: "festive", image: img("v1790331650", "category-grid/festive.jpg") },
  { name: "Rayon Kurtis", slug: "rayon", image: img("v1790331651", "category-grid/rayon.jpg") },
  { name: "Printed Kurtis", slug: "printed", image: img("v1790331651", "category-grid/printed.jpg") },
  { name: "Long Kurtis", slug: "long", image: img("v1790331651", "category-grid/long.jpg") },
  { name: "Co-Ord Kurti Sets", slug: "co-ord", image: img("v1790331650", "category-grid/co-ord.jpg") },
];

export const festiveBanner = img("v1790331654", "festive-look/landscape1.png");

export const festiveLooks = [
  { name: "Co-ords", slug: "co-ord", image: img("v1790331653", "festive-look/co-ord.jpg") },
  { name: "Embroidery", slug: "embroidered", image: img("v1790331654", "festive-look/embroidery.jpg") },
  { name: "Printed", slug: "printed", image: img("v1790331654", "festive-look/printed.jpg") },
  { name: "Short", slug: "short", image: img("v1790331655", "festive-look/short.jpg") },
];

export const reviews = [
  { name: "Priya Sharma", text: "Absolutely love the quality! The fabric is so soft and the fit is perfect. Will definitely order again.", image: img("v1790331652", "customer-review/cotton.jpg") },
  { name: "Anjali Singh", text: "Beautiful kurti, the embroidery detail is stunning. Got so many compliments at the function!", image: img("v1790331652", "customer-review/embroidery.png") },
  { name: "Meera Patel", text: "No words needed, the outfit says it all. Packaging was great and delivery was super fast.", image: img("v1790331653", "customer-review/short.jpg") },
  { name: "Ritika Joshi", text: "Getting ready felt like a whole Bollywood scene! The colors are so vibrant and true to the photos.", image: img("v1790331653", "customer-review/printed.jpg") },
  { name: "Kavya Nair", text: "My festive wardrobe just got an upgrade. Breathable, breezy and oh-so-easy on the pocket!", image: img("v1790331653", "customer-review/festive.jpg") },
  { name: "Sneha Gupta", text: "Ordered 3 kurtis and all of them fit perfectly. The stitching quality is excellent. Highly recommend!", image: img("v1790331652", "customer-review/combo.jpg") },
];

export const stores = [
  { name: "Karachi Center", image: img("v1790331661", "shops/karachi.jpg") },
  { name: "Lahore Mall", image: img("v1790331661", "shops/mall.jpg") },
  { name: "Islamabad Plaza", image: img("v1790331662", "shops/plaza.jpg") },
  { name: "Peshawar Square", image: img("v1790331662", "shops/shopjpg.jpg") },
];

export const navLinks = [
  { label: "New Arrivals", href: "/shop?collection=newarrival" },
  { label: "Best Sellers", href: "/shop?collection=bestseller" },
  { label: "Sale", href: "/shop?collection=onsale" },
  { label: "Kurtis", href: "/shop?category=kurtis" },
  { label: "Co-ords", href: "/shop?category=co-ords" },
  { label: "Suits", href: "/shop?category=suits" },
  { label: "Dresses", href: "/shop?category=dresses" },
];

export const footerHelp = ["Track Order|/orders", "Return Policy|/contact", "Shipping Policy|/contact", "Privacy Policy|/contact", "Terms & Conditions|/contact"];
export const footerCompany = ["About Us|/contact", "Contact Us|/contact", "Careers|/contact", "Sitemap|/"];

export const paymentIcons = [
  { name: "UPI", image: img("v1790331658", "icons/upi-icon.webp") },
  { name: "PhonePe", image: img("v1790331658", "icons/phonepe-icon.webp") },
  { name: "Google Pay", image: img("v1790331657", "icons/google-pay-icon.webp") },
];
