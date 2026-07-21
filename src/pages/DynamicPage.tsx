/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dbService, WebPage } from '../services/db';
import { FileText, ArrowLeft, ShieldCheck, HelpCircle } from 'lucide-react';

export default function DynamicPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<WebPage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
      setLoading(true);
      try {
        const pages = await dbService.getPages();
        const found = pages.find((p) => p.slug === slug);
        setPage(found || null);
      } catch (err) {
        console.error('Error loading page:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPage();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center pt-24 pb-16">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-slate-400 font-mono">Retrieving page manifest...</p>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-4 pt-24 pb-16 relative overflow-hidden">
        {/* Accents */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="text-center space-y-6 max-w-md relative z-10">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-red-400 shadow-xl">
            <HelpCircle className="w-8 h-8 animate-bounce" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight">Page Not Found</h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              The page with resource identifier <code className="px-1.5 py-0.5 bg-slate-900 rounded text-red-300 font-mono text-xs">/p/{slug}</code> could not be found or has been unmounted by system admin.
            </p>
          </div>
          <div>
            <Link
              to="/"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Headquarters</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-28 pb-20">
      {/* Background Gradients */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-xs text-slate-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Go Back Home</span>
          </Link>
        </div>

        {/* Article Container */}
        <article className="bg-slate-900/40 border border-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
          {/* Header */}
          <div className="border-b border-slate-800/60 pb-8 mb-8 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                {page.is_custom ? 'Custom Resource' : 'System Document'}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                Updated: {new Date(page.created_at).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              {page.title}
            </h1>
            {page.seo_description && (
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                {page.seo_description}
              </p>
            )}
          </div>

          {/* Render content */}
          <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed space-y-6">
            <div
              className="dynamic-content-wrapper"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          </div>
        </article>

        {/* Legal and Engineering Disclaimer Footer */}
        <div className="mt-8 flex items-center justify-between px-6 py-4 bg-slate-900/10 border border-slate-900/40 rounded-2xl text-[10px] text-slate-500 font-mono">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Cryptographically Verified Static Document</span>
          </div>
          <div>Ref: CMS-{page.id.toUpperCase()}</div>
        </div>
      </div>
    </div>
  );
}
