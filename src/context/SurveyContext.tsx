"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
} from "react";

export interface RegistrationDetails {
  fullName: string;
  email: string;
  phone: string;
  stream: string;
}

export interface SurveyContextValue {
  registration: RegistrationDetails;
  answers: Record<number, string>;
  q5OtherDetail: string;
  isHydrated: boolean;
  setRegistration: (details: RegistrationDetails) => void;
  setAnswer: (questionId: number, value: string) => void;
  setQ5OtherDetail: (detail: string) => void;
  resetAll: () => void;
}

const DEFAULT_REGISTRATION: RegistrationDetails = {
  fullName: "",
  email: "",
  phone: "",
  stream: "",
};

const EMPTY_ANSWERS: Record<number, string> = {};

const STORAGE_KEY_REG = "ls2_registration_v1";
const STORAGE_KEY_ANSWERS = "ls2_survey_answers_v1";
const STORAGE_KEY_OTHER = "ls2_survey_q5_other_v1";
const SURVEY_SYNC_EVENT = "ls2-survey-storage-sync";

// Module-level snapshot caches ensure getSnapshot returns referentially stable values
let rawRegCache: string | null = null;
let parsedRegCache: RegistrationDetails = DEFAULT_REGISTRATION;

let rawAnswersCache: string | null = null;
let parsedAnswersCache: Record<number, string> = EMPTY_ANSWERS;

let memoryRegFallback: RegistrationDetails = DEFAULT_REGISTRATION;
let memoryAnswersFallback: Record<number, string> = EMPTY_ANSWERS;
let memoryOtherFallback = "";

function subscribeSurveyStore(callback: () => void) {
  window.addEventListener(SURVEY_SYNC_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SURVEY_SYNC_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function notifyStoreChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SURVEY_SYNC_EVENT));
  }
}

function getRegSnapshot(): RegistrationDetails {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY_REG);
    if (raw === null) {
      rawRegCache = null;
      parsedRegCache = memoryRegFallback;
      return parsedRegCache;
    }
    if (raw !== rawRegCache) {
      rawRegCache = raw;
      const parsed = JSON.parse(raw) as Partial<RegistrationDetails>;
      parsedRegCache = {
        fullName: parsed.fullName ?? "",
        email: parsed.email ?? "",
        phone: parsed.phone ?? "",
        stream: parsed.stream ?? "",
      };
      memoryRegFallback = parsedRegCache;
    }
    return parsedRegCache;
  } catch {
    return memoryRegFallback;
  }
}

function getRegServerSnapshot(): RegistrationDetails {
  return DEFAULT_REGISTRATION;
}

function getAnswersSnapshot(): Record<number, string> {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY_ANSWERS);
    if (raw === null) {
      rawAnswersCache = null;
      parsedAnswersCache = memoryAnswersFallback;
      return parsedAnswersCache;
    }
    if (raw !== rawAnswersCache) {
      rawAnswersCache = raw;
      parsedAnswersCache = JSON.parse(raw) as Record<number, string>;
      memoryAnswersFallback = parsedAnswersCache;
    }
    return parsedAnswersCache;
  } catch {
    return memoryAnswersFallback;
  }
}

function getAnswersServerSnapshot(): Record<number, string> {
  return EMPTY_ANSWERS;
}

function getOtherSnapshot(): string {
  try {
    return sessionStorage.getItem(STORAGE_KEY_OTHER) ?? memoryOtherFallback;
  } catch {
    return memoryOtherFallback;
  }
}

function getOtherServerSnapshot(): string {
  return "";
}

function getHydratedSnapshot(): boolean {
  return true;
}

function getHydratedServerSnapshot(): boolean {
  return false;
}

const SurveyContext = createContext<SurveyContextValue | undefined>(undefined);

export function SurveyProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = useSyncExternalStore(
    subscribeSurveyStore,
    getHydratedSnapshot,
    getHydratedServerSnapshot
  );
  const registration = useSyncExternalStore(
    subscribeSurveyStore,
    getRegSnapshot,
    getRegServerSnapshot
  );
  const answers = useSyncExternalStore(
    subscribeSurveyStore,
    getAnswersSnapshot,
    getAnswersServerSnapshot
  );
  const q5OtherDetail = useSyncExternalStore(
    subscribeSurveyStore,
    getOtherSnapshot,
    getOtherServerSnapshot
  );

  const setRegistration = useCallback((details: RegistrationDetails) => {
    memoryRegFallback = details;
    try {
      const serialized = JSON.stringify(details);
      rawRegCache = serialized;
      parsedRegCache = details;
      sessionStorage.setItem(STORAGE_KEY_REG, serialized);
    } catch {
      // Fall back to in-memory snapshot when storage is blocked
    }
    notifyStoreChange();
  }, []);

  const setAnswer = useCallback((questionId: number, value: string) => {
    const current = getAnswersSnapshot();
    const next = { ...current, [questionId]: value };
    memoryAnswersFallback = next;
    try {
      const serialized = JSON.stringify(next);
      rawAnswersCache = serialized;
      parsedAnswersCache = next;
      sessionStorage.setItem(STORAGE_KEY_ANSWERS, serialized);
    } catch {
      // Fall back to in-memory snapshot when storage is blocked
    }
    notifyStoreChange();
  }, []);

  const setQ5OtherDetail = useCallback((detail: string) => {
    memoryOtherFallback = detail;
    try {
      sessionStorage.setItem(STORAGE_KEY_OTHER, detail);
    } catch {
      // Fall back to in-memory snapshot when storage is blocked
    }
    notifyStoreChange();
  }, []);

  const resetAll = useCallback(() => {
    memoryRegFallback = DEFAULT_REGISTRATION;
    memoryAnswersFallback = EMPTY_ANSWERS;
    memoryOtherFallback = "";
    rawRegCache = null;
    parsedRegCache = DEFAULT_REGISTRATION;
    rawAnswersCache = null;
    parsedAnswersCache = EMPTY_ANSWERS;
    try {
      sessionStorage.removeItem(STORAGE_KEY_REG);
      sessionStorage.removeItem(STORAGE_KEY_ANSWERS);
      sessionStorage.removeItem(STORAGE_KEY_OTHER);
    } catch {
      // Ignore storage removal errors
    }
    notifyStoreChange();
  }, []);

  return (
    <SurveyContext.Provider
      value={{
        registration,
        answers,
        q5OtherDetail,
        isHydrated,
        setRegistration,
        setAnswer,
        setQ5OtherDetail,
        resetAll,
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
}

export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) {
    throw new Error("useSurvey must be used inside SurveyProvider");
  }
  return ctx;
}
