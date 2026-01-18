"use client";
import { FiArrowRight } from "react-icons/fi";

export default function ServiceBox({ icon: Icon, title, description }) {
  return (
    <div className="group w-full p-6 border border-gray-300 rounded-xl transition-all duration-300 hover:bg-black hover:text-white cursor-pointer flex items-center justify-between">
      
      <div className="flex items-start gap-4">
        <div className="text-4xl">
          <Icon />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-gray-600 group-hover:text-gray-200 text-sm">
            {description}
          </p>
        </div>
      </div>

      <FiArrowRight className="text-2xl opacity-0 group-hover:opacity-100 transition-all" />
    </div>
  );
}
