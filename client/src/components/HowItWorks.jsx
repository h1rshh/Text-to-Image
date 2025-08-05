import React from 'react';
import '../index.css'
import {motion} from 'framer-motion'

const HowItWorks = () => {
  return (
    <motion.div className="flex flex-col justify-center items-center text-center my-24 px-4" initial={{opacity: 0.2, y:100}} transition={{duration:0.8}} whileInView={{opacity: 1, y:0}} viewport={{once: true}}>
      {/* Tagline */}
      <div className="text-sm sm:text-base inline-flex items-center bg-white gap-2 px-6 py-1 rounded-full border border-neutral-400 text-stone-500 shadow-sm">
        <p>How It Works</p>
      </div>

      {/* Main Heading */}
      <h2 className="text-3xl sm:text-5xl font-semibold mt-10 max-w-3xl leading-tight">
        Transform <span className="text-blue-600">Text to Images</span> Instantly with AI
      </h2>

      {/* Subtext */}
      <p className="text-neutral-600 mt-6 max-w-xl text-sm sm:text-lg">
        Type your imagination, and our AI turns it into visually stunning images — effortlessly and quickly.
      </p>

      {/* Steps Section */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-6xl">
        {[
          {
            title: "1. Enter Your Prompt",
            description: "Type in any creative idea, description, or scene you want turned into an image."
          },
          {
            title: "2. Let AI Work Its Magic",
            description: "Our model processes your prompt and starts generating your image in real-time."
          },
          {
            title: "3. View & Download",
            description: "Preview the results and download the images you like instantly."
          }
        ].map((step, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center text-center"
          >
            {/* Animated ring or pulse effect */}
            <div className="w-14 h-14 mb-4 rounded-full bg-blue-100 flex items-center justify-center animate-pulse">
              <span className="text-xl font-bold text-blue-600">{index + 1}</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <p className="mt-12 text-neutral-500 text-sm">No design skills required. Just imagination.</p>
    </motion.div>
  );
};

export default HowItWorks;
