["storage","emails","stream"].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;

  el.value = localStorage.getItem(id) || "";
  el.addEventListener("input", () => {
    localStorage.setItem(id, el.value);
  });
});
