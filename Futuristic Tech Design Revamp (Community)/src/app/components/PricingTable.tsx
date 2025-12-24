import { useState, Fragment } from "react";
import { Check, Zap, Tv, AlertCircle } from "lucide-react";

interface PricingData {
  months: number;
  options: {
    label: string;
    prices: number[];
  }[];
}

const pricingData: PricingData[] = [
  {
    months: 1,
    options: [
      { label: "VOD", prices: [8.00, 9.50, 11.00, 12.50, 14.00] },
      { label: "+1 Extra", prices: [9.00, 10.75, 12.50, 14.25, 16.00] },
      { label: "+2 Extras", prices: [10.00, 12.00, 13.00, 16.00, 18.00] },
    ],
  },
  {
    months: 3,
    options: [
      { label: "VOD", prices: [22.00, 26.50, 31.00, 35.50, 40.00] },
      { label: "+1 Extra", prices: [25.00, 30.25, 35.50, 40.75, 46.00] },
      { label: "+2 Extras", prices: [28.00, 34.00, 40.00, 46.00, 52.00] },
    ],
  },
  {
    months: 6,
    options: [
      { label: "VOD", prices: [37.00, 46.00, 55.00, 64.00, 73.00] },
      { label: "+1 Extra", prices: [43.00, 53.50, 64.00, 74.50, 85.00] },
      { label: "+2 Extras", prices: [52.00, 61.00, 73.00, 85.00, 97.00] },
    ],
  },
  {
    months: 12,
    options: [
      { label: "VOD", prices: [69, 87, 105, 123, 141] },
      { label: "+1 Extra", prices: [81, 102, 123, 144, 165] },
      { label: "+2 Extras", prices: [93, 117, 141, 165, 189] },
    ],
  },
];

const connections = [1, 2, 3, 4, 5];

export function PricingTable() {
  const [selectedPlan, setSelectedPlan] = useState<{
    months: number;
    connections: number;
    option: string;
  } | null>(null);



  return (
    <div className="relative z-10 w-full h-full p-6 bg-transparent">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-block mb-3">
          <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 p-[2px] rounded-2xl">
            <div className="bg-slate-950/80 backdrop-blur-sm px-6 py-2 rounded-2xl">
              <h1 className="text-4xl font-black tracking-wider">
                <span className="text-white">GOT </span>
                <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  JUSTO?
                </span>
              </h1>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
          <h2 className="text-2xl font-black tracking-wide">
            <span className="bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
              VOD
            </span>
            <span className="text-cyan-400 ml-2">SUBSCRIPTIONS</span>
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
        </div>
        <p className="text-slate-400 text-xs">
          Select Your Perfect Streaming Package
        </p>
      </div>

      {/* Pricing Grid */}
      {pricingData.map((plan, planIndex) => (
        <div key={plan.months} className="mb-6 relative">
          {/* Divider Line */}
          {planIndex > 0 && (
             <div className="absolute -top-3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
          )}
          
          <div className="grid grid-cols-[max-content_repeat(5,max-content)] justify-center gap-2">
             {/* Header Row: Month Card + Connections */}
             
             {/* Month Card */}
             <div className="flex items-center justify-center">
               <div className="relative group w-full h-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl blur-md opacity-40"></div>
                  <div className="relative w-full h-full bg-slate-900/90 backdrop-blur-xl border-2 border-orange-400/60 rounded-xl p-[30px] flex flex-col items-center justify-center gap-1">
                    {plan.months === 12 && (
                       <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg shadow-orange-500/50 whitespace-nowrap z-10">
                         BEST VALUE
                       </div>
                    )}
                    <div className="text-3xl font-black text-white leading-none" style={{ textShadow: '0 0 20px rgba(251, 146, 60, 0.5)' }}>
                      {plan.months}
                    </div>
                    <div className="text-[10px] font-black text-orange-300 uppercase tracking-wider leading-none">
                      {plan.months === 1 ? "Month" : "Months"}
                    </div>
                  </div>
               </div>
             </div>

             {/* Connection Headers */}
             {connections.map((conn) => (
               <div key={conn} className="text-center">
                 <div className="relative bg-slate-900/60 backdrop-blur-xl border-2 border-cyan-400/60 rounded-lg p-[30px] shadow-lg h-full flex flex-col items-center justify-center" style={{ boxShadow: '0 0 15px rgba(34, 211, 238, 0.3)' }}>
                   <div className="text-lg font-black text-white leading-none" style={{ textShadow: '0 0 20px rgba(34, 211, 238, 0.5)' }}>{conn}</div>
                   <div className="text-[7px] font-black text-cyan-300 uppercase tracking-wider mt-1">
                     {conn > 1 ? "Connections" : "Connection"}
                   </div>
                 </div>
               </div>
             ))}

             {/* Option Rows */}
             {plan.options.map((option, optionIndex) => (
                <div key={option.label} style={{ display: 'contents' }}>
                  {/* Option Label */}
                  <div className="flex items-center mt-1">
                    <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 text-slate-950 p-[30px] rounded-lg font-black text-center w-full border-2 border-orange-300/80 shadow-lg h-full flex items-center justify-center" style={{ boxShadow: '0 0 15px rgba(251, 146, 60, 0.4)' }}>
                      <div className="text-[10px] uppercase tracking-wider" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>{option.label}</div>
                    </div>
                  </div>

                  {/* Prices */}
                  {option.prices.map((price, priceIndex) => (
                    <div key={priceIndex} className="group mt-1">
                      <div
                        className="w-full h-full relative overflow-hidden"
                      >
                         {/* Glass Card */}
                        <div
                          className="relative bg-slate-900/40 backdrop-blur-xl border-2 border-purple-500/50 rounded-lg p-[30px] transition-all h-full flex flex-col items-center justify-center hover:border-purple-400/80 hover:shadow-[0_0_15px_rgba(192,132,252,0.4)]"
                        >
                          <div className="text-base font-black text-white" style={{ textShadow: '0 0 15px rgba(192, 132, 252, 0.6)' }}>
                            ${price.toFixed(2)}
                          </div>
                          <div className="text-[6px] text-purple-300 uppercase tracking-wider font-black">
                            USD
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
             ))}
          </div>
        </div>
      ))}

      {/* Footer - Available Extras */}
      <div className="mt-6 flex justify-center">
        <div className="bg-slate-900/60 backdrop-blur-xl border-2 border-cyan-400/50 rounded-xl p-3 w-2/3" style={{ boxShadow: '0 0 15px rgba(34, 211, 238, 0.2)' }}>
          <h3 className="text-xs font-black text-white mb-2 flex items-center justify-center gap-2" style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.5)' }}>
            <Tv className="w-3 h-3 text-cyan-400" />
            Available Extras
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-cyan-400/40 rounded-lg p-2 flex flex-col items-center text-center gap-1 group hover:border-cyan-300/60 transition-all">
              <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full p-1.5 shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform">
                <Tv className="w-3 h-3 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-black text-white leading-tight">24/7 Channels</div>
              </div>
            </div>
            <div className="bg-slate-900/50 backdrop-blur-xl border border-red-400/40 rounded-lg p-2 flex flex-col items-center text-center gap-1 group hover:border-red-300/60 transition-all">
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-full p-1.5 shadow-lg shadow-red-500/30 group-hover:scale-110 transition-transform">
                <AlertCircle className="w-3 h-3 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-black text-white leading-tight">Adult Content</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}