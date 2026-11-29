---
title: "Calculer une remise : prix soldé, % de remise et coupons"
h1: "Comment calculer une remise : prix soldé, pourcentage de remise, coupons cumulés et taxe"
shortTitle: "Calculer une remise"
description: "Prix soldé, pourcentage de remise, coupons cumulés et taxe en caisse : pas à pas sur un vrai panier, avec les offres groupées et le prix d'origine."
date: 2026-11-29
updated: 2026-11-29
author: "Abu Umair"
category: "Guide d'achat"
tool: "discount-calculator"
relatedTools:
  - discount-calculator
  - percentage-calculator
  - percentage-change-calculator
  - sales-tax-calculator
ogType: article
ogImage: "https://toolsbuilt.com/assets/blog/how-to-calculate-a-discount/fr/og.png"
ogImageAlt: "Carte de guide ToolsBuilt : comment calculer une remise, le prix soldé, le pourcentage de remise et les coupons"
faqs:
  - question: "Comment calculer une remise ?"
    answer: "Multipliez le prix par la remise en décimal pour obtenir le montant de la remise, puis soustrayez-le. Ou multipliez directement le prix par (1 − remise). Une veste à $120 avec 25% de remise, c'est $120 × 0.25 = $30 de moins : elle coûte donc $120 × 0.75 = $90."
  - question: "Deux remises s'additionnent-elles, 25% plus 10% de remise = 35% ?"
    answer: "Non. La deuxième remise s'applique au prix déjà réduit. $120 avec 25% de remise font $90, et 10% de remise sur $90 donnent $81. L'économie totale est de $39, soit 32.5%, et non 35%. La remise combinée vaut 1 − (1 − 0.25) × (1 − 0.10) = 0.325."
  - question: "Comment trouver le pourcentage de remise à partir de l'ancien et du nouveau prix ?"
    answer: "Soustrayez le prix soldé du prix d'origine, divisez par le prix d'origine et multipliez par 100. Un prix qui passe de $80 à $56 correspond à (80 − 56) ÷ 80 × 100 = 30% de remise."
  - question: "Comment retrouver le prix d'origine à partir du prix soldé ?"
    answer: "Divisez le prix soldé par (1 − remise). Si un prix de $63 correspond à 30% de remise, le prix d'origine était de $63 ÷ 0.70 = $90. Multiplier $63 par 1.30 donne $81.90, ce qui est faux, car les 30% ont été retirés de $90, et non de $63."
  - question: "La taxe de vente est-elle calculée avant ou après la remise ?"
    answer: "Une remise accordée par le magasin réduit en général le prix taxé. Avec 8% de taxe, le panier à $81 coûte $81 × 1.08 = $87.48. Dans certains États américains, dont New York et le New Jersey, un coupon du fabricant ne réduit pas le prix taxé : vérifiez les règles là où vous faites vos achats."
---

Pour calculer une remise, multipliez le prix par la remise exprimée en décimal, puis retranchez le résultat du prix. Ou faites tout d'un coup : multipliez le prix par (1 − remise). Une veste à $120 avec 25% de remise coûte $120 × 0.75 = $90. Un éventuel coupon en plus se calcule sur ces $90, pas sur les $120, et la taxe arrive en dernier.

<div class="key-takeaways">
<p class="key-takeaways-title">À retenir</p>
<ul>
<li>Prix soldé = prix d'origine × (1 − remise ÷ 100).</li>
<li>Pourcentage de remise = (prix d'origine − prix soldé) ÷ prix d'origine × 100.</li>
<li>Deux remises se multiplient : 25% puis 10% de remise font 32.5%, pas 35%.</li>
<li>Prix d'origine = prix soldé ÷ (1 − remise), et non prix soldé × (1 + remise).</li>
<li>Une remise du magasin réduit en général le prix taxé. Certains coupons du fabricant, non.</li>
</ul>
</div>

Le prix affiché sur l'étiquette n'est presque jamais celui que vous payez au bout du compte. Il y a le pourcentage des soldes, puis un code déniché au moment de payer, parfois un coupon d'un montant fixe, et enfin la taxe par-dessus. Rien de tout ça n'est sorcier. Le problème, c'est l'ordre, et les raccourcis qu'on fait tous de tête (« 25 plus 10, donc 35% de remise ») tombent souvent à côté de quelques dollars. Prenons donc un panier et suivons-le de l'étiquette jusqu'au ticket de caisse.

## Comment calculer une remise ?

Commencez par le montant de la remise : le prix multiplié par la remise en décimal. Une veste à $120 avec 25% de remise, c'est $120 × 0.25 = $30 de moins, donc vous payez $90. Encore plus rapide : prenez le calcul à l'envers. Si on vous retire 25%, vous payez 75%, et $120 × 0.75 = $90. Un seul calcul au lieu de deux.

Voici le même prix de $120 avec les remises qu'on croise le plus souvent.

| Remise | Montant de la remise | Vous payez | Vérification en une étape |
|---|---|---|---|
| 10% | $12 | $108 | $120 × 0.90 |
| 15% | $18 | $102 | $120 × 0.85 |
| 20% | $24 | $96 | $120 × 0.80 |
| 25% | $30 | $90 | $120 × 0.75 |
| 30% | $36 | $84 | $120 × 0.70 |
| 40% | $48 | $72 | $120 × 0.60 |
| 50% | $60 | $60 | $120 × 0.50 |
| 70% | $84 | $36 | $120 × 0.30 |

De tête, partez de 10%. Décalez la virgule d'un rang vers la gauche : 10% de $120, ça fait $12. Doublez pour 20% ($24), coupez en deux pour 5% ($6). Une remise de 25%, c'est tout bêtement le quart du prix, et 50% la moitié. De quoi vérifier la plupart des étiquettes en magasin sans sortir son téléphone.

Si vous préférez ne pas compter à la main, le [calculateur de remise](/tools/discount-calculator/) accepte n'importe quel prix et n'importe quel pourcentage, et vous donne le montant de la remise et le prix à payer.

## Comment cumuler deux remises ?

La deuxième remise se calcule sur ce qui reste après la première. Notre veste a 25% de remise, elle passe donc à $90. Un code de 10% en caisse retire ensuite $9 sur ces $90. Pas $12 sur les $120. La veste finit à $81, soit $39 d'économie au total : 32.5%, et non les 35% qu'on s'imaginait.

<figure class="post-figure">
<img src="/assets/blog/how-to-calculate-a-discount/fr/checkout-from-tag-to-receipt.webp" width="1600" height="900" alt="Graphique en cascade d'un passage en caisse : une veste à $120, moins $30 pour 25% de remise, donne $90 ; moins $9 pour un code de 10%, $81 ; plus $6.48 de taxe de vente à 8%, $87.48 à payer. Économie totale : $39, soit 32.5%." loading="lazy" decoding="async">
<figcaption>Chaque étape part du prix laissé par la précédente. Le code de 10% fait économiser $9, et non $12.</figcaption>
</figure>

Pour les amateurs de formules, la remise combinée vaut 1 − (1 − première) × (1 − deuxième). Ici, cela donne 1 − 0.75 × 0.90 = 1 − 0.675 = 0.325, donc 32.5%. Avec deux pourcentages, l'ordre ne change rien. Retirez d'abord 10%, puis 25%, et vous retombez sur $81.

## L'ordre compte-t-il avec un coupon d'un montant fixe ?

Oui, et c'est là que beaucoup se font avoir. Dès qu'une des remises est un montant fixe, par exemple $20 de moins, l'ordre change ce que vous payez. Appliquez d'abord les 25%, puis les $20, et la veste coûte $120 × 0.75 − $20 = $70. Retirez d'abord les $20, puis les 25%, et elle coûte ($120 − $20) × 0.75 = $75. L'ordre retenu dépend des conditions du magasin.

<figure class="post-figure">
<img src="/assets/blog/how-to-calculate-a-discount/fr/coupon-order-matters.webp" width="1600" height="900" alt="Deux chemins pour une veste à $120 avec 25% de remise et un coupon de $20. Pourcentage d'abord : $120 devient $90, puis $70. Coupon d'abord : $120 devient $100, puis $75. Les deux mêmes remises, $5 d'écart." loading="lazy" decoding="async">
<figcaption>Les deux mêmes remises, $5 d'écart. Le pourcentage rapporte plus quand il s'applique au prix le plus élevé.</figcaption>
</figure>

Pourquoi ? Un pourcentage rapporte davantage quand il porte sur un prix plus élevé. Dans l'idéal, le pourcentage passe donc en premier et le coupon fixe en dernier. En pratique, la plupart des boutiques en ligne appliquent les coupons dans leur propre ordre, et vous n'avez pas votre mot à dire. Mieux vaut quand même le savoir, quand vous comparez deux boutiques ou quand le total dépasse de $5 ce que vous attendiez.

## La taxe de vente s'ajoute-t-elle avant ou après la remise ?

Après, en général. Une remise accordée par le magasin réduit le prix taxé : la taxe vient donc en dernier. Avec une taxe de vente de 8% sur notre panier à $81, la taxe vaut $81 × 0.08 = $6.48 et vous payez $87.48. Si le magasin taxait plutôt les $120 d'origine, la taxe monterait à $9.60, soit $3.12 de plus que ce qu'elle devrait être.

Les coupons du fabricant peuvent fonctionner autrement. Dans certains États américains, dont [New York](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/coupons_and_food_stamps.htm) et le New Jersey, un coupon du fabricant ne réduit pas le prix taxé, car le magasin se fait rembourser cette somme par le fabricant. Vous payez donc la taxe sur le prix d'avant le coupon. Chaque État a ses propres règles, et si la taxe sur un ticket vous paraît trop élevée, c'est la première chose que je vérifierais.

Au Royaume-Uni, dans l'Union européenne et dans beaucoup d'autres pays, le prix affiché en rayon inclut déjà la TVA, donc rien de tout cela ne vous concerne. La remise se retire tout simplement du prix que vous voyez.

## Comment trouver le pourcentage de remise à partir de deux prix ?

Retranchez le prix soldé du prix d'origine, divisez par le prix d'origine et multipliez par 100. Un prix qui passe de $80 à $56 correspond à (80 − 56) ÷ 80 × 100 = 30% de remise. Divisez toujours par le prix d'origine. La remise est une part de ce que l'article coûtait avant les soldes, pas après.

Divisez par erreur par le prix soldé et vous obtenez 24 ÷ 56 = 42.9%, ce qui fait paraître l'affaire bien plus belle qu'elle ne l'est. C'est la même règle qui sous-tend toute variation en pourcentage, et le guide des [formules de pourcentage](/blog/percentage-formulas-explained/) la détaille davantage. Pour les hausses et les baisses de prix en général, il y a le [calculateur de variation en pourcentage](/tools/percentage-change-calculator/).

## Comment retrouver le prix d'origine à partir du prix soldé ?

Divisez le prix soldé par (1 − remise). Si un manteau coûte $63 après 30% de remise, il valait $63 ÷ 0.70 = $90 avant les soldes. Le raccourci tentant, c'est $63 × 1.30, mais cela donne $81.90. C'est faux, parce que les 30% ont été retirés de $90, et non de $63.

C'est bien pratique quand un ticket n'indique que ce que vous avez payé, ou pour vérifier un prix barré sur une étiquette. Refaites le calcul dans l'autre sens : $90 × 0.70 doit donner $63. Sinon, l'un des trois chiffres de l'étiquette cloche.

## « Un acheté, un offert », est-ce la même chose que 50% de remise ?

Seulement si vous achetez deux articles au même prix et que vous voulez vraiment les deux. Vous en payez un et repartez avec deux, ce qui revient à 50% de remise sur chacun. « 2 achetés, 1 offert » équivaut à 33.3% de remise si vous prenez les trois, et « un acheté, le deuxième à moitié prix » à seulement 25% de remise sur la paire. Quand les prix diffèrent, l'article offert est en général le moins cher.

<figure class="post-figure">
<img src="/assets/blog/how-to-calculate-a-discount/fr/deals-compared-as-percent-off.webp" width="1600" height="900" alt="Graphique en barres d'offres courantes exprimées en vrai pourcentage de remise, si vous prenez toute l'offre : un acheté un offert 50%, 2 achetés 1 offert 33.3%, 25% de remise 25%, un acheté le deuxième à moitié prix 25%, et $20 offerts dès $100 d'achat sur un panier de $120 16.7%." loading="lazy" decoding="async">
<figcaption>Chaque offre ramenée à un seul chiffre : la part du prix plein que vous ne payez pas. « Un acheté, un offert » ne gagne que si vous en vouliez deux.</figcaption>
</figure>

| Offre | Ce que vous prenez | Vous payez | Vraie remise |
|---|---|---|---|
| Un acheté, un offert | 2 articles | 1 article | 50% |
| 2 achetés, 1 offert | 3 articles | 2 articles | 33.3% |
| Un acheté, le deuxième à moitié prix | 2 articles | 1.5 article | 25% |
| 25% de remise sur tout | 1 article | 0.75 de son prix | 25% |
| $20 offerts dès $100 d'achat (panier de $120) | $120 | $100 | 16.7% |

Le piège des offres par lot, c'est que la remise ne compte que si vous aviez besoin de chaque article. Moitié prix sur deux choses que vous alliez acheter de toute façon, c'est une bonne affaire. Un deuxième article « offert » qui finit au fond d'un placard, ça veut juste dire que vous avez payé le premier au prix fort.

## Des soldes « jusqu'à 70% » font-ils vraiment 70% de remise ?

Pas pour la plupart des articles concernés. « Jusqu'à 70% » signifie que la plus forte démarque des soldes est de 70%, et la plupart des articles sont moins réduits. Un prix soldé n'est d'ailleurs une vraie économie que si le prix barré était réel. Aux États-Unis, les [lignes directrices contre les prix trompeurs](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233) de la Commission fédérale du commerce précisent qu'un ancien prix doit être un prix auquel l'article a réellement été proposé pendant une période raisonnablement longue.

Voyez donc le pourcentage sur l'étiquette comme un point de départ, pas comme la réponse. Ce qui compte, c'est le prix que vous payez, et le test le plus honnête, c'est ce que d'autres magasins demandent pour le même article, pas le prix barré imprimé juste à côté.

## Quelles erreurs faussent le prix soldé ?

Quatre erreurs expliquent la plupart des mauvais résultats : additionner des remises cumulées, diviser par le prix soldé, remultiplier pour retrouver le prix d'origine, et taxer le prix d'origine. Sur une veste à $120, chacune vous coûte quelques dollars. Sur un canapé ou un ordinateur portable, la note grimpe nettement.

1. **Additionner des remises cumulées.** 25% et 10% font 32.5%, pas 35%. La deuxième se calcule sur le prix réduit.
2. **Diviser par le mauvais prix.** De $80 à $56, la remise est de 30%. Divisez plutôt les $24 par $56 et vous obtenez 42.9%.
3. **Revenir en arrière avec le mauvais calcul.** $63 après 30% de remise viennent de $63 ÷ 0.70 = $90, et non de $63 × 1.30 = $81.90.
4. **Taxer le prix d'origine.** Sur notre panier, la taxe est de $6.48 sur $81, et non de $9.60 sur $120. Seule exception : un coupon du fabricant dans un État qui le taxe autrement.

## Comment vérifier rapidement une remise ?

Ce lien ouvre le [calculateur de remise](/tools/discount-calculator/?price=120&off=25&off2=10&tax=8&cur=USD#tool) avec la veste de ce guide déjà saisie. Il affiche le prix après chaque remise, la taxe et ce que vous avez économisé, avec chaque étape détaillée. Tout se passe dans votre navigateur, et pas besoin de créer de compte.

Pour la taxe seule, le [calculateur de taxe de vente](/tools/sales-tax-calculator/) ajoute ou retire la taxe de n'importe quel prix. Et quand votre ticket et votre propre calcul ne tombent pas d'accord, regardez deux choses : l'ordre dans lequel les coupons ont été appliqués, et si la taxe a été calculée avant ou après eux. Neuf fois sur dix, c'est l'un ou l'autre.

— **Abu Umair**
