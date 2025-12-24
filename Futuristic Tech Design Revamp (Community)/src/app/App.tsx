import { PricingTable } from "./components/PricingTable";
import bgImage from "figma:asset/5a897d4042797673a03093597fa4f750252a9a87.png";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-8" style={{ fontFamily: 'Fulturise, sans-serif' }}>
      {/* 8.5x11 inch container (letter size) with border */}
      <div 
        className="relative w-full max-w-[8.5in] h-[11in] overflow-hidden shadow-2xl border-4 border-cyan-400/60"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-slate-950/70"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        <div className="relative z-10 h-full overflow-y-auto">
          <PricingTable />
        </div>
      </div>
    </div>
  );
}