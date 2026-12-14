"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Activity } from "@/lib/speak/course";

type Props = {
  activity: Activity;
  storageKey: string;
  onComplete: () => void;
  completed: boolean;
};

function useSavedText(key: string, initial = "") {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") return initial;
    try {
      return localStorage.getItem(key) ?? initial;
    } catch {
      return initial;
    }
  });

  function save(next: string) {
    setValue(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      /* ignore */
    }
  }

  return [value, save] as const;
}

export function ActivityPanel({
  activity,
  storageKey,
  onComplete,
  completed,
}: Props) {
  switch (activity.type) {
    case "single_choice":
      return (
        <SingleChoice
          activity={activity}
          storageKey={storageKey}
          onComplete={onComplete}
          completed={completed}
        />
      );
    case "short_answer":
    case "rewrite":
    case "reflection":
      return (
        <TextActivity
          activity={activity}
          storageKey={storageKey}
          onComplete={onComplete}
          completed={completed}
        />
      );
    case "guided_builder":
      return (
        <GuidedBuilder
          activity={activity}
          storageKey={storageKey}
          onComplete={onComplete}
          completed={completed}
        />
      );
    case "ordering":
      return (
        <Ordering
          activity={activity}
          storageKey={storageKey}
          onComplete={onComplete}
          completed={completed}
        />
      );
    case "matching":
      return (
        <Matching
          activity={activity}
          storageKey={storageKey}
          onComplete={onComplete}
          completed={completed}
        />
      );
    case "checklist":
    case "speak_aloud":
      return (
        <ChecklistSpeak
          activity={activity}
          storageKey={storageKey}
          onComplete={onComplete}
          completed={completed}
        />
      );
    default:
      return null;
  }
}

function SingleChoice({
  activity,
  storageKey,
  onComplete,
  completed,
}: {
  activity: Extract<Activity, { type: "single_choice" }>;
  storageKey: string;
  onComplete: () => void;
  completed: boolean;
}) {
  const [picked, setPicked] = useSavedText(`${storageKey}:pick`);
  const [submitted, setSubmitted] = useState(Boolean(picked) || completed);
  const correct = picked === activity.correctId;

  return (
    <div className="sp-activity">
      <p className="sp-activity-prompt">{activity.prompt}</p>
      <div className="sp-choice-list" role="radiogroup">
        {activity.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={picked === opt.id}
            className={`sp-choice${picked === opt.id ? " is-picked" : ""}${
              submitted && opt.id === activity.correctId ? " is-correct" : ""
            }${
              submitted && picked === opt.id && !correct ? " is-wrong" : ""
            }`}
            onClick={() => {
              setPicked(opt.id);
              setSubmitted(false);
            }}
            disabled={submitted && correct}
          >
            <span className="sp-choice-letter">{opt.id.toUpperCase()}</span>
            <span>{opt.label}</span>
          </button>
        ))}
      </div>
      {submitted && (
        <p className={`sp-feedback${correct ? " is-good" : " is-improve"}`}>
          {correct ? activity.feedbackCorrect : activity.feedbackWrong}
        </p>
      )}
      <div className="sp-activity-actions">
        {!submitted || !correct ? (
          <button
            type="button"
            className="sp-btn-primary"
            disabled={!picked}
            onClick={() => setSubmitted(true)}
          >
            Check answer
          </button>
        ) : (
          <button type="button" className="sp-btn-primary" onClick={onComplete}>
            Continue
          </button>
        )}
        {submitted && !correct && (
          <button
            type="button"
            className="sp-btn-ghost"
            onClick={() => setSubmitted(false)}
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}

function TextActivity({
  activity,
  storageKey,
  onComplete,
  completed,
}: {
  activity: Extract<
    Activity,
    { type: "short_answer" | "rewrite" | "reflection" }
  >;
  storageKey: string;
  onComplete: () => void;
  completed: boolean;
}) {
  const [text, setText] = useSavedText(`${storageKey}:text`);
  const [shown, setShown] = useState(completed);
  const originals =
    activity.type === "rewrite" ? activity.originals : undefined;
  const selfCheck =
    activity.type === "short_answer" ? activity.selfCheck : undefined;
  const feedback =
    activity.type !== "reflection" ? activity.sampleFeedback : undefined;

  return (
    <div className="sp-activity">
      <p className="sp-activity-prompt">{activity.prompt}</p>
      {originals?.map((line) => (
        <p key={line} className="sp-rewrite-source">
          {line}
        </p>
      ))}
      <textarea
        className="sp-textarea"
        rows={5}
        value={text}
        placeholder={activity.placeholder ?? "Write your answer…"}
        onChange={(e) => {
          setText(e.target.value);
          setShown(false);
        }}
      />
      {selfCheck && shown && (
        <ul className="sp-self-check">
          {selfCheck.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {feedback && shown && <p className="sp-feedback is-good">{feedback}</p>}
      <div className="sp-activity-actions">
        {shown ? (
          <button type="button" className="sp-btn-primary" onClick={onComplete}>
            Continue
          </button>
        ) : (
          <button
            type="button"
            className="sp-btn-primary"
            disabled={text.trim().length < 8}
            onClick={() => setShown(true)}
          >
            Save answer
          </button>
        )}
      </div>
    </div>
  );
}

function GuidedBuilder({
  activity,
  storageKey,
  onComplete,
  completed,
}: {
  activity: Extract<Activity, { type: "guided_builder" }>;
  storageKey: string;
  onComplete: () => void;
  completed: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = localStorage.getItem(`${storageKey}:builder`);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [assembled, setAssembled] = useState(completed);

  function update(id: string, next: string) {
    const merged = { ...values, [id]: next };
    setValues(merged);
    setAssembled(false);
    try {
      localStorage.setItem(`${storageKey}:builder`, JSON.stringify(merged));
    } catch {
      /* ignore */
    }
  }

  const ready = activity.fields.every((f) => (values[f.id] ?? "").trim().length > 2);

  return (
    <div className="sp-activity">
      <p className="sp-activity-prompt">{activity.prompt}</p>
      <p className="sp-scenario">{activity.scenario}</p>
      <div className="sp-builder">
        {activity.fields.map((field) => (
          <label key={field.id} className="sp-builder-field">
            <span>{field.label}</span>
            <textarea
              rows={2}
              value={values[field.id] ?? ""}
              placeholder={field.placeholder}
              onChange={(e) => update(field.id, e.target.value)}
            />
          </label>
        ))}
      </div>
      {assembled && (
        <div className="sp-assembled">
          <p className="sp-assembled-label">Your assembled response</p>
          {activity.fields.map((field) => (
            <p key={field.id}>
              <strong>{field.label}:</strong> {values[field.id]}
            </p>
          ))}
          {activity.sampleFeedback && (
            <p className="sp-feedback is-good">{activity.sampleFeedback}</p>
          )}
        </div>
      )}
      <div className="sp-activity-actions">
        {assembled ? (
          <button type="button" className="sp-btn-primary" onClick={onComplete}>
            Continue
          </button>
        ) : (
          <button
            type="button"
            className="sp-btn-primary"
            disabled={!ready}
            onClick={() => setAssembled(true)}
          >
            Assemble response
          </button>
        )}
      </div>
    </div>
  );
}

function Ordering({
  activity,
  storageKey,
  onComplete,
  completed,
}: {
  activity: Extract<Activity, { type: "ordering" }>;
  storageKey: string;
  onComplete: () => void;
  completed: boolean;
}) {
  const initial = useMemo(
    () => [...activity.items].sort(() => Math.random() - 0.5),
    [activity.items],
  );
  const [order, setOrder] = useState(initial);
  const [result, setResult] = useState<"idle" | "ok" | "bad">(
    completed ? "ok" : "idle",
  );

  function move(index: number, dir: -1 | 1) {
    const next = index + dir;
    if (next < 0 || next >= order.length) return;
    const copy = [...order];
    [copy[index], copy[next]] = [copy[next], copy[index]];
    setOrder(copy);
    setResult("idle");
  }

  function check() {
    const ids = order.map((i) => i.id);
    const ok = ids.every((id, i) => id === activity.correctOrder[i]);
    setResult(ok ? "ok" : "bad");
    if (ok) {
      try {
        localStorage.setItem(`${storageKey}:order`, "1");
      } catch {
        /* ignore */
      }
    }
  }

  return (
    <div className="sp-activity">
      <p className="sp-activity-prompt">{activity.prompt}</p>
      <ol className="sp-order-list">
        {order.map((item, index) => (
          <li key={item.id} className="sp-order-item">
            <span className="sp-order-num">{index + 1}</span>
            <span className="sp-order-text">{item.text}</span>
            <span className="sp-order-controls">
              <button type="button" aria-label="Move up" onClick={() => move(index, -1)}>
                ↑
              </button>
              <button type="button" aria-label="Move down" onClick={() => move(index, 1)}>
                ↓
              </button>
            </span>
          </li>
        ))}
      </ol>
      {result !== "idle" && (
        <p className={`sp-feedback${result === "ok" ? " is-good" : " is-improve"}`}>
          {result === "ok" ? activity.feedbackCorrect : activity.feedbackWrong}
        </p>
      )}
      <div className="sp-activity-actions">
        {result === "ok" ? (
          <button type="button" className="sp-btn-primary" onClick={onComplete}>
            Continue
          </button>
        ) : (
          <button type="button" className="sp-btn-primary" onClick={check}>
            Check order
          </button>
        )}
      </div>
    </div>
  );
}

function Matching({
  activity,
  storageKey,
  onComplete,
  completed,
}: {
  activity: Extract<Activity, { type: "matching" }>;
  storageKey: string;
  onComplete: () => void;
  completed: boolean;
}) {
  const rights = useMemo(
    () => [...activity.pairs.map((p) => p.right)].sort(() => Math.random() - 0.5),
    [activity.pairs],
  );
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [result, setResult] = useState<"idle" | "ok" | "bad">(
    completed ? "ok" : "idle",
  );

  function check() {
    const ok = activity.pairs.every((p) => picks[p.id] === p.right);
    setResult(ok ? "ok" : "bad");
    if (ok) {
      try {
        localStorage.setItem(`${storageKey}:match`, "1");
      } catch {
        /* ignore */
      }
    }
  }

  return (
    <div className="sp-activity">
      <p className="sp-activity-prompt">{activity.prompt}</p>
      <div className="sp-match-list">
        {activity.pairs.map((pair) => (
          <label key={pair.id} className="sp-match-row">
            <span>{pair.left}</span>
            <select
              value={picks[pair.id] ?? ""}
              onChange={(e) => {
                setPicks((prev) => ({ ...prev, [pair.id]: e.target.value }));
                setResult("idle");
              }}
            >
              <option value="">Select need…</option>
              {rights.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {result !== "idle" && (
        <p className={`sp-feedback${result === "ok" ? " is-good" : " is-improve"}`}>
          {result === "ok" ? activity.feedbackCorrect : activity.feedbackWrong}
        </p>
      )}
      <div className="sp-activity-actions">
        {result === "ok" ? (
          <button type="button" className="sp-btn-primary" onClick={onComplete}>
            Continue
          </button>
        ) : (
          <button
            type="button"
            className="sp-btn-primary"
            disabled={activity.pairs.some((p) => !picks[p.id])}
            onClick={check}
          >
            Check matches
          </button>
        )}
        {result === "bad" && (
          <button
            type="button"
            className="sp-btn-ghost"
            onClick={() => setResult("idle")}
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}

function ChecklistSpeak({
  activity,
  storageKey,
  onComplete,
  completed,
}: {
  activity: Extract<Activity, { type: "checklist" | "speak_aloud" }>;
  storageKey: string;
  onComplete: () => void;
  completed: boolean;
}) {
  const items =
    activity.type === "speak_aloud" ? activity.rubric : activity.items;
  const seconds = activity.type === "speak_aloud" ? activity.seconds : 0;
  const [checked, setChecked] = useState<Record<number, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = localStorage.getItem(`${storageKey}:check`);
      return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [secondsLeft, setSecondsLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current != null) window.clearInterval(timerRef.current);
    };
  }, []);

  function toggle(i: number) {
    const next = { ...checked, [i]: !checked[i] };
    setChecked(next);
    try {
      localStorage.setItem(`${storageKey}:check`, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  function startTimer() {
    if (!seconds) {
      onComplete();
      return;
    }
    if (timerRef.current != null) window.clearInterval(timerRef.current);
    setRunning(true);
    setSecondsLeft(seconds);
    const start = Date.now();
    timerRef.current = window.setInterval(() => {
      const left = Math.max(0, seconds - Math.floor((Date.now() - start) / 1000));
      setSecondsLeft(left);
      if (left <= 0) {
        if (timerRef.current != null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setRunning(false);
      }
    }, 200);
  }

  const allChecked = items.every((_, i) => checked[i]);

  return (
    <div className="sp-activity">
      <p className="sp-activity-prompt">{activity.prompt}</p>
      {seconds > 0 && (
        <div className="sp-timer-row">
          <span className="sp-timer">{secondsLeft}s</span>
          <button
            type="button"
            className="sp-btn-secondary"
            disabled={running}
            onClick={startTimer}
          >
            {running ? "Speaking…" : "Start timer"}
          </button>
        </div>
      )}
      <ul className="sp-rubric">
        {items.map((item, i) => (
          <li key={item}>
            <label>
              <input
                type="checkbox"
                checked={Boolean(checked[i])}
                onChange={() => toggle(i)}
              />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="sp-activity-actions">
        <button
          type="button"
          className="sp-btn-primary"
          disabled={!allChecked && !completed}
          onClick={onComplete}
        >
          Mark complete
        </button>
      </div>
    </div>
  );
}
