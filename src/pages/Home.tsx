import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import {
  Menu,
  X,
  MessageSquareOff,
  Clock,
  Boxes,
  Ticket,
  MapPin,
  Palette,
  ShoppingBag,
  LayoutDashboard,
  Check,
  ArrowDown,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Store,
  Mail,
  Phone,
  StickyNote,
  Package,
  Wallet,
  ClipboardPen,
} from "lucide-react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { HTMLMotionProps } from "motion/react";
import type { Variants } from "motion/react";
import { useNavigate } from "react-router";
import Chat from "../components/Chat";
interface NavLink {
  label: string;
  href: string;
}

interface Tint {
  bg: string;
  fg: string;
}

interface Problem {
  icon: LucideIcon;
  title: string;
  body: string;
}

interface Step {
  n: string;
  title: string;
  body: string;
}

interface Feature {
  icon: LucideIcon;
  title: string;
  body: string;
  imageId: string;
}

interface Plan {
  name: string;
  price: string;
  tag: string;
  badge?: string;
  highlighted: boolean;
  features: string[];
}

interface FAQ {
  q: string;
  a: string;
}
interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

interface EyebrowProps {
  children: ReactNode;
  tone?: "light" | "dark";
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  tone?: "light" | "dark";
}

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  className?: string;
}

interface FeaturePreviewProps {
  imageId: string;
  title: string;
}

const ACCENT = "#D6293F";
const INK = "#171717";
const MUTE = "#6B7280";
const BORDER = "#E7E5E4";
const SOFT = "#FBF7F6";

const DEMO_STORE_URL = "https://pizzatown.maroonapron.shop";

const PLAY_STORE_URL ="https://play.google.com/store/apps/details?id=com.maroonapron.app";

const CLOUD_NAME = "dgmfm08s8";

const cldImage = (id: string, width: number = 800): string =>
  `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/q_auto,f_auto,w_${width}/${id}`;

const NAV_LINKS: NavLink[] = [
    { label: "The Problem", href: "#theproblem" },
      { label: "The Solution", href: "#thesolution" },

  
  { label: "Order to Dispatch", href: "#product" },
  { label: "Live in 3 Steps", href: "#why" },
  { label: "Features", href: "#features" },
      { label: "Demo", href: "#demo" },

    { label: "Get the App", href: "#app" },

  { label: "Pricing", href: "#pricing" },
 
   { label: "FAQ", href: "#faq" },
];

const TINTS: Tint[] = [
  { bg: "#FFF3E8", fg: "#C2600A" },
  { bg: "#EFF6FF", fg: "#2563EB" },
  { bg: "#F3EEFF", fg: "#7C3AED" },
  { bg: "#ECFDF5", fg: "#059669" },
];

const PROBLEMS: Problem[] = [
  {
    icon: MessageSquareOff,
    title: "Orders spread across three apps",
    body: "Facebook messages, Instagram DMs, WhatsApp texts. Orders get missed and customers get confused.",
  },
  {
    icon: Store,
    title: "No storefront of your own",
    body: "Running a food business from a personal social media account doesn't look like a real business.",
  },
  {
    icon: ClipboardPen,
    title: "Everything tracked by hand",
    body: "Notebooks and spreadsheets. No stock tracking, no record of what sold or what didn't.",
  },
  {
    icon: Clock,
    title: "Hard to take more orders",
    body: "More orders means more chats to manage manually. There's no system to handle the extra volume.",
  },
];

const STEPS: Step[] = [
  {
    n: "01",
    title: "Create your account",
    body: "Sign up with your email. Takes about two minutes.",
  },
  {
    n: "02",
    title: "Upload your menu",
    body: "Send it as an Excel file, PDF, or photo. We set it up for you.",
  },
  {
    n: "03",
    title: "Start taking orders",
    body: "Share your store link and orders start coming in.",
  },
];

const FEATURES: Feature[] = [
  {
    icon: LayoutDashboard,
    title: "Order management",
    body: "Orders come in as they're placed. Move each one from received to preparing to dispatched.",
    imageId: "Orders_psdlde",
  },
  {
    icon: Boxes,
    title: "Inventory tracking",
    body: "Stock levels update as orders come in, so you know what's running low.",
    imageId: "Inventory_hfxzzl",
  },
  {
    icon: ShoppingBag,
    title: "Place an order",
    body: "Add an order yourself from the dashboard when a customer orders by phone.",
    imageId: "PlaceOrder_earql6",
  },
  {
    icon: MapPin,
    title: "Delivery zones",
    body: "Set the areas you deliver to and the charge for each one.",
    imageId: "DeliveryZones_kzfiz7",
  },
  {
    icon: Ticket,
    title: "Coupons",
    body: "Create discount codes for promotions without doing the math by hand.",
    imageId: "Coupon_i7awjz",
  },
  {
    icon: Palette,
    title: "Store styling",
    body: "Set your store's colors and logo so it looks like your business, not a template.",
    imageId: "Settings_jmzqlz",
  },
];

const PLANS: Plan[] = [
  {
    name: "Free",
    price: "Rs. 0",
    tag: "For getting started",
    features: [
      "Up to 5 products",
      "Basic order management",
      "Stock tracking",
      "Maroon Apron subdomain",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "Rs. 1,399",
    tag: "For scaling up",

    features: [
      "100 products",
      "Advanced order management",

      "Custom domain",
      "Import menus with AI",
      "No 'Powered by Maroon Apron' branding on your store",
      "Priority support",
    ],
    highlighted: true,
  },
];

const FAQS: FAQ[] = [
  {
    q: "What is Maroon Apron?",
    a: "Maroon Apron helps home chefs run their food business from one dashboard. You get your own branded online store, orders in one place, and tools built for home kitchens rather than restaurant chains.",
  },
  {
    q: "Where are you based?",
    a: "Maroon Apron is based in Karachi, Pakistan.",
  },
  {
    q: "How long does setup take?",
    a: "Around 24 hours, depending on when you submit the merchant registration form from your dashboard.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes. There's no contract and no cancellation fee.",
  },
  {
    q: "Are there hidden fees?",
    a: "No. There are no mandatory fees beyond your monthly plan.",
  },
  {
    q: "Do you handle delivery?",
    a: "No. Maroon Apron handles ordering. Delivery is arranged by you.",
  },
  {
    q: "Does this work outside Karachi?",
    a: "Right now Maroon Apron is focused on home chefs in Karachi only.",
  },
];

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, tone = "light" }: EyebrowProps) {
  return (
    <p
      className="text-xs font-semibold tracking-wide uppercase mb-3"
      style={{
        color:
          tone === "dark"
            ? `color-mix(in oklab, ${ACCENT} 65%, white)`
            : ACCENT,
      }}
    >
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
}: SectionHeadingProps) {
  return (
    <div className="max-w-xl mx-auto mb-12 text-center">
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}

      <h2
        className="text-3xl max-md:text-xl font-bold leading-[1.2]"
        style={{ color: tone === "dark" ? "#FFFFFF" : INK }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="mt-4 text-[15px] leading-[1.7]"
          style={{ color: tone === "dark" ? "#D4D4D4" : MUTE }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

function PrimaryButton({ children, className = "", ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
className={`clay-btn clay-btn--primary inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white ${className}`}
      style={{ backgroundColor: ACCENT }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

function SecondaryButton({ children, className = "", ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`clay-btn clay-btn--secondary inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm ${className}`}
     style={{ color: INK }}
      {...props}
    >
      {children}
    </motion.button>
  );
}



function FeaturePreview({ imageId, title }: FeaturePreviewProps) {
  return (
    <img
      src={cldImage(imageId, 800)}
      srcSet={`
        ${cldImage(imageId, 400)} 400w,
        ${cldImage(imageId, 600)} 600w,
        ${cldImage(imageId, 800)} 800w,
        ${cldImage(imageId, 1200)} 1200w
      `}
      sizes="(max-width: 640px) 100vw, 50vw"
      alt={title}
      className="w-full h-72 object-contain"
      loading="lazy"
      decoding="async"
    />
  );
}

function PlayStoreButton() {
  return (
    <motion.a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      aria-label="Get Maroon Apron on Google Play"
      className="clay-badge inline-flex items-center gap-3 rounded-xl px-5 py-2.5 text-white"
      style={{ backgroundColor: "#000", border: "1px solid #3A3A3A" }}
    >
      <svg viewBox="0 0 28.99 31.99" className="h-7 w-7" aria-hidden="true">
  <path
    d="M13.54 15.28.12 29.34a3.66 3.66 0 0 0 5.33 2.16l15.1-8.6-7-7.62Z"
    fill="#EA4335"
  />
  <path
    d="m27.11 12.89-6.53-3.74-7.35 6.45 7.38 7.28 6.48-3.7a3.54 3.54 0 0 0 1.5-4.79 3.62 3.62 0 0 0-1.5-1.5Z"
    fill="#FBBC04"
  />
  <path
    d="M.12 2.66a3.57 3.57 0 0 0-.12.92v24.84a3.57 3.57 0 0 0 .12.92L14 15.64.12 2.66Z"
    fill="#4285F4"
  />
  <path
    d="m13.64 16 6.94-6.85L5.5.51A3.73 3.73 0 0 0 3.63 0 3.64 3.64 0 0 0 .12 2.65L13.64 16Z"
    fill="#34A853"
  />
</svg>
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[10px] font-medium uppercase tracking-wide opacity-80">
          Get it on
        </span>
        <span className="text-base font-semibold">Google Play</span>
      </span>
    </motion.a>
  );
}

/* ---------- Glass crack (decorative overlay) ---------- */
const CRACK_ORIGIN = { x: 262, y: 16 };
const CRACK_RAYS: [number, number][] = [
  [28, 46],
  [68, 38],
  [104, 64],
  [138, 92],
  [168, 120],
  [198, 76],
  [236, 50],
];
const CRACK_RINGS = [16, 32, 52];
const CRACK_MASK =
  "radial-gradient(ellipse 70% 120% at 86% 18%, #000 30%, transparent 100%)";

const crackPt = (angle: number, r: number, jitter = 0): string => {
  const a = ((angle + jitter) * Math.PI) / 180;
  const x = CRACK_ORIGIN.x + r * Math.cos(a);
  const y = CRACK_ORIGIN.y + r * Math.sin(a);
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
};

const CRACK_RAY_PATH = CRACK_RAYS.map(
  ([a, len]) =>
    `M ${CRACK_ORIGIN.x} ${CRACK_ORIGIN.y} L ${crackPt(a, len * 0.45, 5)} L ${crackPt(a, len, -4)}`,
).join(" ");

const CRACK_RING_PATH = CRACK_RINGS.flatMap((r, k) =>
  CRACK_RAYS.slice(0, -1).flatMap(([a, len], i) => {
    const [na, nlen] = CRACK_RAYS[i + 1];
    if ((i + k) % 2 !== 0 || len < r || nlen < r) return [];
    return [
      `M ${crackPt(a, r, (i % 3) - 1)} L ${crackPt(na, r * 1.06, ((i + k) % 3) - 1)}`,
    ];
  }),
).join(" ");

const CRACK_SHARD = `${CRACK_ORIGIN.x} ${CRACK_ORIGIN.y} ${crackPt(104, 45)} ${crackPt(138, 45)}`;

function GlassCrack({
  side,
  flip = false,
}: {
  side: "left" | "right";
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 100"
      preserveAspectRatio="xMaxYMin slice"
      className="absolute inset-0 h-full w-full pointer-events-none"
      style={{
        transform: `scale(${side === "left" ? -1 : 1}, ${flip ? -1 : 1})`,
        WebkitMaskImage: CRACK_MASK,
        maskImage: CRACK_MASK,
      }}
    >
      <polygon points={CRACK_SHARD} fill="#fff" fillOpacity="0.35" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* light edge, offset by a hair */}
        <g transform="translate(1 1)" stroke="#fff" strokeOpacity="0.9">
          <path d={CRACK_RAY_PATH} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d={CRACK_RING_PATH} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </g>
        {/* dark fracture line */}
        <g stroke={INK} strokeOpacity="0.22">
          <path d={CRACK_RAY_PATH} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d={CRACK_RING_PATH} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </g>
        {/* impact point */}
        <circle
          cx={CRACK_ORIGIN.x}
          cy={CRACK_ORIGIN.y}
          r="2.2"
          fill="#fff"
          fillOpacity="0.6"
          stroke={INK}
          strokeOpacity="0.3"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick =
    (href: string) =>
    (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      e.preventDefault();
      setMenuOpen(false);

      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    };

    const BUBBLE_POSE = [
  { tilt: "-3deg", tiltM: "-1.2deg", shift: "0rem" },
  { tilt: "3deg", tiltM: "1.2deg", shift: "-2rem" },
  { tilt: "-2deg", tiltM: "-0.8deg", shift: "1.5rem" },
  { tilt: "2deg", tiltM: "0.8deg", shift: "-0.75rem" },
];

/* ---------- Spice jars (decorative illustration) ---------- */
const SPICE_SHELF_Y = [90, 200];

const SPICE_JARS = [
  { name: "Salt", row: 0, x: 3, w: 58, h: 74, fill: "#E7E5E4" },
  {
    name: "Pepper",
    row: 0,
    x: 73,
    w: 52,
    h: 64,
    fill: `color-mix(in oklab, ${INK} 85%, white)`,
  },
  {
    name: "Turmeric",
    row: 0,
    x: 137,
    w: 60,
    h: 82,
    fill: "color-mix(in oklab, #FFF1A8 50%, #C2600A)",
  },
  { name: "Paprika", row: 1, x: 38, w: 56, h: 72, fill: ACCENT },
  {
    name: "Cumin",
    row: 1,
    x: 106,
    w: 56,
    h: 66,
    fill: `color-mix(in oklab, #C2600A 55%, ${INK})`,
  },
];

function SpiceJars({ className = "" }: { className?: string }) {
  const LID = 10;
  return (
    <svg
      viewBox="0 0 200 214"
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id="spice-gloss" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* shelf planks */}
      {SPICE_SHELF_Y.map((y) => (
        <g key={y}>
          <rect
            x={0}
            y={y}
            width={200}
            height={9}
            rx={4.5}
            fill={INK}
            fillOpacity={0.13}
          />
          <rect
            x={3}
            y={y + 1}
            width={194}
            height={2}
            rx={1}
            fill="#fff"
            fillOpacity={0.7}
          />
        </g>
      ))}

      {SPICE_JARS.map((j) => {
        const base = SPICE_SHELF_Y[j.row];
        const top = base - j.h;
        const bodyY = top + LID;
        const bodyH = j.h - LID;
        const fillY = bodyY + bodyH * 0.3;
        const labelY = bodyY + bodyH * 0.4;
        return (
          <g key={j.name}>
            <ellipse
              cx={j.x + j.w / 2}
              cy={base + 1}
              rx={j.w * 0.52}
              ry={2.5}
              fill={INK}
              opacity={0.18}
            />
            {/* glass body */}
            <rect
              x={j.x}
              y={bodyY}
              width={j.w}
              height={bodyH}
              rx={10}
              fill="#fff"
              fillOpacity={0.75}
              stroke={INK}
              strokeOpacity={0.12}
            />
            {/* spice */}
            <rect
              x={j.x + 4}
              y={fillY}
              width={j.w - 8}
              height={base - fillY - 4}
              rx={7}
              style={{ fill: j.fill }}
            />
            {/* label */}
            <rect
              x={j.x + 6}
              y={labelY}
              width={j.w - 12}
              height={18}
              rx={4}
              fill="#fff"
              fillOpacity={0.94}
            />
            <text
              x={j.x + j.w / 2}
              y={labelY + 12.2}
              textAnchor="middle"
              fontSize={8.5}
              fontWeight={700}
              letterSpacing={0.2}
              style={{ fill: INK }}
            >
              {j.name}
            </text>
            {/* gloss */}
            <rect
              x={j.x}
              y={bodyY}
              width={j.w}
              height={bodyH}
              rx={10}
              fill="url(#spice-gloss)"
            />
            {/* lid */}
            <rect
              x={j.x + 3}
              y={top}
              width={j.w - 6}
              height={LID + 4}
              rx={5}
              style={{ fill: ACCENT }}
            />
            <rect
              x={j.x + 7}
              y={top + 2}
              width={(j.w - 6) * 0.35}
              height={2.5}
              rx={1.25}
              fill="#fff"
              fillOpacity={0.45}
            />
          </g>
        );
      })}
    </svg>
  );
}

  return (
    <div
       className="clay-home w-full min-h-screen antialiased"
      style={{
        color: INK,
        
      }}
    >
      <div className="w-full bg-red-700 px-4 py-2.5 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center text-sm sm:gap-4">
          <span className="font-semibold">
            Crimson Castle is now Maroon Apron
          </span>

          <span className="hidden text-white/50 sm:inline">·</span>

          <span className="hidden text-white sm:inline">
            Same mission, new name.
          </span>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
     <header className="sticky top-0 z-50 clay-nav">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white overflow-hidden"
              style={{ backgroundColor: ACCENT }}
            >
              <img
                src={cldImage("MaroonApron-logo")}
                alt="Maroon Apron logo"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <span className="font-bold text-[15px]">Maroon Apron</span>
          </div>

           <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick(link.href)}
                className="clay-navlink text-sm font-medium"
                style={{ color: MUTE }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Link to="/login" className="hidden md:block">
            <SecondaryButton>Sign In</SecondaryButton>
          </Link>

          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div
            className="md:hidden border-t px-6 py-4 space-y-1"
            style={{ borderColor: BORDER }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick(link.href)}
                className="block py-2.5 text-sm font-medium"
                style={{ color: INK }}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <Link to="/login">
                <SecondaryButton>Sign In</SecondaryButton>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ================= HERO ================= */}
        <section className="relative max-w-6xl mx-auto px-6 pt-20 max-md:pt-0 pb-24 flex flex-col max-md:flex-col-reverse lg:flex-row items-center gap-12 overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-10 -left-16 w-72 h-72 rounded-full blur-3xl opacity-40 pointer-events-none"
            style={{ backgroundColor: "#FFFFFF" }}
          />
          <div
            aria-hidden
            className="absolute bottom-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-40 pointer-events-none"
            style={{ backgroundColor: "#FFF3D6" }}
          />

          <Reveal className="max-w-2xl flex-1 relative">
            

            <h1
              className="text-4xl max-md:text-2xl sm:text-5xl font-extrabold leading-[1.15]"
              style={{ color: INK }}
            >
              Run your home food business from one place, not three chat apps
            </h1>

            <p
              className="mt-6 text-lg max-md:text-sm leading-[1.7]"
              style={{ color: MUTE }}
            >
              Maroon Apron replaces WhatsApp, Instagram, and Facebook
              order-taking with a proper storefront and dashboard. You keep 100%
              of what you earn, with no commission on any order. Built for Home Chefs.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
  <PrimaryButton onClick={() => navigate("/register")}>
    Start now <ArrowRight size={16} />
  </PrimaryButton>

  <SecondaryButton onClick={handleNavClick("#demo")}>
    See the demo store
  </SecondaryButton>
</div>
          </Reveal>

          <div className="flex-1 flex justify-center relative aspect-[16/12]">
            <img
              src="/cooking.svg"
              alt="Maroon Apron"
              width={500}
              height={500}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </section>

                                {/* ================= PROBLEM ================= */}
        <section
          className="max-w-6xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
          id='theproblem'
        >
          {/* Dark kitchen backdrop (full-bleed, behind content) */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 -z-10 overflow-hidden pointer-events-none"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url(/kitchenbackground.svg)",
                filter: "brightness(0.6) saturate(0.85)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(23,23,23,0.78), rgba(23,23,23,0.5) 50%, rgba(23,23,23,0.8))",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                boxShadow:
                  "inset 0 16px 20px -16px rgba(0,0,0,0.55), inset 0 -16px 20px -16px rgba(0,0,0,0.55)",
              }}
            />
          </div>

          <Reveal>
            <SectionHeading
              eyebrow="The problem"
              title="What running a home kitchen on chat apps looks like"
              center={false}
              tone="dark"
            />
          </Reveal>
          <div className="max-w-3xl mx-auto flex flex-col gap-6 sm:gap-8">
            {PROBLEMS.map((p, i) => {
              const tint = TINTS[i % TINTS.length];
              const right = i % 2 === 1;
              const pose = BUBBLE_POSE[i % BUBBLE_POSE.length];
              return (
                <Reveal
                  key={p.title}
                  delay={i * 0.05}
                  className={right ? "sm:ml-auto sm:w-[82%]" : "sm:w-[82%]"}
                >
                  <div
                    className={`flex items-end gap-3 sm:gap-4 [rotate:var(--tilt-m)] sm:[rotate:var(--tilt)] sm:[translate:var(--shift)] ${
                      right ? "flex-row-reverse" : ""
                    }`}
                    style={
                      {
                        "--tilt": pose.tilt,
                        "--tilt-m": pose.tiltM,
                        "--shift": pose.shift,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className="shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: tint.bg }}
                    >
                      <p.icon size={22} style={{ color: tint.fg }} />
                    </div>
                    <div
                      className="relative overflow-hidden flex-1 border rounded-2xl px-5 py-4 sm:px-7 sm:py-5"
                      style={{
                        borderColor: BORDER,
                        ...(right
                          ? { borderBottomRightRadius: "0.4rem" }
                          : { borderBottomLeftRadius: "0.4rem" }),
                      }}
                    >
                      <GlassCrack
                        side={right ? "left" : "right"}
                        flip={i >= 2}
                      />
                      <div className="relative">
                        <h3 className="font-semibold text-[15px] sm:text-base mb-1.5 leading-snug">
                          {p.title}
                        </h3>
                        <p
                          className="text-sm leading-[1.7]"
                          style={{ color: MUTE }}
                        >
                          {p.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>
        {/* ================= WHATSAPP VS Maroon Apron ================= */}
<section
  className="max-w-6xl mx-auto px-6 py-24 border-t"
  style={{ borderColor: BORDER }}
  id='thesolution'
>
  <Reveal>
    <SectionHeading
      eyebrow="The Solution"
      title="From scattered messages to one organized business"
      subtitle="Every order starts as a message. Maroon Apron turns it into a complete workflow."
    />
  </Reveal>

  <div className="mt-16 grid grid-cols-2 max-md:grid-cols-1 gap-3 sm:gap-10 items-stretch">
    {/* LEFT */}
    <div
 className="clay-flat rounded-3xl border p-3 sm:p-8 relative overflow-hidden h-full flex flex-col"      style={{ borderColor: BORDER }}
    >
      

      <h3
        className="text-sm text-center sm:text-xl font-bold mb-4 sm:mb-8"
        style={{ color: MUTE }}
      >
        WhatsApp &amp; Instagram
      </h3>

      <div className="space-y-2.5 sm:space-y-5 flex-1">
        {/* WhatsApp */}
        <div
          className="rounded-xl border p-2.5 sm:p-4 flex gap-2 sm:gap-4 items-start"
          style={{ borderColor: BORDER }}
        >
          <div
            className="h-6 w-6 sm:h-9 sm:w-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "#ECFDF5" }}
          >
            <svg
              className="h-3.5 w-3.5 sm:h-5 sm:w-5"
              viewBox="0 0 24 24"
              fill="#059669"
            >
              <path d="M12.04 2C6.54 2 2.08 6.46 2.08 11.96c0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.92 9.92 0 004.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm0 18.12a8.13 8.13 0 01-4.14-1.13l-.3-.18-3.08.81.82-3-.2-.31a8.1 8.1 0 01-1.25-4.35c0-4.49 3.66-8.15 8.15-8.15 2.18 0 4.23.85 5.77 2.39a8.1 8.1 0 012.38 5.76c0 4.49-3.66 8.16-8.15 8.16zm4.47-6.12c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06a6.64 6.64 0 01-1.95-1.2 7.34 7.34 0 01-1.35-1.68c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.65.58.25 1.03.4 1.38.52.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z" />
            </svg>
          </div>
          <div>
            <p
              className="text-[11px] sm:text-base"
              style={{ color: INK }}
            >
              Hi, is biryani available?
            </p>
            <p
              className="text-[10px] sm:text-sm mt-1"
              style={{ color: MUTE }}
            >
              Customer asks in WhatsApp
            </p>
          </div>
        </div>

        <ArrowDown
          className="mx-auto"
          size={16}
          style={{ color: "#D1D5DB" }}
        />

        {/* Instagram */}
        <div
          className="rounded-xl border p-2.5 sm:p-4 flex gap-2 sm:gap-4 items-start"
          style={{ borderColor: BORDER }}
        >
          <div
            className="h-6 w-6 sm:h-9 sm:w-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "#FDF2F8" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 sm:h-5 sm:w-5"
              fill="none"
              stroke="#DB2777"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01" />
            </svg>
          </div>
          <div>
            <p
              className="text-[11px] sm:text-base"
              style={{ color: INK }}
            >
              Another customer orders from Instagram
            </p>
          </div>
        </div>

        <ArrowDown
          className="mx-auto"
          size={16}
          style={{ color: "#D1D5DB" }}
        />

        {/* Manual notes */}
        <div
          className="rounded-xl border p-2.5 sm:p-4 flex gap-2 sm:gap-4 items-start"
          style={{ borderColor: BORDER }}
        >
          <div
            className="h-6 w-6 sm:h-9 sm:w-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "#FFF3E8" }}
          >
            <StickyNote
              size={16}
              className="sm:!w-5 sm:!h-5"
              style={{ color: "#C2600A" }}
            />
          </div>
          <div>
            <p
              className="text-[11px] sm:text-base"
              style={{ color: INK }}
            >
              Write everything manually...
            </p>
            <p
              className="text-[10px] sm:text-sm mt-1 sm:mt-2"
              style={{ color: MUTE }}
            >
              Easy to miss orders or forget payments.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* RIGHT */}
    <div
      className="clay-accent rounded-3xl border p-3 sm:p-8 relative overflow-hidden h-full flex flex-col"
      style={{ borderColor: ACCENT, backgroundColor: SOFT }}
    >
      <div
        className="absolute right-4 top-4 sm:right-6 sm:top-6 opacity-10 text-4xl sm:text-8xl font-black"
        style={{ color: ACCENT }}
      >
        ✓
      </div>

      <h3
        className="text-sm sm:text-xl text-center font-bold mb-4 sm:mb-8"
        style={{ color: ACCENT }}
      >
        Maroon Apron
      </h3>

      <div className="space-y-2.5 sm:space-y-5 flex-1">
        <div
          className="rounded-xl border p-2.5 sm:p-4 flex gap-2 sm:gap-4 items-center bg-white"
          style={{ borderColor: BORDER }}
        >
          <div
            className="h-6 w-6 sm:h-9 sm:w-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: SOFT }}
          >
            <Store
              size={16}
              className="sm:!w-5 sm:!h-5"
              style={{ color: ACCENT }}
            />
          </div>
          <p
            className="text-[11px] sm:text-base"
            style={{ color: INK }}
          >
            Customer orders from your store
          </p>
        </div>

        <ArrowDown
          className="mx-auto"
          size={16}
          style={{ color: ACCENT }}
        />

        <div
          className="rounded-xl border p-2.5 sm:p-4 flex gap-2 sm:gap-4 items-center bg-white"
          style={{ borderColor: BORDER }}
        >
          <div
            className="h-6 w-6 sm:h-9 sm:w-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: SOFT }}
          >
            <Package
              size={16}
              className="sm:!w-5 sm:!h-5"
              style={{ color: ACCENT }}
            />
          </div>
          <p
            className="text-[11px] sm:text-base"
            style={{ color: INK }}
          >
            Order appears instantly in dashboard
          </p>
        </div>

        <ArrowDown
          className="mx-auto"
          size={16}
          style={{ color: ACCENT }}
        />

        <div
          className="rounded-xl border p-2.5 sm:p-4 flex gap-2 sm:gap-4 items-center bg-white"
          style={{ borderColor: BORDER }}
        >
          <div
            className="h-6 w-6 sm:h-9 sm:w-9 shrink-0 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: SOFT }}
          >
            <Wallet
              size={16}
              className="sm:!w-5 sm:!h-5"
              style={{ color: ACCENT }}
            />
          </div>
          <p
            className="text-[11px] sm:text-base"
            style={{ color: INK }}
          >
            Track payments, customers and sales
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

        {/* ================= OUR PRODUCT ================= */}
        <section
          id="product"
          className="max-w-6xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
        >
          <Reveal>
            <SectionHeading
              eyebrow=" FROM ORDER TO DISPATCH"
              title="Two systems, one platform"
              subtitle="Maroon Apron is built for Pakistan's home chef industry - a centralized system for running a food business, in place of fragmented chat-based ordering."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-6">
            <Reveal>
              <div
                className="p-8 rounded-2xl border h-full flex flex-col"
                style={{ borderColor: BORDER }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: SOFT }}
                >
                  <Store size={22} style={{ color: ACCENT }} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Storefront</h3>
                <p
                  className="text-sm leading-[1.7] mb-4"
                  style={{ color: MUTE }}
                >
                  A customer-facing store where people browse your menu and
                  place orders directly, without going through a chat.
                </p>
                <img
                  src={cldImage("Storefront_q6codo", 800)}
                  srcSet={`
    ${cldImage("Storefront_q6codo", 400)} 400w,
    ${cldImage("Storefront_q6codo", 600)} 600w,
    ${cldImage("Storefront_q6codo", 800)} 800w,
    ${cldImage("Storefront_q6codo", 1200)} 1200w
  `}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  alt="Maroon Apron demo storefront"
                  className="mt-auto w-full rounded-xl border object-contain h-72"
                  style={{ borderColor: BORDER }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div
                className="p-8 rounded-2xl border h-full flex flex-col"
                style={{ borderColor: BORDER }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: SOFT }}
                >
                  <LayoutDashboard size={22} style={{ color: ACCENT }} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Admin dashboard</h3>
                <p
                  className="text-sm leading-[1.7] mb-4"
                  style={{ color: MUTE }}
                >
                  Where you manage orders, stock, customers, and dispatching -
                  the day-to-day operations of the business, in one screen.
                </p>
                <img
                  src={cldImage("dashboard_ymikt5", 800)}
                  srcSet={[
                    `${cldImage("dashboard_ymikt5", 400)} 400w`,
                    `${cldImage("dashboard_ymikt5", 600)} 600w`,
                    `${cldImage("dashboard_ymikt5", 800)} 800w`,
                    `${cldImage("dashboard_ymikt5", 1200)} 1200w`,
                  ].join(", ")}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  alt="Maroon Apron admin dashboard"
                  className="mt-auto w-full h-72 rounded-xl border object-contain"
                  style={{ borderColor: BORDER }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
          </div>
        </section>

                {/* ================= 3 STEPS ================= */}
        <section
          id="why"
          className="max-w-6xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
        >
          <Reveal>
            <SectionHeading
              eyebrow=" Getting started"
              title="Live in three steps"
              subtitle="From signup to your first order, usually within a day."
            />
          </Reveal>
          <div className="grid sm:grid-cols-3 sm:gap-8">
            {STEPS.map((s, i) => {
              const last = i === STEPS.length - 1;
              return (
                <Reveal key={s.title} delay={i * 0.05}>
                  <div className="flex sm:flex-col gap-4 sm:gap-6 h-full">
                    {/* Track: badge + dashed connector */}
                    <div className="flex flex-col sm:flex-row items-center shrink-0">
                      <div
                        className="clay-btn clay-btn--primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                        style={{ backgroundColor: ACCENT }}
                      >
                        {s.n}
                      </div>
                      {!last && (
                        <span
                          aria-hidden
                          className="flex-1 min-h-6 mt-2 mb-2 sm:my-0 sm:min-h-0 sm:h-0 sm:ml-3 sm:-mr-5 border-l-2 sm:border-l-0 sm:border-t-2 border-dashed"
                          style={{
                            borderColor: `color-mix(in oklab, ${ACCENT} 35%, transparent)`,
                          }}
                        />
                      )}
                    </div>

                    {/* Card */}
                    <div
                      className={`relative overflow-hidden flex-1 border rounded-2xl p-6 ${
                        last ? "clay-accent" : "mb-8 sm:mb-0"
                      } ${!last ? "" : ""}`}
                      style={{ borderColor: last ? ACCENT : BORDER }}
                    >
                      <span
                        aria-hidden
                        className="absolute -right-1 -bottom-5 text-8xl font-black leading-none select-none pointer-events-none"
                        style={{ color: ACCENT, opacity: 0.06 }}
                      >
                        {s.n}
                      </span>
                      <div className="relative">
                        <h3 className="font-semibold text-base mb-2">
                          {s.title}
                        </h3>
                        <p
                          className="text-sm leading-[1.7]"
                          style={{ color: MUTE }}
                        >
                          {s.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section
          id="features"
          className="max-w-6xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
        >
          <Reveal>
            <SectionHeading
              eyebrow="Features"
              title="What you get"
              subtitle="The tools needed to run a food business, without the extra clutter."
            />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div
                  className="p-6 rounded-2xl border h-full flex flex-col"
                  style={{ borderColor: BORDER }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: SOFT }}
                  >
                    <f.icon size={20} style={{ color: ACCENT }} />
                  </div>
                  <h3 className="font-semibold text-[15px] mb-2">{f.title}</h3>
                  <p
                    className="text-sm leading-[1.7] mb-4"
                    style={{ color: MUTE }}
                  >
                    {f.body}
                  </p>
                  <FeaturePreview imageId={f.imageId} title={f.title} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= DEMO STORE ================= */}
        <section
          id="demo"
          className="max-w-6xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
        >
          <Reveal>
            <div
              className="rounded-2xl border p-8 sm:p-10"
              style={{ borderColor: BORDER }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <Eyebrow> See it for yourself</Eyebrow>
                  <h2 className="text-2xl max-md:text-lg font-bold mb-2">
                    This is the store your customers will see
                  </h2>
                  <p
                    className="text-sm leading-[1.7] max-w-md"
                    style={{ color: MUTE }}
                  >
                    Visit the live demo storefront to see exactly what a
                    customer sees when they land on your store and place an
                    order.
                  </p>
                </div>
                <a href={DEMO_STORE_URL} target="_blank" rel="noreferrer">
                  <PrimaryButton>
                    Visit demo store <ExternalLink size={16} />
                  </PrimaryButton>
                </a>
              </div>

              <div
                className="mt-8 rounded-xl border overflow-hidden"
                style={{ borderColor: BORDER }}
              >
                <div
                  className="flex items-center gap-2 px-4 py-2.5 border-b"
                  style={{ borderColor: BORDER, backgroundColor: SOFT }}
                >
                  <div className="flex gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: BORDER }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: BORDER }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: BORDER }}
                    />
                  </div>
                  <span className="text-xs ml-2" style={{ color: MUTE }}>
                    {DEMO_STORE_URL.replace("https://", "")}
                  </span>
                </div>
                {/* Swap this for a real storefront screenshot once you have one */}
                <img
                  src={cldImage("Storefront_q6codo", 1200)}
                  srcSet={`
    ${cldImage("Storefront_q6codo", 600)} 600w,
    ${cldImage("Storefront_q6codo", 900)} 900w,
    ${cldImage("Storefront_q6codo", 1200)} 1200w,
    ${cldImage("Storefront_q6codo", 1600)} 1600w
  `}
                  sizes="(max-width: 768px) 100vw, 1152px"
                  alt="Maroon Apron demo storefront"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </Reveal>
        </section>

      {/* ================= MOBILE APP ================= */}
<section
  id="app"
  className="max-w-6xl mx-auto px-6 py-16 sm:py-20 border-t"
  style={{ borderColor: BORDER }}
>
  {/* Warm gradient backdrop (full-bleed, behind content) */}
  <div
    aria-hidden
    className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 -z-10 overflow-hidden pointer-events-none"
  >
    <div
      className="absolute inset-0"
      style={{
        background: `linear-gradient(135deg, color-mix(in oklab, ${ACCENT} 16%, white) 0%, #FFF3D6 48%, color-mix(in oklab, ${ACCENT} 28%, white) 100%)`,
      }}
    />
    <div
      className="absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl"
      style={{
        backgroundColor: `color-mix(in oklab, ${ACCENT} 22%, transparent)`,
      }}
    />
    <div
      className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full blur-3xl opacity-60"
      style={{ backgroundColor: "#FFFFFF" }}
    />
    <div
      className="absolute inset-0"
      style={{
        boxShadow:
          "inset 0 14px 18px -16px rgba(23,23,23,0.14), inset 0 -14px 18px -16px rgba(23,23,23,0.14)",
      }}
    />
  </div>

  <Reveal>
    <div
      className="rounded-2xl border overflow-hidden flex max-lg:flex-col-reverse items-center gap-10 p-8 sm:p-12"
      style={{ borderColor: BORDER, backgroundColor: SOFT }}
    >
      {/* Text column */}
      <div className="w-full lg:flex-1">
        <Eyebrow>Now on Android</Eyebrow>
        <h2
          className="text-3xl max-md:text-xl font-bold leading-[1.2]"
          style={{ color: INK }}
        >
          Run your kitchen from your phone
        </h2>
        <p
          className="mt-4 text-[15px] leading-[1.7] max-w-xl"
          style={{ color: MUTE }}
        >
          The Maroon Apron app puts your dashboard in your pocket, so you can
          handle orders while you cook.
        </p>

        <ul className="mt-6 space-y-3">
          {[
            "Get notified the moment an order comes in",
            "Move orders from received to dispatched",
            "Check and update stock on the go",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-normal"
            >
              <Check
                size={15}
                className="mt-0.5 shrink-0"
                style={{ color: ACCENT }}
              />
              <span style={{ color: INK }}>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <PlayStoreButton />
        </div>
      </div>

      {/* Spice shelves (between text and image) */}
      <div className="flex justify-center lg:shrink-0">
        <SpiceJars className="w-48 sm:w-52 pointer-events-none" />
      </div>

      {/* App screenshot on a sticky note */}
      <div className="flex justify-center lg:justify-end lg:shrink-0 py-4 px-2">
        <motion.div
          whileHover={{ rotate: 0, y: -4 }}
          initial={{ rotate: 3 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative w-64 p-3 pb-12"
          style={{
            backgroundColor: "#FFF1A8",
            boxShadow:
              "0 12px 24px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.08)",
          }}
        >
          {/* Tape */}
          <div
            aria-hidden
            className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2"
            style={{ backgroundColor: "rgba(214, 41, 63, 0.25)" }}
          />

          {/* Screenshot (9:16) */}
          <div className="overflow-hidden rounded-md bg-white shadow-sm">
            <img
              src={cldImage("app_in_pocket_jeveun", 600)}
              alt="Maroon Apron mobile app"
              className="w-full h-auto object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Caption */}
          <p
            className="absolute bottom-3 left-4 text-sm font-semibold italic"
            style={{ color: INK }}
          >
            Orders in your pocket
          </p>

          {/* Folded corner */}
          <div
            aria-hidden
            className="absolute bottom-0 right-0 h-8 w-8"
            style={{
              background:
                "linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.12) 50%)",
            }}
          />
        </motion.div>
      </div>
    </div>
  </Reveal>
</section>

        {/* ================= PRICING ================= */}
        <section
          id="pricing"
          className="max-w-6xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
        >
          <Reveal>
            <SectionHeading
              eyebrow=" Pricing"
              title="Simple pricing"
              subtitle="Start free. Move to Pro when you outgrow it."
            />
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.05}>
                <div
                  className={`relative p-8 rounded-2xl border h-full ${plan.highlighted ? "clay-accent" : ""}`}
                  style={{ borderColor: plan.highlighted ? ACCENT : BORDER }}
                >
                  {plan.badge && (
                    <span
                      className="absolute -top-3 right-6 text-xs font-semibold px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: ACCENT }}
                    >
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="font-semibold text-base mb-1">{plan.name}</h3>
                  <p className="text-sm mb-6" style={{ color: MUTE }}>
                    {plan.tag}
                  </p>
                  <p className="mb-8">
                    <span className="text-3xl font-extrabold">
                      {plan.price}
                    </span>
                    <span className="text-sm" style={{ color: MUTE }}>
                      {" "}
                      /month
                    </span>
                  </p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm leading-normal"
                      >
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0"
                          style={{ color: ACCENT }}
                        />
                        <span style={{ color: INK }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  {plan.highlighted ? (
                    <PrimaryButton
                      className="w-full justify-center"
                      onClick={() => navigate("/register")}
                    >
                      Start now
                    </PrimaryButton>
                  ) : (
                    <SecondaryButton
                      className="w-full justify-center"
                      onClick={() => navigate("/register")}
                    >
                      Start now
                    </SecondaryButton>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section
          id="faq"
          className="max-w-3xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
        >
          <Reveal>
            <SectionHeading
              eyebrow=" Questions"
              title="Frequently asked questions"
            />
          </Reveal>
          <div className="space-y-2">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={f.q}
                  className="rounded-xl border overflow-hidden"
                  style={{ borderColor: BORDER }}
                >
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-medium text-sm">{f.q}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 transition-transform duration-200"
                      style={{
                        color: ACCENT,
                        transform: open ? "rotate(180deg)" : "none",
                      }}
                    />
                  </button>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.2 }}
                      className="px-5 pb-4 text-sm leading-[1.7]"
                      style={{ color: MUTE }}
                    >
                      {f.a}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section
          className="max-w-6xl mx-auto px-6 py-24 border-t"
          style={{ borderColor: BORDER }}
        >
          <Reveal>
            <div
              className="clay-dark rounded-2xl p-10 sm:p-14 text-center"
              style={{ backgroundColor: INK }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-[1.3]">
                Stop paying commission on your own orders
              </h2>
              <p className="mt-3 text-sm" style={{ color: "#A3A3A3" }}>
                Set up your store today.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <PrimaryButton onClick={() => navigate("/register")}>
                  Start now
                </PrimaryButton>
                <a href={DEMO_STORE_URL} target="_blank" rel="noreferrer">
                  <SecondaryButton
                  className="clay-btn--ondark"
                    style={{ color: "#fff", borderColor: "#3A3A3A" }}
                  >
                    See demo store
                  </SecondaryButton>
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ================= CONTACT ================= */}
        <section className="max-w-3xl mx-auto px-6 pb-24 py-7">
          <Reveal>
            <div
              className="rounded-2xl border p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
              style={{ borderColor: BORDER }}
            >
              <div>
                <h3 className="font-semibold text-base mb-1">
                  Have questions?
                </h3>
                <p className="text-sm" style={{ color: MUTE }}>
                  Send us a message and we'll get back to you.
                </p>
              </div>
              <PrimaryButton onClick={() => navigate("/contact")}>
                Contact us
              </PrimaryButton>
            </div>
          </Reveal>
        </section>
      </main>

      <div className="flex justify-end">
         <Chat cldImage={cldImage} />
      </div>

     

      {/* ================= FOOTER ================= */}
      <footer className="border-t" style={{ borderColor: BORDER }}>
        <div className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: ACCENT }}
              >
                <img
                  src={cldImage("MaroonApron-logo")}
                  alt="Maroon Apron logo"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <span className="font-bold text-[15px]">Maroon Apron</span>
            </div>
            <p className="text-sm leading-[1.7]" style={{ color: MUTE }}>
              Helping home chefs run their food business online.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2.5 text-sm" style={{ color: MUTE }}>
              <li>
                <a href="/privacy-policy" className="hover:underline">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="/terms-and-conditions" className="hover:underline">
                  Terms and Conditions
                </a>
              </li>

              <li>
                <a href="/refund-policy" className="hover:underline">
                  Refund Policy
                </a>
              </li>

              <li>
                <a href="/cancellation-policy" className="hover:underline">
                  Cancellation Policy
                </a>
              </li>

              <li>
                <a href="/delivery-policy" className="hover:underline">
                  Delivery Policy
                </a>
              </li>

              <li>
                <a href="/knowledge-base" className="hover:underline">
                  Knowledge Base
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm" style={{ color: MUTE }}>
              <li>
                <a
                  href="/contact"
                  className="hover:underline hover:text-red-500"
                >
                  Contact Us
                </a>
              </li>
              <li>Mon–Fri, 9am–6pm PKT</li>
              <li className="flex items-center gap-2">
                <Mail size={14} /> info@maroonapron.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} /> 0334-8204806
              </li>
              <li className="flex items-center gap-2">
                <a
                  href="https://stats.uptimerobot.com/hG7ogJGcqE?utm_source=status_badge&utm_medium=referral"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://badge.uptimerobot.com/psp/b9e5a69cff155e037aa18450b15f3ca5.svg?style=logo&theme=light"
                    alt="Maroon Apron"
                    loading="lazy"
                  />
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-y-3">

          <ul className="flex flex-row items-center gap-x-1 sm:gap-x-2 -ml-2 mt-9 text-muted-foreground">
  <li>
    <a
      href="https://www.instagram.com/maroonapronapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Maroon Apron Instagram Page"
      className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#B1111C]/10 hover:text-[#B1111C] focus-visible:text-[#B1111C] focus-visible:outline-none"
    >
      <svg
        className="block h-5 w-5 shrink-0"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 1.8h8.5a3.95 3.95 0 013.95 3.95v8.5a3.95 3.95 0 01-3.95 3.95h-8.5a3.95 3.95 0 01-3.95-3.95v-8.5A3.95 3.95 0 017.75 3.8zm8.95 1.35a1.05 1.05 0 100 2.1 1.05 1.05 0 000-2.1zM12 7a5 5 0 100 10 5 5 0 000-10zm0 1.8A3.2 3.2 0 1112 15.2 3.2 3.2 0 0112 8.8z" />
      </svg>
    </a>
  </li>

  <li>
    <a
      href="https://www.facebook.com/people/Maroon-Apron/61570768106092/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Maroon Apron Facebook Page"
      className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#B1111C]/10 hover:text-[#B1111C] focus-visible:text-[#B1111C] focus-visible:outline-none"
    >
      <svg
        className="block h-5 w-5 shrink-0"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.25.2 2.25.2v2.46H15.2c-1.25 0-1.64.77-1.64 1.57V12h2.8l-.45 2.89h-2.35v6.99A10 10 0 0022 12z" />
      </svg>
    </a>
  </li>

  <li>
    <a
      href="https://www.linkedin.com/company/maroon-apron"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Maroon Apron LinkedIn Page"
      className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#B1111C]/10 hover:text-[#B1111C] focus-visible:text-[#B1111C] focus-visible:outline-none"
    >
      <svg
        className="block h-5 w-5 shrink-0"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6A2.5 2.5 0 010 3.5 2.5 2.5 0 012.49 1a2.5 2.5 0 012.49 2.5zM.5 8h4V23h-4V8zm7 0h3.83v2.05h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.66 4.8 6.12V23h-4v-7.79c0-1.86-.03-4.26-2.6-4.26-2.6 0-3 2.03-3 4.13V23h-4V8z" />
      </svg>
    </a>
  </li>

  <li>
    <a
      href="https://www.youtube.com/@maroon-apron"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Maroon Apron YouTube Page"
      className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#B1111C]/10 hover:text-[#B1111C] focus-visible:text-[#B1111C] focus-visible:outline-none"
    >
      <svg
        className="block h-5 w-5 shrink-0"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M23.5 6.2a3.02 3.02 0 00-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.02 3.02 0 00.5 6.2 31.72 31.72 0 000 12a31.72 31.72 0 00.5 5.8 3.02 3.02 0 002.12 2.13c1.88.57 9.38.57 9.38.57s7.5 0 9.38-.57a3.02 3.02 0 002.12-2.13A31.72 31.72 0 0024 12a31.72 31.72 0 00-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
      </svg>
    </a>
  </li>

  <li>
    <a
      href="https://www.threads.com/@maroonapronapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Maroon Apron Threads Page"
      className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#B1111C]/10 hover:text-[#B1111C] focus-visible:text-[#B1111C] focus-visible:outline-none"
    >
      <svg
        className="block h-5 w-5 shrink-0"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
      </svg>
    </a>
  </li>
  
  
</ul>
<a
  href="https://www.producthunt.com/products/maroon-apron-for-home-chefs?utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-maroon-apron-for-home-chefs"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Maroon Apron on Product Hunt"
  className="group mt-4 inline-flex items-center gap-x-3 rounded-lg border border-border bg-background px-3.5 py-2.5 transition-colors hover:border-[#B1111C] focus-visible:border-[#B1111C] focus-visible:outline-none"
>
  <svg
    className="block h-9 w-9 shrink-0"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fill="#FF6154"
      d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0z"
    />
    <path
      fill="#fff"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.8 6h5.805c2.319 0 4.2 1.88 4.2 4.199 0 2.321-1.881 4.201-4.201 4.201H10.2V18H7.8V6zm2.4 2.4V12h3.405c.995 0 1.801-.806 1.801-1.801 0-.993-.805-1.799-1.801-1.799H10.2z"
    />
  </svg>
  <span className="flex flex-col leading-tight">
    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
      Find us on
    </span>
    <span className="text-lg font-bold text-foreground transition-colors group-hover:text-[#B1111C]">
      Product Hunt
    </span>
  </span>
</a>
</div>

        </div>
        <div
          className="border-t py-6 text-center text-xs"
          style={{ borderColor: BORDER, color: MUTE }}
        >
          © 2026 Maroon Apron. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
