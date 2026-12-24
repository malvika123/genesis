# What the physics books have that this world does not

**The owner, 22 Dec 2026:** *"can you read books on physcis, like ncert. it has the properties and lwas that we might need to include."*

Read: NCERT Class 11 Physics, Part II, chapters 8 (Mechanical Properties of Solids) and 9 (Mechanical Properties of Fluids), from the
official PDFs at ncert.nic.in. Chapter 10 (Thermal Properties of Matter) would not extract and is still to read.

The books were worth reading. Two of their laws were already needed by work in hand and were found there rather than invented:

- **Angle of repose** settled "how much sand can be carried", which a guess of mine had got wrong (see `docs/CAUSE-AUDIT.md`, fault 10).
- **Angle of contact** (NCERT 9.6.3) is the proper answer to "why does honey stick to fingers". From the three interfacial tensions,
  `S_la cos(theta) + S_sl = S_sa`: the angle is obtuse when the liquid is attracted strongly to itself and weakly to the solid, so it does
  not wet it (water on a waxy leaf, mercury on anything), and acute when attracted strongly to the solid, so it spreads (water on glass,
  kerosene on virtually anything). That is adhesion against cohesion, stated as one equation. **This world does not have it.** What was
  built instead reads viscosity alone, anchored on honey; it gets honey and water right and has no answer at all for a substance that is
  thin but wetting, or thick but non-wetting.

## The gap list, in the order they would pay

| law or property | what this world does instead | what it would unlock |
|---|---|---|
| **Yield strength and Young's modulus** (NCERT 8.1, table 8.1) | `toughness`, an invented 0-5000 scale with no units | The owner's own words for `pickUp` were "more force it breaks". Breaking is a *measured* threshold: a stress past which a thing yields. With it, a branch, a bone, a flake and a digging stick each break at their own real load, and tool-making has a physical limit instead of a tuned one |
| **Surface tension and angle of contact** (NCERT 9.6) | viscosity alone, anchored at honey | Wetting properly: what clings to skin, fur and leaves; why a leaf sponge works; why water beads on an oily coat. Needed before any vessel or sponge is believable |
| **Capillary rise** (NCERT 9.6.5) | soil moisture as a store with no mechanism for rising | How water actually reaches a root, and why damp ground stays damp below a dry crust. The valley has soil water but no reason for it to move upward |
| **Pressure with depth, Pascal's law** (NCERT 9.2) | nothing | Depth in water, which the swimming test needs and currently has no physics for |
| **Stokes' law and terminal velocity** (NCERT 9.5.1) | things fall or they do not | How fast a seed, a spark, dust or ash settles out of air, and how fast anything sinks |
| **Specific heat, latent heat, conduction** (NCERT ch. 10, unread) | `heatMJkg`, which is fuel energy, a different quantity | A body losing heat to cold air and to wet fur; water taking heat from a fire; why being wet is dangerous at night |
| **Friction** (mechanics chapters, unread) | nothing | Grip on wet rock, slipping, dragging a carcass, and how much of a grip's force actually reaches the thing held |

## What is NOT worth taking

Bernoulli's principle, Reynolds number and streamline flow describe flow regimes no one in this world can perceive or act on. The rule in
CLAUDE.md is to stop at causes a person standing there could see; these are below that line. Elastic moduli of steel, brass and copper are
in the book's tables and have nothing to do with 2.5 Ma.

## What the books gave, once they were in hand (22 Dec 2026)

The owner downloaded three. Two were immediately usable and one was not.

### USDA *Wood Handbook* (FPL-GTR-190, 2010) - the best of them

509 pages with a full text layer. **Table 5-11a** answers the owner's own words for picking things up, "more force it breaks", with measured
power laws rather than an invented scale:

| property of clear, straight-grained GREEN wood | law | checked at G = 0.5 |
|---|---|---|
| bending strength (modulus of rupture) | `MOR = 109,600 G^1.01` kPa (hardwoods `118,700 G^1.16`) | 54 MPa, against a real 50-100 |
| stiffness (modulus of elasticity) | `MOE = 16,100 G^0.76` MPa (hardwoods `13,900 G^0.72`) | 9.5 GPa, against a real 10 |
| side hardness | `6,230 G^1.41` N | 2,344 N |

**The exponents turned out to be a finding in themselves.** Gibson & Ashby give two scalings for a cellular solid: bending-dominated cells
go as relative density SQUARED, stretch-dominated ones as the FIRST power. Measured wood sits at 0.76 and 1.01 - the stretch-dominated end -
because wood along the grain is a honeycomb loaded down its axis, so the cell walls stretch instead of bending. Theory and measurement agree
once the right cell mechanics is chosen, and it means **the squared law, which is the right default for a foam, is the wrong one for wood**.
`structured()` had it wrong until this was read.

Also free from the same book: the **fibre saturation point**, about **30% moisture content**, above which wood's mechanical properties stop
changing with moisture. In a valley with wet and dry seasons that is a real law - a green branch and a dry one are different things to break,
up to 30% and not beyond.

Still unread in it: the species tables (5-3a), shrinkage with moisture (4-3), and elastic ratios across the grain (5-1).

### NCERT Class 11 Physics, ch. 10, Thermal Properties - the laws, but not the numbers

It gives what a cooling body needs: **Fourier's law of conduction** (`H = K A dT / L`), the **Stefan-Boltzmann law** with emissivity, and
**Newton's law of cooling**. But its property tables are metals - aluminium, copper, lead, silver, tungsten - so the only value in it we can
use is **water's specific heat, 4,186 J/kg/K**. For fur conductivity, skin emissivity and body heat capacity we still need a physiology or
environmental-physics source. This chapter is now read; the gap it leaves is values, not laws.

### Gibson & Ashby, *Cellular Solids* (2nd ed., 1997) - real, and not yet searchable

536 pages, confirmed genuine, but a scan with **no text layer**, so it cannot be grepped. What is wanted from it is **chapter 10, cancellous
bone**: the Wood Handbook covers wood thoroughly, so bone is the actual gap, and bone is what marrow, bone-cracking and carcass processing
rest on. OCR is being installed.

## A caution the books themselves give

Every table in NCERT carries a temperature with its value - viscosity at 20 C, surface tension at a stated temperature - and the book says
plainly that the viscosity of liquids falls with temperature while that of gases rises. This world stores most properties as single numbers
with no temperature attached. Where a property is used across the valley's real range (water at dawn and at midday), the single number is
an approximation that nothing currently declares.
