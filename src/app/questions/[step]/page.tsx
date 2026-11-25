import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SURVEY_QUESTIONS } from "@/data/questions";
import { QuestionCard } from "@/components/questions/QuestionCard";

export function generateStaticParams() {
  return SURVEY_QUESTIONS.map((q) => ({
    step: String(q.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ step: string }>;
}): Promise<Metadata> {
  const { step } = await params;
  const stepNum = Number(step);
  const validStep =
    Number.isInteger(stepNum) && stepNum >= 1 && stepNum <= SURVEY_QUESTIONS.length
      ? stepNum
      : 1;

  return {
    title: `Question ${validStep} of ${SURVEY_QUESTIONS.length} — Learn-Steer 2.0`,
    description: SURVEY_QUESTIONS[validStep - 1]?.question,
  };
}

export default async function QuestionStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step } = await params;
  const stepNum = Number(step);

  if (
    !Number.isInteger(stepNum) ||
    stepNum < 1 ||
    stepNum > SURVEY_QUESTIONS.length
  ) {
    redirect("/questions/1");
  }

  return <QuestionCard step={stepNum} />;
}
