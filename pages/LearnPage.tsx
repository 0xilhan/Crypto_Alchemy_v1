
import React from 'react';
import ScrollAnimator from '../components/ScrollAnimator';

const LearnPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <ScrollAnimator>
        <div className="text-center">
          <h1 className="font-poppins text-4xl sm:text-5xl font-bold text-gradient">Your Journey Starts Here.</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            Dive into our curated playlists designed to take you from beginner to expert in the world of crypto.
          </p>
        </div>
      </ScrollAnimator>

      <ScrollAnimator delay={200}>
        <div className="mt-16">
          <h2 className="font-poppins text-3xl font-bold text-center mb-8 text-cyan-300">
            Beginner's Guide to Crypto
          </h2>
          <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10 border-2 border-gray-800">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/videoseries?list=PL_2_z-o-fe-s_0_nC8Yyomd-nKzz-B2O3"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </ScrollAnimator>

      <ScrollAnimator delay={200}>
        <div className="mt-20 text-center">
          <p className="text-xl text-gray-300 mb-6">Ready to dive deeper?</p>
          <a
            href="#/projects"
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl text-lg glow-button"
          >
            Explore Projects
          </a>
        </div>
      </ScrollAnimator>
    </div>
  );
};

export default LearnPage;
