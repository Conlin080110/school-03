import React, { useEffect, useState } from "react";

const DAYS = ["월", "화", "수", "목", "금"];
const PERIODS = [1, 2, 3, 4, 5, 6, 7];
const STORAGE_KEY = "timetableData_v1";

function loadInitialData() {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to parse timetable from localStorage", e);
    return {};
  }
}

function saveData(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save timetable to localStorage", e);
  }
}

function TimetablePage() {
  const [grade, setGrade] = useState("1");
  const [classNo, setClassNo] = useState("1");
  const [data, setData] = useState({});
  const [grid, setGrid] = useState({}); // current grade/class timetable

  // Load from localStorage on mount
  useEffect(() => {
    const init = loadInitialData();
    setData(init);
  }, []);

  // When grade/class or data changes, update grid
  useEffect(() => {
    const key = `${grade}-${classNo}`;
    const timetable = data[key] || {};
    setGrid(timetable);
  }, [grade, classNo, data]);

  const handleSubjectChange = (dayIdx, periodIdx, value) => {
    const key = `${grade}-${classNo}`;
    const newData = { ...data };
    const timetable = { ...(newData[key] || {}) };
    const cellKey = `${dayIdx}-${periodIdx}`;

    if (value.trim() === "") {
      delete timetable[cellKey];
    } else {
      timetable[cellKey] = value;
    }

    newData[key] = timetable;
    setData(newData);
    setGrid(timetable);
    saveData(newData);
  };

  const getSubject = (dayIdx, periodIdx) => {
    const cellKey = `${dayIdx}-${periodIdx}`;
    return grid[cellKey] || "";
  };

  return (
    <div className="card timetable-card">
      <h2>주간 시간표</h2>
      <p className="card-subtitle">
        한 번 입력하면 매주 자동 반복됩니다. (예: 월요일 1교시에 영어를 입력하면,
        다음주 월요일 1교시도 영어로 유지)
      </p>

      <div className="timetable-controls">
        <div className="select-group">
          <label>
            학년
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            >
              <option value="1">1학년</option>
              <option value="2">2학년</option>
              <option value="3">3학년</option>
            </select>
          </label>
        </div>
        <div className="select-group">
          <label>
            반
            <select
              value={classNo}
              onChange={(e) => setClassNo(e.target.value)}
            >
              <option value="1">1반</option>
              <option value="2">2반</option>
              <option value="3">3반</option>
              <option value="4">4반</option>
              <option value="5">5반</option>
              <option value="6">6반</option>
              <option value="7">7반</option>
              <option value="8">8반</option>
              <option value="9">9반</option>
              <option value="10">10반</option>
            </select>
          </label>
        </div>
        <div className="current-label">
          현재 편집 중: <strong>{grade}학년 {classNo}반</strong>
        </div>
      </div>

      <div className="timetable-wrapper">
        <table className="timetable-table">
          <thead>
            <tr>
              <th className="th-period">교시</th>
              {DAYS.map((day, dayIdx) => (
                <th key={dayIdx}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((period, periodIdx) => (
              <tr key={period}>
                <td className="td-period">{period}교시</td>
                {DAYS.map((day, dayIdx) => (
                  <td key={dayIdx}>
                    <input
                      className="timetable-input"
                      type="text"
                      value={getSubject(dayIdx, periodIdx)}
                      onChange={(e) =>
                        handleSubjectChange(dayIdx, periodIdx, e.target.value)
                      }
                      placeholder="과목"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="timetable-help">
        입력한 시간표는 이 브라우저에 저장됩니다. (localStorage 사용) <br />
        다른 기기에서 동일한 시간표를 쓰고 싶으면 나중에 Firebase 연동도 추가할 수
        있습니다.
      </p>
    </div>
  );
}

export default TimetablePage;
