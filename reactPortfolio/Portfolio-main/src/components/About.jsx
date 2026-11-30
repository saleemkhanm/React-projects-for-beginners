import React from 'react';

const About = () => {
  return (
    <div name='about' className='w-full h-screen bg-[#0a192f] text-gray-300'>
      <div className='flex flex-col justify-center items-center w-full h-full'>
        <div className='max-w-[1000px] w-full grid grid-cols-2 gap-8'>
          <div className='sm:text-right pb-8 pl-4'>
            <p className='text-4xl font-bold inline border-b-4 border-pink-600'>
              About
            </p>
          </div>
          <div></div>
        </div>
        <div className='max-w-[1000px] w-full grid sm:grid-cols-2 gap-8 px-4'>
          <div className='sm:text-right text-4xl font-bold'>
            <p>Hi. I'm Saleem khan , nice to meet you. Please take a look around.</p>
          </div>
          {/* ADDED: second paragraph about my experience */}
          <p>
            I have built several small projects with React and I enjoy turning ideas
            into working websites.
          </p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo omnis cupiditate ratione unde illo, provident sapiente saepe nostrum dolorem aperiam, consectetur, quibusdam dignissimos nulla voluptatem inventore impedit molestiae recusandae ullam!</p>
          <div>
            <p>I am passionate about building excellent software that improves
              the lives of those around me. I specialize in creating software
              for clients ranging from individuals and small-businesses all the
              way to large enterprise corporations. What would you do if you had
              a software expert available at your fingertips?</p>
              <h4>now i want to shift ai engering</h4>
          </div>
        </div>
      </div>  
    </div>
  );
};

export default About;
