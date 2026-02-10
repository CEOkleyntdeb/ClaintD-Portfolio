
import React from 'react';
import { Layout, Palette, Megaphone, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Layout size={32} />,
      title: "UI/UX Design",
      desc: "User Interface & User Experience Design",
    },
    {
      icon: <Palette size={32} />,
      title: "Graphic Design",
      desc: "Creative & Visual Design",
    },
    {
      icon: <Megaphone size={32} />,
      title: "Digital Marketing",
      desc: "Online Marketing & Brand Promotion",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-20 bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-[1px] bg-white/50"></div>
              <span className="text-sm font-medium tracking-widest text-white/70 uppercase">My Service</span>
            </div>
            <h2 className="text-5xl font-bold tracking-tight max-w-sm">
              WHAT I'M OFFERING
            </h2>
          </div>
          
          <div className="max-w-md">
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
            </p>
            <button className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-white/90 transition-all flex items-center space-x-2">
              <span>All Service</span>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="group bg-[#111111] p-10 rounded-[40px] border border-white/5 hover:bg-white/5 hover:scale-[1.02] transition-all duration-500 cursor-pointer">
    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 text-black group-hover:text-green-600 transition-all duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors duration-300">{title}</h3>
    <p className="text-white/40 text-sm mb-10 group-hover:text-white/60 transition-colors duration-300">{desc}</p>
    
    <button className="flex items-center space-x-2 text-white font-medium group-hover:text-green-400 transition-colors">
      <span>Read More</span>
      <ArrowRight size={16} />
    </button>
  </div>
);

export default Services;
