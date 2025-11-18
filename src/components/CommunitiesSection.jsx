import googlePlay from "../assets/images/google-play.jpeg";
import appStore from "../assets/images/app-store.jpeg";
import mobile01 from "../assets/images/mobile01.png";

const CommunitiesSection = () => {
  return (
    <section className="pt-12 sm:pt-16 lg:pt-20overflow-hidden" style={{ background: 'linear-gradient(-135deg, #C5B1F7 0%, white 20%, white 80%, #5FA8FF 100%)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex flex-col items-center justify-center text-center relative z-10">
          <div className="flex flex-col items-center justify-center gap-8 lg:gap-12">
            <div className="flex flex-col items-center justify-center gap-3">
              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold">
                Connect, Share & Grow With <br className="hidden sm:block" /> Diverse <span className="text-[#368DFF]">Communities</span>
              </h2>
              <p className="text-[#84859A] font-medium text-sm sm:text-base leading-relaxed max-w-2xl">
                Download whatnxt App to connect with diverse communities and prepare for <br className="hidden sm:block" /> your CUET Exam!
              </p>
            </div>
            <div className="flex justify-center gap-4 lg:gap-5 mb-8 lg:mb-12">
              <a href="#" aria-label="Download WhatNxt on Google Play">
                <img 
                  src={googlePlay} 
                  alt="Get it on Google Play" 
                  className="h-10 sm:h-12 lg:h-[50px] cursor-pointer hover:opacity-80 transition-opacity"
                  width="162"
                  height="50"
                />
              </a>
              <a href="#" aria-label="Download WhatNxt on App Store">
                <img 
                  src={appStore} 
                  alt="Download on App Store" 
                  className="h-10 sm:h-12 lg:h-[50px] cursor-pointer hover:opacity-80 transition-opacity"
                  width="162"
                  height="50"
                />
              </a>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <img 
              src={mobile01} 
              alt="WhatNxt mobile app screenshots" 
              className="rounded-lg w-full max-w-[500px] sm:max-w-[600px] lg:max-w-[688px] h-auto object-contain"
              width="688"
              height="336"
            />
          </div>
        </div>
      </div>
    </section>
  );
};


export default CommunitiesSection;
