import 'dotenv/config'
import mongoose from 'mongoose'
import { Guide } from './models/Guide'
import { QaItem } from './models/QaItem'
import { User } from './models/User'

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bizguides'

const guidesData = [
  {
    id: 'indomie',
    name: 'Indomie Wholesale',
    imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&h=300&fit=crop',
    minCapital: '₦250k',
    color: '#E53935',
    price: 100000,
    freeContent: [
      { type: 'text', value: 'Indomie instant noodles are one of the fastest-moving consumer goods in Nigeria. With the right approach, you can build a profitable wholesale business supplying retailers, schools, and food vendors across your area.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&h=400&fit=crop' },
      { type: 'text', value: 'The demand is consistent year-round, and the margins are reliable. Whether you are a student looking for side income or an experienced trader expanding your product line, Indomie wholesale offers a solid entry point into the fast-moving consumer goods (FMCG) space.' },
      { type: 'text', value: 'Capital Needed: You need ₦250,000 - ₦500,000 to start. Buy directly from Dufil Prima Foods or major distributors in Lagos. Start with 50-100 cartons. Each carton contains 40 packs of Indomie.' },
      { type: 'text', value: 'Where to Buy: Best places include Idumota Market (Lagos Island), Mile 12 Market, or contact Dufil Prima Foods directly at their Ikeja office. You can also find suppliers on Alibaba.com for bulk pricing if you are buying in very large quantities.' },
      { type: 'text', value: 'Profit Math: Buy a carton (40 packs) at ₦15,200. Sell each pack at ₦420 = ₦16,800 per carton. Profit: ₦1,600 per carton. Sell 50 cartons weekly = ₦80,000 profit per week. At this rate, you recoup your initial investment in 4-6 weeks.' },
    ],
    fullContent: [
      { type: 'text', value: 'You have unlocked the complete Indomie Wholesale masterclass. Below you will find verified supplier contacts, insider negotiation scripts, and everything you need to scale your business.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Full Verified Supplier List with Phone Numbers — We have compiled a list of 15 verified Indomie distributors across Lagos, Ibadan, and Abuja. Each listing includes the supplier\'s name, phone number, minimum order quantity, and current price per carton.' },
      { type: 'text', value: 'WhatsApp Group for Indomie Wholesalers — Join our private WhatsApp group where 200+ Indomie wholesalers share real-time price updates, bulk purchase opportunities, and market intelligence. This group alone has helped members save over ₦50,000 on average in their first month.' },
      { type: 'text', value: 'Negotiation Scripts for Better Prices — We provide word-for-word scripts you can use when negotiating with distributors. These scripts have been tested and proven to help wholesalers secure 5-10% discounts on their first order.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Delivery Logistics Guide — Learn how to arrange cost-effective delivery from your supplier to your storage location. We cover transportation options, estimated costs, and tips for reducing logistics expenses by up to 30%.' },
      { type: 'text', value: 'Sample Agreement Template with Retailers — Use our professionally drafted agreement template when supplying retailers. This agreement protects both parties and ensures timely payments. It has been reviewed by a business lawyer familiar with Nigerian commercial law.' },
    ],
    videoUrl: 'fQTDw8UpQq4',
  },
  {
    id: 'frozen',
    name: 'Frozen Foods',
    imageUrl: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&h=300&fit=crop',
    minCapital: '₦300k',
    color: '#1E88E5',
    freeContent: [
      { type: 'text', value: 'The frozen food business in Nigeria is booming. With increasing urbanization and busy lifestyles, more Nigerians are turning to frozen chicken, fish, and meat for their daily meals. This guide walks you through everything you need to start.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦300,000 - ₦600,000. You need a freezer (₦150k-₦250k) and stock. Chicken, fish, and meat are the fastest-moving items. A chest freezer is recommended for beginners as it is more energy-efficient.' },
      { type: 'text', value: 'Where to Buy: Buy from Lagos State Cold Chain hubs, Oko-Oba Abattoir, or wholesale markets like Mile 12. For chicken, contact Zartech or Amo Farms directly. These suppliers offer the best wholesale prices for bulk purchases.' },
      { type: 'text', value: 'Profit Math: Buy frozen chicken at ₦1,800/kg, sell at ₦2,500/kg. Profit: ₦700/kg. Sell 30kg daily = ₦21,000 daily profit. Add fish and beef for more variety and higher overall margins.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete frozen food business package with detailed supplier information, maintenance guides, and growth strategies.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Top 10 Frozen Food Suppliers in Nigeria — Detailed profiles of the 10 best frozen food suppliers including their product range, pricing, delivery terms, and reliability ratings based on feedback from existing wholesalers.' },
      { type: 'text', value: 'Freezer Maintenance Guide — Proper freezer maintenance can extend the life of your equipment by years. This guide covers daily, weekly, and monthly maintenance routines, energy-saving tips, and troubleshooting common issues.' },
      { type: 'text', value: 'Best-Selling Products by Season — Learn which frozen products sell best during different seasons and holidays. Maximize your profits by stocking the right products at the right time.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Hygiene & NAFDAC Registration Guide — Compliance with NAFDAC regulations is essential for operating legally. This step-by-step guide walks you through the registration process, required documents, and renewal procedures.' },
      { type: 'text', value: 'Customer Retention Strategies — Learn proven strategies for building a loyal customer base, including loyalty programs, referral incentives, and quality assurance practices that keep customers coming back.' },
    ],
    videoUrl: '__JpThrHAug',
    price: 150000,
  },
  {
    id: 'pos',
    name: 'POS Business',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop',
    minCapital: '₦100k',
    color: '#43A047',
    freeContent: [
      { type: 'text', value: 'POS (Point of Sale) businesses have become one of the most accessible and profitable small businesses in Nigeria. With the right location and strategy, you can earn a steady daily income processing transactions.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦100,000 - ₦200,000. You need a POS machine (₦35k-₦70k) and float cash (₦50k-₦150k). Register with a bank or FinTech. Many providers offer the machine at a subsidized rate when you sign up.' },
      { type: 'text', value: 'Where to Get POS: Apply with OPay, PalmPay, Moniepoint, or FirstBank. They provide the machine and training. Most require your BVN and business address. The application process typically takes 1-2 weeks.' },
      { type: 'text', value: 'Profit Math: Charge ₦100 per ₦5,000 withdrawal. If 50 people withdraw ₦5,000 daily = ₦5,000 daily. Plus transfer fees, bill payments, and airtime commissions can add another ₦2,000-₦3,000 daily.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete POS business mastery guide with insider tips for maximizing your earnings.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Complete POS Agent Registration Guide — Step-by-step instructions for registering as a POS agent with OPay, PalmPay, Moniepoint, and FirstBank. Includes required documents, application links, and tips for fast approval.' },
      { type: 'text', value: 'How to Get Higher Transaction Limits — Most agents start with low transaction limits. This guide shows you how to systematically increase your limits to process more transactions and earn higher commissions.' },
      { type: 'text', value: 'Best Locations for POS Business — Location is the most important factor for POS business success. We analyze the best locations across different city types and provide a scoring system to evaluate potential spots.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Troubleshooting Common POS Issues — A comprehensive guide to resolving common POS machine problems including network issues, printing errors, and transaction failures. Minimize downtime and keep your business running smoothly.' },
      { type: 'text', value: 'Daily Record-Keeping Template — Download our professionally designed Excel template for tracking daily transactions, expenses, and profits. Proper record-keeping helps you identify trends and make informed business decisions.' },
    ],
    videoUrl: 'V2pl6gKnxbc',
    price: 80000,
  },
  {
    id: 'purewater',
    name: 'Pure Water',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop',
    minCapital: '₦50k',
    color: '#00ACC1',
    freeContent: [
      { type: 'text', value: 'Pure water (sachet water) production is one of the most accessible manufacturing businesses in Nigeria. With low startup costs and consistent demand, it is an excellent option for first-time business owners.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with just ₦50,000 - ₦150,000. Buy a sealing machine (₦40k), nylon rolls, and water storage drum. Get NAFDAC registration. The equipment is readily available and easy to operate.' },
      { type: 'text', value: 'Where to Buy: Get your sealing machine from Alaba International Market or online on Jumia/Konga. Buy nylon from Lagos Mainland Market. Source clean water from borehole owners in your area.' },
      { type: 'text', value: 'Profit Math: Cost per bag: ₦120 (nylon ₦20, water ₦50, labour ₦30, transport ₦20). Selling price: ₦300 per bag. Profit: ₦180 per bag. Sell 50 bags daily = ₦9,000 profit.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete pure water business package with everything you need to start and scale.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?w=600&h=400&fit=crop' },
      { type: 'text', value: 'NAFDAC Registration Step-by-Step — Complete guide to getting your NAFDAC registration number. Covers the application process, required documents, fees, and timeline. Includes tips for passing the mandatory inspection.' },
      { type: 'text', value: 'Water Treatment & Quality Guide — Learn about water treatment methods, quality testing procedures, and how to ensure your product meets NAFDAC standards. Includes a list of recommended water testing laboratories.' },
      { type: 'text', value: 'Packaging Design Templates — Professional packaging design templates you can customize for your brand. Good packaging helps your product stand out and builds customer trust.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Distribution Channels for Maximum Sales — Learn how to build an effective distribution network. We cover strategies for reaching retailers, schools, churches, and event organizers.' },
      { type: 'text', value: 'Pure Water Business Calculator — An interactive Excel calculator that helps you compute your production costs, break-even point, and projected profits based on your specific inputs.' },
    ],
    videoUrl: 'EYN-JG0uAKE',
    price: 60000,
  },
  {
    id: 'phone',
    name: 'Phone Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop',
    minCapital: '₦50k',
    color: '#7B1FA2',
    freeContent: [
      { type: 'text', value: 'Phone accessories are among the most profitable items you can sell in Nigeria. With low startup capital and high demand, this business offers excellent returns for both small-scale and large-scale traders.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start small with ₦50,000 - ₦200,000. Buy chargers, earphones, screen protectors, phone cases, and power banks. Focus on fast-moving items like iPhone charging cables and universal earphones.' },
      { type: 'text', value: 'Where to Buy: Best sources include Computer Village (Ikeja), Alaba International Market, or import directly from China via Alibaba. Local suppliers give better prices for small quantities, while importing is better for bulk orders.' },
      { type: 'text', value: 'Profit Math: Phone case cost: ₦500, sell at ₦1,500. Charger cost: ₦800, sell at ₦2,000. Screen protector cost: ₦200, sell at ₦800. Average markup is 150-200%, making this one of the most profitable retail businesses.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete phone accessories business blueprint with supplier lists and marketing strategies.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=600&h=400&fit=crop' },
      { type: 'text', value: 'List of 20 Verified Phone Accessory Suppliers — Comprehensive list of suppliers in Computer Village, Alaba, and online platforms. Each listing includes contact information, product range, and pricing notes.' },
      { type: 'text', value: 'How to Spot Quality Products vs Fake — A practical guide to distinguishing between original and counterfeit products. This knowledge will protect your reputation and reduce customer complaints.' },
      { type: 'text', value: 'Instagram & WhatsApp Marketing Guide — Learn how to market your phone accessories effectively on social media. Includes content ideas, posting schedules, and strategies for converting followers into customers.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Pricing Strategy for Maximum Profit — Detailed pricing strategies for different product categories. Learn how to price competitively while maintaining healthy profit margins.' },
      { type: 'text', value: 'Refund & Exchange Policy Template — A professionally written refund and exchange policy that protects your business while maintaining customer satisfaction. Includes Nigerian consumer law compliance notes.' },
    ],
    videoUrl: 'jqZNBvV883E',
    price: 100000,
  },
  {
    id: 'importation',
    name: 'Mini Importation',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop',
    minCapital: '₦100k',
    color: '#FF6F00',
    freeContent: [
      { type: 'text', value: 'Mini importation has transformed Nigerian retail. With platforms like Alibaba and AliExpress, anyone can import products directly from manufacturers in China and sell them at significant markups in Nigeria.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Capital Needed: Start with ₦100,000 - ₦500,000. Focus on small, high-demand items like watches, jewelry, gadgets, and fashion accessories. These items have low shipping costs and high perceived value.' },
      { type: 'text', value: 'Where to Buy: Use Alibaba.com, AliExpress, or 1688.com. Find products with high demand in Nigeria. Use a freight forwarding company like Ojah or BuyLagosFast for shipping. Always order samples first to verify quality.' },
      { type: 'text', value: 'Profit Math: Smartwatch cost: ₦3,500 (China), shipping: ₦1,000, customs: ₦500. Total landed cost: ₦5,000. Sell at ₦12,000 - ₦15,000. Profit: ₦7,000 - ₦10,000 per unit. A single container can yield ₦1M+ in profits.' },
    ],
    fullContent: [
      { type: 'text', value: 'Unlock the complete mini importation masterclass with sourcing guides, shipping contacts, and market insights.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Complete Alibaba Sourcing Guide — Learn how to find reliable suppliers on Alibaba, negotiate prices, verify supplier credentials, and avoid scammers. Includes red flags to watch out for and a supplier evaluation checklist.' },
      { type: 'text', value: 'Best Products to Import in 2025 — Our research team has identified the 20 most profitable products to import this year. Each product includes estimated costs, selling prices, and demand projections.' },
      { type: 'text', value: 'Shipping & Clearing Agent Contacts — A curated list of reliable shipping companies and clearing agents with competitive rates. Includes their service areas, contact information, and customer reviews.' },
      { type: 'image', value: 'https://images.unsplash.com/photo-1566576912321-b58ed61e8e4e?w=600&h=400&fit=crop' },
      { type: 'text', value: 'Customs Clearance Step-by-Step — Navigating Nigerian customs can be challenging. This guide walks you through the entire clearance process, required documentation, duty calculations, and common pitfalls to avoid.' },
      { type: 'text', value: 'Import Duty Calculator — Use our interactive calculator to estimate your total import duties for different product categories. Accurate duty estimation is crucial for proper pricing and profit planning.' },
    ],
    videoUrl: 'dPadDuiBwss',
    price: 200000,
  },
]

const qaData = [
  { qaId: 'q1', userName: 'Chioma O.', question: 'Where do I buy Indomie wholesale in Lagos? I need a reliable distributor near Ikeja.', replies: ['Try Dufil Prima Foods at Ikeja GRA. Their minimum is 50 cartons.', 'I buy from Idumota Market, Oluwole Street. Ask for Alhaji Musa.'] },
  { qaId: 'q2', userName: 'Emeka O.', question: 'Is POS business still profitable in 2025 with so many agents around?', replies: ['Yes, find a location without many agents like estate entrances or market corners.', 'Add other services like bill payment and cable TV subscription to earn more.'] },
  { qaId: 'q3', userName: 'Blessing A.', question: 'How do I get NAFDAC number for pure water business? How long does it take?', replies: ['It takes about 2-4 weeks. Visit NAFDAC office in your state. Cost is around ₦15,000.', 'You need a water analysis report from a lab first, then apply with your business registration.'] },
  { qaId: 'q4', userName: 'Segun T.', question: 'Best phone accessories to start with as a beginner with ₦50k capital?', replies: ['Start with iPhone charging cables and earpods - they sell fastest.', 'Screen protectors and phone cases have the highest profit margin.'] },
]

async function seed() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB')

  await Guide.deleteMany({})
  await QaItem.deleteMany({})
  await User.deleteMany({})
  console.log('Cleared existing data')

  await Guide.insertMany(guidesData)
  await QaItem.insertMany(qaData)
  console.log('Seeded guides and QA items')

  const adminExists = await User.findOne({ email: 'admin@bizguides.ng' })
  if (!adminExists) {
    await User.create({ email: 'admin@bizguides.ng', phone: '08000000000', password: 'admin123', name: 'Admin', role: 'admin' })
    console.log('Created admin user (admin@bizguides.ng / admin123)')
  }

  await mongoose.disconnect()
  console.log('Done')
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
