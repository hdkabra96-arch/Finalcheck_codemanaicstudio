/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { supabase, hasSupabase } from '../lib/supabase';

// Model Types
export interface Service {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  features: string[];
  price_starting: number;
  image_url: string;
  status: 'active' | 'draft' | 'inactive';
  regional_prices?: Record<string, number>;
  created_at: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: 'Website' | 'Android' | 'Software' | 'AI';
  technologies: string[];
  image_urls: string[];
  live_url?: string;
  github_url?: string;
  featured: boolean;
  created_at: string;
}

export interface BlogComment {
  id: string;
  blog_id: string;
  author_name: string;
  content: string;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  featured_image: string;
  category: string;
  tags: string[];
  seo_title?: string;
  seo_description?: string;
  status: 'draft' | 'published';
  likes_count: number;
  comments: BlogComment[];
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  category: 'Programming' | 'Data Analytics';
  description: string;
  thumbnail_url: string;
  price: number;
  duration: string;
  video_url?: string;
  notes_url?: string;
  regional_prices?: Record<string, number>;
  created_at: string;
}

export interface DownloadableResource {
  id: string;
  title: string;
  description: string;
  file_type: 'PDF' | 'ZIP' | 'Image' | 'Video' | 'Template';
  file_url: string;
  category: string;
  download_count: number;
  created_at: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'pending' | 'in-progress' | 'replied' | 'closed';
  reply_message?: string;
  replied_at?: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  designation?: string;
  company?: string;
  country: string;
  review: string;
  rating: number; // 1-5
  photo_url?: string;
  created_at: string;
}

export interface AppSettings {
  website_name: string;
  logo_url: string;
  favicon_url: string;
  email: string;
  phone: string;
  address: string;
  whatsapp: string;
  smtp_host: string;
  smtp_port: number;
  smtp_user: string;
  smtp_pass: string;
  seo_meta_title: string;
  seo_meta_description: string;
  facebook: string;
  twitter: string;
  linkedin: string;
  github: string;
  google_analytics_id: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: 'Admin' | 'Editor' | 'Student' | 'Customer';
  phone?: string;
  country?: string;
  company?: string;
  created_at: string;
}

export interface WebPage {
  id: string;
  title: string;
  slug: string;
  seo_title?: string;
  seo_description?: string;
  content: string; // HTML/Markdown
  is_custom: boolean;
  created_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  path: string;
  order: number;
  position: 'header' | 'footer';
  created_at: string;
}

const INITIAL_PAGES: WebPage[] = [
  {
    id: 'page_home',
    title: 'Home Page Configuration',
    slug: 'home',
    seo_title: 'Codemanaic Studio - Premium Custom Software & Web Apps',
    seo_description: 'We design, build, and deploy premium, secure, and blazing-fast web and mobile solutions.',
    content: '<h1>Welcome to Codemanaic Studio</h1><p>We craft high-performance digital solutions designed to elevate your business presence globally.</p>',
    is_custom: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'page_about',
    title: 'About Page Details',
    slug: 'about',
    seo_title: 'About Us | Codemanaic Studio',
    seo_description: 'The core behind Codemanaic Studio - story, mission, and vision.',
    content: '<h1>About Codemanaic Studio</h1><p>Founded by a collective of seasoned software engineers and systems designers, we specialize in bridging the gap between innovative visual design and scalable technical architecture.</p>',
    is_custom: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'page_privacy',
    title: 'Privacy Policy Page',
    slug: 'privacy-policy',
    seo_title: 'Privacy Policy | Codemanaic Studio',
    seo_description: 'Our privacy standards and personal data protection procedures.',
    content: '<h1>Privacy Policy</h1><p>At Codemanaic Studio, accessible from codemanaic.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Codemanaic Studio and how we use it.</p>',
    is_custom: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'page_terms',
    title: 'Terms of Service Page',
    slug: 'terms',
    seo_title: 'Terms of Service | Codemanaic Studio',
    seo_description: 'Rules and conditions for utilizing our services.',
    content: '<h1>Terms of Service</h1><p>These terms and conditions outline the rules and regulations for the use of Codemanaic Studio\'s Website, located at codemanaic.com.</p>',
    is_custom: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'page_refund',
    title: 'Refund Policy Page',
    slug: 'refund-policy',
    seo_title: 'Refund Policy | Codemanaic Studio',
    seo_description: 'Our refund policy and warranty matrices.',
    content: '<h1>Refund Policy</h1><p>We offer refunds for digital products within 14 days of purchase under specified terms. Please read our documentation carefully before requesting refunds.</p>',
    is_custom: false,
    created_at: new Date().toISOString()
  }
];

const INITIAL_MENUS: MenuItem[] = [
  { id: 'm1', name: 'Home', path: '/', order: 1, position: 'header', created_at: new Date().toISOString() },
  { id: 'm2', name: 'About', path: '/about', order: 2, position: 'header', created_at: new Date().toISOString() },
  { id: 'm3', name: 'Services', path: '/services', order: 3, position: 'header', created_at: new Date().toISOString() },
  { id: 'm4', name: 'Product', path: '/portfolio', order: 4, position: 'header', created_at: new Date().toISOString() },
  { id: 'm6', name: 'Blog', path: '/blog', order: 5, position: 'header', created_at: new Date().toISOString() },
  { id: 'm7', name: 'Courses', path: '/courses', order: 6, position: 'header', created_at: new Date().toISOString() },
  { id: 'm9', name: 'Contact', path: '/contact', order: 7, position: 'header', created_at: new Date().toISOString() },
  { id: 'f1', name: 'Free Notes', path: '/software', order: 1, position: 'footer', created_at: new Date().toISOString() },
  { id: 'f2', name: 'PDFs & Cheatsheets', path: '/software', order: 2, position: 'footer', created_at: new Date().toISOString() },
  { id: 'f3', name: 'Templates', path: '/software', order: 3, position: 'footer', created_at: new Date().toISOString() },
  { id: 'f4', name: 'Boilerplates & ZIPs', path: '/software', order: 4, position: 'footer', created_at: new Date().toISOString() }
];

// Pre-seeded Initial Data for Local Mode
const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Website Development',
    slug: 'website-development',
    category: 'Website Development',
    description: 'Transform your brand with fully custom, high-speed, and responsive web applications built with React, Next.js, and Tailwind CSS.',
    features: ['Custom Visual Design', 'SEO & Performance Optimized', 'Mobile First Responsive Grid', 'Contact Form Integration'],
    price_starting: 999,
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's2',
    title: 'WordPress Development',
    slug: 'wordpress-development',
    category: 'WordPress Development',
    description: 'Fast, custom, and SEO-optimized WordPress websites featuring custom element blocks and robust Gutenberg theme pairings.',
    features: ['Elementor & Gutenberg Custom Blocks', 'Fast Page Speeds', 'Custom Admin Panel Config', 'Dynamic Blog Setup'],
    price_starting: 499,
    image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's3',
    title: 'E-Commerce Website',
    slug: 'ecommerce-website',
    category: 'E-Commerce Website',
    description: 'Boost your sales with gorgeous, feature-rich e-commerce shops featuring automated checkouts, Stripe integration, and dashboard tracking.',
    features: ['Stripe & Paypal Express Checkout', 'Unlimited Products & Inventory', 'Customer Order Accounts', 'Promo Codes & Analytics Dashboard'],
    price_starting: 1499,
    image_url: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's4',
    title: 'Custom Software',
    slug: 'custom-software',
    category: 'Custom Software',
    description: 'Bespoke enterprise-grade software engines built to automate your workflows, integrate with key APIs, and scale effortlessly.',
    features: ['SaaS Dashboard Architecture', 'Role-Based Access Control', 'Automated Email Reports', 'Custom SQL Database Architecture'],
    price_starting: 2999,
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's5',
    title: 'Android App Development',
    slug: 'android-app-development',
    category: 'Android App Development',
    description: 'Native, performance-tuned Android mobile apps built using Kotlin and Jetpack Compose, ready for publication on the Google Play Store.',
    features: ['Jetpack Compose Clean Architecture', 'Push Notifications Integration', 'Local SQLite & Room Sync', 'Google Play Store Submission'],
    price_starting: 1999,
    image_url: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's6',
    title: 'Flutter App Development',
    slug: 'flutter-app-development',
    category: 'Flutter App Development',
    description: 'Fully responsive cross-platform apps developed with Flutter to deliver pixel-perfect native experiences for both Android and iOS.',
    features: ['Single Shared Codebase', 'Fast Native Compile Target', 'Stunning Custom Fluid UI', 'Hardware APIs (Camera, Location)'],
    price_starting: 2499,
    image_url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's7',
    title: 'Desktop Software',
    slug: 'desktop-software',
    category: 'Desktop Software',
    description: 'Platform-native desktop tools for Windows and macOS, maximizing operating speeds and ensuring perfect offline operations.',
    features: ['Electron or Rust-Tauri Shells', 'Local Database Offline Mode', 'Automated OS Setup Installers', 'Native Hardware Integrations'],
    price_starting: 1499,
    image_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's8',
    title: 'UI UX Design',
    slug: 'ui-ux-design',
    category: 'UI UX Design',
    description: 'High-fidelity wireframes, responsive UI style kits, and fully animated mockups made with Figma to optimize customer conversions.',
    features: ['Comprehensive User Persona Research', 'Figma Interactive Prototypes', 'Full CSS/Tailwind Color Kit Export', 'Conversion Rate Focused Designs'],
    price_starting: 399,
    image_url: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's9',
    title: 'SEO (Search Engine Optimization)',
    slug: 'seo-search-engine-optimization',
    category: 'SEO',
    description: 'Complete technical SEO audits, semantic keyword mapping, and strategic backlinks to secure top rankings on Google.',
    features: ['Technical Core Web Vitals Fixes', 'Target Keyword Intent Research', 'Google Search Console Configuration', 'Monthly Traffic Progression Reports'],
    price_starting: 299,
    image_url: 'https://images.unsplash.com/photo-1571721795195-a2ca2d33e0a6?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's10',
    title: 'Google Business Profile',
    slug: 'google-business-profile',
    category: 'Google Business Profile',
    description: 'Set up, optimize, and secure maximum localized visibility for your Google Maps listing to acquire nearby buyers instantly.',
    features: ['Local Citations Submission', 'Review Response Frameworks', 'Geo-tagged Media Optimization', 'Maps Traffic Analytics Tracking'],
    price_starting: 199,
    image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's11',
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    category: 'Digital Marketing',
    description: 'Laser-targeted pay-per-click (PPC) campaigns on Google and Meta Ads, written and structured to maximize lead generations.',
    features: ['Landing Page Optimization', 'Audience Retargeting Pixel Setup', 'Ad Copywriting & A/B Testing', 'ROI Tracking & Transparency Logs'],
    price_starting: 499,
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's12',
    title: 'AI Automation',
    slug: 'ai-automation',
    category: 'AI Automation',
    description: 'Eliminate repetitive workloads by linking your cloud tools using custom Python automations, OpenAI triggers, and Zapier pathways.',
    features: ['Custom LLM Auto-agents', 'CRM Data Automatic Pipelines', 'AI-assisted Content Flows', 'Slack/Email Custom Notifications'],
    price_starting: 999,
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's13',
    title: 'Chatbot Development',
    slug: 'chatbot-development',
    category: 'Chatbot Development',
    description: 'Custom conversational AI agents built using Gemini or GPT-4 APIs, answering customer support tickets and organizing sales leads 24/7.',
    features: ['Custom Company Training Corpus', 'Direct Live WhatsApp Integration', 'Auto Lead Collection Config', 'Dashboard Multi-agent Controls'],
    price_starting: 399,
    image_url: 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's14',
    title: 'API Integration',
    slug: 'api-integration',
    category: 'API Integration',
    description: 'Link your custom applications to third-party providers, payment setups, inventory modules, or mailing platforms cleanly.',
    features: ['Secure OAuth2 Authentications', 'Webhooks Real-time Hooks', 'JSON/XML Translation Adapters', 'Error Handler Retries Engine'],
    price_starting: 299,
    image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's15',
    title: 'Database Development',
    slug: 'database-development',
    category: 'Database Development',
    description: 'Highly performant relational and document structures engineered with Postgres, MySQL, or MongoDb for massive throughput capacities.',
    features: ['Database Row Normalizations', 'Index Tuning & Speed Fixes', 'Safe Transaction Multi-locks', 'Automated Daily Backups Config'],
    price_starting: 499,
    image_url: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  },
  {
    id: 's16',
    title: 'Maintenance & Support',
    slug: 'maintenance-and-support',
    category: 'Maintenance',
    description: 'Proactive server monitoring, visual changes support, security patches, library audits, and monthly speed tests.',
    features: ['24/7 Security Vulnerability Checks', 'Weekly Code Off-site Backups', '3 hours Custom Styling Changes/mo', 'Dedicated Telegram Support Chat'],
    price_starting: 99,
    image_url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    created_at: new Date().toISOString()
  }
];

const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Cryptoverse Wallet Pro',
    slug: 'cryptoverse-wallet-pro',
    description: 'A glassmorphic Android app designed to track multichain crypto assets, execute decentralized swaps, and view historical yield trends.',
    category: 'Android',
    technologies: ['Kotlin', 'Jetpack Compose', 'Web3j', 'Retrofit', 'Tailwind'],
    image_urls: ['https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://play.google.com',
    github_url: 'https://github.com',
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'p2',
    title: 'EduSphere Learning Engine',
    slug: 'edusphere-learning-engine',
    description: 'A fully custom cloud-based school portal supporting drag-and-drop course builders, responsive video streaming, and PDF exam checkers.',
    category: 'Website',
    technologies: ['React 19', 'Vite', 'Postgres', 'Tailwind CSS', 'Framer Motion'],
    image_urls: ['https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'p3',
    title: 'Lumina Smart Content AI',
    slug: 'lumina-smart-content-ai',
    description: 'An AI-powered SaaS compiler integrated with LLMs to automatically generate multi-channel marketing campaigns from a single text prompt.',
    category: 'AI',
    technologies: ['React', 'TypeScript', 'Gemini API', 'Node.js', 'Express'],
    image_urls: ['https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'p4',
    title: 'AeroSync CRM Dashboard',
    slug: 'aerosync-crm-dashboard',
    description: 'A highly structured offline-first desktop tools application used by logistic fleets to dispatch drivers and track fuel inventories.',
    category: 'Software',
    technologies: ['Electron', 'React', 'Tailwind', 'Sqlite', 'WebSockets'],
    image_urls: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'p5',
    title: 'DocuFlow Premium PDF Compiler',
    slug: 'docuflow-premium-pdf-compiler',
    description: 'A comprehensive, offline-first PDF suite. Compile multiple documents, extract tabular pages with optical recognition (OCR), and apply secure PDF watermarks.',
    category: 'Software',
    technologies: ['Electron', 'React', 'PDF.js', 'Tesseract.js', 'Tailwind'],
    image_urls: ['https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'p6',
    title: 'ImagiMax Vector & Photo AI Studio',
    slug: 'imagimax-vector-photo-ai',
    description: 'A lightning-fast image editing engine supporting background removal, vector image conversion, high-fidelity color grading, and dynamic image scaling.',
    category: 'AI',
    technologies: ['React', 'WebAssembly', 'OpenCV', 'Gemini API', 'Tailwind CSS'],
    image_urls: ['https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'p7',
    title: 'VividClip Cloud Video Transcoder',
    slug: 'vividclip-cloud-video-transcoder',
    description: 'A responsive video streaming and composition dashboard. Crop clips, add audio overlays, stitch tracks, and transcode video formats.',
    category: 'Software',
    technologies: ['React', 'FFmpeg.js', 'Web Audio API', 'Node.js', 'Express'],
    image_urls: ['https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'p8',
    title: 'Apex Landing Page Theme System',
    slug: 'apex-landing-page-theme-system',
    description: 'A modular, pixel-perfect theme builder to build high-converting websites. Choose between 50+ beautiful templates with dark-mode defaults.',
    category: 'Website',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'SEO Schema'],
    image_urls: ['https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'p9',
    title: 'BrainQuest Interactive Learning Portal',
    slug: 'brainquest-learning-portal',
    description: 'A responsive digital platform built for modern education. Offers interactive quizzes, live progress tracking, lesson guides, and virtual classes.',
    category: 'Website',
    technologies: ['React 19', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Chart.js'],
    image_urls: ['https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'p10',
    title: 'Aura CBSE Study Guide Companion',
    slug: 'aura-cbse-study-guide',
    description: 'A comprehensive, offline-ready study app built specifically for the CBSE secondary board. Features integrated mock test simulators, NCERT book solutions, and dynamic progress trackers.',
    category: 'Software',
    technologies: ['CBSE', 'React', 'LocalForage', 'Tailwind CSS', 'Framer Motion'],
    image_urls: ['https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'p11',
    title: 'GSEB Smart Prep Hub',
    slug: 'gseb-smart-prep-hub',
    description: 'An interactive Gujarat Secondary and Higher Secondary Education Board (GSEB) question bank. Includes expert video tutorials, bilingual language toggles, and annual solved board papers.',
    category: 'Website',
    technologies: ['GSEB', 'Vite', 'TypeScript', 'Web Audio API', 'Tailwind CSS'],
    image_urls: ['https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'p12',
    title: 'UniCourse College Planner Pro',
    slug: 'unicourse-college-planner',
    description: 'An elite student workflow suite for college education. Plan credit hours, schedule assignments, compute cumulative GPA metrics, and host peer study rooms.',
    category: 'Website',
    technologies: ['COLLEGE', 'React', 'D3.js', 'WebRTC', 'Tailwind CSS'],
    image_urls: ['https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80'],
    live_url: 'https://example.com',
    github_url: 'https://github.com',
    featured: true,
    created_at: new Date().toISOString()
  }
];

const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Rise of Generative AI in Web Design',
    slug: 'rise-of-generative-ai-web-design',
    content: `<p>In recent months, artificial intelligence has expanded from a back-end utility to a front-end catalyst. Design systems, layouts, and copy are being constructed dynamically at load time, tailored explicitly to user-intent variables.</p>
    <h3>The Paradigm Shift</h3>
    <p>Traditionally, a designer created static layouts in Figma, which developers compiled into CSS rules. With modern LLM pipelines, we can generate custom responsive layouts in milliseconds, leveraging semantic tokens and utility structures like Tailwind.</p>
    <blockquote>AI will not replace web designers, but designers who use AI will replace those who do not.</blockquote>
    <h3>How We Integrate AI at Codemanaic</h3>
    <p>By coupling custom conversational agents with server-side proxy handlers, we build systems that enable user-configurable UIs, automated translations, and instant database structuring without writing code manually.</p>`,
    featured_image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    category: 'AI & Automation',
    tags: ['AI', 'Web Design', 'UI UX', 'Future Tech'],
    seo_title: 'AI in Web Design: The Future is Generative - Codemanaic',
    seo_description: 'Discover how generative AI models are transforming user interfaces, creating personalized dynamic views, and optimizing development lifecycles.',
    status: 'published',
    likes_count: 42,
    comments: [
      {
        id: 'bc1',
        blog_id: 'b1',
        author_name: 'David K.',
        content: 'Fascinating read. The layout customization capabilities with Tailwind are opening entirely new visual horizons.',
        created_at: new Date().toISOString()
      }
    ],
    created_at: new Date().toISOString()
  },
  {
    id: 'b2',
    title: 'Mastering React 19 in 2026: Key API Shakes',
    slug: 'mastering-react-19-api-shakes',
    content: `<p>React 19 is fully here, bringing major updates like the React Compiler (React Forget), actions, server components, and native hydration error log cleanups.</p>
    <h3>Actions and useActionState</h3>
    <p>Managing loading states during async database saves is now significantly simpler. Instead of setting <code>isLoading</code> manually, React 19 handles pending states automatically through integrated action wrappers.</p>
    <h3>The Death of forwardRef</h3>
    <p>You can now pass refs as standard props! No more wrapping components in complex functional forwardRefs. This makes custom component libraries infinitely more readable.</p>`,
    featured_image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    category: 'Tutorials',
    tags: ['React', 'TypeScript', 'Frontend', 'Web Dev'],
    seo_title: 'React 19 Deep Dive: How to Migrate Your Workflows - Codemanaic',
    seo_description: 'An in-depth developer guide to React 19 features including actions, compiler-driven hooks, and prop ref expansions.',
    status: 'published',
    likes_count: 58,
    comments: [],
    created_at: new Date().toISOString()
  }
];

const INITIAL_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Python Core to Pro Masterclass',
    slug: 'python-core-to-pro',
    category: 'Programming',
    description: 'Master Python syntax, object-oriented concepts, algorithm optimization, and data pipelines with real-world project portfolios.',
    thumbnail_url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    price: 199,
    duration: '12 Weeks (Self-paced)',
    video_url: 'https://youtube.com',
    notes_url: '#',
    created_at: new Date().toISOString()
  },
  {
    id: 'c2',
    title: 'React 19 & TypeScript Masterclass',
    slug: 'react-19-typescript-masterclass',
    category: 'Programming',
    description: 'Learn components styling, type-safe API states, custom hook designs, and advanced state reducers using modern React 19 principles.',
    thumbnail_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    price: 249,
    duration: '8 Weeks',
    video_url: 'https://youtube.com',
    notes_url: '#',
    created_at: new Date().toISOString()
  },
  {
    id: 'c3',
    title: 'Power BI Business Analytics',
    slug: 'power-bi-business-analytics',
    category: 'Data Analytics',
    description: 'Uncover business metrics, structure star-schema databases, build interactive visual dashboards, and write complex DAX expressions.',
    thumbnail_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    price: 149,
    duration: '6 Weeks',
    video_url: 'https://youtube.com',
    notes_url: '#',
    created_at: new Date().toISOString()
  }
];

const INITIAL_RESOURCES: DownloadableResource[] = [
  {
    id: 'r1',
    title: 'Python Syntax & Cheat Sheet',
    description: 'A comprehensive, 10-page visual reference detailing core syntax, dictionaries, loops, and list comprehensions.',
    file_type: 'PDF',
    file_url: '#',
    category: 'Free Notes',
    download_count: 342,
    created_at: new Date().toISOString()
  },
  {
    id: 'r2',
    title: 'SaaS Dashboard UI Figma Template',
    description: 'A high-contrast glassmorphic design layout with 24 custom cards, sidebar grids, and responsive dark tokens.',
    file_type: 'Template',
    file_url: '#',
    category: 'Templates',
    download_count: 819,
    created_at: new Date().toISOString()
  },
  {
    id: 'r3',
    title: 'Full-stack Express/TS Boilerplate',
    description: 'A complete GitHub zip containing configured Typescript, dotenv setups, and local dev compilers.',
    file_type: 'ZIP',
    file_url: '#',
    category: 'Projects',
    download_count: 512,
    created_at: new Date().toISOString()
  }
];

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Michael Schmidt',
    designation: 'Operations Director',
    company: 'Logix GmbH',
    country: 'Germany',
    review: 'Codemanaic Studio built our Android dispatching application with Jetpack Compose. Their team kept communications extremely crisp, delivering a lightning-fast native tool that has reduced driver delays by 22%.',
    rating: 5,
    photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    created_at: new Date().toISOString()
  },
  {
    id: 't2',
    name: 'Anya Jenkins',
    designation: 'Founder & CEO',
    company: 'ScribeFlow',
    country: 'Canada',
    review: 'Our custom SaaS portal looks gorgeous and functions flawlessly. The glassmorphic design and smooth Framer Motion transitions represent our tech perfectly. High-fidelity craftsmanship and incredible speeds!',
    rating: 5,
    photo_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    created_at: new Date().toISOString()
  }
];

const INITIAL_SETTINGS: AppSettings = {
  website_name: 'Codemanaic Studio',
  logo_url: '',
  favicon_url: '',
  email: 'contact@codemanaic.com',
  phone: '+1 (415) 890-4131',
  address: '404 Technologia Way, Suite 100, Silicon Valley, CA',
  whatsapp: '14158904131',
  smtp_host: 'smtp.mailtrap.io',
  smtp_port: 2525,
  smtp_user: 'user_123',
  smtp_pass: 'pass_321',
  seo_meta_title: 'Codemanaic Studio - Transform Ideas into Digital Powerhouses',
  seo_meta_description: 'We build high-performance websites, premium Android applications, bespoke software, and conversational AI chatbots.',
  facebook: 'https://facebook.com',
  twitter: 'https://twitter.com',
  linkedin: 'https://linkedin.com/company/codemanaic',
  github: 'https://github.com/codemanaic',
  google_analytics_id: 'G-77YV82E1'
};

// Database Service Layer
export const dbService = {
  // --- AUTHENTICATION & PROFILES ---
  async login(email: string, password: string): Promise<UserProfile> {
    if (hasSupabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      
      // Fetch profile
      const { data: profile, error: pError } = await supabase
        .from('profiles')
        .select(`*, roles(name)`)
        .eq('id', data.user.id)
        .single();
        
      if (pError || !profile) {
        // Fallback or create profile if missing
        return {
          id: data.user.id,
          email: data.user.email ?? email,
          full_name: data.user.email?.split('@')[0] ?? 'User',
          role: 'Customer',
          created_at: new Date().toISOString()
        };
      }
      
      return {
        id: profile.id,
        email: profile.email,
        full_name: profile.full_name,
        avatar_url: profile.avatar_url,
        role: (profile.roles?.name as any) || 'Customer',
        phone: profile.phone,
        country: profile.country,
        company: profile.company,
        created_at: profile.created_at
      };
    } else {
      // Local Auth Sim
      const users = JSON.parse(localStorage.getItem('cs_sim_users') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);
      
      if (!user) {
        // Auto-seed an Admin account for testing out of the box!
        if (email === 'admin@codemanaic.com' && password === 'admin123') {
          const adminUser: UserProfile = {
            id: 'u_admin',
            email: 'admin@codemanaic.com',
            full_name: 'Lead Developer (Admin)',
            role: 'Admin',
            created_at: new Date().toISOString()
          };
          localStorage.setItem('cs_sim_current_user', JSON.stringify(adminUser));
          return adminUser;
        }
        throw new Error('Invalid email or password. Use admin@codemanaic.com / admin123 to login instantly.');
      }
      
      const profile: UserProfile = {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        created_at: user.created_at
      };
      
      localStorage.setItem('cs_sim_current_user', JSON.stringify(profile));
      return profile;
    }
  },

  async register(email: string, password: string, fullName: string): Promise<UserProfile> {
    if (hasSupabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }
        }
      });
      if (error) throw error;
      if (!data.user) throw new Error('Registration failed.');
      
      return {
        id: data.user.id,
        email: data.user.email ?? email,
        full_name: fullName,
        role: 'Customer',
        created_at: new Date().toISOString()
      };
    } else {
      // Local Sim Register
      const users = JSON.parse(localStorage.getItem('cs_sim_users') || '[]');
      if (users.some((u: any) => u.email === email)) {
        throw new Error('Email already exists.');
      }
      
      const newUser = {
        id: 'u_' + Math.random().toString(36).substr(2, 9),
        email,
        password,
        full_name: fullName,
        role: 'Customer',
        created_at: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem('cs_sim_users', JSON.stringify(users));
      
      // Auto-login
      const profile: UserProfile = {
        id: newUser.id,
        email: newUser.email,
        full_name: newUser.full_name,
        role: newUser.role as any,
        created_at: newUser.created_at
      };
      localStorage.setItem('cs_sim_current_user', JSON.stringify(profile));
      return profile;
    }
  },

  async getCurrentUser(): Promise<UserProfile | null> {
    if (hasSupabase) {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return null;
      
      const { data: profile } = await supabase
        .from('profiles')
        .select(`*, roles(name)`)
        .eq('id', session.user.id)
        .single();
        
      if (!profile) return null;
      return {
        id: profile.id,
        email: profile.email,
        full_name: profile.full_name,
        avatar_url: profile.avatar_url,
        role: (profile.roles?.name as any) || 'Customer',
        phone: profile.phone,
        country: profile.country,
        company: profile.company,
        created_at: profile.created_at
      };
    } else {
      const userStr = localStorage.getItem('cs_sim_current_user');
      return userStr ? JSON.parse(userStr) : null;
    }
  },

  async logout(): Promise<void> {
    if (hasSupabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem('cs_sim_current_user');
    }
  },

  // --- GENERAL STATE INITIALIZER ---
  initLocalStorageSim() {
    if (typeof window === 'undefined') return;
    if (!localStorage.getItem('cs_services')) {
      localStorage.setItem('cs_services', JSON.stringify(INITIAL_SERVICES));
    }
    if (!localStorage.getItem('cs_portfolio')) {
      localStorage.setItem('cs_portfolio', JSON.stringify(INITIAL_PORTFOLIO));
    }
    if (!localStorage.getItem('cs_blogs')) {
      localStorage.setItem('cs_blogs', JSON.stringify(INITIAL_BLOGS));
    }
    if (!localStorage.getItem('cs_courses')) {
      localStorage.setItem('cs_courses', JSON.stringify(INITIAL_COURSES));
    }
    if (!localStorage.getItem('cs_resources')) {
      localStorage.setItem('cs_resources', JSON.stringify(INITIAL_RESOURCES));
    }
    if (!localStorage.getItem('cs_testimonials')) {
      localStorage.setItem('cs_testimonials', JSON.stringify(INITIAL_TESTIMONIALS));
    }
    if (!localStorage.getItem('cs_settings')) {
      localStorage.setItem('cs_settings', JSON.stringify(INITIAL_SETTINGS));
    }
    if (!localStorage.getItem('cs_pages')) {
      localStorage.setItem('cs_pages', JSON.stringify(INITIAL_PAGES));
    }
    if (!localStorage.getItem('cs_menus')) {
      localStorage.setItem('cs_menus', JSON.stringify(INITIAL_MENUS));
    }
    if (!localStorage.getItem('cs_enquiries')) {
      localStorage.setItem('cs_enquiries', JSON.stringify([]));
    }
    if (!localStorage.getItem('cs_newsletter')) {
      localStorage.setItem('cs_newsletter', JSON.stringify([]));
    }
    if (!localStorage.getItem('cs_sim_users')) {
      localStorage.setItem('cs_sim_users', JSON.stringify([
        {
          id: 'u_admin',
          email: 'admin@codemanaic.com',
          password: 'admin123',
          full_name: 'Lead Developer (Admin)',
          role: 'Admin',
          created_at: new Date().toISOString()
        },
        {
          id: 'u_editor',
          email: 'editor@codemanaic.com',
          password: 'editor123',
          full_name: 'Content Editor',
          role: 'Editor',
          created_at: new Date().toISOString()
        }
      ]));
    }
  },

  // --- SERVICES CRUD ---
  async getServices(): Promise<Service[]> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('services').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data.map((d: any) => ({
        id: d.id,
        title: d.title,
        slug: d.slug,
        category: d.title, // map
        description: d.description,
        features: d.features,
        price_starting: Number(d.price_starting),
        image_url: d.image_url,
        status: d.status,
        regional_prices: d.regional_prices,
        created_at: d.created_at
      }));
    } else {
      this.initLocalStorageSim();
      return JSON.parse(localStorage.getItem('cs_services') || '[]');
    }
  },

  async saveService(service: Omit<Service, 'id' | 'created_at'> & { id?: string }): Promise<Service> {
    if (hasSupabase) {
      if (service.id) {
        const { data, error } = await supabase
          .from('services')
          .update({
            title: service.title,
            slug: service.slug,
            description: service.description,
            features: service.features,
            price_starting: service.price_starting,
            image_url: service.image_url,
            status: service.status,
            regional_prices: service.regional_prices,
            updated_at: new Date().toISOString()
          })
          .eq('id', service.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('services')
          .insert({
            title: service.title,
            slug: service.slug,
            description: service.description,
            features: service.features,
            price_starting: service.price_starting,
            image_url: service.image_url,
            status: service.status,
            regional_prices: service.regional_prices
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      this.initLocalStorageSim();
      const services = JSON.parse(localStorage.getItem('cs_services') || '[]');
      if (service.id) {
        const index = services.findIndex((s: any) => s.id === service.id);
        if (index > -1) {
          services[index] = { ...services[index], ...service };
          localStorage.setItem('cs_services', JSON.stringify(services));
          return services[index];
        }
        throw new Error('Service not found');
      } else {
        const newService: Service = {
          id: 's_' + Math.random().toString(36).substr(2, 9),
          ...service,
          created_at: new Date().toISOString()
        };
        services.unshift(newService);
        localStorage.setItem('cs_services', JSON.stringify(services));
        return newService;
      }
    }
  },

  async deleteService(id: string): Promise<void> {
    if (hasSupabase) {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) throw error;
    } else {
      this.initLocalStorageSim();
      const services = JSON.parse(localStorage.getItem('cs_services') || '[]');
      const filtered = services.filter((s: any) => s.id !== id);
      localStorage.setItem('cs_services', JSON.stringify(filtered));
    }
  },

  // --- PORTFOLIO CRUD ---
  async getPortfolio(): Promise<PortfolioItem[]> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('portfolio').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      this.initLocalStorageSim();
      const current = JSON.parse(localStorage.getItem('cs_portfolio') || '[]');
      let updated = [...current];
      let changed = false;
      for (const initialItem of INITIAL_PORTFOLIO) {
        if (!current.some((item: any) => item.id === initialItem.id)) {
          updated.push(initialItem);
          changed = true;
        }
      }
      if (changed) {
        localStorage.setItem('cs_portfolio', JSON.stringify(updated));
      }
      return updated;
    }
  },

  async savePortfolioItem(item: Omit<PortfolioItem, 'id' | 'created_at'> & { id?: string }): Promise<PortfolioItem> {
    if (hasSupabase) {
      if (item.id) {
        const { data, error } = await supabase
          .from('portfolio')
          .update({
            title: item.title,
            slug: item.slug,
            description: item.description,
            category: item.category,
            technologies: item.technologies,
            image_urls: item.image_urls,
            live_url: item.live_url,
            github_url: item.github_url,
            featured: item.featured,
            updated_at: new Date().toISOString()
          })
          .eq('id', item.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('portfolio')
          .insert({
            title: item.title,
            slug: item.slug,
            description: item.description,
            category: item.category,
            technologies: item.technologies,
            image_urls: item.image_urls,
            live_url: item.live_url,
            github_url: item.github_url,
            featured: item.featured
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      this.initLocalStorageSim();
      const portfolio = JSON.parse(localStorage.getItem('cs_portfolio') || '[]');
      if (item.id) {
        const index = portfolio.findIndex((p: any) => p.id === item.id);
        if (index > -1) {
          portfolio[index] = { ...portfolio[index], ...item };
          localStorage.setItem('cs_portfolio', JSON.stringify(portfolio));
          return portfolio[index];
        }
        throw new Error('Portfolio item not found');
      } else {
        const newItem: PortfolioItem = {
          id: 'p_' + Math.random().toString(36).substr(2, 9),
          ...item,
          created_at: new Date().toISOString()
        };
        portfolio.unshift(newItem);
        localStorage.setItem('cs_portfolio', JSON.stringify(portfolio));
        return newItem;
      }
    }
  },

  async deletePortfolioItem(id: string): Promise<void> {
    if (hasSupabase) {
      const { error } = await supabase.from('portfolio').delete().eq('id', id);
      if (error) throw error;
    } else {
      this.initLocalStorageSim();
      const portfolio = JSON.parse(localStorage.getItem('cs_portfolio') || '[]');
      const filtered = portfolio.filter((p: any) => p.id !== id);
      localStorage.setItem('cs_portfolio', JSON.stringify(filtered));
    }
  },

  // --- BLOGS CRUD ---
  async getBlogs(): Promise<BlogPost[]> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data.map((d: any) => ({
        ...d,
        comments: [] // default
      }));
    } else {
      this.initLocalStorageSim();
      return JSON.parse(localStorage.getItem('cs_blogs') || '[]');
    }
  },

  async saveBlogPost(blog: Omit<BlogPost, 'id' | 'created_at' | 'comments' | 'likes_count'> & { id?: string }): Promise<BlogPost> {
    if (hasSupabase) {
      if (blog.id) {
        const { data, error } = await supabase
          .from('blogs')
          .update({
            title: blog.title,
            slug: blog.slug,
            content: blog.content,
            featured_image: blog.featured_image,
            category: blog.category,
            tags: blog.tags,
            seo_title: blog.seo_title,
            seo_description: blog.seo_description,
            status: blog.status,
            updated_at: new Date().toISOString()
          })
          .eq('id', blog.id)
          .select()
          .single();
        if (error) throw error;
        return { ...data, comments: [] };
      } else {
        const { data, error } = await supabase
          .from('blogs')
          .insert({
            title: blog.title,
            slug: blog.slug,
            content: blog.content,
            featured_image: blog.featured_image,
            category: blog.category,
            tags: blog.tags,
            seo_title: blog.seo_title,
            seo_description: blog.seo_description,
            status: blog.status
          })
          .select()
          .single();
        if (error) throw error;
        return { ...data, comments: [] };
      }
    } else {
      this.initLocalStorageSim();
      const blogs = JSON.parse(localStorage.getItem('cs_blogs') || '[]');
      if (blog.id) {
        const index = blogs.findIndex((b: any) => b.id === blog.id);
        if (index > -1) {
          blogs[index] = { ...blogs[index], ...blog };
          localStorage.setItem('cs_blogs', JSON.stringify(blogs));
          return blogs[index];
        }
        throw new Error('Blog post not found');
      } else {
        const newBlog: BlogPost = {
          id: 'b_' + Math.random().toString(36).substr(2, 9),
          ...blog,
          likes_count: 0,
          comments: [],
          created_at: new Date().toISOString()
        };
        blogs.unshift(newBlog);
        localStorage.setItem('cs_blogs', JSON.stringify(blogs));
        return newBlog;
      }
    }
  },

  async deleteBlogPost(id: string): Promise<void> {
    if (hasSupabase) {
      const { error } = await supabase.from('blogs').delete().eq('id', id);
      if (error) throw error;
    } else {
      this.initLocalStorageSim();
      const blogs = JSON.parse(localStorage.getItem('cs_blogs') || '[]');
      const filtered = blogs.filter((b: any) => b.id !== id);
      localStorage.setItem('cs_blogs', JSON.stringify(filtered));
    }
  },

  async likeBlogPost(id: string): Promise<number> {
    this.initLocalStorageSim();
    const blogs = JSON.parse(localStorage.getItem('cs_blogs') || '[]');
    const index = blogs.findIndex((b: any) => b.id === id);
    if (index > -1) {
      blogs[index].likes_count = (blogs[index].likes_count || 0) + 1;
      localStorage.setItem('cs_blogs', JSON.stringify(blogs));
      return blogs[index].likes_count;
    }
    return 0;
  },

  async addBlogComment(blogId: string, authorName: string, content: string): Promise<BlogComment> {
    this.initLocalStorageSim();
    const blogs = JSON.parse(localStorage.getItem('cs_blogs') || '[]');
    const index = blogs.findIndex((b: any) => b.id === blogId);
    
    const newComment: BlogComment = {
      id: 'bc_' + Math.random().toString(36).substr(2, 9),
      blog_id: blogId,
      author_name: authorName || 'Anonymous',
      content,
      created_at: new Date().toISOString()
    };

    if (index > -1) {
      if (!blogs[index].comments) blogs[index].comments = [];
      blogs[index].comments.push(newComment);
      localStorage.setItem('cs_blogs', JSON.stringify(blogs));
    }
    return newComment;
  },

  // --- COURSES CRUD ---
  async getCourses(): Promise<Course[]> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('courses').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data.map((d: any) => ({
        ...d,
        regional_prices: d.regional_prices
      }));
    } else {
      this.initLocalStorageSim();
      return JSON.parse(localStorage.getItem('cs_courses') || '[]');
    }
  },

  async saveCourse(course: Omit<Course, 'id' | 'created_at'> & { id?: string }): Promise<Course> {
    if (hasSupabase) {
      if (course.id) {
        const { data, error } = await supabase
          .from('courses')
          .update({
            title: course.title,
            slug: course.slug,
            category_id: null, // simplification
            description: course.description,
            thumbnail_url: course.thumbnail_url,
            price: course.price,
            duration: course.duration,
            video_url: course.video_url,
            notes_url: course.notes_url,
            regional_prices: course.regional_prices,
            updated_at: new Date().toISOString()
          })
          .eq('id', course.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('courses')
          .insert({
            title: course.title,
            slug: course.slug,
            description: course.description,
            thumbnail_url: course.thumbnail_url,
            price: course.price,
            duration: course.duration,
            video_url: course.video_url,
            notes_url: course.notes_url,
            regional_prices: course.regional_prices
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      this.initLocalStorageSim();
      const courses = JSON.parse(localStorage.getItem('cs_courses') || '[]');
      if (course.id) {
        const index = courses.findIndex((c: any) => c.id === course.id);
        if (index > -1) {
          courses[index] = { ...courses[index], ...course };
          localStorage.setItem('cs_courses', JSON.stringify(courses));
          return courses[index];
        }
        throw new Error('Course not found');
      } else {
        const newCourse: Course = {
          id: 'c_' + Math.random().toString(36).substr(2, 9),
          ...course,
          created_at: new Date().toISOString()
        };
        courses.unshift(newCourse);
        localStorage.setItem('cs_courses', JSON.stringify(courses));
        return newCourse;
      }
    }
  },

  async deleteCourse(id: string): Promise<void> {
    if (hasSupabase) {
      const { error } = await supabase.from('courses').delete().eq('id', id);
      if (error) throw error;
    } else {
      this.initLocalStorageSim();
      const courses = JSON.parse(localStorage.getItem('cs_courses') || '[]');
      const filtered = courses.filter((c: any) => c.id !== id);
      localStorage.setItem('cs_courses', JSON.stringify(filtered));
    }
  },

  // --- DOWNLOADS CRUD ---
  async getResources(): Promise<DownloadableResource[]> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('downloads').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      this.initLocalStorageSim();
      return JSON.parse(localStorage.getItem('cs_resources') || '[]');
    }
  },

  async saveResource(resource: Omit<DownloadableResource, 'id' | 'created_at' | 'download_count'> & { id?: string }): Promise<DownloadableResource> {
    if (hasSupabase) {
      if (resource.id) {
        const { data, error } = await supabase
          .from('downloads')
          .update({
            title: resource.title,
            description: resource.description,
            file_type: resource.file_type,
            file_url: resource.file_url,
            category: resource.category
          })
          .eq('id', resource.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('downloads')
          .insert({
            title: resource.title,
            description: resource.description,
            file_type: resource.file_type,
            file_url: resource.file_url,
            category: resource.category
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      this.initLocalStorageSim();
      const resources = JSON.parse(localStorage.getItem('cs_resources') || '[]');
      if (resource.id) {
        const index = resources.findIndex((r: any) => r.id === resource.id);
        if (index > -1) {
          resources[index] = { ...resources[index], ...resource };
          localStorage.setItem('cs_resources', JSON.stringify(resources));
          return resources[index];
        }
        throw new Error('Resource not found');
      } else {
        const newResource: DownloadableResource = {
          id: 'r_' + Math.random().toString(36).substr(2, 9),
          ...resource,
          download_count: 0,
          created_at: new Date().toISOString()
        };
        resources.unshift(newResource);
        localStorage.setItem('cs_resources', JSON.stringify(resources));
        return newResource;
      }
    }
  },

  async deleteResource(id: string): Promise<void> {
    if (hasSupabase) {
      const { error } = await supabase.from('downloads').delete().eq('id', id);
      if (error) throw error;
    } else {
      this.initLocalStorageSim();
      const resources = JSON.parse(localStorage.getItem('cs_resources') || '[]');
      const filtered = resources.filter((r: any) => r.id !== id);
      localStorage.setItem('cs_resources', JSON.stringify(filtered));
    }
  },

  async incrementDownloadCount(id: string): Promise<void> {
    this.initLocalStorageSim();
    const resources = JSON.parse(localStorage.getItem('cs_resources') || '[]');
    const index = resources.findIndex((r: any) => r.id === id);
    if (index > -1) {
      resources[index].download_count = (resources[index].download_count || 0) + 1;
      localStorage.setItem('cs_resources', JSON.stringify(resources));
    }
  },

  // --- ENQUIRIES CRUD ---
  async getEnquiries(): Promise<Enquiry[]> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      this.initLocalStorageSim();
      return JSON.parse(localStorage.getItem('cs_enquiries') || '[]');
    }
  },

  async createEnquiry(enquiry: Omit<Enquiry, 'id' | 'created_at' | 'status'>): Promise<Enquiry> {
    if (hasSupabase) {
      const { data, error } = await supabase
        .from('enquiries')
        .insert({
          name: enquiry.name,
          email: enquiry.email,
          phone: enquiry.phone,
          subject: enquiry.subject,
          message: enquiry.message
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      this.initLocalStorageSim();
      const enquiries = JSON.parse(localStorage.getItem('cs_enquiries') || '[]');
      const newEnquiry: Enquiry = {
        id: 'eq_' + Math.random().toString(36).substr(2, 9),
        ...enquiry,
        status: 'pending',
        created_at: new Date().toISOString()
      };
      enquiries.unshift(newEnquiry);
      localStorage.setItem('cs_enquiries', JSON.stringify(enquiries));
      return newEnquiry;
    }
  },

  async saveEnquiryReply(id: string, replyMessage: string, status: Enquiry['status']): Promise<Enquiry> {
    if (hasSupabase) {
      const { data, error } = await supabase
        .from('enquiries')
        .update({
          reply_message: replyMessage,
          status,
          replied_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    } else {
      this.initLocalStorageSim();
      const enquiries = JSON.parse(localStorage.getItem('cs_enquiries') || '[]');
      const index = enquiries.findIndex((eq: any) => eq.id === id);
      if (index > -1) {
        enquiries[index].reply_message = replyMessage;
        enquiries[index].status = status;
        enquiries[index].replied_at = new Date().toISOString();
        localStorage.setItem('cs_enquiries', JSON.stringify(enquiries));
        return enquiries[index];
      }
      throw new Error('Enquiry not found');
    }
  },

  async deleteEnquiry(id: string): Promise<void> {
    if (hasSupabase) {
      const { error } = await supabase.from('enquiries').delete().eq('id', id);
      if (error) throw error;
    } else {
      this.initLocalStorageSim();
      const enquiries = JSON.parse(localStorage.getItem('cs_enquiries') || '[]');
      const filtered = enquiries.filter((e: any) => e.id !== id);
      localStorage.setItem('cs_enquiries', JSON.stringify(filtered));
    }
  },

  // --- TESTIMONIALS CRUD ---
  async getTestimonials(): Promise<Testimonial[]> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } else {
      this.initLocalStorageSim();
      return JSON.parse(localStorage.getItem('cs_testimonials') || '[]');
    }
  },

  async saveTestimonial(testimonial: Omit<Testimonial, 'id' | 'created_at'> & { id?: string }): Promise<Testimonial> {
    if (hasSupabase) {
      if (testimonial.id) {
        const { data, error } = await supabase
          .from('testimonials')
          .update({
            name: testimonial.name,
            designation: testimonial.designation,
            company: testimonial.company,
            country: testimonial.country,
            review: testimonial.review,
            rating: testimonial.rating,
            photo_url: testimonial.photo_url
          })
          .eq('id', testimonial.id)
          .select()
          .single();
        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('testimonials')
          .insert({
            name: testimonial.name,
            designation: testimonial.designation,
            company: testimonial.company,
            country: testimonial.country,
            review: testimonial.review,
            rating: testimonial.rating,
            photo_url: testimonial.photo_url
          })
          .select()
          .single();
        if (error) throw error;
        return data;
      }
    } else {
      this.initLocalStorageSim();
      const testimonials = JSON.parse(localStorage.getItem('cs_testimonials') || '[]');
      if (testimonial.id) {
        const index = testimonials.findIndex((t: any) => t.id === testimonial.id);
        if (index > -1) {
          testimonials[index] = { ...testimonials[index], ...testimonial };
          localStorage.setItem('cs_testimonials', JSON.stringify(testimonials));
          return testimonials[index];
        }
        throw new Error('Testimonial not found');
      } else {
        const newTestimonial: Testimonial = {
          id: 't_' + Math.random().toString(36).substr(2, 9),
          ...testimonial,
          created_at: new Date().toISOString()
        };
        testimonials.unshift(newTestimonial);
        localStorage.setItem('cs_testimonials', JSON.stringify(testimonials));
        return newTestimonial;
      }
    }
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (hasSupabase) {
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) throw error;
    } else {
      this.initLocalStorageSim();
      const testimonials = JSON.parse(localStorage.getItem('cs_testimonials') || '[]');
      const filtered = testimonials.filter((t: any) => t.id !== id);
      localStorage.setItem('cs_testimonials', JSON.stringify(filtered));
    }
  },

  // --- USER MANAGEMENT CRUD ---
  async getUsers(): Promise<UserProfile[]> {
    this.initLocalStorageSim();
    const current = localStorage.getItem('cs_sim_current_user');
    const logged = current ? JSON.parse(current) : null;
    
    const baseUsers = JSON.parse(localStorage.getItem('cs_sim_users') || '[]');
    const profiles = baseUsers.map((u: any) => ({
      id: u.id,
      email: u.email,
      full_name: u.full_name,
      role: u.role,
      created_at: u.created_at
    }));

    // Make sure our active user (if newly registered) is visible too
    if (logged && !profiles.some((p: any) => p.email === logged.email)) {
      profiles.push(logged);
    }
    return profiles;
  },

  async updateUserRole(userId: string, role: UserProfile['role']): Promise<void> {
    this.initLocalStorageSim();
    // Update local base users
    const users = JSON.parse(localStorage.getItem('cs_sim_users') || '[]');
    const index = users.findIndex((u: any) => u.id === userId);
    if (index > -1) {
      users[index].role = role;
      localStorage.setItem('cs_sim_users', JSON.stringify(users));
    }
    // Update active user state if updating themselves
    const current = localStorage.getItem('cs_sim_current_user');
    if (current) {
      const logged = JSON.parse(current);
      if (logged.id === userId) {
        logged.role = role;
        localStorage.setItem('cs_sim_current_user', JSON.stringify(logged));
      }
    }
  },

  // --- SETTINGS CRUD ---
  async getSettings(): Promise<AppSettings> {
    if (hasSupabase) {
      const { data, error } = await supabase.from('settings').select('*');
      if (error || !data || data.length === 0) return INITIAL_SETTINGS;
      
      const settingsMap: any = {};
      data.forEach((row: any) => {
        settingsMap[row.key] = row.value;
      });
      
      return {
        website_name: settingsMap.website_info?.name || INITIAL_SETTINGS.website_name,
        logo_url: settingsMap.website_info?.logo_url || INITIAL_SETTINGS.logo_url,
        favicon_url: settingsMap.website_info?.favicon_url || INITIAL_SETTINGS.favicon_url,
        email: settingsMap.contact_info?.email || INITIAL_SETTINGS.email,
        phone: settingsMap.contact_info?.phone || INITIAL_SETTINGS.phone,
        address: settingsMap.contact_info?.address || INITIAL_SETTINGS.address,
        whatsapp: settingsMap.contact_info?.whatsapp || INITIAL_SETTINGS.whatsapp,
        smtp_host: settingsMap.smtp_info?.host || INITIAL_SETTINGS.smtp_host,
        smtp_port: settingsMap.smtp_info?.port || INITIAL_SETTINGS.smtp_port,
        smtp_user: settingsMap.smtp_info?.user || INITIAL_SETTINGS.smtp_user,
        smtp_pass: settingsMap.smtp_info?.pass || INITIAL_SETTINGS.smtp_pass,
        seo_meta_title: settingsMap.seo_info?.meta_title || INITIAL_SETTINGS.seo_meta_title,
        seo_meta_description: settingsMap.seo_info?.meta_description || INITIAL_SETTINGS.seo_meta_description,
        facebook: settingsMap.social_links?.facebook || INITIAL_SETTINGS.facebook,
        twitter: settingsMap.social_links?.twitter || INITIAL_SETTINGS.twitter,
        linkedin: settingsMap.social_links?.linkedin || INITIAL_SETTINGS.linkedin,
        github: settingsMap.social_links?.github || INITIAL_SETTINGS.github,
        google_analytics_id: settingsMap.analytics_info?.google_analytics_id || INITIAL_SETTINGS.google_analytics_id
      };
    } else {
      this.initLocalStorageSim();
      return JSON.parse(localStorage.getItem('cs_settings') || JSON.stringify(INITIAL_SETTINGS));
    }
  },

  async saveSettings(settings: AppSettings): Promise<void> {
    if (hasSupabase) {
      const promises = [
        supabase.from('settings').upsert({ key: 'website_info', value: { name: settings.website_name, logo_url: settings.logo_url, favicon_url: settings.favicon_url } }),
        supabase.from('settings').upsert({ key: 'contact_info', value: { email: settings.email, phone: settings.phone, address: settings.address, whatsapp: settings.whatsapp } }),
        supabase.from('settings').upsert({ key: 'smtp_info', value: { host: settings.smtp_host, port: settings.smtp_port, user: settings.smtp_user, pass: settings.smtp_pass } }),
        supabase.from('settings').upsert({ key: 'seo_info', value: { meta_title: settings.seo_meta_title, meta_description: settings.seo_meta_description } }),
        supabase.from('settings').upsert({ key: 'social_links', value: { facebook: settings.facebook, twitter: settings.twitter, linkedin: settings.linkedin, github: settings.github } }),
        supabase.from('settings').upsert({ key: 'analytics_info', value: { google_analytics_id: settings.google_analytics_id } })
      ];
      await Promise.all(promises);
    } else {
      this.initLocalStorageSim();
      localStorage.setItem('cs_settings', JSON.stringify(settings));
    }
  },

  // --- PAGES CRUD ---
  async getPages(): Promise<WebPage[]> {
    this.initLocalStorageSim();
    return JSON.parse(localStorage.getItem('cs_pages') || '[]');
  },

  async savePage(page: Partial<WebPage> & { title: string }): Promise<WebPage> {
    this.initLocalStorageSim();
    const pages = JSON.parse(localStorage.getItem('cs_pages') || '[]');
    let record: WebPage;
    
    if (page.id) {
      const idx = pages.findIndex((p: any) => p.id === page.id);
      if (idx > -1) {
        pages[idx] = { ...pages[idx], ...page };
        record = pages[idx];
      } else {
        record = page as WebPage;
      }
    } else {
      record = {
        id: 'page_' + Math.random().toString(36).substring(2, 9),
        title: page.title,
        slug: page.slug || page.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
        seo_title: page.seo_title || '',
        seo_description: page.seo_description || '',
        content: page.content || '',
        is_custom: page.is_custom !== undefined ? page.is_custom : true,
        created_at: new Date().toISOString()
      };
      pages.push(record);
    }
    
    localStorage.setItem('cs_pages', JSON.stringify(pages));
    return record;
  },

  async deletePage(id: string): Promise<void> {
    this.initLocalStorageSim();
    const pages = JSON.parse(localStorage.getItem('cs_pages') || '[]');
    const filtered = pages.filter((p: any) => p.id !== id);
    localStorage.setItem('cs_pages', JSON.stringify(filtered));
  },

  // --- MENUS CRUD ---
  async getMenus(): Promise<MenuItem[]> {
    this.initLocalStorageSim();
    const menus = JSON.parse(localStorage.getItem('cs_menus') || '[]');
    return menus.sort((a: any, b: any) => a.order - b.order);
  },

  async saveMenuItem(menuItem: Partial<MenuItem> & { name: string; path: string }): Promise<MenuItem> {
    this.initLocalStorageSim();
    const menus = JSON.parse(localStorage.getItem('cs_menus') || '[]');
    let record: MenuItem;
    
    if (menuItem.id) {
      const idx = menus.findIndex((m: any) => m.id === menuItem.id);
      if (idx > -1) {
        menus[idx] = { ...menus[idx], ...menuItem };
        record = menus[idx];
      } else {
        record = menuItem as MenuItem;
      }
    } else {
      record = {
        id: 'menu_' + Math.random().toString(36).substring(2, 9),
        name: menuItem.name,
        path: menuItem.path,
        order: menuItem.order || (menus.length + 1),
        position: menuItem.position || 'header',
        created_at: new Date().toISOString()
      };
      menus.push(record);
    }
    
    localStorage.setItem('cs_menus', JSON.stringify(menus));
    return record;
  },

  async deleteMenuItem(id: string): Promise<void> {
    this.initLocalStorageSim();
    const menus = JSON.parse(localStorage.getItem('cs_menus') || '[]');
    const filtered = menus.filter((m: any) => m.id !== id);
    localStorage.setItem('cs_menus', JSON.stringify(filtered));
  },

  // --- NEWSLETTER ---
  async subscribeNewsletter(email: string): Promise<void> {
    this.initLocalStorageSim();
    const subs = JSON.parse(localStorage.getItem('cs_newsletter') || '[]');
    if (!subs.includes(email)) {
      subs.push(email);
      localStorage.setItem('cs_newsletter', JSON.stringify(subs));
    }
  }
};
