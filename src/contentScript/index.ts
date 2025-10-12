// Content script example: inject a small badge into the page
const badge = document.createElement("div");
badge.textContent = "Extension Active";
badge.style.position = "fixed";
badge.style.right = "8px";
badge.style.bottom = "8px";
badge.style.background = "rgba(0,0,0,0.6)";
badge.style.color = "white";
badge.style.padding = "4px 8px";
badge.style.borderRadius = "4px";
badge.style.zIndex = "2147483647";
document.body.appendChild(badge);
