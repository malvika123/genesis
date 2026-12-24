# The substance architecture: constituents, mixture, structure

**The owner, 22 Dec 2026:** *"i think we need to redefine the archtecture as we did for milk, base classes and other material inheriting
from there, no labels. re do it all. before that, you need to do extensive investigation, look up books online and do it. its the right way."*

This is the investigation and the design that came out of it. Nothing is built yet.

## What is wrong with what we have

29 substances carry **741 numbers typed in by hand**, 126 of them (17%) declared assumptions with no measurement behind them. Each number
is an independent chance to be wrong, and almost nothing cross-checks anything else. `wood` says density 600 and toughness 200; those two
numbers know nothing about each other, and neither knows that wood is mostly cellulose.

Worse, several substances in this world **are mixtures of other substances already in it**, declared separately with their own guesses:

| declared as its own substance | what it actually is | both parts already in the laws? |
|---|---|---|
| `mud` | soil and water | yes |
| `marrow` | fat and protein in a bone cavity | fat yes |
| `dung` | undigested plant fibre and water | partly |
| `blood` | plasma (water, salts, protein) and cells | water yes |

## The investigation

### 1. How matter is actually classified

Chemistry splits matter into **pure substances** (elements, compounds) and **mixtures**, and mixtures by the **size of the dispersed
particles**:

| | particle size | settles? | scatters light? | examples |
|---|---|---|---|---|
| **solution** | molecules or ions | no | no | salt water |
| **colloid** | medium | no | **yes** (Tyndall effect) | **milk**, fog, gelatin |
| **suspension** | large | **yes** | yes | muddy water, sand in water |

This matters far more than it looks. **It derives colour.** Milk is white because colloidal fat globules and casein scatter light - not
because anything declared it white. It also says what settles out of still water and what does not, which the world needs for mud, blood
and dust. Note the sources disagree on whether a colloid is homogeneous or heterogeneous; it depends on the scale you look at, and we
should take the particle size as the real statement and leave the label alone.

### 2. How properties combine: the mixing rules, with their limits

This is the heart of it, and the honest finding is that **the rules are not all equally good**. Each must carry its own source *and its own
validity limit*, exactly as `v(value, source, lo, hi)` does today.

| property | rule | source | how far to trust it |
|---|---|---|---|
| **density** | by volume: `1/rho = sum(w_i / rho_i)` | definition | **reliable.** Milk from its recipe: 1026.8 kg/m3 against a measured 1027-1035 |
| **energy, water, protein, ash** | by mass, linear | definition | **reliable.** Milk: 0.67 kcal/g against 0.61-0.64 (6% high: Atwater factors are gross energy) |
| **viscosity of a suspension** | Einstein: `eta = eta0 (1 + 2.5 phi)` | Einstein, for rigid spheres | **dilute hard spheres only.** Milk comes out 1.05 mPa.s against a real 2.1 - **half** - because casein micelles are soft, hydrated and crowded. Past the dilute limit, Krieger-Dougherty accounts for crowding and maximum packing |
| **stiffness and strength of anything porous** | Gibson-Ashby: `E*/Es = C (rho*/rho_s)^n`, n about 2 for bending-dominated open cells, about 1 for stretch-dominated; collapse strength at about ^1.5 | Gibson & Ashby, *Cellular Solids* | **good in the middle, fitted at the ends.** The constants C and n are fitted to data; a 2026 study found the power law does not hold across a wide range of relative densities and does not extrapolate to the fully dense solid; nanoporous gold is far more compliant than it predicts |
| **colour** | scattering by dispersed particles (Tyndall) | colloid chemistry | **qualitative only.** It says *whether* something is white and opaque, not a number |
| **angle of repose** | measured per substance, modified by water | NCERT / angle-of-repose tables | already built (entry 333) |
| **what clings** | film goes as viscosity^(2/3) | Landau-Levich | already built; anchored at honey, and the water end came out right unfitted |
| **wetting and stickiness properly** | angle of contact: `S_la cos(theta) + S_sl = S_sa` | NCERT Class 11 Physics 9.6.3 | **not built.** Needs interfacial tensions we do not have |
| **specific heat, conduction** | mass-additive for heat capacity; effective-medium for conduction | NCERT ch. 10 | **not read yet** - that chapter's PDF would not extract |

### 3. The third axis nobody had: structure

Two things can be made of exactly the same stuff and behave completely differently, because of how it is arranged. The clearest case is in
this world already:

**Wood floats, and not because of what it is made of.** Wood cell wall material measures about **1,490-1,530 kg/m3** (1.493 g/cm3 averaged
across tested woods; 1.53 water-swollen, about 1.43 dry) - *denser than water*. Wood floats because most of its volume is air in the cell
lumens. Density 600 means a relative density of about 0.4 and a porosity of about 0.6. Declare the porosity and the density follows; declare
the density and the porosity is a mystery.

And the same axis covers **bone, cork, leaf, pumice, dry grass and a honeycomb** - all cellular solids, all obeying the same scaling. That
is six declared substances collapsing into one law plus six numbers.

So structure is not an extra: it is why `toughness` is an invented 0-5000 scale with no units today. Stiffness and strength should come from
the constituent's own measured modulus and the relative density, not from a number I chose.

## The design

**Three layers, each answering a different question. No labels at any of them.**

```
  CONSTITUENTS   what it is made of     measured properties of the pure material
       |                                 water, cellulose, hemicellulose, lignin, lipid, protein,
       |                                 sugar, silica, clay, calcite, apatite, chitin, air
       v
  MIXTURE        the recipe             mass fractions summing to 1
       |                                 + dispersion state, from the dispersed particle size
       v
  STRUCTURE      how it is arranged     relative density (porosity), and whether the cells are
       |                                 bending- or stretch-dominated; fibre alignment later
       v
  SUBSTANCE      every property either derived by a rule with a source and a stated limit,
                 or measured, or explicitly declared not derivable
```

`kind()` does not go away: water is a pure substance and still inherits the Liquid family's behaviour. `mix()` sits beside it. A substance
is then one of three things - pure, a mixture, or a structured form of either - and the gate refuses a recipe whose fractions do not sum
to 1.

**Coagulation lands where the owner put it.** Not on milk: on casein, below about pH 4.6. Anything with casein in it curdles and nothing
else does, with no line naming milk. That is the test of whether this design is really property-based.

## How we would know it worked

Each of these is checkable against a number nobody typed in:

1. **Milk's density** from its recipe: 1026.8 against 1027-1035. *Already shown.*
2. **Wood's density** from cell wall density and porosity, and therefore wood floating, with no `density: 600` anywhere.
3. **Mud** re-derived from soil and water, matching what mud is declared as today - or the difference explained.
4. **Bone and wood from one law**: both cellular solids, stiffness from relative density, no second rule.
5. **Honey** from sugar and water, its viscosity being the one that will *not* come out, which the design must say out loud.

## The order to build it in

Nothing switches over until each derived number matches what is declared today, or the difference is explained. A mixing rule that quietly
changes mud's density changes what floats, what a hand can lift and what a hominin can carry.

1. **Constituents only.** Add the pure materials with measured properties. Change nothing else. The world runs exactly as before.
2. **`mix()` with density only** - the one rule that is certainly right - and a test that milk's measured density falls out, and that an
   unbalanced recipe is refused.
3. **Mass-additive properties** (energy, water, protein), each with a test against a substance whose real value is known.
4. **Structure and Gibson-Ashby**, validated on wood: porosity in, density and stiffness out, wood still floats.
5. **Re-derive the substances that are already mixtures**: mud, then marrow, then blood, each against its declared values.
6. **Dispersion state**, which brings colour and settling, and makes milk white for the right reason.
7. **Only then** the properties that need a mixture to exist at all: coagulation on casein, and whatever else falls out.

Each step is a findings entry with a prediction written first, as every other change here is.

## What this costs, honestly

- It is the biggest change made to this world. 741 numbers become a few dozen constituent measurements plus recipes, and every one of those
  numbers is read by something.
- Ranges have to propagate through mixing rules, which is harder than carrying one range.
- Some properties have no mixing rule and must say so rather than be averaged silently. There are 26 properties on `Substance` today.
- Two of the rules we would lean on are fitted, not exact (Einstein past the dilute limit, Gibson-Ashby at the extremes). Where a derived
  number disagrees with a measured one, the measurement wins and the rule's limit gets written down.

## Sources

- Chemistry taxonomy and the Tyndall effect: standard classification-of-matter references (solution / colloid / suspension by particle size).
- Einstein viscosity of suspensions `1 + 2.5 phi`, and the Krieger-Dougherty extension for crowding.
- Gibson & Ashby, *Cellular Solids: Structure and Properties* - relative density scaling of modulus and collapse stress; plus a 2026
  *Scientific Reports* study on where the power law fails.
- Wood cell wall density 1.493 g/cm3 (Quirk, Douglas-fir by two optometric methods), 1.53 swollen / 1.43 dry.
- Wood composition: cellulose 40-45%, hemicellulose 25-35%, lignin 20-30% of dry matter (USDA Forest Service, *Cell Wall Chemistry*).
- NCERT Class 11 Physics Part II, ch. 8-9: elastic moduli and yield strength; viscosity; surface tension and angle of contact.
- Honey viscosity 7,430-14,095 mPa.s at 20 C (Anton Paar; Yanniotis et al. 2006 range 421-23,405).
