import { BookOpen, Users, GraduationCap } from 'lucide-react';
import subsectionDots from '../assets/images/decorations/subsection-dots.svg fill.png';

const FeaturesSection = () => {
  const features = [
    {
      icon: BookOpen,
      iconBg: '#FFF6E8',
      iconColor: '#FEB749',
      title: "CUET Preparation",
      description: "Select your CUET subjects, view chapters & topics, prepare through free previous year question papers and track your subject wise progress."
    },
    {
      icon: Users,
      iconBg: '#EEEFFC',
      iconColor: '#7079f0',
      title: "Bright Communities",
      description: "Join a thriving group of academicians, mentors, and students who are passionate about making CUET prep a friendly, exciting & fun knowledge acquiring/sharing experience!"
    },
    {
      icon: GraduationCap,
      iconBg: '#FFF2EE',
      iconColor: '#EE8983',
      title: "College Exploration",
      description: "Explore variety of institutions providing admissions through CUET exam. Learn about different colleges from which CUET affiliated universities and make wise decisions about your future academic pursuit."
    }
  ];

  return (
    <section className="bg-white relative py-16 sm:py-20 lg:py-25">
      <img 
        src={subsectionDots} 
        alt="" 
        className="absolute top-0 left-0 z-0"
        aria-hidden="true"
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-20">
        <div className="flex flex-col items-center justify-center gap-10 lg:gap-[50px] relative z-10">
          <div className="flex flex-col items-center justify-center gap-4 sm:gap-6 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[52px] text-dark font-semibold">
              <span className="text-[#368DFF] font-extrabold">What</span> We Offer
            </h2>
            <p className="text-xl sm:text-2xl lg:text-[28px] text-[#3F4254] font-medium">
              Our key features for student's success
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 w-full gap-6 lg:gap-8 px-4 sm:px-8 lg:px-[150px]">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <article 
                  key={index} 
                  className="bg-[#FAFBFC] rounded-xl text-center p-6 sm:p-8 lg:pt-10 lg:px-8 lg:pb-8"
                >
                  <div className="flex flex-col items-center justify-center gap-6 lg:gap-8">
                    <div 
                      className="flex items-center justify-center rounded-[40px] w-24 h-24 lg:w-[120px] lg:h-[120px]"
                      style={{ backgroundColor: feature.iconBg }}
                    >
                      <IconComponent 
                        size={50} 
                        style={{ color: feature.iconColor }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <h3 className="text-xl sm:text-2xl font-semibold text-dark mb-4 lg:mb-6">{feature.title}</h3>
                      <p className="text-[#84859A] text-sm sm:text-base font-medium text-center leading-[130%]">{feature.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
