
    function showSection(id) {
      document.getElementById("home").style.display = "none";
      document.getElementById("exam").style.display = "none";
      document.getElementById("contact").style.display = "none";
      document.getElementById(id).style.display = "block";
    }

    let interval = null;

    function showExamDate() {
      const dateVal = document.getElementById("examDate").value;
      const timeVal = document.getElementById("examTime").value;
      const result = document.getElementById("resultText");
      const timerEl = document.getElementById("countdownTimer");

      if (!dateVal || !timeVal) {
        result.textContent = "Please select both date and time.";
        timerEl.textContent = "";
        return;
      }

      const examDateTime = new Date(`${dateVal}T${timeVal}`);
      const examTime = examDateTime.getTime();
      const now = new Date().getTime();

      if (examTime < now) {
        result.textContent = "The selected date/time is already passed.";
        timerEl.textContent = "";
        return;
      }

      result.textContent = "Your selected exam date & time is: " + examDateTime.toString();

      if (interval) clearInterval(interval);

      interval = setInterval(() => {
        const now = new Date().getTime();
        const diff = examTime - now;

        if (diff <= 0) {
          clearInterval(interval);
          timerEl.textContent = "🎉 Exam time is here!";
          alert("⏰ Time's up! Exam time is here!");
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        timerEl.textContent = `Countdown: ${days}d ${hours}h ${minutes}m ${seconds}s`;
      }, 1000);
    }

    window.onload = function() {
      showSection("home");
    };
  