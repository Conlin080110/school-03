import React from "react";
import { schoolEvents2025 } from "../data/schoolEvents2025";

function formatRange(start, end) {
  if (start === end) return start;
  return `${start} ~ ${end}`;
}

function CalendarPage() {
  return (
    <div className="card">
      <h2>2025 학사일정 전체</h2>
      <p className="card-subtitle">
        학교 행사, 시험, 방학 일정을 한 눈에 확인하세요.
      </p>
      <ul className="event-list">
        {schoolEvents2025.map((event, index) => (
          <li key={index} className="event-item">
            <span className="event-date">
              {formatRange(event.start, event.end)}
            </span>
            <span className="event-title">
              {event.title}
              {event.title.includes("방학") && (
                <span className="event-chip chip-holiday">방학</span>
              )}
              {event.title.includes("고사") && (
                <span className="event-chip chip-exam">시험</span>
              )}
              {event.title.includes("연휴") && (
                <span className="event-chip chip-break">연휴</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CalendarPage;
