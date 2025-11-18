import footerBg from '../assets/images/footer_bg.png';
import logo from '../assets/images/logo.png';
import googlePlay from "../assets/images/google-play.jpeg";
import appStore from "../assets/images/app-store.jpeg";

const Footer = () => {
  return (
    <footer 
      className="bg-[#F7F9FC] border-b-8 border-[#3d8bfd] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-20">
        <div className="text-center flex flex-col gap-8 lg:gap-10 pt-10 lg:pt-12">
          <div className="flex flex-col items-center justify-center gap-6 lg:gap-9">
            <div className="flex justify-center">
              <img
                src={logo}
                alt="WhatNxt Logo"
                className="h-16 sm:h-20 w-auto"
                width="200"
                height="80"
              />
            </div>
            <div className="flex flex-col gap-3 lg:gap-4 items-center justify-center">
              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-semibold">
                Start your CUET Preparation Today!
              </h2>
              <p className="text-xl sm:text-2xl lg:text-[28px] font-semibold text-center uppercase text-[#3d8bfd] tracking-[2px]">
                DOWNLOAD APP NOW!
              </p>
            </div>
          </div>
          <div className="flex justify-center gap-4 lg:gap-5">
            <a href="#" aria-label="Download WhatNxt on Google Play">
              <img 
                src={googlePlay} 
                alt="Get it on Google Play" 
                className="h-10 cursor-pointer hover:opacity-80 transition-opacity"
                width="130"
                height="40"
              />
            </a>
            <a href="#" aria-label="Download WhatNxt on App Store">
              <img 
                src={appStore} 
                alt="Download on App Store" 
                className="h-10 cursor-pointer hover:opacity-80 transition-opacity"
                width="130"
                height="40"
              />
            </a>
          </div>
        </div>
        <div className="px-4 sm:px-8 lg:px-12 xl:px-50 flex flex-col">
          <div className="border border-white/50 mt-8 lg:mt-12 mb-8 lg:mb-12" />
          <div className="flex flex-col sm:flex-row flex-wrap justify-between items-center gap-4 pb-6 lg:pb-8">
            <p className="text-xs sm:text-sm text-[#3D8BFD]">EDUSPHERE TECHNOLOGIES LLP ©2024. All Rights Reserved.</p>
            <nav className="flex flex-wrap gap-4 sm:gap-8 lg:gap-12 text-dark">
              <a href="#" className="text-sm sm:text-base text-dark hover:underline transition">Terms & Conditions</a>
              <a href="#" className="text-sm sm:text-base text-dark hover:underline transition">Privacy Policy</a>
              <a href="#" className="text-sm sm:text-base text-dark hover:underline transition">Cookies</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
