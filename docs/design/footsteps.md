# Footsteps: every step sounds by what it lands on (plan, 29 Dec 2026)

The owner: "walking on ground or stones or sticks and dried leafs makes different sounds"; "dry leaf inherits from dryness, which gives it
colour and sound"; "not just dry leaves but everything, like stones, dirt, water, dry sticks, sand".

## The law (one, for everything underfoot)

A step's loudness is the sum of what makes clicks, read from the properties of whatever is in the square, never from a list of named
things (Goerlitz et al. 2008: foot on ground, and pieces of ground moving against each other):

1. **Loose pieces moving against each other.** Anything lying loose on the ground in pieces (`onGround` stores in `src/stuff.js`: fallen
   leaves, sticks, stones, fallen fruit) rubs and knocks. How much, from how thin and stiff the pieces are and how much of it there is.
2. **Breaking.** A dry, brittle piece snaps under a foot: dry wood and dry leaves. Brittleness comes from the substance's water share: the
   same leaf, wet, bends quietly (6-8 dB quieter, measured). This is where "a dry leaf is a leaf with dryness" lives: water becomes part of
   what plant stuff is made of, one drying law moves it (sun, wind, rain), and colour and sound are both read from it.
3. **The ground itself.** Bare soil is quiet, sand quieter still (grains barely move), grass between soil and leaves.
4. **Water.** Wading splashes, by depth and speed. No measurement found yet: a registered gap.
5. **The walker.** Heavier and faster is louder (measured in insects: twice the speed, 3-8 dB). A stalking cat moves slowly: quieter.

The sound goes into the hearing law that already exists (`src/talk.js`: spreading, air absorption, background noise, rain), heard over
tens of metres, not across squares. So it is heard at one moment only: **a stalker's last approach**. A real leopard creeps to about 5 m
and rushes about 10 m (Stander et al. 1997, as cited by the San Diego Zoo factsheet). Today a hunter in a neighbouring square strikes in
one step, and the approach is not there at all. With this, an awake ape may hear the stalker come over the last tens of metres by what lies
underfoot, and the --surprise rule (a stalker that has been detected gives up: FitzGibbon 1994) does the rest.

## Order of work

1. Leaves that trees shed land on the ground as a litter store, and rot there (they now leave the young-leaf store with no record: a
   "nothing vanishes" fault).
2. Water as a part of plant stuff, with one drying law; colour and brittleness read from it.
3. The footstep law and the stalker's approach, with an OFF switch, a page view, tests, and the unknowns (a mammal's step level, wading)
   registered and tested at both ends.

## Not known (registered gaps)

The level of a mammal's footstep on each ground; the mass slope beyond insect sizes; the splash of wading; how fast litter dries after rain
in a savanna.

## Leaves on the wind (the owner, 29 Dec 2026: "they can move with air, if they weigh lighter, according to aerodynamics")

Yes, and by the drag law already in `fallShare` (half rho Cd A v squared, A from the specific leaf area): a leaf is a thin sheet of about
10 m2 a kg, so wind moves it long before it moves a stick or a stone. Wind-blown litter piling up in shrub patches and hollows is a common,
documented thing in semi-arid land. Two real things are missing before it can be built honestly:

1. **The wind itself.** `windAt` is one steady prevailing breeze by latitude (about 4.6 m/s in the valley), never calm at night, never
   gusting in the afternoon, never a storm squall. Leaves move in gusts, so a steady mean would move them all the time or never.
2. **The wind at the ground.** A leaf lying flat sits in the slowest air, under grass and among other leaves. Taken naively the drag law
   says a lying leaf slides at about 1 m/s of wind - printed and read, that is plainly too low, because it ignores the near-ground wind
   profile and the leaves catching on grass and each other. No measured start-up speed for leaf litter was found yet.

Then: litter on open ground blows downwind into squares whose grass and shrubs trap it; litter under thick trees mostly stays.
