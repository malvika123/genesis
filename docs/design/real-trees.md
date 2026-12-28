# Real trees in the simulation: height, branches, climbing, grasp (the owner, 28 Dec 2026)

**Owner:** "A tree in Genesis is just 'up'? That's not how real animals see a tree, why is it still like a 2D game. I want realness:
real sim tree, real movement, real grasp."

**What is there now.** The simulation knows a square (250 m) and a flag `a.up`. A climbing hunter takes an ape that is up in the same step
(`canTake`: `!o.up || climbs(a)`). The 3D page draws trees at true size (`docs/design/valley-3d.md`), but that is drawing only. Entry 428:
57% of attacks fall on sleeping apes, 53% on apes up a tree - where real chimpanzees seem safest (no night-nest attack found; Tai's attacks
came by day, Boesch 1991 pp. 225-226).

**The page and the simulation must be one world (the owner, 28 Dec 2026: "why simulation is different from ui? it shouldn't be").** Today
the 3D page invents trees, their sizes and positions, and creatures walking round trunks, from numbers the simulation never uses: the
simulation holds only a tree cover per 250 m square. So the page shows a world the hominins do not live in. The rule from here: **the
simulation owns every tree, and the page draws only what the simulation holds.** Step 1 below moves the trees the page draws into the
simulation, so that a trunk a creature walks round on screen is a trunk it really walks round. Until then, the page must label invented
detail as "drawn, not simulated".

**What a real tree is, for an animal in it (evidence, abstract level unless marked read).**
- *Shape.* Savanna chimpanzee nesting trees: 17.7 m tall (3-44), first branch at 8.1 m (1.1-17), crown 10.9 m; nests 12.2 m up and 3.4 m
  out from the trunk (Hernandez-Aguilar et al. 2013, Table I p. 983, read). Branch diameters thin outward: Leonardo's rule (area kept at each
  fork) holds roughly, with scattered data (Eloy 2011, PRL 107:258101; Minamino & Tateno 2014, PLoS ONE).
- *Strength.* Already a law here: green wood's bending strength MOR = 109,600 G^1.01 kPa (Wood Handbook Table 5-11a, `src/laws.js`). A
  branch of diameter d bears a weight W at distance x from where it joins only while W x <= MOR x pi d^3 / 32 (beam bending). So how far out
  a body can go depends on its weight - a law on properties, not a rule per animal.
- *Grasp.* Grip depends on branch diameter relative to hand and foot size; large animals balance poorly on thin supports; broad palms and
  soles add stability (reviews of arboreal locomotion, PMC7197777, PMC7812139). A primate grasps a branch; a cat holds bark with its claws,
  which works on a trunk and fails on a thin branch it cannot wrap.
- *Climbing cost.* Above about 0.5 kg, primates spend nearly twice as much energy climbing as walking the same distance (Hanna, Schmitt &
  Griffin 2008, Science 320:898); climbing is a real part of wild chimpanzees' daily energy (Pontzer & Wrangham 2004, J Hum Evol).
- *Leopards.* They climb bare trunks to an 8 m first branch (Gandini & Baldwin 1978, via Hernandez-Aguilar et al. p. 989) and hoist kills of
  40-140% of their own mass (Panthera, Sabi Sands, popular report). No measured climbing speed was found.

**Plan, each step a whole piece with its own switch, test and page view.**
1. **The tree as a thing.** Each tree an ape or hunter uses is an object with height, trunk diameter, first-branch height and limbs that thin
   outward, drawn from the measured distribution for the square's woodland and kept (the same tree each night, like a herd shown only near
   someone). Its wood comes from `stuff.js`, so its strength comes from the laws.
2. **Where a body is in it.** Height in metres and distance out along a limb, not a flag. Climbing is movement up the trunk and out a limb,
   with time and energy (Hanna et al.), seen and heard by others.
3. **Grasp and weight.** Whether a hand, foot or claw holds depends on the support's diameter against the hand's size and the claws; how far
   out a body can go follows from the bending law and its weight. An ape picks a sleeping place by what its body feels (a limb that holds,
   a height), not by a rule.
4. **The attack in a tree, in seconds.** Inside the 15-minute step, a hunter's climb takes time and makes sound; the ape may wake, move out,
   call; the limb may not hold the hunter. Nothing is a chance without a cause.
5. **Test.** The share of attacks in trees and their outcome, against Tai (daytime attacks, 9-18% fatal) and the absence of night-nest
   attacks; both ends of every unknown (climbing speed, grip limits, whether 2.5 Ma hominins nested like chimpanzees).

**Unknowns to find before step 4:** a leopard's climbing speed; the sound of claws on bark at a distance; grip limits of an australopith hand
and foot (curved fingers, Alba et al. 2003; `docs/design/hands.md`); measured branch taper for East African savanna trees (Acacia, Combretum).

## Status (28 Dec 2026)

Steps 1-4 are built: the trees (entry 430), where a body is in its tree and the attack in the tree (`--real-trees`, entry 432). Grasp is
covered only by the bending law (how far out a weight can go), not yet by grip size. Step 5's tests are in entry 432; open items in BACKLOG.

## Step 5: falls from causes (28 Dec 2026, entry 433, `--falls-caused`, built)

The owner: "I don't want chance; everything has a cause." Sleep runs in 86-minute cycles, light then deep then dreaming (REM, 23%), from
how long the body has slept (Freemon, McNew & Adey 1971). In dreaming sleep the muscles go slack, and a slack body out on a single limb
falls; in the crotch (within 0.5 m of the trunk) it is held from two sides. The hurt grows with the height: a whole body's health at 15 m
(human free falls onto hard ground). One who knows (a founder) settles in the crotch when it falls asleep; a hunter climbing the tree wakes
a sleeper unless it is in deep sleep, and woken in the crotch it goes out along its limb. The trade-off that a nest answers is now real: the
crotch holds a sleeper but is where a leopard reaches; out on the limb a leopard cannot follow, but nothing holds a slack body.

Bug found while building it: the tree position (a.tr) was the same field as place memory (a.tr, --traces). Fixed (a.inTree), with a test.

## Step 6: a child learns to sleep up a tree (planned)

The owner: "kids don't get it from DNA, they learn it." Chimpanzee young practise nests by day from 8-12 months and make their own night
nests only after weaning at 3-5 years (Fongoli 2020, after Goodall 1968; Ngogo: Khayer et al. 2025, older infants build more). What a child
of the simulation has today: under weaning age it is simply put where its mother is, up or down (sim.js `if (baby) a.up = ...`), so its own
brain never chooses to climb and learns nothing from it; after weaning nothing pulls it up at dusk and it cannot copy a climb (copying is of
hand and mouth acts, by their visible result). The plan, each piece a cause the child lives through:
1. Only a carried infant (under 2, clinging: the grasp reflex) goes up with its mother without choosing. A child of 2-4 climbs by its own
   choice, pulled by the attachment it already has (--nest-share), so its brain is the one that climbs and learns what the nights bring.
2. Climbing is visible: a child that sees an elder in its square climb at dusk can copy the climb, by what visibly came of it (the elder
   up and out of reach, sleeping), through the existing copying path.
3. Where to sit is learned, not known: a child settles where it has seen its mother settle (it slept beside her in the crotch), and one
   that has fallen from a limb settles in the crotch after (single-trial fear learning, CLAUDE.md "fear is the teacher"). One with
   neither experience sleeps where it climbed to, and can fall.
4. Curiosity, as for everything else a child learns (the owner, 28 Dec: "no labels to kids, they are curious as usual"). Climbing
   counts as play, as walking, handling and striking already do (sim.js, the play reward): young apes are the most arboreal of all ages
   and solitary locomotor play is the first kind of play to peak (Saers et al. 2023, Front Ecol Evol; Cordoni & Palagi, cited there).
   A child that plays in trees by day learns what a tree is good for. Nothing tells it to sleep there.
5. A child stays near its mother past weaning: chimpanzee young depend on her behaviourally until at least 8 (reviews), so the pull to
   be near her does not stop at weaning; following her at dusk takes it to her tree.
Needs a source for each: how close weaned juveniles nest to the mother; whether young apes fall more than adults.

## Step 7: bending branches with the hands (planned, contested: a switch tested both ways)

A body in a tree bends a branch within arm's reach if its arm and grip give the bending moment the wood law asks for that branch at that
reach; the bent branch stays and shares the load, so a platform holds a slack body out on the limb. Founders start knowing; a child sees
the bending and the platform and practises. Needs: grip and pull force for a 30-45 kg hominin; branches per nest and their thickness
(Samson & Hunt 2014: frame branches 4.1 +/- 1.1 cm); minutes to build.
