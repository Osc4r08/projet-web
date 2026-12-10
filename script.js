// Le script de tout le site, chargé par chaque page avec defer.

const cookiePopup = document.querySelector("#cookie-popup");
const acceptCookiesButton = document.querySelector("#accept-cookies");
const rejectCookiesButton = document.querySelector("#reject-cookies");
const manipulationCounter = document.querySelector("#manipulation-count");
const cookieActions = document.querySelector(".cookie-popup__actions");

if (
  cookiePopup &&
  acceptCookiesButton &&
  rejectCookiesButton &&
  manipulationCounter &&
  cookieActions
) {
  const closeCookiePopup = () => {
    cookiePopup.hidden = true;
  };

  acceptCookiesButton.addEventListener("click", closeCookiePopup);
  rejectCookiesButton.addEventListener("click", closeCookiePopup);

  let movementCount = 0;
  const movementLimit = 10;

  rejectCookiesButton.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || movementCount >= movementLimit) {
      return;
    }

    // Cette esquive volontaire illustre un dark pattern, sans rendre le refus impossible.
    const actionsBounds = cookieActions.getBoundingClientRect();
    const pointerY = event.clientY - actionsBounds.top;
    const minLeft = cookieActions.clientWidth / 2;
    const maxLeft = cookieActions.clientWidth - rejectCookiesButton.offsetWidth;
    const maxTop = cookieActions.clientHeight - rejectCookiesButton.offsetHeight;
    const leftRange = Math.max(0, maxLeft - minLeft);
    const top = pointerY < cookieActions.clientHeight / 2 ? maxTop : 0;

    rejectCookiesButton.classList.add("is-moving");
    rejectCookiesButton.style.left = `${minLeft + Math.random() * leftRange}px`;
    rejectCookiesButton.style.top = `${top}px`;
    movementCount += 1;
    manipulationCounter.value = String(Number(manipulationCounter.value) + 1);
  });
}
