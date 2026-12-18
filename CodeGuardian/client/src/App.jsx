
try {
  const response = await fetch("/api/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (response.ok) {
    const data = await response.json();
    setUser(data.user);
  } else if (response.status === 401 || response.status === 403) {
    localStorage.removeItem("cg_token");
    setUser(null);
  } else {
    // Server error: preserve the existing token
    console.error("Temporary authentication server error");
  }
} catch (error) {
  // Network error: preserve the existing token
  console.error("Network error:", error);
}
