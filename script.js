// Le script de tout le site, chargé par chaque page avec defer.

// Textes du site en français et en anglais.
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
      welcomeDescription: "Explore cette boutique fictive pour apprendre à repérer les pièges des achats en ligne. Tu peux tester le panier sans effectuer de paiement.",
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
      mechanismDiscountTitle: "Fausse notification de rabais",
      mechanismDiscountText: "La notification promet une réduction de 99 % et ouvre une vidéo. Ce détournement attire ton clic en te faisant attendre un autre résultat.",
      mechanismsVideoLink: "Tester la fausse notification de rabais",
      mechanismsSource: "FTC — Rapport Bringing Dark Patterns to Light (en anglais)",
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
      videoSectionLabel: "Vidéo surprise",
      surpriseVideoTitle: "Rick Astley — Never Gonna Give You Up",
      closeVideoPopup: "Fermer la vidéo",
      surpriseVideoLink: "Regarder sur YouTube",
      surpriseVideoLocal: "Pour tester la lecture intégrée en local, ouvre le site avec Go Live dans VS Code.",
      surpriseVideoError: "Le lecteur intégré ne peut pas lire ce clip. Le lien ci-dessous ouvre le Rickroll sur YouTube.",
      fallbackNotificationTitle: "Offre spéciale : -99 % !",
      fallbackNotificationBody: "Clique sur la notification pour découvrir ton rabais exclusif.",
      notificationAppName: "La véritable boutique",
      notificationJustNow: "à l'instant",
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
      footerCredit: "Démo pédagogique · Boutique fictive",
    },
    messages: {
      selectSubscription: "Sélectionne au moins un abonnement.",
    },
    question: "Question",
    of: "sur",
    cancellationSteps: [
      {
        question: "Es-tu certain de vouloir désactiver le renouvellement automatique ?",
        continueButton: "Continuer sans renouvellement",
        keepButton: "Garder le renouvellement",
      },
      {
        question: "Veux-tu vraiment arrêter le prochain renouvellement mensuel ?",
        continueButton: "Oui, arrêter le renouvellement",
        keepButton: "Conserver l'abonnement",
      },
      {
        question: "Souhaites-tu continuer sans renouvellement automatique ?",
        continueButton: "Confirmer la désactivation",
        keepButton: "Garder le renouvellement actif",
      },
      {
        question: "Es-tu sûr de vouloir modifier cette option ?",
        continueButton: "Continuer l'annulation",
        keepButton: "Continuer avec l'offre",
      },
      {
        question: "Veux-tu confirmer l'arrêt du renouvellement ?",
        continueButton: "Je veux désactiver",
        keepButton: "Garder l'abonnement",
      },
      {
        question: "Souhaites-tu garder l'abonnement actif automatiquement ?",
        continueButton: "Poursuivre sans renouvellement",
        keepButton: "Conserver le renouvellement",
      },
      {
        question: "Dernière confirmation : désactiver le renouvellement ?",
        continueButton: "Désactiver maintenant",
        keepButton: "Annuler la désactivation",
      },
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
      welcomeDescription: "Explore this fictional shop to learn how to spot online shopping tricks. You can try the cart without making a payment.",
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
      mechanismDiscountTitle: "Fake discount notification",
      mechanismDiscountText: "The notification promises 99% off and opens a video. It attracts your click by making you expect a different result.",
      mechanismsVideoLink: "Try the fake discount notification",
      mechanismsSource: "FTC — Bringing Dark Patterns to Light report",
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
      videoSectionLabel: "Surprise video",
      surpriseVideoTitle: "Rick Astley — Never Gonna Give You Up",
      closeVideoPopup: "Close video",
      surpriseVideoLink: "Watch on YouTube",
      surpriseVideoLocal: "To test the embedded player locally, open the site with Go Live in VS Code.",
      surpriseVideoError: "The embedded player cannot play this clip. The link below opens the Rickroll on YouTube.",
      fallbackNotificationTitle: "Special offer: 99% off!",
      fallbackNotificationBody: "Click the notification to reveal your exclusive discount.",
      notificationAppName: "The Real Shop",
      notificationJustNow: "now",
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
    cancellationSteps: [
      {
        question: "Are you sure you want to turn off automatic renewal?",
        continueButton: "Continue without renewal",
        keepButton: "Keep renewal",
      },
      {
        question: "Do you really want to stop the next monthly renewal?",
        continueButton: "Yes, stop renewal",
        keepButton: "Keep the subscription",
      },
      {
        question: "Would you like to continue without automatic renewal?",
        continueButton: "Confirm deactivation",
        keepButton: "Keep automatic renewal on",
      },
      {
        question: "Are you sure you want to change this setting?",
        continueButton: "Continue cancellation",
        keepButton: "Continue with the offer",
      },
      {
        question: "Do you confirm that you want to stop renewal?",
        continueButton: "I want to turn it off",
        keepButton: "Keep subscription",
      },
      {
        question: "Would you rather keep the subscription renewing automatically?",
        continueButton: "Proceed without renewal",
        keepButton: "Keep renewal enabled",
      },
      {
        question: "Last confirmation: turn off renewal?",
        continueButton: "Turn off now",
        keepButton: "Cancel deactivation",
      },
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

// La langue de départ vient de l'attribut lang de la page HTML.
let currentLanguage = "fr";
if (document.documentElement.lang === "en") {
  currentLanguage = "en";
}
let subscriptionOfferMessageKey = "";
const popupLanguageToggle = document.querySelector(".language-toggle--popup");

// Remplace les textes et les liens par ceux de la langue choisie.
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

  if (popupLanguageToggle) {
    popupLanguageToggle.textContent = translation.ui.languageToggle;
    popupLanguageToggle.setAttribute("aria-label", translation.ui.languageToggleLabel);
  }

  document
    .querySelectorAll("[data-fr-href][data-en-href]")
    .forEach((link) => {
      link.setAttribute(
        "href",
        currentLanguage === "en" ? link.dataset.enHref : link.dataset.frHref
      );
    });

  const languageLink = document.querySelector("header .language-toggle");
  languageLink.hreflang = currentLanguage === "fr" ? "en" : "fr";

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

// La fenêtre de cookies et son bouton de refus qui se déplace.
const cookiePopup = document.querySelector("#cookie-popup");
const acceptCookiesButton = document.querySelector("#accept-cookies");
const rejectCookiesButton = document.querySelector("#reject-cookies");
const manipulationCounter = document.querySelector("#manipulation-count");
const cookieActions = document.querySelector(".cookie-popup__actions");
let subscriptionRenewalEnabled = true;
const subscriptionOfferPopup = document.querySelector("#subscription-offer-popup");
const closeSubscriptionOfferButton = document.querySelector("#close-subscription-offer");

if (cookiePopup) {
  const closeCookiePopup = () => {
    cookiePopup.close();

    subscriptionOfferPopup.showModal();
    startOfferCountdown();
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

// Le filtre masque les produits qui ne correspondent pas à la catégorie.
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

// Le panier existe seulement sur la page de la boutique.
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.querySelector("#cart-count");
const cartEmptyMessage = document.querySelector("#cart-empty");
const cartItemsList = document.querySelector("#cart-items");
const cartSubtotal = document.querySelector("#cart-subtotal");
const clearCartButton = document.querySelector("#clear-cart");
const checkoutButton = document.querySelector("#checkout-button");
const checkoutSummary = document.querySelector("#checkout-summary");
const checkoutTitle = document.querySelector("#checkout-title");
const receiptItemsList = document.querySelector("#receipt-items");
const receiptSubtotal = document.querySelector("#receipt-subtotal");
const receiptTotal = document.querySelector("#receipt-total");
const returnToShopButton = document.querySelector("#return-to-shop");

if (cartCount) {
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
      let billingPeriod = "";
      let renewalLabel = "";

      if (item.isSubscription) {
        billingPeriod = ` ${translations[currentLanguage].subscriptionPeriod}`;
        if (item.renewalEnabled) {
          renewalLabel = ` — ${translations[currentLanguage].renewalAutomatic}`;
        } else {
          renewalLabel = ` — ${translations[currentLanguage].renewalOff}`;
        }
      }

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

    let subtotalCents = 0;
    cart.forEach((item) => {
      subtotalCents += item.priceCents;
    });

    cartSubtotal.value = formatPrice(subtotalCents);
    clearCartButton.disabled = cart.length === 0;
    checkoutButton.disabled = cart.length === 0 || !checkoutSummary.hidden;
  }

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const product = button.closest(".product-card");
      if (!product) {
        console.error("Impossible de trouver le produit.", button);
        return;
      }

      const productId = product.id;
      const productTranslation = translations[currentLanguage].products[productId];
      if (!productTranslation) {
        console.error("Traduction du produit manquante.", productId);
        return;
      }

      if (
        typeof productTranslation.name !== "string" ||
        typeof productTranslation.surpriseFeeName !== "string"
      ) {
        console.error("Texte du produit manquant.", productId);
        return;
      }

      const priceCents = Number(product.dataset.priceCents);
      const surpriseFeeCents = Number(product.dataset.surpriseFeeCents);

      if (
        !Number.isSafeInteger(priceCents) ||
        priceCents < 0 ||
        !Number.isSafeInteger(surpriseFeeCents) ||
        surpriseFeeCents < 0
      ) {
        console.error("Impossible d'ajouter ce produit au panier.", button);
        return;
      }

      cart.push({
        productId,
        priceCents,
        isSubscription: product.dataset.category === "subscriptions",
        renewalEnabled:
          product.dataset.category === "subscriptions" &&
          subscriptionRenewalEnabled,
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
    document.querySelector("#cart-title").focus();
  });

  checkoutButton.addEventListener("click", () => {
    let subtotalCents = 0;
    let surpriseFeeTotalCents = 0;
    const surpriseFees = [];

    // Chaque article a une chance sur deux de recevoir son frais surprise.
    cart.forEach((item) => {
      subtotalCents += item.priceCents;

      if (Math.random() < surpriseFeeProbability) {
        surpriseFees.push(item);
        surpriseFeeTotalCents += item.surpriseFeeCents;
      }
    });

    receiptSurpriseFees = surpriseFees;
    receiptSubtotalCents = subtotalCents;
    receiptTotalCents = subtotalCents + surpriseFeeTotalCents;
    renderReceipt();
    checkoutSummary.hidden = false;
    checkoutTitle.focus();
    checkoutButton.disabled = true;
    manipulationCounter.value = String(
      Number(manipulationCounter.value) + surpriseFees.length
    );
  });

  returnToShopButton.addEventListener("click", () => {
    checkoutSummary.hidden = true;
    checkoutButton.disabled = cart.length === 0;
    checkoutButton.focus();
  });

  document.addEventListener("languagechange", () => {
    updateCart();
    if (!checkoutSummary.hidden) {
      renderReceipt();
    }
  });

  updateCart();
}

// La fenêtre d'abonnement avec plusieurs étapes pour annuler le renouvellement.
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

function startOfferCountdown() {
  const endTime = Date.now() + 120000;
  const countdownTimer = window.setInterval(() => {
    const secondsRemaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    const minutes = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;
    offerCountdown.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (secondsRemaining === 0) {
      window.clearInterval(countdownTimer);
    }
  }, 1000);

  subscriptionOfferPopup.addEventListener("close", () => {
    window.clearInterval(countdownTimer);
  }, { once: true });
}

if (subscriptionOfferPopup) {
  let cancellationStep = 0;

  const renderCancellationStep = () => {
    const translation = translations[currentLanguage];
    const steps = translation.cancellationSteps;
    const step = steps[cancellationStep];
    renewalCancellationStep.textContent =
      `${translation.question} ${cancellationStep + 1} ${translation.of} ${steps.length}`;
    renewalCancellationQuestion.textContent = step.question;
    continueRenewalCancellationButton.textContent = step.continueButton;
    keepRenewalButton.textContent = step.keepButton;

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
    if (continueButtonFirst) {
      renewalCancellationActions.replaceChildren(
        continueRenewalCancellationButton,
        keepRenewalButton
      );
    } else {
      renewalCancellationActions.replaceChildren(
        keepRenewalButton,
        continueRenewalCancellationButton
      );
    }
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
    renewalCancellationQuestion.focus();
  });

  continueRenewalCancellationButton.addEventListener("click", () => {
    if (manipulationCounter) {
      manipulationCounter.value = String(Number(manipulationCounter.value) + 1);
    }

    if (cancellationStep < translations[currentLanguage].cancellationSteps.length - 1) {
      cancellationStep += 1;
      renderCancellationStep();
      renewalCancellationQuestion.focus();
      return;
    }

    subscriptionRenewalEnabled = false;
    renewalStatus.textContent = translations[currentLanguage].renewalDisabled;
    beginRenewalCancellationButton.disabled = true;
    renewalCancellation.hidden = true;
    subscriptionRenewalSettings.hidden = false;
    subscriptionOfferOptions.hidden = false;
    subscriptionOfferActions.hidden = false;
    addSubscriptionOfferButton.focus();
  });

  keepRenewalButton.addEventListener("click", () => {
    renewalCancellation.hidden = true;
    subscriptionRenewalSettings.hidden = false;
    subscriptionOfferOptions.hidden = false;
    subscriptionOfferActions.hidden = false;
    beginRenewalCancellationButton.focus();
  });

  addSubscriptionOfferButton.addEventListener("click", () => {
    const selectedSubscriptions =
      subscriptionOfferOptions.querySelectorAll("input:checked");

    if (selectedSubscriptions.length === 0) {
      subscriptionOfferMessageKey = "selectSubscription";
      subscriptionOfferMessage.textContent =
        translations[currentLanguage].messages[subscriptionOfferMessageKey];
      subscriptionOfferMessage.hidden = false;
      return;
    }

    const productButtons = [];
    for (let i = 0; i < selectedSubscriptions.length; i += 1) {
      const subscription = selectedSubscriptions[i];
      const productButton = document.querySelector(
        `#product-${subscription.value} .add-to-cart`
      );

      if (!(productButton instanceof HTMLButtonElement)) {
        console.error(
          "Impossible d'ajouter un abonnement sélectionné au panier."
        );
        return;
      }

      productButtons.push(productButton);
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

  closeSubscriptionOfferButton.addEventListener("click", () => {
    subscriptionOfferPopup.close();
  });
}

// Le bouton de langue de la fenêtre garde le panier et l'offre ouverts.
if (popupLanguageToggle) {
  popupLanguageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "fr" ? "en" : "fr";
    applyLanguage();
  });
}

const playSurpriseVideoButton = document.querySelector("#play-surprise-video");
const discountNotification = document.querySelector(".discount-notification");
const surpriseVideoLink = document.querySelector("#surprise-video-link");
const videoEmbed = document.querySelector("#surprise-video-player");
const videoLocalNote = document.querySelector("#surprise-video-local");
const videoError = document.querySelector("#surprise-video-error");
const surpriseVideoPopup = document.querySelector("#surprise-video-popup");
const closeSurpriseVideoButton = document.querySelector("#close-surprise-video");

if (playSurpriseVideoButton) {
  let youtubeApi;
  let videoPlayer;

  function loadYoutubeApi() {
    if (!youtubeApi) {
      youtubeApi = new Promise((resolve, reject) => {
        window.onYouTubeIframeAPIReady = resolve;
        const apiScript = document.createElement("script");
        apiScript.src = "https://www.youtube.com/iframe_api";
        apiScript.addEventListener("error", reject, { once: true });
        document.head.append(apiScript);
      }).catch((error) => {
        youtubeApi = undefined;
        throw error;
      });
    }
    return youtubeApi;
  }

  function showVideoError() {
    videoEmbed.hidden = true;
    videoError.hidden = false;
  }

  function showDiscountNotification() {
    discountNotification.classList.add("discount-notification--floating");
    playSurpriseVideoButton.focus({ preventScroll: true });
  }

  playSurpriseVideoButton.disabled = false;
  subscriptionOfferPopup.addEventListener("close", showDiscountNotification);
  cookiePopup.addEventListener("close", () => {
    if (!subscriptionOfferPopup.open) {
      showDiscountNotification();
    }
  });

  playSurpriseVideoButton.addEventListener("click", () => {
    manipulationCounter.value = String(Number(manipulationCounter.value) + 1);
    surpriseVideoPopup.showModal();
    videoError.hidden = true;
    videoLocalNote.hidden = window.location.protocol !== "file:";
    if (!videoLocalNote.hidden) {
      return;
    }

    const clipId = new URL(surpriseVideoLink.href).searchParams.get("v");
    const embedUrl = new URL(`https://www.youtube.com/embed/${clipId}`);
    embedUrl.search = new URLSearchParams({
      autoplay: "1",
      playsinline: "1",
      enablejsapi: "1",
      origin: window.location.origin,
    });

    const frame = document.createElement("iframe");
    frame.title = translations[currentLanguage].ui.surpriseVideoTitle;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.src = embedUrl.href;
    videoEmbed.replaceChildren(frame);
    videoEmbed.hidden = false;

    loadYoutubeApi().then(() => {
      if (!frame.isConnected || !surpriseVideoPopup.open) {
        return;
      }
      videoPlayer = new window.YT.Player(frame, {
        events: { onError: showVideoError },
      });
    }).catch(() => {
      // Le lien direct reste accessible si le script YouTube est bloqué.
    });
  });

  closeSurpriseVideoButton.addEventListener("click", () => {
    surpriseVideoPopup.close();
  });
  surpriseVideoPopup.addEventListener("close", () => {
    videoPlayer?.destroy();
    videoPlayer = undefined;
    videoEmbed.replaceChildren();
    videoEmbed.hidden = true;
    discountNotification.classList.remove("discount-notification--floating");
    playSurpriseVideoButton.focus();
  });
}

applyLanguage();
cookiePopup?.showModal();
