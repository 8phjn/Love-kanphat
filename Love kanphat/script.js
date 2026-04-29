function showLove() {
  const messages = [
    "ตั้งแต่มีเธอ ชีวิตเราดีขึ้นมากเลย 💖",
    "ขอบคุณที่อยู่ข้างกันเสมอ 🥺",
    "เราอาจไม่สมบูรณ์แบบ แต่เรารักเธอหมดใจ ❤️",
    "อยากอยู่กับเธอไปนานๆ เลยนะ 💞",
    "รักเธอที่สุดเลยนะ 💕"
  ];

  const random = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById("message").innerText = random;
}