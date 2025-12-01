import React from "react";

const MEAL_URL =
  "https://school.koreacharts.com/school/meals/B000023143/contents.html";

function MealsPage() {
  const handleOpenMeals = () => {
    window.open(MEAL_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="card">
      <h2>오늘 급식 확인하기</h2>
      <p className="card-subtitle">
        급식 아이콘을 누르면 새 탭에서 급식 페이지가 열립니다.
      </p>

      <div className="meal-content">
        <button className="meal-icon-btn" onClick={handleOpenMeals}>
          <span className="meal-emoji" role="img" aria-label="meal icon">
            🍱
          </span>
        </button>
        <div className="meal-text">
          <p>
            새롬고 급식을{" "}
            <span className="highlight">실시간으로 확인</span>하려면
            위 아이콘을 눌러주세요.
          </p>
          <p className="meal-url">
            연결 주소:{" "}
            <a href={MEAL_URL} target="_blank" rel="noreferrer">
              급식 조회 페이지 바로가기
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default MealsPage;
