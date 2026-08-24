import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Send, Mail, Linkedin, Instagram, Github, MessageSquare } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [topic, setTopic] = useState('Internship & Roles');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const topics = ['Internship & Roles', 'Brand Consulting', 'Research Collaboration', 'Casual Chat / Ideas'];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#292929]/70">
      {/* Top Section Header */}
      <div className="border-b border-[#292929]/50 pb-6 mb-16">
        <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA] block mb-3">
          Section 07 // Connection
        </span>
        {/* Large Final Headline: LET'S TALK. */}
        <h2 className="text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight text-[#F4F4F0] leading-none mb-6">
          LET'S TALK.
        </h2>
        <p className="text-lg sm:text-xl text-[#AAAAAA] font-light max-w-2xl leading-relaxed">
          Open to ambitious internships, brand strategy research, creative technology projects, and intellectually curious discussions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Direct Inquiries & Socials */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <span className="font-mono-custom text-xs uppercase tracking-widest text-[#666666] block mb-4">
              Direct Contact
            </span>

            {/* Email Card with 1-Click Copy */}
            <div className="p-5 sm:p-6 bg-[#0E0E0E] border border-[#292929] rounded-sm mb-6">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="font-mono-custom text-[11px] text-[#666666] uppercase tracking-wider flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#AAAAAA]" />
                  Electronic Mail
                </span>
                <button
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="px-2.5 py-1 bg-[#181818] border border-[#2E2E2E] hover:border-[#444444] text-[#AAAAAA] hover:text-[#F4F4F0] rounded-sm text-xs font-mono-custom flex items-center gap-1.5 transition-colors"
                >
                  {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-lg sm:text-xl text-[#F4F4F0] hover:text-white font-mono-custom font-normal break-all transition-colors block"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>

            {/* Social Grid */}
            <div className="space-y-3">
              <span className="font-mono-custom text-xs uppercase tracking-widest text-[#666666] block mb-2">
                Digital Presence
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono-custom text-xs">
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="p-3.5 bg-[#0E0E0E] border border-[#242424] hover:border-[#444444] hover:bg-[#141414] text-[#AAAAAA] hover:text-[#F4F4F0] rounded-sm flex items-center justify-between transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="p-3.5 bg-[#0E0E0E] border border-[#242424] hover:border-[#444444] hover:bg-[#141414] text-[#AAAAAA] hover:text-[#F4F4F0] rounded-sm flex items-center justify-between transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Instagram className="w-3.5 h-3.5" />
                    Instagram
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="p-3.5 bg-[#0E0E0E] border border-[#242424] hover:border-[#444444] hover:bg-[#141414] text-[#AAAAAA] hover:text-[#F4F4F0] rounded-sm flex items-center justify-between transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="p-3.5 bg-[#0E0E0E] border border-[#242424] hover:border-[#444444] hover:bg-[#141414] text-[#AAAAAA] hover:text-[#F4F4F0] rounded-sm flex items-center justify-between transition-all"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    X / Twitter
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#0A0A0A] border border-[#1F1F1F] rounded-sm font-mono-custom text-xs text-[#666666]">
            <span>Based in Mumbai, India • Available for remote & hybrid opportunities</span>
          </div>
        </div>

        {/* Right Column: Interactive Inquiry Demo Form */}
        <div className="lg:col-span-7 bg-[#0E0E0E] border border-[#292929] p-6 sm:p-8 rounded-sm">
          <div className="flex items-center justify-between border-b border-[#242424] pb-4 mb-6">
            <span className="font-mono-custom text-xs uppercase tracking-widest text-[#AAAAAA]">
              Send a Direct Message
            </span>
            <span className="font-mono-custom text-[11px] text-[#666666]">
              Frontend Demonstration Form
            </span>
          </div>

          {formSubmitted ? (
            <div className="p-8 bg-[#141414] border border-emerald-900/40 rounded-sm text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-normal text-[#F4F4F0]">
                Message Form Simulated Successfully
              </h3>
              <p className="text-sm text-[#AAAAAA] font-light max-w-md mx-auto">
                Thank you, {name || 'visitor'}! In production Version 1, you can reach out directly via{' '}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#F4F4F0] underline">
                  {PERSONAL_INFO.email}
                </a>.
              </p>
              <button
                onClick={() => {
                  setFormSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-4 py-2 bg-[#1A1A1A] border border-[#333333] hover:border-[#555555] text-xs font-mono-custom text-[#F4F4F0] rounded-sm"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6">
              {/* Topic Selector */}
              <div>
                <label className="block font-mono-custom text-xs text-[#AAAAAA] uppercase tracking-wider mb-2">
                  Inquiry Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`px-3 py-1.5 text-xs font-mono-custom rounded-sm transition-all ${
                        topic === t
                          ? 'bg-[#F4F4F0] text-black font-medium'
                          : 'bg-[#141414] text-[#AAAAAA] hover:text-[#F4F4F0] border border-[#242424]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="user-name" className="block font-mono-custom text-xs text-[#AAAAAA] uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    id="user-name"
                    type="text"
                    required
                    placeholder="e.g. Maya Chen"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#121212] border border-[#262626] focus:border-[#F4F4F0] text-[#F4F4F0] text-sm rounded-sm outline-none font-light placeholder:text-[#555555] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="user-email" className="block font-mono-custom text-xs text-[#AAAAAA] uppercase tracking-wider mb-2">
                    Your Email
                  </label>
                  <input
                    id="user-email"
                    type="email"
                    required
                    placeholder="e.g. maya@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#121212] border border-[#262626] focus:border-[#F4F4F0] text-[#F4F4F0] text-sm rounded-sm outline-none font-light placeholder:text-[#555555] transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="user-msg" className="font-mono-custom text-xs text-[#AAAAAA] uppercase tracking-wider">
                    Message / Project Context
                  </label>
                  <span className="font-mono-custom text-[10px] text-[#666666]">
                    {message.length} / 500 chars
                  </span>
                </div>
                <textarea
                  id="user-msg"
                  rows={4}
                  required
                  maxLength={500}
                  placeholder="Share details about the role, project, research inquiry, or idea..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#121212] border border-[#262626] focus:border-[#F4F4F0] text-[#F4F4F0] text-sm rounded-sm outline-none font-light placeholder:text-[#555555] transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                data-cursor="SEND"
                className="w-full py-3.5 bg-[#F4F4F0] text-black font-mono-custom text-xs font-semibold uppercase tracking-widest hover:bg-white rounded-sm transition-all flex items-center justify-center gap-2"
              >
                <span>Transmit Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
