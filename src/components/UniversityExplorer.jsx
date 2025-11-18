import { LayoutGrid } from "lucide-react";
import mobile02 from "../assets/images/mobile02.png";

const UniversityExplorer = () => {
  const features = [
    { iconColor: 'text-[#3D8BFD]', text: 'Find all CUET participating universities at one place' },
    { iconColor: 'text-[#8C63EE]', text: 'Search among universities & save them to favorites' },
    { iconColor: 'text-[#FEB749]', text: 'Check university courses along with eligibility, fee, previous year cutoff & admission status.' },
    { iconColor: 'text-[#24C26B]', text: 'Check university details like amenities and view university campus photographs.' },
    { iconColor: 'text-[#FD6D56]', text: 'Save your favourite university for CUET application.' },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-25 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex flex-col gap-12 lg:gap-20">
          <div className="text-center flex flex-col gap-4 sm:gap-6 lg:gap-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold">
              University <span className="text-[#368DFF] font-extrabold">Explorer</span>
            </h2>
            <p className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#3F4254]">
              Explore universities & save them to favorites
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 xl:gap-25 items-center">
            <div className="flex flex-col gap-6 lg:gap-10 items-start justify-center">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 lg:gap-6 items-start">
                  <LayoutGrid className={`w-6 h-6 lg:w-8 lg:h-8 ${feature.iconColor} shrink-0 mt-1`} aria-hidden="true" />
                  <p className="font-semibold text-base sm:text-lg lg:text-xl leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center">
              <img 
                src={mobile02} 
                alt="University Explorer mobile app interface" 
                className="rounded-lg w-full max-w-[400px] sm:max-w-[500px] lg:max-w-[560px] h-auto object-contain"
                width="560"
                height="541"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UniversityExplorer;
