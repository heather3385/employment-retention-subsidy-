
let subsidyType = "";

function setType(type) {
  subsidyType = type;
  evaluate();
}

function evaluate() {
  const employees = parseInt(document.getElementById("employees").value);
  const dailyWage = parseInt(document.getElementById("dailyWage").value);
  const days = parseInt(document.getElementById("days").value);

  if (!employees || !dailyWage || !days || !subsidyType) {
    document.getElementById("resultBox").innerText = "❗ 모든 항목을 입력하고 형태를 선택해주세요.";
    return;
  }

  if (days > 180) {
    document.getElementById("resultBox").innerText = "⚠️ 지원 가능한 최대 일수는 180일입니다.";
    return;
  }

  const rate = 0.9; // 90% 지원율
  const total = Math.round(employees * dailyWage * days * rate);
  const formatted = new Intl.NumberFormat('ko-KR').format(total);

  document.getElementById("resultBox").innerText =
    `✅ 예상 지원금 (${subsidyType} 기준): 약 ₩${formatted} (지원율 90%)`;
}
