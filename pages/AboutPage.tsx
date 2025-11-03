
import React from 'react';
import ScrollAnimator from '../components/ScrollAnimator';

const timelineEvents = [
  {
    year: "2020",
    title: "The Spark of Curiosity",
    description: "First dipped my toes into crypto, fascinated by the technology but overwhelmed by the noise and hype."
  },
  {
    year: "2021",
    title: "Discovering Airdrops",
    description: "Stumbled upon the concept of airdrops and realized the potential for earning through participation, not just speculation."
  },
  {
    year: "2022",
    title: "The Learning Curve",
    description: "Spent countless hours researching, making mistakes, and documenting my journey. Started helping friends navigate the space."
  },
  {
    year: "2023",
    title: "Building in Public",
    description: "Launched Crypto Alchemy on X and YouTube to share my research transparently, aiming to build a community grounded in real learning."
  },
  {
    year: "2024",
    title: "Community Growth",
    description: "The community grew beyond expectations, proving the need for a relatable, no-hype approach to crypto education. The lab is open!"
  }
];

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">
      <ScrollAnimator>
        <div className="text-center">
          <h1 className="font-poppins text-4xl sm:text-5xl font-bold text-gradient">A Transparent Learning Journey</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
            Crypto Alchemy wasn't born from a grand business plan. It started with a simple goal: to figure out how crypto could genuinely work for someone from a middle-class background. I was tired of the "get rich quick" narrative and wanted to find a sustainable path. I started by helping my friends, and that circle just kept growing. This is my journey, shared openly with you.
          </p>
        </div>
      </ScrollAnimator>

      {/* Timeline Section */}
      <section>
        <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center text-gradient mb-16">
          Our Journey
        </h2>
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/20 via-purple-500/50 to-cyan-500/20 -translate-x-1/2"></div>
          {timelineEvents.map((event, index) => (
            <ScrollAnimator key={index}>
              <div className={`relative mb-12 flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="p-6 bg-gray-900/50 rounded-2xl border border-gray-800/70">
                    <p className="font-poppins text-xl font-bold text-cyan-300">{event.year}</p>
                    <h3 className="font-semibold text-lg mt-1 text-gray-100">{event.title}</h3>
                    <p className="mt-2 text-gray-400">{event.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-800 border-2 border-cyan-400 rounded-full z-10"></div>
              </div>
            </ScrollAnimator>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
