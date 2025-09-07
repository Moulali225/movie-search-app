import React from "react";

const Home = () => {
  return (
    <div className="relative mx-auto mt-20 w-[80vw] h-[70vh] rounded-lg overflow-hidden">
      <img 
        src="https://plus.unsplash.com/premium_photo-1710961232986-36cead00da3c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW92aWVzfGVufDB8fDB8fHww" 
        alt="Movie Banner" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <h1 className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-white">
        Welcome To MovieApp
      </h1>
    </div>
  );
};

export default Home;
