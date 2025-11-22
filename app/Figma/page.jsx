// "use client";

// import { FiEye } from "react-icons/fi";
// import { FiArrowRight } from "react-icons/fi";

// export default function ProjectsPage() {
//   return (
//     <div className="w-full px-6 py-12">
//       {/* Heading */}
//       <h1 className="text-3xl font-bold mb-6">
//         Projects <span className="text-blue-500">on Clipboard</span>
//       </h1>

//       {/* Top 3 Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//         {/* Small Card 1 */}
//         <ProjectCard
//           title="Project One"
//           description="This is a short description of project one."
//           image="/images/p1.jpg"
//         />

//         {/* Small Card 2 */}
//         <ProjectCard
//           title="Project Two"
//           description="This is a short description of project two."
//           image="/images/p2.jpg"
//         />

//         {/* Large Card */}
//         <ProjectCard
//           title="Big Featured Project"
//           description="Detailed information about this project appears here."
//           image="/images/p3.jpg"
//           large
//         />

//       </div>

//       {/* Bottom Video Preview Section */}
//       <div className="w-full mt-12 flex flex-col md:flex-row gap-6">

//         {/* Left: Video Image */}
//         <div className="w-full md:w-2/3 h-52 md:h-64 bg-gray-200 rounded-xl shadow-md flex items-center justify-center">
//           <p className="opacity-50">Video Preview Image</p>
//         </div>

//         {/* Right: Info + Buttons */}
//         <div className="flex flex-col justify-between md:w-1/3">
//           <div>
//             <h2 className="text-xl font-semibold">Project Video Preview</h2>
//             <p className="text-sm mt-3 opacity-75">
//               This is a preview image for the project’s video clip.
//             </p>
//           </div>

//           <div className="flex items-center gap-4 mt-4">
//             <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700">
//               Previous
//             </button>

//             <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2">
//               Next <FiArrowRight />
//             </button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// /* ------------------ CARD COMPONENT ------------------ */

// function ProjectCard({ title, description, image, large }) {
//   return (
//     <div
//       className={`rounded-xl shadow-md bg-white p-4 flex flex-col ${
//         large ? "h-72" : "h-60"
//       }`}
//     >
//       {/* Image Box */}
//       <div className="w-full h-32 bg-gray-200 rounded-lg mb-3 flex items-center justify-center">
//         <p className="opacity-50">Image</p>
//       </div>

//       {/* Text */}
//       <h3 className="text-lg font-semibold">{title}</h3>
//       <p className="text-sm opacity-70 mt-1 flex-grow">{description}</p>

//       {/* Buttons Row */}
//       <div className="flex justify-between items-center mt-4">
//         {/* Preview Button */}
//         <button className="h-10 w-10 rounded-full bg-gray-900 text-white flex items-center justify-center">
//           <FiEye size={20} />
//         </button>

//         {/* Details Arrow */}
//         <button className="h-10 w-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100">
//           <FiArrowRight size={20} />
//         </button>
//       </div>
//     </div>
//   );
// }

import TrueFocus from "./TrueFocus";

import React from "react";

const page = () => {
  return (
    <div>
      H<h1>Hey</h1>
      <TrueFocus
        sentence="True Focus"
        manualMode={false}
        blurAmount={5}
        borderColor="red"
        animationDuration={2}
        pauseBetweenAnimations={1}
      />
    </div>
  );
};

export default page;
