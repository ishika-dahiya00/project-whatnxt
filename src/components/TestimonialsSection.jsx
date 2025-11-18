import people01 from '../assets/images/people/people01.jpg';
import people02 from '../assets/images/people/people02.jpg';
import people03 from '../assets/images/people/people03.jpg';
import { Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Alisha Micheal",
      role: "Graphic Designer",
      rating: 5,
      text: "You made it so simple. My new site is so much faster and easier to work with than my old site.",
      image: people01
    },
    {
      name: "Curtis Rhodes",
      role: "Digital Marketer",
      rating: 5,
      text: "Simply the best. Better than all the rest. I'd recommend this product to beginners and advanced users.",
      image: people02
    },
    {
      name: "Lucas Mann",
      role: "Student",
      rating: 5,
      text: "Must have book for all, who want to be Product Designer or Interaction Designer.",
      image: people03
    }
  ];

  return (
    <section className="pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-20 lg:pb-25 px-4 sm:px-6 lg:px-12 xl:px-50 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-12 lg:gap-20">
          <div className="flex flex-col items-center justify-center gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-8 lg:px-12 xl:px-37 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold leading-tight">
              What <span className="text-[#368DFF] font-bold">people say</span> about us
            </h2>
            <p className="text-xl sm:text-2xl lg:text-[28px] text-[#84859A] font-medium leading-relaxed max-w-3xl">
              With lots of unique blocks, you can easily build a <br className="hidden sm:block" /> page without coding. Build your next landing <br className="hidden sm:block" /> page.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
            {testimonials.map((testimonial, index) => (
              <article key={index} className="bg-[#FAFBFC] py-8 lg:py-12 px-6 lg:px-7 relative pt-16 lg:pt-20 rounded-lg">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <img 
                    src={testimonial.image} 
                    alt={`${testimonial.name}, ${testimonial.role}`}
                    className="w-16 h-16 lg:w-20 lg:h-20 rounded-full object-cover border-4 border-white"
                    width="80"
                    height="80"
                  />
                </div>
                <div className="flex flex-col items-center gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <h4 className="text-lg lg:text-xl font-normal text-center text-[#368DFF]">{testimonial.name}</h4>
                    <p className="text-[#3F4254] font-semibold text-xs sm:text-sm text-center">{testimonial.role}</p>
                  </div>
                  <div className="flex justify-center gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-[#FFC107] text-lg" aria-hidden="true">★</span>
                    ))}
                  </div>
                </div>
                <Quote className="text-[#B5B5C3] scale-x-[-1] w-6 h-6 mb-2" aria-hidden="true" />
                <blockquote className="text-[#84859A] text-center text-xs sm:text-sm italic leading-relaxed">
                  "{testimonial.text}"
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
