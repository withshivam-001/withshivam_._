"use client"; // ✅ Add this line at the very top

import React from "react";
import dynamic from "next/dynamic";
import { FeaturesSectionDemo } from "@/components/FeatureSections";
import ScrollFloat from "../Component/ScrollFloat";
import SmoothScroller from "../Component/SmoothScroller";

// You can safely import it directly now — no need for ssr:false
const BlurText = dynamic(() => import("../Component/Blurtext"));
import RampFeaturesSection from "../Component/RampFeaturesSection";

export default function ProjectsPage() {

  return (
    <div className=" text-centre flex flex-col items-center justify-center bg-transparent mt-8.5 ml-4">
      {/* <FeaturesSectionDemo /> */}
      <RampFeaturesSection />
      <SmoothScroller/>
    </div>
  );
}
