# Substances as mixtures, not as kinds

**The owner, 22 Dec 2026:** *"i think the better thing is inheriting from 2nd class, like milk inherits from water, and other
substace/chemical that gives it milk like properties, what say?"*

## What say: yes, with one caveat that the prototype found

Today a substance is declared by **single inheritance plus a list of numbers**: `milk = kind(Liquid, { density: 1032, viscosity: 2.1, ... })`.
Every number is typed in by hand, so every number is a chance to be wrong, and nothing cross-checks any of them.

The owner's proposal is that a substance should instead be **what it is made of**. Milk is not a kind of water; milk is 87% water with fat,
casein and lactose in it, and its properties should fall out of the parts. That is what milk actually is, so the design would match the
world instead of describing it.

## The prototype, run before agreeing

Whole milk by mass: water 0.873, milk fat 0.039, casein 0.033, lactose 0.047, minerals 0.007 (textbook whole-milk composition).
Component densities: water 1000, milk fat 920, casein 1350, lactose 1540, minerals 2000 kg/m3.

| property | from the recipe | measured | verdict |
|---|---|---|---|
| density (mixed by volume: `1/rho = sum(w_i / rho_i)`) | **1026.8 kg/m3** | 1027-1035 | **right**, and never typed in |
| energy (mixed by mass: fat 9, protein 4, sugar 4 kcal/g) | **0.67 kcal/g** | 0.61-0.64 | close; 6% high, because the Atwater factors are gross energy |
| viscosity (Einstein, dilute hard spheres: `eta = eta0 (1 + 2.5 phi)`, phi = 0.069) | **1.05 mPa.s** | about 2.1 | **half**: the rule does not hold here |

**The caveat, and it is the whole of the design work: properties do not all mix the same way.** Density mixes by volume. Energy, water
content and protein mix by mass. Viscosity does not mix at all in the ordinary sense - the Einstein relation holds only for a dilute
suspension of rigid, non-interacting spheres, and casein micelles are soft, hydrated and crowded, so it comes out at half the real figure
(past the dilute limit the Krieger-Dougherty relation accounts for crowding and maximum packing). Colour does not mix linearly either:
milk is white because fat globules and casein scatter light, not because its parts are white.

So **each property must declare how it mixes**, and a property with no mixing rule must say so rather than be averaged silently. That is
the same discipline as `v(value, source, lo, hi)`: a mixing rule is a claim and needs its source.

## What it would buy

- **Numbers that cannot be wrong independently.** Milk's density is not an opinion once the recipe is written; it is a consequence.
- **Fewer declared numbers, more derived ones.** A new substance becomes a recipe, which is what a new substance really is.
- **Properties land where they belong.** Coagulation is not a property of milk - it is what *casein* does below about pH 4.6. Anything
  with casein in it would curdle, and nothing else would, without a line naming milk.
- **Substances already in this world become derivable, and one is plainly wrong today.** Mud is declared as its own substance with its own
  numbers, but mud is soil and water, both of which are already substances here. Honey is sugar and water. Blood is plasma and cells. Each
  of those is currently a set of hand-typed numbers that the recipe would settle.

## What it would cost, honestly

- `kind()` takes one parent. Mixtures need parts with fractions, which is a second mechanism alongside inheritance, not a replacement:
  water is still a pure substance and still inherits from Liquid. Both have to exist.
- Every property needs a mixing rule or an explicit refusal. There are 25 properties on `Substance` today.
- The fractions have to balance to 1, and the gate (`tools/before-run.js`) should refuse a recipe that does not.
- Derived numbers still need ranges, and a range has to be propagated through the mixing rule, which is more work than carrying one.

## Recommendation

Build it, as its own milestone, not as a tail-end change to a long session. The order that keeps the world standing throughout:

1. `mix()` beside `kind()`, with fractions that must sum to 1, and **density only** - the one rule that is certainly right.
2. A test that milk's measured density falls out of its recipe, and that a recipe which does not balance is refused.
3. Mixing rules added one property at a time, each with its source, each with a test against a substance whose real value is known.
4. Re-derive mud, then honey: both are declared sets of numbers today, and both are mixtures of things already here.
5. Only then the properties that need a mixture to make sense at all - coagulation on casein, and what else falls out.

Nothing switches over until each derived number matches what is declared today, or the difference is explained. A mixing rule that
changes mud's density silently changes what floats, what a hand can lift and what a hominin can carry.
