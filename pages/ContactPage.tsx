
import React, { useState } from 'react';
import ScrollAnimator from '../components/ScrollAnimator';

const TwitterIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current"><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 7.184L18.901 1.153zm-1.8 19.499h2.687L7.132 2.65H4.223l12.878 17.998z"/></svg>
);
const YouTubeIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current"><title>YouTube</title><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);
const TelegramIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current"><title>Telegram</title><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.17.91-.494 1.208-.822 1.23-.696.04-1.22-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.04-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.287-.788.037-.25.324-.51.884-.75 2.29-1.002 4.17-1.89 5.47-2.533 3.093-1.55 3.813-1.866 4.41-1.86Z"/></svg>
);

const socialLinks = [
  { name: 'Twitter', icon: <TwitterIcon />, href: '#' },
  { name: 'YouTube', icon: <YouTubeIcon />, href: '#' },
  { name: 'Telegram', icon: <TelegramIcon />, href: '#' },
];

const ContactPage: React.FC = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Submitting...');
    // Mock form submission
    setTimeout(() => {
      setStatus('Message sent! Thank you.');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <ScrollAnimator>
        <div className="text-center">
          <h1 className="font-poppins text-4xl sm:text-5xl font-bold text-gradient">Let's Build Together.</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            Have a question, a project idea, or just want to connect? Drop me a line.
          </p>
        </div>
      </ScrollAnimator>

      <ScrollAnimator delay={200}>
        <div className="mt-16 max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                placeholder="Your Name"
                className="block w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                placeholder="Your Email"
                className="block w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea
                name="message"
                id="message"
                rows={5}
                required
                placeholder="Your Message"
                className="block w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              ></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl text-lg glow-button"
              >
                Send Message
              </button>
            </div>
            {status && <p className="text-center mt-4 text-cyan-300">{status}</p>}
          </form>
        </div>
      </ScrollAnimator>
      
      <ScrollAnimator delay={300}>
        <div className="mt-20 text-center">
            <p className="text-lg text-gray-400 mb-6">Or find me on:</p>
            <div className="flex justify-center space-x-6">
                {socialLinks.map((item) => (
                    <a key={item.name} href={item.href} className="text-gray-400 hover:text-cyan-300 transition-colors duration-300">
                    <span className="sr-only">{item.name}</span>
                    {item.icon}
                    </a>
                ))}
            </div>
        </div>
      </ScrollAnimator>
    </div>
  );
};

export default ContactPage;
