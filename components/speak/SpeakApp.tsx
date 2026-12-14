"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityPanel } from "@/components/speak/activities";
import {
  COURSE,
  LESSONS,
  exampleList,
  getLesson,
  lessonProgressLabel,
  type ExamplePair,
  type LessonId,
  type SublessonId,
} from "@/lib/speak/course";

type View =
  | { screen: "home" }
  | { screen: "lesson"; lessonId: LessonId }
  | { screen: "sublesson"; lessonId: LessonId; sublessonId: SublessonId }
  | { screen: "challenge"; lessonId: LessonId }
  | { screen: "complete"; lessonId: LessonId };

type PersistState = {
  completedSublessons: string[];
  completedChallenges: LessonId[];
  lastView?: View;
};

const STORAGE_KEY = "clear-communication-v2";

function loadState(): PersistState {
  const empty: PersistState = {
    completedSublessons: [],
    completedChallenges: [],
  };
  if (typeof window === "undefined") return empty;
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ??
      localStorage.getItem("clear-communication-v1");
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as {
      completedSublessons?: string[];
      completedChallenges?: LessonId[];
      lastView?: { screen: string; lessonId?: LessonId; sublessonId?: string };
    };
    const last = parsed.lastView;
    const lastView: View | undefined =
      !last || last.screen === "toolkit" || last.screen === "reflection"
        ? { screen: "home" }
        : last.screen === "home"
          ? { screen: "home" }
          : last.screen === "lesson" && last.lessonId
            ? { screen: "lesson", lessonId: last.lessonId }
            : last.screen === "sublesson" && last.lessonId && last.sublessonId
              ? {
                  screen: "sublesson",
                  lessonId: last.lessonId,
                  sublessonId: last.sublessonId,
                }
              : last.screen === "challenge" && last.lessonId
                ? { screen: "challenge", lessonId: last.lessonId }
                : last.screen === "complete" && last.lessonId
                  ? { screen: "complete", lessonId: last.lessonId }
                  : { screen: "home" };
    return {
      completedSublessons: parsed.completedSublessons ?? [],
      completedChallenges: parsed.completedChallenges ?? [],
      lastView,
    };
  } catch {
    return empty;
  }
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function ExampleCards({ examples }: { examples: ExamplePair[] }) {
  if (!examples.length) return null;
  return (
    <div className="sp-examples">
      <p className="sp-block-label">Examples</p>
      {examples.map((ex, i) => (
        <div key={`${ex.labelBad ?? "ex"}-${i}`} className="sp-example-block">
          {(ex.labelBad || ex.bad || ex.labelGood || ex.good) && (
            <div className="sp-compare">
              {ex.bad ? (
                <div className="sp-compare-card is-before">
                  <p className="sp-compare-label">{ex.labelBad ?? "Before"}</p>
                  <p>{ex.bad}</p>
                </div>
              ) : null}
              {ex.good ? (
                <div className="sp-compare-card is-after">
                  <p className="sp-compare-label">{ex.labelGood ?? "After"}</p>
                  {Array.isArray(ex.good) ? (
                    <ul>
                      {ex.good.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{ex.good}</p>
                  )}
                </div>
              ) : null}
            </div>
          )}
          {ex.caption ? <p className="sp-example-caption">{ex.caption}</p> : null}
        </div>
      ))}
    </div>
  );
}

export function SpeakApp() {
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>({ screen: "home" });
  const [completedSublessons, setCompletedSublessons] = useState<string[]>([]);
  const [completedChallenges, setCompletedChallenges] = useState<LessonId[]>(
    [],
  );
  const [navOpen, setNavOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = loadState();
    setCompletedSublessons(saved.completedSublessons);
    setCompletedChallenges(saved.completedChallenges);
    if (saved.lastView) {
      setView(saved.lastView);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedSublessons,
        completedChallenges,
        lastView: view,
      } satisfies PersistState),
    );
  }, [ready, completedSublessons, completedChallenges, view]);

  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navOpen]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [view]);

  const markSublesson = useCallback((id: string) => {
    setCompletedSublessons((prev) =>
      prev.includes(id) ? prev : [...prev, id],
    );
  }, []);

  const totalDone = useMemo(() => {
    return completedSublessons.length + completedChallenges.length;
  }, [completedSublessons, completedChallenges]);

  const totalUnits =
    LESSONS.reduce((n, l) => n + l.sublessons.length, 0) + LESSONS.length;

  function go(next: View) {
    setView(next);
    setNavOpen(false);
  }

  function openLesson(lessonId: LessonId) {
    go({ screen: "lesson", lessonId });
  }

  function openSublesson(lessonId: LessonId, sublessonId: SublessonId) {
    go({ screen: "sublesson", lessonId, sublessonId });
  }

  function openChallenge(lessonId: LessonId) {
    go({ screen: "challenge", lessonId });
  }

  function lessonDoneCount(lessonId: LessonId) {
    const lesson = getLesson(lessonId);
    return lesson.sublessons.filter((s) =>
      completedSublessons.includes(s.id),
    ).length;
  }

  function firstOpenSub(lessonId: LessonId) {
    const lesson = getLesson(lessonId);
    return (
      lesson.sublessons.find((s) => !completedSublessons.includes(s.id)) ??
      lesson.sublessons[0]!
    );
  }

  return (
    <div className={`sp-root${navOpen ? " is-nav-open" : ""}`}>
      {navOpen ? (
        <button
          type="button"
          className="sp-sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setNavOpen(false)}
        />
      ) : null}
      <aside className="sp-sidebar" aria-label="Course navigation">
        <div className="sp-sidebar-brand">
          <span className="sp-logo">EliteSpeak</span>
          <span className="sp-logo-sub">Clear Communication</span>
        </div>

        <nav className="sp-side-nav">
          <button
            type="button"
            className={`sp-side-link${view.screen === "home" ? " is-active" : ""}`}
            onClick={() => go({ screen: "home" })}
          >
            Home
          </button>
        </nav>

        <p className="sp-side-label">Lessons</p>
        <ul className="sp-side-lessons">
          {LESSONS.map((lesson) => {
            const done = lessonDoneCount(lesson.id);
            const total = lesson.sublessons.length;
            const status = lessonProgressLabel(done, total);
            const active =
              "lessonId" in view && view.lessonId === lesson.id;
            const challengeDone = completedChallenges.includes(lesson.id);
            const nextUp = lesson.sublessons.find(
              (s) => !completedSublessons.includes(s.id),
            );

            return (
              <li
                key={lesson.id}
                className={`sp-side-lesson-group${active ? " is-current" : ""}`}
              >
                <button
                  type="button"
                  className={`sp-side-lesson${active && view.screen === "lesson" ? " is-active" : ""}`}
                  onClick={() => openLesson(lesson.id)}
                >
                  <span
                    className="sp-side-badge"
                    style={{ background: lesson.accent }}
                  >
                    {pad(lesson.sequence)}
                  </span>
                  <span className="sp-side-lesson-body">
                    <span className="sp-side-lesson-title">{lesson.short}</span>
                    <span className="sp-side-lesson-meta">
                      {status} · {done}/{total}
                    </span>
                  </span>
                </button>

                <ul className="sp-side-subs">
                  {lesson.sublessons.map((sub) => {
                    const subDone = completedSublessons.includes(sub.id);
                    const live =
                      view.screen === "sublesson" &&
                      view.lessonId === lesson.id &&
                      view.sublessonId === sub.id;
                    const isNext = nextUp?.id === sub.id;
                    return (
                      <li key={sub.id}>
                        <button
                          type="button"
                          className={`sp-side-sub${live ? " is-active" : ""}${
                            subDone ? " is-done" : ""
                          }${isNext ? " is-next" : ""}`}
                          onClick={() => openSublesson(lesson.id, sub.id)}
                        >
                          <span className="sp-side-sub-mark">
                            {subDone ? "✓" : `${sub.sequence}`}
                          </span>
                          <span className="sp-side-sub-title">{sub.title}</span>
                        </button>
                      </li>
                    );
                  })}
                  <li>
                    <button
                      type="button"
                      className={`sp-side-sub${
                        view.screen === "challenge" &&
                        view.lessonId === lesson.id
                          ? " is-active"
                          : ""
                      }${challengeDone ? " is-done" : ""}`}
                      onClick={() => openChallenge(lesson.id)}
                    >
                      <span className="sp-side-sub-mark">
                        {challengeDone ? "✓" : "★"}
                      </span>
                      <span className="sp-side-sub-title">Final challenge</span>
                    </button>
                  </li>
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="sp-side-progress">
          <div className="sp-side-progress-top">
            <span>Course progress</span>
            <span>
              {Math.min(100, Math.round((totalDone / totalUnits) * 100))}%
            </span>
          </div>
          <div className="sp-progress-track">
            <div
              className="sp-progress-fill"
              style={{
                width: `${Math.min(100, (totalDone / totalUnits) * 100)}%`,
              }}
            />
          </div>
        </div>
      </aside>

      <div className="sp-main">
        <header className="sp-topbar">
          <button
            type="button"
            className="sp-menu-btn"
            aria-label={navOpen ? "Close menu" : "Open menu"}
            aria-expanded={navOpen}
            onClick={() => setNavOpen((open) => !open)}
          >
            <span />
          </button>
          <p className="sp-topbar-title">
            {view.screen === "home" && "Course overview"}
            {view.screen === "lesson" && getLesson(view.lessonId).title}
            {view.screen === "sublesson" &&
              getLesson(view.lessonId).sublessons.find(
                (s) => s.id === view.sublessonId,
              )?.title}
            {(view.screen === "challenge" || view.screen === "complete") &&
              getLesson(view.lessonId).title}
          </p>
          <div className="sp-topbar-meta">
            <span className="sp-pill">Free · Local progress</span>
            <span className="sp-pill is-soft">
              {COURSE.lessonCount} lessons · ~{COURSE.totalMinutes} min
            </span>
          </div>
        </header>

        <div className="sp-content" ref={contentRef}>
          {view.screen === "home" && (
            <HomeScreen
              onStart={() => {
                const first = firstOpenSub("lesson-01");
                openSublesson("lesson-01", first.id);
              }}
              onOpenLesson={openLesson}
              lessonDoneCount={lessonDoneCount}
            />
          )}

          {view.screen === "lesson" && (
            <LessonOverview
              lessonId={view.lessonId}
              completedSublessons={completedSublessons}
              challengeDone={completedChallenges.includes(view.lessonId)}
              onOpenSublesson={(sid) => openSublesson(view.lessonId, sid)}
              onChallenge={() => openChallenge(view.lessonId)}
              onBack={() => go({ screen: "home" })}
            />
          )}

          {view.screen === "sublesson" && (
            <SublessonScreen
              lessonId={view.lessonId}
              sublessonId={view.sublessonId}
              completedSublessons={completedSublessons}
              onOpenSublesson={(sid) => openSublesson(view.lessonId, sid)}
              onComplete={() => {
                markSublesson(view.sublessonId);
                const lesson = getLesson(view.lessonId);
                const idx = lesson.sublessons.findIndex(
                  (s) => s.id === view.sublessonId,
                );
                const next = lesson.sublessons[idx + 1];
                if (next) {
                  openSublesson(view.lessonId, next.id);
                } else {
                  openChallenge(view.lessonId);
                }
              }}
              onBack={() => openLesson(view.lessonId)}
            />
          )}

          {view.screen === "challenge" && (
            <ChallengeScreen
              lessonId={view.lessonId}
              completed={completedChallenges.includes(view.lessonId)}
              onComplete={() => {
                setCompletedChallenges((prev) =>
                  prev.includes(view.lessonId)
                    ? prev
                    : [...prev, view.lessonId],
                );
                go({ screen: "complete", lessonId: view.lessonId });
              }}
              onBack={() => openLesson(view.lessonId)}
            />
          )}

          {view.screen === "complete" && (
            <CompleteScreen
              lessonId={view.lessonId}
              onNext={() => {
                const lesson = getLesson(view.lessonId);
                const next = LESSONS.find(
                  (l) => l.sequence === lesson.sequence + 1,
                );
                if (next) openLesson(next.id);
                else go({ screen: "home" });
              }}
              onHome={() => go({ screen: "home" })}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function HomeScreen({
  onStart,
  onOpenLesson,
  lessonDoneCount,
}: {
  onStart: () => void;
  onOpenLesson: (id: LessonId) => void;
  lessonDoneCount: (id: LessonId) => number;
}) {
  return (
    <div className="sp-home">
      <section className="sp-hero" aria-labelledby="sp-hero-title">
        <div className="sp-hero-stage">
          <p className="sp-eyebrow">{COURSE.title}</p>
          <h1 id="sp-hero-title">
            Think Clearly.
            <br />
            <mark className="sp-mark">Speak Simply.</mark>
          </h1>
          <p className="sp-hero-sub">
            Four short lessons. One skill each. Clearer speech you can use today.
          </p>
          <div className="sp-hero-actions">
            <button type="button" className="sp-btn-primary" onClick={onStart}>
              Start Lesson 01
            </button>
            <button
              type="button"
              className="sp-btn-ghost"
              onClick={() =>
                document
                  .getElementById("browse-lessons")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              See all {COURSE.lessonCount} lessons
            </button>
          </div>
          <p className="sp-hero-note">Free · No sign-up · Progress stays on this device</p>
        </div>

        <ol className="sp-hero-rail" aria-label="Lesson path">
          {LESSONS.map((lesson) => (
            <li key={lesson.id}>
              <button
                type="button"
                className="sp-hero-rail-item"
                onClick={() => onOpenLesson(lesson.id)}
              >
                <span
                  className="sp-hero-rail-num"
                  style={{ background: lesson.accent }}
                >
                  {pad(lesson.sequence)}
                </span>
                <span className="sp-hero-rail-copy">
                  <span className="sp-hero-rail-title">{lesson.short}</span>
                  <span className="sp-hero-rail-meta">
                    {lesson.estimatedMinutes} min
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="sp-voice-cta" aria-labelledby="sp-voice-cta-title">
        <div className="sp-voice-cta-copy">
          <p className="sp-eyebrow">EliteSpeak test</p>
          <h2 id="sp-voice-cta-title">Test your voice with EliteSpeak</h2>
          <p>
            Record a short clip and get a blunt diagnosis of how you sound:
            clarity, structure, fillers, and what to fix next.
          </p>
        </div>
        <a className="sp-btn-primary sp-voice-cta-btn" href="/start">
          Analyze your voice →
        </a>
      </section>

      <section className="sp-browse" id="browse-lessons">
        <div className="sp-section-head">
          <h2>Browse {COURSE.lessonCount} lessons</h2>
          <p>Open any lesson. Finish in any order.</p>
        </div>
        <div className="sp-lesson-grid">
          {LESSONS.map((lesson) => {
            const done = lessonDoneCount(lesson.id);
            const total = lesson.sublessons.length;
            const status = lessonProgressLabel(done, total);
            return (
              <button
                key={lesson.id}
                type="button"
                className="sp-lesson-card"
                onClick={() => onOpenLesson(lesson.id)}
              >
                <span
                  className="sp-lesson-card-num"
                  style={{ background: lesson.accent }}
                >
                  {pad(lesson.sequence)}
                </span>
                <span className="sp-lesson-card-body">
                  <span className="sp-lesson-card-title">{lesson.title}</span>
                  <span className="sp-lesson-card-meta">
                    {lesson.estimatedMinutes} min · {status} · {done}/{total}
                  </span>
                  <span className="sp-lesson-card-desc">
                    {lesson.description}
                  </span>
                  <span className="sp-lesson-card-framework">
                    {lesson.framework}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function LessonOverview({
  lessonId,
  completedSublessons,
  challengeDone,
  onOpenSublesson,
  onChallenge,
  onBack,
}: {
  lessonId: LessonId;
  completedSublessons: string[];
  challengeDone: boolean;
  onOpenSublesson: (id: SublessonId) => void;
  onChallenge: () => void;
  onBack: () => void;
}) {
  const lesson = getLesson(lessonId);
  const done = lesson.sublessons.filter((s) =>
    completedSublessons.includes(s.id),
  ).length;
  const nextUp = lesson.sublessons.find(
    (s) => !completedSublessons.includes(s.id),
  );

  return (
    <div className="sp-lesson">
      <button type="button" className="sp-back" onClick={onBack}>
        ← Course overview
      </button>
      <div className="sp-lesson-hero">
        <span
          className="sp-lesson-card-num"
          style={{ background: lesson.accent }}
        >
          {pad(lesson.sequence)}
        </span>
        <div>
          <p className="sp-eyebrow">{lesson.short}</p>
          <h1>{lesson.title}</h1>
          <p className="sp-hero-sub">{lesson.description}</p>
          <p className="sp-lesson-meta-row">
            ~{lesson.estimatedMinutes} min · {done}/{lesson.sublessons.length}{" "}
            sublessons · {lesson.framework}
          </p>
        </div>
      </div>

      <div className="sp-intro-block">
        <ul className="sp-intro-list">
          {lesson.introduction.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="sp-outcomes">
          <p className="sp-outcomes-label">By the end, you will be able to</p>
          <ul>
            {lesson.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sp-section-head">
        <h2>Sublessons</h2>
        <p>Jump to any section. Progress tracks what you finish.</p>
      </div>
      <ol className="sp-sub-list">
        {lesson.sublessons.map((sub) => {
          const isDone = completedSublessons.includes(sub.id);
          const isNext = nextUp?.id === sub.id;
          return (
            <li key={sub.id}>
              <button
                type="button"
                className={`sp-sub-row${isDone ? " is-done" : ""}${
                  isNext ? " is-next" : ""
                }`}
                onClick={() => onOpenSublesson(sub.id)}
              >
                <span className="sp-sub-num">
                  {isDone ? "✓" : `${lesson.sequence}.${sub.sequence}`}
                </span>
                <span className="sp-sub-body">
                  <span className="sp-sub-title">{sub.title}</span>
                  <span className="sp-sub-meta">
                    ~{sub.estimatedMinutes} min
                    {isNext ? " · Up next" : ""}
                  </span>
                </span>
                <span className="sp-sub-cta">{isDone ? "Review" : "Start"}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="sp-finale-row">
        <button
          type="button"
          className={`sp-finale-card${challengeDone ? " is-done" : ""}`}
          onClick={onChallenge}
        >
          <span>Final challenge</span>
          <span>{challengeDone ? "Completed" : "Speak it out"}</span>
        </button>
      </div>
    </div>
  );
}

function SublessonScreen({
  lessonId,
  sublessonId,
  completedSublessons,
  onOpenSublesson,
  onComplete,
  onBack,
}: {
  lessonId: LessonId;
  sublessonId: SublessonId;
  completedSublessons: string[];
  onOpenSublesson: (id: SublessonId) => void;
  onComplete: () => void;
  onBack: () => void;
}) {
  const lesson = getLesson(lessonId);
  const sub = lesson.sublessons.find((s) => s.id === sublessonId);
  const idx = lesson.sublessons.findIndex((s) => s.id === sublessonId);
  if (!sub || idx < 0) {
    return (
      <div className="sp-sublesson">
        <button type="button" className="sp-back" onClick={onBack}>
          ← Back to lesson
        </button>
        <p>That sublesson could not be found.</p>
        <button type="button" className="sp-btn-primary" onClick={onBack}>
          Open lesson overview
        </button>
      </div>
    );
  }
  const examples = exampleList(sub);
  const prev = lesson.sublessons[idx - 1];
  const next = lesson.sublessons[idx + 1];
  const completed = completedSublessons.includes(sublessonId);

  return (
    <div className="sp-sublesson">
      <button type="button" className="sp-back" onClick={onBack}>
        ← {lesson.title}
      </button>

      <div className="sp-jump-row" aria-label="Sublessons in this lesson">
        {lesson.sublessons.map((s) => {
          const done = completedSublessons.includes(s.id);
          const live = s.id === sublessonId;
          return (
            <button
              key={s.id}
              type="button"
              className={`sp-jump-chip${live ? " is-active" : ""}${
                done ? " is-done" : ""
              }`}
              onClick={() => onOpenSublesson(s.id)}
            >
              {done ? "✓" : s.sequence}
            </button>
          );
        })}
      </div>

      <div className="sp-sub-head">
        <p className="sp-eyebrow">
          Sublesson {lesson.sequence}.{sub.sequence} · ~{sub.estimatedMinutes}{" "}
          min
        </p>
        <h1>{sub.title}</h1>
      </div>

      <div className="sp-learn">
        <div className="sp-block">
          <p className="sp-block-label">Learn</p>
          <ol className="sp-learn-list">
            {sub.learn.map((p) => (
              <li key={p}>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </div>

        {sub.tips ? (
          <div className="sp-tips-wrap">
            <p className="sp-block-label">Starter phrases</p>
            <div className="sp-tips">
              {sub.tips.map((t) => (
                <span key={t} className="sp-tip-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <ExampleCards examples={examples} />

        {sub.remember ? (
          <p className="sp-remember">
            <mark className="sp-mark">{sub.remember}</mark>
          </p>
        ) : null}

        <div className="sp-activity-actions">
          <button type="button" className="sp-btn-primary" onClick={onComplete}>
            {completed
              ? next
                ? "Next sublesson →"
                : "Continue to challenge →"
              : next
                ? "Mark complete · Next →"
                : "Mark complete · Challenge →"}
          </button>
        </div>
      </div>

      <div className="sp-step-nav">
        <button
          type="button"
          className="sp-btn-secondary"
          disabled={!prev}
          onClick={() => prev && onOpenSublesson(prev.id)}
        >
          ← Previous
        </button>
        <button
          type="button"
          className="sp-btn-secondary"
          onClick={() => {
            if (next) onOpenSublesson(next.id);
            else onBack();
          }}
        >
          {next ? "Next →" : "Lesson overview →"}
        </button>
      </div>
    </div>
  );
}

function ChallengeScreen({
  lessonId,
  completed,
  onComplete,
  onBack,
}: {
  lessonId: LessonId;
  completed: boolean;
  onComplete: () => void;
  onBack: () => void;
}) {
  const lesson = getLesson(lessonId);
  return (
    <div className="sp-sublesson">
      <button type="button" className="sp-back" onClick={onBack}>
        ← {lesson.title}
      </button>
      <p className="sp-eyebrow">Final challenge</p>
      <h1>Put it together</h1>
      <ActivityPanel
        activity={lesson.challenge}
        storageKey={`${lessonId}:challenge`}
        completed={completed}
        onComplete={onComplete}
      />
    </div>
  );
}

function CompleteScreen({
  lessonId,
  onNext,
  onHome,
}: {
  lessonId: LessonId;
  onNext: () => void;
  onHome: () => void;
}) {
  const lesson = getLesson(lessonId);
  const hasNext = LESSONS.some((l) => l.sequence === lesson.sequence + 1);

  return (
    <div className="sp-complete">
      <p className="sp-eyebrow">Lesson complete</p>
      <h1>{lesson.title}</h1>
      <p className="sp-takeaway">{lesson.takeaway}</p>
      <div className="sp-hero-actions">
        {hasNext ? (
          <button type="button" className="sp-btn-primary" onClick={onNext}>
            Next lesson →
          </button>
        ) : (
          <button type="button" className="sp-btn-primary" onClick={onHome}>
            Back to course overview
          </button>
        )}
        <button type="button" className="sp-btn-secondary" onClick={onHome}>
          Home
        </button>
      </div>
    </div>
  );
}
