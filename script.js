document.addEventListener("DOMContentLoaded", () => {
    const oldState = document.getElementById("state-old");
    const newState = document.getElementById("state-new");
    const updateBtn = document.getElementById("update-btn");
  
    if (!oldState || !newState || !updateBtn) return;
  
    updateBtn.addEventListener("click", () => {
      oldState.classList.remove("active");
      newState.classList.add("active");
  
      updateBtn.disabled = true;
      updateBtn.innerText = "Zakria updated ✓";
    });
  });