import { useState } from "react";

const plans = [
  { name: "Arcade", monthly: 9, yearly: 90, icon: "🎮" },
  { name: "Advanced", monthly: 12, yearly: 120, icon: "🕹️" },
  { name: "Pro", monthly: 15, yearly: 150, icon: "🎯" },
];

const addons = [
  {
    id: "online",
    name: "Online service",
    description: "Access to multiplayer games",
    monthly: 1,
    yearly: 10,
  },
  {
    id: "storage",
    name: "Larger storage",
    description: "Extra 1TB of cloud save",
    monthly: 2,
    yearly: 20,
  },
  {
    id: "profile",
    name: "Customizable Profile",
    description: "Custom theme on your profile",
    monthly: 2,
    yearly: 20,
  },
];

const steps = [
  { number: 1, title: "YOUR INFO" },
  { number: 2, title: "SELECT PLAN" },
  { number: 3, title: "ADD-ONS" },
  { number: 4, title: "SUMMARY" },
];

function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [plan, setPlan] = useState("Arcade");
  const [yearly, setYearly] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const currentPlan = plans.find((item) => item.name === plan);

  const planPrice = yearly
    ? currentPlan.yearly
    : currentPlan.monthly;

  const totalAddons = selectedAddons.reduce((total, id) => {
    const addon = addons.find((item) => item.id === id);
    return total + (yearly ? addon.yearly : addon.monthly);
  }, 0);

  const total = planPrice + totalAddons;

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "This field is required";
    }

    if (!email.trim()) {
      newErrors.email = "This field is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!phone.trim()) {
      newErrors.phone = "This field is required";
    } else if (!/^[+]?[\d\s()-]{7,20}$/.test(phone)) {
      newErrors.phone = "Enter a valid phone number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !validateForm()) return;

    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const changePlan = () => {
    setStep(2);
  };

  return (
    <main className="min-h-screen bg-[#eef5ff] flex items-center justify-center p-4 md:p-8 font-['Ubuntu',sans-serif]">

      <div className="w-full max-w-[940px] min-h-[600px] bg-white rounded-2xl shadow-sm p-3 md:p-4 flex flex-col md:flex-row">

        {/* Sidebar */}

        <aside className="relative overflow-hidden md:w-[275px] min-h-[170px] md:min-h-[568px] rounded-xl bg-[#483eff] p-8 text-white">

          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#ffaf7e] rounded-full opacity-90"></div>
          <div className="absolute -bottom-20 -right-14 w-64 h-44 bg-[#f9818e] rounded-full rotate-[-25deg]"></div>
          <div className="absolute bottom-10 right-8 w-20 h-20 border-[12px] border-[#6258ff] rounded-full"></div>

          <div className="relative z-10 flex md:flex-col justify-center md:justify-start gap-5 md:gap-7">

            {steps.map((item) => (
              <div
                key={item.number}
                className="flex items-center gap-4"
              >
                <div
                  className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center text-sm font-bold transition ${
                    step === item.number
                      ? "bg-[#bee2fb] text-[#02295a] border-[#bee2fb]"
                      : "border-white text-white"
                  }`}
                >
                  {item.number}
                </div>

                <div className="hidden md:block">
                  <p className="text-xs text-[#c6c3ff]">
                    STEP {item.number}
                  </p>
                  <p className="text-sm font-bold tracking-wider">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </aside>

        {/* Main Content */}

        <section className="flex-1 flex flex-col px-4 md:px-16 py-8 md:py-10">

          <div className="flex-1">

            {/* STEP 1 */}

            {step === 1 && (
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#02295a] mb-3">
                  Personal info
                </h1>

                <p className="text-[#9699ab] mb-9 leading-relaxed">
                  Please provide your name, email address, and phone number.
                </p>

                <div className="space-y-5">

                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-[#02295a]">
                        Name
                      </label>
                      {errors.name && (
                        <span className="text-xs font-bold text-red-500">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <input
                      type="text"
                      placeholder="e.g. Stephen King"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full border rounded-lg px-4 py-3 outline-none text-[#02295a] font-medium placeholder:text-[#9699ab] focus:border-[#483eff] ${
                        errors.name ? "border-red-500" : "border-[#d6d9e6]"
                      }`}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-[#02295a]">
                        Email Address
                      </label>
                      {errors.email && (
                        <span className="text-xs font-bold text-red-500">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <input
                      type="email"
                      placeholder="e.g. stephenking@lorem.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full border rounded-lg px-4 py-3 outline-none text-[#02295a] font-medium placeholder:text-[#9699ab] focus:border-[#483eff] ${
                        errors.email ? "border-red-500" : "border-[#d6d9e6]"
                      }`}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-sm font-medium text-[#02295a]">
                        Phone Number
                      </label>
                      {errors.phone && (
                        <span className="text-xs font-bold text-red-500">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    <input
                      type="tel"
                      placeholder="e.g. +1 234 567 890"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full border rounded-lg px-4 py-3 outline-none text-[#02295a] font-medium placeholder:text-[#9699ab] focus:border-[#483eff] ${
                        errors.phone ? "border-red-500" : "border-[#d6d9e6]"
                      }`}
                    />
                  </div>

                </div>
              </div>
            )}

            {/* STEP 2 */}

            {step === 2 && (
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#02295a] mb-3">
                  Select your plan
                </h1>

                <p className="text-[#9699ab] mb-8">
                  You have the option of monthly or yearly billing.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                  {plans.map((item) => (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => setPlan(item.name)}
                      className={`text-left border rounded-lg p-4 transition hover:border-[#483eff] ${
                        plan === item.name
                          ? "border-[#483eff] bg-[#f0efff]"
                          : "border-[#d6d9e6]"
                      }`}
                    >
                      <span className="text-3xl block mb-8">
                        {item.icon}
                      </span>

                      <h3 className="font-bold text-[#02295a]">
                        {item.name}
                      </h3>

                      <p className="text-sm text-[#9699ab] mt-1">
                        ${yearly ? item.yearly : item.monthly}/
                        {yearly ? "yr" : "mo"}
                      </p>

                      {yearly && (
                        <p className="text-xs text-[#02295a] mt-2">
                          2 months free
                        </p>
                      )}
                    </button>
                  ))}

                </div>

                <div className="mt-7 bg-[#f8f9fe] rounded-lg p-4 flex justify-center items-center gap-5 text-sm font-bold">

                  <span className={!yearly ? "text-[#02295a]" : "text-[#9699ab]"}>
                    Monthly
                  </span>

                  <button
                    type="button"
                    onClick={() => setYearly(!yearly)}
                    className="w-12 h-6 rounded-full bg-[#02295a] p-1 flex items-center"
                    aria-label="Toggle billing period"
                  >
                    <span
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        yearly ? "translate-x-6" : "translate-x-0"
                      }`}
                    ></span>
                  </button>

                  <span className={yearly ? "text-[#02295a]" : "text-[#9699ab]"}>
                    Yearly
                  </span>

                </div>
              </div>
            )}

            {/* STEP 3 */}

            {step === 3 && (
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#02295a] mb-3">
                  Pick add-ons
                </h1>

                <p className="text-[#9699ab] mb-8">
                  Add-ons help enhance your gaming experience.
                </p>

                <div className="space-y-4">

                  {addons.map((item) => (
                    <label
                      key={item.id}
                      className={`flex items-center gap-4 border rounded-lg p-4 cursor-pointer transition hover:border-[#483eff] ${
                        selectedAddons.includes(item.id)
                          ? "border-[#483eff] bg-[#f0efff]"
                          : "border-[#d6d9e6]"
                      }`}
                    >

                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(item.id)}
                        onChange={() => toggleAddon(item.id)}
                        className="w-5 h-5 accent-[#483eff] shrink-0"
                      />

                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-[#02295a]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#9699ab] mt-1">
                          {item.description}
                        </p>
                      </div>

                      <span className="text-sm text-[#483eff] font-medium whitespace-nowrap">
                        +${yearly ? item.yearly : item.monthly}/
                        {yearly ? "yr" : "mo"}
                      </span>

                    </label>
                  ))}

                </div>
              </div>
            )}

            {/* STEP 4 */}

            {step === 4 && (
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#02295a] mb-3">
                  Finishing up
                </h1>

                <p className="text-[#9699ab] mb-8">
                  Double-check everything looks OK before confirming.
                </p>

                <div className="bg-[#f8f9fe] rounded-lg p-5">

                  <div className="flex justify-between items-center pb-5 border-b border-[#d6d9e6]">

                    <div>
                      <h3 className="font-bold text-[#02295a]">
                        {plan} ({yearly ? "Yearly" : "Monthly"})
                      </h3>

                      <button
                        type="button"
                        onClick={changePlan}
                        className="text-sm text-[#9699ab] underline hover:text-[#483eff]"
                      >
                        Change
                      </button>
                    </div>

                    <span className="font-bold text-[#02295a]">
                      ${planPrice}/{yearly ? "yr" : "mo"}
                    </span>

                  </div>

                  <div className="space-y-4 pt-5">

                    {selectedAddons.length === 0 && (
                      <p className="text-sm text-[#9699ab]">
                        No add-ons selected.
                      </p>
                    )}

                    {addons
                      .filter((item) => selectedAddons.includes(item.id))
                      .map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between text-sm"
                        >
                          <span className="text-[#9699ab]">
                            {item.name}
                          </span>

                          <span className="text-[#02295a]">
                            +${yearly ? item.yearly : item.monthly}/
                            {yearly ? "yr" : "mo"}
                          </span>
                        </div>
                      ))}

                  </div>

                </div>

                <div className="flex justify-between items-center px-5 py-6">
                  <span className="text-sm text-[#9699ab]">
                    Total (per {yearly ? "year" : "month"})
                  </span>

                  <span className="text-xl font-bold text-[#483eff]">
                    ${total}/{yearly ? "yr" : "mo"}
                  </span>
                </div>

              </div>
            )}

            {/* STEP 5 - THANK YOU */}

            {step === 5 && (
              <div className="min-h-[400px] flex flex-col items-center justify-center text-center">

                <div className="w-20 h-20 rounded-full bg-[#f9818e] flex items-center justify-center text-4xl mb-6">
                  ✓
                </div>

                <h1 className="text-3xl font-bold text-[#02295a] mb-4">
                  Thank you!
                </h1>

                <p className="text-[#9699ab] leading-7 max-w-sm">
                  Thanks for confirming your subscription!
                  We hope you have fun using our platform.
                  If you ever need support, please feel free
                  to email us.
                </p>

              </div>
            )}

          </div>

          {/* Navigation Buttons */}

          {step !== 5 && (
            <div className="flex justify-between items-center mt-10">

              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="text-[#9699ab] font-bold hover:text-[#02295a] transition"
                >
                  Go Back
                </button>
              ) : (
                <span></span>
              )}

              <button
                type="button"
                onClick={() => {
                  if (step === 4) {
                    setStep(5);
                  } else {
                    handleNext();
                  }
                }}
                className={`px-6 py-3 rounded-lg text-white font-medium transition ${
                  step === 4
                    ? "bg-[#483eff] hover:bg-[#928cff]"
                    : "bg-[#02295a] hover:bg-[#164a8a]"
                }`}
              >
                {step === 4 ? "Confirm" : "Next Step"}
              </button>

            </div>
          )}

        </section>
      </div>
    </main>
  );
}

export default App;