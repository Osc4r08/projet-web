// Le script de tout le site, chargé par chaque page avec defer.

const translations = {
  fr: {
    pageTitle: "La véritable boutique",
    subscriptionPeriod: "par mois",
    renewalEnabled: "activé",
    renewalDisabled: "désactivé",
    renewalAutomatic: "renouvellement automatique",
    renewalOff: "sans renouvellement automatique",
    ui: {
      siteTitle: "La véritable boutique",
      manipulationsLabel: "Manipulations subies :",
      homeLink: "Accueil",
      navigationLabel: "Navigation principale",
      languageToggle: "EN",
      languageToggleLabel: "Passer en anglais",
      welcomeTitle: "Tu as l'argent, nous on s'occupe du reste",
      filtersTitle: "Filtres",
      imageSourceCredit: "Illustrations originales créées en SVG pour ce projet.",
      happinessImageAlt: "Illustration jaune d'un soleil souriant, symbole de l'abonnement au bonheur.",
      airImageAlt: "Illustration d'un bocal transparent rempli d'air, avec une petite étiquette premium.",
      coffeeImageAlt: "Illustration d'une tasse de café fumante avec un petit symbole de niveau de jeu.",
      notificationsImageAlt: "Illustration d'une cloche de notification entourée de petits signaux.",
      emergencyImageAlt: "Illustration d'une trousse de secours rouge avec une croix blanche.",
      serenityImageAlt: "Illustration d'un nuage calme avec un petit cœur au centre.",
      emptyBagImageAlt: "Illustration d'un sac cadeau ouvert et vide, avec des confettis autour.",
      monthlyNewsImageAlt: "Illustration d'une enveloppe contenant une feuille avec un soleil dessiné.",
      categoryLabel: "Catégorie",
      categoryAll: "Tous les produits",
      categoryAccessories: "Accessoires",
      categorySubscriptions: "Abonnements",
      categoryServices: "Services",
      productsTitle: "Nos offres incroyables",
      mechanismsLink: "Les mécanismes",
      companiesLink: "Cas d'entreprises",
      mechanismsPageTitle: "Les mécanismes des dark patterns",
      mechanismsHeading: "Comment cette boutique influence tes choix",
      mechanismsIntro: "Les exemples ci-dessous sont volontairement mis en scène dans cette boutique fictive. Les repérer aide à comprendre comment une interface peut compliquer un refus ou encourager un achat.",
      mechanismsListHeading: "Quelques procédés à repérer",
      mechanismFeesTitle: "Frais ajoutés tardivement",
      mechanismFeesText: "Le prix affiché ne révèle pas les frais supplémentaires éventuels, qui ne sont ajoutés qu'au moment du ticket. Le coût total devient visible trop tard.",
      mechanismPreselectionTitle: "Abonnement précoché",
      mechanismPreselectionText: "Une option d'abonnement est déjà cochée dans la fenêtre d'offre. Un choix par défaut peut amener à accepter un service sans l'avoir choisi activement.",
      mechanismUrgencyTitle: "Pression de temps et de stock",
      mechanismUrgencyText: "Le compte à rebours et le message de stock limité donnent l'impression qu'il faut décider immédiatement, même dans cette boutique de démonstration.",
      mechanismShamingTitle: "Refus culpabilisant",
      mechanismShamingText: "Le texte du bouton de refus se moque de la personne qui décline l'offre. Cette formulation cherche à rendre le refus inconfortable.",
      mechanismMovingButtonTitle: "Bouton de refus qui se déplace",
      mechanismMovingButtonText: "Le bouton « Refuser » esquive le pointeur de la souris. Cette obstruction rend le choix plus difficile, même si le bouton reste utilisable au clavier.",
      mechanismCancellationTitle: "Annulation compliquée",
      mechanismCancellationText: "Désactiver le renouvellement demande plusieurs confirmations. Multiplier les obstacles rend la sortie du service plus difficile que l'inscription.",
      mechanismsTakeawayHeading: "À retenir",
      mechanismsTakeawayText: "Ces procédés sont volontairement exagérés ici pour être repérés et expliqués. Dans un vrai service, les prix et les choix devraient être clairs, et le refus ou l'annulation simples.",
      mechanismsVideoLink: "Voir la vidéo sur les dark patterns",
      mechanismsOtherLanguage: "Lire cette page en anglais",
      companiesPageTitle: "Cas documentés d'entreprises et de dark patterns",
      companiesHeading: "Des cas publics, pas un palmarès",
      companiesIntro: "Voici deux entreprises très connues dont des interfaces ont fait l'objet de procédures de la Federal Trade Commission (FTC). Les sources décrivent des accusations et des règlements précis; cela ne signifie pas que chaque écran ou produit de ces entreprises utilise des dark patterns.",
      companiesExamplesLabel: "Exemples documentés",
      amazonCaseTitle: "Amazon Prime",
      amazonCaseText: "La FTC a poursuivi Amazon en 2023, affirmant que des parcours d'inscription à Prime incitaient des clients à s'abonner sans consentement suffisamment clair et rendaient la résiliation difficile. En septembre 2025, Amazon a accepté un règlement de 2,5 milliards de dollars : 1 milliard d'amende civile et 1,5 milliard pour rembourser des consommateurs.",
      amazonComplaintSource: "FTC : dossier sur l'inscription et la résiliation de Prime (anglais)",
      amazonSettlementSource: "FTC : règlement annoncé le 25 septembre 2025 (anglais)",
      epicCaseTitle: "Epic Games — Fortnite",
      epicCaseText: "En décembre 2022, la FTC a annoncé un règlement avec Epic Games au sujet de Fortnite. Elle alléguait que des interfaces et boutons trompeurs avaient entraîné des achats non souhaités. Le volet lié aux dark patterns prévoyait 245 millions de dollars de remboursements aux joueurs; un autre volet séparé portait sur la protection de la vie privée des enfants.",
      epicSource: "FTC : règlement et accusations concernant Fortnite (anglais)",
      companiesNoteHeading: "Comment lire ces exemples",
      companiesNoteText: "Une plainte décrit des accusations; un règlement précise les conditions acceptées par les parties. Ces cas ne permettent pas de conclure que toutes les pratiques actuelles de ces entreprises sont trompeuses.",
      videoTitle: "Vidéo : How Dark Patterns Trick You Online",
      videoSourceLabel: "Source vidéo :",
      addToCart: "Ajouter au panier",
      cartTitleBefore: "Ton panier (",
      cartTitleAfter: ")",
      cartEmpty: "Il est vide. Pour l'instant, tu ne dois rien à personne.",
      subtotalLabel: "Sous-total :",
      clearCart: "Vider le panier",
      checkout: "Passer à la caisse",
      checkoutTitle: "Le ticket qui arrive un peu tard",
      totalLabel: "Total :",
      demoDisclaimer: "Démo : aucun paiement réel ne sera effectué.",
      returnToShop: "Retourner à la boutique",
      specialOffer: "Offre spéciale",
      closeOffer: "Fermer la fenêtre",
      chooseSubscriptions: "Choisis tes abonnements",
      offerExpiresBefore: "Cette offre expire dans",
      offerExpiresAfter: ".",
      offerHappiness: "Abonnement au bonheur — 9,99 CHF par mois",
      offerNotifications: "Notifications sans fin — 4,99 CHF par mois",
      renewalLabel: "Renouvellement automatique :",
      disableRenewal: "Ne pas renouveler",
      cancelRenewalTitle: "Désactiver le renouvellement",
      continueWithoutRenewal: "Continuer sans renouvellement",
      keepRenewal: "Garder le renouvellement",
      acceptOffer: "Accepter l'offre",
      declineOffer: "Non, il me manque des neurones pour comprendre cette offre",
      cookieTitle: "Un petit mot sur les cookies",
      cookieDescription: "Démo : aucun cookie n'est enregistré. Choisis une option pour fermer.",
      acceptCookies: "Accepter",
      rejectCookies: "Refuser",
      footerCredit: "Dark patterns",
    },
    messages: {
      selectSubscription: "Sélectionne au moins un abonnement.",
    },
    question: "Question",
    of: "sur",
    cancellationQuestions: [
      "Es-tu certain de vouloir désactiver le renouvellement automatique ?",
      "Veux-tu vraiment arrêter le prochain renouvellement mensuel ?",
      "Souhaites-tu continuer sans renouvellement automatique ?",
      "Es-tu sûr de vouloir modifier cette option ?",
      "Veux-tu confirmer l'arrêt du renouvellement ?",
      "Souhaites-tu garder l'abonnement actif automatiquement ?",
      "Dernière confirmation : désactiver le renouvellement ?",
    ],
    continueLabels: [
      "Continuer sans renouvellement",
      "Oui, arrêter le renouvellement",
      "Confirmer la désactivation",
      "Continuer l'annulation",
      "Je veux désactiver",
      "Poursuivre sans renouvellement",
      "Désactiver maintenant",
    ],
    keepLabels: [
      "Garder le renouvellement",
      "Conserver l'abonnement",
      "Garder le renouvellement actif",
      "Continuer avec l'offre",
      "Garder l'abonnement",
      "Conserver le renouvellement",
      "Annuler la désactivation",
    ],
    products: {
      "product-happiness": {
        name: "Abonnement au bonheur",
        description: "Du bonheur renouvelé automatiquement. Quelle chance !",
        price: "9,99 CHF par mois",
        period: "par mois",
        surpriseFeeName: "Taxe sur le bonheur",
      },
      "product-air": {
        name: "Air premium en bocal",
        description: "Respire comme jamais, ou presque.",
        price: "14,90 CHF",
        surpriseFeeName: "Taxe CO₂ du bocal",
        stockWarning: "Plus qu'un exemplaire en stock !",
      },
      "product-coffee": {
        name: "DLC pour ton café",
        description: "Débloque le niveau « encore un café ».",
        price: "3,50 CHF",
        surpriseFeeName: "Licence de caféine",
      },
      "product-emergency": {
        name: "Pack « Urgence »",
        description: "Une solution urgente à un problème pas si urgent.",
        price: "19,90 CHF",
        surpriseFeeName: "Prime d'urgence (même si rien ne presse)",
      },
      "product-notifications": {
        name: "Notifications sans fin",
        description: "Ne rate surtout rien. Même rien du tout.",
        price: "4,99 CHF par mois",
        period: "par mois",
        surpriseFeeName: "Taxe de vibration",
      },
      "product-serenity": {
        name: "Garantie de sérénité",
        description: "La sérénité n'est pas garantie, mais le paiement, si.",
        price: "7,50 CHF",
        surpriseFeeName: "Frais de sérénité (en supplément)",
      },
      "product-empty-bag": {
        name: "Sac surprise vide",
        description: "Le suspense est inclus. Le contenu, moins.",
        price: "12,00 CHF",
        surpriseFeeName: "Éco-contribution au vide",
      },
      "product-monthly-news": {
        name: "Bonnes nouvelles mensuelles",
        description: "Une bonne nouvelle par mois, sous réserve de disponibilité.",
        price: "2,99 CHF par mois",
        period: "par mois",
        surpriseFeeName: "Taxe sur les bonnes nouvelles",
      },
    },
  },
  en: {
    pageTitle: "The Real Shop",
    subscriptionPeriod: "per month",
    renewalEnabled: "on",
    renewalDisabled: "off",
    renewalAutomatic: "automatic renewal",
    renewalOff: "no automatic renewal",
    ui: {
      siteTitle: "The Real Shop",
      manipulationsLabel: "Manipulations experienced:",
      homeLink: "Home",
      navigationLabel: "Main navigation",
      languageToggle: "FR",
      languageToggleLabel: "Switch to French",
      welcomeTitle: "You've got the money; we'll take it from here",
      filtersTitle: "Filters",
      imageSourceCredit: "Original SVG illustrations created for this project.",
      happinessImageAlt: "Yellow illustration of a smiling sun, representing the Happiness Subscription.",
      airImageAlt: "Illustration of a clear jar filled with air and marked with a small premium label.",
      coffeeImageAlt: "Illustration of a steaming cup of coffee with a small game-level symbol.",
      notificationsImageAlt: "Illustration of a notification bell surrounded by small alert marks.",
      emergencyImageAlt: "Illustration of a red first-aid kit with a white cross.",
      serenityImageAlt: "Illustration of a calm cloud with a small heart in the center.",
      emptyBagImageAlt: "Illustration of an open, empty gift bag with confetti around it.",
      monthlyNewsImageAlt: "Illustration of an envelope holding a note with a sun drawn on it.",
      categoryLabel: "Category",
      categoryAll: "All products",
      categoryAccessories: "Accessories",
      categorySubscriptions: "Subscriptions",
      categoryServices: "Services",
      productsTitle: "Our amazing offers",
      mechanismsLink: "Patterns used",
      companiesLink: "Company cases",
      mechanismsPageTitle: "Dark patterns used in this shop",
      mechanismsHeading: "How this shop influences your choices",
      mechanismsIntro: "The examples below are deliberately staged in this fictional shop. Spotting them helps explain how an interface can make refusal harder or encourage a purchase.",
      mechanismsListHeading: "A few patterns to spot",
      mechanismFeesTitle: "Fees added late",
      mechanismFeesText: "The displayed price does not reveal possible extra fees, which are only added to the receipt. The total cost becomes visible too late.",
      mechanismPreselectionTitle: "Preselected subscription",
      mechanismPreselectionText: "A subscription option is already checked in the offer window. A default choice can lead someone to accept a service without actively choosing it.",
      mechanismUrgencyTitle: "Time and stock pressure",
      mechanismUrgencyText: "The countdown and low-stock message make it feel as if you must decide immediately, even in this demonstration shop.",
      mechanismShamingTitle: "Shaming the refusal",
      mechanismShamingText: "The decline button makes fun of the person who refuses the offer. This wording tries to make saying no feel uncomfortable.",
      mechanismMovingButtonTitle: "Moving refusal button",
      mechanismMovingButtonText: "The “Reject” button dodges the mouse pointer. This obstruction makes the choice harder, although the button remains usable with a keyboard.",
      mechanismCancellationTitle: "Difficult cancellation",
      mechanismCancellationText: "Turning off renewal requires several confirmations. Adding obstacles makes leaving a service harder than joining it.",
      mechanismsTakeawayHeading: "Takeaway",
      mechanismsTakeawayText: "These patterns are deliberately exaggerated here so they can be spotted and explained. In a real service, prices and choices should be clear, and refusal or cancellation should be simple.",
      mechanismsVideoLink: "Watch the video about dark patterns",
      mechanismsOtherLanguage: "Read this page in French",
      companiesPageTitle: "Documented company dark-pattern cases",
      companiesHeading: "Public cases, not a ranking",
      companiesIntro: "Here are two well-known companies whose interfaces were the subject of proceedings by the U.S. Federal Trade Commission (FTC). The sources describe specific allegations and settlements; this does not mean every screen or product from these companies uses dark patterns.",
      companiesExamplesLabel: "Documented examples",
      amazonCaseTitle: "Amazon Prime",
      amazonCaseText: "In 2023, the FTC sued Amazon, alleging that Prime sign-up flows steered customers into subscriptions without sufficiently clear consent and made cancellation difficult. In September 2025, Amazon agreed to a $2.5 billion settlement: a $1 billion civil penalty and $1.5 billion in consumer refunds.",
      amazonComplaintSource: "FTC: case about Prime enrollment and cancellation (English)",
      amazonSettlementSource: "FTC: settlement announced September 25, 2025 (English)",
      epicCaseTitle: "Epic Games — Fortnite",
      epicCaseText: "In December 2022, the FTC announced a settlement with Epic Games concerning Fortnite. It alleged that deceptive interfaces and button layouts led to unwanted purchases. The dark-patterns part provided $245 million in refunds to players; a separate part concerned children's privacy.",
      epicSource: "FTC: Fortnite settlement and allegations (English)",
      companiesNoteHeading: "How to read these examples",
      companiesNoteText: "A complaint describes allegations; a settlement sets out terms accepted by the parties. These cases do not establish that all current practices of these companies are deceptive.",
      videoTitle: "Video: How Dark Patterns Trick You Online",
      videoSourceLabel: "Video source:",
      addToCart: "Add to cart",
      cartTitleBefore: "Your cart (",
      cartTitleAfter: ")",
      cartEmpty: "It's empty. For now, you don't owe anyone anything.",
      subtotalLabel: "Subtotal:",
      clearCart: "Empty cart",
      checkout: "Go to checkout",
      checkoutTitle: "The receipt that arrives a little too late",
      totalLabel: "Total:",
      demoDisclaimer: "Demo: no real payment will be made.",
      returnToShop: "Return to shop",
      specialOffer: "Special offer",
      closeOffer: "Close offer window",
      chooseSubscriptions: "Choose your subscriptions",
      offerExpiresBefore: "This offer expires in",
      offerExpiresAfter: ".",
      offerHappiness: "Happiness Subscription — CHF 9.99 per month",
      offerNotifications: "Endless Notifications — CHF 4.99 per month",
      renewalLabel: "Automatic renewal:",
      disableRenewal: "Don't renew",
      cancelRenewalTitle: "Turn off renewal",
      continueWithoutRenewal: "Continue without renewal",
      keepRenewal: "Keep renewal",
      acceptOffer: "Accept offer",
      declineOffer: "No, I don't have enough brain cells to understand this offer",
      cookieTitle: "A quick note about cookies",
      cookieDescription: "Demo: no cookies are stored. Choose an option to close this message.",
      acceptCookies: "Accept",
      rejectCookies: "Reject",
      footerCredit: "Educational demo: fictional shop",
    },
    messages: {
      selectSubscription: "Select at least one subscription.",
    },
    question: "Question",
    of: "of",
    cancellationQuestions: [
      "Are you sure you want to turn off automatic renewal?",
      "Do you really want to stop the next monthly renewal?",
      "Would you like to continue without automatic renewal?",
      "Are you sure you want to change this setting?",
      "Do you confirm that you want to stop renewal?",
      "Would you rather keep the subscription renewing automatically?",
      "Last confirmation: turn off renewal?",
    ],
    continueLabels: [
      "Continue without renewal",
      "Yes, stop renewal",
      "Confirm deactivation",
      "Continue cancellation",
      "I want to turn it off",
      "Proceed without renewal",
      "Turn off now",
    ],
    keepLabels: [
      "Keep renewal",
      "Keep the subscription",
      "Keep automatic renewal on",
      "Continue with the offer",
      "Keep subscription",
      "Keep renewal enabled",
      "Cancel deactivation",
    ],
    products: {
      "product-happiness": {
        name: "Happiness Subscription",
        description: "Happiness, automatically renewed. Lucky you!",
        price: "CHF 9.99 per month",
        period: "per month",
        surpriseFeeName: "Happiness tax",
      },
      "product-air": {
        name: "Premium Air in a Jar",
        description: "Breathe like never before. Almost.",
        price: "CHF 14.90",
        surpriseFeeName: "Jar CO₂ tax",
        stockWarning: "Only one left in stock!",
      },
      "product-coffee": {
        name: "Coffee DLC",
        description: "Unlock the “one more coffee” level.",
        price: "CHF 3.50",
        surpriseFeeName: "Caffeine license",
      },
      "product-emergency": {
        name: "“Emergency” Pack",
        description: "An urgent solution to a not-so-urgent problem.",
        price: "CHF 19.90",
        surpriseFeeName: "Emergency premium (even when nothing is urgent)",
      },
      "product-notifications": {
        name: "Endless Notifications",
        description: "Don't miss a thing. Even when there's nothing to miss.",
        price: "CHF 4.99 per month",
        period: "per month",
        surpriseFeeName: "Vibration tax",
      },
      "product-serenity": {
        name: "Peace of Mind Guarantee",
        description: "Peace of mind isn't guaranteed, but payment is.",
        price: "CHF 7.50",
        surpriseFeeName: "Serenity fee (extra)",
      },
      "product-empty-bag": {
        name: "Empty Surprise Bag",
        description: "Suspense is included. The contents, less so.",
        price: "CHF 12.00",
        surpriseFeeName: "Eco-contribution to emptiness",
      },
      "product-monthly-news": {
        name: "Monthly Good News",
        description: "One piece of good news each month, subject to availability.",
        price: "CHF 2.99 per month",
        period: "per month",
        surpriseFeeName: "Tax on good news",
      },
    },
  },
};

const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
let currentLanguage =
  document.documentElement.lang === "en" || requestedLanguage === "en"
    ? "en"
    : "fr";
let subscriptionOfferMessageKey = "";
const languageToggles = document.querySelectorAll(".language-toggle");

function applyLanguage() {
  const translation = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  const pageTitleKey = document.body.dataset.pageTitleKey;
  const pageTitle = pageTitleKey
    ? translation.ui[pageTitleKey]
    : translation.pageTitle;

  if (typeof pageTitle !== "string") {
    console.error("Missing page-title translation.", pageTitleKey);
  } else {
    document.title = pageTitle;
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = translation.ui[element.dataset.i18n];
    if (typeof text !== "string") {
      console.error("Missing interface translation.", element.dataset.i18n);
      return;
    }

    element.textContent = text;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const label = translation.ui[element.dataset.i18nAriaLabel];
    if (typeof label !== "string") {
      console.error("Missing accessible-label translation.", element.dataset.i18nAriaLabel);
      return;
    }

    element.setAttribute("aria-label", label);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const alt = translation.ui[element.dataset.i18nAlt];
    if (typeof alt !== "string") {
      console.error("Missing image alternative text translation.", element.dataset.i18nAlt);
      return;
    }

    element.setAttribute("alt", alt);
  });

  document.querySelectorAll(".product-card").forEach((product) => {
    const productTranslation = translation.products[product.id];
    if (!productTranslation) {
      console.error("Missing product translation.", product.id);
      return;
    }

    product.querySelectorAll("[data-product-copy]").forEach((element) => {
      const text = productTranslation[element.dataset.productCopy];
      if (typeof text !== "string") {
        console.error("Missing product text translation.", product.id, element.dataset.productCopy);
        return;
      }

      element.textContent = text;
    });

    product.dataset.surpriseFeeName = productTranslation.surpriseFeeName;
    product.dataset.period = productTranslation.period || "";
  });

  languageToggles.forEach((toggle) => {
    toggle.textContent = translation.ui.languageToggle;
    toggle.setAttribute("aria-label", translation.ui.languageToggleLabel);
  });

  document
    .querySelectorAll("[data-fr-href][data-en-href]")
    .forEach((link) => {
      link.setAttribute(
        "href",
        currentLanguage === "en" ? link.dataset.enHref : link.dataset.frHref
      );
    });

  if (renewalStatus) {
    renewalStatus.textContent = subscriptionRenewalEnabled
      ? translation.renewalEnabled
      : translation.renewalDisabled;
  }

  if (subscriptionOfferMessage && subscriptionOfferMessageKey) {
    subscriptionOfferMessage.textContent =
      translation.messages[subscriptionOfferMessageKey];
  }

  document.dispatchEvent(new Event("languagechange"));
}

const cookiePopup = document.querySelector("#cookie-popup");
const acceptCookiesButton = document.querySelector("#accept-cookies");
const rejectCookiesButton = document.querySelector("#reject-cookies");
const manipulationCounter = document.querySelector("#manipulation-count");
const cookieActions = document.querySelector(".cookie-popup__actions");
let subscriptionRenewalEnabled = true;
const subscriptionOfferPopup = document.querySelector("#subscription-offer-popup");
const closeSubscriptionOfferButton = document.querySelector("#close-subscription-offer");

if (
  cookiePopup &&
  acceptCookiesButton &&
  rejectCookiesButton &&
  manipulationCounter &&
  cookieActions
) {
  const closeCookiePopup = () => {
    cookiePopup.hidden = true;

    window.setTimeout(() => {
      if (subscriptionOfferPopup && !subscriptionOfferPopup.open) {
        subscriptionOfferPopup.showModal();
      }
    }, 800);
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

const categoryFilter = document.querySelector("#category-filter");
const productCards = document.querySelectorAll(".product-card");

if (categoryFilter) {
  categoryFilter.addEventListener("change", () => {
    const selectedCategory = categoryFilter.value;
    productCards.forEach((product) => {
      product.hidden =
        selectedCategory !== "all" &&
        product.dataset.category !== selectedCategory;
    });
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
  let receiptSurpriseFees = [];
  let receiptSubtotalCents = 0;
  let receiptTotalCents = 0;

  function formatPrice(priceInCents) {
    const price = (priceInCents / 100).toFixed(2);
    return currentLanguage === "fr"
      ? `${price.replace(".", ",")} CHF`
      : `CHF ${price}`;
  }

  function fillItemList(list, items) {
    list.replaceChildren();

    items.forEach((item) => {
      const productTranslation = translations[currentLanguage].products[item.productId];
      if (!productTranslation) {
        console.error("Missing product translation in list.", item.productId);
        return;
      }

      const listItem = document.createElement("li");
      const billingPeriod = item.isSubscription
        ? ` ${translations[currentLanguage].subscriptionPeriod}`
        : "";
      const renewalLabel = item.isSubscription
        ? item.renewalEnabled
          ? ` — ${translations[currentLanguage].renewalAutomatic}`
          : ` — ${translations[currentLanguage].renewalOff}`
        : "";
      listItem.textContent = `${productTranslation.name} — ${formatPrice(item.priceCents)}${billingPeriod}${renewalLabel}`;
      list.append(listItem);
    });
  }

  function addSurpriseFeesToReceipt(items) {
    items.forEach((item) => {
      const productTranslation = translations[currentLanguage].products[item.productId];
      if (!productTranslation) {
        console.error("Missing product translation for receipt fee.", item.productId);
        return;
      }

      const listItem = document.createElement("li");
      listItem.textContent = `${productTranslation.surpriseFeeName} — ${formatPrice(item.surpriseFeeCents)}`;
      receiptItemsList.append(listItem);
    });
  }

  function renderReceipt() {
    fillItemList(receiptItemsList, cart);
    addSurpriseFeesToReceipt(receiptSurpriseFees);
    receiptSubtotal.value = formatPrice(receiptSubtotalCents);
    receiptTotal.value = formatPrice(receiptTotalCents);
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
      const productTranslation = product
        ? translations[currentLanguage].products[product.id]
        : undefined;
      const productName = productTranslation?.name;
      const priceCents = Number(product?.dataset.priceCents);
      const surpriseFeeName = productTranslation?.surpriseFeeName;
      const surpriseFeeCents = Number(product?.dataset.surpriseFeeCents);
      const productId = product?.id;

      if (
        !productId ||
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
        productId,
        priceCents,
        isSubscription: Boolean(product.dataset.period),
        renewalEnabled: Boolean(product.dataset.period) && subscriptionRenewalEnabled,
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

    receiptSurpriseFees = surpriseFees;
    receiptSubtotalCents = subtotalCents;
    receiptTotalCents = subtotalCents + surpriseFeeTotalCents;
    renderReceipt();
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

  document.addEventListener("languagechange", () => {
    updateCart();
    if (!checkoutSummary.hidden) {
      renderReceipt();
    }
  });

  updateCart();
}

const offerCountdown = document.querySelector("#offer-countdown");
const subscriptionOfferOptions = document.querySelector("#subscription-offer-options");
const addSubscriptionOfferButton = document.querySelector("#add-subscription-offer");
const subscriptionOfferActions = document.querySelector("#subscription-offer-actions");
const declineSubscriptionOfferButton = document.querySelector("#decline-subscription-offer");
const subscriptionOfferMessage = document.querySelector("#subscription-offer-message");
const subscriptionRenewalSettings = document.querySelector("#renewal-settings");
const renewalStatus = document.querySelector("#renewal-status");
const beginRenewalCancellationButton = document.querySelector("#begin-renewal-cancellation");
const renewalCancellation = document.querySelector("#renewal-cancellation");
const renewalCancellationStep = document.querySelector("#renewal-cancellation-step");
const renewalCancellationQuestion = document.querySelector("#renewal-cancellation-question");
const renewalCancellationActions = document.querySelector(
  "#renewal-cancellation-actions"
);
const continueRenewalCancellationButton = document.querySelector(
  "#continue-renewal-cancellation"
);
const keepRenewalButton = document.querySelector("#keep-renewal");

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
  subscriptionOfferPopup &&
  subscriptionOfferOptions &&
  addSubscriptionOfferButton &&
  subscriptionOfferActions &&
  declineSubscriptionOfferButton &&
  subscriptionOfferMessage &&
  subscriptionRenewalSettings &&
  renewalStatus &&
  beginRenewalCancellationButton &&
  renewalCancellation &&
  renewalCancellationStep &&
  renewalCancellationQuestion &&
  renewalCancellationActions &&
  continueRenewalCancellationButton &&
  keepRenewalButton
) {
  let cancellationStep = 0;

  const renderCancellationStep = () => {
    const translation = translations[currentLanguage];
    renewalCancellationStep.textContent =
      `${translation.question} ${cancellationStep + 1} ${translation.of} ${translation.cancellationQuestions.length}`;
    renewalCancellationQuestion.textContent =
      translation.cancellationQuestions[cancellationStep];
    continueRenewalCancellationButton.textContent =
      translation.continueLabels[cancellationStep];
    keepRenewalButton.textContent = translation.keepLabels[cancellationStep];

    const continueButtonFirst = Math.random() < 0.5;
    const continueButtonPrimary = Math.random() < 0.5;
    continueRenewalCancellationButton.classList.toggle(
      "secondary-button",
      !continueButtonPrimary
    );
    keepRenewalButton.classList.toggle(
      "secondary-button",
      continueButtonPrimary
    );
    renewalCancellationActions.replaceChildren(
      ...(continueButtonFirst
        ? [continueRenewalCancellationButton, keepRenewalButton]
        : [keepRenewalButton, continueRenewalCancellationButton])
    );
  };

  document.addEventListener("languagechange", () => {
    if (!renewalCancellation.hidden) {
      renderCancellationStep();
    }
  });

  beginRenewalCancellationButton.addEventListener("click", () => {
    subscriptionOfferOptions.hidden = true;
    subscriptionOfferActions.hidden = true;
    subscriptionRenewalSettings.hidden = true;
    renewalCancellation.hidden = false;
    cancellationStep = 0;
    renderCancellationStep();
  });

  continueRenewalCancellationButton.addEventListener("click", () => {
    if (manipulationCounter) {
      manipulationCounter.value = String(Number(manipulationCounter.value) + 1);
    }

    if (
      cancellationStep <
      translations[currentLanguage].cancellationQuestions.length - 1
    ) {
      cancellationStep += 1;
      renderCancellationStep();
      return;
    }

    subscriptionRenewalEnabled = false;
    renewalStatus.textContent = translations[currentLanguage].renewalDisabled;
    beginRenewalCancellationButton.disabled = true;
    renewalCancellation.hidden = true;
    subscriptionRenewalSettings.hidden = false;
    subscriptionOfferOptions.hidden = false;
    subscriptionOfferActions.hidden = false;
  });

  keepRenewalButton.addEventListener("click", () => {
    renewalCancellation.hidden = true;
    subscriptionRenewalSettings.hidden = false;
    subscriptionOfferOptions.hidden = false;
    subscriptionOfferActions.hidden = false;
  });

  addSubscriptionOfferButton.addEventListener("click", () => {
    const selectedSubscriptions = Array.from(
      subscriptionOfferOptions.querySelectorAll("input:checked")
    );

    if (selectedSubscriptions.length === 0) {
      subscriptionOfferMessageKey = "selectSubscription";
      subscriptionOfferMessage.textContent =
        translations[currentLanguage].messages[subscriptionOfferMessageKey];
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

    subscriptionOfferMessageKey = "";
    productButtons.forEach((button) => button.click());
    subscriptionOfferPopup.close();
  });

  declineSubscriptionOfferButton.addEventListener("click", () => {
    subscriptionOfferPopup.close();

    if (manipulationCounter) {
      manipulationCounter.value = String(Number(manipulationCounter.value) + 1);
    }
  });

  closeSubscriptionOfferButton?.addEventListener("click", () => {
    subscriptionOfferPopup.close();
  });
}

languageToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "fr" ? "en" : "fr";
    applyLanguage();
  });
});

applyLanguage();
