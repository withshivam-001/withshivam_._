"use client";

import Image from "next/image";
import FundraisingSection from "../Component/FundraisingSection";
import PortfolioConstruction from "../Component/PortfolioConstruction";
import PortfolioReportSection from "../Component/PortfolioReportSection";
import CustomersSection from "../Component/CustomersSection";


export default function HeroSection() {
  return (
    <>
      <FundraisingSection />
      <PortfolioConstruction />
            <CustomersSection />

    </>
    // <section className="relative w-full overflow-hidden bg-white dark:bg-black">
    //   {/* Background */}
    //   <div className="absolute inset-0 -z-10">
    //     <Image
    //       src="/hero-bg.jpg"
    //       alt="cloud background"
    //       fill
    //       className="object-cover opacity-90"
    //     />
    //   </div>

    //   {/* Content */}
    //   <div className="max-w-6xl mx-auto py-24 text-center px-6">
    //     <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
    //       Forecasting & Planning for <br /> Venture Funds
    //     </h1>

    //     <p className="mt-6 text-gray-700 max-w-2xl mx-auto text-lg">
    //       A comprehensive, united platform designed for seamless portfolio
    //       modeling, effective management, and detailed reporting, enabling users
    //       to streamline and optimize their investment workflows in one place.
    //     </p>

    //     {/* CTA Button */}
    //     <button className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg transition-all">
    //       Get Started →
    //     </button>
    //   </div>

    //   {/* Bottom Cards Section */}
    //   {/* Bottom Cards Section */}
    //   <div className="relative w-full flex justify-center mt-10 pb-20">
    //     <div className="flex flex-col md:flex-row gap-6 md:gap-8 px-4 opacity-95">
    //       {/* Card 1 */}
    //       <div className="relative w-[320px] h-[220px] rounded-2xl overflow-hidden shadow-xl">
    //         <Image
    //           src="/images/H9.png"
    //           alt="card background"
    //           fill
    //           className="object-cover"
    //         />
    //         <div className="absolute bottom-4 left-4 text-white drop-shadow-xl">
    //           <p className="font-semibold text-lg">Distribution</p>
    //           <p className="text-sm opacity-90">Percentage of Deals</p>
    //         </div>
    //       </div>

    //       {/* Card 2 */}
    //       <div className="relative w-[340px] h-[220px] rounded-2xl overflow-hidden shadow-xl">
    //         <Image
    //           src="/images/H12.png"
    //           alt="card background"
    //           fill
    //           className="object-cover"
    //         />
    //         <div className="absolute bottom-4 left-4 text-white drop-shadow-xl">
    //           <p className="font-semibold text-lg">
    //             Initial vs Follow-On Investments
    //           </p>
    //           <p className="text-sm opacity-90">Insights & Breakdown</p>
    //         </div>
    //       </div>

    //       {/* Card 3 */}
    //       <div className="relative w-[320px] h-[220px] rounded-2xl overflow-hidden shadow-xl">
    //         <Image
    //           src="/images/H11.png"
    //           alt="card background"
    //           fill
    //           className="object-cover"
    //         />
    //         <div className="absolute bottom-4 left-4 text-white drop-shadow-xl">
    //           <p className="font-semibold text-lg">Total Visitors</p>
    //           <p className="text-sm opacity-90">$70,405,687</p>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Fade bottom gradient */}
    //     <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent"></div>
    //   </div>
    //   <FundraisingSection />
    //   <PortfolioConstruction />
    //   {/* <PortfolioReportSection /> */}
    // </section>
  );
}
