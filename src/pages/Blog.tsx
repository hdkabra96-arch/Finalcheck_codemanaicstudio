/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Heart, Share2, MessageSquare, Calendar, ChevronLeft, Send, CheckCircle2, Copy } from 'lucide-react';
import { dbService, BlogPost, BlogComment } from '../services/db';

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Detail post viewing
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Comment form fields
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentStatus, setCommentStatus] = useState(false);

  // Liked posts list
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [copiedStatus, setCopiedStatus] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await dbService.getBlogs();
        setPosts(data);

        // Check if there is an explicit deep-link parameter for a post
        const specSlug = searchParams.get('post');
        if (specSlug) {
          const match = data.find(p => p.slug === specSlug);
          if (match) setActivePost(match);
        } else {
          setActivePost(null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [searchParams]);

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category)))];

  const filteredPosts = posts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const isPublished = p.status === 'published';
    return matchesSearch && matchesCategory && isPublished;
  });

  const latestPosts = posts.filter(p => p.status === 'published').slice(0, 3);
  const popularPosts = [...posts].filter(p => p.status === 'published')
    .sort((a, b) => (b.likes_count || 0) - (a.likes_count || 0))
    .slice(0, 3);

  const handlePostClick = (post: BlogPost) => {
    setActivePost(post);
    setSearchParams({ post: post.slug });
  };

  const handleGoBack = () => {
    setActivePost(null);
    setSearchParams({});
  };

  const handleLike = async (post: BlogPost) => {
    if (likedPosts.includes(post.id)) return;
    try {
      const newCount = await dbService.likeBlogPost(post.id);
      
      // Update local state arrays
      setLikedPosts([...likedPosts, post.id]);
      setPosts(posts.map(p => p.id === post.id ? { ...p, likes_count: newCount } : p));
      if (activePost && activePost.id === post.id) {
        setActivePost({ ...activePost, likes_count: newCount });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !activePost) return;

    try {
      const author = commentName.trim() || 'Anonymous Reader';
      const comment = await dbService.addBlogComment(activePost.id, author, commentText);

      // Update active post view comments
      const updatedComments = [...(activePost.comments || []), comment];
      setActivePost({ ...activePost, comments: updatedComments });
      
      // Sync into general posts list state
      setPosts(posts.map(p => p.id === activePost.id ? { ...p, comments: updatedComments } : p));

      setCommentName('');
      setCommentText('');
      setCommentStatus(true);
      setTimeout(() => setCommentStatus(false), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopyLink = (slug: string) => {
    const url = `${window.location.origin}/blog?post=${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 3000);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden pt-24 pb-16">
      
      {/* Visual glowing accents */}
      <div className="absolute top-1/4 -left-12 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-28 space-y-3">
            <div className="w-8 h-8 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
            <span className="text-xs text-slate-500 font-mono">Compiling blog entries...</span>
          </div>
        ) : activePost ? (
          
          /* =======================================================
             DETAIL VIEW / DYNAMIC BLOG POST SHOWCASE
             ======================================================= */
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            
            {/* Back to list button */}
            <button
              onClick={handleGoBack}
              className="inline-flex items-center space-x-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to blog index</span>
            </button>

            {/* Post Header */}
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-md">
                {activePost.category}
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
                {activePost.title}
              </h1>
              <div className="flex items-center space-x-4 text-xs text-slate-400">
                <span className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{new Date(activePost.created_at).toLocaleDateString()}</span>
                </span>
                <span>•</span>
                <span>By Codemanaic Engineering Team</span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden bg-slate-900 border border-slate-900 shadow-2xl">
              <img
                src={activePost.featured_image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Content */}
            <div
              className="prose prose-invert prose-xs sm:prose-sm max-w-none text-slate-300 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: activePost.content }}
            />

            {/* Engagement Controls: Likes and Shares */}
            <div className="border-t border-b border-slate-900 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleLike(activePost)}
                  className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    likedPosts.includes(activePost.id)
                      ? 'bg-rose-950/40 border-rose-900 text-rose-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-rose-300'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${likedPosts.includes(activePost.id) ? 'fill-rose-400 text-rose-400' : ''}`} />
                  <span>{activePost.likes_count || 0} Likes</span>
                </button>
                <div className="text-xs text-slate-500">
                  <span>{(activePost.comments || []).length} Comments</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleCopyLink(activePost.slug)}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs text-slate-300 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedStatus ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>
            </div>

            {/* Comments List Section */}
            <div className="space-y-6 pt-4">
              <h3 className="text-lg font-bold">Comments ({(activePost.comments || []).length})</h3>
              
              <div className="space-y-4">
                {(!activePost.comments || activePost.comments.length === 0) ? (
                  <p className="text-xs text-slate-500">No comments posted yet. Be the first to express your thoughts!</p>
                ) : (
                  activePost.comments.map((comm) => (
                    <div key={comm.id} className="bg-slate-900/40 border border-slate-900 p-4 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                        <span>{comm.author_name}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{new Date(comm.created_at).toLocaleDateString()}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{comm.content}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add comment Form */}
              <form onSubmit={handleAddComment} className="bg-slate-950 border border-slate-900 p-6 rounded-2xl space-y-4 shadow-xl">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Write a Comment</span>
                
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Your Name (Optional)</label>
                    <input
                      type="text"
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Your comment</label>
                    <textarea
                      required
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your thoughts or technical queries regarding this post..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white resize-none"
                    />
                  </div>
                </div>

                {commentStatus && (
                  <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-medium bg-emerald-950/20 border border-emerald-900 p-2 rounded-lg">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Your comment has been submitted and loaded instantly.</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="px-4.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Comment</span>
                </button>
              </form>
            </div>

          </div>
        ) : (
          
          /* =======================================================
             INDEX VIEW / MAIN BLOG DIRECTORY LIST
             ======================================================= */
          <div>
            
            {/* Page title */}
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 pt-6">
              <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase block">Our Logs</span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Codemanaic Technical Digest</h1>
              <p className="text-sm text-slate-400 leading-relaxed">
                Stay updated with the latest software architectural standards, React compilers, local Google business maps hacks, and automation guides.
              </p>
            </div>

            {/* Layout Grid: main list vs sidebars */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
              
              {/* Left Column: Posts directory */}
              <div className="lg:col-span-3 space-y-8">
                
                {/* Filters toolbar */}
                <div className="bg-slate-900/30 border border-slate-900 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-1 overflow-x-auto w-full sm:w-auto scrollbar-none pb-1 sm:pb-0">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide uppercase transition-all shrink-0 ${
                          selectedCategory === cat
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-950 border border-slate-850 hover:border-slate-800 text-slate-400'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full sm:w-64">
                    <input
                      type="text"
                      placeholder="Search blogs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white"
                    />
                    <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-500" />
                  </div>
                </div>

                {/* Posts Cards Grid */}
                {filteredPosts.length === 0 ? (
                  <div className="text-center py-16 bg-slate-950 border border-slate-900 rounded-xl">
                    <span className="text-sm font-bold text-slate-500">No published posts found</span>
                    <p className="text-xs text-slate-600 mt-1">Adjusting search keyword terms might reveal draft or archived articles.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPosts.map((post) => (
                      <div
                        key={post.id}
                        className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden hover:border-indigo-500/20 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                      >
                        
                        <div className="relative h-48 bg-slate-900 overflow-hidden">
                          <img
                            src={post.featured_image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-850 text-[9px] font-bold text-indigo-400 uppercase tracking-widest px-2 py-0.5 rounded">
                            {post.category}
                          </div>
                        </div>

                        <div className="p-5 space-y-3 flex-grow flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <span className="text-[10px] text-slate-500">{new Date(post.created_at).toLocaleDateString()}</span>
                            <h3 className="text-md font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug line-clamp-2">
                              {post.title}
                            </h3>
                          </div>
                          
                          <button
                            onClick={() => handlePostClick(post)}
                            className="inline-flex items-center space-x-1 text-xs text-indigo-400 font-bold hover:text-indigo-300 pt-2 text-left cursor-pointer"
                          >
                            <span>Read article</span>
                            <span>→</span>
                          </button>
                        </div>

                        <div className="border-t border-slate-900 px-5 py-3 flex items-center justify-between text-[11px] text-slate-500 bg-slate-950/40">
                          <span className="flex items-center space-x-1">
                            <Heart className="w-3.5 h-3.5" />
                            <span>{post.likes_count || 0}</span>
                          </span>
                          <span>•</span>
                          <span>{(post.comments || []).length} Comments</span>
                        </div>

                      </div>
                    ))}
                  </div>
                )}

              </div>

              {/* Right Column: Sidebars */}
              <div className="space-y-8">
                
                {/* Popular posts */}
                <div className="bg-slate-900/30 border border-slate-900 p-5 rounded-2xl space-y-4">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block border-b border-slate-900 pb-2">Popular Posts</span>
                  <div className="space-y-3.5">
                    {popularPosts.map((post) => (
                      <button
                        key={post.id}
                        onClick={() => handlePostClick(post)}
                        className="w-full text-left flex items-start space-x-3 group"
                      >
                        <div className="w-12 h-12 bg-slate-900 rounded-lg overflow-hidden shrink-0">
                          <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <h4 className="text-xs font-bold text-slate-300 group-hover:text-indigo-300 transition-colors truncate">{post.title}</h4>
                          <span className="text-[9px] text-slate-500 font-mono flex items-center space-x-1">
                            <Heart className="w-2.5 h-2.5 fill-slate-500 text-slate-500" />
                            <span>{post.likes_count || 0} Likes</span>
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Latest updates list */}
                <div className="bg-slate-900/30 border border-slate-900 p-5 rounded-2xl space-y-4">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block border-b border-slate-900 pb-2">Latest Updates</span>
                  <div className="space-y-3">
                    {latestPosts.map((post) => (
                      <button
                        key={post.id}
                        onClick={() => handlePostClick(post)}
                        className="w-full text-left text-xs font-bold text-slate-300 hover:text-white transition-colors truncate block"
                      >
                        {post.title}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
