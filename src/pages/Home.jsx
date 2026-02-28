import React from 'react';
import { Link } from 'react-router-dom';
import AboutMe from './AboutMe';

export default function Home() {
    return (
        <>
        <section className="h-screen w-full flex flex-col justify-between px-12 py-10 overflow-hidden font-poppins selection:bg-[#3d3833] selection:text-[#E8E8E3]">

            {/* Header Area */}
            <nav className="flex justify-between items-center animate-fade-in">
                <div className="flex flex-col">
                    <span className="text-[0.65rem] font-black uppercase tracking-[0.4em] opacity-40">Profile // Identity</span>
                    <Link to="/" className="text-lg font-black tracking-tighter hover:opacity-50 transition-opacity uppercase">HIMANSHU SINGH</Link>
                </div>

                <div className="hidden md:flex gap-12 text-[0.7rem] font-bold uppercase tracking-[0.2em] items-center">
                    <Link to="/" className="hover:opacity-40 transition-opacity">Home</Link>
                    <span className="opacity-40 cursor-default">Expertise</span>
                    <span className="opacity-40 cursor-default">Archive</span>
                    <button className="bg-[#3d3833] text-[#E8E8E3] px-8 py-3 rounded-full hover:scale-105 transition-transform active:scale-95 shadow-xl">
                        CONTACT
                    </button>
                </div>
            </nav>

            {/* Hero Display */}
            <div className="relative flex flex-col items-center">
                {/* Decorative elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-[#3d3833]/5 rounded-full -z-10 animate-pulse" />

                <div className="overflow-hidden">
                    <h1 className="text-[15vw] leading-[0.8] font-[900] tracking-[-0.05em] text-center animate-slide-up">
                        CREATIVE <br /> DEVELOPER
                    </h1>
                </div>

                <div className="flex gap-4 mt-8 opacity-60 animate-fade-in delay-500">
                    <span className="text-xs font-bold border border-[#3d3833]/20 px-4 py-1 rounded-full uppercase tracking-widest">Available for hire</span>
                    <span className="text-xs font-bold border border-[#3d3833]/20 px-4 py-1 rounded-full uppercase tracking-widest">+91 India</span>
                </div>
            </div>

            {/* Footer Info */}
            <div className="grid grid-cols-12 items-end gap-16 animate-fade-in delay-700">
                <div className="col-span-12 md:col-span-4">
                    <p className="text-2xl font-bold leading-tight tracking-tight">
                        I craft minimalist <span className="opacity-30 italic">digital architectures</span> that emphasize speed and visual clarity.
                    </p>
                </div>

                <div className="hidden md:flex col-span-4 justify-center relative">
                    <div className="w-48 h-1 bg-[#3d3833]/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#3d3833] w-1/3 animate-[progress_3s_infinite_linear]"></div>
                    </div>
                </div>

                <div className="col-span-12 md:col-span-4 text-right flex flex-col items-end">
                    <div className="flex items-center gap-6 mb-4">
                        <div className="flex flex-col leading-none">
                            <span className="text-[0.6rem] font-black opacity-30 uppercase tracking-[0.3em]">Year</span>
                            <span className="text-2xl font-black">2026</span>
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="text-[0.6rem] font-black opacity-30 uppercase tracking-[0.3em]">Status</span>
                            <span className="text-2xl font-black italic">Open</span>
                        </div>
                    </div>
                    <div className="text-xs font-black opacity-20 uppercase tracking-[0.5em]">Based worldwide — Remote</div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}} />
        </section>
        <AboutMe/>
        </>
    );
}