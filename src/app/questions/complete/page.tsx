import type { Metadata } from "next";
import { SurveyCompleteCard } from "@/components/questions/SurveyCompleteCard";

export const metadata: Metadata = {
  title: "Survey Complete — Learn-Steer 2.0",
  description: "Thank you for completing the Learn-Steer 2.0 registration and student survey.",
};

export default function SurveyCompletePage() {
  return <SurveyCompleteCard />;
}
