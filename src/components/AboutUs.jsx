import React from "react";
import SlideFadeInSection from "./SlideFadeInSection";

export default function AboutUs() {
  return (
   <SlideFadeInSection id="about" className="bg-[#fff8f6] py-12 px-4">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">
    
    {/* About Us Section */}
    <div className="mt-14 mb-10 p-6 flex items-center justify-center  hover:bg-white hover:shadow-md hover:animate-shake rounded-lg transition-all duration-300">
    <div className= "text-center">
      <h2 className="text-3xl font-bold text-[#d99382] mb-4">About Vhikkie’s Collections</h2>
      <p className="text-gray-700 leading-relaxed">
        Vhikkie’s Collections is your go-to brand for stylish, elegant, and affordable fashion — with a focus on quality unisex clothing.  
We help you express your unique style with confidence through carefully selected pieces that blend comfort, trend, and individuality.  
Because you deserve to be seen and celebrated.
      </p>
      <p className="text-gray-700 mt-4">
        We deliver across Nigeria and provide a seamless shopping experience with both WhatsApp and online orders.
        Thank you for choosing us to elevate your fashion journey!
      </p>
    </div>
    </div>

    {/* Testimonials with Images */}
     <div className="mt-1 mb-4 p-6 flex items-center justify-center  hover:bg-white hover:shadow-md hover:animate-shake rounded-lg transition-all duration-300">
    <div className= "">
      <h3 className="text-2xl font-semibold text-[#d99382] mb-6">Customer Testimonials</h3>
      <div className="space-y-6">
        
        {/* Testimonial 1 */}
        <div className="bg-white p-4 rounded shadow-md flex items-start gap-4">
          <img 
             src="/images/tunde.jpg"
              alt="Customer Tunde"
              className="w-14 h-14 rounded-full object-cover"
          />
          <div>
              <p className="text-sm italic">
                    "Very affordable and I love the packaging. Vhikkie is the best!"
                  </p>
                  <span className="block mt-1 text-sm font-medium text-[#d99382]">
                    Tunde – Lagos
                  </span>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="bg-white p-4 rounded shadow-md flex items-start gap-4">
          <img 
            src="/images/ada.jpg"
                  alt="Customer Ada"
                  className="w-14 h-14 rounded-full object-cover"
          />
          <div>
           <p className="text-sm italic">
               "I got my bag within 2 days and it's so fine 😍"
              </p>
            <span className="block mt-1 text-sm font-medium text-[#d99382]">Ada – Abuja</span>
          </div>
        </div>

         {/* Testimonial 3 */}
            <div className="bg-white rounded-lg p-4 shadow">
              <div className="flex items-center space-x-4">
                <img
                  src="/images/kemi.jpg"
                  alt="Customer Kemi"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm italic">
                    "Customer service was top-notch. I’ll definitely order again."
                  </p>
                  <span className="block mt-1 text-sm font-medium text-[#d99382]">Kemi – Ibadan</span>
                </div>
              </div>
            </div>
            </div>

      </div>
    </div>
  </div>
</SlideFadeInSection>
  );
}
