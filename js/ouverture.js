/* ============================================================================
   COMMANDES : liens de paiement Stripe, pour tout le site.
     FR : livraison en France ; BE : livraison en Belgique.
   Après une modification de ce fichier, monter le numéro « ouverture.js?v=… »
   dans toutes les pages (sinon les navigateurs gardent l'ancien fichier
   jusqu'à 10 minutes).
   ============================================================================ */
window.LAERIA_COMMANDES_OUVERTES = true;
window.LAERIA_LIENS_STRIPE = {
  FR: 'https://buy.stripe.com/fZu5kF8Nd2HedtJalGabK05',
  BE: 'https://buy.stripe.com/7sYeVffbB1Da2P53XiabK04'
};
document.documentElement.classList.add('commandes-ouvertes');
