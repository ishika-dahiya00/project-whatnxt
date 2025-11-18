import collegeMates from '../assets/images/people/college-mates-studying-together.jpeg';
import koreanGirl from '../assets/images/people/potrait-smiling-korean-girl.jpeg';
import kidTest from '../assets/images/people/high-angle-kid-cheating-school-test.jpeg';
import friendsMobiles from '../assets/images/people/smiley-friends-using-mobiles.jpeg';
import screenImage from '../assets/images/people/screen Image.jpeg';
import worldDots from '../assets/images/decorations/world-dots.png';

const CommunityBenefits = () => {
  const benefits = [
    "Join your favourite community channel for updates, mutual learning & growth.",
    "Interact & share information through community threads.",
    "Send one to one message to fellow learners & help each other in CUET preparation.",
    "Receive timely updates on CUET admission and other relevant news, ensuring you're always up-to-date."
  ];

  const galleryImages = [
    { src: koreanGirl, alt: "Smiling Korean girl" },
    { src: kidTest, alt: "Student taking test" },
    { src: friendsMobiles, alt: "Friends using mobile devices" },
    { src: screenImage, alt: "Mobile app interface" },
  ];

  return (
    <section className="bg-white py-5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0">
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col lg:flex-row gap-2.5">
            <div className="bg-[#BDBDBD] overflow-hidden w-full lg:w-1/2 h-[300px] sm:h-[400px] lg:h-[515px]">
              <img 
                src={collegeMates} 
                alt="College mates studying together" 
                className="w-full h-full object-cover"
                width="715"
                height="515"
              />
            </div>
            <div className="bg-dark text-white flex flex-col relative overflow-hidden w-full lg:w-1/2 h-auto lg:h-[515px] p-6 sm:p-10 lg:pt-20 lg:px-10 lg:pb-20 gap-8 lg:gap-12">
              <img 
                src={worldDots} 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none z-0"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col gap-8 lg:gap-12">
                <div className="flex flex-col">
                  <h3 className="text-sm sm:text-base font-bold text-[#8C63EE] uppercase tracking-[2px] mb-2">
                    Bright Communities
                  </h3>
                  <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold">
                    Join CUET aspirant community to stay up-to-date
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex py-4 lg:py-5 pl-3 lg:pl-4 pr-3 lg:pr-4 gap-3 lg:gap-4 min-h-20 lg:min-h-[100px] max-h-[100px] bg-white/5 backdrop-blur-[20px] rounded-lg"
                    >
                      <div className="flex items-start pt-1">
                        <span className="text-white/20 text-2xl lg:text-[32px] font-bold">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="border-l-2 border-white/20 text-white font-medium text-xs sm:text-sm pl-3 lg:pl-4 leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {galleryImages.map((image, index) => (
              <div key={index} className="overflow-hidden h-[150px] sm:h-[180px] lg:h-[210px]">
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-full object-cover"
                  width={index === 0 || index === 2 ? 528 : index === 1 ? 315 : 316}
                  height="210"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default CommunityBenefits;
