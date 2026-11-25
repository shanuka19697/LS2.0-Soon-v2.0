import { Suspense } from "react";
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
    Number.isInteger(stepNum) &&
    stepNum >= 1 &&
    stepNum <= SURVEY_QUESTIONS.length
      ? stepNum
      : 1;

  return {
    title: `Question ${validStep} of ${SURVEY_QUESTIONS.length} — Learn-Steer 2.0`,
    description: SURVEY_QUESTIONS[validStep - 1]?.question,
  };
}

function QuestionCardSkeleton() {
  return (
    <div className="relative w-full max-w-[465px] sm:max-w-[500px] mx-auto">
      <div className="relative rounded-[36px] sm:rounded-[40px] overflow-hidden card-elevated-shadow border border-white/90 bg-white min-h-[680px]">
        <img
          src="/images/question-card-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
        />
        <div className="relative z-10 px-6 sm:px-9 pt-7 space-y-5 animate-pulse">
          <div className="h-14 w-56 mx-auto rounded-full bg-white/85 border border-sky-100" />
          <div className="h-2 w-full rounded-full bg-sky-100/80" />
          <div className="space-y-2.5 pt-2">
            <div className="h-5 w-28 rounded-lg bg-sky-100/80" />
            <div className="h-7 w-full rounded-xl bg-slate-200/70" />
            <div className="h-7 w-4/5 rounded-xl bg-slate-200/70" />
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="h-12 rounded-2xl bg-white/90 border border-sky-100" />
            <div className="h-12 rounded-2xl bg-white/90 border border-sky-100" />
            <div className="h-12 rounded-2xl bg-white/90 border border-sky-100" />
            <div className="h-12 rounded-2xl bg-white/90 border border-sky-100" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function QuestionStepContent({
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

export default function QuestionStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  return (
    <Suspense fallback={<QuestionCardSkeleton />}>
      <QuestionStepContent params={params} />
    </Suspense>
  );
}
