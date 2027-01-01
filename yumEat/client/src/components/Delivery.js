import React from "react";

function Delivery() {
  return (
    <div className="h-[500px] w-full py-4 px-4 flex flex-col items-center">
      <p className="text-orange-800 text-2xl font-bold">Quick Delivery App</p>
      <div className="max-w-[1520px] mx-auto grid md:grid-cols-2">
        <img
          className="w-[500px] mx-auto my-4"
          src="https://res.cloudinary.com/ehizeex-shop/image/upload/v1672676822/NetflixApp/FC_two_phones.6ec9a842f905769677f9_m91off.webp"
          alt=""
        />
        <div className="flex flex-col justify-center">
          <p className="text-green-500 font-bold">Get the App</p>
          <h1 className="sm:text-3xl md:tex-4xl font-bold py-2">
            Limitless convenience on demand
          </h1>
          <p>
            Providing north indian cuisine at highly discounted prices Savoury
            souces and authentic indian spices Waiting for you to enjoy the real
            taste of traditional dishes straight from their origin
          </p>
          <button className="rounded-md bg-black text-green-600 my-4 mx-auto w-[150px] h-[60px] md:mx-0 py-3">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default Delivery;
