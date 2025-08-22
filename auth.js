if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
  
  
  const SESSION_DURATION = 60000; 
  
  function checkSession() {
    const lastActive = parseInt(sessionStorage.getItem("lastActive") || 0, 10);
    const now = Date.now();
  
    if (now - lastActive > SESSION_DURATION) {
      logoutUser();
    } else {
      sessionStorage.setItem("lastActive", now.toString());
    }
  }
  
  
  setInterval(checkSession, 5000);
  
  
  document.addEventListener("click", () => {
    sessionStorage.setItem("lastActive", Date.now().toString());
  });
  
  function logoutUser() {
    localStorage.setItem("loggedIn", "false");
    sessionStorage.clear();
    alert("Session expired. Redirecting to login.");
    window.location.href = "login.html";
  }