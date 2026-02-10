
import React from 'react';
import { Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      quote: "Working with Efat was an absolute pleasure. His attention to detail and understanding of user psychology transformed our product's engagement metrics completely.",
      author: "Alex Rivers",
      role: "CEO",
      company: "TechFlow Solutions",
      avatar: "https://picsum.photos/seed/alex/100/100"
    },
    {
      quote: "The design language Efat developed for our brand is timeless. He doesn't just make things look pretty; he makes them functional and scalable for the long term.",
      author: "Sarah Jenkins",
      role: "Lead Product Manager",
      company: "InnovateHQ",
      avatar: "https://picsum.photos/seed/sarah/100/100"
    },
    {
      quote: "Efat has a rare talent for balancing complex technical requirements with clean, minimalist design. Our users love the new interface, and our support tickets have halved.",
      author: "Marcus Chen",
      role: "CTO",
      company: "GreenSphere",
      avatar: "https://picsum.photos/seed/marcus/100/100"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-20 bg-[#050505]">
      <div className="container mx-auto">
        <div className="flex flex-col mb-16">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-[1px] bg-white/50"></div>
            <span className="text-sm font-medium tracking-widest text-white/70 uppercase">Testimonials</span>
          </div>
          <h2 className="text-5xl font-bold tracking-tight">
            WHAT CLIENTS SAY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <TestimonialCard key={idx} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<Testimonial> = ({ quote, author, role, company, avatar }) => (
  <div className="group bg-[#111111] p-10 rounded-[40px] border border-white/5 hover:bg-white/5 hover:scale-[1.02] transition-all duration-500 flex flex-col justify-between">
    <div>
      <div className="mb-8 text-white/10 group-hover:text-green-500/20 transition-colors duration-500">
        <Quote size={48} fill="currentColor" />
      </div>
      <p className="text-lg text-white/70 leading-relaxed mb-10 italic group-hover:text-white transition-colors duration-300">
        "{quote}"
      </p>
    </div>
    
    <div className="flex items-center space-x-4">
      <img 
        src={avatar} 
        alt={author} 
        className="w-14 h-14 rounded-full border-2 border-white/10 group-hover:border-green-500/30 transition-all duration-500"
      />
      <div>
        <h4 className="font-bold text-white group-hover:text-green-400 transition-colors">{author}</h4>
        <p className="text-xs text-white/40 uppercase tracking-wider">{role} @ {company}</p>
      </div>
    </div>
  </div>
);

export default Testimonials;
