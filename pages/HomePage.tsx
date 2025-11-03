
import React from 'react';
import ScrollAnimator from '../components/ScrollAnimator';

const ParticleBackground: React.FC = () => {
  const particles = Array.from({ length: 25 });
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {particles.map((_, i) => (
        <div
          key={i}
          className="absolute bg-cyan-400/10 rounded-full"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${Math.random() * 20 + 15}s linear infinite`,
            animationDelay: `${Math.random() * -15}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          25% { opacity: 1; }
          50% { transform: translateY(-10vh) translateX(5vw); }
          75% { opacity: 1; }
          100% { transform: translateY(-20vh) translateX(-5vw); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800/70 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-purple-500/10">
    <div className="text-4xl mb-4 text-gradient">{icon}</div>
    <h3 className="font-poppins text-xl font-bold mb-2 text-gray-100">{title}</h3>
    <p className="font-inter text-gray-400">{description}</p>
  </div>
);

const HomePage: React.FC = () => {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className="space-y-24 md:space-y-32">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <ParticleBackground />
        <div className="relative z-10 px-4">
          <ScrollAnimator>
            <h1 className="font-poppins text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
              Welcome to <span className="text-gradient">Crypto Alchemy</span>
            </h1>
            <h2 className="font-poppins text-4xl sm:text-5xl md:text-7xl font-bold mt-2">
              Turning Curiosity into Wealth.
            </h2>
          </ScrollAnimator>
          <ScrollAnimator delay={200}>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
              Learn how to master crypto airdrops, DeFi, and the new internet economy.
            </p>
          </ScrollAnimator>
          <ScrollAnimator delay={400}>
            <button
              onClick={() => scrollTo('#what-we-do')}
              className="mt-10 px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl text-lg glow-button"
            >
              Explore the Lab
            </button>
          </ScrollAnimator>
        </div>
      </section>

      {/* Who Am I? */}
      <section id="who-am-i" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator>
          <div className="text-center">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gradient">Who Am I?</h2>
            <p className="mt-8 max-w-3xl mx-auto text-xl md:text-2xl text-gray-300 leading-relaxed">
              I'm Ilhan, a crypto airdrop researcher & educator helping people learn how to <span className="text-cyan-300 font-semibold">earn</span>, not gamble.
            </p>
          </div>
        </ScrollAnimator>
      </section>

      {/* What We Do */}
      <section id="what-we-do" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <ScrollAnimator>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-gradient">What We Do</h2>
          </ScrollAnimator>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <ScrollAnimator>
            <FeatureCard
              icon="💡"
              title="Learn Airdrops"
              description="Get early on hidden opportunities and position yourself for the next big wave in crypto."
            />
          </ScrollAnimator>
          <ScrollAnimator delay={200}>
            <FeatureCard
              icon="🔗"
              title="Master DeFi"
              description="Understand how the decentralized financial system truly works, from liquidity pools to yield farming."
            />
          </ScrollAnimator>
          <ScrollAnimator delay={400}>
            <FeatureCard
              icon="📈"
              title="Build Wealth"
              description="Grow your on-chain reputation step by step with proven strategies for sustainable growth."
            />
          </ScrollAnimator>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator>
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-600/10 py-12 px-6 rounded-2xl text-center">
            <p className="font-poppins text-2xl md:text-4xl font-bold text-gray-100">
              Over <span className="text-gradient">10k+ learners</span> discovering their path through Crypto Alchemy.
            </p>
          </div>
        </ScrollAnimator>
      </section>
    </div>
  );
};

export default HomePage;
