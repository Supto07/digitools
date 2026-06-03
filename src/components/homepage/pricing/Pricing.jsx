import React, { useState } from "react";

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState("Pro");

  const plans = [
    {
      name: "Starter",
      tagline: "Perfect for getting started",
      price: "$0",
      features: [
        "Access to 10 free tools",
        "Basic templates",
        "Community support",
        "1 project per month"
      ],
      buttonText: "Get Started Free"
    },
    {
      name: "Pro",
      tagline: "Best for professionals",
      price: "$29",
      features: [
        "Access to all premium tools",
        "Unlimited templates",
        "Priority support",
        "Unlimited projects",
        "Cloud sync",
        "Advanced analytics"
      ],
      buttonText: "Start Pro Trial",
      isPopular: true
    },
    {
      name: "Enterprise",
      tagline: "For teams and businesses",
      price: "$99",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "Custom branding"
      ],
      buttonText: "Contact Sales"
    }
  ];

  return (
    <div className="w-full bg-white py-20">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1f2937] mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.name;

            return (
              <div
                key={plan.name}
                onClick={() => setSelectedPlan(plan.name)}
                className={`border rounded-3xl p-8 transition-all duration-300 relative cursor-pointer flex flex-col justify-between min-h-[550px] ${
                  isSelected
                    ? "bg-[#6322ef] text-white border-[#6322ef] shadow-xl scale-105 z-10"
                    : "bg-[#f9fafb] text-gray-800 border-gray-100 shadow-sm hover:shadow-md"
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-amber-100 text-amber-700 text-xs font-bold px-4 py-1 rounded-full border border-amber-200">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                  <p className={`text-sm mb-6 ${isSelected ? "text-purple-100" : "text-gray-500"}`}>
                    {plan.tagline}
                  </p>

                  <div className="flex items-baseline mb-8">
                    <span className="text-5xl font-extrabold tracking-tight">{plan.price}</span>
                    <span className={`text-sm ml-2 ${isSelected ? "text-purple-200" : "text-gray-400"}`}>
                      /Month
                    </span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm font-medium">
                        <svg
                          className={`w-4 h-4 flex-shrink-0 ${isSelected ? "text-white" : "text-emerald-500"}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span className={isSelected ? "text-purple-100" : "text-gray-600"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan(plan.name);
                  }}
                  className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all shadow-sm ${
                    isSelected
                      ? "bg-white text-[#6322ef] hover:bg-purple-5"
                      : "bg-[#6322ef] text-white hover:bg-[#511ad6]"
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Pricing;