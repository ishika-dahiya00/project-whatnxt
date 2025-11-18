import saturn from "../assets/images/decorations/saturn.png";
import mobile03 from "../assets/images/mobile03.png";
import { LayoutGrid } from 'lucide-react';

const PrepFeatures = () => {
  const features = [
    { iconColor: 'text-[#3D8BFD]', text: 'Choose your', highlight: 'CUET Subjects', rest: 'with medium' },
    { iconColor: 'text-[#8C63EE]', text: 'Find all your CUET subjects, chapters and topics', highlight: 'at one place' },
    { iconColor: 'text-[#FEB749]', text: 'Practice with', highlight: 'free previous year papers' },
    { iconColor: 'text-[#24C26B]', text: 'Mark chapter wise completion &', highlight: 'track your progress' },
  ];

  return (
    <section className="pt-16 sm:pt-20 lg:pt-25 pb-12 sm:pb-16 lg:pb-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex flex-col gap-12 lg:gap-20">
          <div className="flex flex-col items-center justify-center gap-3 relative">
            <img 
              src={saturn} 
              alt="" 
              className="absolute bottom-6 left-8 lg:left-30 h-12 lg:h-[73px] translate-y-full"
              aria-hidden="true"
            />
            <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold text-dark">
              <span className="text-dark">whatnxt</span> <span className="text-[#368DFF] font-extrabold">Prep</span>
            </h2>
            <p className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#3F4254]">
              Prepare & track your CUET preparation
            </p>
          </div>
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 xl:gap-24 px-4 sm:px-8 lg:px-[150px]">
            <div className="shrink-0 w-full sm:w-auto">
              <img src={mobile03} alt="WhatNxt Prep mobile app interface" className="w-full max-w-[300px] sm:max-w-none mx-auto" width="400" height="600" />
            </div>
            <div className="flex-1 flex flex-col gap-6 lg:gap-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 lg:gap-6">
                  <LayoutGrid className={`w-6 h-6 lg:w-8 lg:h-8 ${feature.iconColor} shrink-0 mt-1`} aria-hidden="true" />
                  <p className="font-bold text-lg sm:text-xl lg:text-[26px] leading-tight">
                    {feature.text} {feature.highlight && <span className="text-[#368DFF]">{feature.highlight}</span>} {feature.rest}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <p className="text-dark font-semibold text-2xl sm:text-3xl lg:text-[32px]">
              All India Mock test & more premium features
            </p>
            <p className="text-[#368DFF] font-bold text-xl sm:text-2xl">COMING SOON!</p>
          </div>
        </div>
      </div>
    </section>
  );
};


export default PrepFeatures;
