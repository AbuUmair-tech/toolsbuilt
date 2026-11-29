---
title: "How to Calculate a Discount: Sale Price, % Off and Coupons"
h1: "How to Calculate a Discount: Sale Price, Percent Off, Stacked Coupons and Tax"
shortTitle: "How to calculate a discount"
description: "Work out the sale price, the percent off, stacked coupons and the tax at checkout. Step by step with one real basket, plus BOGO deals and the original price."
date: 2026-11-29
updated: 2026-11-29
author: "Abu Umair"
category: "Shopping guide"
tool: "discount-calculator"
relatedTools:
  - discount-calculator
  - percentage-calculator
  - percentage-change-calculator
  - sales-tax-calculator
ogType: article
ogImage: "https://toolsbuilt.com/assets/blog/how-to-calculate-a-discount/og.png"
ogImageAlt: "ToolsBuilt guide card: How to calculate a discount, sale price, percent off and coupons"
faqs:
  - question: "How do I calculate a discount?"
    answer: "Multiply the price by the discount as a decimal to get the amount off, then subtract it. Or multiply the price by (1 − discount) in one step. A $120 jacket at 25% off is $120 × 0.25 = $30 off, so it costs $120 × 0.75 = $90."
  - question: "Do two discounts add up, like 25% off plus 10% off = 35% off?"
    answer: "No. The second discount is taken from the already reduced price. $120 at 25% off is $90, and 10% off $90 is $81. That is $39 off in total, or 32.5%, not 35%. The combined discount is 1 − (1 − 0.25) × (1 − 0.10) = 0.325."
  - question: "How do I find the percent off from the old price and the new price?"
    answer: "Subtract the sale price from the original price, divide by the original price and multiply by 100. A price cut from $80 to $56 is (80 − 56) ÷ 80 × 100 = 30% off."
  - question: "How do I find the original price from the sale price?"
    answer: "Divide the sale price by (1 − discount). If a $63 price is 30% off, the original price was $63 ÷ 0.70 = $90. Multiplying $63 by 1.30 gives $81.90, which is wrong, because the 30% was taken from $90, not from $63."
  - question: "Is sales tax charged before or after the discount?"
    answer: "A store's own discount usually lowers the price that is taxed. With 8% tax, the $81 basket costs $81 × 1.08 = $87.48. In some US states, including New York and New Jersey, a manufacturer's coupon does not lower the taxed price, so check the rules where you shop."
---

To calculate a discount, multiply the price by the discount as a decimal and take that off the price. Or do it in one step: multiply the price by (1 − discount). A $120 jacket at 25% off costs $120 × 0.75 = $90. Any extra coupon comes off that $90, not the $120, and the tax goes on last.

<div class="key-takeaways">
<p class="key-takeaways-title">Key takeaways</p>
<ul>
<li>Sale price = original price × (1 − discount ÷ 100).</li>
<li>Percent off = (original − sale price) ÷ original × 100.</li>
<li>Two discounts multiply: 25% off and then 10% off is 32.5% off, not 35%.</li>
<li>Original price = sale price ÷ (1 − discount), not sale price × (1 + discount).</li>
<li>A store discount usually lowers the price that is taxed. Some manufacturer coupons do not.</li>
</ul>
</div>

The price on the tag is almost never what you end up paying. There is the sale percentage, then a code you found at checkout, maybe a coupon for a fixed amount, and then tax on top. None of it is hard maths. The trouble is the order, and the shortcuts we all use in our heads ("25 plus 10, so 35% off") are usually a few dollars out. So let's take one basket from the tag all the way to the receipt.

## How do you calculate a discount?

Work out the amount off first: the price times the discount as a decimal. A $120 jacket at 25% off is $120 × 0.25 = $30 off, so you pay $90. Quicker still, flip it round. If 25% is off, you are paying 75%, and $120 × 0.75 = $90. One sum instead of two.

Here is the same $120 price at the discounts you see most often.

| Discount | Amount off | You pay | One-step check |
|---|---|---|---|
| 10% | $12 | $108 | $120 × 0.90 |
| 15% | $18 | $102 | $120 × 0.85 |
| 20% | $24 | $96 | $120 × 0.80 |
| 25% | $30 | $90 | $120 × 0.75 |
| 30% | $36 | $84 | $120 × 0.70 |
| 40% | $48 | $72 | $120 × 0.60 |
| 50% | $60 | $60 | $120 × 0.50 |
| 70% | $84 | $36 | $120 × 0.30 |

In your head, start from 10%. Move the decimal point one place to the left, and 10% of $120 is $12. Double it for 20% ($24), halve it for 5% ($6). A 25% discount is just a quarter of the price, and 50% is half. That is enough to check most tags in a shop without getting your phone out.

If you would rather not do it by hand, the [discount calculator](/tools/discount-calculator/) takes any price and percentage and shows you the amount off and the price you pay.

## How do you stack two discounts?

The second discount comes off the price that is left after the first one. Our jacket is 25% off, so it is $90. A 10% code at checkout then takes $9 off that $90. Not $12 off the $120. The jacket ends up at $81, which is $39 off in total: 32.5%, not the 35% it feels like.

<figure class="post-figure">
<img src="/assets/blog/how-to-calculate-a-discount/checkout-from-tag-to-receipt.webp" width="1600" height="900" alt="Waterfall chart of one checkout: a $120 jacket, minus $30 for 25% off, gives $90; minus $9 for a 10% code gives $81; plus $6.48 for 8% sales tax gives $87.48 to pay. Total saved: $39, which is 32.5%." loading="lazy" decoding="async">
<figcaption>Each step works on the price left by the step before it. The 10% code saves $9, not $12.</figcaption>
</figure>

If you like formulas, the combined discount is 1 − (1 − first) × (1 − second). Here that is 1 − 0.75 × 0.90 = 1 − 0.675 = 0.325, so 32.5%. With two percentages, the order makes no difference. Take 10% off first and 25% second, and you still land on $81.

## Does the order matter with a fixed-amount coupon?

Yes, and this is the one that catches people out. Once one of the discounts is a flat amount, such as $20 off, the order changes what you pay. Take 25% off first and then the $20, and the jacket costs $120 × 0.75 − $20 = $70. Take the $20 off first and then 25%, and it costs ($120 − $20) × 0.75 = $75. Which order you get is up to the shop's terms.

<figure class="post-figure">
<img src="/assets/blog/how-to-calculate-a-discount/coupon-order-matters.webp" width="1600" height="900" alt="Two paths for a $120 jacket with 25% off and a $20 coupon. Percent first: $120 becomes $90, then $70. Coupon first: $120 becomes $100, then $75. Same two discounts, a $5 difference." loading="lazy" decoding="async">
<figcaption>The same two discounts, $5 apart. The percentage saves more when it is taken from the bigger price.</figcaption>
</figure>

Why? A percentage is worth more when it is taken from a bigger price. So in an ideal world the percentage goes first and the flat coupon goes last. In practice, most online shops apply coupons in their own set order and you do not get a say. It still helps to know, though, when you compare two shops or when the total comes out $5 higher than you expected.

## Is sales tax added before or after the discount?

Usually after. A store's own discount lowers the price that is taxed, so the tax is the last step. With 8% sales tax on our $81 basket, the tax is $81 × 0.08 = $6.48 and you pay $87.48. If the shop taxed the original $120 instead, the tax would be $9.60, which is $3.12 more than it should be.

Manufacturer coupons can work differently. In some US states, including [New York](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/coupons_and_food_stamps.htm) and New Jersey, a manufacturer's coupon does not lower the price that is taxed, because the shop gets that money back from the manufacturer. So you pay tax on the price before that coupon. Every state has its own rules, and if the tax on a receipt looks too high, this is the first thing I would check.

In the UK, the EU and many other countries, the price on the shelf already includes VAT, so none of this applies. The discount simply comes off the price you see.

## How do you find the percent off from two prices?

Take the sale price away from the original price, divide by the original price and multiply by 100. A price cut from $80 to $56 is (80 − 56) ÷ 80 × 100 = 30% off. Always divide by the original price. The discount is a share of what the item cost before the sale, not after it.

Divide by the sale price by mistake and you get 24 ÷ 56 = 42.9%, which makes the deal look a lot better than it is. The same rule sits behind every percentage change, and the guide to [percentage formulas](/blog/percentage-formulas-explained/) goes through it in more detail. For prices going up or down in general, there is the [percentage change calculator](/tools/percentage-change-calculator/).

## How do you find the original price from the sale price?

Divide the sale price by (1 − discount). If a coat costs $63 after 30% off, it was $63 ÷ 0.70 = $90 before the sale. The tempting shortcut is $63 × 1.30, but that gives $81.90. It is wrong because the 30% was taken from $90, not from $63.

This comes in handy when a receipt only shows what you paid, or when you want to check a "was" price on a tag. Multiply back: $90 × 0.70 should come to $63. If it does not, one of the three numbers on the tag is off.

## Is "buy one, get one free" the same as 50% off?

Only when you buy two items at the same price and you actually want both. Then you pay for one and walk out with two, which works out at 50% off each. "Buy 2, get 1 free" is 33.3% off if you take all three, and "buy one, get one half price" is only 25% off the pair. When the prices differ, the free item is usually the cheaper one.

<figure class="post-figure">
<img src="/assets/blog/how-to-calculate-a-discount/deals-compared-as-percent-off.webp" width="1600" height="900" alt="Bar chart of common deals as a real percentage off, when you take the whole deal: buy one get one free 50%, buy 2 get 1 free 33.3%, 25% off 25%, buy one get one half price 25%, and spend $100 save $20 on a $120 basket 16.7%." loading="lazy" decoding="async">
<figcaption>Every deal turned into one number: the share of the full price you do not pay. BOGO wins only if you wanted two.</figcaption>
</figure>

| Deal | What you take | You pay for | Real discount |
|---|---|---|---|
| Buy one, get one free | 2 items | 1 item | 50% |
| Buy 2, get 1 free | 3 items | 2 items | 33.3% |
| Buy one, get one half price | 2 items | 1.5 items | 25% |
| 25% off everything | 1 item | 0.75 of it | 25% |
| Spend $100, save $20 ($120 basket) | $120 | $100 | 16.7% |

The catch with multi-buy deals is that the discount only counts if you needed every item. Half price on two things you were going to buy anyway is a good deal. A "free" second item that sits in a cupboard just means you paid full price for the first one.

## Is an "up to 70% off" sale really 70% off?

Not for most of what is in it. "Up to 70% off" means the deepest cut in the sale is 70%, and most items are reduced by less. A sale price is also only a real saving if the "was" price was real. In the US, the FTC's [guides against deceptive pricing](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233) say a former price should be one the item was actually offered at for a reasonably substantial period.

So treat the percentage on the tag as a starting point, not the answer. What matters is the price you pay, and the fairest test is what other shops charge for the same item, not the "was" price printed next to it.

## What mistakes give a wrong sale price?

Four mistakes cause most wrong answers: adding stacked discounts, dividing by the sale price, multiplying back to find the original price, and taxing the original price. On a $120 jacket each one costs you a few dollars. On a sofa or a laptop, it is a lot more.

1. **Adding stacked discounts.** 25% and 10% make 32.5%, not 35%. The second one comes off the reduced price.
2. **Dividing by the wrong price.** $80 down to $56 is 30% off. Divide the $24 by $56 instead and you get 42.9%.
3. **Reversing with the wrong sum.** $63 after 30% off came from $63 ÷ 0.70 = $90, not $63 × 1.30 = $81.90.
4. **Taxing the original price.** The tax on our basket is $6.48 on $81, not $9.60 on $120. The exception is a manufacturer's coupon in a state that taxes it differently.

## How can you check a discount quickly?

This link opens the [discount calculator](/tools/discount-calculator/?price=120&off=25&off2=10&tax=8&cur=USD#tool) with the jacket from this guide already filled in. It shows the price after each discount, the tax and how much you saved, with every step written out. It all runs in your browser, and there is nothing to sign up for.

For tax on its own, the [sales tax calculator](/tools/sales-tax-calculator/) adds or removes tax from any price. And when your receipt and your own sum do not match, look at two things: the order the coupons went on, and whether the tax was worked out before or after them. It is nearly always one of those.

— **Abu Umair**
