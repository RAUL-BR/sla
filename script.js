function startCountdown() {
  // Data final: 44 dias a partir de agora (pode mudar)
  const targetDate = new Date().getTime() + (44 * 24 * 60 * 60 * 1000) + 
                     (8 * 60 * 60 * 1000) + (37 * 60 * 1000) + (44 * 1000);

  const countdownEl = document.getElementById('countdown');

  setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      countdownEl.innerHTML = "<span style='color:#ffd700;'>Objetivo Concluído! 🎉</span>";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `
      <span>${days} dias</span>
      <span>${hours} horas</span>
      <span>${minutes} minutos</span>
      <span>${seconds} segundos</span>
    `;
  }, 1000);
}

startCountdown();