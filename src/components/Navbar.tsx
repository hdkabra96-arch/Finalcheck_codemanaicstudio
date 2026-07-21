/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Search, Terminal, User, Sparkles, LayoutDashboard, Globe, ChevronDown } from 'lucide-react';
import { dbService, UserProfile } from '../services/db';
import { useCurrency, SUPPORTED_CURRENCIES } from '../services/currency';
// @ts-ignore
import logoImg from '../../images.jpg';

export default function Navbar() {
  const { selectedCurrency, setCurrencyByCode } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isEducationDropdownOpen, setIsEducationDropdownOpen] = useState(false);
  const [isMobileEducationOpen, setIsMobileEducationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchResults, setSearchResults] = useState<{
    services: any[];
    blogs: any[];
    courses: any[];
    portfolio: any[];
  }>({ services: [], blogs: [], courses: [], portfolio: [] });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [logoError, setLogoError] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Sync current user profile
    const checkUser = async () => {
      const user = await dbService.getCurrentUser();
      setCurrentUser(user);
    };
    checkUser();
    
    // Add custom listener for auth-state-changes
    const interval = setInterval(checkUser, 1500);
    return () => clearInterval(interval);
  }, [location.pathname]);

  // Handle Global Search logic
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults({ services: [], blogs: [], courses: [], portfolio: [] });
      return;
    }

    const performSearch = async () => {
      const query = searchQuery.toLowerCase();
      
      const allServices = await dbService.getServices();
      const allBlogs = await dbService.getBlogs();
      const allCourses = await dbService.getCourses();
      const allPortfolio = await dbService.getPortfolio();

      const filteredServices = allServices.filter(s => 
        s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
      ).slice(0, 3);

      const filteredBlogs = allBlogs.filter(b => 
        b.title.toLowerCase().includes(query) || b.content.toLowerCase().includes(query)
      ).slice(0, 3);

      const filteredCourses = allCourses.filter(c => 
        c.title.toLowerCase().includes(query) || c.description.toLowerCase().includes(query)
      ).slice(0, 3);

      const filteredPortfolio = allPortfolio.filter(p => 
        p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      ).slice(0, 3);

      setSearchResults({
        services: filteredServices,
        blogs: filteredBlogs,
        courses: filteredCourses,
        portfolio: filteredPortfolio
      });
    };

    const delayDebounce = setTimeout(performSearch, 200);
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // Close search on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
        setIsSearchExpanded(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [menuItems, setMenuItems] = useState<{ name: string; path: string }[]>([]);

  useEffect(() => {
    const loadMenus = async () => {
      try {
        const dbMenus = await dbService.getMenus();
        const headerMenus = dbMenus.filter(m => m.position === 'header' && m.path !== '/pricing' && m.path !== '/software');
        if (headerMenus.length > 0) {
          setMenuItems(headerMenus.map(m => ({
            name: (m.name === 'Portfolio' || m.name === 'PRODUCT') ? 'Product' : m.name,
            path: m.path
          })));
        } else {
          setMenuItems([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'Services', path: '/services' },
            { name: 'Product', path: '/portfolio' },
            { name: 'Blog', path: '/blog' },
            { name: 'Courses', path: '/courses' },
            { name: 'Contact', path: '/contact' }
          ]);
        }
      } catch (err) {
        console.error('Failed to load header menus:', err);
      }
    };
    loadMenus();

    const interval = setInterval(loadMenus, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSearchResultClick = (path: string) => {
    setSearchQuery('');
    setShowSearchResults(false);
    navigate(path);
  };

  const isSearchEmpty = !searchResults.services.length && 
                        !searchResults.blogs.length && 
                        !searchResults.courses.length && 
                        !searchResults.portfolio.length;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 border-b border-slate-900 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo */}
          <Link id="navbar-logo-link" to="/" className="flex items-center space-x-2.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform overflow-hidden">
              {!logoError ? (
                <img
                  src={logoImg}
                  alt="Logo"
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <Terminal className="w-5 h-5 text-white" />
              )}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 -z-10 animate-pulse opacity-40"></div>
            </div>
            <div className="flex flex-col">
              <span id="navbar-logo-text-primary" className="text-lg font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-400 group-hover:from-indigo-100 group-hover:to-white transition-all duration-300">
                CODEMANAIC
              </span>
              <span id="navbar-logo-text-secondary" className="text-[10px] font-semibold text-blue-400 tracking-widest uppercase -mt-1 font-mono group-hover:text-indigo-400 transition-colors duration-300">
                STUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((link) => {
              const isActive = location.pathname === link.path;
              if (link.name === 'Product') {
                return (
                  <div
                    key={link.name}
                    className="relative py-2"
                    onMouseEnter={() => setIsProductDropdownOpen(true)}
                    onMouseLeave={() => setIsProductDropdownOpen(false)}
                  >
                    <button
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'text-white bg-indigo-600/10 border border-indigo-500/20'
                          : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                      }`}
                      onClick={() => navigate(link.path)}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isProductDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className={`absolute left-0 mt-1.5 w-64 rounded-xl bg-slate-950 border border-slate-900 shadow-2xl backdrop-blur-xl p-2 z-50 transition-all duration-200 origin-top-left ${
                      isProductDropdownOpen
                        ? 'opacity-100 scale-100 translate-y-0 visible'
                        : 'opacity-0 scale-95 -translate-y-2 invisible'
                    }`}>
                      <div className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest px-3 py-1.5 border-b border-slate-900/50 mb-1">
                        Product Categories
                      </div>
                      {[
                        { name: 'ALL PDF SOLUTION', path: '/product/pdf-solution' },
                        { name: 'ALL IMAGE SOLUTION', path: '/product/image-solution' },
                        { name: 'ALL VIDEO SOLUTION', path: '/product/video-solution' },
                        { name: 'WEBSITE THEME TO BUILD SITE', path: '/product/website-themes' },
                        {
                          name: 'EDUCATION',
                          path: '/product/education',
                          hasSub: true,
                          subOptions: [
                            { name: 'CBSE', path: '/product/education/cbse' },
                            { name: 'GSEB', path: '/product/education/gseb' },
                            { name: 'COLLEGE', path: '/product/education/college' }
                          ]
                        }
                      ].map((subItem) => {
                        if (subItem.hasSub) {
                          return (
                            <div
                              key={subItem.name}
                              className="relative"
                              onMouseEnter={() => setIsEducationDropdownOpen(true)}
                              onMouseLeave={() => setIsEducationDropdownOpen(false)}
                            >
                              <button
                                onClick={() => {
                                  setIsProductDropdownOpen(false);
                                  setIsEducationDropdownOpen(false);
                                  navigate(subItem.path);
                                }}
                                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-indigo-600/10 transition-all text-left"
                              >
                                <span>{subItem.name}</span>
                                <ChevronDown className="w-3 h-3 -rotate-90 text-slate-500" />
                              </button>
                              
                              {/* Flyout Sub-menu */}
                              <div className={`absolute left-full top-0 ml-1 w-48 rounded-xl bg-slate-950 border border-slate-900 shadow-2xl backdrop-blur-xl p-2 z-50 transition-all duration-200 origin-top-left ${
                                isEducationDropdownOpen
                                  ? 'opacity-100 scale-100 translate-y-0 visible'
                                  : 'opacity-0 scale-95 -translate-y-2 invisible'
                              }`}>
                                {subItem.subOptions?.map((nestedItem) => (
                                  <Link
                                    key={nestedItem.name}
                                    to={nestedItem.path}
                                    onClick={() => {
                                      setIsProductDropdownOpen(false);
                                      setIsEducationDropdownOpen(false);
                                    }}
                                    className="block px-3 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-indigo-600/10 transition-all"
                                  >
                                    {nestedItem.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          );
                        }
                        return (
                          <Link
                            key={subItem.name}
                            to={subItem.path}
                            onClick={() => setIsProductDropdownOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-indigo-600/10 transition-all"
                          >
                            <span>{subItem.name}</span>
                            <span className="text-[9px] text-slate-600">→</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-white bg-indigo-600/10 border border-indigo-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Search + Auth Actions */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Search Bar */}
            <div ref={searchRef} className="relative">
              {isSearchExpanded ? (
                <div className="relative w-48 lg:w-64 transition-all duration-300">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSearchResults(true);
                    }}
                    onFocus={() => setShowSearchResults(true)}
                    className="w-full bg-slate-900/80 hover:bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-lg pl-9 pr-8 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-all focus:ring-1 focus:ring-indigo-500"
                    autoFocus
                  />
                  <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  <button
                    onClick={() => {
                      setIsSearchExpanded(false);
                      setSearchQuery('');
                    }}
                    className="absolute right-2.5 top-2 text-slate-400 hover:text-white transition-colors"
                    title="Close search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchExpanded(true)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-900/50 rounded-lg transition-all flex items-center justify-center border border-transparent hover:border-slate-800"
                  title="Open global search"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}

              {/* Instant Search Dropdown */}
              {showSearchResults && searchQuery.trim().length >= 2 && (
                <div className="absolute right-0 top-11 w-80 bg-slate-950/95 border border-slate-800 rounded-xl shadow-2xl backdrop-blur-xl p-3 max-h-96 overflow-y-auto z-50">
                  <div className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-2 px-2">
                    Search Results for "{searchQuery}"
                  </div>

                  {isSearchEmpty && (
                    <div className="text-xs text-slate-400 text-center py-4">
                      No matching records found
                    </div>
                  )}

                  {/* Services matches */}
                  {searchResults.services.length > 0 && (
                    <div className="mb-3">
                      <div className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest px-2 mb-1">Services</div>
                      {searchResults.services.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => handleSearchResultClick(`/services?service=${s.slug}`)}
                          className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-900/80 text-xs text-slate-200 transition-colors truncate block"
                        >
                          {s.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Portfolio matches */}
                  {searchResults.portfolio.length > 0 && (
                    <div className="mb-3">
                      <div className="text-[10px] font-extrabold text-purple-400 uppercase tracking-widest px-2 mb-1">Portfolio</div>
                      {searchResults.portfolio.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => handleSearchResultClick('/portfolio')}
                          className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-900/80 text-xs text-slate-200 transition-colors truncate block"
                        >
                          {p.title} <span className="text-[9px] text-slate-500">({p.category})</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Blog matches */}
                  {searchResults.blogs.length > 0 && (
                    <div className="mb-3">
                      <div className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest px-2 mb-1">Blogs</div>
                      {searchResults.blogs.map((b) => (
                        <button
                          key={b.id}
                          onClick={() => handleSearchResultClick(`/blog?post=${b.slug}`)}
                          className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-900/80 text-xs text-slate-200 transition-colors truncate block"
                        >
                          {b.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Course matches */}
                  {searchResults.courses.length > 0 && (
                    <div className="mb-1">
                      <div className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest px-2 mb-1">Courses</div>
                      {searchResults.courses.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => handleSearchResultClick('/courses')}
                          className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-900/80 text-xs text-slate-200 transition-colors truncate block"
                        >
                          {c.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Currency Region Selector */}
            <div id="currency-selector-desktop" className="flex items-center space-x-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300">
              <Globe className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <select
                id="currency-select-dropdown"
                value={selectedCurrency.code}
                onChange={(e) => setCurrencyByCode(e.target.value)}
                className="bg-transparent border-none text-[11px] font-bold text-slate-300 focus:outline-none cursor-pointer max-w-[95px] pr-1"
                title="Select billing currency/region"
              >
                {SUPPORTED_CURRENCIES.map((cur) => (
                  <option key={cur.code} value={cur.code} className="bg-slate-950 text-slate-200">
                    {cur.flag} {cur.code} ({cur.symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* User Auth Info */}
            {currentUser ? (
              <div className="flex items-center space-x-3">
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-1.5 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 hover:from-blue-600/30 hover:to-indigo-600/30 border border-indigo-500/30 px-3.5 py-1.5 rounded-lg text-xs font-bold text-indigo-200 transition-all hover:scale-102"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </Link>
                <div className="h-8 w-px bg-slate-900"></div>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-indigo-500/40 flex items-center justify-center text-xs font-bold text-white overflow-hidden uppercase">
                    {currentUser.avatar_url ? (
                      <img src={currentUser.avatar_url} alt="User Avatar" className="w-full h-full object-cover" />
                    ) : (
                      currentUser.full_name.substring(0, 2)
                    )}
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="text-[11px] font-bold text-white">{currentUser.full_name}</span>
                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">{currentUser.role}</span>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-1 px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition-all hover:scale-103"
              >
                <User className="w-3.5 h-3.5" />
                <span>Client Login</span>
              </Link>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center space-x-3">
            {currentUser && (
              <Link
                to="/dashboard"
                className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/20"
                title="Go to Dashboard"
              >
                <LayoutDashboard className="w-4 h-4" />
              </Link>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900/50 rounded-lg transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-900 p-4 space-y-3">
          
          {/* Mobile Currency Selector */}
          <div className="flex items-center justify-between bg-slate-900/60 border border-slate-900 rounded-xl px-3 py-2 text-slate-300">
            <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>Region / Currency</span>
            </span>
            <select
              id="currency-select-dropdown-mobile"
              value={selectedCurrency.code}
              onChange={(e) => setCurrencyByCode(e.target.value)}
              className="bg-transparent border-none text-xs font-bold text-indigo-400 focus:outline-none cursor-pointer text-right"
              title="Select billing currency/region"
            >
              {SUPPORTED_CURRENCIES.map((cur) => (
                <option key={cur.code} value={cur.code} className="bg-slate-950 text-slate-200">
                  {cur.flag} {cur.code} ({cur.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Mobile Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search services, blogs, portfolio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white"
            />
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-500" />
          </div>

          {/* Navigation links */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {menuItems.filter(item => item.name !== 'Product').map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium text-center transition-all ${
                      isActive
                        ? 'text-white bg-indigo-600/20 border border-indigo-500/20'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Product Mobile Accordion */}
            <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-2">
              <button
                onClick={() => setIsProductDropdownOpen(!isProductDropdownOpen)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-900/50 transition-all"
              >
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  <span>Product Categories</span>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isProductDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProductDropdownOpen && (
                <div className="mt-1 space-y-1 pl-3 border-l border-slate-800">
                  <Link
                    to="/portfolio"
                    onClick={() => {
                      setIsOpen(false);
                      setIsProductDropdownOpen(false);
                    }}
                    className="block px-3 py-1.5 rounded-lg text-[11px] font-semibold text-indigo-400 hover:text-white transition-all"
                  >
                    View All Products
                  </Link>
                  {[
                    { name: 'ALL PDF SOLUTION', path: '/product/pdf-solution' },
                    { name: 'ALL IMAGE SOLUTION', path: '/product/image-solution' },
                    { name: 'ALL VIDEO SOLUTION', path: '/product/video-solution' },
                    { name: 'WEBSITE THEME TO BUILD SITE', path: '/product/website-themes' },
                    {
                      name: 'EDUCATION',
                      path: '/product/education',
                      hasSub: true,
                      subOptions: [
                        { name: 'CBSE', path: '/product/education/cbse' },
                        { name: 'GSEB', path: '/product/education/gseb' },
                        { name: 'COLLEGE', path: '/product/education/college' }
                      ]
                    }
                  ].map((subItem) => {
                    if (subItem.hasSub) {
                      return (
                        <div key={subItem.name} className="space-y-1">
                          <button
                            onClick={() => setIsMobileEducationOpen(!isMobileEducationOpen)}
                            className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-white transition-all text-left"
                          >
                            <span>{subItem.name}</span>
                            <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isMobileEducationOpen ? 'rotate-180' : ''}`} />
                          </button>
                          {isMobileEducationOpen && (
                            <div className="pl-4 space-y-1 border-l border-slate-800">
                              <Link
                                to={subItem.path}
                                onClick={() => {
                                  setIsOpen(false);
                                  setIsProductDropdownOpen(false);
                                  setIsMobileEducationOpen(false);
                                }}
                                className="block px-3 py-1 rounded-lg text-[10px] font-medium text-indigo-400 hover:text-white transition-all"
                              >
                                View All Education
                              </Link>
                              {subItem.subOptions?.map((nestedItem) => (
                                <Link
                                  key={nestedItem.name}
                                  to={nestedItem.path}
                                  onClick={() => {
                                    setIsOpen(false);
                                    setIsProductDropdownOpen(false);
                                    setIsMobileEducationOpen(false);
                                  }}
                                  className="block px-3 py-1 rounded-lg text-[10px] font-medium text-slate-500 hover:text-white transition-all"
                                >
                                  {nestedItem.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }
                    return (
                      <Link
                        key={subItem.name}
                        to={subItem.path}
                        onClick={() => {
                          setIsOpen(false);
                          setIsProductDropdownOpen(false);
                        }}
                        className="block px-3 py-1.5 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-white transition-all"
                      >
                        {subItem.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* User Auth row */}
          <div className="pt-3 border-t border-slate-900">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-indigo-500/40 flex items-center justify-center text-xs font-bold text-white uppercase">
                    {currentUser.full_name.substring(0, 2)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{currentUser.full_name}</div>
                    <div className="text-[10px] text-indigo-400 uppercase tracking-wider">{currentUser.role}</div>
                  </div>
                </div>
                <button
                  onClick={async () => {
                    await dbService.logout();
                    setCurrentUser(null);
                    setIsOpen(false);
                    navigate('/');
                  }}
                  className="px-3 py-1 bg-rose-950/40 border border-rose-900 text-rose-300 rounded-lg text-xs"
                >
                  Log out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold shadow-md"
              >
                <User className="w-3.5 h-3.5" />
                <span>Client Login</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
