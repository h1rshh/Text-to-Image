import React from 'react';
import {motion} from 'framer-motion'

const testimonialsData = [
  {
    name: "Aarav Mehta",
    feedback: "This platform made image generation so easy and fast! The results are stunning and perfect for my design projects.",
  },
  {
    name: "Priya Sharma",
    feedback: "As a content creator, I love how quickly I can bring my ideas to life. Highly recommend this tool to anyone in digital media!",
  },
  {
    name: "Rahul Verma",
    feedback: "Great experience overall. The UI is clean, and the image quality is top-notch. It's my go-to tool now!",
  },
];

const Testimonials = () => {
  return (
    <motion.div className='flex flex-col items-center justify-center my-20 py-12 px-4 sm:px-10' initial={{opacity: 0.2, y:100}} transition={{duration:0.8}} whileInView={{opacity:1, y:0}} viewport={{once:true}}>
      <h1 className='text-3xl sm:text-4xl font-semibold mb-2 text-center'>Customer Testimonials</h1>
      <p className='text-gray-500 mb-12 text-center'>What Our Users Are Saying</p>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full'>
        {testimonialsData.map((testimonial, index) => (
          <div key={index} className='bg-white shadow-md rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition duration-300'>
            <p className='text-gray-700 mb-4 italic'>" {testimonial.feedback} "</p>
            <p className='text-sm font-semibold text-gray-800'>- {testimonial.name}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Testimonials;
