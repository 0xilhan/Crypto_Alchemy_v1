
import React from 'react';
import ScrollAnimator from '../components/ScrollAnimator';

interface Project {
  logoSeed: string;
  name: string;
  summary: string;
  link: string;
}

const projects: Project[] = [
  {
    logoSeed: 'plume',
    name: 'Plume Network',
    summary: 'An L2 for RWAs built to bring any real-world asset on-chain.',
    link: '#',
  },
  {
    logoSeed: 'bless',
    name: 'Bless Network',
    summary: 'A Web3 social platform rewarding creators and curators.',
    link: '#',
  },
  {
    logoSeed: 'zerodot',
    name: 'ZeroDot Quests',
    summary: 'Gamified on-chain tasks to build your reputation and earn rewards.',
    link: '#',
  },
  {
    logoSeed: 'eigen',
    name: 'EigenLayer',
    summary: 'A protocol for restaking, enhancing cryptoeconomic security.',
    link: '#',
  },
  {
    logoSeed: 'zksync',
    name: 'zkSync Era',
    summary: 'Scaling Ethereum with cutting-edge zero-knowledge technology.',
    link: '#',
  },
  {
    logoSeed: 'layerzero',
    name: 'LayerZero',
    summary: 'An omnichain interoperability protocol for dApps.',
    link: '#',
  },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-gray-900/50 flex flex-col rounded-2xl border border-gray-800/70 overflow-hidden transition-all duration-300 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1">
    <div className="flex-shrink-0">
      <img className="h-48 w-full object-cover" src={`https://picsum.photos/seed/${project.logoSeed}/500/300`} alt={`${project.name} logo`} />
    </div>
    <div className="flex-1 p-6 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-poppins font-bold text-gray-100">{project.name}</h3>
        <p className="mt-3 text-base text-gray-400">{project.summary}</p>
      </div>
      <div className="mt-6">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center inline-block px-5 py-2.5 bg-gray-800 text-cyan-300 font-semibold rounded-lg transition-colors duration-300 hover:bg-cyan-400 hover:text-gray-900"
        >
          Learn More
        </a>
      </div>
    </div>
  </div>
);


const ProjectsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <ScrollAnimator>
        <div className="text-center">
          <h1 className="font-poppins text-4xl sm:text-5xl font-bold text-gradient">Project Research</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            Explore some of the projects we've researched. These are opportunities to learn, engage, and build your on-chain presence.
          </p>
        </div>
      </ScrollAnimator>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ScrollAnimator key={project.name} delay={index * 100}>
            <ProjectCard project={project} />
          </ScrollAnimator>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
