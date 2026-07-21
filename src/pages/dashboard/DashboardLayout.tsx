/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Code,
  Briefcase,
  BookOpen,
  GraduationCap,
  Download,
  Mail,
  Star,
  Users,
  Settings as SettingsIcon,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Search,
  Sparkles,
  BarChart3,
  TrendingUp,
  Clock,
  UserCheck,
  CheckCircle2,
  AlertTriangle,
  X,
  FileText,
  Menu
} from 'lucide-react';
import { dbService, UserProfile, Service, PortfolioItem, BlogPost, Course, DownloadableResource, Enquiry, Testimonial, AppSettings, WebPage, MenuItem } from '../../services/db';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Active Menu Tab state
  const [activeTab, setActiveTab] = useState('analytics');

  // Unified State Stores (fetched from dbService)
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [resources, setResources] = useState<DownloadableResource[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [pages, setPages] = useState<WebPage[]>([]);
  const [menus, setMenus] = useState<MenuItem[]>([]);

  // Page CRUD Form fields
  const [pageTitle, setPageTitle] = useState('');
  const [pageSlug, setPageSlug] = useState('');
  const [pageSeoTitle, setPageSeoTitle] = useState('');
  const [pageSeoDesc, setPageSeoDesc] = useState('');
  const [pageContent, setPageContent] = useState('');
  const [pageIsCustom, setPageIsCustom] = useState(true);

  // Menu CRUD Form fields
  const [menuName, setMenuName] = useState('');
  const [menuPath, setMenuPath] = useState('');
  const [menuOrder, setMenuOrder] = useState<number>(1);
  const [menuPosition, setMenuPosition] = useState<'header' | 'footer'>('header');

  // General Search term within tables
  const [tableSearch, setTableSearch] = useState('');

  // Active CRUD item modals state
  const [showFormModal, setShowFormModal] = useState<string | null>(null); // 'service' | 'portfolio' | 'blog' | 'course' | 'resource' | 'testimonial' | 'reply_enquiry'
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Success indicator message popups
  const [toastMsg, setToastMsg] = useState('');

  // Form input bindings
  // Services fields
  const [sTitle, setSTitle] = useState('');
  const [sSlug, setSSlug] = useState('');
  const [sCat, setSCat] = useState('');
  const [sDesc, setSDesc] = useState('');
  const [sFeats, setSFeats] = useState('');
  const [sPrice, setSPrice] = useState(0);
  const [sImg, setSImg] = useState('');
  const [sStatus, setSStatus] = useState<Service['status']>('active');
  const [sRegionalPrices, setSRegionalPrices] = useState<Record<string, number>>({});

  // Portfolio fields
  const [pTitle, setPTitle] = useState('');
  const [pSlug, setPSlug] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pCat, setPCat] = useState<PortfolioItem['category']>('Website');
  const [pTech, setPTech] = useState('');
  const [pImgs, setPImgs] = useState('');
  const [pLive, setPLive] = useState('');
  const [pGit, setPGit] = useState('');
  const [pFeat, setPFeat] = useState(false);

  // Blog fields
  const [bTitle, setBTitle] = useState('');
  const [bSlug, setBSlug] = useState('');
  const [bContent, setBContent] = useState('');
  const [bImg, setBImg] = useState('');
  const [bCat, setBCat] = useState('');
  const [bTags, setBTags] = useState('');
  const [bSeoTitle, setBSeoTitle] = useState('');
  const [bSeoDesc, setBSeoDesc] = useState('');
  const [bStatus, setBStatus] = useState<BlogPost['status']>('draft');

  // Course fields
  const [cTitle, setCTitle] = useState('');
  const [cSlug, setCSlug] = useState('');
  const [cCat, setCCat] = useState<Course['category']>('Programming');
  const [cDesc, setCDesc] = useState('');
  const [cThumb, setCThumb] = useState('');
  const [cPrice, setCPrice] = useState(0);
  const [cDur, setCDur] = useState('');
  const [cVid, setCVid] = useState('');
  const [cNotes, setCNotes] = useState('');
  const [cRegionalPrices, setCRegionalPrices] = useState<Record<string, number>>({});

  // Downloads fields
  const [rTitle, setRTitle] = useState('');
  const [rDesc, setRDesc] = useState('');
  const [rType, setRType] = useState<DownloadableResource['file_type']>('PDF');
  const [rUrl, setRUrl] = useState('');
  const [rCat, setRCat] = useState('');

  // Testimonials fields
  const [tName, setTName] = useState('');
  const [tDesig, setTDesig] = useState('');
  const [tComp, setTComp] = useState('');
  const [tCoun, setTCoun] = useState('');
  const [tRev, setTRev] = useState('');
  const [tRate, setTRate] = useState(5);
  const [tPhoto, setTPhoto] = useState('');

  // Enquiries fields
  const [eqReply, setEqReply] = useState('');
  const [eqStatus, setEqStatus] = useState<Enquiry['status']>('replied');

  // Settings State fields
  const [setWebName, setSetWebName] = useState('');
  const [setLogo, setSetLogo] = useState('');
  const [setFav, setSetFav] = useState('');
  const [setEmail, setSetEmail] = useState('');
  const [setPhone, setSetPhone] = useState('');
  const [setAddr, setSetAddr] = useState('');
  const [setWhatsApp, setSetWhatsApp] = useState('');
  const [setSmtpHost, setSetSmtpHost] = useState('');
  const [setSmtpPort, setSetSmtpPort] = useState(2525);
  const [setSmtpUser, setSetSmtpUser] = useState('');
  const [setSmtpPass, setSetSmtpPass] = useState('');
  const [setSeoTitle, setSetSeoTitle] = useState('');
  const [setSeoDesc, setSetSeoDesc] = useState('');
  const [setFacebook, setSetFacebook] = useState('');
  const [setTwitter, setSetTwitter] = useState('');
  const [setLinkedin, setSetLinkedin] = useState('');
  const [setGithub, setSetGithub] = useState('');
  const [setGaId, setSetGaId] = useState('');

  useEffect(() => {
    // Validate Auth session
    const syncUser = async () => {
      const user = await dbService.getCurrentUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setCurrentUser(user);
      setLoadingUser(false);

      // Fetch all required data matrices
      try {
        const uData = await dbService.getUsers();
        setAllUsers(uData);

        const sData = await dbService.getServices();
        setServices(sData);

        const pData = await dbService.getPortfolio();
        setPortfolio(pData);

        const bData = await dbService.getBlogs();
        setBlogs(bData);

        const cData = await dbService.getCourses();
        setCourses(cData);

        const rData = await dbService.getResources();
        setResources(rData);

        const eqData = await dbService.getEnquiries();
        setEnquiries(eqData);

        const tData = await dbService.getTestimonials();
        setTestimonials(tData);

        const pageData = await dbService.getPages();
        setPages(pageData);

        const menuData = await dbService.getMenus();
        setMenus(menuData);

        const setts = await dbService.getSettings();
        setSettings(setts);
        
        // Seed settings fields for forms
        setSetWebName(setts.website_name);
        setSetLogo(setts.logo_url);
        setSetFav(setts.favicon_url);
        setSetEmail(setts.email);
        setSetPhone(setts.phone);
        setSetAddr(setts.address);
        setSetWhatsApp(setts.whatsapp);
        setSetSmtpHost(setts.smtp_host);
        setSetSmtpPort(setts.smtp_port);
        setSetSmtpUser(setts.smtp_user);
        setSetSmtpPass(setts.smtp_pass);
        setSetSeoTitle(setts.seo_meta_title);
        setSetSeoDesc(setts.seo_meta_description);
        setSetFacebook(setts.facebook);
        setSetTwitter(setts.twitter);
        setSetLinkedin(setts.linkedin);
        setSetGithub(setts.github);
        setSetGaId(setts.google_analytics_id);

      } catch (err) {
        console.error(err);
      }
    };
    syncUser();
  }, [navigate]);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  const handleLogout = async () => {
    await dbService.logout();
    navigate('/');
  };

  // --- DELETE CHECKS ---
  const handleItemDelete = async (type: string, id: string) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;
    try {
      if (type === 'service') {
        await dbService.deleteService(id);
        setServices(services.filter(s => s.id !== id));
        triggerToast('Service deleted successfully.');
      } else if (type === 'portfolio') {
        await dbService.deletePortfolioItem(id);
        setPortfolio(portfolio.filter(p => p.id !== id));
        triggerToast('Portfolio item deleted successfully.');
      } else if (type === 'blog') {
        await dbService.deleteBlogPost(id);
        setBlogs(blogs.filter(b => b.id !== id));
        triggerToast('Blog post deleted successfully.');
      } else if (type === 'course') {
        await dbService.deleteCourse(id);
        setCourses(courses.filter(c => c.id !== id));
        triggerToast('Course deleted successfully.');
      } else if (type === 'resource') {
        await dbService.deleteResource(id);
        setResources(resources.filter(r => r.id !== id));
        triggerToast('Resource deleted successfully.');
      } else if (type === 'testimonial') {
        await dbService.deleteTestimonial(id);
        setTestimonials(testimonials.filter(t => t.id !== id));
        triggerToast('Testimonial deleted successfully.');
      } else if (type === 'enquiry') {
        await dbService.deleteEnquiry(id);
        setEnquiries(enquiries.filter(e => e.id !== id));
        triggerToast('Enquiry removed successfully.');
      } else if (type === 'page') {
        await dbService.deletePage(id);
        setPages(pages.filter(p => p.id !== id));
        triggerToast('Page deleted successfully.');
      } else if (type === 'menu') {
        await dbService.deleteMenuItem(id);
        setMenus(menus.filter(m => m.id !== id));
        triggerToast('Menu item deleted successfully.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- OPEN MODAL FORM PREPOPULATOR ---
  const handleOpenFormModal = (type: string, item: any = null) => {
    setSelectedItem(item);
    setShowFormModal(type);

    if (type === 'service') {
      setSTitle(item ? item.title : '');
      setSSlug(item ? item.slug : '');
      setSCat(item ? item.category : 'Website Development');
      setSDesc(item ? item.description : '');
      setSFeats(item ? item.features.join(', ') : 'Responsive Grid, Custom Visual Layout, Admin Controls, Stripe Hook');
      setSPrice(item ? item.price_starting : 499);
      setSImg(item ? item.image_url : 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80');
      setSStatus(item ? item.status : 'active');
      setSRegionalPrices(item && item.regional_prices ? item.regional_prices : {});
    } else if (type === 'portfolio') {
      setPTitle(item ? item.title : '');
      setPSlug(item ? item.slug : '');
      setPDesc(item ? item.description : '');
      setPCat(item ? item.category : 'Website');
      setPTech(item ? item.technologies.join(', ') : 'React, TypeScript, Tailwind');
      setPImgs(item ? item.image_urls.join(', ') : 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80');
      setPLive(item ? item.live_url || '' : 'https://example.com');
      setPGit(item ? item.github_url || '' : 'https://github.com');
      setPFeat(item ? item.featured : false);
    } else if (type === 'blog') {
      setBTitle(item ? item.title : '');
      setBSlug(item ? item.slug : '');
      setBContent(item ? item.content : '<p>Article body content text goes here...</p>');
      setBImg(item ? item.featured_image : 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80');
      setBCat(item ? item.category : 'Tutorials');
      setBTags(item ? item.tags.join(', ') : 'React, TypeScript, Tailwind');
      setBSeoTitle(item ? item.seo_title || '' : '');
      setBSeoDesc(item ? item.seo_description || '' : '');
      setBStatus(item ? item.status : 'draft');
    } else if (type === 'course') {
      setCTitle(item ? item.title : '');
      setCSlug(item ? item.slug : '');
      setCCat(item ? item.category : 'Programming');
      setCDesc(item ? item.description : '');
      setCThumb(item ? item.thumbnail_url : 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80');
      setCPrice(item ? item.price : 149);
      setCDur(item ? item.duration : '8 Weeks');
      setCVid(item ? item.video_url || '' : 'https://youtube.com');
      setCNotes(item ? item.notes_url || '' : '#');
      setCRegionalPrices(item && item.regional_prices ? item.regional_prices : {});
    } else if (type === 'resource') {
      setRTitle(item ? item.title : '');
      setRDesc(item ? item.description || '' : '');
      setRType(item ? item.file_type : 'PDF');
      setRUrl(item ? item.file_url : '#');
      setRCat(item ? item.category : 'Free Notes');
    } else if (type === 'testimonial') {
      setTName(item ? item.name : '');
      setTDesig(item ? item.designation || '' : '');
      setTComp(item ? item.company || '' : '');
      setTCoun(item ? item.country : 'USA');
      setTRev(item ? item.review : '');
      setTRate(item ? item.rating : 5);
      setTPhoto(item ? item.photo_url || '' : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80');
    } else if (type === 'reply_enquiry') {
      setEqReply(item ? item.reply_message || '' : '');
      setEqStatus(item ? item.status : 'replied');
    } else if (type === 'page') {
      setPageTitle(item ? item.title : '');
      setPageSlug(item ? item.slug : '');
      setPageSeoTitle(item ? item.seo_title || '' : '');
      setPageSeoDesc(item ? item.seo_description || '' : '');
      setPageContent(item ? item.content : '<h1>Page Title</h1>\n<p>Edit your custom page body here.</p>');
      setPageIsCustom(item ? item.is_custom : true);
    } else if (type === 'menu') {
      setMenuName(item ? item.name : '');
      setMenuPath(item ? item.path : '');
      setMenuOrder(item ? item.order : menus.length + 1);
      setMenuPosition(item ? item.position : 'header');
    }
  };

  // --- SAVE / CRUD DISPATCHERS ---
  const handleSaveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (showFormModal === 'service') {
        const payload: any = {
          title: sTitle,
          slug: sSlug || sTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
          category: sCat,
          description: sDesc,
          features: sFeats.split(',').map(f => f.trim()),
          price_starting: Number(sPrice),
          image_url: sImg,
          status: sStatus,
          regional_prices: sRegionalPrices
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.saveService(payload);
        
        if (selectedItem) {
          setServices(services.map(s => s.id === selectedItem.id ? saved : s));
          triggerToast('Service details updated.');
        } else {
          setServices([saved, ...services]);
          triggerToast('Service added to system directories.');
        }
      } else if (showFormModal === 'portfolio') {
        const payload: any = {
          title: pTitle,
          slug: pSlug || pTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
          description: pDesc,
          category: pCat,
          technologies: pTech.split(',').map(t => t.trim()),
          image_urls: pImgs.split(',').map(i => i.trim()),
          live_url: pLive,
          github_url: pGit,
          featured: pFeat
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.savePortfolioItem(payload);

        if (selectedItem) {
          setPortfolio(portfolio.map(p => p.id === selectedItem.id ? saved : p));
          triggerToast('Portfolio item updated successfully.');
        } else {
          setPortfolio([saved, ...portfolio]);
          triggerToast('Portfolio item published.');
        }
      } else if (showFormModal === 'blog') {
        const payload: any = {
          title: bTitle,
          slug: bSlug || bTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
          content: bContent,
          featured_image: bImg,
          category: bCat,
          tags: bTags.split(',').map(t => t.trim()),
          seo_title: bSeoTitle,
          seo_description: bSeoDesc,
          status: bStatus
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.saveBlogPost(payload);

        if (selectedItem) {
          setBlogs(blogs.map(b => b.id === selectedItem.id ? saved : b));
          triggerToast('Blog post updated.');
        } else {
          setBlogs([saved, ...blogs]);
          triggerToast('Blog post created.');
        }
      } else if (showFormModal === 'course') {
        const payload: any = {
          title: cTitle,
          slug: cSlug || cTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
          category: cCat,
          description: cDesc,
          thumbnail_url: cThumb,
          price: Number(cPrice),
          duration: cDur,
          video_url: cVid,
          notes_url: cNotes,
          regional_prices: cRegionalPrices
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.saveCourse(payload);

        if (selectedItem) {
          setCourses(courses.map(c => c.id === selectedItem.id ? saved : c));
          triggerToast('Course modules synchronized.');
        } else {
          setCourses([saved, ...courses]);
          triggerToast('Course added to Academy database.');
        }
      } else if (showFormModal === 'resource') {
        const payload: any = {
          title: rTitle,
          description: rDesc,
          file_type: rType,
          file_url: rUrl,
          category: rCat
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.saveResource(payload);

        if (selectedItem) {
          setResources(resources.map(r => r.id === selectedItem.id ? saved : r));
          triggerToast('Asset details revised.');
        } else {
          setResources([saved, ...resources]);
          triggerToast('Resource asset uploaded successfully.');
        }
      } else if (showFormModal === 'testimonial') {
        const payload: any = {
          name: tName,
          designation: tDesig,
          company: tComp,
          country: tCoun,
          review: tRev,
          rating: Number(tRate),
          photo_url: tPhoto
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.saveTestimonial(payload);

        if (selectedItem) {
          setTestimonials(testimonials.map(t => t.id === selectedItem.id ? saved : t));
          triggerToast('Testimonial record updated.');
        } else {
          setTestimonials([saved, ...testimonials]);
          triggerToast('Testimonial record registered.');
        }
      } else if (showFormModal === 'reply_enquiry') {
        const saved = await dbService.saveEnquiryReply(selectedItem.id, eqReply, eqStatus);
        setEnquiries(enquiries.map(eq => eq.id === selectedItem.id ? saved : eq));
        triggerToast('Enquiry reply compiled and saved.');
      } else if (showFormModal === 'page') {
        const payload: any = {
          title: pageTitle,
          slug: pageSlug || pageTitle.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, ''),
          seo_title: pageSeoTitle,
          seo_description: pageSeoDesc,
          content: pageContent,
          is_custom: pageIsCustom
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.savePage(payload);

        if (selectedItem) {
          setPages(pages.map(p => p.id === selectedItem.id ? saved : p));
          triggerToast('Page details updated successfully.');
        } else {
          setPages([saved, ...pages]);
          triggerToast('Dynamic custom page published successfully.');
        }
      } else if (showFormModal === 'menu') {
        const payload: any = {
          name: menuName,
          path: menuPath,
          order: Number(menuOrder),
          position: menuPosition
        };
        if (selectedItem) payload.id = selectedItem.id;
        const saved = await dbService.saveMenuItem(payload);

        if (selectedItem) {
          setMenus(menus.map(m => m.id === selectedItem.id ? saved : m));
          triggerToast('Menu item updated.');
        } else {
          setMenus([...menus, saved].sort((a, b) => a.order - b.order));
          triggerToast('Menu item registered.');
        }
      }

      setShowFormModal(null);
    } catch (err) {
      console.error(err);
      alert('Error saving record. Check console logs.');
    }
  };

  // --- SAVE GLOBAL SETTINGS ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: AppSettings = {
        website_name: setWebName,
        logo_url: setLogo,
        favicon_url: setFav,
        email: setEmail,
        phone: setPhone,
        address: setAddr,
        whatsapp: setWhatsApp,
        smtp_host: setSmtpHost,
        smtp_port: Number(setSmtpPort),
        smtp_user: setSmtpUser,
        smtp_pass: setSmtpPass,
        seo_meta_title: setSeoTitle,
        seo_meta_description: setSeoDesc,
        facebook: setFacebook,
        twitter: setTwitter,
        linkedin: setLinkedin,
        github: setGithub,
        google_analytics_id: setGaId
      };
      await dbService.saveSettings(payload);
      setSettings(payload);
      triggerToast('System settings written successfully.');
    } catch (err) {
      console.error(err);
      alert('Error writing settings.');
    }
  };

  const handleUpdateRole = async (userId: string, role: UserProfile['role']) => {
    try {
      await dbService.updateUserRole(userId, role);
      setAllUsers(allUsers.map(u => u.id === userId ? { ...u, role } : u));
      triggerToast(`User role set to ${role}.`);
    } catch (err) {
      console.error(err);
    }
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center space-y-4">
        <div className="w-8 h-8 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
        <span className="text-xs text-slate-500 font-mono tracking-widest uppercase">Initializing terminal session...</span>
      </div>
    );
  }

  const role = currentUser?.role || 'Customer';
  const isAdminOrEditor = role === 'Admin' || role === 'Editor';

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      
      {/* 1. SIDEBAR GRID NAVIGATION */}
      <aside className="w-64 bg-slate-950 border-r border-slate-900 shrink-0 hidden lg:flex flex-col justify-between p-5">
        
        <div className="space-y-6">
          {/* Studio Brand */}
          <div className="flex items-center space-x-2.5 pb-4 border-b border-slate-900">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-black tracking-wider text-white uppercase block">CODEMANAIC</span>
              <span className="text-[9px] font-bold text-indigo-400 tracking-widest uppercase block -mt-1">DASHBOARD</span>
            </div>
          </div>

          {/* User badge */}
          <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-2xl flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-indigo-500/40 flex items-center justify-center text-xs font-bold uppercase text-indigo-300">
              {currentUser?.full_name.substring(0, 2)}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-white block truncate">{currentUser?.full_name}</span>
              <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">{currentUser?.role}</span>
            </div>
          </div>

          {/* Nav menu links */}
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard Core</span>
            </button>

            {/* Editor elements */}
            {isAdminOrEditor && (
              <>
                <button
                  onClick={() => setActiveTab('services')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'services' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Code className="w-4 h-4" />
                  <span>Services Module</span>
                </button>
                <button
                  onClick={() => setActiveTab('portfolio')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'portfolio' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Portfolio Module</span>
                </button>
                <button
                  onClick={() => setActiveTab('blogs')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'blogs' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Blog Module</span>
                </button>
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'courses' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Course Module</span>
                </button>
                <button
                  onClick={() => setActiveTab('resources')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'resources' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  <span>Downloads Module</span>
                </button>
                <button
                  onClick={() => setActiveTab('testimonials')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'testimonials' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Star className="w-4 h-4" />
                  <span>Testimonial Module</span>
                </button>
              </>
            )}

            {/* Custom Student enquiries list */}
            {!isAdminOrEditor && (
              <>
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all ${
                    activeTab === 'courses' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Enrolled Courses</span>
                </button>
                <button
                  onClick={() => setActiveTab('resources')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all ${
                    activeTab === 'resources' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Download className="w-4 h-4" />
                  <span>Course Material</span>
                </button>
              </>
            )}

            {/* Admin only tabs */}
            {role === 'Admin' && (
              <>
                <button
                  onClick={() => setActiveTab('enquiries')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'enquiries' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  <span>Enquiries Inbox</span>
                </button>
                <button
                  onClick={() => setActiveTab('pages')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'pages' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Pages Manager</span>
                </button>
                <button
                  onClick={() => setActiveTab('menus')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'menus' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Menu className="w-4 h-4" />
                  <span>Menus Manager</span>
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'users' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Users Directory</span>
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'settings' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  <span>Site Configuration</span>
                </button>
              </>
            )}

          </nav>
        </div>

        {/* Logout bottom pin */}
        <div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-rose-300 hover:bg-rose-950/20 rounded-xl transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Terminate Session</span>
          </button>
        </div>

      </aside>

      {/* 2. MAIN PANEL WRAPPER */}
      <main className="flex-grow p-6 md:p-8 max-h-screen overflow-y-auto">
        
        {/* Toast success notifier */}
        {toastMsg && (
          <div className="fixed top-6 right-6 z-50 bg-emerald-950 border border-emerald-900 text-emerald-400 px-4.5 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 animate-scale-in">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="text-xs font-bold">{toastMsg}</span>
          </div>
        )}

        {/* Dashboard Title & Mobile Hamburger alert */}
        <header className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b border-slate-900 mb-8 gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wide">
              {activeTab === 'analytics' && 'Operational Command Analytics'}
              {activeTab === 'services' && 'Services Configuration Module'}
              {activeTab === 'portfolio' && 'Portfolio Publications manager'}
              {activeTab === 'blogs' && 'Syllabus/Blog authoring Terminal'}
              {activeTab === 'courses' && 'Academy Syllabus configurations'}
              {activeTab === 'resources' && 'File Asset repositories'}
              {activeTab === 'enquiries' && 'Enquiries consultation inbox'}
              {activeTab === 'pages' && 'Web Pages Management Module'}
              {activeTab === 'menus' && 'Navigation Menus Customizer'}
              {activeTab === 'testimonials' && 'Testimonials reviews registers'}
              {activeTab === 'users' && 'System Users access control directory'}
              {activeTab === 'settings' && 'Global Site Settings'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">Manage, update, and review live site files and variables.</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigate('/')}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 rounded-lg text-xs font-bold text-slate-300"
            >
              Public Website
            </button>
            <button
              onClick={handleLogout}
              className="lg:hidden p-1.5 bg-rose-950/20 text-rose-300 border border-rose-900 rounded-lg"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Mobile menu indicators */}
        <div className="lg:hidden flex items-center space-x-1 overflow-x-auto pb-4 scrollbar-none border-b border-slate-900 mb-6">
          <button onClick={() => setActiveTab('analytics')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'analytics' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Core</button>
          {isAdminOrEditor && (
            <>
              <button onClick={() => setActiveTab('services')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'services' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Services</button>
              <button onClick={() => setActiveTab('portfolio')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'portfolio' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Portfolio</button>
              <button onClick={() => setActiveTab('blogs')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'blogs' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Blogs</button>
              <button onClick={() => setActiveTab('courses')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'courses' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Courses</button>
              <button onClick={() => setActiveTab('resources')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'resources' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Downloads</button>
            </>
          )}
          {role === 'Admin' && (
            <>
              <button onClick={() => setActiveTab('enquiries')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'enquiries' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Enquiries</button>
              <button onClick={() => setActiveTab('pages')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'pages' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Pages</button>
              <button onClick={() => setActiveTab('menus')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'menus' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Menus</button>
              <button onClick={() => setActiveTab('users')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'users' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Users</button>
              <button onClick={() => setActiveTab('settings')} className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold shrink-0 ${activeTab === 'settings' ? 'bg-indigo-600' : 'bg-slate-900 text-slate-400'}`}>Settings</button>
            </>
          )}
        </div>


        {/* ===================================================================
           A. COMMAND ANALYTICS OVERVIEW VIEW
           =================================================================== */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-slate-900/30 border border-slate-900 p-6 rounded-2xl flex items-center space-x-4">
                <div className="p-3 bg-blue-950 text-blue-400 rounded-xl border border-blue-900">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">TOTAL ACTIVE USERS</span>
                  <span className="text-xl font-extrabold text-white block">{allUsers.length}</span>
                </div>
              </div>

              <div className="bg-slate-900/30 border border-slate-900 p-6 rounded-2xl flex items-center space-x-4">
                <div className="p-3 bg-indigo-950 text-indigo-400 rounded-xl border border-indigo-900">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">ACTIVE SERVICES</span>
                  <span className="text-xl font-extrabold text-white block">{services.length}</span>
                </div>
              </div>

              <div className="bg-slate-900/30 border border-slate-900 p-6 rounded-2xl flex items-center space-x-4">
                <div className="p-3 bg-purple-950 text-purple-400 rounded-xl border border-purple-900">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">PUBLISHED BLOGS</span>
                  <span className="text-xl font-extrabold text-white block">{blogs.length}</span>
                </div>
              </div>

              <div className="bg-slate-900/30 border border-slate-900 p-6 rounded-2xl flex items-center space-x-4">
                <div className="p-3 bg-emerald-950 text-emerald-400 rounded-xl border border-emerald-900">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">ENQUIRIES INBOX</span>
                  <span className="text-xl font-extrabold text-white block">{enquiries.length}</span>
                </div>
              </div>

            </div>

            {/* Quick action shortcuts & Recent activity block */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="lg:col-span-2 bg-slate-900/30 border border-slate-900 p-6 rounded-2xl space-y-4">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Historical Activity Logs</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3.5 p-3 hover:bg-slate-900/50 rounded-xl border border-slate-900/30">
                    <Clock className="w-4 h-4 text-slate-500 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-slate-300 font-bold">System Database seeded:</span> Preloaded 16 core services packages, 4 portfolio entries, 3 academy courses, and templates cleanly.
                    </div>
                  </div>
                  <div className="flex items-start space-x-3.5 p-3 hover:bg-slate-900/50 rounded-xl border border-slate-900/30">
                    <UserCheck className="w-4 h-4 text-emerald-400 mt-0.5" />
                    <div className="text-xs">
                      <span className="text-slate-300 font-bold">Client session mapped:</span> Authenticated {currentUser?.full_name} under role <span className="text-indigo-400 font-bold">{currentUser?.role}</span> safely.
                    </div>
                  </div>
                </div>
              </div>

              {/* Developer system status helper */}
              <div className="bg-slate-950 border border-slate-900 p-6 rounded-2xl space-y-4 bg-gradient-to-tr from-slate-950 to-indigo-950/20">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">System Diagnostics</span>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Database Connector:</span>
                    <span className="text-indigo-400 font-mono text-[10px] font-bold">LOCAL_SIMULATION</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">SMTP Server Status:</span>
                    <span className="text-slate-400 font-mono text-[10px] font-bold">SMTP_IDLE</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Storage Buckets:</span>
                    <span className="text-emerald-400 font-mono text-[10px] font-bold">OPERATIONAL</span>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('settings')}
                    className="w-full text-center py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-xs font-bold"
                  >
                    Site Configurations
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}


        {/* ===================================================================
           B. SERVICES MANAGEMENT MODULE (CRUD)
           =================================================================== */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  placeholder="Filter services..."
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs"
                />
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
              </div>
              <button
                onClick={() => handleOpenFormModal('service')}
                className="w-full sm:w-auto flex items-center justify-center space-x-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Service</span>
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {services
                    .filter(s => s.title.toLowerCase().includes(tableSearch.toLowerCase()))
                    .map((s) => (
                      <tr key={s.id} className="hover:bg-slate-900/10">
                        <td className="p-4 font-bold text-white">{s.title}</td>
                        <td className="p-4 text-slate-400">{s.category}</td>
                        <td className="p-4 text-slate-300">${s.price_starting}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            s.status === 'active' ? 'bg-emerald-950 text-emerald-400' : 'bg-slate-900 text-slate-500'
                          }`}>
                            {s.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1.5">
                          <button
                            onClick={() => handleOpenFormModal('service', s)}
                            className="p-1 text-slate-400 hover:text-white"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleItemDelete('service', s.id)}
                            className="p-1 text-rose-500 hover:text-rose-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ===================================================================
           C. PORTFOLIO MANAGEMENT MODULE (CRUD)
           =================================================================== */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  placeholder="Filter portfolio..."
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs"
                />
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
              </div>
              <button
                onClick={() => handleOpenFormModal('portfolio')}
                className="w-full sm:w-auto flex items-center justify-center space-x-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Portfolio Item</span>
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Project Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Technologies</th>
                    <th className="p-4">Featured</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {portfolio
                    .filter(p => p.title.toLowerCase().includes(tableSearch.toLowerCase()))
                    .map((item) => (
                      <tr key={item.id} className="hover:bg-slate-900/10">
                        <td className="p-4 font-bold text-white">{item.title}</td>
                        <td className="p-4 text-slate-400">{item.category}</td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            {item.technologies.slice(0, 3).map((t, idx) => (
                              <span key={idx} className="bg-slate-900 border border-slate-800 text-[9px] px-1.5 rounded text-slate-300">{t}</span>
                            ))}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${item.featured ? 'bg-indigo-950 text-indigo-400' : 'bg-slate-900 text-slate-500'}`}>
                            {item.featured ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1.5">
                          <button onClick={() => handleOpenFormModal('portfolio', item)} className="p-1 text-slate-400 hover:text-white">
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => handleItemDelete('portfolio', item.id)} className="p-1 text-rose-500 hover:text-rose-400">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ===================================================================
           D. BLOG MANAGEMENT MODULE (CRUD)
           =================================================================== */}
        {activeTab === 'blogs' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  placeholder="Filter blogs..."
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs"
                />
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
              </div>
              <button
                onClick={() => handleOpenFormModal('blog')}
                className="w-full sm:w-auto flex items-center justify-center space-x-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Blog Post</span>
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Engagement</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {blogs
                    .filter(b => b.title.toLowerCase().includes(tableSearch.toLowerCase()))
                    .map((b) => (
                      <tr key={b.id} className="hover:bg-slate-900/10">
                        <td className="p-4 font-bold text-white max-w-xs truncate">{b.title}</td>
                        <td className="p-4 text-slate-400">{b.category}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            b.status === 'published' ? 'bg-emerald-950 text-emerald-400' : 'bg-amber-950 text-amber-400'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="p-4 text-slate-300 font-mono text-[10px]">{b.likes_count || 0} Likes</td>
                        <td className="p-4 text-right space-x-1.5">
                          <button onClick={() => handleOpenFormModal('blog', b)} className="p-1 text-slate-400 hover:text-white">
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => handleItemDelete('blog', b.id)} className="p-1 text-rose-500 hover:text-rose-400">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ===================================================================
           E. COURSE ACADEMY MANAGEMENT MODULE (CRUD)
           =================================================================== */}
        {activeTab === 'courses' && (
          <div className="space-y-6 animate-fade-in">
            {isAdminOrEditor ? (
              <>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="relative w-full sm:w-72">
                    <input
                      type="text"
                      placeholder="Filter syllabus..."
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs"
                    />
                    <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  </div>
                  <button
                    onClick={() => handleOpenFormModal('course')}
                    className="w-full sm:w-auto flex items-center justify-center space-x-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Course Syllabus</span>
                  </button>
                </div>

                <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-4">Title</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Duration</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900">
                      {courses
                        .filter(c => c.title.toLowerCase().includes(tableSearch.toLowerCase()))
                        .map((c) => (
                          <tr key={c.id} className="hover:bg-slate-900/10">
                            <td className="p-4 font-bold text-white">{c.title}</td>
                            <td className="p-4 text-slate-400">{c.category}</td>
                            <td className="p-4 text-slate-300">${c.price}</td>
                            <td className="p-4 text-slate-400">{c.duration}</td>
                            <td className="p-4 text-right space-x-1.5">
                              <button onClick={() => handleOpenFormModal('course', c)} className="p-1 text-slate-400 hover:text-white">
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button onClick={() => handleItemDelete('course', c.id)} className="p-1 text-rose-500 hover:text-rose-400">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              // Client Student Course list view
              <div className="space-y-6">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">YOUR ENROLLED MATRICES</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.slice(0, 2).map((c) => (
                    <div key={c.id} className="bg-slate-950 border border-slate-900 p-6 rounded-2xl space-y-4">
                      <div className="flex items-center space-x-3 pb-3 border-b border-slate-900">
                        <div className="p-2 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded-xl">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white">{c.title}</h3>
                          <p className="text-[10px] text-slate-500">Syllabus Class active</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Class Resources</span>
                        <div className="grid grid-cols-2 gap-2">
                          <button onClick={() => alert('Launching video interface...')} className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 rounded-lg text-[10px] font-bold text-indigo-400 text-center">Video Portal</button>
                          <a href={c.notes_url || '#'} className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 rounded-lg text-[10px] font-bold text-slate-300 text-center block">Syllabus PDF</a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}


        {/* ===================================================================
           F. DOWNLOADS / RESOURCES MODULE (CRUD)
           =================================================================== */}
        {activeTab === 'resources' && (
          <div className="space-y-6 animate-fade-in">
            {isAdminOrEditor ? (
              <>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="relative w-full sm:w-72">
                    <input
                      type="text"
                      placeholder="Filter resources..."
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs"
                    />
                    <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  </div>
                  <button
                    onClick={() => handleOpenFormModal('resource')}
                    className="w-full sm:w-auto flex items-center justify-center space-x-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Upload Resource Asset</span>
                  </button>
                </div>

                <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-4">Asset Title</th>
                        <th className="p-4">Type</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Download Count</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900">
                      {resources
                        .filter(r => r.title.toLowerCase().includes(tableSearch.toLowerCase()))
                        .map((res) => (
                          <tr key={res.id} className="hover:bg-slate-900/10">
                            <td className="p-4 font-bold text-white">{res.title}</td>
                            <td className="p-4">
                              <span className="font-mono text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-400">{res.file_type}</span>
                            </td>
                            <td className="p-4 text-slate-400">{res.category}</td>
                            <td className="p-4 text-slate-300 font-mono text-[10px]">{res.download_count} Hits</td>
                            <td className="p-4 text-right space-x-1.5">
                              <button onClick={() => handleOpenFormModal('resource', res)} className="p-1 text-slate-400 hover:text-white">
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button onClick={() => handleItemDelete('resource', res.id)} className="p-1 text-rose-500 hover:text-rose-400">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              // Client Student Free Notes view
              <div className="space-y-6">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">FREE NOTES DOWNLOAD DIRECTORY</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resources.map((res) => (
                    <div key={res.id} className="bg-slate-950 border border-slate-900 p-5 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center space-x-3 min-w-0">
                        <FileText className="w-5 h-5 text-indigo-400 shrink-0" />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-white truncate">{res.title}</h4>
                          <span className="text-[9px] text-slate-500 uppercase font-mono">{res.file_type} file</span>
                        </div>
                      </div>
                      <a
                        href={res.file_url}
                        className="p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}


        {/* ===================================================================
           G. TESTIMONIALS MANAGEMENT MODULE (CRUD)
           =================================================================== */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  placeholder="Filter reviews..."
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs"
                />
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
              </div>
              <button
                onClick={() => handleOpenFormModal('testimonial')}
                className="w-full sm:w-auto flex items-center justify-center space-x-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Review Log</span>
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Client Name</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Country</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {testimonials
                    .filter(t => t.name.toLowerCase().includes(tableSearch.toLowerCase()))
                    .map((t) => (
                      <tr key={t.id} className="hover:bg-slate-900/10">
                        <td className="p-4 font-bold text-white">{t.name}</td>
                        <td className="p-4 text-slate-400">{t.company || 'Independent'}</td>
                        <td className="p-4 text-slate-400">{t.country}</td>
                        <td className="p-4">
                          <div className="flex items-center space-x-0.5">
                            {Array.from({ length: t.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                        </td>
                        <td className="p-4 text-right space-x-1.5">
                          <button onClick={() => handleOpenFormModal('testimonial', t)} className="p-1 text-slate-400 hover:text-white">
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => handleItemDelete('testimonial', t.id)} className="p-1 text-rose-500 hover:text-rose-400">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ===================================================================
           H. ENQUIRIES CONSULTATION INBOX
           =================================================================== */}
        {activeTab === 'enquiries' && role === 'Admin' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Sender Name</th>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Created Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {enquiries.map((eq) => (
                    <tr key={eq.id} className="hover:bg-slate-900/10">
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-white">{eq.name}</span>
                          <span className="text-[10px] text-slate-500">{eq.email}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-300 max-w-xs truncate">{eq.subject}</td>
                      <td className="p-4 text-slate-400 font-mono text-[10px]">{new Date(eq.created_at).toLocaleDateString()}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          eq.status === 'replied' ? 'bg-emerald-950 text-emerald-400' : 'bg-amber-950 text-amber-400'
                        }`}>
                          {eq.status}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-1.5">
                        <button
                          onClick={() => handleOpenFormModal('reply_enquiry', eq)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-indigo-400 font-bold rounded-lg cursor-pointer"
                        >
                          {eq.status === 'replied' ? 'Review Reply' : 'Formulate Reply'}
                        </button>
                        <button onClick={() => handleItemDelete('enquiry', eq.id)} className="p-1 text-rose-500 hover:text-rose-400">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ===================================================================
           I. ROLE-BASED USERS DIRECTORY
           =================================================================== */}
        {activeTab === 'users' && role === 'Admin' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Full Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role Assigned</th>
                    <th className="p-4 text-right">Access Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {allUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-900/10">
                      <td className="p-4 font-bold text-white">{user.full_name}</td>
                      <td className="p-4 text-slate-400 font-mono text-[11px]">{user.email}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          user.role === 'Admin' ? 'bg-red-950 text-red-400' :
                          user.role === 'Editor' ? 'bg-purple-950 text-purple-400' : 'bg-slate-900 text-slate-500'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <select
                          value={user.role}
                          onChange={(e) => handleUpdateRole(user.id, e.target.value as any)}
                          className="bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-bold uppercase p-1.5 focus:outline-none"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Editor">Editor</option>
                          <option value="Student">Student</option>
                          <option value="Customer">Customer</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ===================================================================
           J. APP SYSTEM GLOBAL SETTINGS PAGE
           =================================================================== */}
        {activeTab === 'settings' && role === 'Admin' && settings && (
          <form onSubmit={handleSaveSettings} className="space-y-8 animate-fade-in max-w-4xl">
            
            {/* Website information metadata */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 space-y-4 shadow-xl">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block border-b border-slate-900 pb-2">Website & Metadata Information</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Website Name</label>
                  <input type="text" value={setWebName} onChange={(e) => setSetWebName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Logo URL path</label>
                  <input type="text" value={setLogo} onChange={(e) => setSetLogo(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
              </div>
            </div>

            {/* Contact details */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 space-y-4 shadow-xl">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block border-b border-slate-900 pb-2">Contact Details & WhatsApp Channels</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Contact Email</label>
                  <input type="email" value={setEmail} onChange={(e) => setSetEmail(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">WhatsApp phone (digits only)</label>
                  <input type="text" value={setWhatsApp} onChange={(e) => setSetWhatsApp(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
              </div>
            </div>

            {/* SMTP mail traps */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 space-y-4 shadow-xl">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block border-b border-slate-900 pb-2">SMTP Mailer Settings</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Host</label>
                  <input type="text" value={setSmtpHost} onChange={(e) => setSetSmtpHost(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Port</label>
                  <input type="number" value={setSmtpPort} onChange={(e) => setSetSmtpPort(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Username ID</label>
                  <input type="text" value={setSmtpUser} onChange={(e) => setSetSmtpUser(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg"
            >
              Write Settings Profile
            </button>

          </form>
        )}


        {/* ===================================================================
           K. PAGES MANAGER TAB (NEW)
           =================================================================== */}
        {activeTab === 'pages' && role === 'Admin' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-md font-bold text-white uppercase tracking-wider">Site Pages Matrix</h3>
                <p className="text-[11px] text-slate-500">Configure core metadata, modify HTML page content blocks, and create custom subpages dynamically.</p>
              </div>
              <button
                onClick={() => handleOpenFormModal('page', null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Custom Page</span>
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Page Title</th>
                    <th className="p-4">Route Path / Slug</th>
                    <th className="p-4">SEO Header Title</th>
                    <th className="p-4">Type</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {pages.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-900/10">
                      <td className="p-4">
                        <div className="font-bold text-white flex items-center space-x-2">
                          <FileText className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{p.title}</span>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-[11px] text-slate-400">
                        {p.is_custom ? `/p/${p.slug}` : `/${p.slug}`}
                      </td>
                      <td className="p-4 text-slate-300 max-w-xs truncate">
                        {p.seo_title || 'N/A'}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          p.is_custom ? 'bg-indigo-950/80 border border-indigo-900 text-indigo-400' : 'bg-slate-900 border border-slate-800 text-slate-500'
                        }`}>
                          {p.is_custom ? 'Custom Dynamic' : 'System Core'}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenFormModal('page', p)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-indigo-400 font-bold rounded-lg cursor-pointer"
                        >
                          Modify Page
                        </button>
                        {p.is_custom && (
                          <button
                            onClick={() => handleItemDelete('page', p.id)}
                            className="p-1 text-rose-500 hover:text-rose-400 inline-block align-middle"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* ===================================================================
           L. MENUS MANAGER TAB (NEW)
           =================================================================== */}
        {activeTab === 'menus' && role === 'Admin' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-md font-bold text-white uppercase tracking-wider">Navigation Menus Layouts</h3>
                <p className="text-[11px] text-slate-500">Edit and update active links on both Header Navbars and Footer directories.</p>
              </div>
              <button
                onClick={() => handleOpenFormModal('menu', null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center space-x-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Navigation Link</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Header Links Panel */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block border-b border-slate-900 pb-2">Header Menu Items (Top Navigation)</span>
                <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-3">Order</th>
                        <th className="p-3">Link Name</th>
                        <th className="p-3">Destination Path</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900">
                      {menus.filter(m => m.position === 'header').sort((a, b) => a.order - b.order).map((m) => (
                        <tr key={m.id} className="hover:bg-slate-900/10">
                          <td className="p-3 font-mono text-slate-500">{m.order}</td>
                          <td className="p-3 font-bold text-white">{m.name}</td>
                          <td className="p-3 font-mono text-[10px] text-indigo-400">{m.path}</td>
                          <td className="p-3 text-right space-x-2">
                            <button
                              onClick={() => handleOpenFormModal('menu', m)}
                              className="px-2 py-0.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-indigo-400 font-bold rounded cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleItemDelete('menu', m.id)}
                              className="p-1 text-rose-500 hover:text-rose-400 inline-block align-middle"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footer Links Panel */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block border-b border-slate-900 pb-2">Footer Menu Directory Links</span>
                <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-900/60 border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-3">Order</th>
                        <th className="p-3">Link Name</th>
                        <th className="p-3">Destination Path</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900">
                      {menus.filter(m => m.position === 'footer').sort((a, b) => a.order - b.order).map((m) => (
                        <tr key={m.id} className="hover:bg-slate-900/10">
                          <td className="p-3 font-mono text-slate-500">{m.order}</td>
                          <td className="p-3 font-bold text-white">{m.name}</td>
                          <td className="p-3 font-mono text-[10px] text-indigo-400">{m.path}</td>
                          <td className="p-3 text-right space-x-2">
                            <button
                              onClick={() => handleOpenFormModal('menu', m)}
                              className="px-2 py-0.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-indigo-400 font-bold rounded cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleItemDelete('menu', m.id)}
                              className="p-1 text-rose-500 hover:text-rose-400 inline-block align-middle"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        )}


        {/* ===================================================================
           CRUD FORM OVERLAY MODALS ENGINES (MODULAR)
           =================================================================== */}
        {showFormModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="bg-slate-950 border border-slate-850 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 relative animate-scale-in space-y-4">
              
              {/* Close Pin */}
              <button
                onClick={() => setShowFormModal(null)}
                className="absolute top-4 right-4 p-1.5 bg-slate-900 border border-slate-800 hover:border-slate-750 text-slate-400 hover:text-white rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="border-b border-slate-900 pb-3 flex items-center space-x-2">
                <div className="p-2 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded-xl">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-md font-bold text-white uppercase">
                  {selectedItem ? 'Edit Existing Record' : 'Create New Record'}
                </h3>
              </div>

              <form onSubmit={handleSaveSubmit} className="space-y-4.5">
                
                {/* 1. Services Form */}
                {showFormModal === 'service' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Service Title</label>
                        <input required type="text" value={sTitle} onChange={(e) => setSTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Unique Slug</label>
                        <input type="text" value={sSlug} onChange={(e) => setSSlug(e.target.value)} placeholder="e.g. custom-software" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Category Group</label>
                        <input type="text" value={sCat} onChange={(e) => setSCat(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Starting Price ($)</label>
                        <input type="number" value={sPrice} onChange={(e) => setSPrice(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">General Description</label>
                      <textarea required rows={3} value={sDesc} onChange={(e) => setSDesc(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white resize-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Features list (separated by comma)</label>
                      <input type="text" value={sFeats} onChange={(e) => setSFeats(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Status</label>
                        <select value={sStatus} onChange={(e) => setSStatus(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white">
                          <option value="active">Active</option>
                          <option value="draft">Draft</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Image Stock URL</label>
                        <input type="text" value={sImg} onChange={(e) => setSImg(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>

                    {/* Regional Price Overrides */}
                    <div id="service-regional-pricing-section" className="border border-slate-800 rounded-xl p-3 bg-slate-950/60 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Custom Regional Pricing (Overrides)</label>
                        <span className="text-[9px] text-slate-500 font-medium">Empty value defaults to auto-converted rate</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇮🇳</span> INR (₹)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={sRegionalPrices['INR'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setSRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['INR'];
                                else next['INR'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇪🇺</span> EUR (€)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={sRegionalPrices['EUR'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setSRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['EUR'];
                                else next['EUR'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇬🇧</span> GBP (£)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={sRegionalPrices['GBP'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setSRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['GBP'];
                                else next['GBP'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇨🇦</span> CAD (C$)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={sRegionalPrices['CAD'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setSRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['CAD'];
                                else next['CAD'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇦🇺</span> AUD (A$)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={sRegionalPrices['AUD'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setSRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['AUD'];
                                else next['AUD'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇦🇪</span> AED (Dh)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={sRegionalPrices['AED'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setSRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['AED'];
                                else next['AED'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Portfolio Form */}
                {showFormModal === 'portfolio' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Project Title</label>
                        <input required type="text" value={pTitle} onChange={(e) => setPTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Unique Slug</label>
                        <input type="text" value={pSlug} onChange={(e) => setPSlug(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Category Segment</label>
                        <select value={pCat} onChange={(e) => setPCat(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white">
                          <option value="Website">Website</option>
                          <option value="Android">Android</option>
                          <option value="Software">Software</option>
                          <option value="AI">AI</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Technologies (comma-separated)</label>
                        <input type="text" value={pTech} onChange={(e) => setPTech(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                      <textarea required rows={3} value={pDesc} onChange={(e) => setPDesc(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Live URL</label>
                        <input type="text" value={pLive} onChange={(e) => setPLive(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">GitHub Repo URL</label>
                        <input type="text" value={pGit} onChange={(e) => setPGit(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Image list (separated by comma)</label>
                        <input type="text" value={pImgs} onChange={(e) => setPImgs(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="pt-6 flex items-center space-x-2">
                        <input type="checkbox" id="pFeat" checked={pFeat} onChange={(e) => setPFeat(e.target.checked)} className="w-4 h-4 bg-slate-900 border border-slate-800" />
                        <label htmlFor="pFeat" className="text-xs text-slate-300 font-bold uppercase cursor-pointer">Feature on landing page</label>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Blog Form */}
                {showFormModal === 'blog' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">SEO / Blog Title</label>
                        <input required type="text" value={bTitle} onChange={(e) => setBTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Slug path</label>
                        <input type="text" value={bSlug} onChange={(e) => setBSlug(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">HTML Body Content (Rich-text Sim)</label>
                      <textarea required rows={5} value={bContent} onChange={(e) => setBContent(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs font-mono text-indigo-200 resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Status</label>
                        <select value={bStatus} onChange={(e) => setBStatus(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white">
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Featured Image URL</label>
                        <input type="text" value={bImg} onChange={(e) => setBImg(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Course Form */}
                {showFormModal === 'course' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Course Name</label>
                        <input required type="text" value={cTitle} onChange={(e) => setCTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Class Slug</label>
                        <input type="text" value={cSlug} onChange={(e) => setCSlug(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Duration Description</label>
                        <input type="text" value={cDur} onChange={(e) => setCDur(e.target.value)} placeholder="e.g. 8 Weeks" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Tuition Cost ($)</label>
                        <input type="number" value={cPrice} onChange={(e) => setCPrice(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Syllabus Description</label>
                      <textarea required rows={3} value={cDesc} onChange={(e) => setCDesc(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Academy Group Segment</label>
                        <select value={cCat} onChange={(e) => setCCat(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white">
                          <option value="Programming">Programming</option>
                          <option value="Data Analytics">Data Analytics</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Thumbnail Stock URL</label>
                        <input type="text" value={cThumb} onChange={(e) => setCThumb(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>

                    {/* Regional Price Overrides */}
                    <div id="course-regional-pricing-section" className="border border-slate-800 rounded-xl p-3 bg-slate-950/60 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Custom Regional Pricing (Overrides)</label>
                        <span className="text-[9px] text-slate-500 font-medium">Empty value defaults to auto-converted rate</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇮🇳</span> INR (₹)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={cRegionalPrices['INR'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setCRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['INR'];
                                else next['INR'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇪🇺</span> EUR (€)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={cRegionalPrices['EUR'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setCRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['EUR'];
                                else next['EUR'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇬🇧</span> GBP (£)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={cRegionalPrices['GBP'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setCRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['GBP'];
                                else next['GBP'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇨🇦</span> CAD (C$)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={cRegionalPrices['CAD'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setCRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['CAD'];
                                else next['CAD'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇦🇺</span> AUD (A$)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={cRegionalPrices['AUD'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setCRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['AUD'];
                                else next['AUD'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <span>🇦🇪</span> AED (Dh)
                          </label>
                          <input
                            type="number"
                            placeholder="Auto"
                            value={cRegionalPrices['AED'] || ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : undefined;
                              setCRegionalPrices(prev => {
                                const next = { ...prev };
                                if (val === undefined) delete next['AED'];
                                else next['AED'] = val;
                                return next;
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Resources Form */}
                {showFormModal === 'resource' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Asset Name</label>
                      <input required type="text" value={rTitle} onChange={(e) => setRTitle(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">File type extension</label>
                        <select value={rType} onChange={(e) => setRType(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white">
                          <option value="PDF">PDF</option>
                          <option value="ZIP">ZIP</option>
                          <option value="Template">Template</option>
                          <option value="Image">Image</option>
                          <option value="Video">Video</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Category Tag</label>
                        <input type="text" value={rCat} onChange={(e) => setRCat(e.target.value)} placeholder="e.g. Free Notes" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Resource Description</label>
                      <textarea rows={2} value={rDesc} onChange={(e) => setRDesc(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white resize-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Direct File download URL</label>
                      <input type="text" value={rUrl} onChange={(e) => setRUrl(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                    </div>
                  </div>
                )}

                {/* 6. Testimonials Form */}
                {showFormModal === 'testimonial' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Reviewer Name</label>
                        <input required type="text" value={tName} onChange={(e) => setTName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Designation / Role</label>
                        <input type="text" value={tDesig} onChange={(e) => setTDesig(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Company Name</label>
                        <input type="text" value={tComp} onChange={(e) => setTComp(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Country</label>
                        <input required type="text" value={tCoun} onChange={(e) => setTCoun(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Rating Star (1-5)</label>
                        <input required type="number" min={1} max={5} value={tRate} onChange={(e) => setTRate(Number(e.target.value))} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Genuine Review Statement</label>
                      <textarea required rows={3} value={tRev} onChange={(e) => setTRev(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white resize-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Avatar image URL</label>
                      <input type="text" value={tPhoto} onChange={(e) => setTPhoto(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white" />
                    </div>
                  </div>
                )}

                {/* 7. Enquiry Reply Form */}
                {showFormModal === 'reply_enquiry' && selectedItem && (
                  <div className="space-y-4">
                    <div className="p-3 bg-slate-900 border border-slate-900 rounded-xl space-y-1.5 text-xs">
                      <span className="text-[9px] font-bold text-slate-500 uppercase block">Consultation Message</span>
                      <div className="text-white font-bold">"{selectedItem.subject}"</div>
                      <p className="text-slate-400 leading-relaxed font-mono text-[11px] bg-slate-950 p-2 rounded">
                        {selectedItem.message}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Formulate Reply response</label>
                      <textarea required rows={4} value={eqReply} onChange={(e) => setEqReply(e.target.value)} placeholder="Type your corporate consultation or pricing quote response here..." className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white resize-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Status</label>
                      <select value={eqStatus} onChange={(e) => setEqStatus(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white">
                        <option value="replied">Replied (Close Ticket)</option>
                        <option value="in-progress">In-Progress (Hold Ticket)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* 8. Page Form (NEW) */}
                {showFormModal === 'page' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Page Title Name</label>
                        <input required type="text" value={pageTitle} onChange={(e) => setPageTitle(e.target.value)} placeholder="e.g. Special Offer" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:border-indigo-500 focus:outline-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Custom URL Slug</label>
                        <input
                          type="text"
                          value={pageSlug}
                          onChange={(e) => setPageSlug(e.target.value)}
                          readOnly={!pageIsCustom}
                          placeholder={pageIsCustom ? "e.g. special-offer" : "Core System Slug (Locked)"}
                          className={`w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none ${!pageIsCustom ? 'opacity-50 cursor-not-allowed' : 'focus:border-indigo-500'}`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block font-mono">SEO meta title</label>
                        <input type="text" value={pageSeoTitle} onChange={(e) => setPageSeoTitle(e.target.value)} placeholder="Search engines optimized heading" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:border-indigo-500 focus:outline-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block font-mono">SEO meta description</label>
                        <input type="text" value={pageSeoDesc} onChange={(e) => setPageSeoDesc(e.target.value)} placeholder="Search result snippet synopsis text" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:border-indigo-500 focus:outline-none" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase block">Page Markup Body (HTML Support)</label>
                      <textarea
                        required
                        rows={10}
                        value={pageContent}
                        onChange={(e) => setPageContent(e.target.value)}
                        placeholder="<h1>Title</h1><p>Type your responsive design block or HTML syntax here...</p>"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 font-mono text-[11px] text-white focus:border-indigo-500 focus:outline-none"
                      />
                      <span className="text-[9px] text-slate-500 block">Rich elements, Tailwind CSS spacing/typography classes, and grid tags are fully parsed inside the public renderer.</span>
                    </div>

                    <div className="flex items-center space-x-2 bg-slate-900/40 p-3 rounded-xl border border-slate-900/60">
                      <input
                        type="checkbox"
                        id="pageIsCustomCheck"
                        checked={pageIsCustom}
                        disabled={selectedItem && !selectedItem.is_custom}
                        onChange={(e) => setPageIsCustom(e.target.checked)}
                        className="rounded border-slate-800 text-indigo-600 focus:ring-indigo-600 bg-slate-950 h-4 w-4"
                      />
                      <label htmlFor="pageIsCustomCheck" className="text-[11px] text-slate-400 font-bold select-none cursor-pointer">
                        This is a dynamic custom-created subpage (Check this for dynamic layouts served under /p/)
                      </label>
                    </div>
                  </div>
                )}

                {/* 9. Menu Form (NEW) */}
                {showFormModal === 'menu' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Menu Link Label Name</label>
                        <input required type="text" value={menuName} onChange={(e) => setMenuName(e.target.value)} placeholder="e.g. Pricing Plan" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:border-indigo-500 focus:outline-none" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Destination Path / Router URL</label>
                        <input required type="text" value={menuPath} onChange={(e) => setMenuPath(e.target.value)} placeholder="e.g. /p/special-offer, /courses, /" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:border-indigo-500 focus:outline-none" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Placement Position</label>
                        <select value={menuPosition} onChange={(e) => setMenuPosition(e.target.value as any)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:border-indigo-500 focus:outline-none">
                          <option value="header">Header Toolbar Links (Top Bar)</option>
                          <option value="footer">Footer Directories Grid (Bottom Bar)</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Arrangement Sort Order Priority</label>
                        <input required type="number" value={menuOrder} onChange={(e) => setMenuOrder(Number(e.target.value))} placeholder="e.g. 5" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:border-indigo-500 focus:outline-none" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-900 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowFormModal(null)}
                    className="px-4.5 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900 rounded-xl text-xs font-bold text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20"
                  >
                    Commit Save
                  </button>
                </div>

              </form>

            </div>
          </div>
        )}

      </main>

    </div>
  );
}
