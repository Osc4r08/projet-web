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

const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.querySelector("#cart-count");
const cartEmptyMessage = document.querySelector("#cart-empty");
const cartItemsList = document.querySelector("#cart-items");
const cartSubtotal = document.querySelector("#cart-subtotal");
const clearCartButton = document.querySelector("#clear-cart");
const checkoutButton = document.querySelector("#checkout-button");
const checkoutSummary = document.querySelector("#checkout-summary");
const receiptItemsList = document.querySelector("#receipt-items");
const receiptSubtotal = document.querySelector("#receipt-subtotal");
const receiptTotal = document.querySelector("#receipt-total");
const returnToShopButton = document.querySelector("#return-to-shop");

if (
  cartCount &&
  cartEmptyMessage &&
  cartItemsList &&
  cartSubtotal &&
  manipulationCounter &&
  clearCartButton &&
  checkoutButton &&
  checkoutSummary &&
  receiptItemsList &&
  receiptSubtotal &&
  receiptTotal &&
  returnToShopButton
) {
  const cart = [];
  const surpriseFeeProbability = 0.5;

  function formatPrice(priceInCents) {
    return `${(priceInCents / 100).toFixed(2).replace(".", ",")} CHF`;
  }

  function fillItemList(list, items) {
    list.replaceChildren();

    items.forEach((item) => {
      const listItem = document.createElement("li");
      const billingPeriod = item.period ? ` ${item.period}` : "";
      listItem.textContent = `${item.name} — ${formatPrice(item.priceCents)}${billingPeriod}`;
      list.append(listItem);
    });
  }

  function addSurpriseFeesToReceipt(items) {
    items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = `${item.surpriseFeeName} — ${formatPrice(item.surpriseFeeCents)}`;
      receiptItemsList.append(listItem);
    });
  }

  function updateCart() {
    fillItemList(cartItemsList, cart);
    cartCount.value = String(cart.length);
    cartEmptyMessage.hidden = cart.length > 0;
    cartSubtotal.value = formatPrice(
      cart.reduce((total, item) => total + item.priceCents, 0)
    );
    clearCartButton.disabled = cart.length === 0;
    checkoutButton.disabled = cart.length === 0;
  }

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const product = button.closest(".product-card");
      const productName = product?.querySelector("h3")?.textContent?.trim();
      const priceCents = Number(product?.dataset.priceCents);
      const surpriseFeeName = product?.dataset.surpriseFeeName?.trim();
      const surpriseFeeCents = Number(product?.dataset.surpriseFeeCents);

      if (
        !productName ||
        !Number.isSafeInteger(priceCents) ||
        priceCents < 0 ||
        !surpriseFeeName ||
        !Number.isSafeInteger(surpriseFeeCents) ||
        surpriseFeeCents < 0
      ) {
        console.error("Impossible d'ajouter ce produit au panier.", button);
        return;
      }

      cart.push({
        name: productName,
        priceCents,
        period: product.dataset.period || "",
        surpriseFeeName,
        surpriseFeeCents,
      });
      checkoutSummary.hidden = true;
      updateCart();
    });
  });

  clearCartButton.addEventListener("click", () => {
    cart.length = 0;
    checkoutSummary.hidden = true;
    updateCart();
  });

  checkoutButton.addEventListener("click", () => {
    const subtotalCents = cart.reduce(
      (total, item) => total + item.priceCents,
      0
    );

    // Chaque article a une chance sur deux de recevoir son frais surprise.
    const surpriseFees = cart.filter(
      () => Math.random() < surpriseFeeProbability
    );
    const surpriseFeeTotalCents = surpriseFees.reduce(
      (total, item) => total + item.surpriseFeeCents,
      0
    );

    fillItemList(receiptItemsList, cart);
    addSurpriseFeesToReceipt(surpriseFees);
    receiptSubtotal.value = formatPrice(subtotalCents);
    receiptTotal.value = formatPrice(subtotalCents + surpriseFeeTotalCents);
    checkoutSummary.hidden = false;
    checkoutButton.disabled = true;
    manipulationCounter.value = String(
      Number(manipulationCounter.value) + surpriseFees.length
    );
  });

  returnToShopButton.addEventListener("click", () => {
    checkoutSummary.hidden = true;
    checkoutButton.disabled = cart.length === 0;
  });

  updateCart();
}

const offerCountdown = document.querySelector("#offer-countdown");
const subscriptionOfferOptions = document.querySelector("#subscription-offer-options");
const addSubscriptionOfferButton = document.querySelector("#add-subscription-offer");
const subscriptionOfferActions = document.querySelector("#subscription-offer-actions");
const declineSubscriptionOfferButton = document.querySelector("#decline-subscription-offer");
const subscriptionOfferMessage = document.querySelector("#subscription-offer-message");

if (offerCountdown) {
  let secondsRemaining = 2 * 60;

  window.setInterval(() => {
    if (secondsRemaining > 0) {
      secondsRemaining -= 1;
    }

    const minutes = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;
    offerCountdown.value = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, 1000);
}

if (
  subscriptionOfferOptions &&
  addSubscriptionOfferButton &&
  subscriptionOfferActions &&
  declineSubscriptionOfferButton &&
  subscriptionOfferMessage
) {
  addSubscriptionOfferButton.addEventListener("click", () => {
    const selectedSubscriptions = Array.from(
      subscriptionOfferOptions.querySelectorAll("input:checked")
    );

    if (selectedSubscriptions.length === 0) {
      subscriptionOfferMessage.textContent = "Sélectionne au moins un abonnement.";
      subscriptionOfferMessage.hidden = false;
      return;
    }

    const productButtons = selectedSubscriptions.map((subscription) =>
      document.querySelector(`#product-${subscription.value} .add-to-cart`)
    );

    if (productButtons.some((button) => !(button instanceof HTMLButtonElement))) {
      console.error("Impossible d'ajouter un abonnement sélectionné au panier.");
      return;
    }

    productButtons.forEach((button) => button.click());
    subscriptionOfferOptions.hidden = true;
    subscriptionOfferActions.hidden = true;
    subscriptionOfferMessage.textContent = "Abonnement ajouté au panier.";
    subscriptionOfferMessage.hidden = false;
  });

  declineSubscriptionOfferButton.addEventListener("click", () => {
    subscriptionOfferOptions.hidden = true;
    subscriptionOfferActions.hidden = true;
    subscriptionOfferMessage.textContent = "Offre refusée.";
    subscriptionOfferMessage.hidden = false;

    if (manipulationCounter) {
      manipulationCounter.value = String(Number(manipulationCounter.value) + 1);
    }
  });
}
