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
/* Suivi des ventes : la provenance (utm_campaign de l'adresse d'arrivée) suit le visiteur pendant sa visite et est jointe à la commande Stripe. Sans cookie. */
(function(){ try{
  var c=(new URLSearchParams(location.search).get('utm_campaign')||'').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,80);
  if(c) sessionStorage.setItem('provenance',c); else c=sessionStorage.getItem('provenance')||'';
  if(c) for(var k in window.LAERIA_LIENS_STRIPE) window.LAERIA_LIENS_STRIPE[k]+='?client_reference_id='+encodeURIComponent(c);
}catch(e){} })();
document.documentElement.classList.add('commandes-ouvertes');
