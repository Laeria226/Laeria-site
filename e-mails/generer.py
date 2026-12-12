#!/usr/bin/env python3
"""Génère les e-mails de Laëria (modèles Brevo) avec un seul gabarit,
calqué sur les fenêtres du site : carte nuit violette arrondie, liseré doré,
titre en Laëria Titre, séparateur à l'étoile, encadré, bouton doré en pilule.

Usage : python3 e-mails/generer.py   -> écrit les fichiers .html à côté de ce script.
Les images et polices pointent vers https://laeria.com (déjà en ligne).
"""
from pathlib import Path

SITE = "https://laeria.com"
ICI = Path(__file__).parent

# Couleurs du site (css/merci.css, css/pages-ciel.css)
FOND = "#241a40"        # ciel violet derrière la carte
CARTE = "#1a1430"       # nuit de la fenêtre (= fond des images d'en-tête et de signature)
LISERE = "#7d6a45"      # rgba(241,213,138,.42) posé sur la nuit
LISERE_DOUX = "#4f4433" # rgba(241,213,138,.32) pour l'encadré
ENCADRE = "#100b1f"
TEXTE = "#efe4cc"
TEXTE_DOUX = "#b7aa8e"
OR = "#f1d58a"
OR_TITRE = "#f3d48a"
LILAS = "#c9b4f0"
BOUTON_HAUT = "#f7dc96"
BOUTON_BAS = "#d6a957"
BOUTON_TEXTE = "#241406"

F_TITRE = "'Laeria Titre','Cinzel Decorative','Cinzel',Georgia,'Times New Roman',serif"
F_LABEL = "'Cinzel',Georgia,'Times New Roman',serif"
F_TEXTE = "'EB Garamond',Garamond,Georgia,'Times New Roman',serif"

POLICES = f"""@font-face{{font-family:'Laeria Titre';font-weight:400;src:url({SITE}/fonts/LaeriaTitre-Regular.woff2) format('woff2')}}
@font-face{{font-family:'Cinzel';font-weight:500;src:url({SITE}/fonts/cinzel-latin-500.woff2) format('woff2')}}
@font-face{{font-family:'Cinzel';font-weight:600;src:url({SITE}/fonts/cinzel-latin-600.woff2) format('woff2')}}
@font-face{{font-family:'EB Garamond';font-weight:400;src:url({SITE}/fonts/eb-garamond-latin-400.woff2) format('woff2')}}
@font-face{{font-family:'EB Garamond';font-style:italic;font-weight:400;src:url({SITE}/fonts/eb-garamond-latin-400-italic.woff2) format('woff2')}}
@font-face{{font-family:'EB Garamond';font-weight:500;src:url({SITE}/fonts/eb-garamond-latin-500.woff2) format('woff2')}}"""

STYLE = POLICES + f"""
body{{margin:0;padding:0;-webkit-text-size-adjust:100%;background-color:{FOND}}}
table{{border-collapse:separate}}img{{border:0;display:block}}
a{{color:{OR}}}
.txt p{{margin:0 0 18px 0}}
@media only screen and (max-width:480px){{
.ext{{padding:18px 8px !important}}
.pad{{padding-left:22px !important;padding-right:22px !important}}
.txt,.txt p{{font-size:21px !important;line-height:1.55 !important}}
.titre{{font-size:30px !important}}
.eb{{font-size:12px !important;letter-spacing:4px !important}}
.btn a{{font-size:14px !important;letter-spacing:2px !important}}
.btnw{{width:100% !important}}
.enc{{font-size:19px !important}}
.pied{{font-size:15px !important}}
}}"""


def ligne(t):
    return f"<tr><td>{t}</td></tr>"


def entete():
    return (f'<tr><td style="padding:0;"><a href="{SITE}" target="_blank" style="text-decoration:none;">'
            f'<img src="{SITE}/img/mail-entete-v3.jpg" width="600" alt="Laëria" '
            f'style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:23px 23px 0 0;"></a></td></tr>')


def pochette(legende):
    return (f'<tr><td align="center" class="pad" style="padding:30px 44px 0 44px;">'
            f'<a href="{SITE}" target="_blank" style="text-decoration:none;">'
            f'<img src="{SITE}/img/pochette-v5.jpg" width="170" alt="Pochette de Laëria, Le Nouveau Monde" '
            f'style="display:block;width:170px;max-width:60%;height:auto;margin:0 auto;border:1px solid #8a7a52;border-radius:6px;"></a></td></tr>'
            f'<tr><td align="center" class="pad" style="padding:10px 44px 0 44px;font-family:{F_TEXTE};font-size:15px;font-style:italic;color:{TEXTE_DOUX};">{legende}</td></tr>')


def titre(surtitre, texte, haut=30):
    return (f'<tr><td align="center" class="pad" style="padding:{haut}px 44px 0 44px;">'
            f'<p class="eb" style="margin:0;font-family:{F_LABEL};font-size:12px;letter-spacing:5px;text-transform:uppercase;color:{LILAS};">{surtitre}</p>'
            f'<h1 class="titre" style="margin:12px 0 0 0;font-family:{F_TITRE};font-weight:400;font-size:34px;line-height:1.15;letter-spacing:1px;color:{OR_TITRE};text-shadow:0 0 18px rgba(241,213,138,.25);">{texte}</h1>'
            f'</td></tr>' + etoile())


def etoile(haut=14, bas=6):
    trait = f'<td width="80" style="width:80px;border-top:1px solid {LISERE};font-size:0;line-height:0;">&nbsp;</td>'
    return (f'<tr><td align="center" style="padding:{haut}px 0 {bas}px 0;">'
            f'<table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center"><tr>'
            f'{trait}<td style="padding:0 12px;font-family:{F_TEXTE};font-size:16px;line-height:1;color:{OR};">&#10022;</td>{trait}'
            f'</tr></table></td></tr>')


def texte(*paragraphes, haut=18, align="center"):
    ps = "".join(f'<p style="margin:0 0 18px 0;font-size:20px;">{p}</p>' for p in paragraphes)
    return (f'<tr><td class="txt pad" align="{align}" style="padding:{haut}px 44px 0 44px;font-family:{F_TEXTE};'
            f'font-size:20px;line-height:1.6;color:{TEXTE};text-align:{align};">{ps}</td></tr>')


def encadre(label, contenu, haut=6):
    return (f'<tr><td class="pad" style="padding:{haut}px 44px 0 44px;">'
            f'<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" '
            f'style="border:1px solid {LISERE_DOUX};border-radius:18px;background-color:{ENCADRE};">'
            f'<tr><td align="center" style="padding:16px 20px 16px 20px;">'
            f'<p style="margin:0 0 8px 0;font-family:{F_LABEL};font-weight:600;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:{OR};">{label}</p>'
            f'<p class="enc" style="margin:0;font-family:{F_TEXTE};font-size:18px;line-height:1.55;color:{TEXTE};">{contenu}</p>'
            f'</td></tr></table></td></tr>')


def bouton(libelle, lien, haut=26):
    return (f'<tr><td align="center" class="pad" style="padding:{haut}px 44px 0 44px;">'
            f'<table role="presentation" class="btnw" cellspacing="0" cellpadding="0" border="0" align="center" style="width:auto;">'
            f'<tr><td class="btn" align="center" bgcolor="{BOUTON_BAS}" style="border-radius:999px;background-color:{BOUTON_BAS};'
            f'background-image:linear-gradient(180deg,{BOUTON_HAUT},{BOUTON_BAS});box-shadow:0 6px 18px rgba(0,0,0,.35),0 0 18px rgba(241,213,138,.35);">'
            f'<a href="{lien}" target="_blank" style="display:block;padding:16px 34px;font-family:{F_LABEL};font-weight:600;font-size:14px;'
            f'letter-spacing:2.5px;text-transform:uppercase;color:{BOUTON_TEXTE};text-decoration:none;">&#10022;&nbsp; {libelle}</a>'
            f'</td></tr></table></td></tr>')


def bouton_discret(libelle, lien, haut=16):
    return (f'<tr><td align="center" class="pad" style="padding:{haut}px 44px 0 44px;">'
            f'<table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">'
            f'<tr><td align="center" style="border:1px solid {LISERE};border-radius:999px;background-color:#0f0a1d;">'
            f'<a href="{lien}" target="_blank" style="display:block;padding:11px 24px;font-family:{F_LABEL};font-size:12px;'
            f'letter-spacing:2.5px;text-transform:uppercase;color:{OR};text-decoration:none;">{libelle}</a>'
            f'</td></tr></table></td></tr>')


def signature(formule):
    return (f'<tr><td class="txt pad" align="center" style="padding:30px 44px 0 44px;font-family:{F_TEXTE};font-size:20px;'
            f'font-style:italic;line-height:1.6;color:{TEXTE};">{formule}</td></tr>'
            f'<tr><td align="center" class="pad" style="padding:4px 44px 34px 44px;">'
            f'<img src="{SITE}/img/mail4-signature-v2.png" width="440" alt="Charles Vanni" '
            f'style="display:block;width:100%;max-width:440px;height:auto;border:0;margin:0 auto;"></td></tr>')


def fin_carte(bas=36):
    return f'<tr><td style="padding:0 0 {bas}px 0;font-size:0;line-height:0;">&nbsp;</td></tr>'


def pied(desabonnement=True):
    lien = lambda t, u: f'<a href="{SITE}{u}" target="_blank" style="color:{OR};text-decoration:none;">{t}</a>'
    sep = f'<span style="color:{LISERE};">&nbsp;&middot;&nbsp;</span>'
    menu = sep.join([lien("Le livre", "/le-livre/"), lien("Extrait", "/extrait/"),
                     lien("Personnages", "/personnages/"), lien("Carte", "/carte/")])
    desab = (f'<br><br><a href="{{{{ unsubscribe }}}}" style="color:{TEXTE_DOUX};text-decoration:underline;">Se désabonner</a>'
             if desabonnement else "")
    return (f'<tr><td align="center" class="pad" style="padding:26px 30px 0 30px;font-family:{F_LABEL};font-size:12px;'
            f'letter-spacing:2px;text-transform:uppercase;">{menu}</td></tr>'
            f'<tr><td align="center" class="pad pied" style="padding:18px 30px 8px 30px;font-family:{F_TEXTE};font-size:14px;'
            f'line-height:1.6;color:{TEXTE_DOUX};">&copy; 2026 Laëria<br>La Chambre et le Carnet<br>'
            f'La Cité des Echos, Le Voile 119BNT, Groenland{desab}</td></tr>')


def page(sujet, apercu, corps, desabonnement=True):
    return (
        '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark">'
        '<meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">'
        f'<title>{sujet}</title><style>{STYLE}</style></head>'
        f'<body style="margin:0;padding:0;background-color:{FOND};">'
        f'<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">{apercu}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>'
        f'<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="{FOND}" '
        f'style="background-color:{FOND};background-image:linear-gradient(180deg,#130d22 0%,{FOND} 40%,#3a2b66 100%);">'
        f'<tr><td align="center" class="ext" style="padding:36px 12px 40px 12px;">'
        f'<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" bgcolor="{CARTE}" '
        f'style="width:600px;max-width:100%;background-color:{CARTE};'
                f'border:1px solid {LISERE};border-radius:24px;">'
        f'{corps}</table>'
        f'<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:100%;">'
        f'{pied(desabonnement)}</table>'
        '</td></tr></table></body></html>')


# ---------------------------------------------------------------- les e-mails

CARNET = f"{SITE}/carnet-du-voile.pdf"

EMAILS = {}

# 1. Inscription (automatisation « Bienvenue — Inscription Laëria », modèle 11)
EMAILS["inscription-bienvenue"] = dict(
    sujet="✦ Ton inscription est bien enregistrée",
    html=page(
        "✦ Ton inscription est bien enregistrée",
        "Merci de ton inscription. Voici le Carnet du Voile, pour entrer dans les mondes de Laëria.",
        entete()
        + titre("Inscription confirmée", "Merci de ton inscription")
        + texte("Ton inscription est bien enregistrée. Tu seras parmi les premiers informés.")
        + encadre("Je te préviens dès la sortie",
                  "Tu recevras un e-mail avec le lien pour commander <i>Laëria, Le Nouveau Monde</i>.")
        + texte("Pour te remercier, voici le <b>Carnet du Voile</b>, un petit carnet pour entrer dans les mondes de Laëria. "
                "S'il est déjà arrivé jusqu'à toi, c'est très bien ainsi.", haut=26)
        + bouton("Ouvrir le Carnet du Voile", CARNET, haut=6)
        + bouton_discret("Découvrir le site", SITE)
        + pochette("Laëria, Le Nouveau Monde &middot; bientôt disponible")
        + texte("Je n'écris que lorsqu'il y a quelque chose à te dire.", haut=26)
        + signature("Avec magie, respect et amour,")
    ),
)

# 2. Bienvenue après le lancement (modèle 12, inactif)
EMAILS["bienvenue-apres-lancement"] = dict(
    sujet="✦ Bienvenue dans les nouvelles de Laëria",
    html=page(
        "✦ Bienvenue dans les nouvelles de Laëria",
        "Laëria, Le Nouveau Monde est disponible. Voici le Carnet du Voile pour te remercier.",
        entete()
        + titre("Bienvenue, voyageur", "Bienvenue dans les nouvelles de Laëria")
        + texte("<i>Laëria, Le Nouveau Monde</i> est disponible. Si tu viens de le commander, merci de tout cœur&nbsp;: "
                "ton exemplaire sera bientôt en route vers toi.")
        + encadre("Le livre est disponible",
                  f'Tu peux le découvrir et le commander sur <a href="{SITE}" style="color:{OR};">laeria.com</a>.')
        + texte("Pour te remercier, voici le <b>Carnet du Voile</b>, un petit carnet pour entrer dans les mondes de Laëria. "
                "S'il est déjà arrivé jusqu'à toi, c'est très bien ainsi.", haut=26)
        + bouton("Ouvrir le Carnet du Voile", CARNET, haut=6)
        + bouton_discret("Découvrir le livre", f"{SITE}/le-livre/")
        + pochette("Laëria, Le Nouveau Monde &middot; disponible sur laeria.com")
        + texte("Je n'écris que lorsqu'il y a quelque chose à te dire.", haut=26)
        + signature("Avec amour, magie et respect,")
    ),
)

# 3. Double opt-in (modèle 4, modèle Brevo par défaut)
EMAILS["confirmation-double-optin"] = dict(
    sujet="✦ Confirme ton inscription",
    html=page(
        "✦ Confirme ton inscription",
        "Un dernier pas avant de franchir le seuil : confirme ton adresse e-mail.",
        entete()
        + titre("Un dernier pas", "Confirme ton inscription")
        + texte("Tu as demandé à recevoir les nouvelles de Laëria. Pour franchir le seuil, il te reste à confirmer ton adresse.")
        + bouton("Oui, je m'inscris", "{{ doubleoptin }}", haut=8)
        + encadre("Ce n'est pas toi&nbsp;?",
                  "Si tu as reçu cet e-mail par erreur, supprime-le simplement. Tu ne seras pas inscrit sans cette confirmation.", haut=28)
        + signature("Avec magie, respect et amour,"),
        desabonnement=False,
    ),
)

# 4. Confirmation simple (modèle 5) et confirmation finale (modèle 6)
_conf = lambda sujet: page(
    sujet,
    "Ton inscription est bien enregistrée. Je te préviens dès la sortie de Laëria, Le Nouveau Monde.",
    entete()
    + titre("Inscription confirmée", "Bienvenue, voyageur")
    + texte("Ton inscription est bien enregistrée. Tu fais désormais partie de ceux qui recevront les nouvelles de Laëria.")
    + encadre("Je te préviens dès la sortie",
              "Tu recevras un e-mail avec le lien pour commander <i>Laëria, Le Nouveau Monde</i>.")
    + bouton("Découvrir le site", SITE)
    + signature("Avec magie, respect et amour,"),
)
EMAILS["confirmation-simple"] = dict(sujet="✦ Ton inscription est validée", html=_conf("✦ Ton inscription est validée"))
EMAILS["confirmation-finale"] = dict(sujet="✦ Ton inscription est validée", html=_conf("✦ Ton inscription est validée"))

# 5. Désinscription (modèle 7)
EMAILS["desinscription"] = dict(
    sujet="Ta désinscription est bien prise en compte",
    html=page(
        "Ta désinscription est bien prise en compte",
        "Tu ne recevras plus les nouvelles de Laëria. Le Voile reste ouvert si tu souhaites revenir.",
        entete()
        + titre("Désinscription confirmée", "À bientôt, peut-être")
        + texte("Ta désinscription est bien prise en compte&nbsp;: tu ne recevras plus les nouvelles de Laëria.",
                "Merci d'avoir fait un bout de chemin à mes côtés. Le Voile reste ouvert, si un jour tu souhaites revenir.")
        + bouton_discret("Revenir sur le site", SITE, haut=4)
        + signature("Avec magie, respect et amour,"),
        desabonnement=False,
    ),
)

# 6. Commande confirmée (nouveau, à brancher plus tard)
EMAILS["commande-confirmee"] = dict(
    sujet="✦ Merci pour ta commande",
    html=page(
        "✦ Merci pour ta commande",
        "Ta commande de Laëria, Le Nouveau Monde est bien reçue. Ton exemplaire sera bientôt en route.",
        entete()
        + titre("Commande reçue", "Merci pour ta commande")
        + texte("Ta commande de <i>Laëria, Le Nouveau Monde</i> est bien reçue. Merci de tout cœur&nbsp;: "
                "c'est un vrai bonheur de savoir que ce livre va voyager jusqu'à toi.")
        + encadre("La suite",
                  "Je prépare ton exemplaire avec soin. Il partira par Mondial Relay et tu recevras un e-mail dès qu'il sera en route. "
                  "Le reçu de paiement t'est envoyé séparément.")
        + pochette("Laëria, Le Nouveau Monde &middot; grand format 16 &times; 24 cm")
        + texte("En attendant, tu peux ouvrir le <b>Carnet du Voile</b>, un petit carnet pour entrer dans les mondes de Laëria.", haut=26)
        + bouton("Ouvrir le Carnet du Voile", CARNET, haut=6)
        + texte(f'Une question sur ta commande&nbsp;? Réponds simplement à cet e-mail ou écris à '
                f'<a href="mailto:contact@laeria.com" style="color:{OR};">contact@laeria.com</a>.', haut=26)
        + signature("Avec magie, respect et amour,"),
        desabonnement=False,
    ),
)

# 7. Déjà inscrit (réinscription avec une adresse déjà dans la liste)
EMAILS["deja-inscrit"] = dict(
    sujet="✦ Ton inscription était déjà enregistrée",
    html=page(
        "✦ Ton inscription était déjà enregistrée",
        "Ton adresse est déjà dans ma liste : rien à refaire, tu seras parmi les premiers informés.",
        entete()
        + titre("Inscription déjà enregistrée", "Tu es déjà des nôtres")
        + texte("Tu viens de t'inscrire de nouveau, mais ton adresse est déjà dans ma liste&nbsp;: il n'y a rien à refaire.")
        + encadre("Rien ne change",
                  "Tu continues de recevoir les nouvelles de Laëria, et tu seras parmi les premiers informés. "
                  "Si cette demande ne vient pas de toi, tu peux simplement ignorer cet e-mail.")
        + texte("Si tu as égaré ton petit carnet, le voici de nouveau&nbsp;: le <b>Carnet du Voile</b>, pour entrer dans les mondes de Laëria.", haut=26)
        + bouton("Ouvrir le Carnet du Voile", CARNET, haut=6)
        + bouton_discret("Découvrir le site", SITE)
        + signature("Avec magie, respect et amour,")
    ),
)


if __name__ == "__main__":
    for nom, e in EMAILS.items():
        html = e["html"]
        (ICI / f"{nom}.html").write_text(html, encoding="utf-8")
        print(f"{nom}.html  {len(html.encode())/1024:.1f} Ko")
