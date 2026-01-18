// import data from "../../data/showcaseData.json";
// import Image from "next/image";
// import { notFound } from "next/navigation";

// export default async function ShowcaseDetail({ params }) {
//   const { slug } = await params; // Fix for Next.js 14

//   const item = data.find((i) => i.slug === slug);
//   if (!item) return notFound();

//   return (
//     <div className="bg-white">

//       {/* ========================================================= */}
//       {/* HERO SECTION */}
//       {/* ========================================================= */}
//       <section
//         className="w-full py-28 text-center bg-cover bg-center"
//         style={{ backgroundImage: `url(${item.hero.background})` }}
//       >
//         <h1 className="text-5xl font-bold text-black">{item.hero.headline}</h1>

//         <p className="text-lg text-neutral-700 mt-4 max-w-2xl mx-auto">
//           {item.hero.subheadline}
//         </p>

//         <div className="flex justify-center gap-4 mt-6">
//           <button className="px-6 py-3 bg-black text-white rounded-lg font-medium">
//             {item.hero.primaryButton}
//           </button>
//           <button className="px-6 py-3 border border-black rounded-lg font-medium">
//             {item.hero.secondaryButton}
//           </button>
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* LOGO ROW */}
//       {/* ========================================================= */}
//       <div className="py-10 flex justify-center gap-10 opacity-60">
//         {item.logoRow.map((logo, i) => (
//           <img key={i} src={logo} alt="" className="h-6" />
//         ))}
//       </div>

//       {/* ========================================================= */}
//       {/* FEATURE STRIP */}
//       {/* ========================================================= */}
//       <div className="py-6 border-y border-neutral-200 flex justify-center gap-10 text-sm text-neutral-600">
//         {item.featureStrip.map((feature, i) => (
//           <span key={i}>{feature}</span>
//         ))}
//       </div>

//       {/* ========================================================= */}
//       {/* VIDEO HERO */}
//       {/* ========================================================= */}
//       <section className="max-w-5xl mx-auto mt-16 px-6">
//         <div className="relative w-full h-72 rounded-xl overflow-hidden">
//           <img src={item.videoHero.image} className="object-cover w-full h-full" />
//         </div>

//         <div className="mt-4 flex justify-between items-center">
//           <h2 className="text-2xl font-semibold">{item.videoHero.title}</h2>
//           <button className="px-5 py-2 bg-black text-white rounded-lg">
//             {item.videoHero.button}
//           </button>
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* SECTION 1: AI BUILT FOR FINANCE */}
//       {/* ========================================================= */}
//       <section className="max-w-6xl mx-auto px-6 mt-20">
//         <p className="text-sm text-neutral-500">{item.section1.label}</p>

//         <h2 className="text-4xl font-bold mt-2">{item.section1.headline}</h2>

//         <p className="text-lg text-neutral-700 mt-4 max-w-3xl">
//           {item.section1.description}
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-14">
//           {item.section1.features.map((f, i) => (
//             <div key={i}>
//               <div className="text-5xl mb-4">{f.icon}</div>
//               <h3 className="font-semibold text-lg">{f.title}</h3>
//               <p className="text-sm text-neutral-600 mt-2">{f.text}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* AUTO POLICY ENFORCED */}
//       {/* ========================================================= */}
//       <section className="max-w-6xl mx-auto px-6 mt-20">
//         <h2 className="text-3xl font-semibold">{item.policySection.headline}</h2>

//         {/* TOP TWO CARDS */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
//           {item.policySection.topCards.map((card, i) => (
//             <div key={i} className="bg-neutral-50 border rounded-xl p-6">
//               <h3 className="font-semibold text-lg">{card.title}</h3>
//               <p className="text-sm text-neutral-600 mt-2">{card.text}</p>
//               <img src={card.image} className="rounded-lg mt-5" />
//             </div>
//           ))}
//         </div>

//         {/* BOTTOM THREE CARDS */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
//           {item.policySection.bottomCards.map((card, i) => (
//             <div key={i} className="bg-neutral-50 border rounded-xl p-6">
//               <h3 className="font-semibold text-base">{card.title}</h3>
//               <p className="text-sm text-neutral-600 mt-2">{card.text}</p>
//               <img src={card.image} className="rounded-lg mt-5" />
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* TESTIMONIAL BANNER */}
//       {/* ========================================================= */}
//       <section className="w-full mt-24">
//         <div className="relative w-full h-96">
//           <img
//             src={item.testimonial.image}
//             className="object-cover w-full h-full"
//           />
//         </div>

//         <div className="text-center mt-6 max-w-3xl mx-auto">
//           <p className="text-2xl italic text-neutral-800">
//             "{item.testimonial.quote}"
//           </p>
//           <div className="mt-2 text-neutral-600">— {item.testimonial.author}</div>
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* SAVINGS SECTION */}
//       {/* ========================================================= */}
//       <section className="max-w-6xl mx-auto px-6 mt-20">
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
//           {item.savings.map((card, i) => (
//             <div key={i} className="bg-neutral-50 border rounded-xl p-6">
//               <h3 className="font-semibold text-lg">{card.title}</h3>
//               <p className="text-sm text-neutral-600 mt-2">{card.text}</p>
//               <img src={card.image} className="rounded-lg mt-5" />
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* ROUTINE TASKS */}
//       {/* ========================================================= */}
//       <section className="max-w-6xl mx-auto px-6 mt-24">
//         <h2 className="text-3xl font-semibold">{item.routine.title}</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10">
//           {item.routine.cards.map((card, i) => (
//             <div key={i} className="bg-neutral-50 border rounded-xl p-6">
//               <h3 className="font-semibold text-lg">{card.title}</h3>
//               <p className="text-sm text-neutral-600">{card.text}</p>
//               <img src={card.image} className="rounded-lg mt-5" />
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* CUSTOMER RESULTS */}
//       {/* ========================================================= */}
//       <section className="max-w-6xl mx-auto px-6 mt-24">
//         <h2 className="text-3xl font-semibold">Finance just got faster.</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-6">
//           {item.customers.map((c, i) => (
//             <div key={i} className="rounded-xl overflow-hidden border">
//               <img src={c.image} className="w-full h-48 object-cover" />
//               <div className="p-4">
//                 <div className="text-2xl font-bold">{c.title}</div>
//                 <div className="text-neutral-600">{c.text}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* EXPLORE AI */}
//       {/* ========================================================= */}
//       <section className="max-w-6xl mx-auto px-6 mt-24">
//         <h2 className="text-3xl font-semibold">Explore more with AI.</h2>

//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
//           {item.exploreAI.map((img, i) => (
//             <img key={i} src={img} className="rounded-xl" />
//           ))}
//         </div>
//       </section>

//       {/* ========================================================= */}
//       {/* FAQ */}
//       {/* ========================================================= */}
//       <section className="max-w-5xl mx-auto px-6 mt-32 pb-20">
//         <h2 className="text-3xl font-semibold">FAQ</h2>

//         <div className="mt-6">
//           {item.faq.map((faq, i) => (
//             <details
//               key={i}
//               className="border-b py-4 cursor-pointer"
//             >
//               <summary className="text-lg flex justify-between items-center">
//                 {faq.question}
//               </summary>

//               <p className="mt-3 text-neutral-600">{faq.answer}</p>
//             </details>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>
      <h1>hey</h1>
    </div>
  )
}

export default page
