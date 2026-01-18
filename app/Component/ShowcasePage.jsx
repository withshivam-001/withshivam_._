"use client";
import { FaPenNib, FaCode, FaMobileAlt, FaBullhorn } from "react-icons/fa";
import ServiceBox from "@/components/ServiceBox";

export default function ServicesSection() {
  return (
    <section className="w-full px-6 md:px-20 py-20 bg-[#FBFBFB] text-black">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        
        <ServiceBox
          icon={FaPenNib}
          title="Ramp Intelligence"
          description="Put Ramp AI to work for you."
        />

        <ServiceBox
          icon={FaCode}
          title="Corporate Cards"
          description="Control spend before it happens."
        />

        <ServiceBox
          icon={FaMobileAlt}
          title="Expense Management"
          description="Expenses that submit themselves."
        />

        <ServiceBox
          icon={FaBullhorn}
          title="Travel"
          description="Travel that’s always in policy."
        />

      </div>

    </section>
  );
}
