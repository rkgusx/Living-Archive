const toast = document.querySelector(".toast");
document.querySelectorAll("[data-coming-soon]").forEach((tile) => {
  tile.addEventListener("click", (event) => {
    event.preventDefault();
    if (!toast) return;
    toast.textContent = "This project is still in progress.";
    toast.classList.add("show");
    window.clearTimeout(window.archiveToastTimer);
    window.archiveToastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
  });
});
