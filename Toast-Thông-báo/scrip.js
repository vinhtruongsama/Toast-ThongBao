// Toast- thông báo//
function toast({ title = "", message = "", type = "", duration = 3000 }) {
  const main = document.getElementById("toast");
  if (main) {
    const toast = document.createElement("div");
    // auto remove Toast
    const autoRemoveID = setTimeout(function () {
      main.removeChild(toast);
    }, duration + 1000);

    // when click -> remove Toast
    toast.onclick = function (e) {
      if (e.target.closest(".toast__close")) {
        main.removeChild(toast);
        clearTimeout(autoRemoveID);
      }
    };
    const icons = {
      success: "fa-solid fa-circle-check",
      info: "fa-solid fa-circle-info",
      warn: "fa-solid fa-exclamation",
    };
    const icon = icons[type];
    const delay = (duration / 1000).toFixed(2);
    toast.classList.add("toast", `toast--${type}`);
    toast.style.animation = `slideInLeft ease 0.3s, fadeOut linear 1s ${delay}s forwards`;
    toast.innerHTML = `
      <div class="toast__icon"><i class="${icon}"></i></div>
        <div class="toast__body">
          <h3 class="toast__title">${title}</h3>
          <p class="toast__msg">
            ${message}
          </p>
        </div>
        <div class="toast__icon toast__close">
          <i class="fa-regular fa-circle-xmark"></i>
        </div>
        `;
    main.appendChild(toast);
  }
}
