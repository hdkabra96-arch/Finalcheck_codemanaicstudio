/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Send, CheckCircle2, Github, Linkedin, Twitter, Facebook } from 'lucide-react';
import { dbService } from '../services/db';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [footerLinks, setFooterLinks] = useState<{ name: string; path: string }[]>([]);

  React.useEffect(() => {
    const loadFooterMenus = async () => {
      try {
        const dbMenus = await dbService.getMenus();
        const footerMenus = dbMenus.filter(m => m.position === 'footer');
        if (footerMenus.length > 0) {
          setFooterLinks(footerMenus.map(m => ({ name: m.name, path: m.path })));
        } else {
          setFooterLinks([
            { name: 'Free Notes', path: '/software' },
            { name: 'PDFs & Cheatsheets', path: '/software' },
            { name: 'Templates', path: '/software' },
            { name: 'Boilerplates & ZIPs', path: '/software' }
          ]);
        }
      } catch (err) {
        console.error('Failed to load footer menus:', err);
      }
    };
    loadFooterMenus();

    const interval = setInterval(loadFooterMenus, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await dbService.subscribeNewsletter(email);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch (err) {
      console.error(err);
    }
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Product', path: '/portfolio' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Refund Policy', path: '/refund-policy' }
  ];

  const services = [
    { name: 'Website Development', path: '/services' },
    { name: 'Android Apps', path: '/services' },
    { name: 'Custom Software', path: '/services' },
    { name: 'AI Automation', path: '/services' },
    { name: 'UI UX Design', path: '/services' }
  ];

  const courses = [
    { name: 'Python Core to Pro', path: '/courses' },
    { name: 'React 19 & TypeScript', path: '/courses' },
    { name: 'Power BI Business Analytics', path: '/courses' }
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 overflow-hidden pt-16 pb-8">
      
      {/* Background blur accents */}
      <div className="absolute -left-32 top-12 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -right-32 bottom-12 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Logo & Description */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-2.5">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="text-md font-black tracking-wider text-white">
                CODEMANAIC <span className="text-blue-400 font-mono text-sm">STUDIO</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We engineer pixel-perfect websites, native Android products, advanced custom cloud softwares, and conversation-driven AI automated frameworks to scale companies globally.
            </p>
            
            {/* Newsletter */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-white uppercase tracking-wider block">Subscribe to Newsletter</span>
              <form onSubmit={handleSubscribe} className="relative flex max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-3 pr-10 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-indigo-600 hover:bg-indigo-500 text-white p-1 rounded-md transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && (
                <div className="flex items-center space-x-1.5 text-[10px] text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed successfully! Welcome aboard.</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">Company</span>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-xs text-slate-400 hover:text-white transition-colors block">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Courses */}
          <div className="space-y-4">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">Our Offerings</span>
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Services</span>
                <ul className="space-y-2.5">
                  {services.map((serv) => (
                    <li key={serv.name}>
                      <Link to={serv.path} className="text-xs text-slate-400 hover:text-white transition-colors block">
                        {serv.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Academy</span>
                <ul className="space-y-2.5">
                  {courses.map((crse) => (
                    <li key={crse.name}>
                      <Link to={crse.path} className="text-xs text-slate-400 hover:text-white transition-colors block">
                        {crse.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Resources & Socials */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wider block mb-3">Software</span>
              <ul className="space-y-2.5">
                {footerLinks.map((res) => (
                  <li key={res.name}>
                    <Link to={res.path} className="text-xs text-slate-400 hover:text-white transition-colors block">
                      {res.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wider block mb-2.5">Social Channels</span>
              <div className="flex items-center space-x-2">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-colors">
                  <Github className="w-3.5 h-3.5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-colors">
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-colors">
                  <Twitter className="w-3.5 h-3.5" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-colors">
                  <Facebook className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900/60 pt-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Codemanaic Studio. All Rights Reserved.</p>
          <p className="flex items-center space-x-1.5 mt-2 md:mt-0 text-[10px]">
            <span>Crafted for absolute operational excellence.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
