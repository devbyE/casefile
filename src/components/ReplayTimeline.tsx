/**
 * Replay timeline with previous and next controls.
 * Steps through the investigation one stage at a time.
 *
 * Author: E.W.
 */

import { useState, useEffect } from "react";
import type { TimelineStep } from "../types/bugTicket";

interface ReplayTimelineProps {
  steps: TimelineStep[];
}

export function ReplayTimeline({ steps }: ReplayTimelineProps) {
  // Track which step of the replay is currently shown. 
  const [stepIndex, setStepIndex] = useState(0);

  // Reset to the first step whenever a different ticket is selected.
  useEffect(() => {
    setStepIndex(0);
  }, [steps]);

  // Guard against an empty timeline so the controls never break.
  if (steps.length === 0) {
    return <p className="timeline-empty">No replay steps recorded.</p>;
  }

  const current = steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  // Move one step back, clamped at the first step.
  function goPrevious() {
    setStepIndex((index) => Math.max(0, index - 1));
  }

  // Move one step forward, clamped at the last step.
  function goNext() {
    setStepIndex((index) => Math.min(steps.length - 1, index + 1));
  }

  return (
    <section className="timeline"> 
      <div className="timeline-progress"> 
        <span>Step {stepIndex + 1} of {steps.length}</span>
        <div className="timeline-progress-bar" aria-hidden="true">
          {steps.map((step, index) => (
            <span
              key={`${step.label}-${index}`}
              className={`timeline-segment ${
                index <= stepIndex ? "timeline-segment-active" : ""
              }`}
            />
          ))}
        </div>
      </div>

      <div className="timeline-step">
        <h4 className="timeline-step-label">{current.label}</h4>
        <p className="timeline-step-detail">{current.detail}</p>
      </div>

      <div className="timeline-controls">
        <button type="button" onClick={goPrevious} disabled={isFirst}>
          Previous step
        </button>
        <button type="button" onClick={goNext} disabled={isLast}>
          Next step
        </button>
      </div>
    </section>
  );
}
