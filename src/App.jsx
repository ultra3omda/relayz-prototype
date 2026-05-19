import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Truck, Package, Wrench, Bus, Wallet, History, User, ChevronLeft, ChevronRight,
  Phone, MessageCircle, MapPin, Clock, AlertCircle, X, Plus, Sun, Moon, Palette,
  Volume2, VolumeX, Bell, CreditCard, Banknote, Building2, Star, TrendingUp,
  Users, Activity, ArrowRight, Settings, LogOut, Shield, Sparkles, Zap,
  ChevronDown, Check, Loader2, Send, Layers, Calendar, Hash, Home, Navigation,
  RotateCcw, ChevronsRight, Building, Lock, Heart, Gift, Receipt, ShieldCheck, Wifi,
} from "lucide-react";
import { AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Line } from "recharts";

// ============================================================
// THEMES — Playful candy palette
// ============================================================
const THEMES = {
  light: {
    bg: "#FFF9F5", surface: "#FFFFFF", surfaceAlt: "#FFF1EC", card: "#FFFFFF",
    text: "#2D1B4E", textMuted: "#7C6F94", textSubtle: "#B4A8C9",
    border: "#FFE4DA", borderSoft: "#FFF1EC", borderStrong: "#FFD4C2",
    shadowSm: "0 2px 4px rgba(255,107,157,0.06)",
    shadowMd: "0 4px 12px rgba(255,107,157,0.10), 0 1px 3px rgba(45,27,78,0.04)",
    shadowLg: "0 16px 40px rgba(255,107,157,0.15), 0 4px 10px rgba(45,27,78,0.06)",
    shadowXl: "0 28px 56px rgba(255,107,157,0.20), 0 8px 16px rgba(45,27,78,0.08)",
    success: "#4ECDC4", successBg: "#E8FAF8", successFg: "#0A8B82",
    warning: "#FBBF24", warningBg: "#FFF8E1", warningFg: "#B45309",
    danger: "#FF6B9D", dangerBg: "#FFE8F0", dangerFg: "#C2185B",
    info: "#60A5FA", infoBg: "#E8F2FF", infoFg: "#1E40AF",
    overlay: "rgba(45,27,78,0.45)",
    candyPink: "#FF6B9D", candyMint: "#4ECDC4", candyLavender: "#A78BFA",
    candyYellow: "#FBBF24", candySky: "#60A5FA", candyCoral: "#FF8B6B",
  },
  dark: {
    bg: "#1A1535", surface: "#251E45", surfaceAlt: "#2E2752", card: "#251E45",
    text: "#FFF5F8", textMuted: "#B8A8D4", textSubtle: "#8273A8",
    border: "#3A2F5C", borderSoft: "#2E2752", borderStrong: "#4A3D70",
    shadowSm: "0 2px 4px rgba(0,0,0,0.3)",
    shadowMd: "0 4px 12px rgba(167,139,250,0.20), 0 1px 3px rgba(0,0,0,0.4)",
    shadowLg: "0 16px 40px rgba(167,139,250,0.25), 0 4px 10px rgba(0,0,0,0.4)",
    shadowXl: "0 28px 56px rgba(167,139,250,0.30), 0 8px 16px rgba(0,0,0,0.5)",
    success: "#4ECDC4", successBg: "rgba(78,205,196,0.15)", successFg: "#6EE3DC",
    warning: "#FBBF24", warningBg: "rgba(251,191,36,0.15)", warningFg: "#FCD34D",
    danger: "#FF6B9D", dangerBg: "rgba(255,107,157,0.15)", dangerFg: "#FF8FB6",
    info: "#60A5FA", infoBg: "rgba(96,165,250,0.15)", infoFg: "#93C5FD",
    overlay: "rgba(10,5,25,0.75)",
    candyPink: "#FF8FB6", candyMint: "#6EE3DC", candyLavender: "#C4ADFF",
    candyYellow: "#FCD34D", candySky: "#93C5FD", candyCoral: "#FFA88C",
  },
};

const DEFAULT_BRAND = {
  name: "RELAYZ",
  tagline: "Le transport, version joyeuse",
  primary: "#FF6B9D",
  primaryFg: "#FFFFFF",
  logoEmoji: "🚀",
};

const I18N = {
  fr: {
    welcome: "Salut !", tagline_full: "La route la plus courte vers votre transport",
    iam_driver: "Je suis chauffeur", iam_client: "J'ai besoin d'un transport", admin_access: "Mode Admin",
    enter_phone: "Entre ton numéro pour commencer", phone_number: "Numéro de téléphone",
    send_code: "Envoyer le code", verify_code: "Vérifie ton numéro", code_sent_to: "Code envoyé au",
    resend_in: "Renvoyer dans", wrong_number: "Mauvais numéro ?",
    freight: "Fret Lourd", moving: "Déménagement", towing: "Remorquage", bus: "Bus & Minibus",
    freight_desc: "Marchandises pros", moving_desc: "Particuliers & bureaux",
    towing_desc: "Urgence panne", bus_desc: "Groupes & événements",
    feed: "Annonces", wallet: "Cagnotte", history: "Historique", profile: "Profil",
    points: "PTS", points_balance: "Ma cagnotte",
    swipe_to_buy: "Glisse pour acheter", bought: "Yes !",
    call_client: "Appeler", whatsapp_client: "WhatsApp", back_to_feed: "Retour aux annonces",
    recharge: "Recharger", history_empty: "Aucune annonce achetée",
    what_you_need: "De quoi as-tu besoin ?",
    pickup_location: "Lieu de départ", dropoff_location: "Lieu d'arrivée",
    immediate: "Tout de suite", today: "Aujourd'hui", this_week: "Cette semaine", flexible: "Flexible",
    publish: "Publier", next: "Suivant", interested_drivers: "chauffeurs intéressés",
    expires_in: "Expire dans", continue: "Continuer", km: "km", tnd: "TND",
    active_leads: "Annonces actives", online_drivers: "Chauffeurs connectés",
    transactions_today: "Transactions 24h", revenue_today: "Revenus 24h",
    leads: "Annonces", drivers: "Chauffeurs",
    customize_brand: "Personnaliser la marque", brand_name: "Nom de la marque",
    primary_color: "Couleur primaire", logo_emoji: "Logo (emoji)",
    reset_brand: "Réinitialiser", apply: "Appliquer",
    select_verticals: "Tes verticales",
    select_verticals_desc: "Reçois uniquement les annonces qui te correspondent",
    step: "Étape",
  },
  ar: {
    welcome: "أهلا!", tagline_full: "أقصر طريق لنقلك",
    iam_driver: "أنا سائق", iam_client: "أحتاج خدمة نقل", admin_access: "وضع الإدارة",
    enter_phone: "أدخل رقمك للبدء", phone_number: "رقم الهاتف",
    send_code: "إرسال الرمز", verify_code: "تحقق من رقمك", code_sent_to: "تم إرسال الرمز إلى",
    resend_in: "إعادة الإرسال خلال", wrong_number: "رقم خاطئ؟",
    freight: "شحن ثقيل", moving: "نقل أثاث", towing: "إصلاح طوارئ", bus: "حافلات",
    freight_desc: "بضائع للمحترفين", moving_desc: "أفراد ومكاتب",
    towing_desc: "طوارئ عطل", bus_desc: "مجموعات وفعاليات",
    feed: "الإعلانات", wallet: "محفظتي", history: "السجل", profile: "الملف",
    points: "نقطة", points_balance: "رصيدي",
    swipe_to_buy: "اسحب للشراء", bought: "رائع!",
    call_client: "اتصال", whatsapp_client: "واتساب", back_to_feed: "العودة",
    recharge: "شحن", history_empty: "لا توجد إعلانات",
    what_you_need: "ماذا تحتاج؟",
    pickup_location: "نقطة الانطلاق", dropoff_location: "نقطة الوصول",
    immediate: "فوري", today: "اليوم", this_week: "هذا الأسبوع", flexible: "مرن",
    publish: "نشر", next: "التالي", interested_drivers: "سائق مهتم",
    expires_in: "ينتهي خلال", continue: "متابعة", km: "كم", tnd: "د.ت",
    active_leads: "الإعلانات النشطة", online_drivers: "السائقون المتصلون",
    transactions_today: "معاملات 24س", revenue_today: "إيرادات 24س",
    leads: "الإعلانات", drivers: "السائقون",
    customize_brand: "تخصيص العلامة", brand_name: "اسم العلامة",
    primary_color: "اللون الأساسي", logo_emoji: "الشعار",
    reset_brand: "إعادة تعيين", apply: "تطبيق",
    select_verticals: "تخصصاتك",
    select_verticals_desc: "استلم فقط الإعلانات المناسبة لك",
    step: "خطوة",
  },
};

// ============================================================
// VERTICAL CONFIGS
// ============================================================
const VC = {
  freight: {
    icon: Truck, color: "#A78BFA", colorLight: "#EDE9FE", emoji: "🚛",
    gradient: "linear-gradient(135deg, #A78BFA 0%, #C4B5FD 100%)",
    cargoTypes: [
      { id: "pallet", label: "Palette / Colis", icon: "📦" },
      { id: "bulk", label: "Vrac", icon: "🪨" },
      { id: "refrigerated", label: "Frigorifique", icon: "❄️" },
      { id: "dangerous", label: "Matières dangereuses", icon: "☢️" },
      { id: "fragile", label: "Fragile", icon: "🥚" },
      { id: "oversized", label: "Encombrant", icon: "📐" },
      { id: "liquid", label: "Liquide", icon: "💧" },
      { id: "livestock", label: "Bétail", icon: "🐄" },
    ],
    tonnages: [
      { id: "0_1", label: "Moins de 1 tonne" },
      { id: "1_3", label: "1 à 3 tonnes" },
      { id: "3_5", label: "3 à 5 tonnes" },
      { id: "5_10", label: "5 à 10 tonnes" },
      { id: "10_20", label: "10 à 20 tonnes" },
      { id: "20p", label: "Plus de 20 tonnes" },
    ],
    truckTypes: [
      { id: "flatbed", label: "Plateau", desc: "Matériaux longs" },
      { id: "box", label: "Fourgon", desc: "Protection intempéries" },
      { id: "curtain", label: "Bâché", desc: "Polyvalent" },
      { id: "semi", label: "Semi-remorque", desc: "Gros volume" },
      { id: "tank", label: "Citerne", desc: "Liquides vrac" },
      { id: "fridge", label: "Frigorifique", desc: "Frais / surgelé" },
      { id: "tipper", label: "Benne", desc: "BTP" },
      { id: "container", label: "Conteneurs", desc: "Maritime" },
    ],
    insuranceLevels: [
      { id: "none", label: "Sans assurance", desc: "À mes risques" },
      { id: "standard", label: "Standard", desc: "Jusqu'à 10K TND" },
      { id: "premium", label: "Haute valeur", desc: "10K-100K TND" },
      { id: "custom", label: "Sur-mesure", desc: "> 100K TND" },
    ],
  },
  moving: {
    icon: Package, color: "#4ECDC4", colorLight: "#D1F5F2", emoji: "📦",
    gradient: "linear-gradient(135deg, #4ECDC4 0%, #7DD9D3 100%)",
    propertyTypes: [
      { id: "studio", label: "Studio", desc: "1 pièce" },
      { id: "t2", label: "S+1", desc: "2 pièces" },
      { id: "t3", label: "S+2", desc: "3 pièces" },
      { id: "t4", label: "S+3 et plus", desc: "Grand appart" },
      { id: "house_s", label: "Petite maison", desc: "< 100m²" },
      { id: "house_m", label: "Maison moyenne", desc: "100-200m²" },
      { id: "house_l", label: "Grande maison", desc: "> 200m²" },
      { id: "office", label: "Bureau / Pro", desc: "Espace pro" },
    ],
    floorOptions: ["RDC", "Étage 1", "Étage 2", "Étage 3", "Étage 4", "Étage 5+"],
    additionalServices: [
      { id: "packing", label: "Emballage", icon: "📦" },
      { id: "unpacking", label: "Déballage", icon: "📤" },
      { id: "disassembly", label: "Démontage", icon: "🔧" },
      { id: "assembly", label: "Montage", icon: "🔨" },
      { id: "storage", label: "Garde-meubles", icon: "🏬" },
      { id: "monte_meubles", label: "Monte-meuble", icon: "🏗️" },
    ],
    specialItems: [
      { id: "piano", label: "Piano", icon: "🎹" },
      { id: "safe", label: "Coffre-fort", icon: "🔒" },
      { id: "art", label: "Œuvres d'art", icon: "🖼️" },
      { id: "antique", label: "Mobilier ancien", icon: "🪑" },
    ],
  },
  towing: {
    icon: Wrench, color: "#FF6B9D", colorLight: "#FFE0EC", emoji: "🆘",
    gradient: "linear-gradient(135deg, #FF6B9D 0%, #FFA1BD 100%)",
    vehicleTypes: [
      { id: "car", label: "Voiture", icon: "🚗" },
      { id: "suv", label: "SUV / 4x4", icon: "🚙" },
      { id: "van", label: "Utilitaire", icon: "🚐" },
      { id: "truck_light", label: "Camion léger", icon: "🚚" },
      { id: "truck_heavy", label: "Poids lourd", icon: "🚛" },
      { id: "motorcycle", label: "Moto", icon: "🏍️" },
    ],
    breakdownTypes: [
      { id: "mechanical", label: "Panne mécanique", icon: "⚙️" },
      { id: "electrical", label: "Panne élec.", icon: "⚡" },
      { id: "battery", label: "Batterie", icon: "🔋" },
      { id: "tire", label: "Pneu crevé", icon: "🛞" },
      { id: "fuel", label: "Panne sèche", icon: "⛽" },
      { id: "accident", label: "Accident", icon: "💥" },
    ],
    locationContext: [
      { id: "highway", label: "Autoroute", icon: "🛣️" },
      { id: "city", label: "En ville", icon: "🏙️" },
      { id: "rural", label: "Zone rurale", icon: "🌾" },
      { id: "parking", label: "Parking", icon: "🅿️" },
    ],
    vehicleState: [
      { id: "rolling", label: "Roule", icon: "✅" },
      { id: "non_rolling", label: "Ne roule pas", icon: "⚠️" },
      { id: "damaged", label: "Accidenté", icon: "🚨" },
      { id: "overturned", label: "Retourné", icon: "❌" },
    ],
  },
  bus: {
    icon: Bus, color: "#FBBF24", colorLight: "#FEF3C7", emoji: "🚌",
    gradient: "linear-gradient(135deg, #FBBF24 0%, #FCD34D 100%)",
    serviceTypes: [
      { id: "school", label: "Scolaire", icon: "🎓", desc: "Trajet régulier" },
      { id: "event", label: "Événement", icon: "🎉", desc: "Fête, anniversaire" },
      { id: "tourism", label: "Excursion", icon: "🏛️", desc: "Visites" },
      { id: "airport", label: "Aéroport", icon: "✈️", desc: "Transferts" },
      { id: "corporate", label: "Entreprise", icon: "💼", desc: "Team building" },
      { id: "wedding", label: "Mariage", icon: "💍", desc: "Invités" },
    ],
    capacities: [
      { id: "8_15", label: "8 à 15 passagers", desc: "Minibus" },
      { id: "16_30", label: "16 à 30 passagers", desc: "Bus moyen" },
      { id: "31_50", label: "31 à 50 passagers", desc: "Grand bus" },
      { id: "50p", label: "Plus de 50 passagers", desc: "Bus articulé" },
    ],
    duration: ["Aller simple", "Aller-retour journée", "Demi-journée", "Journée complète", "Plusieurs jours"],
    amenities: [
      { id: "ac", label: "Clim", icon: "❄️" },
      { id: "wifi", label: "WiFi", icon: "📶" },
      { id: "mic", label: "Micro", icon: "🎤" },
      { id: "tv", label: "TV", icon: "📺" },
    ],
  },
};

// ============================================================
// MOCK DATA
// ============================================================
const CITIES = ["Tunis", "Ariana", "Ben Arous", "Manouba", "La Marsa", "Sousse", "Sfax", "Bizerte", "Nabeul", "Hammamet", "Monastir", "Kairouan"];
const HOODS = ["Lac 1", "Lac 2", "Centre-ville", "El Menzah", "Le Bardo", "La Soukra", "Lafayette", "Mégrine", "Mourouj"];
const FN_M = ["Mohamed", "Karim", "Sami", "Slim", "Anis", "Ahmed", "Ali", "Mehdi", "Yassine", "Bilel", "Walid"];
const FN_F = ["Amira", "Sarra", "Yasmine", "Leila", "Mariem", "Sonia", "Hanen", "Salma", "Nadia"];
const LN = ["Ben Salah", "Trabelsi", "Bouazizi", "Mansouri", "Sassi", "Karoui", "Jemli", "Sfar"];

const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const rndInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const rndPhone = () => `+216 ${rnd(["5", "9", "2"])}${rndInt(1, 9)} ${rndInt(100, 999)} ${rndInt(100, 999)}`;
const maskPhone = (p) => p.replace(/(\+216 \d)(.+)(\d{3})/, "$1• ••• •$3");

// Pricing engine - real algorithm based on distance, vertical, urgency, metadata
function computePrice({ vertical, distanceKm, urgency, metadata }) {
  const config = {
    freight: { baseFixed: 80, kmRate: 1.8, baseLabel: "Frais fixe Fret Lourd" },
    moving: { baseFixed: 150, kmRate: 1.2, baseLabel: "Forfait Déménagement" },
    towing: { baseFixed: 60, kmRate: 2.2, baseLabel: "Frais intervention Remorquage" },
    bus: { baseFixed: 120, kmRate: 1.5, baseLabel: "Forfait chauffeur Bus" },
  }[vertical];
  if (!config) return null;
  const distance = { km: distanceKm, rate: config.kmRate, subtotal: Math.round(distanceKm * config.kmRate) };
  const subtotal = config.baseFixed + distance.subtotal;
  const multipliers = [];
  if (vertical === "freight" && metadata) {
    const tM = { "0_1": 1.0, "1_3": 1.15, "3_5": 1.3, "5_10": 1.5, "10_20": 1.8, "20p": 2.2 };
    if (metadata.tonnage) {
      const f = tM[metadata.tonnage.id];
      if (f && f !== 1.0) multipliers.push({ label: `Tonnage (${metadata.tonnage.label})`, factor: f });
    }
    const cM = { refrigerated: 1.25, dangerous: 1.4, liquid: 1.1, livestock: 1.2, oversized: 1.3 };
    if (metadata.cargoType && cM[metadata.cargoType.id]) {
      multipliers.push({ label: `Type ${metadata.cargoType.label}`, factor: cM[metadata.cargoType.id] });
    }
  } else if (vertical === "moving" && metadata) {
    const pM = { studio: 1.0, t2: 1.4, t3: 1.8, t4: 2.3, house_s: 2.0, house_m: 2.8, house_l: 3.5, office: 1.6 };
    if (metadata.propertyType) {
      const f = pM[metadata.propertyType.id];
      if (f && f !== 1.0) multipliers.push({ label: `Logement (${metadata.propertyType.label})`, factor: f });
    }
  } else if (vertical === "towing" && metadata) {
    const vM = { car: 1.0, suv: 1.1, van: 1.2, truck_light: 1.4, truck_heavy: 2.0, motorcycle: 0.7, bus: 1.8, trailer: 1.1 };
    if (metadata.vehicleType) {
      const f = vM[metadata.vehicleType.id];
      if (f && f !== 1.0) multipliers.push({ label: `Véhicule (${metadata.vehicleType.label})`, factor: f });
    }
    const sM = { rolling: 1.0, non_rolling: 1.2, damaged: 1.4, overturned: 1.7 };
    if (metadata.vehicleState) {
      const f = sM[metadata.vehicleState.id];
      if (f && f !== 1.0) multipliers.push({ label: `État (${metadata.vehicleState.label})`, factor: f });
    }
  } else if (vertical === "bus" && metadata) {
    const cM = { "8_15": 1.0, "16_30": 1.4, "31_50": 1.9, "50p": 2.4 };
    if (metadata.capacity) {
      const f = cM[metadata.capacity.id];
      if (f && f !== 1.0) multipliers.push({ label: `Capacité (${metadata.capacity.label})`, factor: f });
    }
    const dM = { "Aller simple": 1.0, "Aller-retour journée": 1.6, "Demi-journée": 1.4, "Journée complète": 2.0, "Plusieurs jours": 3.5 };
    if (metadata.duration && dM[metadata.duration] && dM[metadata.duration] !== 1.0) {
      multipliers.push({ label: `Durée (${metadata.duration})`, factor: dM[metadata.duration] });
    }
  }
  const urgM = { immediate: 1.4, today: 1.2, this_week: 1.0, flexible: 0.85 };
  const urgL = { immediate: "Immédiat", today: "Aujourd'hui", this_week: "Cette semaine", flexible: "Flexible" };
  if (urgency && urgM[urgency] && urgM[urgency] !== 1.0) {
    multipliers.push({ label: `Urgence (${urgL[urgency]})`, factor: urgM[urgency] });
  }
  const totalMult = multipliers.reduce((acc, m) => acc * m.factor, 1);
  const total = Math.round(subtotal * totalMult);
  return {
    baseFixed: config.baseFixed, baseLabel: config.baseLabel,
    distance, multipliers, subtotal, total,
    min: Math.round(total * 0.9), max: Math.round(total * 1.15),
  };
}

function genLeads(n = 28) {
  const out = [];
  const verts = ["freight", "moving", "towing", "bus"];
  for (let i = 0; i < n; i++) {
    const v = verts[i % 4];
    const pickup = rnd(CITIES);
    let drop = rnd(CITIES); while (drop === pickup) drop = rnd(CITIES);
    const distanceKm = rndInt(5, 320);
    const isF = Math.random() > 0.7;
    const fn = rnd(isF ? FN_F : FN_M);
    const ln = rnd(LN);
    const urg = v === "towing" ? "immediate" : rnd(["immediate", "today", "this_week", "flexible"]);
    const costMap = { freight: rndInt(80, 200), moving: rndInt(15, 30), towing: rndInt(30, 50), bus: rndInt(40, 80) };
    const buyers = rndInt(0, 5);
    const status = buyers >= 5 ? "full" : (Math.random() > 0.96 ? "expired" : "available");
    const postedMin = rndInt(2, 320);

    let md = {};
    if (v === "freight") md = { cargoType: rnd(VC.freight.cargoTypes), tonnage: rnd(VC.freight.tonnages), truckType: rnd(VC.freight.truckTypes), insurance: rnd(VC.freight.insuranceLevels) };
    else if (v === "moving") md = { propertyType: rnd(VC.moving.propertyTypes), floorFrom: rnd(VC.moving.floorOptions), floorTo: rnd(VC.moving.floorOptions), services: [rnd(VC.moving.additionalServices)] };
    else if (v === "towing") md = { vehicleType: rnd(VC.towing.vehicleTypes), breakdownType: rnd(VC.towing.breakdownTypes), locationContext: rnd(VC.towing.locationContext), vehicleState: rnd(VC.towing.vehicleState) };
    else md = { serviceType: rnd(VC.bus.serviceTypes), capacity: rnd(VC.bus.capacities), duration: rnd(VC.bus.duration), amenities: [rnd(VC.bus.amenities)] };

    const priceData = computePrice({ vertical: v, distanceKm, urgency: urg, metadata: md });

    const phone = rndPhone();
    out.push({
      id: `lead_${i}`, vertical: v, status, urgency: urg,
      pickupCity: pickup, pickupAddress: `${rnd(HOODS)}, ${pickup}`,
      dropoffCity: drop, dropoffAddress: `${rnd(HOODS)}, ${drop}`,
      distanceKm,
      estimatedPriceMin: priceData.min, estimatedPriceMax: priceData.max,
      priceBreakdown: priceData,
      leadCostPoints: costMap[v], buyersCount: buyers, maxBuyers: 5,
      clientFirstName: fn, clientLastName: ln,
      clientPhone: phone, clientPhoneMasked: maskPhone(phone),
      postedMinAgo: postedMin, metadata: md,
    });
  }
  return out.sort((a, b) => a.postedMinAgo - b.postedMinAgo);
}

function genTx(n = 15) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const type = i === n - 1 ? "bonus" : rnd(["purchase", "purchase", "recharge", "refund"]);
    let amount = 0, desc = "";
    if (type === "purchase") { amount = -rndInt(15, 50); desc = `Annonce ${rnd(["Fret", "Déménagement", "Remorquage", "Bus"])}`; }
    else if (type === "recharge") { amount = rnd([50, 100, 200]); desc = `Recharge ${rnd(["Carte", "Wafacash", "D17"])}`; }
    else if (type === "refund") { amount = rndInt(15, 50); desc = "Remboursement"; }
    else { amount = 50; desc = "Bonus de bienvenue 🎁"; }
    out.push({ id: `tx_${i}`, type, amount, description: desc, hoursAgo: i * 3 + rndInt(0, 2) });
  }
  return out;
}

function genDrivers(min = 1, max = 5) {
  const n = rndInt(min, max); const out = [];
  for (let i = 0; i < n; i++) {
    const isF = Math.random() > 0.85;
    out.push({
      id: `drv_${i}`, firstName: rnd(isF ? FN_F : FN_M),
      rating: (4 + Math.random()).toFixed(1), totalTrips: rndInt(50, 800),
      vehicleType: rnd(["Plateau", "Fourgon", "Frigo", "Bâché"]),
      distanceKm: rndInt(1, 25), phone: rndPhone(),
    });
  }
  return out;
}

// ============================================================
// HOOKS & HELPERS
// ============================================================
const useThemeStyles = (theme, brand) => {
  const t = THEMES[theme];
  return useMemo(() => ({ ...t, primary: brand.primary, primaryFg: brand.primaryFg, isDark: theme === "dark" }), [theme, brand]);
};

const BOUNCE = "cubic-bezier(0.34, 1.8, 0.64, 1)";
const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

function hexA(hex, alpha) {
  const h = (hex || "#000000").replace("#", "");
  const r = parseInt(h.length === 3 ? h[0] + h[0] : h.slice(0, 2), 16);
  const g = parseInt(h.length === 3 ? h[1] + h[1] : h.slice(2, 4), 16);
  const b = parseInt(h.length === 3 ? h[2] + h[2] : h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function useAnimatedNumber(target, duration = 800) {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target); const startRef = useRef(null);
  useEffect(() => {
    fromRef.current = value; startRef.current = null;
    let raf;
    const animate = (ts) => {
      if (!startRef.current) startRef.current = ts;
      const p = Math.min((ts - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(fromRef.current + (target - fromRef.current) * eased));
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return value;
}

// ============================================================
// DECORATIVE COMPONENTS
// ============================================================
function Confetti({ active, c }) {
  if (!active) return null;
  const colors = [c.candyPink, c.candyMint, c.candyLavender, c.candyYellow, c.candySky, c.candyCoral];
  const pieces = Array.from({ length: 45 }).map((_, i) => ({
    id: i, left: Math.random() * 100, delay: Math.random() * 0.3,
    duration: 2 + Math.random() * 1.5, color: colors[i % colors.length],
    rotation: Math.random() * 360, size: 6 + Math.random() * 8,
    shape: Math.random() > 0.5 ? "circle" : "square",
  }));
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 100 }}>
      {pieces.map(p => (
        <div key={p.id} style={{
          position: "absolute", left: `${p.left}%`, top: "-20px",
          width: p.size, height: p.size, backgroundColor: p.color,
          borderRadius: p.shape === "circle" ? "50%" : "2px",
          animation: `confettiFall ${p.duration}s ${p.delay}s cubic-bezier(0.3,0.6,0.5,1) forwards`,
          transform: `rotate(${p.rotation}deg)`,
        }} />
      ))}
    </div>
  );
}

function Blobs({ c, intensity = 0.4 }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <div style={{
        position: "absolute", top: "-10%", right: "-15%", width: 280, height: 280, borderRadius: "50%",
        background: `radial-gradient(circle, ${hexA(c.candyPink, intensity)} 0%, ${hexA(c.candyPink, 0)} 70%)`,
        animation: "float 8s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", bottom: "-10%", left: "-15%", width: 240, height: 240, borderRadius: "50%",
        background: `radial-gradient(circle, ${hexA(c.candyLavender, intensity)} 0%, ${hexA(c.candyLavender, 0)} 70%)`,
        animation: "float 10s ease-in-out infinite reverse",
      }} />
    </div>
  );
}

function AnimCheck({ size = 48, color = "#FFFFFF" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52">
      <circle cx="26" cy="26" r="24" fill="none" stroke={color} strokeWidth={3} strokeOpacity="0.25" />
      <path d="M14 27 L23 35 L38 18" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
        style={{ strokeDasharray: 60, strokeDashoffset: 60, animation: "drawCheck 600ms 100ms cubic-bezier(0.65,0,0.35,1) forwards" }} />
    </svg>
  );
}

// ============================================================
// UI PRIMITIVES
// ============================================================
function Btn({ children, variant = "primary", size = "md", onClick, disabled, fullWidth, icon: Icon, iconRight: IconRight, c, type = "button" }) {
  const sz = {
    sm: { px: 16, py: 10, fs: 14, mh: 40, gap: 6, is: 16, r: 14 },
    md: { px: 20, py: 14, fs: 15, mh: 52, gap: 8, is: 18, r: 18 },
    lg: { px: 24, py: 18, fs: 16, mh: 60, gap: 10, is: 20, r: 22 },
  }[size];
  const vars = {
    primary: { bg: `linear-gradient(135deg, ${c.primary} 0%, ${hexA(c.primary, 0.85)} 100%)`, fg: c.primaryFg,
      shadow: `0 4px 0 ${hexA(c.primary, 0.30)}, 0 8px 24px ${hexA(c.primary, 0.35)}` },
    secondary: { bg: c.surfaceAlt, fg: c.text, shadow: "none" },
    ghost: { bg: "transparent", fg: c.text, shadow: "none" },
    success: { bg: `linear-gradient(135deg, ${c.success} 0%, ${hexA(c.success, 0.85)} 100%)`, fg: "#FFFFFF",
      shadow: `0 4px 0 ${hexA(c.success, 0.30)}, 0 8px 24px ${hexA(c.success, 0.35)}` },
    danger: { bg: `linear-gradient(135deg, ${c.danger} 0%, ${hexA(c.danger, 0.85)} 100%)`, fg: "#FFFFFF",
      shadow: `0 4px 0 ${hexA(c.danger, 0.30)}, 0 8px 24px ${hexA(c.danger, 0.35)}` },
    dark: { bg: c.text, fg: c.bg, shadow: c.shadowMd },
  };
  const v = vars[variant];
  const [pressed, setPressed] = useState(false);
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        background: v.bg, color: v.fg, border: "none",
        boxShadow: pressed ? "none" : v.shadow,
        transform: pressed ? "scale(0.95) translateY(2px)" : "scale(1) translateY(0)",
        transition: `transform 250ms ${BOUNCE}, box-shadow 250ms ${EASE_OUT}`,
        padding: `${sz.py}px ${sz.px}px`, fontSize: sz.fs, fontWeight: 700, letterSpacing: "-0.01em",
        borderRadius: sz.r, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.4 : 1,
        width: fullWidth ? "100%" : "auto", minHeight: sz.mh,
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: sz.gap,
        fontFamily: "-apple-system,BlinkMacSystemFont,'SF Pro Rounded',sans-serif",
        userSelect: "none", WebkitTapHighlightColor: "transparent",
      }}>
      {Icon && <Icon size={sz.is} strokeWidth={2.5} />}
      <span>{children}</span>
      {IconRight && <IconRight size={sz.is} strokeWidth={2.5} />}
    </button>
  );
}

function Card({ children, c, style = {}, onClick, padding = 20, tilt = 0 }) {
  const [hov, setHov] = useState(false);
  const intr = !!onClick;
  return (
    <div onClick={onClick}
      onPointerEnter={() => setHov(true)} onPointerLeave={() => setHov(false)}
      style={{
        backgroundColor: c.card, color: c.text,
        border: `1.5px solid ${c.border}`,
        boxShadow: intr && hov ? c.shadowLg : c.shadowMd,
        borderRadius: 24, padding,
        cursor: intr ? "pointer" : "default",
        transform: intr && hov ? `translateY(-3px) rotate(${tilt}deg)` : `translateY(0) rotate(${tilt}deg)`,
        transition: `transform 300ms ${BOUNCE}, box-shadow 300ms ${EASE_OUT}`,
        position: "relative", ...style,
      }}>
      {children}
    </div>
  );
}

function Chip({ children, c, color, bgColor, icon: Icon, size = "md" }) {
  const s = size === "sm" ? { fs: 11, px: 9, py: 4 } : { fs: 12, px: 11, py: 6 };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      backgroundColor: bgColor || c.surfaceAlt, color: color || c.textMuted,
      padding: `${s.py}px ${s.px}px`, borderRadius: 999,
      fontSize: s.fs, fontWeight: 700, whiteSpace: "nowrap",
    }}>
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  );
}

function Input({ value, onChange, placeholder, type = "text", c, label, prefix, autoFocus, maxLength }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ width: "100%" }}>
      {label && <div style={{ fontSize: 13, fontWeight: 600, color: c.textMuted, marginBottom: 8, marginLeft: 4 }}>{label}</div>}
      <div style={{
        display: "flex", alignItems: "center",
        border: `2px solid ${focused ? c.primary : c.border}`,
        borderRadius: 18, backgroundColor: c.surface,
        boxShadow: focused ? `0 0 0 5px ${hexA(c.primary, 0.15)}` : "none",
        transition: `box-shadow 250ms ${BOUNCE}, border-color 200ms`,
        overflow: "hidden",
      }}>
        {prefix && <div style={{ padding: "0 14px", fontSize: 15, fontWeight: 600, color: c.textMuted, alignSelf: "stretch", display: "flex", alignItems: "center" }}>{prefix}</div>}
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} autoFocus={autoFocus} maxLength={maxLength}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            flex: 1, padding: "14px 16px", fontSize: 16, fontWeight: 500,
            backgroundColor: "transparent", color: c.text, border: "none", outline: "none", minWidth: 0,
            fontFamily: "-apple-system,'SF Pro Rounded',sans-serif",
          }} />
      </div>
    </div>
  );
}

function Select({ value, onChange, options, c, label, placeholder = "Choisis..." }) {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => (typeof o === "string" ? o : o.id) === value);
  const lbl = selected ? (typeof selected === "string" ? selected : selected.label) : null;
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {label && <div style={{ fontSize: 13, fontWeight: 600, color: c.textMuted, marginBottom: 8, marginLeft: 4 }}>{label}</div>}
      <button type="button" onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 16px", fontSize: 15, fontWeight: 600,
          backgroundColor: c.surface, color: lbl ? c.text : c.textSubtle,
          border: `2px solid ${open ? c.primary : c.border}`,
          boxShadow: open ? `0 0 0 5px ${hexA(c.primary, 0.15)}` : "none",
          borderRadius: 18, cursor: "pointer", textAlign: "left",
          transition: `box-shadow 250ms ${BOUNCE}, border-color 200ms`,
          fontFamily: "inherit",
        }}>
        <span>{lbl || placeholder}</span>
        <ChevronDown size={18} strokeWidth={2.5} style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: `transform 300ms ${BOUNCE}`, color: c.textMuted }} />
      </button>
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0, zIndex: 50,
          backgroundColor: c.card, border: `1.5px solid ${c.border}`,
          borderRadius: 18, boxShadow: c.shadowLg, maxHeight: 280, overflowY: "auto",
          animation: `dropIn 250ms ${BOUNCE}`, padding: 6,
        }}>
          {options.map((opt) => {
            const id = typeof opt === "string" ? opt : opt.id;
            const ll = typeof opt === "string" ? opt : opt.label;
            const desc = typeof opt === "string" ? null : opt.desc;
            const ic = typeof opt === "string" ? null : opt.icon;
            const active = id === value;
            return (
              <div key={id} onClick={() => { onChange(id); setOpen(false); }}
                style={{
                  padding: "12px 14px", cursor: "pointer", borderRadius: 12,
                  backgroundColor: active ? hexA(c.primary, 0.10) : "transparent",
                  display: "flex", alignItems: "center", gap: 10,
                }}>
                {ic && <span style={{ fontSize: 20 }}>{ic}</span>}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{ll}</div>
                  {desc && <div style={{ fontSize: 12, color: c.textMuted, marginTop: 2 }}>{desc}</div>}
                </div>
                {active && <Check size={16} color={c.primary} strokeWidth={3} />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const TUN_ADDRESSES = [
  "Avenue Habib Bourguiba, Tunis", "Avenue Mohamed V, Tunis", "Rue de Marseille, Tunis",
  "Place Barcelone, Tunis", "Centre Urbain Nord, Tunis", "Bab Souika, Tunis Médina",
  "Bab El Khadra, Tunis", "Le Bardo Centre",
  "Rue du Lac Léman, Les Berges du Lac 1", "Rue du Lac Victoria, Les Berges du Lac 2",
  "Rue du Lac Tanganyika, Les Berges du Lac 1", "Avenue de l'UMA, Les Berges du Lac 2",
  "Avenue Hédi Nouira, El Menzah 1", "Rue Khartoum, El Menzah 6",
  "Avenue 7 Novembre, El Menzah 9", "Cité Olympique, El Menzah",
  "Avenue Habib Bourguiba, Ariana Ville", "Cité Ennasr 1, Ariana", "Cité Ennasr 2, Ariana",
  "Borj Louzir, Ariana", "La Soukra, Ariana", "Riadh El Andalous, Ariana",
  "Cité Ettadhamen, Ariana", "Raoued, Ariana", "Aéroport Tunis-Carthage, Ariana",
  "Avenue Taieb Mhiri, La Marsa", "Plage La Marsa", "Sidi Bou Saïd Centre",
  "Sidi Daoud, La Marsa", "Gammarth, La Marsa", "Carthage Hannibal",
  "Carthage Présidence", "Carthage Salammbô",
  "El Mourouj 1, Ben Arous", "El Mourouj 5, Ben Arous", "Bir Kassaa, Ben Arous",
  "Mégrine Centre, Ben Arous", "Mégrine Riadh, Ben Arous", "Hammam-Lif Centre",
  "Radès Port", "Radès Médina", "Ezzahra, Ben Arous",
  "Manouba Centre", "Den Den, La Manouba", "Oued Ellil, La Manouba", "Douar Hicher, La Manouba",
  "Avenue Habib Bourguiba, Sousse", "Port El Kantaoui, Sousse", "Sousse Médina",
  "Khezama Est, Sousse", "Sahloul, Sousse", "Hammam Sousse", "Akouda, Sousse",
  "Avenue de la République, Monastir", "Aéroport Monastir Habib Bourguiba",
  "Skanès, Monastir", "Marina Monastir", "Moknine, Monastir",
  "Yasmine Hammamet", "Hammamet Centre", "Hammamet Sud",
  "Nabeul Centre", "Beni Khiar, Nabeul", "Kelibia, Nabeul", "Korba, Nabeul",
  "Avenue Habib Bourguiba, Sfax", "Sfax Médina", "Route de Tunis, Sfax",
  "Sakiet Ezzit, Sfax", "Sidi Mansour, Sfax", "Port de Sfax",
  "Avenue Habib Bourguiba, Bizerte", "Bizerte Vieux Port", "Corniche Bizerte", "Menzel Bourguiba",
  "Médina de Kairouan", "Gabès Centre", "Houmt Souk, Djerba", "Midoun, Djerba", "Zarzis Centre",
  "Zone Industrielle Charguia 1, Ariana", "Zone Industrielle Charguia 2, Ariana",
  "Zone Industrielle Ben Arous", "Zone Industrielle Mégrine", "Zone Industrielle Bir Kassaa",
  "Port de Radès", "Port de La Goulette", "Marché Central de Tunis",
];

function AddressAutoc({ value, onChange, c, label, placeholder }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value || "");
  const [focused, setFocused] = useState(false);
  useEffect(() => { setQuery(value || ""); }, [value]);
  const matches = useMemo(() => {
    const q = (query || "").toLowerCase().trim();
    if (!q) return TUN_ADDRESSES.slice(0, 6);
    return TUN_ADDRESSES.filter(p => p.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);
  const select = (place) => {
    setQuery(place); onChange(place); setOpen(false); setFocused(false);
  };
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {label && <div style={{ fontSize: 13, fontWeight: 600, color: c.textMuted, marginBottom: 8, marginLeft: 4 }}>{label}</div>}
      <div style={{
        display: "flex", alignItems: "center",
        border: `2px solid ${focused ? c.primary : c.border}`,
        borderRadius: 18, backgroundColor: c.surface,
        boxShadow: focused ? `0 0 0 5px ${hexA(c.primary, 0.15)}` : "none",
        transition: `box-shadow 250ms ${BOUNCE}, border-color 200ms`,
      }}>
        <div style={{ paddingLeft: 14, color: focused ? c.primary : c.textMuted, display: "flex", alignItems: "center" }}>
          <MapPin size={18} strokeWidth={2.5} />
        </div>
        <input value={query}
          onChange={e => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
          onFocus={() => { setFocused(true); setOpen(true); }}
          onBlur={() => setTimeout(() => { setFocused(false); setOpen(false); }, 200)}
          placeholder={placeholder || "Tape une adresse..."}
          style={{
            flex: 1, padding: "14px 12px", fontSize: 15, fontWeight: 500,
            backgroundColor: "transparent", color: c.text,
            border: "none", outline: "none", minWidth: 0,
            fontFamily: "-apple-system,'SF Pro Rounded',sans-serif",
          }} />
      </div>
      {open && matches.length > 0 && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, zIndex: 50,
          backgroundColor: c.card, border: `1.5px solid ${c.border}`,
          borderRadius: 16, boxShadow: c.shadowLg,
          padding: 6, animation: `dropIn 250ms ${BOUNCE}`,
          maxHeight: 260, overflowY: "auto",
        }}>
          {matches.map(place => (
            <div key={place} onMouseDown={() => select(place)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 12px", cursor: "pointer", borderRadius: 12,
                transition: "background-color 150ms",
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = c.surfaceAlt}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}>
              <MapPin size={14} color={c.textMuted} strokeWidth={2.5} />
              <span style={{ fontSize: 14, fontWeight: 500, color: c.text, lineHeight: 1.3 }}>{place}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GridChoice({ options, value, onChange, c, multi = false, columns = 2 }) {
  const getId = (v) => (v && typeof v === "object") ? v.id : v;
  const isSel = (id) => multi ? (value || []).some(v => getId(v) === id) : getId(value) === id;
  const tog = (opt) => {
    const id = opt.id || opt;
    const stored = typeof opt === "object" ? opt : id;
    if (multi) {
      const a = value || [];
      const exists = a.some(v => getId(v) === id);
      onChange(exists ? a.filter(v => getId(v) !== id) : [...a, stored]);
    } else onChange(stored);
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 10 }}>
      {options.map((opt) => {
        const id = opt.id || opt; const lbl = opt.label || opt;
        const desc = opt.desc; const ic = opt.icon;
        const sel = isSel(id);
        return (
          <button key={id} type="button" onClick={() => tog(opt)}
            style={{
              padding: 16, textAlign: "left", cursor: "pointer",
              backgroundColor: sel ? hexA(c.primary, 0.12) : c.surface, color: c.text,
              border: `2px solid ${sel ? c.primary : c.border}`,
              borderRadius: 18,
              boxShadow: sel ? `0 4px 12px ${hexA(c.primary, 0.20)}` : "none",
              transition: `all 250ms ${BOUNCE}`,
              minHeight: 84, display: "flex", flexDirection: "column", justifyContent: "center", gap: 4,
              fontFamily: "inherit", WebkitTapHighlightColor: "transparent", position: "relative",
            }}>
            {ic && typeof ic === "string" && <div style={{ fontSize: 24, lineHeight: 1 }}>{ic}</div>}
            <div style={{ fontSize: 14, fontWeight: 700, color: sel ? c.primary : c.text }}>{lbl}</div>
            {desc && <div style={{ fontSize: 12, fontWeight: 500, color: c.textMuted }}>{desc}</div>}
            {sel && (
              <div style={{
                position: "absolute", top: 8, right: 8, width: 22, height: 22, borderRadius: 999,
                backgroundColor: c.primary, color: c.primaryFg,
                display: "flex", alignItems: "center", justifyContent: "center",
                animation: `popIn 300ms ${BOUNCE}`,
              }}>
                <Check size={13} strokeWidth={3.5} />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

function VIcon({ vertical, c, size = 44, soft = true }) {
  const cfg = VC[vertical];
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.32,
      background: soft ? cfg.colorLight : cfg.gradient,
      color: soft ? cfg.color : "#FFFFFF",
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      fontSize: size * 0.5, lineHeight: 1,
      boxShadow: soft ? "none" : `0 4px 12px ${hexA(cfg.color, 0.35)}`,
    }}>{cfg.emoji}</div>
  );
}

function UrgChip({ urgency, c, t }) {
  const cfg = {
    immediate: { bg: c.dangerBg, color: c.danger, emoji: "🔥", label: t.immediate },
    today: { bg: c.warningBg, color: c.warningFg, emoji: "⏰", label: t.today },
    this_week: { bg: c.infoBg, color: c.infoFg, emoji: "📅", label: t.this_week },
    flexible: { bg: c.successBg, color: c.successFg, emoji: "🌿", label: t.flexible },
  }[urgency] || { bg: c.surfaceAlt, color: c.textMuted, emoji: "🌿", label: "—" };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      backgroundColor: cfg.bg, color: cfg.color,
      padding: "5px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700,
    }}>
      <span style={{ fontSize: 12 }}>{cfg.emoji}</span>
      {cfg.label}
    </span>
  );
}

function BuyersInd({ count, max, c }) {
  const pct = count / max;
  const color = pct >= 1 ? c.danger : pct >= 0.6 ? c.warningFg : c.success;
  const bg = pct >= 1 ? c.dangerBg : pct >= 0.6 ? c.warningBg : c.successBg;
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 5,
        padding: "5px 11px", borderRadius: 999,
        backgroundColor: bg, color: color,
        boxShadow: `0 2px 6px ${hexA(color, 0.15)}`,
      }}>
        <Users size={13} strokeWidth={2.75} />
        <span style={{ fontSize: 13, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{count}/{max}</span>
      </div>
      <div style={{ fontSize: 10, color: c.textMuted, fontWeight: 600, marginTop: 4, letterSpacing: "0.01em" }}>
        positionnés
      </div>
    </div>
  );
}

// ============================================================
// SWIPE TO BUY
// ============================================================
function SwipeBuy({ onComplete, label, c, costPts }) {
  const ref = useRef(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);
  const startRef = useRef(0);
  const H = 58;

  const start = (x) => { if (done) return; setDragging(true); startRef.current = x - dragX; };
  const move = (x) => {
    if (!dragging || done) return;
    const w = ref.current?.offsetWidth || 300;
    const max = w - H - 8;
    const nx = Math.max(0, Math.min(max, x - startRef.current));
    setDragX(nx);
    if (nx / max >= 0.88 && !done) {
      setDone(true); setDragX(max); setDragging(false);
      if (navigator.vibrate) navigator.vibrate([30, 20, 50]);
      setTimeout(() => onComplete && onComplete(), 400);
    }
  };
  const end = () => { setDragging(false); if (!done) setDragX(0); };

  const w = ref.current?.offsetWidth || 300;
  const max = w - H - 8;
  const prog = max > 0 ? dragX / max : 0;

  return (
    <div ref={ref}
      onMouseMove={(e) => move(e.clientX)} onMouseUp={end} onMouseLeave={end}
      onTouchMove={(e) => move(e.touches[0].clientX)} onTouchEnd={end}
      style={{
        position: "relative", width: "100%", height: 66,
        backgroundColor: c.surfaceAlt, borderRadius: 999, overflow: "hidden",
        userSelect: "none", touchAction: "none",
        boxShadow: `inset 0 0 0 2px ${c.border}`,
      }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(90deg, ${c.primary} 0%, ${c.candyPink} 50%, ${c.primary} 100%)`,
        backgroundSize: "200% 100%",
        animation: dragging ? "none" : "shimmerGradient 3s ease infinite",
        clipPath: `inset(0 ${(1 - prog) * 100}% 0 0 round 999px)`,
        transition: dragging ? "none" : `clip-path 400ms ${SPRING}`,
      }} />
      <div style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 15, fontWeight: 700,
        color: done ? "#FFFFFF" : (prog > 0.5 ? "#FFFFFF" : c.text),
        pointerEvents: "none", textAlign: "center", padding: "0 64px",
      }}>
        {done ? "C'est parti ! 🎉" : (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            {label}
            <span style={{
              padding: "3px 9px", borderRadius: 999,
              backgroundColor: prog > 0.5 ? "rgba(255,255,255,0.28)" : hexA(c.primary, 0.12),
              color: prog > 0.5 ? "#FFFFFF" : c.primary,
              fontSize: 12, fontWeight: 800,
            }}>{costPts} pts</span>
          </span>
        )}
      </div>
      <div onMouseDown={(e) => start(e.clientX)} onTouchStart={(e) => start(e.touches[0].clientX)}
        style={{
          position: "absolute", top: 4, left: 4, width: H, height: 58, borderRadius: 999,
          backgroundColor: "#FFFFFF",
          transform: `translateX(${dragX}px) ${done ? "scale(1.08)" : "scale(1)"}`,
          transition: dragging ? "transform 0ms" : `transform 400ms ${BOUNCE}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: done ? "default" : "grab",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          color: done ? c.success : c.text,
        }}>
        {done ? <Check size={28} strokeWidth={3} /> : <ChevronsRight size={24} strokeWidth={2.5} />}
      </div>
    </div>
  );
}

// ============================================================
// LAYOUT
// ============================================================
function Screen({ children, c, padding = 20, bg, decorative = false }) {
  return (
    <div style={{
      flex: 1, backgroundColor: bg || c.bg, color: c.text,
      overflowY: "auto", overflowX: "hidden", padding,
      fontFamily: "-apple-system,BlinkMacSystemFont,'SF Pro Rounded','SF Pro Display',sans-serif",
      WebkitOverflowScrolling: "touch", position: "relative",
    }}>
      {decorative && <Blobs c={c} />}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

function TopBar({ c, title, onBack, right }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 18px", backgroundColor: c.bg,
      minHeight: 60, flexShrink: 0, position: "sticky", top: 0, zIndex: 10,
      backdropFilter: "blur(20px)",
    }}>
      <div style={{ width: 42 }}>
        {onBack && (
          <button onClick={onBack} style={{
            width: 40, height: 40, border: "none", borderRadius: 14,
            backgroundColor: c.surfaceAlt, color: c.text, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            WebkitTapHighlightColor: "transparent",
          }}>
            <ChevronLeft size={20} strokeWidth={2.75} />
          </button>
        )}
      </div>
      <div style={{ flex: 1, textAlign: "center", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>{title}</div>
      <div style={{ width: 42, display: "flex", justifyContent: "flex-end" }}>{right}</div>
    </div>
  );
}

function BotNav({ c, current, onNavigate, t }) {
  const items = [
    { id: "driver_feed", label: t.feed, icon: Layers },
    { id: "driver_wallet", label: t.wallet, icon: Wallet },
    { id: "driver_history", label: t.history, icon: History },
    { id: "driver_profile", label: t.profile, icon: User },
  ];
  return (
    <div style={{
      display: "flex", backgroundColor: c.bg, padding: "10px 8px",
      paddingBottom: "max(12px, env(safe-area-inset-bottom))",
      flexShrink: 0, borderTop: `1px solid ${c.borderSoft}`, backdropFilter: "blur(20px)",
    }}>
      {items.map(item => {
        const Icon = item.icon;
        const active = current === item.id;
        return (
          <button key={item.id} onClick={() => onNavigate(item.id)}
            style={{
              flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              padding: "6px 4px", backgroundColor: "transparent", border: "none", cursor: "pointer",
              color: active ? c.primary : c.textMuted,
              transition: `color 200ms ${EASE_OUT}`,
              fontFamily: "inherit", WebkitTapHighlightColor: "transparent",
            }}>
            <div style={{
              padding: 6, borderRadius: 14,
              backgroundColor: active ? hexA(c.primary, 0.15) : "transparent",
              transition: "background-color 200ms",
            }}>
              <Icon size={22} strokeWidth={active ? 2.75 : 2.25} />
            </div>
            <span style={{ fontSize: 10, fontWeight: active ? 700 : 600 }}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ============================================================
// LEAD CARD
// ============================================================
function LeadCard({ lead, onClick, c, t, tilt = 0 }) {
  const isExp = lead.status === "expired";
  const isFull = lead.status === "full";
  const isNew = lead.postedMinAgo < 5;
  const [hov, setHov] = useState(false);
  const intr = !isExp && !isFull;

  return (
    <div onClick={intr ? onClick : null}
      onPointerEnter={() => setHov(true)} onPointerLeave={() => setHov(false)}
      style={{
        backgroundColor: c.card, border: `1.5px solid ${c.border}`, borderRadius: 22,
        boxShadow: intr && hov ? c.shadowLg : c.shadowMd,
        padding: 18, marginBottom: 14,
        cursor: intr ? "pointer" : "not-allowed", opacity: isExp ? 0.5 : 1,
        position: "relative",
        transform: intr && hov ? `translateY(-4px) rotate(${tilt}deg)` : `translateY(0) rotate(${tilt}deg)`,
        transition: `transform 300ms ${BOUNCE}, box-shadow 300ms ${EASE_OUT}`,
      }}>
      {isNew && (
        <div style={{
          position: "absolute", top: 14, right: 14,
          display: "inline-flex", alignItems: "center", gap: 4,
          padding: "4px 9px", borderRadius: 999,
          background: `linear-gradient(135deg, ${c.candyPink} 0%, ${c.candyCoral} 100%)`,
          color: "#FFFFFF", fontSize: 10, fontWeight: 800,
          boxShadow: `0 2px 8px ${hexA(c.candyPink, 0.35)}`,
        }}>✨ NEW</div>
      )}

      <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 14 }}>
        <VIcon vertical={lead.vertical} c={c} size={50} soft={false} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{t[lead.vertical]}</div>
          <div style={{ fontSize: 12, color: c.textMuted, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
            <Clock size={11} strokeWidth={2.5} />il y a {lead.postedMinAgo} min
            <span style={{ color: c.textSubtle }}>•</span>
            <Navigation size={11} strokeWidth={2.5} />{lead.distanceKm} {t.km}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", marginBottom: 14, backgroundColor: c.surfaceAlt, borderRadius: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: c.success, boxShadow: `0 0 0 3px ${hexA(c.success, 0.20)}` }} />
          <div style={{ width: 2, height: 14, backgroundColor: c.borderStrong, borderRadius: 1 }} />
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: c.danger, boxShadow: `0 0 0 3px ${hexA(c.danger, 0.20)}` }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{lead.pickupCity}</div>
          <div style={{ height: 6 }} />
          <div style={{ fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{lead.dropoffCity}</div>
        </div>
        <UrgChip urgency={lead.urgency} c={c} t={t} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: c.textMuted, marginBottom: 2 }}>Prix estimé</div>
          <div style={{ fontSize: 16, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
            {lead.estimatedPriceMin}–{lead.estimatedPriceMax} <span style={{ fontSize: 11, fontWeight: 600, color: c.textMuted }}>{t.tnd}</span>
          </div>
        </div>
        <BuyersInd count={lead.buyersCount} max={lead.maxBuyers} c={c} />
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: c.textMuted, marginBottom: 2 }}>Coût</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: c.primary, fontVariantNumeric: "tabular-nums" }}>
            {lead.leadCostPoints} <span style={{ fontSize: 11, fontWeight: 600 }}>pts</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PriceCard({ lead, c, t }) {
  const [open, setOpen] = useState(false);
  const pb = lead.priceBreakdown;
  return (
    <Card c={c} style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, color: c.textMuted, textTransform: "uppercase" }}>Prix estimé 💰</div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
            {lead.estimatedPriceMin}-{lead.estimatedPriceMax} <span style={{ fontSize: 12, color: c.textMuted, fontWeight: 600 }}>{t.tnd}</span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, color: c.textMuted, textTransform: "uppercase" }}>Acheteurs</div>
          <div style={{ marginTop: 6 }}><BuyersInd count={lead.buyersCount} max={lead.maxBuyers} c={c} /></div>
        </div>
      </div>
      {pb && (
        <>
          <button onClick={() => setOpen(!open)} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            width: "100%", marginTop: 14, padding: "10px 14px",
            background: hexA(c.primary, 0.10), color: c.primary,
            border: "none", borderRadius: 14, cursor: "pointer", fontFamily: "inherit",
            fontSize: 13, fontWeight: 700, WebkitTapHighlightColor: "transparent",
          }}>
            <span>ⓘ Comment ce prix est calculé ?</span>
            <ChevronDown size={16} strokeWidth={2.75} style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: `transform 300ms ${BOUNCE}` }} />
          </button>
          {open && (
            <div style={{
              marginTop: 12, padding: 16,
              backgroundColor: c.surfaceAlt, borderRadius: 16,
              animation: `dropIn 300ms ${BOUNCE}`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13 }}>
                <span style={{ color: c.textMuted }}>{pb.baseLabel}</span>
                <span style={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{pb.baseFixed} TND</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13, gap: 12 }}>
                <span style={{ color: c.textMuted }}>+ Distance {pb.distance.km} km × {pb.distance.rate} TND/km</span>
                <span style={{ fontWeight: 700, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{pb.distance.subtotal} TND</span>
              </div>
              <div style={{ borderTop: `1px dashed ${c.borderStrong}`, margin: "8px 0", paddingTop: 8, display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ fontWeight: 700 }}>Sous-total</span>
                <span style={{ fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{pb.subtotal} TND</span>
              </div>
              {pb.multipliers.length > 0 && (
                <div style={{ marginTop: 6 }}>
                  {pb.multipliers.map((m, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", fontSize: 13, gap: 12 }}>
                      <span style={{ color: c.textMuted }}>× {m.label}</span>
                      <span style={{
                        fontWeight: 800, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap",
                        color: m.factor > 1 ? c.warningFg : c.success,
                      }}>×{m.factor}</span>
                    </div>
                  ))}
                </div>
              )}
              <div style={{
                borderTop: `1.5px solid ${c.borderStrong}`, marginTop: 8, paddingTop: 10,
                display: "flex", justifyContent: "space-between", fontSize: 14,
              }}>
                <span style={{ fontWeight: 800 }}>Total calculé</span>
                <span style={{ fontWeight: 800, color: c.primary, fontVariantNumeric: "tabular-nums" }}>{pb.total} TND</span>
              </div>
              <div style={{
                marginTop: 12, padding: "12px 14px",
                background: `linear-gradient(135deg, ${hexA(c.candyMint, 0.18)} 0%, ${hexA(c.candySky, 0.18)} 100%)`,
                borderRadius: 12, fontSize: 12, color: c.text,
              }}>
                <div style={{ fontWeight: 800, marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14 }}>📊</span>
                  Plage finale : {pb.min}–{pb.max} TND
                </div>
                <div style={{ color: c.textMuted, lineHeight: 1.4, fontWeight: 500 }}>
                  Variance ±15% pour refléter la marge de négociation entre chauffeurs concurrents.
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </Card>
  );
}

// ============================================================
// SCREENS
// ============================================================
function Splash({ c, t, brand, navigate }) {
  return (
    <Screen c={c} padding={0} decorative>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "40px 24px 32px", animation: `screenSlide 500ms ${EASE_OUT}` }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
          <div style={{
            width: 140, height: 140, borderRadius: 40,
            background: `linear-gradient(135deg, ${brand.primary} 0%, ${c.candyLavender} 100%)`,
            boxShadow: `0 20px 48px ${hexA(brand.primary, 0.40)}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 72, lineHeight: 1,
            animation: `bounceIn 800ms ${BOUNCE}, float 4s ease-in-out infinite 800ms`,
          }}>{brand.logoEmoji}</div>
          <div style={{ textAlign: "center" }}>
            <div style={{
              fontSize: 52, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1,
              background: `linear-gradient(135deg, ${brand.primary} 0%, ${c.candyLavender} 100%)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>{brand.name}</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: c.textMuted, marginTop: 14, maxWidth: 300, lineHeight: 1.4 }}>
              {t.tagline_full}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Btn c={c} variant="primary" size="lg" fullWidth icon={Truck} iconRight={ArrowRight} onClick={() => navigate("driver_login")}>{t.iam_driver}</Btn>
          <Btn c={c} variant="secondary" size="lg" fullWidth icon={Package} iconRight={ArrowRight} onClick={() => navigate("client_home")}>{t.iam_client}</Btn>
          <div style={{ height: 4 }} />
          <Btn c={c} variant="ghost" size="sm" fullWidth icon={Settings} onClick={() => navigate("admin_dashboard")}>{t.admin_access}</Btn>
        </div>
      </div>
    </Screen>
  );
}

function DriverLogin({ c, t, navigate }) {
  const [phone, setPhone] = useState("");
  const valid = phone.replace(/\s/g, "").length >= 8;
  return (
    <>
      <TopBar c={c} title="" onBack={() => navigate("splash")} />
      <Screen c={c} decorative>
        <div style={{ marginTop: 16, marginBottom: 32 }}>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 8 }}>{t.welcome} 👋</div>
          <div style={{ fontSize: 15, color: c.textMuted, fontWeight: 600 }}>{t.enter_phone}</div>
        </div>
        <Input c={c} label={t.phone_number} prefix="+216"
          value={phone} onChange={(v) => setPhone(v.replace(/[^\d\s]/g, "").slice(0, 11))}
          placeholder="XX XXX XXX" autoFocus type="tel" />
        <div style={{ marginTop: 24 }}>
          <Btn c={c} variant="primary" size="lg" fullWidth disabled={!valid} iconRight={ArrowRight}
            onClick={() => navigate("driver_otp", { phone: "+216 " + phone })}>{t.send_code}</Btn>
        </div>
        <div style={{
          marginTop: 32, padding: 16,
          background: `linear-gradient(135deg, ${hexA(c.candyMint, 0.15)} 0%, ${hexA(c.candySky, 0.15)} 100%)`,
          borderRadius: 18, border: `1.5px solid ${hexA(c.candyMint, 0.3)}`,
        }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ fontSize: 24 }}>🛡️</div>
            <div style={{ fontSize: 13, color: c.text, lineHeight: 1.5, fontWeight: 500 }}>
              Pas de vérification au démarrage. Tu vérifies plus tard, quand tu veux acheter ton premier lead.
            </div>
          </div>
        </div>
      </Screen>
    </>
  );
}

function OTP({ c, t, navigate, params, nextScreen }) {
  const [code, setCode] = useState(["", "", "", ""]);
  const refs = useRef([]);
  const [cd, setCd] = useState(60);

  useEffect(() => {
    refs.current[0]?.focus();
    const it = setInterval(() => setCd(c => Math.max(0, c - 1)), 1000);
    return () => clearInterval(it);
  }, []);
  useEffect(() => {
    if (code.every(d => d.length === 1)) setTimeout(() => navigate(nextScreen, params), 400);
  }, [code]);

  const upd = (i, v) => {
    if (!/^\d?$/.test(v)) return;
    const n = [...code]; n[i] = v; setCode(n);
    if (v && i < 3) refs.current[i + 1]?.focus();
  };

  return (
    <>
      <TopBar c={c} title="" onBack={() => navigate(-1)} />
      <Screen c={c}>
        <div style={{ marginTop: 16, marginBottom: 32 }}>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>{t.verify_code} 🔐</div>
          <div style={{ fontSize: 14, color: c.textMuted, fontWeight: 500 }}>{t.code_sent_to} <span style={{ color: c.text, fontWeight: 700 }}>{params.phone}</span></div>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 32 }}>
          {code.map((d, i) => (
            <input key={i} ref={el => refs.current[i] = el} value={d}
              onChange={e => upd(i, e.target.value)}
              onKeyDown={e => { if (e.key === "Backspace" && !d && i > 0) refs.current[i - 1]?.focus(); }}
              maxLength={1} type="tel"
              style={{
                width: 64, height: 80, fontSize: 32, fontWeight: 800, textAlign: "center",
                backgroundColor: c.surface, color: c.text,
                border: `2px solid ${d ? c.primary : c.border}`, borderRadius: 18,
                boxShadow: d ? `0 4px 12px ${hexA(c.primary, 0.20)}` : c.shadowSm,
                outline: "none", fontFamily: "'SF Pro Rounded',-apple-system,monospace",
                transition: `all 250ms ${BOUNCE}`,
              }} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginBottom: 16, fontSize: 13, color: c.textMuted, fontWeight: 500 }}>
          {cd > 0 ? `${t.resend_in} ${cd}s` : (
            <span style={{ color: c.primary, fontWeight: 700, cursor: "pointer" }} onClick={() => setCd(60)}>Renvoyer le code</span>
          )}
        </div>
        <div style={{
          marginTop: 40, padding: 14,
          background: `linear-gradient(135deg, ${hexA(c.candySky, 0.15)} 0%, ${hexA(c.candyLavender, 0.15)} 100%)`,
          borderRadius: 16, border: `1.5px solid ${hexA(c.candySky, 0.3)}`,
          color: c.text, fontSize: 13, fontWeight: 600,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <span style={{ fontSize: 18 }}>💡</span>
          Mode démo : entre n'importe quel code à 4 chiffres
        </div>
      </Screen>
    </>
  );
}

function DriverPrefs({ c, t, navigate, prefs, setPrefs }) {
  const verts = ["freight", "moving", "towing", "bus"];
  const tog = (v) => {
    const a = prefs || [];
    setPrefs(a.includes(v) ? a.filter(x => x !== v) : [...a, v]);
  };
  const can = (prefs || []).length > 0;
  return (
    <>
      <TopBar c={c} title="" onBack={() => navigate("driver_login")} />
      <Screen c={c}>
        <div style={{ marginTop: 8, marginBottom: 28 }}>
          <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>{t.select_verticals} 🎯</div>
          <div style={{ fontSize: 14, color: c.textMuted, fontWeight: 500 }}>{t.select_verticals_desc}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          {verts.map(v => {
            const cfg = VC[v]; const sel = (prefs || []).includes(v);
            return (
              <div key={v} onClick={() => tog(v)}
                style={{
                  display: "flex", alignItems: "center", gap: 14, padding: 16,
                  background: sel ? cfg.gradient : c.surface,
                  color: sel ? "#FFFFFF" : c.text,
                  border: `2px solid ${sel ? "transparent" : c.border}`, borderRadius: 22,
                  boxShadow: sel ? `0 8px 24px ${hexA(cfg.color, 0.35)}` : c.shadowSm,
                  transform: sel ? "scale(1.02)" : "scale(1)",
                  transition: `all 300ms ${BOUNCE}`, cursor: "pointer",
                }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 18,
                  backgroundColor: sel ? "rgba(255,255,255,0.25)" : cfg.colorLight,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32,
                }}>{cfg.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 17, fontWeight: 800 }}>{t[v]}</div>
                  <div style={{ fontSize: 12, opacity: sel ? 0.95 : 0.7, marginTop: 3, fontWeight: 500 }}>{t[v + "_desc"]}</div>
                </div>
                <div style={{
                  width: 28, height: 28, borderRadius: 10,
                  border: `2.5px solid ${sel ? "#FFFFFF" : c.border}`,
                  backgroundColor: sel ? "#FFFFFF" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: `all 250ms ${BOUNCE}`,
                }}>{sel && <Check size={18} strokeWidth={3.5} color={cfg.color} />}</div>
              </div>
            );
          })}
        </div>
        <Btn c={c} variant="primary" size="lg" fullWidth disabled={!can} iconRight={ArrowRight} onClick={() => navigate("driver_feed")}>{t.continue}</Btn>
      </Screen>
    </>
  );
}

function DriverFeed({ c, t, navigate, leads, prefs, audioOn, setAudioOn, balance }) {
  const [filter, setFilter] = useState("all");
  const filt = useMemo(() => {
    let l = [...leads].filter(x => x.status !== "expired");
    if (prefs && prefs.length > 0) l = l.filter(x => prefs.includes(x.vertical));
    if (filter !== "all") l = l.filter(x => x.vertical === filter);
    return l;
  }, [leads, prefs, filter]);

  return (
    <>
      <div style={{
        padding: "14px 18px 16px", backgroundColor: c.bg,
        display: "flex", alignItems: "center", gap: 12, flexShrink: 0,
        position: "sticky", top: 0, zIndex: 5, backdropFilter: "blur(20px)",
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 14,
          background: `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 100%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, fontWeight: 800, color: "#FFFFFF",
          boxShadow: `0 4px 12px ${hexA(c.primary, 0.35)}`,
        }}>M</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: c.textMuted, fontWeight: 600 }}>{t.points_balance}</div>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
            {balance}<span style={{ fontSize: 14, fontWeight: 600, color: c.textMuted, marginLeft: 4 }}>pts</span>
          </div>
        </div>
        <button onClick={() => setAudioOn(!audioOn)} style={{
          width: 44, height: 44, borderRadius: 14, border: "none",
          backgroundColor: audioOn ? hexA(c.primary, 0.15) : c.surfaceAlt,
          color: audioOn ? c.primary : c.textMuted,
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {audioOn ? <Volume2 size={20} strokeWidth={2.5} /> : <VolumeX size={20} strokeWidth={2.5} />}
        </button>
      </div>

      <div style={{ display: "flex", gap: 6, padding: "0 18px 14px", backgroundColor: c.bg, overflowX: "auto", flexShrink: 0, scrollbarWidth: "none" }}>
        {[{ id: "all", label: "Tout", emoji: "✨" }, ...["freight", "moving", "towing", "bus"].map(v => ({ id: v, label: t[v], emoji: VC[v].emoji }))].map(tab => {
          const active = filter === tab.id;
          return (
            <button key={tab.id} onClick={() => setFilter(tab.id)}
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "10px 14px", borderRadius: 999,
                backgroundColor: active ? c.text : c.surfaceAlt,
                color: active ? c.bg : c.textMuted,
                border: "none", fontSize: 13, fontWeight: 700,
                cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
                fontFamily: "inherit", transition: `all 250ms ${BOUNCE}`,
                WebkitTapHighlightColor: "transparent",
              }}>
              <span style={{ fontSize: 14 }}>{tab.emoji}</span>{tab.label}
            </button>
          );
        })}
      </div>

      <Screen c={c} bg={c.bg}>
        {filt.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: c.textMuted }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>🌱</div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>Aucune annonce</div>
          </div>
        )}
        {filt.map((lead, idx) => (
          <LeadCard key={lead.id} lead={lead} c={c} t={t}
            tilt={idx % 5 === 0 ? -0.3 : (idx % 5 === 2 ? 0.3 : 0)}
            onClick={() => navigate("driver_lead_detail", { leadId: lead.id })} />
        ))}
      </Screen>
    </>
  );
}

function DriverLeadDetail({ c, t, navigate, leads, params, balance, onBuy }) {
  const lead = leads.find(l => l.id === params.leadId);
  if (!lead) return <div style={{ padding: 20 }}>Lead introuvable</div>;
  const cfg = VC[lead.vertical];
  const canAff = balance >= lead.leadCostPoints;

  const buy = () => {
    if (!canAff) return;
    onBuy(lead);
    setTimeout(() => navigate("driver_lead_success", { leadId: lead.id }), 400);
  };

  const row = (label, value, icon) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${c.borderSoft}` }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: c.textMuted, display: "flex", alignItems: "center", gap: 6 }}>{icon}{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, textAlign: "right", maxWidth: "60%" }}>{value}</div>
    </div>
  );

  return (
    <>
      <TopBar c={c} title="Détails" onBack={() => navigate("driver_feed")} />
      <Screen c={c} bg={c.bg}>
        <div style={{
          background: cfg.gradient, color: "#FFFFFF",
          borderRadius: 24, boxShadow: `0 12px 32px ${hexA(cfg.color, 0.35)}`,
          padding: 22, marginBottom: 20, position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -20, right: -20, fontSize: 100, opacity: 0.18, transform: "rotate(-15deg)" }}>{cfg.emoji}</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, position: "relative" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.9, textTransform: "uppercase" }}>Type de course</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{t[lead.vertical]}</div>
            </div>
            <UrgChip urgency={lead.urgency} c={c} t={t} />
          </div>
          <div style={{ display: "flex", gap: 20, fontSize: 12, fontWeight: 600, position: "relative" }}>
            <div><Clock size={12} style={{ display: "inline", marginRight: 4 }} />il y a {lead.postedMinAgo} min</div>
            <div><Navigation size={12} style={{ display: "inline", marginRight: 4 }} />{lead.distanceKm} {t.km}</div>
          </div>
        </div>

        <Card c={c} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: c.textMuted, textTransform: "uppercase", marginBottom: 12 }}>Trajet 🗺️</div>
          <div style={{ display: "flex", gap: 14 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
              <div style={{ width: 16, height: 16, borderRadius: 999, backgroundColor: c.success, boxShadow: `0 0 0 5px ${hexA(c.success, 0.20)}` }} />
              <div style={{ width: 3, flex: 1, background: `linear-gradient(180deg, ${c.success} 0%, ${c.danger} 100%)`, margin: "6px 0", minHeight: 30, borderRadius: 2 }} />
              <div style={{ width: 16, height: 16, borderRadius: 999, backgroundColor: c.danger, boxShadow: `0 0 0 5px ${hexA(c.danger, 0.20)}` }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: c.textMuted, textTransform: "uppercase" }}>Départ</div>
                <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>{lead.pickupCity}</div>
                <div style={{ fontSize: 12, color: c.textMuted, marginTop: 2 }}>{lead.pickupAddress}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: c.textMuted, textTransform: "uppercase" }}>Arrivée</div>
                <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>{lead.dropoffCity}</div>
                <div style={{ fontSize: 12, color: c.textMuted, marginTop: 2 }}>{lead.dropoffAddress}</div>
              </div>
            </div>
          </div>
        </Card>

        <Card c={c} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: c.textMuted, textTransform: "uppercase", marginBottom: 4 }}>Détails 📋</div>
          {lead.vertical === "freight" && <>
            {row("Marchandise", `${lead.metadata.cargoType.icon} ${lead.metadata.cargoType.label}`)}
            {row("Tonnage", lead.metadata.tonnage.label, <Hash size={12} />)}
            {row("Camion", lead.metadata.truckType.label, <Truck size={12} />)}
            {row("Assurance", lead.metadata.insurance.label, <Shield size={12} />)}
          </>}
          {lead.vertical === "moving" && <>
            {row("Logement", lead.metadata.propertyType.label, <Home size={12} />)}
            {row("Étage départ", lead.metadata.floorFrom)}
            {row("Étage arrivée", lead.metadata.floorTo)}
          </>}
          {lead.vertical === "towing" && <>
            {row("Véhicule", `${lead.metadata.vehicleType.icon} ${lead.metadata.vehicleType.label}`)}
            {row("Panne", `${lead.metadata.breakdownType.icon} ${lead.metadata.breakdownType.label}`)}
            {row("Lieu", `${lead.metadata.locationContext.icon} ${lead.metadata.locationContext.label}`)}
            {row("État", `${lead.metadata.vehicleState.icon} ${lead.metadata.vehicleState.label}`)}
          </>}
          {lead.vertical === "bus" && <>
            {row("Service", `${lead.metadata.serviceType.icon} ${lead.metadata.serviceType.label}`)}
            {row("Capacité", lead.metadata.capacity.label, <Users size={12} />)}
            {row("Durée", lead.metadata.duration, <Clock size={12} />)}
          </>}
        </Card>

        <Card c={c} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: c.textMuted, textTransform: "uppercase", marginBottom: 12 }}>Client 👤</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 999,
              background: `linear-gradient(135deg, ${c.candyLavender} 0%, ${c.candySky} 100%)`,
              color: "#FFFFFF",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 800,
            }}>{lead.clientFirstName[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 800 }}>{lead.clientFirstName} {lead.clientLastName[0]}.</div>
              <div style={{ fontSize: 13, color: c.textMuted, fontFamily: "'SF Mono',monospace", fontWeight: 500 }}>{lead.clientPhoneMasked}</div>
            </div>
            <Lock size={22} color={c.textMuted} strokeWidth={2.25} />
          </div>
        </Card>

        <PriceCard lead={lead} c={c} t={t} />

        {!canAff ? (
          <div style={{
            padding: 18, marginBottom: 16,
            background: `linear-gradient(135deg, ${c.dangerBg} 0%, ${hexA(c.danger, 0.15)} 100%)`,
            border: `2px solid ${c.danger}`, borderRadius: 18,
            color: c.danger, fontSize: 14, fontWeight: 700, textAlign: "center",
          }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>💔</div>
            Solde insuffisant. Il faut {lead.leadCostPoints} pts.
            <div style={{ marginTop: 12 }}>
              <Btn c={c} variant="primary" size="sm" onClick={() => navigate("driver_recharge")}>Recharger</Btn>
            </div>
          </div>
        ) : (
          <SwipeBuy c={c} costPts={lead.leadCostPoints} label={t.swipe_to_buy} onComplete={buy} />
        )}
        <div style={{ height: 20 }} />
      </Screen>
    </>
  );
}

function DriverLeadSuccess({ c, t, navigate, leads, params }) {
  const lead = leads.find(l => l.id === params.leadId);
  const [revealed, setRevealed] = useState(false);
  const [showC, setShowC] = useState(true);
  useEffect(() => {
    const t1 = setTimeout(() => setRevealed(true), 600);
    const t2 = setTimeout(() => setShowC(false), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (!lead) return null;
  const wsLink = `https://wa.me/${lead.clientPhone.replace(/[^\d]/g, "")}?text=${encodeURIComponent(`Bonjour ${lead.clientFirstName}, concernant votre besoin de ${t[lead.vertical].toLowerCase()}.`)}`;

  return (
    <>
      <Confetti active={showC} c={c} />
      <TopBar c={c} title="" onBack={() => navigate("driver_feed")} />
      <Screen c={c}>
        <div style={{ textAlign: "center", marginTop: 32, marginBottom: 36 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 110, height: 110, borderRadius: "50%",
            background: `linear-gradient(135deg, ${c.success} 0%, ${c.candyMint} 100%)`,
            boxShadow: `0 16px 40px ${hexA(c.success, 0.40)}`, marginBottom: 24,
            animation: `bounceIn 700ms ${BOUNCE}`,
          }}>
            <AnimCheck size={64} color="#FFFFFF" />
          </div>
          <div style={{
            fontSize: 32, fontWeight: 800,
            background: `linear-gradient(135deg, ${c.success} 0%, ${c.candyMint} 100%)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>{t.bought} 🎉</div>
          <div style={{ fontSize: 15, color: c.textMuted, marginTop: 8, fontWeight: 600 }}>Le contact client est débloqué</div>
        </div>

        <Card c={c} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: c.textMuted, textTransform: "uppercase", marginBottom: 14 }}>Contact 📞</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
            <div style={{
              width: 60, height: 60, borderRadius: 999,
              background: `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 100%)`,
              color: "#FFFFFF",
              boxShadow: `0 6px 16px ${hexA(c.primary, 0.35)}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, fontWeight: 800,
            }}>{lead.clientFirstName[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 19, fontWeight: 800 }}>{lead.clientFirstName} {lead.clientLastName}</div>
              <div style={{
                fontSize: 18, fontWeight: 700, marginTop: 4, fontFamily: "'SF Mono',monospace",
                color: revealed ? c.text : c.textMuted, transition: "color 400ms",
              }}>{revealed ? lead.clientPhone : lead.clientPhoneMasked}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <a href={`tel:${lead.clientPhone.replace(/\s/g, "")}`} style={{ flex: 1, textDecoration: "none" }}>
              <Btn c={c} variant="dark" size="md" fullWidth icon={Phone}>{t.call_client}</Btn>
            </a>
            <a href={wsLink} target="_blank" rel="noopener" style={{ flex: 1, textDecoration: "none" }}>
              <Btn c={c} variant="success" size="md" fullWidth icon={MessageCircle}>{t.whatsapp_client}</Btn>
            </a>
          </div>
        </Card>

        <Btn c={c} variant="ghost" size="md" fullWidth onClick={() => navigate("driver_feed")}>{t.back_to_feed}</Btn>
      </Screen>
    </>
  );
}

function DriverWallet({ c, t, navigate, balance, transactions }) {
  const animBal = useAnimatedNumber(balance, 900);
  return (
    <Screen c={c} bg={c.bg}>
      <div style={{
        padding: "30px 26px 26px", marginBottom: 24,
        background: `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 50%, ${c.candySky} 100%)`,
        color: "#FFFFFF", borderRadius: 28,
        boxShadow: `0 16px 40px ${hexA(c.primary, 0.35)}`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -80, right: -50, width: 240, height: 240, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 70%)",
          pointerEvents: "none", animation: "float 6s ease-in-out infinite",
        }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.95, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 16 }}>💰</span> {t.points_balance}
          </div>
          <div style={{
            fontSize: 60, fontWeight: 800, letterSpacing: "-0.04em",
            lineHeight: 1.05, marginTop: 8, fontVariantNumeric: "tabular-nums",
          }}>{animBal}<span style={{ fontSize: 24, marginLeft: 8, opacity: 0.85, fontWeight: 600 }}>pts</span></div>
          <div style={{ fontSize: 14, fontWeight: 600, opacity: 0.8, marginTop: 4 }}>≈ {animBal} {t.tnd}</div>
          <div style={{ marginTop: 22, display: "flex", gap: 10 }}>
            <button onClick={() => navigate("driver_recharge")} style={{
              padding: "12px 20px", borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.25)", color: "#FFFFFF",
              border: "1.5px solid rgba(255,255,255,0.35)",
              fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: 6,
              backdropFilter: "blur(10px)", fontFamily: "inherit",
              WebkitTapHighlightColor: "transparent",
            }}><Plus size={16} strokeWidth={2.75} />{t.recharge}</button>
          </div>
        </div>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: c.textMuted, marginBottom: 12, marginLeft: 4 }}>Transactions récentes</div>
      <div style={{
        backgroundColor: c.card, borderRadius: 22, border: `1.5px solid ${c.border}`,
        boxShadow: c.shadowMd, marginBottom: 32, overflow: "hidden",
      }}>
        {transactions.slice(0, 10).map((tx, idx) => {
          const isPos = tx.amount > 0;
          const iconMap = { purchase: Receipt, recharge: Plus, refund: RotateCcw, bonus: Gift };
          const Icon = iconMap[tx.type] || Receipt;
          const colors = {
            purchase: { bg: hexA(c.candyPink, 0.15), fg: c.candyPink },
            recharge: { bg: c.successBg, fg: c.success },
            refund: { bg: c.warningBg, fg: c.warningFg },
            bonus: { bg: hexA(c.candyLavender, 0.15), fg: c.candyLavender },
          };
          const col = colors[tx.type] || colors.purchase;
          return (
            <div key={tx.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "14px 18px",
              borderBottom: idx < Math.min(transactions.length, 10) - 1 ? `1px solid ${c.borderSoft}` : "none",
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 14,
                backgroundColor: col.bg, color: col.fg,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}><Icon size={18} strokeWidth={2.5} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{tx.description}</div>
                <div style={{ fontSize: 12, color: c.textMuted, marginTop: 2, fontWeight: 500 }}>il y a {tx.hoursAgo}h</div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: isPos ? c.success : c.text, fontVariantNumeric: "tabular-nums" }}>
                {isPos ? "+" : ""}{tx.amount}
              </div>
            </div>
          );
        })}
      </div>
    </Screen>
  );
}

function DriverRecharge({ c, t, navigate, onRecharge }) {
  const [amount, setAmount] = useState(100);
  const [method, setMethod] = useState(null);
  const amounts = [50, 100, 200, 500, 1000];
  const methods = [
    { id: "card", label: "Carte bancaire", desc: "Visa, Mastercard", emoji: "💳", instant: true },
    { id: "d17", label: "D17 Poste", desc: "Application D17", emoji: "📱", instant: true },
    { id: "wafacash", label: "Wafacash", desc: "Cash partout", emoji: "🏪", instant: false },
    { id: "transfer", label: "Virement", desc: "BIAT, Attijari", emoji: "🏦", instant: false },
  ];

  return (
    <>
      <TopBar c={c} title={t.recharge} onBack={() => navigate("driver_wallet")} />
      <Screen c={c}>
        <div style={{ fontSize: 13, fontWeight: 700, color: c.textMuted, marginBottom: 12 }}>Montant 💰</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 28 }}>
          {amounts.map(a => {
            const sel = amount === a;
            return (
              <button key={a} onClick={() => setAmount(a)}
                style={{
                  padding: 18, fontSize: 18, fontWeight: 800,
                  background: sel ? `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 100%)` : c.surface,
                  color: sel ? "#FFFFFF" : c.text,
                  border: `2px solid ${sel ? "transparent" : c.border}`, borderRadius: 18,
                  boxShadow: sel ? `0 4px 12px ${hexA(c.primary, 0.30)}` : "none",
                  transform: sel ? "scale(1.04)" : "scale(1)",
                  transition: `all 250ms ${BOUNCE}`, cursor: "pointer",
                  fontFamily: "inherit", WebkitTapHighlightColor: "transparent",
                }}>{a} <span style={{ fontSize: 11, opacity: 0.75 }}>{t.points}</span></button>
            );
          })}
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: c.textMuted, marginBottom: 12 }}>Méthode de paiement</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
          {methods.map(m => {
            const sel = method === m.id;
            return (
              <button key={m.id} onClick={() => setMethod(m.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 14, padding: 16,
                  background: sel ? `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 100%)` : c.surface,
                  color: sel ? "#FFFFFF" : c.text,
                  border: `2px solid ${sel ? "transparent" : c.border}`, borderRadius: 20,
                  boxShadow: sel ? `0 6px 16px ${hexA(c.primary, 0.30)}` : "none",
                  transform: sel ? "scale(1.02)" : "scale(1)",
                  transition: `all 250ms ${BOUNCE}`, cursor: "pointer", fontFamily: "inherit", width: "100%",
                  textAlign: "left", WebkitTapHighlightColor: "transparent",
                }}>
                <div style={{ fontSize: 28 }}>{m.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>{m.label}</div>
                  <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2, fontWeight: 500 }}>{m.desc}</div>
                </div>
                {m.instant && (
                  <span style={{
                    fontSize: 10, fontWeight: 800, padding: "4px 8px", borderRadius: 999,
                    backgroundColor: sel ? "rgba(255,255,255,0.25)" : c.successBg,
                    color: sel ? "#FFFFFF" : c.success,
                  }}>⚡ INSTANT</span>
                )}
              </button>
            );
          })}
        </div>

        <Btn c={c} variant="primary" size="lg" fullWidth disabled={!method} icon={Check}
          onClick={() => { onRecharge(amount); navigate("driver_wallet"); }}>Recharger {amount} pts</Btn>
      </Screen>
    </>
  );
}

function DriverHistory({ c, t, navigate, leads, bought }) {
  const myLeads = bought.map(id => leads.find(l => l.id === id)).filter(Boolean);
  return (
    <Screen c={c} bg={c.bg}>
      <div style={{ marginTop: 8, marginBottom: 18 }}>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em" }}>{t.history} 📜</div>
        <div style={{ fontSize: 13, color: c.textMuted, marginTop: 4, fontWeight: 500 }}>{myLeads.length} annonce{myLeads.length > 1 ? "s" : ""}</div>
      </div>
      {myLeads.length === 0 ? (
        <div style={{ textAlign: "center", padding: 60, color: c.textMuted }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>📭</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{t.history_empty}</div>
        </div>
      ) : (
        myLeads.map((lead, idx) => (
          <LeadCard key={lead.id} lead={lead} c={c} t={t}
            tilt={idx % 3 === 0 ? -0.3 : 0.3}
            onClick={() => navigate("driver_lead_success", { leadId: lead.id })} />
        ))
      )}
    </Screen>
  );
}

function DriverProfile({ c, t, navigate, prefs }) {
  const stats = [
    { label: "Annonces", value: 47, emoji: "📋" },
    { label: "Réponse", value: "94%", emoji: "📈" },
    { label: "Note", value: "4.7", emoji: "⭐" },
  ];
  return (
    <Screen c={c} bg={c.bg}>
      <Card c={c} style={{ marginBottom: 18 }} padding={24}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 88, height: 88, borderRadius: 999, margin: "0 auto 16px",
            background: `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 100%)`,
            color: "#FFFFFF",
            boxShadow: `0 8px 24px ${hexA(c.primary, 0.35)}`,
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: 34, fontWeight: 800,
          }}>M</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>Mohamed Ben Salah</div>
          <div style={{ fontSize: 13, color: c.textMuted, marginTop: 2, fontWeight: 500 }}>+216 5X XXX XXX</div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 4, marginTop: 10,
            padding: "5px 12px", borderRadius: 999,
            backgroundColor: c.warningBg, color: c.warningFg,
            fontSize: 11, fontWeight: 800, textTransform: "uppercase",
          }}><Clock size={12} strokeWidth={2.75} />KYC en attente</div>
        </div>
      </Card>

      <Btn c={c} variant="primary" size="md" fullWidth icon={ShieldCheck} iconRight={ArrowRight}>Compléter ma vérification</Btn>

      <div style={{ height: 24 }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 22 }}>
        {stats.map(s => (
          <div key={s.label} style={{
            padding: 14, textAlign: "center",
            backgroundColor: c.card, border: `1.5px solid ${c.border}`,
            borderRadius: 18, boxShadow: c.shadowSm,
          }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{s.emoji}</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{s.value}</div>
            <div style={{ fontSize: 10, color: c.textMuted, fontWeight: 700, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, color: c.textMuted, marginBottom: 12 }}>Mes préférences</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
        {[
          { label: "Mes verticales", value: `${(prefs || []).length}/4 actives`, icon: Layers, color: c.candyLavender, action: () => navigate("driver_prefs") },
          { label: "Mon véhicule", value: "123 TUN 4567", icon: Truck, color: c.candyMint },
          { label: "Zone", value: "Grand Tunis", icon: MapPin, color: c.candyPink },
          { label: "Notifications", value: "Activées", icon: Bell, color: c.candyYellow },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} onClick={item.action} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "16px 18px",
              backgroundColor: c.card, border: `1.5px solid ${c.border}`,
              borderRadius: 18, boxShadow: c.shadowSm,
              cursor: item.action ? "pointer" : "default",
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                backgroundColor: hexA(item.color, 0.15), color: item.color,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}><Icon size={20} strokeWidth={2.5} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: c.textMuted, marginTop: 2, fontWeight: 500 }}>{item.value}</div>
              </div>
              {item.action && <ChevronRight size={18} color={c.textMuted} strokeWidth={2.5} />}
            </div>
          );
        })}
      </div>

      <Btn c={c} variant="ghost" size="md" fullWidth icon={LogOut}>Se déconnecter</Btn>
      <div style={{ height: 20 }} />
    </Screen>
  );
}

function ClientHome({ c, t, navigate }) {
  const verts = ["freight", "moving", "towing", "bus"];
  return (
    <>
      <TopBar c={c} title="" onBack={() => navigate("splash")} />
      <Screen c={c} decorative>
        <div style={{ marginTop: 8, marginBottom: 28 }}>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}>{t.what_you_need} 🎯</div>
          <div style={{ fontSize: 14, color: c.textMuted, marginTop: 8, fontWeight: 500 }}>Choisis ton type de transport !</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {verts.map((v, idx) => {
            const cfg = VC[v];
            const forms = { freight: "client_form_freight", moving: "client_form_moving", towing: "client_form_towing", bus: "client_form_bus" };
            const tilt = idx % 4 === 0 ? -1 : idx % 4 === 1 ? 1 : idx % 4 === 2 ? 1 : -1;
            return (
              <div key={v} onClick={() => navigate(forms[v])}
                style={{
                  background: cfg.gradient, color: "#FFFFFF",
                  borderRadius: 24, boxShadow: `0 12px 32px ${hexA(cfg.color, 0.30)}`,
                  padding: 22, cursor: "pointer", minHeight: 180,
                  display: "flex", flexDirection: "column",
                  transition: `all 300ms ${BOUNCE}`,
                  transform: `rotate(${tilt}deg)`,
                  position: "relative", overflow: "hidden",
                  WebkitTapHighlightColor: "transparent",
                }}>
                <div style={{ position: "absolute", top: -10, right: -10, fontSize: 80, opacity: 0.25, transform: "rotate(-15deg)" }}>{cfg.emoji}</div>
                <div style={{
                  width: 52, height: 52, borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.25)", backdropFilter: "blur(10px)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "auto", fontSize: 32, position: "relative",
                }}>{cfg.emoji}</div>
                <div style={{ fontSize: 19, fontWeight: 800, marginTop: 18, position: "relative" }}>{t[v]}</div>
                <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.95, marginTop: 4, position: "relative" }}>{t[v + "_desc"]}</div>
              </div>
            );
          })}
        </div>
        <div style={{
          marginTop: 24, padding: 18,
          background: `linear-gradient(135deg, ${hexA(c.candyYellow, 0.15)} 0%, ${hexA(c.candyCoral, 0.15)} 100%)`,
          borderRadius: 20, border: `1.5px solid ${hexA(c.candyYellow, 0.4)}`,
        }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ fontSize: 32 }}>⚡</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800 }}>Réponse en 5 minutes</div>
              <div style={{ fontSize: 12, color: c.textMuted, marginTop: 4, lineHeight: 1.5, fontWeight: 500 }}>Jusqu'à 5 chauffeurs te contactent.</div>
            </div>
          </div>
        </div>
      </Screen>
    </>
  );
}

function FormHeader({ c, t, step, total, title, subtitle }) {
  return (
    <div style={{ marginTop: 8, marginBottom: 26 }}>
      <div style={{ fontSize: 11, fontWeight: 800, color: c.textMuted, textTransform: "uppercase", marginBottom: 10 }}>{t.step} {step}/{total}</div>
      <div style={{ display: "flex", gap: 5, marginBottom: 18 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 6, borderRadius: 999,
            background: i < step ? `linear-gradient(90deg, ${c.primary} 0%, ${c.candyLavender} 100%)` : c.borderSoft,
            transition: "all 400ms",
          }} />
        ))}
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 14, color: c.textMuted, marginTop: 6, fontWeight: 500 }}>{subtitle}</div>}
    </div>
  );
}

function ClientFormFreight({ c, t, navigate, formData, setFormData }) {
  const [step, setStep] = useState(1); const TOTAL = 3;
  const upd = (k, v) => setFormData({ ...formData, [k]: v });
  const valid = () => {
    if (step === 1) return formData.pickupCity && formData.dropoffCity;
    if (step === 2) return formData.cargoType && formData.tonnage && formData.truckType;
    return formData.urgency;
  };
  return (
    <>
      <TopBar c={c} title={t.freight} onBack={() => step === 1 ? navigate("client_home") : setStep(step - 1)} />
      <Screen c={c}>
        {step === 1 && (
          <>
            <FormHeader c={c} t={t} step={1} total={TOTAL} title="Trajet 🗺️" subtitle="D'où à où ?" />
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <AddressAutoc c={c} label={t.pickup_location} value={formData.pickupCity} onChange={v => upd("pickupCity", v)} placeholder="Ex: Avenue Habib Bourguiba, Tunis" />
              <AddressAutoc c={c} label={t.dropoff_location} value={formData.dropoffCity} onChange={v => upd("dropoffCity", v)} placeholder="Ex: Centre-ville, Sousse" />
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <FormHeader c={c} t={t} step={2} total={TOTAL} title="Marchandise 📦" subtitle="Détails du chargement" />
            <div style={{ fontSize: 12, fontWeight: 700, color: c.textMuted, marginBottom: 10 }}>Type</div>
            <GridChoice c={c} options={VC.freight.cargoTypes} value={formData.cargoType} onChange={v => upd("cargoType", v)} />
            <div style={{ height: 20 }} />
            <Select c={c} label="Tonnage" options={VC.freight.tonnages} value={formData.tonnage} onChange={v => upd("tonnage", v)} />
            <div style={{ height: 20 }} />
            <div style={{ fontSize: 12, fontWeight: 700, color: c.textMuted, marginBottom: 10 }}>Type de camion</div>
            <GridChoice c={c} options={VC.freight.truckTypes} value={formData.truckType} onChange={v => upd("truckType", v)} />
          </>
        )}
        {step === 3 && (
          <>
            <FormHeader c={c} t={t} step={3} total={TOTAL} title="Délai ⏰" subtitle="Quand ?" />
            <GridChoice c={c} options={[
              { id: "immediate", label: t.immediate, icon: "🚨", desc: "Maintenant" },
              { id: "today", label: t.today, icon: "⏰", desc: "Aujourd'hui" },
              { id: "this_week", label: t.this_week, icon: "📅", desc: "7 jours" },
              { id: "flexible", label: t.flexible, icon: "🌿", desc: "Pas pressé" },
            ]} value={formData.urgency} onChange={v => upd("urgency", v)} />
            <div style={{ height: 20 }} />
            <Input c={c} label="Téléphone" prefix="+216" value={formData.phone || ""} onChange={v => upd("phone", v.replace(/[^\d\s]/g, ""))} />
          </>
        )}
        <div style={{ height: 24 }} />
        {step < TOTAL ? (
          <Btn c={c} variant="primary" size="lg" fullWidth disabled={!valid()} iconRight={ArrowRight} onClick={() => setStep(step + 1)}>{t.next}</Btn>
        ) : (
          <Btn c={c} variant="primary" size="lg" fullWidth icon={Check} onClick={() => navigate("client_recap", { vertical: "freight" })}>{t.publish}</Btn>
        )}
      </Screen>
    </>
  );
}

function ClientFormMoving({ c, t, navigate, formData, setFormData }) {
  const [step, setStep] = useState(1); const TOTAL = 3;
  const upd = (k, v) => setFormData({ ...formData, [k]: v });
  const valid = () => {
    if (step === 1) return formData.propertyType;
    if (step === 2) return formData.pickupCity && formData.dropoffCity;
    return formData.urgency;
  };
  return (
    <>
      <TopBar c={c} title={t.moving} onBack={() => step === 1 ? navigate("client_home") : setStep(step - 1)} />
      <Screen c={c}>
        {step === 1 && (
          <>
            <FormHeader c={c} t={t} step={1} total={TOTAL} title="Logement 🏠" subtitle="Quel type ?" />
            <GridChoice c={c} options={VC.moving.propertyTypes} value={formData.propertyType} onChange={v => upd("propertyType", v)} />
          </>
        )}
        {step === 2 && (
          <>
            <FormHeader c={c} t={t} step={2} total={TOTAL} title="Adresses 📍" subtitle="Départ et arrivée" />
            <AddressAutoc c={c} label={t.pickup_location} value={formData.pickupCity} onChange={v => upd("pickupCity", v)} placeholder="Adresse de départ..." />
            <div style={{ height: 12 }} />
            <Select c={c} label="Étage départ" options={VC.moving.floorOptions} value={formData.floorFrom} onChange={v => upd("floorFrom", v)} />
            <div style={{ height: 16 }} />
            <AddressAutoc c={c} label={t.dropoff_location} value={formData.dropoffCity} onChange={v => upd("dropoffCity", v)} placeholder="Adresse d'arrivée..." />
            <div style={{ height: 12 }} />
            <Select c={c} label="Étage arrivée" options={VC.moving.floorOptions} value={formData.floorTo} onChange={v => upd("floorTo", v)} />
          </>
        )}
        {step === 3 && (
          <>
            <FormHeader c={c} t={t} step={3} total={TOTAL} title="Quand & services ✨" />
            <GridChoice c={c} options={[
              { id: "immediate", label: t.immediate, icon: "🚨" },
              { id: "today", label: "Date fixe", icon: "📅" },
              { id: "this_week", label: t.this_week, icon: "⏰" },
              { id: "flexible", label: t.flexible, icon: "🌿" },
            ]} value={formData.urgency} onChange={v => upd("urgency", v)} />
            <div style={{ height: 20 }} />
            <div style={{ fontSize: 12, fontWeight: 700, color: c.textMuted, marginBottom: 10 }}>Services</div>
            <GridChoice c={c} options={VC.moving.additionalServices} value={formData.services} onChange={v => upd("services", v)} multi />
            <div style={{ height: 20 }} />
            <Input c={c} label="Téléphone" prefix="+216" value={formData.phone || ""} onChange={v => upd("phone", v.replace(/[^\d\s]/g, ""))} />
          </>
        )}
        <div style={{ height: 24 }} />
        {step < TOTAL ? (
          <Btn c={c} variant="primary" size="lg" fullWidth disabled={!valid()} iconRight={ArrowRight} onClick={() => setStep(step + 1)}>{t.next}</Btn>
        ) : (
          <Btn c={c} variant="primary" size="lg" fullWidth icon={Check} onClick={() => navigate("client_recap", { vertical: "moving" })}>{t.publish}</Btn>
        )}
      </Screen>
    </>
  );
}

function ClientFormTowing({ c, t, navigate, formData, setFormData }) {
  const upd = (k, v) => setFormData({ ...formData, [k]: v });
  const valid = formData.vehicleType && formData.breakdownType && formData.locationContext;
  return (
    <>
      <TopBar c={c} title={t.towing} onBack={() => navigate("client_home")} />
      <Screen c={c}>
        <div style={{
          padding: 18, marginBottom: 24,
          background: `linear-gradient(135deg, ${c.danger} 0%, ${c.candyCoral} 100%)`,
          color: "#FFFFFF", borderRadius: 20,
          boxShadow: `0 8px 24px ${hexA(c.danger, 0.35)}`,
          display: "flex", gap: 14, alignItems: "center",
        }}>
          <div style={{ fontSize: 36 }}>🆘</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800 }}>URGENCE PANNE</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2, opacity: 0.95 }}>Réponse en moins de 5 min</div>
          </div>
        </div>

        <div style={{ fontSize: 12, fontWeight: 700, color: c.textMuted, marginBottom: 10 }}>Véhicule</div>
        <GridChoice c={c} options={VC.towing.vehicleTypes} value={formData.vehicleType} onChange={v => upd("vehicleType", v)} />
        <div style={{ height: 20 }} />
        <div style={{ fontSize: 12, fontWeight: 700, color: c.textMuted, marginBottom: 10 }}>Type de panne</div>
        <GridChoice c={c} options={VC.towing.breakdownTypes} value={formData.breakdownType} onChange={v => upd("breakdownType", v)} />
        <div style={{ height: 20 }} />
        <div style={{ fontSize: 12, fontWeight: 700, color: c.textMuted, marginBottom: 10 }}>Où es-tu ?</div>
        <GridChoice c={c} options={VC.towing.locationContext} value={formData.locationContext} onChange={v => upd("locationContext", v)} />
        <div style={{ height: 20 }} />
        <Input c={c} label="Téléphone" prefix="+216" value={formData.phone || ""} onChange={v => upd("phone", v.replace(/[^\d\s]/g, ""))} />
        <div style={{ height: 24 }} />
        <Btn c={c} variant="danger" size="lg" fullWidth disabled={!valid} icon={Zap} onClick={() => navigate("client_recap", { vertical: "towing" })}>PUBLIER EN URGENCE</Btn>
        <div style={{ height: 20 }} />
      </Screen>
    </>
  );
}

function ClientFormBus({ c, t, navigate, formData, setFormData }) {
  const [step, setStep] = useState(1); const TOTAL = 3;
  const upd = (k, v) => setFormData({ ...formData, [k]: v });
  const valid = () => {
    if (step === 1) return formData.serviceType;
    if (step === 2) return formData.capacity && formData.duration;
    return formData.pickupCity && formData.dropoffCity;
  };
  return (
    <>
      <TopBar c={c} title={t.bus} onBack={() => step === 1 ? navigate("client_home") : setStep(step - 1)} />
      <Screen c={c}>
        {step === 1 && (
          <>
            <FormHeader c={c} t={t} step={1} total={TOTAL} title="Service 🎉" subtitle="Pour quelle occasion ?" />
            <GridChoice c={c} options={VC.bus.serviceTypes} value={formData.serviceType} onChange={v => upd("serviceType", v)} />
          </>
        )}
        {step === 2 && (
          <>
            <FormHeader c={c} t={t} step={2} total={TOTAL} title="Capacité 👥" subtitle="Combien de personnes ?" />
            <GridChoice c={c} options={VC.bus.capacities} value={formData.capacity} onChange={v => upd("capacity", v)} columns={1} />
            <div style={{ height: 20 }} />
            <Select c={c} label="Durée" options={VC.bus.duration} value={formData.duration} onChange={v => upd("duration", v)} />
          </>
        )}
        {step === 3 && (
          <>
            <FormHeader c={c} t={t} step={3} total={TOTAL} title="Trajet 🚌" />
            <AddressAutoc c={c} label={t.pickup_location} value={formData.pickupCity} onChange={v => upd("pickupCity", v)} placeholder="Point de rendez-vous..." />
            <div style={{ height: 16 }} />
            <AddressAutoc c={c} label={t.dropoff_location} value={formData.dropoffCity} onChange={v => upd("dropoffCity", v)} placeholder="Destination..." />
            <div style={{ height: 20 }} />
            <Input c={c} label="Téléphone" prefix="+216" value={formData.phone || ""} onChange={v => upd("phone", v.replace(/[^\d\s]/g, ""))} />
          </>
        )}
        <div style={{ height: 24 }} />
        {step < TOTAL ? (
          <Btn c={c} variant="primary" size="lg" fullWidth disabled={!valid()} iconRight={ArrowRight} onClick={() => setStep(step + 1)}>{t.next}</Btn>
        ) : (
          <Btn c={c} variant="primary" size="lg" fullWidth icon={Check} onClick={() => navigate("client_recap", { vertical: "bus" })}>{t.publish}</Btn>
        )}
      </Screen>
    </>
  );
}

function ClientRecap({ c, t, navigate, formData, params }) {
  const v = params.vertical;
  const cfg = VC[v];
  const row = (label, value) => value ? (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${c.borderSoft}`, gap: 12 }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: c.textMuted }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 700, textAlign: "right", maxWidth: "60%" }}>{value}</div>
    </div>
  ) : null;

  return (
    <>
      <TopBar c={c} title="Récapitulatif" onBack={() => navigate(-1)} />
      <Screen c={c}>
        <div style={{
          padding: 22, marginBottom: 22,
          background: cfg.gradient, color: "#FFFFFF",
          borderRadius: 24, boxShadow: `0 12px 32px ${hexA(cfg.color, 0.35)}`,
          display: "flex", alignItems: "center", gap: 16,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -20, right: -20, fontSize: 110, opacity: 0.18, transform: "rotate(-15deg)" }}>{cfg.emoji}</div>
          <div style={{
            width: 64, height: 64, borderRadius: 20,
            backgroundColor: "rgba(255,255,255,0.25)", backdropFilter: "blur(10px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 36, position: "relative",
          }}>{cfg.emoji}</div>
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.95 }}>Ta demande</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 2 }}>{t[v]}</div>
          </div>
        </div>

        <Card c={c} style={{ marginBottom: 16 }}>
          {row("Départ", formData.pickupCity)}
          {row("Arrivée", formData.dropoffCity)}
          {v === "freight" && <>
            {formData.cargoType && row("Marchandise", `${formData.cargoType.icon} ${formData.cargoType.label}`)}
            {formData.tonnage && row("Tonnage", formData.tonnage.label)}
            {formData.truckType && row("Camion", formData.truckType.label)}
          </>}
          {v === "moving" && <>
            {formData.propertyType && row("Logement", formData.propertyType.label)}
            {formData.floorFrom && row("Étage départ", formData.floorFrom)}
            {formData.floorTo && row("Étage arrivée", formData.floorTo)}
            {formData.services?.length > 0 && row("Services", `${formData.services.length} sélectionnés`)}
          </>}
          {v === "towing" && <>
            {formData.vehicleType && row("Véhicule", `${formData.vehicleType.icon} ${formData.vehicleType.label}`)}
            {formData.breakdownType && row("Panne", `${formData.breakdownType.icon} ${formData.breakdownType.label}`)}
            {formData.locationContext && row("Lieu", `${formData.locationContext.icon} ${formData.locationContext.label}`)}
          </>}
          {v === "bus" && <>
            {formData.serviceType && row("Service", `${formData.serviceType.icon} ${formData.serviceType.label}`)}
            {formData.capacity && row("Capacité", formData.capacity.label)}
            {formData.duration && row("Durée", formData.duration)}
          </>}
          {formData.urgency && row("Délai", formData.urgency.label || t[formData.urgency])}
          {formData.phone && row("Téléphone", `+216 ${formData.phone}`)}
        </Card>

        <div style={{
          padding: 16, marginBottom: 20,
          background: `linear-gradient(135deg, ${hexA(c.candySky, 0.15)} 0%, ${hexA(c.candyLavender, 0.15)} 100%)`,
          border: `1.5px solid ${hexA(c.candySky, 0.4)}`, borderRadius: 18,
          display: "flex", gap: 12, alignItems: "flex-start",
        }}>
          <Sparkles size={20} color={c.info} strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.5, color: c.text }}>
            En publiant, ton annonce sera vue par tous les chauffeurs. Tu recevras jusqu'à 5 propositions.
          </div>
        </div>

        <Btn c={c} variant="primary" size="lg" fullWidth icon={Send}
          onClick={() => navigate("client_otp", { phone: `+216 ${formData.phone || "XX XXX XXX"}`, nextScreen: "client_publishing", vertical: v })}>
          {t.publish}
        </Btn>
        <div style={{ height: 12 }} />
        <Btn c={c} variant="ghost" size="md" fullWidth onClick={() => navigate(-1)}>Modifier</Btn>
        <div style={{ height: 20 }} />
      </Screen>
    </>
  );
}

function ClientPublishing({ c, t, navigate, params }) {
  const [phase, setPhase] = useState(0);
  const phases = ["📡 Diffusion à tous les chauffeurs...", "🎯 Recherche dans ta zone...", "⚡ Activation des notifications...", "✓ Annonce en ligne !"];
  useEffect(() => {
    const timers = phases.map((_, i) => setTimeout(() => setPhase(i + 1), (i + 1) * 700));
    const fin = setTimeout(() => navigate("client_tracking", params), phases.length * 700 + 800);
    return () => { timers.forEach(clearTimeout); clearTimeout(fin); };
  }, []);

  return (
    <Screen c={c} padding={32}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        <div style={{
          width: 120, height: 120, borderRadius: "50%",
          background: `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 100%)`,
          color: "#FFFFFF",
          boxShadow: `0 16px 40px ${hexA(c.primary, 0.40)}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 32, fontSize: 56,
          animation: "pulse 1.4s ease-in-out infinite",
        }}>📡</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>
          {phase >= phases.length ? "C'est parti ! 🎉" : "Publication..."}
        </div>
        <div style={{ width: "100%", maxWidth: 320, marginTop: 16 }}>
          {phases.map((p, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "12px 16px", marginBottom: 8,
              backgroundColor: i < phase ? c.successBg : c.surface,
              color: i < phase ? c.success : c.textMuted,
              border: `1.5px solid ${i < phase ? c.success : c.borderSoft}`,
              borderRadius: 14, fontSize: 13, fontWeight: 700,
              opacity: i > phase ? 0.5 : 1, transition: "all 300ms",
            }}>
              {i < phase ? <Check size={16} strokeWidth={3} /> : <Loader2 size={16} className="spin" />}
              {p}
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

function ClientTracking({ c, t, navigate, params }) {
  const [count, setCount] = useState(0);
  const [drivers, setDrivers] = useState([]);
  const cfg = VC[params.vertical];
  useEffect(() => {
    const all = genDrivers(5, 5);
    const timers = all.map((d, i) => setTimeout(() => {
      setDrivers(p => [...p, d]); setCount(p => p + 1);
      if (navigator.vibrate) navigator.vibrate(40);
    }, (i + 1) * 1800));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <TopBar c={c} title="Suivi" onBack={() => navigate("client_home")} />
      <Screen c={c} bg={c.bg}>
        <div style={{
          padding: 22, marginBottom: 20,
          background: cfg.gradient, color: "#FFFFFF",
          borderRadius: 24, boxShadow: `0 12px 32px ${hexA(cfg.color, 0.35)}`,
          textAlign: "center", position: "relative", overflow: "hidden",
        }}>
          <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.9, textTransform: "uppercase" }}>En direct ✨</div>
          <div style={{ fontSize: 60, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, marginTop: 8 }}>{count}</div>
          <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{t.interested_drivers}</div>
          {count < 5 && (
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6, marginTop: 14,
              padding: "6px 14px", borderRadius: 999,
              backgroundColor: "rgba(0,0,0,0.2)",
              fontSize: 11, fontWeight: 700, textTransform: "uppercase",
            }}>
              <div style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: "#22C55E", animation: "pulse 1s infinite" }} />
              En attente d'offres
            </div>
          )}
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: c.textMuted, marginBottom: 12 }}>Offres reçues</div>

        {drivers.length === 0 && (
          <div style={{ textAlign: "center", padding: 32, color: c.textMuted }}>
            <Loader2 size={32} className="spin" style={{ margin: "0 auto 12px" }} />
            <div style={{ fontSize: 13, fontWeight: 600 }}>Recherche en cours...</div>
          </div>
        )}

        {drivers.map(d => (
          <div key={d.id} style={{
            backgroundColor: c.card, padding: 16, marginBottom: 10,
            border: `1.5px solid ${c.border}`, borderRadius: 18,
            boxShadow: c.shadowMd,
            animation: "scaleIn 300ms cubic-bezier(0.34,1.56,0.64,1)",
            display: "flex", gap: 12, alignItems: "center",
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 999,
              background: `linear-gradient(135deg, ${c.candyLavender} 0%, ${c.candySky} 100%)`,
              color: "#FFFFFF",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 800, flexShrink: 0,
            }}>{d.firstName[0]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 15, fontWeight: 800 }}>{d.firstName}</span>
                <Star size={12} fill={c.warning} color={c.warning} />
                <span style={{ fontSize: 12, fontWeight: 700 }}>{d.rating}</span>
                <span style={{ fontSize: 11, color: c.textMuted }}>({d.totalTrips})</span>
              </div>
              <div style={{ fontSize: 12, color: c.textMuted, marginTop: 2, fontWeight: 500 }}>{d.vehicleType} · à {d.distanceKm} km</div>
            </div>
            <a href={`tel:${d.phone.replace(/\s/g, "")}`} style={{ textDecoration: "none" }}>
              <button style={{
                padding: "10px 14px",
                background: `linear-gradient(135deg, ${c.success} 0%, ${c.candyMint} 100%)`,
                color: "#FFFFFF", border: "none", borderRadius: 14,
                boxShadow: `0 4px 12px ${hexA(c.success, 0.30)}`,
                fontSize: 12, fontWeight: 800, cursor: "pointer",
                display: "inline-flex", alignItems: "center", gap: 4, fontFamily: "inherit",
              }}><Phone size={12} strokeWidth={2.75} />Contacter</button>
            </a>
          </div>
        ))}
      </Screen>
    </>
  );
}

// ============================================================
// ADMIN
// ============================================================
function AdminDashboard({ c, t, navigate, leads, brand }) {
  const kpis = [
    { label: t.active_leads, value: leads.filter(l => l.status === "available").length, delta: "+12%", emoji: "📋", color: c.candyLavender },
    { label: t.online_drivers, value: 247, delta: "+8%", emoji: "👥", color: c.candyMint },
    { label: t.transactions_today, value: 89, delta: "+23%", emoji: "⚡", color: c.candyPink },
    { label: t.revenue_today, value: "1 247", suffix: "TND", delta: "+18%", emoji: "💰", color: c.candyYellow },
  ];

  const chartData = Array.from({ length: 24 }).map((_, i) => ({
    h: i,
    leads: Math.floor(Math.random() * 30) + 5 + (i > 8 && i < 20 ? 15 : 0),
    transactions: Math.floor(Math.random() * 15) + 2 + (i > 8 && i < 20 ? 8 : 0),
  }));

  const dist = ["freight", "moving", "towing", "bus"].map(v => ({
    name: t[v], value: leads.filter(l => l.vertical === v).length, color: VC[v].color,
  }));

  return (
    <>
      <div style={{
        padding: "16px 18px",
        background: `linear-gradient(135deg, ${c.primary} 0%, ${c.candyLavender} 100%)`,
        color: "#FFFFFF",
        display: "flex", alignItems: "center", gap: 12, flexShrink: 0,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          backgroundColor: "rgba(255,255,255,0.25)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
        }}>{brand.logoEmoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, opacity: 0.85, fontWeight: 700, textTransform: "uppercase" }}>Console Admin</div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>{brand.name}</div>
        </div>
        <button onClick={() => navigate("splash")} style={{
          padding: "8px 12px", border: "1.5px solid rgba(255,255,255,0.4)", borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.15)", color: "#FFFFFF",
          fontSize: 11, fontWeight: 700, textTransform: "uppercase",
          cursor: "pointer", fontFamily: "inherit",
        }}>Sortie</button>
      </div>

      <Screen c={c} bg={c.bg}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
          {kpis.map(kpi => (
            <div key={kpi.label} style={{
              backgroundColor: c.card, padding: 14,
              border: `1.5px solid ${c.border}`, borderRadius: 18,
              boxShadow: c.shadowSm,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 12,
                  background: `linear-gradient(135deg, ${kpi.color} 0%, ${hexA(kpi.color, 0.7)} 100%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18,
                }}>{kpi.emoji}</div>
                <span style={{
                  fontSize: 10, fontWeight: 800, color: c.success,
                  padding: "3px 7px", backgroundColor: c.successBg, borderRadius: 999,
                }}>{kpi.delta}</span>
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>
                {kpi.value}{kpi.suffix && <span style={{ fontSize: 11, marginLeft: 4, color: c.textMuted }}>{kpi.suffix}</span>}
              </div>
              <div style={{ fontSize: 10, color: c.textMuted, fontWeight: 700, textTransform: "uppercase", marginTop: 4 }}>{kpi.label}</div>
            </div>
          ))}
        </div>

        <Card c={c} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Activité 24h 📈</div>
          <div style={{ height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={c.primary} stopOpacity={0.4} />
                    <stop offset="100%" stopColor={c.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="h" stroke={c.textMuted} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: 12, fontSize: 11 }} />
                <Area type="monotone" dataKey="leads" stroke={c.primary} strokeWidth={2.5} fill="url(#grad1)" />
                <Line type="monotone" dataKey="transactions" stroke={c.candyLavender} strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card c={c} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>Répartition 🎯</div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ width: 120, height: 120 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={dist} dataKey="value" innerRadius={32} outerRadius={56} strokeWidth={2} stroke={c.border}>
                    {dist.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1 }}>
              {dist.map(d => (
                <div key={d.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${c.borderSoft}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 10, height: 10, backgroundColor: d.color, borderRadius: 4 }} />
                    <span style={{ fontSize: 12, fontWeight: 700 }}>{d.name}</span>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 800 }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
          <Card c={c} onClick={() => navigate("admin_leads")} padding={16}>
            <div style={{ fontSize: 28 }}>📋</div>
            <div style={{ fontSize: 14, fontWeight: 800, marginTop: 8 }}>{t.leads}</div>
            <div style={{ fontSize: 11, color: c.textMuted, marginTop: 2 }}>Voir tout →</div>
          </Card>
          <Card c={c} onClick={() => navigate("admin_drivers")} padding={16}>
            <div style={{ fontSize: 28 }}>👥</div>
            <div style={{ fontSize: 14, fontWeight: 800, marginTop: 8 }}>{t.drivers}</div>
            <div style={{ fontSize: 11, color: c.textMuted, marginTop: 2 }}>Gérer →</div>
          </Card>
        </div>
      </Screen>
    </>
  );
}

function AdminLeads({ c, t, navigate, leads }) {
  const [filter, setFilter] = useState("all");
  const filt = filter === "all" ? leads : leads.filter(l => l.vertical === filter);
  return (
    <>
      <TopBar c={c} title={t.leads} onBack={() => navigate("admin_dashboard")} />
      <Screen c={c} bg={c.bg}>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", scrollbarWidth: "none" }}>
          {["all", "freight", "moving", "towing", "bus"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "8px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700,
              backgroundColor: filter === f ? c.text : c.surfaceAlt,
              color: filter === f ? c.bg : c.text,
              border: "none", cursor: "pointer", flexShrink: 0, fontFamily: "inherit",
            }}>{f === "all" ? "✨ Tout" : `${VC[f].emoji} ${t[f]}`}</button>
          ))}
        </div>
        <div style={{ fontSize: 11, color: c.textMuted, fontWeight: 700, marginBottom: 10, textTransform: "uppercase" }}>
          {filt.length} annonces
        </div>
        {filt.slice(0, 15).map(lead => {
          const cfg = VC[lead.vertical];
          return (
            <div key={lead.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: 14, marginBottom: 10,
              backgroundColor: c.card, border: `1.5px solid ${c.border}`,
              borderRadius: 16, boxShadow: c.shadowSm,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: cfg.gradient, color: "#FFFFFF",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, flexShrink: 0,
              }}>{cfg.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {lead.pickupCity} → {lead.dropoffCity}
                </div>
                <div style={{ fontSize: 11, color: c.textMuted, marginTop: 2, fontFamily: "'SF Mono',monospace" }}>
                  {lead.clientFirstName} {lead.clientLastName[0]}.
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{
                  display: "inline-block",
                  fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 999,
                  backgroundColor: lead.status === "available" ? c.successBg : lead.status === "full" ? c.warningBg : c.dangerBg,
                  color: lead.status === "available" ? c.success : lead.status === "full" ? c.warningFg : c.danger,
                }}>{lead.status === "available" ? "Actif" : lead.status === "full" ? "Complet" : "Exp."}</div>
                <div style={{ fontSize: 10, color: c.textMuted, marginTop: 3, fontWeight: 700 }}>{lead.buyersCount}/5 · {lead.leadCostPoints}P</div>
              </div>
            </div>
          );
        })}
      </Screen>
    </>
  );
}

function AdminDrivers({ c, t, navigate }) {
  const drivers = useMemo(() => Array.from({ length: 15 }).map((_, i) => ({
    id: `drv_${i}`,
    firstName: rnd([...FN_M, ...FN_F]),
    lastName: rnd(LN),
    kyc: rnd(["verified", "pending", "verified", "verified"]),
    verticals: [rnd(["freight", "moving", "towing", "bus"])],
    balance: rndInt(0, 800),
    trips: rndInt(0, 450),
    rating: (3.5 + Math.random() * 1.5).toFixed(1),
  })), []);

  return (
    <>
      <TopBar c={c} title={t.drivers} onBack={() => navigate("admin_dashboard")} />
      <Screen c={c} bg={c.bg}>
        <div style={{ fontSize: 11, color: c.textMuted, fontWeight: 700, marginBottom: 14, textTransform: "uppercase" }}>
          {drivers.length} chauffeurs
        </div>
        {drivers.map(d => {
          const kc = {
            verified: { bg: c.successBg, fg: c.success, emoji: "✅" },
            pending: { bg: c.warningBg, fg: c.warningFg, emoji: "⏳" },
          }[d.kyc] || { bg: c.dangerBg, fg: c.danger, emoji: "❌" };
          return (
            <div key={d.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: 14, marginBottom: 10,
              backgroundColor: c.card, border: `1.5px solid ${c.border}`,
              borderRadius: 16, boxShadow: c.shadowSm,
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 999,
                background: `linear-gradient(135deg, ${c.candyLavender} 0%, ${c.candySky} 100%)`,
                color: "#FFFFFF",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15, fontWeight: 800, flexShrink: 0,
              }}>{d.firstName[0]}{d.lastName[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 800 }}>{d.firstName} {d.lastName}</span>
                  <span style={{ fontSize: 12 }}>{kc.emoji}</span>
                </div>
                <div style={{ fontSize: 11, color: c.textMuted, marginTop: 2 }}>
                  {d.verticals.map(v => t[v]).join(" · ")} · ⭐ {d.rating}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: c.primary }}>{d.balance} PTS</div>
                <div style={{ fontSize: 10, color: c.textMuted, fontWeight: 700, marginTop: 2 }}>{d.trips} courses</div>
              </div>
            </div>
          );
        })}
      </Screen>
    </>
  );
}

// ============================================================
// WHITE-LABEL PANEL
// ============================================================
function WhiteLabel({ c, brand, setBrand, onClose, t }) {
  const [draft, setDraft] = useState(brand);
  const presets = [
    { name: "RELAYZ", primary: "#FF6B9D", logoEmoji: "🚀" },
    { name: "TRANSEXPRESS", primary: "#A78BFA", logoEmoji: "⚡" },
    { name: "TUNISTRANS", primary: "#4ECDC4", logoEmoji: "🌊" },
    { name: "CARTHAGE LOG", primary: "#FBBF24", logoEmoji: "🌟" },
    { name: "SAHARA FRET", primary: "#FF8B6B", logoEmoji: "🦄" },
    { name: "MEDINA EXPRESS", primary: "#60A5FA", logoEmoji: "🎨" },
  ];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      backgroundColor: c.overlay, backdropFilter: "blur(8px)",
      display: "flex", alignItems: "flex-end", justifyContent: "center",
      animation: `fadeIn 250ms ${EASE_OUT}`,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 500,
        backgroundColor: c.bg, color: c.text,
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        boxShadow: c.shadowXl,
        padding: "10px 24px 28px", maxHeight: "88vh", overflowY: "auto",
        animation: `slideUp 380ms ${SPRING}`,
      }}>
        <div style={{ width: 44, height: 5, backgroundColor: c.borderStrong, borderRadius: 999, margin: "8px auto 18px" }} />

        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "5px 12px", borderRadius: 999,
              background: `linear-gradient(135deg, ${hexA(c.candyPink, 0.15)} 0%, ${hexA(c.candyLavender, 0.15)} 100%)`,
              color: c.primary,
              fontSize: 11, fontWeight: 700, marginBottom: 10,
            }}><Sparkles size={11} strokeWidth={2.5} /> Démo live</div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>{t.customize_brand}</div>
            <div style={{ fontSize: 13, color: c.textMuted, marginTop: 4, fontWeight: 500 }}>Changez la marque en temps réel</div>
          </div>
          <button onClick={onClose} style={{
            width: 38, height: 38, borderRadius: 999,
            backgroundColor: c.surfaceAlt, color: c.textMuted, border: "none",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          }}><X size={18} strokeWidth={2.5} /></button>
        </div>

        <div style={{
          padding: 20, marginTop: 18, marginBottom: 22,
          background: `linear-gradient(135deg, ${draft.primary} 0%, ${hexA(draft.primary, 0.7)} 100%)`,
          color: "#FFFFFF", borderRadius: 22,
          boxShadow: `0 8px 24px ${hexA(draft.primary, 0.35)}`,
          display: "flex", alignItems: "center", gap: 16,
          transition: `background 400ms ${EASE_OUT}, box-shadow 400ms`,
        }}>
          <div style={{
            width: 60, height: 60, borderRadius: 18,
            backgroundColor: "rgba(255,255,255,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 36,
          }}>{draft.logoEmoji}</div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>{draft.name}</div>
            <div style={{ fontSize: 12, fontWeight: 500, opacity: 0.9, marginTop: 2 }}>{t.tagline_full}</div>
          </div>
        </div>

        <Input c={c} label={t.brand_name} value={draft.name} onChange={v => setDraft({ ...draft, name: v.toUpperCase() })} maxLength={20} />
        <div style={{ height: 16 }} />

        <div style={{ fontSize: 13, fontWeight: 600, color: c.textMuted, marginBottom: 8, marginLeft: 4 }}>{t.logo_emoji}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
          {["🚀", "⚡", "🌊", "🌟", "🦄", "🎨", "🍭", "🎈", "💎", "🎯", "🌈", "✨"].map(e => {
            const sel = draft.logoEmoji === e;
            return (
              <button key={e} onClick={() => setDraft({ ...draft, logoEmoji: e })} style={{
                width: 50, height: 50, fontSize: 24,
                backgroundColor: sel ? hexA(c.primary, 0.15) : c.surfaceAlt,
                border: `2px solid ${sel ? c.primary : "transparent"}`, borderRadius: 14,
                cursor: "pointer", transition: `all 200ms ${BOUNCE}`,
              }}>{e}</button>
            );
          })}
        </div>

        <div style={{ fontSize: 13, fontWeight: 600, color: c.textMuted, marginBottom: 8, marginLeft: 4 }}>{t.primary_color}</div>
        <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
          {["#FF6B9D", "#A78BFA", "#4ECDC4", "#FBBF24", "#FF8B6B", "#60A5FA", "#EC4899", "#10B981"].map(col => {
            const sel = draft.primary === col;
            return (
              <button key={col} onClick={() => setDraft({ ...draft, primary: col })} style={{
                width: 44, height: 44, borderRadius: 999,
                backgroundColor: col, border: "none",
                cursor: "pointer", transition: `all 250ms ${BOUNCE}`,
                transform: sel ? "scale(1.15)" : "scale(1)",
                boxShadow: sel ? `0 0 0 3px ${c.bg}, 0 0 0 6px ${col}` : `0 4px 12px ${hexA(col, 0.40)}`,
              }} />
            );
          })}
        </div>
        <input type="color" value={draft.primary}
          onChange={e => setDraft({ ...draft, primary: e.target.value })}
          style={{ width: "100%", height: 44, border: `2px solid ${c.border}`, borderRadius: 14, cursor: "pointer", backgroundColor: c.card, marginBottom: 22 }} />

        <div style={{ fontSize: 13, fontWeight: 600, color: c.textMuted, marginBottom: 8, marginLeft: 4 }}>Marques pré-configurées</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 22 }}>
          {presets.map(p => (
            <button key={p.name} onClick={() => setDraft({ ...DEFAULT_BRAND, ...p })} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
              backgroundColor: c.surfaceAlt, color: c.text, border: "none",
              borderRadius: 14, cursor: "pointer", fontFamily: "inherit", textAlign: "left",
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `linear-gradient(135deg, ${p.primary} 0%, ${hexA(p.primary, 0.75)} 100%)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, flexShrink: 0,
              }}>{p.logoEmoji}</div>
              <span style={{ fontSize: 12, fontWeight: 700 }}>{p.name}</span>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <Btn c={c} variant="secondary" size="md" icon={RotateCcw} onClick={() => setDraft(DEFAULT_BRAND)}>{t.reset_brand}</Btn>
          <div style={{ flex: 1 }}>
            <Btn c={c} variant="primary" size="md" fullWidth icon={Check} onClick={() => { setBrand(draft); onClose(); }}>{t.apply}</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PHONE FRAME
// ============================================================
function PhoneFrame({ children, c }) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) return <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", backgroundColor: c.bg }}>{children}</div>;

  return (
    <div style={{
      width: 390, height: 800, position: "relative",
      backgroundColor: c.bg, overflow: "hidden",
      borderRadius: 52,
      boxShadow: `0 36px 72px rgba(255,107,157,0.25), 0 12px 24px rgba(0,0,0,0.12), 0 0 0 10px ${c.surfaceAlt}, 0 0 0 11px ${c.borderStrong}`,
      display: "flex", flexDirection: "column",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 38,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 28px", fontSize: 14, fontWeight: 600,
        color: c.text, zIndex: 100, pointerEvents: "none",
        fontVariantNumeric: "tabular-nums",
      }}>
        <span>9:41</span>
        <div style={{
          position: "absolute", top: 9, left: "50%", transform: "translateX(-50%)",
          width: 110, height: 26, borderRadius: 999, backgroundColor: c.text,
        }} />
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
            <rect x="0" y="7" width="2.5" height="4" rx="0.5" fill={c.text} />
            <rect x="4" y="5" width="2.5" height="6" rx="0.5" fill={c.text} />
            <rect x="8" y="3" width="2.5" height="8" rx="0.5" fill={c.text} />
            <rect x="12" y="0" width="2.5" height="11" rx="0.5" fill={c.text} />
          </svg>
          <Wifi size={14} strokeWidth={2.25} />
          <div style={{
            width: 24, height: 12, border: `1.5px solid ${c.text}`, borderRadius: 4,
            padding: 1.5, display: "flex", alignItems: "center", position: "relative",
          }}>
            <div style={{ width: "82%", height: "100%", backgroundColor: c.text, borderRadius: 1.5 }} />
            <div style={{ position: "absolute", right: -3, top: "30%", width: 1.5, height: "40%", backgroundColor: c.text, borderRadius: 1 }} />
          </div>
        </div>
      </div>
      <div style={{ height: 38, flexShrink: 0 }} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
        {children}
      </div>
    </div>
  );
}

// ============================================================
// CONTROL PANEL
// ============================================================
function ControlPanel({ c, theme, setTheme, locale, setLocale, onWhiteLabel, brand }) {
  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 200, display: "flex", flexDirection: "column", gap: 12 }}>
      <button onClick={onWhiteLabel} title="White-Label" style={{
        width: 64, height: 64, borderRadius: 999,
        background: `linear-gradient(135deg, ${brand.primary} 0%, ${c.candyLavender} 100%)`,
        color: "#FFFFFF", border: "none",
        boxShadow: `0 8px 24px ${hexA(brand.primary, 0.45)}`,
        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", animation: "pulse 2.5s ease-in-out infinite",
      }}>
        <Palette size={26} strokeWidth={2.25} />
        <div style={{
          position: "absolute", top: -2, right: -2,
          width: 24, height: 24, borderRadius: 999,
          background: "#FFFFFF", color: brand.primary,
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 800,
        }}>★</div>
      </button>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} style={{
        width: 52, height: 52, borderRadius: 999,
        backgroundColor: c.card, color: c.textMuted, border: `1.5px solid ${c.border}`,
        boxShadow: c.shadowMd, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>{theme === "light" ? <Moon size={20} strokeWidth={2.25} /> : <Sun size={20} strokeWidth={2.25} />}</button>
      <button onClick={() => setLocale(locale === "fr" ? "ar" : "fr")} style={{
        width: 52, height: 52, borderRadius: 999,
        backgroundColor: c.card, color: c.textMuted, border: `1.5px solid ${c.border}`,
        boxShadow: c.shadowMd, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, fontWeight: 700, fontFamily: "inherit",
      }}>{locale === "fr" ? "ع" : "FR"}</button>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
const DRIVER_TABS = ["driver_feed", "driver_wallet", "driver_history", "driver_profile"];

export default function App() {
  const [theme, setTheme] = useState("light");
  const [locale, setLocale] = useState("fr");
  const [brand, setBrand] = useState(DEFAULT_BRAND);
  const [showWL, setShowWL] = useState(false);

  const [currentScreen, setCurrentScreen] = useState("splash");
  const [screenParams, setScreenParams] = useState({});
  const [history, setHistory] = useState([]);

  const [prefs, setPrefs] = useState(["freight", "moving", "towing", "bus"]);
  const [balance, setBalance] = useState(180);
  const [bought, setBought] = useState([]);
  const [audioOn, setAudioOn] = useState(false);
  const [formData, setFormData] = useState({});

  const [leads] = useState(() => genLeads(28));
  const [transactions, setTransactions] = useState(() => genTx(15));

  const c = useThemeStyles(theme, brand);
  const tt = I18N[locale];

  const navigate = useCallback((screen, params = {}) => {
    if (screen === -1) {
      const prev = history[history.length - 1];
      if (prev) {
        setHistory(h => h.slice(0, -1));
        setCurrentScreen(prev.screen); setScreenParams(prev.params);
      } else {
        setCurrentScreen("splash"); setScreenParams({});
      }
      return;
    }
    setHistory(h => [...h, { screen: currentScreen, params: screenParams }]);
    setCurrentScreen(screen); setScreenParams(params);
  }, [currentScreen, screenParams, history]);

  const handleBuy = (lead) => {
    setBalance(b => b - lead.leadCostPoints);
    setBought(b => [...b, lead.id]);
    setTransactions(tx => [{
      id: `tx_${Date.now()}`, type: "purchase",
      amount: -lead.leadCostPoints, description: `Annonce ${tt[lead.vertical]}`, hoursAgo: 0,
    }, ...tx]);
  };

  const handleRecharge = (amount) => {
    setBalance(b => b + amount);
    setTransactions(tx => [{
      id: `tx_${Date.now()}`, type: "recharge",
      amount, description: "Recharge Carte bancaire", hoursAgo: 0,
    }, ...tx]);
  };

  const isDriverTab = DRIVER_TABS.includes(currentScreen);

  const renderScreen = () => {
    const common = { c, t: tt, brand, navigate };
    switch (currentScreen) {
      case "splash": return <Splash {...common} />;
      case "driver_login": return <DriverLogin {...common} />;
      case "driver_otp": return <OTP {...common} params={screenParams} nextScreen="driver_prefs" />;
      case "driver_prefs": return <DriverPrefs {...common} prefs={prefs} setPrefs={setPrefs} />;
      case "driver_feed": return <DriverFeed {...common} leads={leads} prefs={prefs} audioOn={audioOn} setAudioOn={setAudioOn} balance={balance} />;
      case "driver_lead_detail": return <DriverLeadDetail {...common} leads={leads} params={screenParams} balance={balance} onBuy={handleBuy} />;
      case "driver_lead_success": return <DriverLeadSuccess {...common} leads={leads} params={screenParams} />;
      case "driver_wallet": return <DriverWallet {...common} balance={balance} transactions={transactions} />;
      case "driver_recharge": return <DriverRecharge {...common} onRecharge={handleRecharge} />;
      case "driver_history": return <DriverHistory {...common} leads={leads} bought={bought} />;
      case "driver_profile": return <DriverProfile {...common} prefs={prefs} />;
      case "client_home": return <ClientHome {...common} />;
      case "client_form_freight": return <ClientFormFreight {...common} formData={formData} setFormData={setFormData} />;
      case "client_form_moving": return <ClientFormMoving {...common} formData={formData} setFormData={setFormData} />;
      case "client_form_towing": return <ClientFormTowing {...common} formData={formData} setFormData={setFormData} />;
      case "client_form_bus": return <ClientFormBus {...common} formData={formData} setFormData={setFormData} />;
      case "client_recap": return <ClientRecap {...common} formData={formData} params={screenParams} />;
      case "client_otp": return <OTP {...common} params={screenParams} nextScreen={screenParams.nextScreen} />;
      case "client_publishing": return <ClientPublishing {...common} params={screenParams} />;
      case "client_tracking": return <ClientTracking {...common} params={screenParams} />;
      case "admin_dashboard": return <AdminDashboard {...common} leads={leads} />;
      case "admin_leads": return <AdminLeads {...common} leads={leads} />;
      case "admin_drivers": return <AdminDrivers {...common} />;
      default: return <Splash {...common} />;
    }
  };

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} style={{
      minHeight: "100vh", width: "100%",
      backgroundColor: c.surfaceAlt, color: c.text,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px 10px",
      fontFamily: "-apple-system,BlinkMacSystemFont,'SF Pro Rounded','SF Pro Display','Segoe UI',sans-serif",
      transition: "background-color 300ms",
    }}>
      <style>{`
        @keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(0.9); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.3); }
          50% { opacity: 1; transform: scale(1.08); }
          70% { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0); }
          70% { transform: scale(1.2); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0.6; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes dropIn { from { opacity: 0; transform: translateY(-8px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes drawCheck { to { stroke-dashoffset: 0; } }
        @keyframes screenSlide { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmerGradient { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-12px) scale(1.04); }
        }
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(120vh) rotate(720deg); opacity: 0.3; }
        }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
        * { box-sizing: border-box; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        body, html, #root { margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: ${c.borderStrong}; border-radius: 999px; }
        ::-webkit-scrollbar-track { background: transparent; }
        button { font-family: inherit; }
        button:focus-visible { outline: 2px solid ${c.primary}; outline-offset: 2px; }
        button:focus:not(:focus-visible) { outline: none; }
        input:focus { outline: none; }
        input::placeholder { color: ${c.textSubtle}; }
        [dir="rtl"] { font-family: -apple-system,"SF Arabic","Noto Sans Arabic",system-ui,sans-serif; }
        ::selection { background: ${hexA(c.primary, 0.25)}; color: ${c.text}; }
      `}</style>

      <PhoneFrame c={c}>
        {renderScreen()}
        {isDriverTab && <BotNav c={c} current={currentScreen} onNavigate={navigate} t={tt} />}
      </PhoneFrame>

      <ControlPanel c={c} theme={theme} setTheme={setTheme} locale={locale} setLocale={setLocale} brand={brand} onWhiteLabel={() => setShowWL(true)} />

      {showWL && <WhiteLabel c={c} brand={brand} setBrand={setBrand} onClose={() => setShowWL(false)} t={tt} />}
    </div>
  );
}