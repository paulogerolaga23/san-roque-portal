import React from 'react';
import logo from '../assets/logo.png';

const Home = () => {
  return (
    <div className='min-h-screen '>
      <div className='container flex flex-col lg:flex-row items-center justify-center'>
        <div className='md:w-1/2 mb-8 md:mb-0 text-center lg:text-left'>
          <h1 className='text-5xl font-bold mb-2 text-gray-600'>
            B-Serve
          </h1>
          <p className='text-2xl lg:text-4xl text-gray-600 mb-6'>
            Online Account Management and Service Portal
          </p>
          <button
            type='submit'
            className='px-4 py-2 bg-indigo-950 text-white rounded-md hover:bg-indigo-800 transition'
          >
            Request Document
          </button>
          <button
            type='submit'
            className='ml-4 px-12 py-2 bg-white border border-gray-300 rounded-md hover:bg-slate-200 transition'
          >Learn More
          </button>
        </div>

        <div className='hidden lg:block w-full lg:w-1/3 flex justify-center lg:justify-end'>
          <img src={logo} alt='Logo' className='max-w-full h-auto lg:h-[500px]' />
        </div>
      </div>
    </div>
  );
};

export default Home;
