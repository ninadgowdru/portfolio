import React, { useState, useEffect, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { goals2027, goalSections2027 } from '../data/goals2027';
import { terminalAudio } from '../utils/audio';

const STORAGE_KEY = 'ninad_2027_goals_v1';

function buildInitialState() {
  const initial = {};
  for (const g of goals2027) {
    initial[g.id] = {
      status: g.defaultStatus,
      current: g.metric ? g.metric.current : null
    };
  }
  return initial;
}

export default function Goals2027Section({ standalone = false }) {
  const [filter, setFilter] = useState('all');
  const [tracker, setTracker] = useState(() => {
    const defaults = buildInitialState();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaults, ...parsed };
      }
    } catch (e) {}
    return defaults;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tracker));
    } catch (e) {}
  }, [tracker]);

  const defaults = useMemo(() => buildInitialState(), []);
  const isModified = useMemo(
    () => JSON.stringify(tracker) !== JSON.stringify(defaults),
    [tracker, defaults]
  );

  const cycleStatus = (goal) => {
    const order = ['planned', 'active', 'done'];
    setTracker((prev) => {
      const curr = prev[goal.id] || { status: goal.defaultStatus, current: goal.metric?.current ?? null };
      const nextStatus = order[(order.indexOf(curr.status) + 1) % order.length];
      let nextCurrent = curr.current;
      if (goal.metric) {
        if (nextStatus === 'done') nextCurrent = goal.metric.total;
        else if (nextStatus === 'planned') nextCurrent = goal.metric.current;
      }
      if (nextStatus === 'done') terminalAudio.playChirp();
      else terminalAudio.playClick();
      return {
        ...prev,
        [goal.id]: { status: nextStatus, current: nextCurrent }
      };
    });
  };

  const adjustMetric = (e, goal, delta) => {
    e.stopPropagation();
    if (!goal.metric) return;
    setTracker((prev) => {
      const curr = prev[goal.id] || { status: goal.defaultStatus, current: goal.metric.current };
      const raw = (curr.current ?? goal.metric.current) + delta * goal.metric.step;
      const clamped = Math.max(0, Math.min(goal.metric.total, raw));
      let nextStatus = curr.status;
      if (clamped >= goal.metric.total) {
        nextStatus = 'done';
        terminalAudio.playChirp();
      } else if (clamped > goal.metric.current || clamped > 0) {
        nextStatus = 'active';
        terminalAudio.playClick();
      } else {
        nextStatus = goal.defaultStatus === 'active' ? 'active' : 'planned';
        terminalAudio.playClick();
      }
      return {
        ...prev,
        [goal.id]: { status: nextStatus, current: clamped }
      };
    });
  };

  const handleReset = () => {
    terminalAudio.playClick();
    setTracker(defaults);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  };

  const stats = useMemo(() => {
    let done = 0;
    let active = 0;
    for (const g of goals2027) {
      const st = tracker[g.id]?.status || g.defaultStatus;
      if (st === 'done') done += 1;
      else if (st === 'active') active += 1;
    }
    const total = goals2027.length;
    const pct = Math.round((done / total) * 100);
    const filledBlocks = Math.round((done / total) * 14);
    const activeBlocks = done < total ? Math.min(14 - filledBlocks, Math.round((active / total) * 14)) : 0;
    const emptyBlocks = Math.max(0, 14 - filledBlocks - activeBlocks);
    const bar = `${'█'.repeat(filledBlocks)}${'▓'.repeat(activeBlocks)}${'░'.repeat(emptyBlocks)}`;
    return { done, active, total, pct, bar };
  }, [tracker]);

  const visibleGoals = goals2027.filter(
    (g) => filter === 'all' || g.section === filter
  );

  // Preserve section ordering for grouping headers
  const groupedGoals = useMemo(() => {
    const groups = [];
    const map = new Map();
    for (const g of visibleGoals) {
      if (!map.has(g.section)) {
        const group = { section: g.section, label: g.sectionLabel, items: [] };
        map.set(g.section, group);
        groups.push(group);
      }
      map.get(g.section).items.push(g);
    }
    return groups;
  }, [visibleGoals]);

  const getMarker = (status) => {
    if (status === 'done') return '[x]';
    if (status === 'active') return '[~]';
    return '[ ]';
  };

  return (
    <section
      className={standalone ? 'goals-standalone' : 'terminal-section'}
      id="goals-2027"
      aria-labelledby="goals-2027-title"
    >
      <div className="contribution-list__heading" style={{ marginBottom: 14 }}>
        {!standalone ? (
          <p className="command-title" id="goals-2027-title" style={{ margin: 0 }}>
            <span>$</span> cat goals-2027.todo
          </p>
        ) : (
          <span id="goals-2027-title" className="route-toolbar__meta" style={{ fontSize: 11 }}>
            ## filter by track
          </span>
        )}

        <div className="terminal-tabs" role="group" aria-label="Filter 2027 goals">
          {goalSections2027.map((tab, idx) => {
            const count =
              tab.id === 'all'
                ? goals2027.length
                : goals2027.filter((g) => g.section === tab.id).length;
            return (
              <span key={tab.id}>
                <button
                  type="button"
                  aria-pressed={filter === tab.id}
                  onClick={() => {
                    terminalAudio.playClick();
                    setFilter(tab.id);
                  }}
                >
                  {tab.label} {count}
                </button>
                {idx < goalSections2027.length - 1 && <i>/</i>}
              </span>
            );
          })}
        </div>
      </div>

      {/* Progress Tracker Bar */}
      <div className="goals-progress-bar">
        <div className="goals-progress-bar__left">
          <span className="goals-progress-ascii" aria-hidden="true">[{stats.bar}]</span>
          <span className="goals-progress-summary">
            <strong>{stats.done}/{stats.total}</strong> completed ·{' '}
            <span className="is-active-count">{stats.active} in progress</span> · {stats.pct}%
          </span>
        </div>

        <div className="goals-progress-bar__right">
          <span className="goals-hint">click item to track [ ] → [~] → [x]</span>
          {isModified && (
            <button
              type="button"
              className="goals-reset-btn"
              onClick={handleReset}
              title="Reset checklist to default state"
            >
              <RotateCcw size={10} /> reset
            </button>
          )}
        </div>
      </div>

      {/* Trackable Grouped Checklist */}
      <div className="goals-groups">
        {groupedGoals.map((group) => (
          <div key={group.section} className="goals-group">
            <header className="goals-group__header">
              <h3>{group.label}</h3>
              <span aria-hidden="true" />
            </header>

            <ul className="goals-list">
              {group.items.map((goal) => {
                const state = tracker[goal.id] || {
                  status: goal.defaultStatus,
                  current: goal.metric?.current ?? null
                };
                const status = state.status;
                const currentVal = state.current;

                return (
                  <li
                    key={goal.id}
                    className={`goals-item goals-item--${status}`}
                  >
                    <button
                      type="button"
                      className="goals-item__toggle"
                      onClick={() => cycleStatus(goal)}
                      aria-label={`Toggle status for ${goal.title} (currently ${status})`}
                    >
                      <span className="goals-item__marker" aria-hidden="true">
                        {getMarker(status)}
                      </span>
                      <span className="goals-item__body">
                        <strong>{goal.title}</strong>
                        <small>{goal.detail}</small>
                      </span>
                    </button>

                    <div className="goals-item__meta">
                      {goal.metric && (
                        <div className="goals-stepper" aria-label={`Progress counter for ${goal.title}`}>
                          <button
                            type="button"
                            onClick={(e) => adjustMetric(e, goal, -1)}
                            disabled={currentVal <= 0}
                            aria-label={`Decrease ${goal.metric.unit}`}
                          >
                            -
                          </button>
                          <span>
                            {currentVal}/{goal.metric.total} {goal.metric.unit}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => adjustMetric(e, goal, 1)}
                            disabled={currentVal >= goal.metric.total}
                            aria-label={`Increase ${goal.metric.unit}`}
                          >
                            +
                          </button>
                        </div>
                      )}
                      <em className={`goals-status-pill goals-status-pill--${status}`}>
                        {status}
                      </em>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
