// CodeRabbit Test Comment: testing automated PR review integration
import { useState, useEffect } from "react";
import "./App.css";

// ─── IMAGE URLS ────────────────────────────────────────────────────────────────
const IMGS = {
  heroBg: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1400&q=80",
  heroFood: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80",
  tagVeg: "https://images.unsplash.com/photo-1557844352-761f2565b576?w=80&q=80",
  tagGrain: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=80&q=80",
  tagProtein: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=80&q=80",
  deliveredCard: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
  goalGainMuscle: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80",
  goalMaintain: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
  goalLoseWeight: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=400&q=80",
  overnight_oats: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400&q=80",
  chicken: "https://images.unsplash.com/photo-1598103442097-8b74394b95c7?w=400&q=80",
  salmon: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80",
  salad: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
  steak: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80",
  pancakes: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&q=80",
  bowlDish: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=600&q=80",
  bVeggies: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=80&q=80",
  bProtein: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=80&q=80",
  bGrains: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=80&q=80",
  bHerbs: "https://images.unsplash.com/photo-1466842909189-b07c73e9be73?w=80&q=80",
  bSauce: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=80&q=80",
  bFruit: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=80&q=80",
  lifePro: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&q=80",
  lifeAthlete: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80",
  lifeFamily: "https://i.pinimg.com/736x/51/8c/78/518c78fe19ae2ffc434868b29fe3df3c.jpg",
  kitchen: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
  floatTomato: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200&q=80",
  floatHerb: "https://images.unsplash.com/photo-1466842909189-b07c73e9be73?w=200&q=80",
  floatLemon: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=200&q=80",
  floatRadish: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=200&q=80",
  freshCard: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=100&q=80",
  juice1: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=400&q=80",
  juice2: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80",
  juice3: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=400&q=80",
  about1: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
  about2: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
  menu1: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
  menu2: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80",
  menu3: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80",
  menu4: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80",
  menu5: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80",
  menu6: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&q=80",
};

// ─── DATA ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#faqs", label: "FAQs" },
  { href: "#community", label: "Community" },
  { href: "#contact", label: "Contact" },
];

const GOALS = [
  {
    title: "Gain Muscle", tag: "Enhance Performance", kcalNow: "2,400", kcalIdeal: "2,800",
    color: "#3EB649", img: IMGS.goalGainMuscle,
    meals: {
      breakfast: { name: "Quiche & Protein Pancakes", img: IMGS.pancakes },
      lunch: { name: "Grilled Mango-Lime Chicken", img: IMGS.chicken },
      dinner: { name: "Miso Glazed Salmon", img: IMGS.salmon },
    },
  },
  {
    title: "Maintain", tag: "Healthy Habits", kcalNow: "2,150", kcalIdeal: "2,200",
    color: "#F4783E", img: IMGS.goalMaintain,
    meals: {
      breakfast: { name: "Egg Skillet & Roasted Potatoes", img: IMGS.pancakes },
      lunch: { name: "Chimichurri Steak Salad", img: IMGS.steak },
      dinner: { name: "Peruvian Chicken", img: IMGS.chicken },
    },
  },
  {
    title: "Lose Weight", tag: "Clean Eating", kcalNow: "2,200", kcalIdeal: "1,900",
    color: "#E8C547", img: IMGS.goalLoseWeight,
    meals: {
      breakfast: { name: "Overnight Oats", img: IMGS.overnight_oats },
      lunch: { name: "Cranberry Walnut Spinach Salad", img: IMGS.salad },
      dinner: { name: "Lemon & Herb Garlic Chicken", img: IMGS.chicken },
    },
  },
];

const PARTNERS = [
  { name: "Netflix", desc: "Powering Hollywood one script at a time." },
  { name: "UCLA", desc: "Fueling for performance on and off the field." },
  { name: "Equinox", desc: "Train, eat(naked), repeat." },
  { name: "Vallarta", desc: "Grab and go wherever you are." },
];

const DESIGN_CARDS = [
  { title: "Professional", sub: "Fuel Your Hustle.", desc: "High-performance meals crafted for the ambitious go-getter.", img: IMGS.lifePro, category: "professional" },
  { title: "Athlete", sub: "Enhance Your Performance.", desc: "Macro-optimized nutrition engineered for peak athletic output.", img: IMGS.lifeAthlete, category: "athlete" },
  { title: "Family", sub: "Nourish Who Matters Most.", desc: "Wholesome, balanced meals the whole family will love.", img: IMGS.lifeFamily, category: "family" },
];

const BOWL_ITEMS = [
  { label: "Veggies", img: IMGS.bVeggies },
  { label: "Protein", img: IMGS.bProtein },
  { label: "Grains", img: IMGS.bGrains },
  { label: "Herbs", img: IMGS.bHerbs },
  { label: "Sauce", img: IMGS.bSauce },
  { label: "Fruit", img: IMGS.bFruit },
];

const TESTIMONIALS = [
  { name: "Jenn Flanders", role: "UCLA Campus Life/Recreation", quote: "EATnaked.LA provides a wide variety of healthy food options that are both delicious and nutritious. I recommend EATnaked.LA to anyone looking for great healthy food!" },
  { name: "Alexis Cantley", role: "UCLA Men's Volleyball Operations", quote: "As a D1 athletics program, finding a company that is flexible with our schedule is essential, and ENLA has done just that." },
  { name: "Sharon Kwak", role: "Equinox Group | Senior Recruiter", quote: "EatNakedLA is an amazing and highly reputable business! From the high-quality food to the level of professionalism, they never disappoint." },
  { name: "Corey Calliet", role: "Celebrity Trainer | Actor", quote: "EATnaked.LA is my go to meal company for me and my clients." },
  { name: "Casey Thomas", role: "Registered Dietician", quote: "I've been leaning on EatNakedLA for years. They understand the flexibility and reliability required in athletics and have never given me a reason to switch away." },
];

const SECTION_NAV = ["Fresh", "Source", "Goals", "Trusted", "Lifestyle", "Ingredients", "Our Family", "Table"];

const MENU_ITEMS = [
  { name: "Lemon Herb Garlic Chicken", cat: "Lunch", cal: 480, protein: 42, carbs: 32, fat: 18, img: IMGS.chicken, desc: "Tender grilled chicken with zesty lemon herb marinade over organic quinoa." },
  { name: "Miso Glazed Salmon", cat: "Dinner", cal: 520, protein: 38, carbs: 28, fat: 22, img: IMGS.salmon, desc: "Wild-caught salmon with a savory miso glaze, served with steamed broccoli." },
  { name: "Overnight Oats", cat: "Breakfast", cal: 340, protein: 14, carbs: 52, fat: 10, img: IMGS.overnight_oats, desc: "Creamy overnight oats with fresh berries, chia seeds and a drizzle of honey." },
  { name: "Chimichurri Steak Salad", cat: "Lunch", cal: 560, protein: 46, carbs: 18, fat: 28, img: IMGS.steak, desc: "Grass-fed flank steak over mixed greens with house chimichurri dressing." },
  { name: "Protein Pancakes", cat: "Breakfast", cal: 420, protein: 32, carbs: 44, fat: 14, img: IMGS.pancakes, desc: "Fluffy high-protein pancakes with Greek yogurt, maple syrup and fresh fruit." },
  { name: "Cranberry Walnut Spinach Salad", cat: "Lunch", cal: 380, protein: 18, carbs: 34, fat: 20, img: IMGS.salad, desc: "Baby spinach with dried cranberries, candied walnuts and balsamic vinaigrette." },
  { name: "Peruvian Chicken Bowl", cat: "Dinner", cal: 550, protein: 44, carbs: 40, fat: 20, img: IMGS.menu1, desc: "Aji amarillo marinated chicken over cilantro rice with aji verde sauce." },
  { name: "Quinoa Power Bowl", cat: "Lunch", cal: 460, protein: 24, carbs: 58, fat: 16, img: IMGS.menu3, desc: "Tri-color quinoa with roasted seasonal vegetables, avocado and tahini." },
];

const JUICE_ITEMS = [
  { name: "Green Goddess", desc: "Spinach, cucumber, apple, ginger, lemon", cal: 120, img: IMGS.juice1, color: "#3EB649" },
  { name: "Sunset Citrus", desc: "Orange, carrot, turmeric, ginger, pineapple", cal: 150, img: IMGS.juice2, color: "#F4783E" },
  { name: "Berry Blast", desc: "Mixed berries, beet, pomegranate, coconut water", cal: 140, img: IMGS.juice3, color: "#E8C547" },
  { name: "Tropical Detox", desc: "Mango, pineapple, kale, mint, lime", cal: 130, img: IMGS.juice2, color: "#3EB649" },
  { name: "Immunity Shot", desc: "Ginger, turmeric, black pepper, lemon, cayenne", cal: 60, img: IMGS.juice3, color: "#F4783E" },
  { name: "Watermelon Mint", desc: "Fresh watermelon, mint, lime, coconut water", cal: 110, img: IMGS.juice1, color: "#E8C547" },
];

const MEAL_CATEGORIES = {
  professional: {
    title: "Professional Meals",
    subtitle: "Fuel Your Hustle",
    desc: "High-performance meals designed for busy professionals. Quick to heat, packed with nutrients, perfectly portioned for the on-the-go lifestyle.",
    color: "#E8622A",
    items: [
      { name: "Power Grain Bowl", cal: 520, protein: 38, img: IMGS.menu2, desc: "Brown rice, grilled chicken, roasted veggies, avocado, tahini drizzle." },
      { name: "Lemon Herb Salmon", cal: 480, protein: 42, img: IMGS.salmon, desc: "Atlantic salmon fillet with herb crust, lemon butter, asparagus, quinoa." },
      { name: "Turkey & Veggie Wrap", cal: 440, protein: 36, img: IMGS.menu1, desc: "Lean turkey, hummus, spinach, roasted peppers in a whole wheat wrap." },
      { name: "Overnight Chia Oats", cal: 360, protein: 18, img: IMGS.overnight_oats, desc: "Chia seeds, rolled oats, almond milk, mixed berries, hemp seeds." },
    ],
  },
  athlete: {
    title: "Athlete Meals",
    subtitle: "Enhance Your Performance",
    desc: "Macro-optimized nutrition engineered for peak athletic output. High protein, complex carbs, healthy fats — everything your body needs to perform.",
    color: "#3EB649",
    items: [
      { name: "Muscle Builder Bowl", cal: 680, protein: 58, img: IMGS.menu2, desc: "Double chicken, quinoa, sweet potato, black beans, Greek yogurt sauce." },
      { name: "Mango Lime Chicken", cal: 620, protein: 52, img: IMGS.chicken, desc: "Grilled chicken thighs, mango salsa, brown rice, steamed broccoli." },
      { name: "Protein Pancake Stack", cal: 580, protein: 44, img: IMGS.pancakes, desc: "High-protein pancakes, turkey bacon, egg whites, mixed berry compote." },
      { name: "Steak & Sweet Potato", cal: 720, protein: 56, img: IMGS.steak, desc: "Grass-fed flank steak, roasted sweet potato, chimichurri, arugula." },
    ],
  },
  family: {
    title: "Family Meals",
    subtitle: "Nourish Who Matters Most",
    desc: "Wholesome, balanced meals the whole family will love. Kid-approved flavors with adult-level nutrition — no compromises.",
    color: "#E8C547",
    items: [
      { name: "Family Pasta Bake", cal: 490, protein: 28, img: IMGS.menu1, desc: "Whole wheat pasta, lean beef, marinara, mozzarella, fresh basil." },
      { name: "Sheet Pan Chicken", cal: 520, protein: 44, img: IMGS.chicken, desc: "Roasted chicken thighs, potatoes, carrots, green beans, garlic herb butter." },
      { name: "Salmon & Rice Bowl", cal: 460, protein: 36, img: IMGS.salmon, desc: "Baked salmon, jasmine rice, edamame, cucumber, teriyaki glaze." },
      { name: "Veggie Quinoa Stir Fry", cal: 400, protein: 22, img: IMGS.salad, desc: "Tri-color quinoa, seasonal vegetables, tofu, tamari ginger sauce." },
    ],
  },
};

const FAQ_DATA = [
  { q: "How does the meal delivery work?", a: "We prepare fresh meals daily and deliver to your door. You choose your plan, select your meals (or let us choose), and we deliver on your selected days. Meals arrive in insulated packaging, staying fresh for up to 4 days in the fridge." },
  { q: "Are the meals fresh or frozen?", a: "All our meals are fresh, never frozen. We prepare everything in our commercial kitchen daily using locally-sourced ingredients. This ensures maximum nutrition and flavor in every bite." },
  { q: "Can I customize my meals for dietary restrictions?", a: "Absolutely! We accommodate gluten-free, dairy-free, vegetarian, vegan, keto, and paleo diets. During sign-up, you'll indicate your preferences and allergies, and we'll tailor your plan accordingly." },
  { q: "How far in advance do I need to order?", a: "Orders need to be placed by Sunday midnight for the following week's deliveries. We require advance notice to source the freshest local ingredients and prepare your meals properly." },
  { q: "What areas do you deliver to?", a: "We currently deliver throughout the greater Los Angeles area, including Pasadena, Glendale, Burbank, Santa Monica, West Hollywood, Beverly Hills, and surrounding communities. Enter your zip code at checkout to confirm availability." },
  { q: "How do I heat my meals?", a: "Most meals can be heated in 2-3 minutes in the microwave or 10-15 minutes in the oven at 350°F. Detailed heating instructions are included on every meal label. Salads and some breakfast items are served cold." },
  { q: "Can I pause or cancel my subscription?", a: "Yes! You can pause, modify, or cancel your subscription at any time through your online account with at least 72 hours notice before your next delivery. No hidden fees or penalties." },
  { q: "Do you use organic ingredients?", a: "We prioritize organic and locally-sourced ingredients whenever possible. All our proteins are antibiotic-free and hormone-free. We source from trusted local farms and suppliers who share our commitment to quality." },
];

// ─── BOWL BUILDER DATA ─────────────────────────────────────────────────────────
const BOWL_BASES = [
  { name: "Brown Rice", cal: 220, protein: 5, carbs: 46, fat: 2, price: 0 },
  { name: "Quinoa", cal: 185, protein: 8, carbs: 34, fat: 3, price: 0.5 },
  { name: "Mixed Greens", cal: 25, protein: 2, carbs: 4, fat: 0, price: 0 },
  { name: "Cauliflower Rice", cal: 80, protein: 4, carbs: 12, fat: 1, price: 1 },
];
const BOWL_PROTEINS = [
  { name: "Grilled Chicken", cal: 165, protein: 31, carbs: 0, fat: 4, price: 4, img: IMGS.chicken },
  { name: "Salmon", cal: 208, protein: 28, carbs: 0, fat: 11, price: 5, img: IMGS.salmon },
  { name: "Grass-fed Steak", cal: 250, protein: 26, carbs: 0, fat: 17, price: 6, img: IMGS.steak },
  { name: "Organic Tofu", cal: 144, protein: 17, carbs: 3, fat: 9, price: 3, img: IMGS.bProtein },
];
const BOWL_VEGGIES = [
  { name: "Roasted Broccoli", cal: 55, protein: 4, carbs: 10, fat: 1, price: 1 },
  { name: "Sweet Potato", cal: 103, protein: 2, carbs: 24, fat: 0, price: 1 },
  { name: "Avocado", cal: 160, protein: 2, carbs: 9, fat: 15, price: 1.5 },
  { name: "Spinach", cal: 23, protein: 3, carbs: 3, fat: 0, price: 0.5 },
  { name: "Roasted Peppers", cal: 46, protein: 1, carbs: 10, fat: 0, price: 1 },
  { name: "Cherry Tomatoes", cal: 35, protein: 1, carbs: 7, fat: 0, price: 0.75 },
];
const BOWL_SAUCES = [
  { name: "Tahini", cal: 89, protein: 3, carbs: 3, fat: 8, price: 0.5 },
  { name: "Chimichurri", cal: 70, protein: 0, carbs: 2, fat: 7, price: 0.5 },
  { name: "Miso Ginger", cal: 45, protein: 2, carbs: 8, fat: 1, price: 0.5 },
  { name: "Lemon Herb", cal: 55, protein: 0, carbs: 2, fat: 6, price: 0.5 },
];

// ─── LOGO SVG ────────────────────────────────────────────────────────────────
const LogoSVG = ({ size = 28 }) => (
  <svg viewBox="0 0 60 72" fill="none" width={size} height={size}>
    <path d="M34 23L44.5 12.7c0 0-1.5-4.2-6.3-4.5L28 25.5 34 23Z" fill="#2B6B22" />
    <path d="M0 33.8C0 33.8 22 22.7 59.3 31.2c0 0 0-8.5-5.3-9.6C48.7 20.3 33 22.8 24.6 20c-8.4-2.8-21-8.8-24.6 13.8Z" fill="#DB5E2C" />
    <path d="M59.7 45.2c0 0 1-4.2 .3-11.5C60 33.7 22 27.4 .3 42.2c0 0-.4 6.5 6.7 18.2c0 0 15.9-16.7 52.7-15Z" fill="#DB5E2C" />
    <path d="M58.3 49.8c0 0-29.9-1.2-48.7 17.7c0 0 0 4.2 10.8 5.2c0 0 12.8-19.4 35.9-16.9c0 0 1.5-.3 2-6Z" fill="#DB5E2C" />
    <path d="M10.1 .4c0 0-1.2 19.9 23.4 16.9c0 0 2.8-20.4-23.4-16.9Z" fill="#2B6B22" />
  </svg>
);

// ═══════════════════════════════════════════════════════════════════════════════
// ─── PAGE COMPONENTS ──────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

function HomePage({ onNavigate }) {
  const [activeGoal, setActiveGoal] = useState(2);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [bowlIndex, setBowlIndex] = useState(0);

  const BOWL_DISHES = [
    {
      title: "Lemon Herb Garlic Chicken", sub: "w/ Organic Quinoa", img: IMGS.bowlDish,
      protein: "42g", carbs: "38g", fats: "18g", proteinPct: 70, carbsPct: 50, fatsPct: 30
    },
    {
      title: "Miso Glazed Salmon", sub: "w/ Brown Rice", img: IMGS.salmon,
      protein: "38g", carbs: "28g", fats: "22g", proteinPct: 63, carbsPct: 35, fatsPct: 37
    },
    {
      title: "Chimichurri Steak", sub: "w/ Mixed Greens", img: IMGS.steak,
      protein: "46g", carbs: "18g", fats: "28g", proteinPct: 77, carbsPct: 23, fatsPct: 47
    },
  ];

  const currentBowl = BOWL_DISHES[bowlIndex];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* RIGHT SECTION NAV */}
      <div className="section-nav">
        {SECTION_NAV.map((label, i) => (
          <button key={label} className={`section-nav__item ${activeSection === i ? "section-nav__item--active" : ""}`} onClick={() => setActiveSection(i)}>
            <span className="section-nav__label">{label}</span>
            <div className="section-nav__line" />
          </button>
        ))}
      </div>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero__bg">
          <img src={IMGS.heroBg} alt="" className="hero__bg-img" />
          <div className="hero__bg-overlay" />
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__grid" />
        </div>
        <div className="hero__food-visual">
          <div className="hero__food-glow" />
          <img src="https://i.pinimg.com/736x/5a/1c/d5/5a1cd5338ff857d88497ab294f5f2285.jpg" alt="Fresh healthy meal bowl" className="hero__food-img" />
          <div className="hero__food-tag hero__food-tag--1"><img src={IMGS.tagVeg} alt="Vegetables" /><span>Vegetables</span></div>
          <div className="hero__food-tag hero__food-tag--2"><img src={IMGS.tagGrain} alt="Grains" /><span>Grains</span></div>
          <div className="hero__food-tag hero__food-tag--3"><img src={IMGS.tagProtein} alt="Proteins" /><span>Proteins</span></div>
        </div>
        <div className="hero__inner">
          <div className="hero__tagline"><span className="hero__tagline-dot" /> It's a Lifestyle</div>
          <h1 className="hero__h1">EAT local,<br />EAT healthy,<br /><em>EATnaked.</em></h1>
          <div className="hero__left-info">
            <p className="hero__left-label">From Our Kitchen<br />to Your Door</p>
            <p className="hero__sub">Healthy eating made effortless. Fuel your body and free your time.</p>
          </div>
          <div className="hero__ctas">
            <button className="btn btn--primary" onClick={() => onNavigate("order")}><span>↗</span> Order Now</button>
            <button className="btn btn--ghost" onClick={() => onNavigate("about")}>Learn More</button>
          </div>
          <div className="hero__tags">{["Bold", "Fresh", "Tailored"].map(t => <span key={t} className="hero__tag">{t}</span>)}</div>
        </div>
        <div className="hero__scroll"><span>Scroll</span><div className="hero__scroll-line" /></div>
      </section>

      {/* DELIVERED */}
      <section className="delivered" id="about">
        <div className="delivered__inner">
          <div className="delivered__text">
            <span className="section-tag">Fresh &amp; Never Frozen</span>
            <h2 className="delivered__h2">Homemade Meals,<br />Delivered Daily</h2>
            <p className="delivered__p">Streamlined deliveries that accommodate YOUR lifestyle. From our kitchen straight to your door — every single day.</p>
            <button className="btn btn--primary" onClick={() => onNavigate("plan")}><span>↗</span> Start Your Plan</button>
          </div>
          <div className="delivered__visual">
            <div className="delivered__card">
              <img src={IMGS.deliveredCard} alt="Fresh meal preparation" className="delivered__card-img" />
              <div className="delivered__card-overlay"><h3>Fresh, Never Frozen</h3><p>Streamlined deliveries that accommodate YOUR lifestyle.</p></div>
            </div>
            <div className="delivered__stats">
              {[{ n: "500+", label: "Meals Weekly" }, { n: "100%", label: "Fresh Ingredients" }, { n: "5★", label: "Customer Rating" }].map(({ n, label }) => (
                <div key={label} className="delivered__stat"><strong>{n}</strong><span>{label}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GOALS */}
      <section className="goals" id="goals">
        <div className="goals__inner">
          <div className="goals__header">
            <span className="section-tag">Personalized Plans</span>
            <h2 className="goals__h2">Whatever Your Goal</h2>
            <p>High quality meals for ANY lifestyle</p>
          </div>
          <div className="goals__layout">
            <div className="goals__tabs">
              {GOALS.map((g, i) => (
                <button key={g.title} className={`goals__tab ${activeGoal === i ? "goals__tab--active" : ""}`} onClick={() => setActiveGoal(i)} style={{ "--accent": g.color }}>
                  <div className="goals__tab-left"><img src={g.img} alt={g.title} className="goals__tab-img" /><span className="goals__tab-title">{g.title}</span></div>
                  <span className="goals__tab-tag">• {g.tag}</span>
                </button>
              ))}
            </div>
            <div className="goals__panel">
              {GOALS.map((g, i) => (
                <div key={g.title} className={`goals__detail ${activeGoal === i ? "goals__detail--active" : ""}`} style={{ "--accent": g.color }}>
                  <div className="goals__detail-top">
                    <div className="goals__detail-title"><img src={g.img} alt={g.title} className="goals__detail-hero-img" /><span>{g.title}</span></div>
                    <div className="goals__ring-wrap">
                      <svg viewBox="0 0 60 60" className="goals__ring-svg">
                        <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                        <circle cx="30" cy="30" r="24" fill="none" stroke={g.color} strokeWidth="4" strokeDasharray="150.8" strokeDashoffset={150.8 - (150.8 * (parseInt(g.kcalIdeal.replace(",", "")) / 3000))} strokeLinecap="round" transform="rotate(-90 30 30)" />
                      </svg>
                      <span className="goals__ring-pct">{Math.round((parseInt(g.kcalIdeal.replace(",", "")) / 3000) * 100)}%</span>
                    </div>
                    <span className="goals__detail-tag">• {g.tag}</span>
                  </div>
                  <div className="goals__kcal">
                    <div className="goals__kcal-item"><span>Your Kcal now</span><strong>{g.kcalNow}</strong></div>
                    <div className="goals__kcal-arrow">→</div>
                    <div className="goals__kcal-item"><span>Your ideal Kcal</span><strong style={{ color: g.color }}>{g.kcalIdeal}</strong></div>
                  </div>
                  <div className="goals__bar-wrap">
                    <div className="goals__bar">
                      <div className="goals__bar-fill" style={{ width: `${(parseInt(g.kcalNow.replace(",", "")) / 3000) * 100}%` }} />
                      <div className="goals__bar-ideal" style={{ left: `${(parseInt(g.kcalIdeal.replace(",", "")) / 3000) * 100}%` }} />
                    </div>
                  </div>
                  <div className="goals__meals">
                    {Object.entries(g.meals).map(([time, meal]) => (
                      <div key={time} className="goals__meal">
                        <span className="goals__meal-time">{time.charAt(0).toUpperCase() + time.slice(1)}</span>
                        <span className="goals__meal-name">{meal.name}</span>
                        <img src={meal.img} alt={meal.name} className="goals__meal-img" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="partners" id="partners">
        <div className="partners__inner">
          <h2 className="partners__h2">Reputable Partners That EATnaked</h2>
          <div className="partners__grid">
            {PARTNERS.map(p => (
              <div key={p.name} className="partner-card">
                <div className="partner-card__tag">Partner</div>
                <div className="partner-card__name">{p.name}</div>
                <p className="partner-card__desc">{p.desc}</p>
                <div className="partner-card__glow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIFESTYLE */}
      <section className="lifestyle" id="lifestyle">
        <div className="lifestyle__inner">
          <div className="lifestyle__header">
            <span className="section-tag">For Every Life</span>
            <h2 className="lifestyle__h2">Designed for Your Taste,<br />Built for Your Day.</h2>
          </div>
          <div className="lifestyle__cards">
            {DESIGN_CARDS.map(c => (
              <div key={c.title} className="lifestyle-card">
                <div className="lifestyle-card__img-wrap"><img src={c.img} alt={c.title} className="lifestyle-card__img" /><div className="lifestyle-card__img-overlay" /></div>
                <div className="lifestyle-card__body">
                  <h3 className="lifestyle-card__title">{c.title}</h3>
                  <p className="lifestyle-card__sub">{c.sub}</p>
                  <p className="lifestyle-card__desc">{c.desc}</p>
                  <button className="lifestyle-card__btn" onClick={() => onNavigate("meals", c.category)}>View Meals →</button>
                </div>
                <div className="lifestyle-card__glow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOWL */}
      <section className="bowl" id="ingredients">
        <div className="bowl__inner">
          <div className="bowl__header">
            <span className="section-tag">Ingredients that matter</span>
            <h2 className="bowl__h2">{currentBowl.title}<br />{currentBowl.sub}</h2></div>
          <div className="bowl__layout">
            <div className="bowl__visual">
              <div className="bowl__plate">
                <div className="bowl__plate-center"><img src={currentBowl.img} alt={currentBowl.title} className="bowl__plate-img" /></div>
                <div className="bowl__ring bowl__ring--1" />
                <div className="bowl__ring bowl__ring--2" />
                <div className="bowl__ring bowl__ring--3" />
                {BOWL_ITEMS.map((item, i) => {
                  const angle = (i / BOWL_ITEMS.length) * 360 - 90;
                  const rad = (angle * Math.PI) / 180;
                  const x = 50 + 44 * Math.cos(rad);
                  const y = 50 + 44 * Math.sin(rad);
                  return (
                    <div key={item.label} className="bowl__item" style={{ left: `${x}%`, top: `${y}%` }}>
                      <div className="bowl__item-pill"><img src={item.img} alt={item.label} className="bowl__item-img" /><span className="bowl__item-label">{item.label}</span></div>
                    </div>
                  );
                })}
                <button className="bowl__nav bowl__nav--prev"
                  onClick={() => setBowlIndex(i => (i - 1 + BOWL_DISHES.length) % BOWL_DISHES.length)}>←</button>
                <button className="bowl__nav bowl__nav--next"
                  onClick={() => setBowlIndex(i => (i + 1) % BOWL_DISHES.length)}>→</button>
              </div>
            </div>
            <div className="bowl__info">
              <p className="bowl__desc">Every bowl is crafted with the finest locally-sourced ingredients, balanced for your specific nutritional needs.</p>
              <div className="bowl__macros">
                <div className="bowl__macro">
                  <div className="bowl__macro-top"><span>Protein</span><strong>{currentBowl.protein}</strong></div>
                  <div className="bowl__macro-bar"><div className="bowl__macro-fill" style={{ width: currentBowl.proteinPct + "%" }} /></div>
                </div>
                <div className="bowl__macro">
                  <div className="bowl__macro-top"><span>Carbs</span><strong>{currentBowl.carbs}</strong></div>
                  <div className="bowl__macro-bar"><div className="bowl__macro-fill" style={{ width: currentBowl.carbsPct + "%" }} /></div>
                </div>
                <div className="bowl__macro">
                  <div className="bowl__macro-top"><span>Fats</span><strong>{currentBowl.fats}</strong></div>
                  <div className="bowl__macro-bar"><div className="bowl__macro-fill" style={{ width: currentBowl.fatsPct + "%" }} /></div>
                </div>
              </div>
              <button className="btn btn--primary" onClick={() => onNavigate("bowl-builder")}><span>↗</span> Build Your Bowl</button>
            </div>
          </div>
        </div>
      </section>

      {/* KITCHEN */}
      <section className="action" id="kitchen">
        <div className="action__inner">
          <div className="action__text">
            <span className="section-tag">Where The Magic Begins</span>
            <h2 className="action__h2">Our kitchen<br />In <em>Action</em></h2>
            <p>Passionate culinary chefs and skilled dietitians — blending expertise with heart. We bring together decades of experience, a shared love for nourishing others, and a deep commitment to our community.</p>
          </div>
          <div className="action__visual">
            <div className="action__video-placeholder">
              <img src={IMGS.kitchen} alt="Our kitchen in action" className="action__kitchen-img" />
              <div className="action__video-overlay"><div className="action__play">▶</div><p>Kitchen Showreel</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="quality" id="quality">
        <div className="quality__inner">
          <div className="quality__col"><span className="section-tag">Fresh &amp; High Quality Ingredients</span><h2 className="quality__h2">From our kitchen</h2></div>
          <div className="quality__divider">→</div>
          <div className="quality__col"><span className="section-tag">For An Incredible Healthy Life</span><h2 className="quality__h2">To your table</h2></div>
        </div>
        <div className="quality__banner">
          <div className="quality__banner-track">
            {["Fresh", "Local", "Organic", "Nutritious", "Delicious", "Chef-Made", "Daily", "Fresh", "Local", "Organic", "Nutritious", "Delicious", "Chef-Made", "Daily"].map((w, i) => (
              <span key={i} className="quality__banner-word">{w} <span className="quality__dot">✦</span></span>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials" id="community">
        <div className="testimonials__floats">
          <img src={IMGS.floatTomato} alt="" className="float-item float-item--tomato" />
          <img src={IMGS.floatLemon} alt="" className="float-item float-item--lemon" />
        </div>
        <div className="testimonials__inner">
          <div className="testimonials__header">
            <span className="section-tag">It's a Lifestyle</span>
            <h2 className="testimonials__h2">Are you ready to EATnaked?</h2>
            <p>Customize Your Plan, or Let Us Choose For You.</p>
            <button className="btn btn--primary" onClick={() => onNavigate("plan")}><span>↗</span> Get Started</button>
          </div>
          <div className="testimonials__track">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testi-card">
                <div className="testi-card__quote">"</div>
                <p className="testi-card__text">{t.quote}</p>
                <div className="testi-card__author">
                  <div className="testi-card__avatar">{t.name[0]}</div>
                  <div><strong>{t.name}</strong><span>{t.role}</span></div>
                </div>
                <div className="testi-card__glow" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ─── ABOUT PAGE ──────────────────────────────────────────────────────────────
function AboutPage() {
  return (
    <div className="page-content">
      <div className="page-hero" style={{ backgroundImage: `url(${IMGS.about1})` }}>
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag">Our Story</span>
          <h1 className="page-hero__h1">About EATnaked</h1>
          <p>Born in Pasadena. Built for the LA lifestyle.</p>
        </div>
      </div>
      <div className="page-body">
        <div className="about-grid">
          <div className="about-text">
            <span className="section-tag">Who We Are</span>
            <h2>More than a meal service</h2>
            <p>EATnaked was founded on a simple belief: eating healthy shouldn't be hard. We're a team of passionate chefs, nutritionists, and food lovers based in Pasadena, California who believe that what you eat defines how you live.</p>
            <p>Every meal we prepare uses locally-sourced, seasonal ingredients from trusted farms across Southern California. We never freeze our food, never use artificial preservatives, and never compromise on quality.</p>
            <p>From professional athletes to busy families, we've crafted plans for every lifestyle — because great nutrition shouldn't have a one-size-fits-all approach.</p>
          </div>
          <div className="about-image">
            <img src={IMGS.about2} alt="Our kitchen" />
            <div className="about-stat-cards">
              {[{ n: "2018", label: "Founded" }, { n: "50K+", label: "Meals Served" }, { n: "100%", label: "Fresh Daily" }].map(s => (
                <div key={s.label} className="about-stat"><strong>{s.n}</strong><span>{s.label}</span></div>
              ))}
            </div>
          </div>
        </div>

        <div className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            {[
              { icon: "🌿", title: "Fresh First", desc: "Every ingredient is hand-selected and sourced fresh. No freezers, no shortcuts." },
              { icon: "🧑‍🍳", title: "Chef-Crafted", desc: "Our culinary team brings restaurant-quality cooking to your everyday meals." },
              { icon: "🥦", title: "Nutritionist Approved", desc: "Every meal is reviewed by registered dieticians for optimal macros." },
              { icon: "🚚", title: "Daily Delivery", desc: "We deliver fresh to your door, fitting around YOUR schedule — not ours." },
            ].map(v => (
              <div key={v.title} className="value-card">
                <div className="value-card__icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="team-section">
          <h2>The Team Behind Your Meals</h2>
          <p className="team-intro">A passionate group of culinary professionals, nutritionists, and food advocates dedicated to changing the way LA eats.</p>
          <div className="team-grid">
            {[
              { name: "Chef Marcus L.", role: "Executive Chef", initials: "ML" },
              { name: "Dr. Sarah K.", role: "Head Nutritionist", initials: "SK" },
              { name: "Alex R.", role: "Operations Director", initials: "AR" },
              { name: "Jamie T.", role: "Sourcing & Quality", initials: "JT" },
            ].map(m => (
              <div key={m.name} className="team-card">
                <div className="team-card__avatar">{m.initials}</div>
                <strong>{m.name}</strong>
                <span>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MENU PAGE ───────────────────────────────────────────────────────────────
function MenuPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Breakfast", "Lunch", "Dinner"];
  const filtered = activeFilter === "All" ? MENU_ITEMS : MENU_ITEMS.filter(m => m.cat === activeFilter);

  return (
    <div className="page-content">
      <div className="page-hero page-hero--short">
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag">Our Menu</span>
          <h1 className="page-hero__h1">This Week's Menu</h1>
          <p>Fresh, nutritionist-approved meals crafted daily.</p>
        </div>
      </div>
      <div className="page-body">
        <div className="menu-filters">
          {filters.map(f => (
            <button key={f} className={`filter-btn ${activeFilter === f ? "filter-btn--active" : ""}`} onClick={() => setActiveFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="menu-grid">
          {filtered.map((item, i) => (
            <div key={i} className="menu-card">
              <div className="menu-card__img-wrap">
                <img src={item.img} alt={item.name} className="menu-card__img" />
                <span className="menu-card__cat">{item.cat}</span>
              </div>
              <div className="menu-card__body">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="menu-card__macros">
                  <span><strong>{item.cal}</strong> cal</span>
                  <span><strong>{item.protein}g</strong> protein</span>
                  <span><strong>{item.carbs}g</strong> carbs</span>
                  <span><strong>{item.fat}g</strong> fat</span>
                </div>
                <button className="btn btn--primary menu-card__btn" onClick={() => onNavigate("order")}>Add to Plan</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── JUICE NAKED PAGE ─────────────────────────────────────────────────────────
function JuicePage({ onNavigate }) {
  return (
    <div className="page-content">
      <div className="page-hero" style={{ background: "linear-gradient(135deg, #0a2010 0%, #0a0a0a 100%)" }}>
        <div className="page-hero__overlay" style={{ opacity: 0.3 }} />
        <div className="page-hero__inner">
          <span className="section-tag" style={{ color: "#3EB649", borderColor: "rgba(62,182,73,0.3)" }}>JUICEnaked</span>
          <h1 className="page-hero__h1">Pure. Cold-Pressed. <em style={{ color: "#3EB649" }}>Naked.</em></h1>
          <p>No fillers. No added sugar. Just raw, honest nutrition in every bottle.</p>
        </div>
      </div>
      <div className="page-body">
        <div className="juice-intro">
          <h2>Why Cold-Pressed?</h2>
          <p>Cold-pressed juicing preserves up to 5x more vitamins, minerals and enzymes than traditional juicing methods. We slow-press every bottle to extract maximum nutrition — never heat, never pasteurize.</p>
        </div>
        <div className="juice-grid">
          {JUICE_ITEMS.map((j, i) => (
            <div key={i} className="juice-card" style={{ "--jcolor": j.color }}>
              <div className="juice-card__img-wrap">
                <img src={j.img} alt={j.name} className="juice-card__img" />
                <div className="juice-card__glow" />
              </div>
              <div className="juice-card__body">
                <span className="juice-card__cal">{j.cal} cal</span>
                <h3>{j.name}</h3>
                <p>{j.desc}</p>
                <button className="btn juice-card__btn" onClick={() => onNavigate("order")}>Add to Order</button>
              </div>
            </div>
          ))}
        </div>

        <div className="juice-cta">
          <h2>Ready to Juice Naked?</h2>
          <p>Add a juice bundle to any meal plan and save 20%.</p>
          <button className="btn btn--primary" onClick={() => onNavigate("order")}><span>↗</span> Order Now</button>
        </div>
      </div>
    </div>
  );
}

// ─── COMMUNITY PAGE ───────────────────────────────────────────────────────────
function CommunityPage() {
  return (
    <div className="page-content">
      <div className="page-hero page-hero--short">
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag">Community</span>
          <h1 className="page-hero__h1">The EATnaked Family</h1>
          <p>Thousands of people. One healthy lifestyle.</p>
        </div>
      </div>
      <div className="page-body">
        <div className="community-stats">
          {[{ n: "12K+", label: "Active Members" }, { n: "98%", label: "Satisfaction Rate" }, { n: "4.9★", label: "Average Rating" }, { n: "3yrs", label: "Avg. Customer Lifespan" }].map(s => (
            <div key={s.label} className="community-stat"><strong>{s.n}</strong><span>{s.label}</span></div>
          ))}
        </div>

        <div className="community-testimonials">
          <h2>What Our Community Says</h2>
          <div className="testimonials__track" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testi-card">
                <div className="testi-card__quote">"</div>
                <p className="testi-card__text">{t.quote}</p>
                <div className="testi-card__author">
                  <div className="testi-card__avatar">{t.name[0]}</div>
                  <div><strong>{t.name}</strong><span>{t.role}</span></div>
                </div>
                <div className="testi-card__glow" />
              </div>
            ))}
          </div>
        </div>

        <div className="partners-section">
          <h2>Our Partner Network</h2>
          <div className="partners__grid">
            {PARTNERS.map(p => (
              <div key={p.name} className="partner-card">
                <div className="partner-card__tag">Partner</div>
                <div className="partner-card__name">{p.name}</div>
                <p className="partner-card__desc">{p.desc}</p>
                <div className="partner-card__glow" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true);
    }
  };

  return (
    <div className="page-content">
      <div className="page-hero page-hero--short">
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag">Get In Touch</span>
          <h1 className="page-hero__h1">Contact Us</h1>
          <p>We're here to help. Reach out anytime.</p>
        </div>
      </div>
      <div className="page-body">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Reach Out</h2>
            <div className="contact-items">
              {[
                { icon: "📞", label: "Phone", val: "+1 909-276-5351", href: "tel:+19092765351" },
                { icon: "📧", label: "Email", val: "connect@eatnaked.co", href: "mailto:connect@eatnaked.co" },
                { icon: "📍", label: "Address", val: "2032 Lincoln Ave., Pasadena, CA 91001", href: "#" },
                { icon: "🕐", label: "Hours", val: "Mon–Fri: 7am–7pm | Sat–Sun: 8am–5pm", href: null },
              ].map(c => (
                <div key={c.label} className="contact-item">
                  <span className="contact-item__icon">{c.icon}</span>
                  <div>
                    <span className="contact-item__label">{c.label}</span>
                    {c.href ? <a href={c.href} className="contact-item__val">{c.val}</a> : <p className="contact-item__val">{c.val}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="contact-socials">
              <h3>Follow Us</h3>
              <div className="contact-social-links">
                {["Facebook", "Instagram", "TikTok"].map(s => <a key={s} href="#" className="social-pill">{s}</a>)}
              </div>
            </div>
          </div>
          <div className="contact-form-wrap">
            {sent ? (
              <div className="form-success">
                <div className="form-success__icon">✓</div>
                <h3>Message Sent!</h3>
                <p>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <div className="contact-form">
                <h2>Send a Message</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="john@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Phone (Optional)</label>
                  <input type="tel" placeholder="+1 (XXX) XXX-XXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea placeholder="How can we help you?" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <button className="btn btn--primary" onClick={handleSubmit}><span>↗</span> Send Message</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FAQ PAGE ─────────────────────────────────────────────────────────────────
function FAQPage() {
  const [open, setOpen] = useState(null);
  return (
    <div className="page-content">
      <div className="page-hero page-hero--short">
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag">Help Center</span>
          <h1 className="page-hero__h1">Frequently Asked Questions</h1>
          <p>Everything you need to know about EATnaked.</p>
        </div>
      </div>
      <div className="page-body">
        <div className="faq-list">
          {FAQ_DATA.map((faq, i) => (
            <div key={i} className={`faq-item ${open === i ? "faq-item--open" : ""}`}>
              <button className="faq-item__q" onClick={() => setOpen(open === i ? null : i)}>
                <span>{faq.q}</span>
                <span className="faq-item__icon">{open === i ? "−" : "+"}</span>
              </button>
              <div className="faq-item__a"><p>{faq.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── LOGIN / REGISTER PAGES ───────────────────────────────────────────────────
function AuthPage({ mode, onNavigate }) {
  const [tab, setTab] = useState(mode || "login");
  const [form, setForm] = useState({ email: "", password: "", name: "", confirm: "" });
  const [done, setDone] = useState(false);

  const handleSubmit = () => { if (form.email && form.password) setDone(true); };

  if (done) return (
    <div className="page-content">
      <div className="auth-success">
        <div className="form-success__icon">✓</div>
        <h2>{tab === "login" ? "Welcome back!" : "Account Created!"}</h2>
        <p>{tab === "login" ? "You're now signed in." : "Your EATnaked account is ready."}</p>
        <button className="btn btn--primary" onClick={() => onNavigate("home")}>Go to Home</button>
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-logo"><LogoSVG size={40} /><span>EATnaked</span></div>
          <div className="auth-tabs">
            <button className={`auth-tab ${tab === "login" ? "auth-tab--active" : ""}`} onClick={() => setTab("login")}>Login</button>
            <button className={`auth-tab ${tab === "register" ? "auth-tab--active" : ""}`} onClick={() => setTab("register")}>Register</button>
          </div>
          {tab === "register" && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>
          {tab === "register" && (
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="••••••••" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} />
            </div>
          )}
          <button className="btn btn--primary auth-submit" onClick={handleSubmit}>
            <span>↗</span>{tab === "login" ? "Sign In" : "Create Account"}
          </button>
          {tab === "login" && <p className="auth-forgot"><a href="#">Forgot password?</a></p>}
          <p className="auth-switch">
            {tab === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setTab(tab === "login" ? "register" : "login")}>{tab === "login" ? "Register" : "Login"}</button>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── ORDER PAGE ───────────────────────────────────────────────────────────────
function OrderPage({ onNavigate }) {
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState(null);
  const [frequency, setFrequency] = useState(null);
  const [goal, setGoal] = useState(null);
  const [meals, setMeals] = useState([]);
  const [delivery, setDelivery] = useState({ name: "", email: "", address: "", zip: "", phone: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const PLANS = [
    { id: "starter", name: "Starter", meals: 5, price: 59, desc: "5 meals / week — perfect for dipping your toes in" },
    { id: "essential", name: "Essential", meals: 10, price: 109, desc: "10 meals / week — our most popular plan" },
    { id: "pro", name: "Pro", meals: 15, price: 149, desc: "15 meals / week — full nutrition coverage" },
    { id: "elite", name: "Elite", meals: 21, price: 189, desc: "21 meals / week — breakfast, lunch & dinner every day" },
  ];

  const handleSubmit = () => {
    if (delivery.name && delivery.email && delivery.address) setSubmitted(true);
  };

  if (submitted) return (
    <div className="page-content">
      <div className="auth-success">
        <div className="form-success__icon">🎉</div>
        <h2>Order Confirmed!</h2>
        <p>Welcome to EATnaked, {delivery.name}! We'll send your confirmation to {delivery.email}.</p>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginTop: "8px" }}>Your first delivery arrives within 2–3 business days.</p>
        <button className="btn btn--primary" style={{ marginTop: "24px" }} onClick={() => onNavigate("home")}>Back to Home</button>
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="page-hero page-hero--short">
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag">Get Started</span>
          <h1 className="page-hero__h1">Order Your Plan</h1>
          <p>Fresh, chef-crafted meals delivered to your door.</p>
        </div>
      </div>
      <div className="page-body">
        {/* Stepper */}
        <div className="order-stepper">
          {["Choose Plan", "Your Goal", "Select Meals", "Delivery"].map((s, i) => (
            <div key={s} className={`order-step ${step === i + 1 ? "order-step--active" : ""} ${step > i + 1 ? "order-step--done" : ""}`}>
              <div className="order-step__num">{step > i + 1 ? "✓" : i + 1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="order-section">
            <h2>Choose Your Plan</h2>
            <p className="order-section__sub">How many meals do you want each week?</p>
            <div className="plan-grid">
              {PLANS.map(p => (
                <div key={p.id} className={`plan-card ${plan === p.id ? "plan-card--active" : ""}`} onClick={() => setPlan(p.id)}>
                  <div className="plan-card__name">{p.name}</div>
                  <div className="plan-card__price"><strong>${p.price}</strong><span>/week</span></div>
                  <div className="plan-card__meals">{p.meals} meals</div>
                  <p className="plan-card__desc">{p.desc}</p>
                  {plan === p.id && <div className="plan-card__check">✓</div>}
                </div>
              ))}
            </div>
            <div className="order-freq">
              <h3>Delivery Frequency</h3>
              <div className="freq-opts">
                {["Daily", "3x per week", "5x per week"].map(f => (
                  <button key={f} className={`freq-btn ${frequency === f ? "freq-btn--active" : ""}`} onClick={() => setFrequency(f)}>{f}</button>
                ))}
              </div>
            </div>
            <button className="btn btn--primary" disabled={!plan || !frequency} onClick={() => setStep(2)}>Continue →</button>
          </div>
        )}

        {step === 2 && (
          <div className="order-section">
            <h2>What's Your Goal?</h2>
            <p className="order-section__sub">We'll tailor your meals accordingly.</p>
            <div className="goal-select-grid">
              {GOALS.map(g => (
                <div key={g.title} className={`goal-select-card ${goal === g.title ? "goal-select-card--active" : ""}`} style={{ "--accent": g.color }} onClick={() => setGoal(g.title)}>
                  <img src={g.img} alt={g.title} />
                  <div>
                    <strong>{g.title}</strong>
                    <span>{g.tag}</span>
                  </div>
                  {goal === g.title && <div className="plan-card__check">✓</div>}
                </div>
              ))}
            </div>
            <div className="order-nav">
              <button className="btn btn--ghost" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn--primary" disabled={!goal} onClick={() => setStep(3)}>Continue →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="order-section">
            <h2>Select Your Meals</h2>
            <p className="order-section__sub">Choose what you'd like this week (or we'll pick for you).</p>
            <div className="meal-select-grid">
              {MENU_ITEMS.map((m, i) => (
                <div key={i} className={`meal-select-card ${meals.includes(m.name) ? "meal-select-card--active" : ""}`}
                  onClick={() => setMeals(prev => prev.includes(m.name) ? prev.filter(x => x !== m.name) : [...prev, m.name])}>
                  <img src={m.img} alt={m.name} className="meal-select-card__img" />
                  <div className="meal-select-card__body">
                    <span className="meal-select-card__cat">{m.cat}</span>
                    <strong>{m.name}</strong>
                    <span className="meal-select-card__cal">{m.cal} cal • {m.protein}g protein</span>
                  </div>
                  {meals.includes(m.name) && <div className="plan-card__check">✓</div>}
                </div>
              ))}
            </div>
            <div className="order-nav">
              <button className="btn btn--ghost" onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn--primary" onClick={() => setStep(4)}>Continue →</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="order-section">
            <h2>Delivery Details</h2>
            <p className="order-section__sub">Where should we deliver your meals?</p>
            <div className="delivery-form">
              <div className="form-row">
                <div className="form-group"><label>Full Name</label><input type="text" placeholder="Your Name" value={delivery.name} onChange={e => setDelivery({ ...delivery, name: e.target.value })} /></div>
                <div className="form-group"><label>Email</label><input type="email" placeholder="you@email.com" value={delivery.email} onChange={e => setDelivery({ ...delivery, email: e.target.value })} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Phone</label><input type="tel" placeholder="+1 (XXX) XXX-XXXX" value={delivery.phone} onChange={e => setDelivery({ ...delivery, phone: e.target.value })} /></div>
                <div className="form-group"><label>ZIP Code</label><input type="text" placeholder="90001" value={delivery.zip} onChange={e => setDelivery({ ...delivery, zip: e.target.value })} /></div>
              </div>
              <div className="form-group"><label>Delivery Address</label><input type="text" placeholder="123 Main St, Los Angeles, CA" value={delivery.address} onChange={e => setDelivery({ ...delivery, address: e.target.value })} /></div>
              <div className="form-group"><label>Delivery Notes (Optional)</label><textarea placeholder="Leave at door, ring bell, etc." rows={3} value={delivery.notes} onChange={e => setDelivery({ ...delivery, notes: e.target.value })} /></div>
            </div>
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-row"><span>Plan</span><strong>{PLANS.find(p => p.id === plan)?.name}</strong></div>
              <div className="summary-row"><span>Goal</span><strong>{goal}</strong></div>
              <div className="summary-row"><span>Frequency</span><strong>{frequency}</strong></div>
              <div className="summary-row"><span>Meals Selected</span><strong>{meals.length || "Chef's Choice"}</strong></div>
              <div className="summary-row summary-row--total"><span>Weekly Total</span><strong>${PLANS.find(p => p.id === plan)?.price}</strong></div>
            </div>
            <div className="order-nav">
              <button className="btn btn--ghost" onClick={() => setStep(3)}>← Back</button>
              <button className="btn btn--primary" onClick={handleSubmit}><span>↗</span> Place Order</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PLAN PAGE (same as Order) ────────────────────────────────────────────────
function PlanPage({ onNavigate }) { return <OrderPage onNavigate={onNavigate} />; }

// ─── MEALS PAGE (lifestyle category) ──────────────────────────────────────────
function MealsPage({ category, onNavigate }) {
  const data = MEAL_CATEGORIES[category] || MEAL_CATEGORIES.professional;
  return (
    <div className="page-content">
      <div className="page-hero page-hero--short">
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag" style={{ color: data.color, borderColor: `${data.color}44` }}>{data.subtitle}</span>
          <h1 className="page-hero__h1">{data.title}</h1>
          <p>{data.desc}</p>
        </div>
      </div>
      <div className="page-body">
        <div className="menu-grid">
          {data.items.map((item, i) => (
            <div key={i} className="menu-card">
              <div className="menu-card__img-wrap">
                <img src={item.img} alt={item.name} className="menu-card__img" />
                <span className="menu-card__cat" style={{ background: data.color }}>{data.subtitle}</span>
              </div>
              <div className="menu-card__body">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="menu-card__macros">
                  <span><strong>{item.cal}</strong> cal</span>
                  <span><strong>{item.protein}g</strong> protein</span>
                </div>
                <button className="btn btn--primary menu-card__btn" onClick={() => onNavigate("order")}>Add to Plan</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <button className="btn btn--primary" onClick={() => onNavigate("order")}><span>↗</span> Build a Full Plan</button>
        </div>
      </div>
    </div>
  );
}

// ─── BOWL BUILDER PAGE ────────────────────────────────────────────────────────
function BowlBuilderPage({ onNavigate }) {
  const [base, setBase] = useState(null);
  const [protein, setProtein] = useState(null);
  const [veggies, setVeggies] = useState([]);
  const [sauce, setSauce] = useState(null);
  const [added, setAdded] = useState(false);

  const baseData = BOWL_BASES.find(b => b.name === base) || { cal: 0, protein: 0, carbs: 0, fat: 0, price: 0 };
  const proteinData = BOWL_PROTEINS.find(p => p.name === protein) || { cal: 0, protein: 0, carbs: 0, fat: 0, price: 0 };
  const veggieData = BOWL_VEGGIES.filter(v => veggies.includes(v.name));
  const sauceData = BOWL_SAUCES.find(s => s.name === sauce) || { cal: 0, protein: 0, carbs: 0, fat: 0, price: 0 };

  const totals = {
    cal: baseData.cal + proteinData.cal + veggieData.reduce((a, v) => a + v.cal, 0) + sauceData.cal,
    protein: baseData.protein + proteinData.protein + veggieData.reduce((a, v) => a + v.protein, 0) + sauceData.protein,
    carbs: baseData.carbs + proteinData.carbs + veggieData.reduce((a, v) => a + v.carbs, 0) + sauceData.carbs,
    fat: baseData.fat + proteinData.fat + veggieData.reduce((a, v) => a + v.fat, 0) + sauceData.fat,
    price: (baseData.price + proteinData.price + veggieData.reduce((a, v) => a + v.price, 0) + sauceData.price + 8.99).toFixed(2),
  };

  const toggleVeg = (name) => {
    setVeggies(prev => prev.includes(name) ? prev.filter(x => x !== name) : [...prev, name]);
  };

  if (added) return (
    <div className="page-content">
      <div className="auth-success">
        <div className="form-success__icon">🥗</div>
        <h2>Bowl Added!</h2>
        <p>Your custom bowl has been saved. {totals.cal} cal • {totals.protein}g protein</p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "24px" }}>
          <button className="btn btn--ghost" onClick={() => setAdded(false)}>Build Another</button>
          <button className="btn btn--primary" onClick={() => onNavigate("order")}>View Plan</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="page-hero page-hero--short">
        <div className="page-hero__overlay" />
        <div className="page-hero__inner">
          <span className="section-tag">Bowl Builder</span>
          <h1 className="page-hero__h1">Build Your Bowl</h1>
          <p>Choose your ingredients. We'll handle the rest.</p>
        </div>
      </div>
      <div className="page-body">
        <div className="builder-layout">
          <div className="builder-main">

            {/* Base */}
            <div className="builder-section">
              <h3><span className="builder-step">1</span> Choose Your Base</h3>
              <div className="builder-opts">
                {BOWL_BASES.map(b => (
                  <button key={b.name} className={`builder-opt ${base === b.name ? "builder-opt--active" : ""}`} onClick={() => setBase(b.name)}>
                    <strong>{b.name}</strong>
                    <span>{b.cal} cal</span>
                    {b.price > 0 && <span className="builder-opt__price">+${b.price}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Protein */}
            <div className="builder-section">
              <h3><span className="builder-step">2</span> Choose Your Protein</h3>
              <div className="builder-protein-grid">
                {BOWL_PROTEINS.map(p => (
                  <button key={p.name} className={`builder-protein-card ${protein === p.name ? "builder-protein-card--active" : ""}`} onClick={() => setProtein(p.name)}>
                    <img src={p.img} alt={p.name} />
                    <strong>{p.name}</strong>
                    <span>{p.cal} cal • {p.protein}g protein</span>
                    <span className="builder-opt__price">+${p.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Veggies */}
            <div className="builder-section">
              <h3><span className="builder-step">3</span> Add Veggies <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>( pick any )</span></h3>
              <div className="builder-opts builder-opts--wrap">
                {BOWL_VEGGIES.map(v => (
                  <button key={v.name} className={`builder-opt ${veggies.includes(v.name) ? "builder-opt--active" : ""}`} onClick={() => toggleVeg(v.name)}>
                    <strong>{v.name}</strong>
                    <span>{v.cal} cal</span>
                    {v.price > 0 && <span className="builder-opt__price">+${v.price}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Sauce */}
            <div className="builder-section">
              <h3><span className="builder-step">4</span> Choose Your Sauce</h3>
              <div className="builder-opts">
                {BOWL_SAUCES.map(s => (
                  <button key={s.name} className={`builder-opt ${sauce === s.name ? "builder-opt--active" : ""}`} onClick={() => setSauce(s.name)}>
                    <strong>{s.name}</strong>
                    <span>{s.cal} cal</span>
                    <span className="builder-opt__price">+${s.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Nutrition Panel */}
          <div className="builder-sidebar">
            <div className="bowl-summary">
              <h3>Your Bowl</h3>
              <div className="bowl-visual-mini">
                <div className="bowl-mini-ring">
                  {base || protein ? <img src={protein ? BOWL_PROTEINS.find(p => p.name === protein)?.img : IMGS.bowlDish} alt="bowl" className="bowl-mini-img" /> : <span className="bowl-mini-empty">🥗</span>}
                </div>
              </div>
              <div className="bowl-ingredients-list">
                {base && <div className="bowl-ing-tag">{base}</div>}
                {protein && <div className="bowl-ing-tag">{protein}</div>}
                {veggies.map(v => <div key={v} className="bowl-ing-tag">{v}</div>)}
                {sauce && <div className="bowl-ing-tag">{sauce}</div>}
                {!base && !protein && !veggies.length && !sauce && <p className="bowl-empty-text">Start building your bowl →</p>}
              </div>

              <div className="bowl-macros-panel">
                <h4>Nutrition</h4>
                <div className="macro-row"><span>Calories</span><strong>{totals.cal}</strong></div>
                <div className="macro-bar-wrap">
                  <div className="macro-mini-bar"><div style={{ width: `${Math.min((totals.cal / 800) * 100, 100)}%`, background: "var(--orange)" }} /></div>
                </div>
                <div className="macro-row"><span>Protein</span><strong>{totals.protein}g</strong></div>
                <div className="macro-bar-wrap">
                  <div className="macro-mini-bar"><div style={{ width: `${Math.min((totals.protein / 60) * 100, 100)}%`, background: "#3EB649" }} /></div>
                </div>
                <div className="macro-row"><span>Carbs</span><strong>{totals.carbs}g</strong></div>
                <div className="macro-bar-wrap">
                  <div className="macro-mini-bar"><div style={{ width: `${Math.min((totals.carbs / 80) * 100, 100)}%`, background: "#E8C547" }} /></div>
                </div>
                <div className="macro-row"><span>Fat</span><strong>{totals.fat}g</strong></div>
                <div className="macro-bar-wrap">
                  <div className="macro-mini-bar"><div style={{ width: `${Math.min((totals.fat / 40) * 100, 100)}%`, background: "#9B59B6" }} /></div>
                </div>
              </div>

              <div className="bowl-price">
                <span>Bowl Total</span>
                <strong>${totals.price}</strong>
              </div>
              <button className="btn btn--primary bowl-add-btn" disabled={!base || !protein} onClick={() => setAdded(true)}>
                {!base || !protein ? "Select Base & Protein First" : "Add Bowl to Plan ↗"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── POPUPS ───────────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════

function CustomerLoginPopup({ onClose, onNavigate }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClose();
      onNavigate("login");
    }, 1200);
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <div className="popup-logo"><LogoSVG size={32} /><span>EATnaked</span></div>
        <h2 className="popup-title">Welcome Back</h2>
        <p className="popup-sub">Sign in to manage your meals and deliveries.</p>
        {error && <div className="popup-error">{error}</div>}
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" placeholder="you@email.com" value={form.email} onChange={e => { setForm({ ...form, email: e.target.value }); setError(""); }} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="••••••••" value={form.password} onChange={e => { setForm({ ...form, password: e.target.value }); setError(""); }} />
        </div>
        <button className="btn btn--primary popup-btn" onClick={handleLogin} disabled={loading}>
          {loading ? <span className="spinner" /> : <><span>↗</span> Sign In</>}
        </button>
        <p className="popup-link"><a href="#">Forgot password?</a></p>
        <p className="popup-switch">New customer? <button onClick={() => { onClose(); onNavigate("register"); }}>Create Account</button></p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ─── MAIN APP ─────────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [page, setPage] = useState("home");
  const [pageParam, setPageParam] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    let pct = 0;
    const iv = setInterval(() => {
      pct += Math.random() * 18 + 5;
      if (pct >= 100) { pct = 100; clearInterval(iv); setTimeout(() => setLoaded(true), 400); }
      setLoadPct(Math.min(Math.round(pct), 100));
    }, 80);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = (target, param = null) => {
    setPage(target);
    setPageParam(param);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const NAV_PAGES = [
    { label: "Home", page: "home" },
    { label: "About Us", page: "about" },
    { label: "Community", page: "community" },
    { label: "Menu", page: "menu" },
    { label: "JUICEnaked", page: "juice" },
    { label: "Contact Us", page: "contact" },
    { label: "Login", page: "login" },
    { label: "Register", page: "register" },
    { label: "FAQs", page: "faqs" },
  ];

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage onNavigate={navigate} />;
      case "about": return <AboutPage />;
      case "menu": return <MenuPage onNavigate={navigate} />;
      case "juice": return <JuicePage onNavigate={navigate} />;
      case "community": return <CommunityPage />;
      case "contact": return <ContactPage />;
      case "faqs": return <FAQPage />;
      case "login": return <AuthPage mode="login" onNavigate={navigate} />;
      case "register": return <AuthPage mode="register" onNavigate={navigate} />;
      case "order": return <OrderPage onNavigate={navigate} />;
      case "plan": return <PlanPage onNavigate={navigate} />;
      case "meals": return <MealsPage category={pageParam} onNavigate={navigate} />;
      case "bowl-builder": return <BowlBuilderPage onNavigate={navigate} />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <>
      {/* LOGIN POPUP */}
      {showLogin && <CustomerLoginPopup onClose={() => setShowLogin(false)} onNavigate={navigate} />}
      {/* LOADER */}
      <div className={`loader ${loaded ? "loader--done" : ""}`}>
        <div className="loader__glow" />
        <div className="loader__logo-svg">
          <svg viewBox="0 0 60 72" fill="none" width="80" height="80">
            <path d="M34 23L44.5 12.7c0 0-1.5-4.2-6.3-4.5L28 25.5 34 23Z" fill="#2B6B22" />
            <path d="M0 33.8C0 33.8 22 22.7 59.3 31.2c0 0 0-8.5-5.3-9.6C48.7 20.3 33 22.8 24.6 20c-8.4-2.8-21-8.8-24.6 13.8Z" fill="#DB5E2C" />
            <path d="M59.7 45.2c0 0 1-4.2 .3-11.5C60 33.7 22 27.4 .3 42.2c0 0-.4 6.5 6.7 18.2c0 0 15.9-16.7 52.7-15Z" fill="#DB5E2C" />
            <path d="M58.3 49.8c0 0-29.9-1.2-48.7 17.7c0 0 0 4.2 10.8 5.2c0 0 12.8-19.4 35.9-16.9c0 0 1.5-.3 2-6Z" fill="#DB5E2C" />
            <path d="M10.1 .4c0 0-1.2 19.9 23.4 16.9c0 0 2.8-20.4-23.4-16.9Z" fill="#2B6B22" />
          </svg>
        </div>
        <div className="loader__brand">EATnaked</div>
        <div className="loader__pct"><span className="loader__num">{loadPct}</span>%</div>
        <div className="loader__bar"><div className="loader__bar-fill" style={{ width: `${loadPct}%` }} /></div>
      </div>

      <div className={`site ${loaded ? "site--visible" : ""}`}>

        {/* LOGIN POPUP */}


        {/* NAVBAR */}
        <nav className={`nav ${scrolled ? "nav--scrolled" : ""} ${menuOpen ? "nav--open" : ""}`}>
          <div className="nav__inner">
            <button className="nav__logo" onClick={() => navigate("home")}>
              <span className="nav__logo-icon"><LogoSVG size={28} /></span>
              <span>EATnaked</span>
            </button>
            <button className="nav__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu"><span /><span /></button>
            <ul className="nav__links">
              {[{ label: "About", p: "about" }, { label: "FAQs", p: "faqs" }, { label: "Community", p: "community" }, { label: "Contact", p: "contact" }].map(l => (
                <li key={l.label}><button className="nav__link" onClick={() => navigate(l.p)}>{l.label}</button></li>
              ))}
            </ul>
            <div className="nav__right">
              <button className="nav__customer" onClick={() => setShowLogin(true)}>Current Customer?</button>
              <button className="btn btn--primary" onClick={() => navigate("order")}><span className="btn__arrow">↗</span> Order Now</button>
            </div>
          </div>

          {/* MOBILE MENU */}
          <div className="nav__mobile">
            <ul className="nav__mobile-links">
              {NAV_PAGES.map(l => (
                <li key={l.label}>
                  <button className="nav__mobile-link" onClick={() => navigate(l.page)}>{l.label}</button>
                </li>
              ))}
            </ul>
            <div className="nav__mobile-socials">
              <a href="#">Facebook</a><a href="#">Instagram</a><a href="#">TikTok</a>
            </div>
            <div className="nav__mobile-contact">
              <p>We are always here</p>
              <a href="tel:+19092765351">+1 909-276-5351</a>
              <a href="#">2032 Lincoln Ave., Pasadena, CA 91001</a>
            </div>
          </div>
        </nav>

        {/* PAGE CONTENT */}
        <main className="main-content">
          {renderPage()}
        </main>

        {/* FOOTER */}
        <footer className="footer" id="contact">
          <div className="footer__inner">
            <div className="footer__top">
              <div className="footer__brand">
                <div className="footer__logo">EATnaked</div>
                <p>Healthy eating made effortless. Fuel your body and free your time.</p>
                <div className="footer__socials">
                  <a href="#">Facebook</a><a href="#">Instagram</a><a href="#">TikTok</a>
                </div>
              </div>
              <div className="footer__nav">
                <h4>Navigate</h4>
                <ul>
                  {[{ l: "Home", p: "home" }, { l: "About Us", p: "about" }, { l: "Community", p: "community" }, { l: "Menu", p: "menu" }, { l: "Contact Us", p: "contact" }].map(({ l, p }) => (
                    <li key={l}><button onClick={() => navigate(p)}>{l}</button></li>
                  ))}
                </ul>
              </div>
              <div className="footer__nav">
                <h4>Account</h4>
                <ul>
                  {[{ l: "Login", p: "login" }, { l: "Register", p: "register" }, { l: "FAQs", p: "faqs" }, { l: "Bowl Builder", p: "bowl-builder" }].map(({ l, p }) => (
                    <li key={l}><button onClick={() => navigate(p)}>{l}</button></li>
                  ))}
                </ul>
              </div>
              <div className="footer__contact-col">
                <h4>Get In Touch</h4>
                <a href="tel:+19092765351">+1 909-276-5351</a>
                <a href="mailto:connect@eatnaked.co">connect@eatnaked.co</a>
                <a href="#">2032 Lincoln Ave., Pasadena, CA 91001</a>
              </div>
            </div>
            <div className="footer__bottom">
              <span>© {new Date().getFullYear()} EATnaked. All rights reserved.</span>
              <div className="footer__bottom-links">
                <a href="#">Terms &amp; Conditions</a>
                <a href="#">Privacy Policy</a>
              </div>
            </div>
          </div>
          <button className="footer__top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
          <button className="footer__contact-fab" onClick={() => navigate("contact")}><span>↗</span> Contact Us</button>
        </footer>
      </div>
    </>
  );
}