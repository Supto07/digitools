import React from "react";

import {
  FaUser,
  FaCube,
  FaRocket,
} from "react-icons/fa";

const Steps = () => {
  return (
    <div className="bg-gray-100 py-20 mt-20">

      <div className="container mx-auto">

        <div className="text-center mb-14">

          <h2 className="text-5xl font-bold">
            Get Started In 3 Steps
          </h2>

          <p className="mt-4 text-gray-500">
            Start using premium digital tools in minutes.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl p-10 text-center relative">

            <div className="absolute top-5 right-5 badge badge-secondary">
              01
            </div>

            <div className="w-20 h-20 rounded-full bg-purple-100 flex justify-center items-center mx-auto text-4xl text-purple-600">
              <FaUser />
            </div>

            <h2 className="text-2xl font-bold mt-6">
              Create Account
            </h2>

            <p className="text-gray-500 mt-4">
              Sign up in seconds and access all tools.
            </p>

          </div>

          <div className="bg-white rounded-2xl p-10 text-center relative">

            <div className="absolute top-5 right-5 badge badge-secondary">
              02
            </div>

            <div className="w-20 h-20 rounded-full bg-purple-100 flex justify-center items-center mx-auto text-4xl text-purple-600">
              <FaCube />
            </div>

            <h2 className="text-2xl font-bold mt-6">
              Choose Products
            </h2>

            <p className="text-gray-500 mt-4">
              Browse tools and choose what fits your workflow.
            </p>

          </div>

          <div className="bg-white rounded-2xl p-10 text-center relative">

            <div className="absolute top-5 right-5 badge badge-secondary">
              03
            </div>

            <div className="w-20 h-20 rounded-full bg-purple-100 flex justify-center items-center mx-auto text-4xl text-purple-600">
              <FaRocket />
            </div>

            <h2 className="text-2xl font-bold mt-6">
              Start Creating
            </h2>

            <p className="text-gray-500 mt-4">
              Boost productivity using premium tools instantly.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Steps;