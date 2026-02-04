
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-none">
              Start The <br/> <span className="text-red-600 italic">Evolution.</span>
            </h2>
            <p className="text-zinc-400 text-xl max-w-lg mb-12">
              Ready to break the mold? Let's discuss how Red Cube can elevate your brand to the next level.
            </p>
            
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase font-bold tracking-widest text-zinc-500 mb-1">Email Us</p>
                <a href="mailto:hello@redcube.co" className="text-2xl font-bold hover:text-red-600 transition-colors underline decoration-red-600/30">hello@redcube.co</a>
              </div>
              <div>
                <p className="text-xs uppercase font-bold tracking-widest text-zinc-500 mb-1">Visit Us</p>
                <p className="text-2xl font-bold">123 Creative Blvd, Digital City</p>
              </div>
            </div>
          </div>
          
          <div className="bg-zinc-900 p-8 md:p-12 border border-white/5 rounded-2xl">
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-4 focus:outline-none focus:border-red-600 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/20 pb-4 focus:outline-none focus:border-red-600 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Project Interest</label>
                <select className="w-full bg-transparent border-b border-white/20 pb-4 focus:outline-none focus:border-red-600 transition-colors appearance-none cursor-pointer">
                  <option className="bg-zinc-900">Web Experience</option>
                  <option className="bg-zinc-900">Media Production</option>
                  <option className="bg-zinc-900">Full Brand Strategy</option>
                  <option className="bg-zinc-900">Something Else</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 pb-4 focus:outline-none focus:border-red-600 transition-colors resize-none"></textarea>
              </div>
              <button className="w-full py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
