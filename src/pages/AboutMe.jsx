import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutMe() {
    return (
        <section className="h-screen w-full flex flex-col justify-between px-12 py-10 overflow-hidden font-poppins selection:bg-[#3d3833] selection:text-[#E8E8E3]">
            {/* Content Area */}
            <div className="grid grid-cols-12 gap-8 items-center mt-[5rem]">
                <div className="col-span-12 md:col-span-7">
                    <div className="overflow-hidden mb-6">
                        <h1 className="text-[10vw] leading-[0.9] font-[900] tracking-[-0.05em] animate-slide-up uppercase">
                            DRIVEN BY <br /> <span className="italic opacity-20">PURPOSE.</span>
                        </h1>
                    </div>
                </div>

                <div className="col-span-12 md:col-span-5 animate-fade-in delay-300">
                    <div className="border-l border-[#3d3833]/10 pl-8">
                        <p className="text-xl font-medium leading-relaxed opacity-80 mb-8">
                            I am a creative developer who believes that less is not just more—it's everything. I bridge the gap between complex logic and visual elegance.
                        </p>

                        <div className="grid grid-cols-2 gap-8">
                            <div className="flex flex-col">
                                <span className="text-[0.6rem] font-black opacity-30 uppercase tracking-[0.3em] mb-1">Focus</span>
                                <span className="text-sm font-bold uppercase">Interface / Motion</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[0.6rem] font-black opacity-30 uppercase tracking-[0.3em] mb-1">Tools</span>
                                <span className="text-sm font-bold uppercase">React / GSAP</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Area */}
            <div className="flex justify-between items-end animate-fade-in delay-500">
                <div className="flex flex-col">
                    <span className="text-[0.6rem] font-black opacity-20 uppercase tracking-[0.5em] mb-4">Social / Connect</span>
                    <div className="flex gap-8 text-[0.7rem] font-bold uppercase tracking-widest">
                        <a href="#" className="hover:opacity-40 transition-opacity">LinkedIn</a>
                        <a href="#" className="hover:opacity-40 transition-opacity">GitHub</a>
                        <a href="#" className="hover:opacity-40 transition-opacity">Twitter</a>
                    </div>
                </div>

                <div className="relative text-right">
                    <div className="inline-block px-6 py-2 border border-[#3d3833]/10 rounded-full">
                        <span className="text-[0.6rem] font-black uppercase tracking-[0.2em] opacity-40">2026 // EST</span>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .delay-300 { animation-delay: 0.3s; }
                .delay-500 { animation-delay: 0.5s; }
                `
            }} />
        </section>
    );
}
