import React from 'react';
import {motion} from 'framer-motion'

// A simple checkmark icon for the feature list
const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

const BuyCredit = () => {
  const plans = [
    {
      name: 'Basic Plan',
      price: '$10',
      period: '/mo',
      features: [
        'Approx. 200 generations/mo (~3.3h Fast GPU)',
        'General commercial terms',
        'Access to member gallery',
        'Optional credit top-ups',
      ],
      buttonText: 'Subscribe',
      borderColor: 'border-gray-300',
      buttonColor: 'bg-gray-800 hover:bg-black',
    },
    {
      name: 'Standard Plan',
      price: '$30',
      period: '/mo',
      features: [
        '15h Fast GPU time/mo',
        'Unlimited Relaxed GPU time',
        'General commercial terms',
        'Access to member gallery',
        'Optional credit top-ups',
      ],
      buttonText: 'Subscribe',
      borderColor: 'border-blue-500',
      buttonColor: 'bg-blue-600 hover:bg-blue-700',
      popular: true,
    },
    {
      name: 'Pro Plan',
      price: '$60',
      period: '/mo',
      features: [
        '30h Fast GPU time/mo',
        'Unlimited Relaxed GPU time',
        'Stealth mode for privacy',
        'General commercial terms',
        'Access to member gallery',
      ],
      buttonText: 'Subscribe',
      borderColor: 'border-gray-300',
      buttonColor: 'bg-gray-800 hover:bg-black',
    },
  ];

  return (
    <motion.div className='min-h-[80vh] bg-gradient-to-b from-[#f1fdfa] to-[#fdf8ee] text-center pt-14 pb-20 px-4 sm:px-6 lg:px-8' initial={{opacity: 0.2, y: 100}} transition={{duration: 1}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}>
      <button className='border border-gray-400 text-black px-10 py-2 rounded-full mb-6 transition-colors hover:bg-gray-200'>
        Our Plans
      </button>
      <h1 className='text-center text-4xl sm:text-5xl font-bold text-black mb-4'>
        Choose Your Plan
      </h1>
      <p className="text-center text-lg text-gray-600 max-w-2xl mx-auto mb-12">
        Start creating stunning visuals with the plan that fits your creative needs.
      </p>

      {/* Pricing cards container */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`relative flex flex-col rounded-2xl border-2 ${plan.borderColor} p-8 bg-white shadow-lg transition-transform hover:scale-105`}
          >
            {plan.popular && (
              <span className="absolute top-0 -translate-y-1/2 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
                Most Popular
              </span>
            )}
            <h2 className='text-2xl font-semibold text-black mb-2'>{plan.name}</h2>
            <div className='flex items-baseline justify-center mb-6'>
              <span className='text-5xl font-extrabold text-black'>{plan.price}</span>
              <span className='text-xl font-medium text-gray-500'>{plan.period}</span>
            </div>
            
            <ul className='space-y-4 text-left mb-8 flex-grow'>
              {plan.features.map((feature, i) => (
                <li key={i} className='flex items-start'>
                  <CheckIcon />
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full text-white font-bold py-3 rounded-lg transition-all duration-300 ${plan.buttonColor}`}>
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default BuyCredit;
