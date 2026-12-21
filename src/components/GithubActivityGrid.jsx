import React, { useState, useEffect, useMemo } from 'react';
import { fetchGitHubContributions } from '../utils/githubApi';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function buildFallbackData() {
  const days = [];
  const now = new Date();
  const start = new Date(now);
  start.setDate(start.getDate() - 364);
  for (let i = 0; i < 365; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const seed = Math.sin(i * 12.9898 + (d.getDay() % 3)) * 43758.5453;
    const rand = seed - Math.floor(seed);
    let level = 0;
    let count = 0;
    const factor = d.getDay() === 0 || d.getDay() === 6 ? 0.35 : 0.65;
    if (rand > 1 - factor) {
      if (rand > 0.88) { level = 4; count = 6; }
      else if (rand > 0.72) { level = 3; count = 4; }
      else if (rand > 0.48) { level = 2; count = 2; }
      else { level = 1; count = 1; }
    }
    days.push({ date: d.toISOString().split('T')[0], count, level });
  }
  return {
    contributions: days,
    total: days.reduce((s, x) => s + x.count, 0),
    live: false
  };
}

function groupIntoWeeks(contributions) {
  if (!contributions || contributions.length === 0) return { weeks: [], months: [] };
  const weeks = [];
  let currentWeek = [];

  // Pad first week if first day is not Sunday
  const firstDate = new Date(`${contributions[0].date}T00:00:00`);
  const padDays = firstDate.getDay();
  for (let i = 0; i < padDays; i++) {
    currentWeek.push(null);
  }

  for (const item of contributions) {
    currentWeek.push(item);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  // Derive month label grid columns
  const months = [];
  let lastMonth = -1;
  weeks.forEach((week, wIdx) => {
    const firstValid = week.find(Boolean);
    if (!firstValid) return;
    const monthIdx = new Date(`${firstValid.date}T00:00:00`).getMonth();
    if (monthIdx !== lastMonth) {
      lastMonth = monthIdx;
      months.push({ name: MONTH_NAMES[monthIdx], col: `${wIdx + 1} / span 4` });
    }
  });

  return { weeks, months };
}

export default function GithubActivityGrid({ username = 'ninadgowdru' }) {
  const [hoveredDay, setHoveredDay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payload, setPayload] = useState(() => buildFallbackData());

  useEffect(() => {
    let cancelled = false;
    fetchGitHubContributions(username)
      .then((data) => {
        if (!cancelled && data?.contributions?.length) {
          setPayload(data);
        }
      })
      .catch(() => {
        // Keep graceful deterministic fallback if rate-limited or offline
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [username]);

  const { weeks, months } = useMemo(
    () => groupIntoWeeks(payload.contributions),
    [payload.contributions]
  );

  return (
    <section className="home-calendar" aria-label="GitHub contribution activity">
      <section className="github-calendar" aria-labelledby="github-activity-title">
        <h2 className="sr-only" id="github-activity-title">GitHub activity</h2>
        <p className="sr-only">
          Daily GitHub contributions for {username}. Arranged by week from Sunday through Saturday.
        </p>

        <div className="github-calendar__viewport" tabIndex={0} aria-label="Scrollable GitHub contribution calendar">
          <div className="github-calendar__canvas">
            {/* Months */}
            <div
              className="github-calendar__months"
              style={{ gridTemplateColumns: `repeat(${Math.max(weeks.length, 53)}, 1fr)` }}
              aria-hidden="true"
            >
              {months.map((m, i) => (
                <span key={`${m.name}-${i}`} style={{ gridColumn: m.col }}>{m.name}</span>
              ))}
            </div>

            {/* Plot: days + weeks */}
            <div className="github-calendar__plot">
              <div className="github-calendar__days" aria-hidden="true">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              <div
                className="github-calendar__weeks"
                style={{ gridTemplateColumns: `repeat(${Math.max(weeks.length, 53)}, minmax(10px, 1fr))` }}
                role="img"
                aria-label={`${payload.total} GitHub contributions`}
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="github-calendar__week">
                    {week.map((day, dIdx) =>
                      day ? (
                        <button
                          key={dIdx}
                          type="button"
                          className={`github-calendar__cell level-${day.level}${loading ? ' is-loading' : ''}`}
                          aria-label={`${day.count} contributions on ${day.date}`}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          onFocus={() => setHoveredDay(day)}
                          onBlur={() => setHoveredDay(null)}
                        />
                      ) : (
                        <span key={dIdx} className="github-calendar__cell level-0" style={{ opacity: 0, pointerEvents: 'none' }} aria-hidden="true" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer / Status + Legend */}
            <div className="github-calendar__footer">
              <div className="github-calendar__meta">
                {hoveredDay ? (
                  <span>
                    <strong>{hoveredDay.count}</strong> contribution{hoveredDay.count === 1 ? '' : 's'} on {hoveredDay.date}
                  </span>
                ) : (
                  <span>
                    <strong>{payload.total}</strong> contributions in the last year on{' '}
                    <a
                      href={`https://github.com/${username}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--term-green)' }}
                    >
                      github.com/{username}
                    </a>
                    {payload.live && (
                      <span style={{ color: 'var(--term-mint)', marginLeft: 8, fontSize: 9 }}>
                        ● live
                      </span>
                    )}
                  </span>
                )}
              </div>

              <div className="github-calendar__legend">
                <span>Less</span>
                <span className="github-calendar__cell level-0" />
                <span className="github-calendar__cell level-1" />
                <span className="github-calendar__cell level-2" />
                <span className="github-calendar__cell level-3" />
                <span className="github-calendar__cell level-4" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
