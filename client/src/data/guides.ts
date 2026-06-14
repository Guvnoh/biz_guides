export interface GuideStep {
  title: string
  content: string
}

export interface BusinessGuide {
  id: string
  name: string
  icon: string
  imageUrl: string
  minCapital: string
  steps: GuideStep[]
  lockedContent: string
  color: string
  videoUrl: string
}

export interface QaItem {
  id: string
  userName: string
  question: string
  replies: string[]
}

export const guides: BusinessGuide[] = [
  {
    id: "indomie",
    name: "Indomie Wholesale",
    icon: "restaurant",
    imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&h=300&fit=crop",
    minCapital: "₦250k",
    color: "#E53935",
    steps: [
      {
        title: "Step 1: Capital Needed",
        content: "You need ₦250,000 - ₦500,000 to start. Buy directly from Dufil Prima Foods or major distributors in Lagos. Start with 50-100 cartons.",
      },
      {
        title: "Step 2: Where to Buy",
        content: "Best places: Idumota Market (Lagos Island), Mile 12 Market, or contact Dufil Prima Foods directly at their Ikeja office. You can also find suppliers on Alibaba.com for bulk pricing.",
      },
      {
        title: "Step 3: Profit Math",
        content: "Buy a carton (40 packs) at ₦15,200. Sell each pack at ₦420 = ₦16,800 per carton. Profit: ₦1,600 per carton. Sell 50 cartons weekly = ₦80,000 profit per week.",
      },
    ],
    lockedContent: "✅ Full Verified Supplier List with Phone Numbers\n✅ WhatsApp Group for Indomie Wholesalers\n✅ Negotiation Scripts for Better Prices\n✅ Delivery Logistics Guide\n✅ Sample Agreement Template with Retailers",
    videoUrl: "fQTDw8UpQq4",
  },
  {
    id: "frozen",
    name: "Frozen Foods",
    icon: "ac_unit",
    imageUrl: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&h=300&fit=crop",
    minCapital: "₦300k",
    color: "#1E88E5",
    steps: [
      {
        title: "Step 1: Capital Needed",
        content: "Start with ₦300,000 - ₦600,000. You need a freezer (₦150k-₦250k) and stock. Chicken, fish, and meat are the fastest-moving items.",
      },
      {
        title: "Step 2: Where to Buy",
        content: "Buy from Lagos State Cold Chain hubs, Oko-Oba Abattoir, or wholesale markets like Mile 12. For chicken, contact Zartech or Amo Farms directly.",
      },
      {
        title: "Step 3: Profit Math",
        content: "Buy frozen chicken at ₦1,800/kg, sell at ₦2,500/kg. Profit: ₦700/kg. Sell 30kg daily = ₦21,000 daily profit. Add fish and beef for more variety.",
      },
    ],
    lockedContent: "✅ Top 10 Frozen Food Suppliers in Nigeria\n✅ Freezer Maintenance Guide\n✅ Best-Selling Products by Season\n✅ Hygiene & NAFDAC Registration Guide\n✅ Customer Retention Strategies",
    videoUrl: "__JpThrHAug",
  },
  {
    id: "pos",
    name: "POS Business",
    icon: "payments",
    imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop",
    minCapital: "₦100k",
    color: "#43A047",
    steps: [
      {
        title: "Step 1: Capital Needed",
        content: "Start with ₦100,000 - ₦200,000. You need a POS machine (₦35k-₦70k) and float cash (₦50k-₦150k). Register with a bank or FinTech.",
      },
      {
        title: "Step 2: Where to Get POS",
        content: "Apply with OPay, PalmPay, Moniepoint, or FirstBank. They provide the machine and training. Most require your BVN and business address.",
      },
      {
        title: "Step 3: Profit Math",
        content: "Charge ₦100 per ₦5,000 withdrawal. If 50 people withdraw ₦5,000 daily = ₦5,000 daily. Plus transfer fees, bill payments, and airtime commissions.",
      },
    ],
    lockedContent: "✅ Complete POS Agent Registration Guide\n✅ How to Get Higher Transaction Limits\n✅ Best Locations for POS Business\n✅ Troubleshooting Common POS Issues\n✅ Daily Record-Keeping Template",
    videoUrl: "V2pl6gKnxbc",
  },
  {
    id: "purewater",
    name: "Pure Water",
    icon: "water_drop",
    imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop",
    minCapital: "₦50k",
    color: "#00ACC1",
    steps: [
      {
        title: "Step 1: Capital Needed",
        content: "Start with just ₦50,000 - ₦150,000. Buy a sealing machine (₦40k), nylon rolls, and water storage drum. Get NAFDAC registration.",
      },
      {
        title: "Step 2: Where to Buy",
        content: "Get your sealing machine from Alaba International Market or online on Jumia/Konga. Buy nylon from Lagos Mainland Market. Source clean water from borehole owners.",
      },
      {
        title: "Step 3: Profit Math",
        content: "Cost per bag: ₦120 (nylon ₦20, water ₦50, labour ₦30, transport ₦20). Selling price: ₦300 per bag. Profit: ₦180 per bag. Sell 50 bags daily = ₦9,000 profit.",
      },
    ],
    lockedContent: "✅ NAFDAC Registration Step-by-Step\n✅ Water Treatment & Quality Guide\n✅ Packaging Design Templates\n✅ Distribution Channels for Maximum Sales\n✅ Pure Water Business Calculator",
    videoUrl: "EYN-JG0uAKE",
  },
  {
    id: "phone",
    name: "Phone Accessories",
    icon: "phone_android",
    imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop",
    minCapital: "₦50k",
    color: "#7B1FA2",
    steps: [
      {
        title: "Step 1: Capital Needed",
        content: "Start small with ₦50,000 - ₦200,000. Buy chargers, earphones, screen protectors, phone cases, and power banks. Focus on fast-moving items.",
      },
      {
        title: "Step 2: Where to Buy",
        content: "Best sources: Computer Village (Ikeja), Alaba International Market, or import directly from China via Alibaba. Local suppliers give better prices for small quantities.",
      },
      {
        title: "Step 3: Profit Math",
        content: "Phone case cost: ₦500, sell at ₦1,500. Charger cost: ₦800, sell at ₦2,000. Screen protector cost: ₦200, sell at ₦800. Average markup: 150-200%.",
      },
    ],
    lockedContent: "✅ List of 20 Verified Phone Accessory Suppliers\n✅ How to Spot Quality Products vs Fake\n✅ Instagram & WhatsApp Marketing Guide\n✅ Pricing Strategy for Maximum Profit\n✅ Refund & Exchange Policy Template",
    videoUrl: "jqZNBvV883E",
  },
  {
    id: "importation",
    name: "Mini Importation",
    icon: "flight",
    imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop",
    minCapital: "₦100k",
    color: "#FF6F00",
    steps: [
      {
        title: "Step 1: Capital Needed",
        content: "Start with ₦100,000 - ₦500,000. Focus on small, high-demand items like watches, jewelry, gadgets, and fashion accessories from China.",
      },
      {
        title: "Step 2: Where to Buy",
        content: "Use Alibaba.com, AliExpress, or 1688.com. Find products with high demand in Nigeria. Use a freight forwarding company like Ojah or BuyLagosFast for shipping.",
      },
      {
        title: "Step 3: Profit Math",
        content: "Smartwatch cost: ₦3,500 (China), shipping: ₦1,000, customs: ₦500. Total: ₦5,000. Sell at ₦12,000 - ₦15,000. Profit: ₦7,000 - ₦10,000 per unit.",
      },
    ],
    lockedContent: "✅ Complete Alibaba Sourcing Guide\n✅ Best Products to Import in 2025\n✅ Shipping & Clearing Agent Contacts\n✅ Customs Clearance Step-by-Step\n✅ Import Duty Calculator",
    videoUrl: "dPadDuiBwss",
  },
]

export const qaItems: QaItem[] = [
  {
    id: "q1",
    userName: "Chioma O.",
    question: "Where do I buy Indomie wholesale in Lagos? I need a reliable distributor near Ikeja.",
    replies: [
      "Try Dufil Prima Foods at Ikeja GRA. Their minimum is 50 cartons.",
      "I buy from Idumota Market, Oluwole Street. Ask for Alhaji Musa.",
    ],
  },
  {
    id: "q2",
    userName: "Emeka O.",
    question: "Is POS business still profitable in 2025 with so many agents around?",
    replies: [
      "Yes, find a location without many agents like estate entrances or market corners.",
      "Add other services like bill payment and cable TV subscription to earn more.",
    ],
  },
  {
    id: "q3",
    userName: "Blessing A.",
    question: "How do I get NAFDAC number for pure water business? How long does it take?",
    replies: [
      "It takes about 2-4 weeks. Visit NAFDAC office in your state. Cost is around ₦15,000.",
      "You need a water analysis report from a lab first, then apply with your business registration.",
    ],
  },
  {
    id: "q4",
    userName: "Segun T.",
    question: "Best phone accessories to start with as a beginner with ₦50k capital?",
    replies: [
      "Start with iPhone charging cables and earpods - they sell fastest.",
      "Screen protectors and phone cases have the highest profit margin.",
    ],
  },
]

export function getGuideById(id: string): BusinessGuide | undefined {
  return guides.find((g) => g.id === id)
}
