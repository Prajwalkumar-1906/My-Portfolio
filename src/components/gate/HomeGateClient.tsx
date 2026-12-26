"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { WelcomeGate } from "@/components/gate/WelcomeGate";
import { WelcomeSplash } from "@/components/ui/WelcomeSplash";

function SkipParamRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("skip") === "1") {
      router.replace("/who");
    }
  }, [searchParams, router]);

  return null;
}

export function HomeGateClient() {
  const router = useRouter();
  const [stage, setStage] = useState<"gate" | "intro" | "done">("gate");

  const handleEnter = () => {
    setStage("intro");
  };

  const handleSkipToRecruiter = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("pkm_visited_before", "true");
    }
    router.push("/recruiter");
  };

  const handleIntroComplete = () => {
    setStage("done");
    router.push("/who");
  };

  return (
    <>
      <Suspense fallback={null}>
        <SkipParamRedirect />
      </Suspense>

      {stage === "intro" ? (
        <WelcomeSplash onComplete={handleIntroComplete} />
      ) : (
        <WelcomeGate
          onEnter={handleEnter}
          onSkipToRecruiter={handleSkipToRecruiter}
        />
      )}
    </>
  );
}
