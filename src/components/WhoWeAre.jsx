import image1 from '../assets/images/people/image1.jpg';
import image2 from '../assets/images/people/image2.jpg';
import image3 from '../assets/images/people/image3.jpg';

const WhoWeAre = () => {
  const decorativeSigns = [
    { color: 'text-gray-300' },
    { color: 'text-red-700' },
    { color: 'text-amber-400' },
    { color: 'text-gray-300' },
    { color: 'text-gray-300' },
    { color: 'text-gray-300' },
    { color: 'text-gray-300' },
    { color: 'text-blue-500' },
    { color: 'text-purple-500' },
    { color: 'text-gray-300' },
    { color: 'text-gray-300' },
    { color: 'text-gray-300' },
  ];

  return (
    <section className="pt-16 sm:pt-20 lg:pt-25 px-4 sm:px-6 lg:px-20 pb-8 bg-white">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-18 items-center">
          <div className="relative flex items-center gap-4 w-full min-h-[500px] lg:min-h-[620px]">
            <div className="grid grid-cols-2 gap-4" aria-hidden="true">
              {decorativeSigns.map((sign, index) => (
                <div key={index} className={`${sign.color} text-base`}>+</div>
              ))}
            </div>
            <div className="flex flex-row items-center justify-center flex-1 gap-3 sm:gap-5">
              <div className="rounded-[20px] overflow-hidden min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] h-[400px] sm:h-[480px] lg:h-[540px] w-full mt-12 sm:mt-16 lg:mt-20">
                <img 
                  src={image1} 
                  alt="Student studying" 
                  className="w-full h-full object-cover"
                  width="200"
                  height="540"
                />
              </div>
              <div className="rounded-[20px] overflow-hidden min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] h-[400px] sm:h-[480px] lg:h-[540px] w-full mb-12 sm:mb-16 lg:mb-20">
                <img 
                  src={image2} 
                  alt="Students collaborating" 
                  className="w-full h-full object-cover"
                  width="200"
                  height="540"
                />
              </div>
              <div className="rounded-[20px] overflow-hidden min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] h-[400px] sm:h-[480px] lg:h-[540px] w-full my-8 sm:my-10 lg:my-10">
                <img 
                  src={image3} 
                  alt="Student with laptop" 
                  className="w-full h-full object-cover"
                  width="200"
                  height="540"
                />
              </div>
            </div>
          </div>
          <div className="relative flex flex-col items-start justify-center gap-8 lg:gap-12 max-w-full lg:max-w-[600px]">
            <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-extrabold leading-tight">
              <span className="text-[#368dff]">Who </span>
              <span className="text-dark font-semibold">we are?</span>
            </h2>
            <div className="flex flex-col gap-6 lg:gap-8">
              <p className="text-xl sm:text-2xl lg:text-[28px] font-semibold leading-tight text-dark">
                Feeling lost on your path to college? Whatnxt is here!
              </p>
              <p className="text-[#84859A] font-medium text-base sm:text-lg lg:text-xl text-justify leading-[130%]">
                Welcome to whatnxt, the best place to get help passing the Common University Entrance Exam (CUET) and starting your academic career.
                <br />
                We make CUET prep a breeze, connect you with a supportive community, and unlock a world of educational resources.
              </p>
              <p className="text-[#368dff] font-semibold text-base sm:text-lg lg:text-xl italic leading-[130%]">
                Start your CUET preparation journey today!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
