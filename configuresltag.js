/* =====================================================
   ISITCN Hub Badge Script (Responsive)
   Author: Configuresl (Momodu Thorronka)
   Description: Embeddable responsive badge for ISITCN Hub
   Technologies: HTML, CSS (inline), JS
   ===================================================== */

(function () {
  // Prevent duplicate badges
  if (document.getElementById("isitcn-hub-badge")) return;

  // Create container
  const badgeContainer = document.createElement("div");
  badgeContainer.id = "isitcn-hub-badge";

  // Base styling
  badgeContainer.style.position = "fixed";
  badgeContainer.style.bottom = "20px";
  badgeContainer.style.right = "-320px";
  badgeContainer.style.zIndex = "99999";
  badgeContainer.style.transition = "right 0.8s ease-out";
  badgeContainer.style.fontFamily = "Inter, Poppins, sans-serif";

  // Badge content
  badgeContainer.innerHTML = `
    <div id="isitcn-badge-inner" style="
      background-color: #0056b3;
      color: white;
      padding: 12px 18px;
      border-radius: 10px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
      display: flex;
      align-items: center;
      gap: 10px;
      transition: all 0.3s ease-in-out;
      max-width: 280px;
    ">
      <img id="isitcn-badge-img"
           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUB8uz86hHnabavr9tXlimN7LD70npXG_vAg&s"
           alt="ISITCN Hub"
           style="width:40px;height:40px;border-radius:50%;border:2px solid #FFD700;transition:all 0.3s ease-in-out;">
      <div style="display:flex;flex-direction:column;">
        <span id="isitcn-badge-title" style="font-weight:700;font-size:16px;">Made By: Configuresl</span>
        <a href="https://configuresl.com" target="_blank" style="
          color: #FFD700;
          text-decoration: none;
          font-weight:600;
          margin-top:2px;
          font-size:14px;
        ">Visit Site →</a>
      </div>
    </div>
  `;

  document.body.appendChild(badgeContainer);

  // Slide-in animation
  setTimeout(() => {
    badgeContainer.style.right = "20px";
  }, 500);

  // Responsive behavior
  const updateBadgeForScreen = () => {
    const inner = document.getElementById("isitcn-badge-inner");
    const img = document.getElementById("isitcn-badge-img");
    const title = document.getElementById("isitcn-badge-title");

    if (window.innerWidth < 600) {
      inner.style.padding = "8px 12px";
      inner.style.gap = "6px";
      inner.style.borderRadius = "8px";
      inner.style.maxWidth = "200px";
      img.style.width = "32px";
      img.style.height = "32px";
      title.style.fontSize = "13px";
    } else {
      inner.style.padding = "12px 18px";
      inner.style.gap = "10px";
      inner.style.borderRadius = "10px";
      inner.style.maxWidth = "280px";
      img.style.width = "40px";
      img.style.height = "40px";
      title.style.fontSize = "16px";
    }
  };

  // Run once and on resize
  updateBadgeForScreen();
  window.addEventListener("resize", updateBadgeForScreen);
})();
