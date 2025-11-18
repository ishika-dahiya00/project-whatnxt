import { Download } from 'lucide-react';
import heroBg from '../assets/images/hero_bg.png';
import heroHuman from '../assets/images/hero_human.png';

const HeroSection = () => {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-20">
        <div 
          className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start relative overflow-hidden rounded-[40px] min-h-[500px] lg:min-h-[600px] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="flex flex-col items-start gap-8 lg:gap-12 px-6 sm:px-12 lg:pl-36 py-8 lg:py-12">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-6 lg:gap-8">
                <p className="text-sm sm:text-base font-extrabold leading-none tracking-[2px] text-[#8c63ee] uppercase">
                  Better Learning Future With Us
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-extrabold leading-tight text-black">
                  Your <span className="font-black text-[#368dff]">One-Stop</span><br />
                  <span className="font-black text-[#368dff]">Solution</span> for all Streams
                </h1>
              </div>
              <div className="mb-6">
                <p className="text-2xl sm:text-3xl lg:text-[42px] font-semibold leading-tight text-black mb-4">
                  To crack <span className="font-black text-purple-600">CUET </span>
                  <span className="bg-[#ffcf59]">after +2</span>
                </p>
                <div className="w-full h-1.5 bg-[#368dff]" />
              </div>
              <p className="text-base sm:text-lg lg:text-[20px] font-medium leading-[130%] text-[#3f4254] max-w-md">
                A platform where students can connect through community, prepare for CUET exam, and explore colleges for admission.
              </p>
            </div>
            <button
              className="flex items-center gap-4 h-12 lg:h-[52px] px-6 py-3 lg:py-4 rounded-lg bg-[#368DFF] font-bold text-base lg:text-[18px] text-white transition-opacity hover:opacity-90"
              aria-label="Download WhatNxt App"
            >
              Download App <Download size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="relative flex justify-end items-end h-full pr-20 overflow-hidden">
            <div className="relative self-end">
            {/* Second circle - Blue background (furthest behind) */}
            <div
              className="absolute rounded-full"
              style={{
                width: '376px',
                height: '376px',
                top: '72px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'rgba(61, 139, 253, 0.1)', // #3D8BFD 10%
                boxShadow: '0px 0px 150px 0px rgba(0, 0, 0, 0.1)',
                backdropFilter: 'blur(200px)',
                zIndex: 1
              }}
            />
            {/* First circle - White background (middle) */}
            <div
              className="absolute rounded-full"
              style={{
                width: '376px',
                height: '376px',
                top: '113px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.8)', // white 80% opacity
                boxShadow: '0px 0px 100px 0px rgba(0, 0, 0, 0.04)',
                backdropFilter: 'blur(200px)',
                zIndex: 2
              }}
            />
            {/* Hero Image */}
            <img
              src={heroHuman}
              alt="Hero"
              className="relative z-10 max-w-full h-auto"
              style={{ maxWidth: '100%', height: 'auto', objectFit: 'contain' }}
            />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
