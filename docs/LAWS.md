# The laws (generated from src/laws.js; do not edit by hand)

Constants of physics, the properties of substances and the rates of the processes that act on them. Values marked "assumption" have no measured source yet; the range is what the evidence allows.

## Physics

| Constant | Value | Range | Source |
|---|---|---|---|
| g | 9.81 | - | standard gravity, m/s2 |
| q10 | 2 | 1.5 - 3 | how much faster living processes run for each 10 C of warmth: decay roughly doubles (the Q10 rule; the carcass rule in items.js already uses 2) |
| aromaCarryKm | 0.25 | 0.05 - 1 | assumption: how far a strongly scented ripe fruit tree can be smelled downwind, in km. No figure found for fruit; fruit bats and monkeys are thought to find ripe figs partly by scent, and scent carries much further downwind than across it |
| gastricKcalPerMin | 2.5 | 2 - 3 | kcal a minute that a 70 kg body lets out of the stomach into the gut. The stomach empties on a kilocalorie-per-minute basis, about 2-3 kcal/min or 200 kcal an hour, held there by the gut sensing what arrives (PMC1330851; calorie density is linearly related to emptying time, PMC1159224). The kind of calorie matters far less than the number (PMC1774690), though fat is the strongest brake. Scaled to body size by metabolic mass |
| airDensity | 1.2 | - | kg/m3, air at about 20 C at sea level |
| dragCoef | 0.8 | 0.4 - 1.3 | drag coefficient of a blunt body such as a leaf, fruit or branch (a sphere is 0.47, a flat plate about 1.2) |
| waterDensity | 1000 | - | kg/m3 at about 4-25 C |
| latentHeatWater | 2450000 | - | J/kg, evaporation of water at about 20-30 C |
| soundSpeed | 343 | - | m/s in air at 20 C (331 + 0.6 x C) |
| bodyWaterShare | 0.6 | 0.55 - 0.65 | share of body weight that is water, adult mammals (about 55-65%) |

## water (liquid; family Liquid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 0.9 | 0.7 - 1 | mPa.s, water at 25 C (1.0 at 20 C, 0.7 at 37 C) |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1000 | - | kg/m3: the density of fresh water, which is what a kilogram was defined by |
| water | 1 | - | water is all water, by definition |
| stick | 0.05 | 0 - 0.2 | assumption: liquids leave a thin film on skin and hair |
| loosen | 1 | - | a liquid mixes with water |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## urine (liquid; family Liquid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0.1 | 0 - 0.3 | assumption: stale urine gives off ammonia, faintly decay-like |
| volatility | 0.5 | 0.2 - 1 | assumption |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1 | 0.8 - 1.1 | mPa.s, close to water (urine about 0.8-1.1: Inman et al. 2013) |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1020 | 1005 - 1030 | kg/m3, specific gravity 1.005-1.030 (clinical urinalysis) |
| water | 0.95 | 0.91 - 0.97 | about 95% water (urinalysis references) |
| stick | 0.05 | 0 - 0.2 | assumption: liquids leave a thin film on skin and hair |
| loosen | 1 | - | a liquid mixes with water |
| absorb | 0 | - | base default |
| irritant | 0.2 | 0 - 0.5 | assumption: urea breaks down to ammonia on skin (diaper dermatitis literature) |
| pathogen | 0.05 | 0 - 0.2 | assumption: fresh urine nearly sterile |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## sweat (liquid; family Liquid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1 | - | family default: like water |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1000 | - | kg/m3: sweat is about 99% water, so it is water's density to the precision that matters here |
| water | 0.99 | - | about 99% water (sweat composition reviews) |
| stick | 0.05 | 0 - 0.2 | assumption: liquids leave a thin film on skin and hair |
| loosen | 1 | - | a liquid mixes with water |
| absorb | 0 | - | base default |
| irritant | 0.05 | 0 - 0.2 | assumption: salt as it dries |
| pathogen | 0 | - | base default |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## blood (liquid; family Liquid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0.3 | 0.1 - 0.6 | assumption: spilled blood soon smells of decay (bacterial breakdown) |
| volatility | 0.5 | 0.2 - 1 | assumption |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 4 | 3 - 5.5 | mPa.s, whole blood at 37 C about 3-5.5 (haematology references) |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1060 | 1043 - 1060 | kg/m3 (whole blood 1043-1060) |
| water | 0.8 | 0.78 - 0.83 | about 80% water (whole blood) |
| stick | 0.6 | 0.4 - 0.8 | assumption: clots and dries onto hair |
| loosen | 0.6 | 0.3 - 0.9 | assumption: fresh blood rinses, dried less |
| absorb | 0 | - | base default |
| irritant | 0.05 | 0 - 0.2 | assumption |
| pathogen | 0.2 | 0 - 0.5 | assumption: carcass blood carries microbes |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## dung (paste; family Paste)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 1 | - | faeces carry skatole, indole and sulphur compounds: the reference decay smell |
| volatility | 0.5 | 0.2 - 1 | assumption: a paste gives off smell for days |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1060 | 1000 - 1100 | assumption: about the density of soft tissue; stool both floats and sinks |
| water | 0.7 | 0.65 - 0.74 | wild chimpanzee scats 26-35% dry matter (Phillips et al. 2017) |
| stick | 0.7 | 0.5 - 0.9 | assumption: a fibrous paste that clings to hair |
| loosen | 0.5 | 0.3 - 0.8 | assumption: fibre and mucus soften in water slowly |
| absorb | 0 | - | base default |
| irritant | 0.5 | 0.3 - 0.8 | assumption: smell and skin irritation |
| pathogen | 1 | - | faecal-oral route: the reference substance |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |
| decayDaysAt20 | 30 | - | assumption: dung beetles and rain break a pat down in about a month (entry 266 used its own rate) |

## mud (paste; family Paste)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1700 | 1500 - 1900 | kg/m3, wet clay-silt mud (1500-1900) |
| water | 0.35 | 0.25 - 0.5 | assumption: wet mud |
| stick | 0.5 | 0.3 - 0.9 | assumption: a paste clings to hair |
| loosen | 0.9 | 0.7 - 1 | clay and silt disperse in water |
| absorb | 0 | - | base default |
| irritant | 0.05 | 0 - 0.2 | assumption |
| pathogen | 0.1 | 0 - 0.3 | assumption |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## fat (paste; family Paste)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 900 | 880 - 920 | kg/m3, animal fat floats |
| water | 0.1 | 0.05 - 0.2 | adipose tissue about 10-20% water |
| stick | 0.6 | 0.4 - 0.8 | assumption: greasy |
| loosen | 0.2 | 0.1 - 0.3 | grease resists plain water |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0.1 | 0 - 0.3 | assumption |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## leaf (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0.3 | 0.1 - 0.6 | leaves carry bitter tannins and alkaloids (newborns reject bitter innately: Steiner 1979) |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0.0186 | 0.01 - 0.035 | g a gram: about 2% (young leaves 15-25% of dry weight: entry 123) |
| heatMJkg | 18 | 16 - 20 | MJ/kg dry leaves (about 17-19) |
| kcalPerG | 0.3 | 0.2 - 0.6 | kcal a gram of young leaves as eaten (assumption from food composition; entry 263) |
| residue | 0.105 | 0.05 - 0.2 | g undigested dry matter a gram (0.35 g a kcal; entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 3 | 1 - 10 | assumption: a crumpled handful of leaves tears apart after a few rubs |
| density | 600 | 400 - 900 | assumption: fresh leaves with air spaces float |
| water | 0.75 | 0.45 - 0.85 | fresh young leaves about 75-80% water; older and drier leaves down to about 45% (entry 272) |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0.6 | 0.3 - 1.5 | assumption: a crumpled handful soaks up about 30 mL per 50 g; chimpanzee leaf sponges |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 60 | - | assumption: fallen leaves break down over a couple of months in a warm wet season, far slower when dry |
| areaPerKg | 10 | 5 - 20 | m2 of leaf a kg of leaf: the specific leaf area, a standard plant trait, about 5-20 m2/kg in savanna trees. Needed because a leaf is a thin sheet, not a compact lump: taking its area from mass and density would make it almost immune to wind |
| holdN | 0.6 | 0.1 - 3 | assumption: newtons needed to tear a leaf from its stalk while it is healthy; it falls to near nothing as the leaf dries and the plant cuts it loose (abscission). No measured figure found; set with the others so that leaf fall comes out near the savanna record of about 1,500-3,000 kg a hectare a year |

## grass (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 18 | 16 - 20 | MJ/kg dry grass (savanna grasses about 17-19) |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 5 | 2 - 15 | assumption: a grass wad frays after a few rubs |
| density | 500 | 300 - 800 | assumption: dry grass floats |
| water | 0.4 | 0.1 - 0.8 | assumption: from dry to green |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0.4 | 0.2 - 1 | assumption: about 20 mL per 50 g |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.1 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |

## wood (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 19 | 18 - 20 | MJ/kg dry wood (about 18-20) |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 200 | 50 - 1000 | assumption: a digging stick frays and splinters over days of use |
| density | 700 | 500 - 1000 | kg/m3, savanna hardwoods about 500-1000 (green wood heavier) |
| water | 0.4 | 0.1 - 0.6 | assumption: fallen branch |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0.05 | 0 - 0.2 | assumption |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.5 | 0.3 - 0.6 | assumption: wood about Mohs 2-3 scaled |
| decayDaysAt20 | 1500 | - | assumption: a fallen branch takes a few years to rot away |
| holdN | 400 | 50 - 2000 | assumption: newtons needed to break a living branch from a tree; a dead or rotten one holds far less. Set so that branch fall comes out near the savanna record of about 285-1,400 kg a hectare a year |

## stone (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 12 | 4 - 40 | assumption: a basalt or quartz flake edge dulls after about 3 hours of cutting (use-wear on Oldowan flakes is common; no measured duration found) |
| toughness | 5000 | 1000 - 20000 | assumption: a hammerstone lasts very long but can crack |
| density | 2700 | 2600 - 3000 | kg/m3, basalt and quartz 2600-3000 |
| water | 0 | - | base default |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.65 | 0.6 - 0.7 | Mohs about 6-7 (quartz 7, basalt 6) / 10 |

## fruit (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0.6 | 0.3 - 0.9 | ripe fruit sugars (newborns prefer sweet innately: Steiner 1979) |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0.007 | 0.003 - 0.015 | g a gram: about 0.7% (fruit 3-8% of dry weight: entry 123, remembered conversions) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0.5 | 0.4 - 0.9 | kcal a gram of wild fruit (high fibre; wild fruit about 0.4-0.9) |
| residue | 0.08 | 0.04 - 0.15 | g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 950 | 800 - 1100 | assumption: fresh fruit near water |
| water | 0.8 | 0.7 - 0.88 | wild fruit about 75-85% water |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 4 | - | assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313) |
| holdN | 1.5 | 0.2 - 8 | assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found |
| season | 0.4 | - | assumption: the generic fruit of the old world ripened with the rains |

## root (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0.1 | 0 - 0.4 | assumption: wild tubers are mostly bland, some faintly bitter |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0.0108 | 0.005 - 0.025 | g a gram: about 1% (wild tubers: entry 123) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0.9 | 0.7 - 1.2 | kcal a gram of wild tubers and corms (about 0.7-1.2) |
| residue | 0.072 | 0.03 - 0.15 | g a gram (0.08 g a kcal: entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1050 | 1000 - 1150 | assumption: tubers sink |
| water | 0.72 | 0.6 - 0.8 | wild tubers about 65-80% water |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.15 | - | firm for a plant food but soft against stone: a tuber takes some force to break but blunts nothing (Mohs-like, out of 10) |

## meat (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 1 | 0.8 - 1 | rotting flesh gives off cadaverine and putrescine (the death smell; innate aversion in fish and mice: Hussain et al. 2013); scaled by how far it has rotted |
| volatility | 0.7 | 0.4 - 1 | assumption: a carcass smells from far off |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0.6 | 0.3 - 0.9 | savoury: free glutamate and nucleotides in flesh (newborns accept umami innately: Steiner 1987) |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0.1995 | 0.18 - 0.23 | g a gram: about 20% (lean meat 19-23%) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 1.14 | 1 - 1.5 | kcal a gram of lean wild ungulate meat (USDA game meats about 1.1-1.5) |
| residue | 0.0114 | 0 - 0.03 | g a gram (0.01 g a kcal: entry 266) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1050 | 1040 - 1090 | muscle about 1,060 kg/m3 |
| water | 0.684 | 0.65 - 0.76 | lean meat about 68-75% water |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 2 | - | flesh goes off in about two days at 20 C (the carcass rule already in the model, entry 80) |

## marrow (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0.4 | 0.2 - 0.7 | assumption: fatty, savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0.079 | 0.03 - 0.12 | g a gram: about 8% (marrow is mostly fat: entry 123) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 7.9 | 7 - 8.5 | kcal a gram (USDA raw caribou marrow 786 kcal per 100 g; entry 79) |
| residue | 0 | - | all digested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 920 | 900 - 950 | fatty: floats |
| water | 0 | - | mostly fat (water a few %: taken as none) |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## nut (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0.3 | 0.1 - 0.5 | assumption: roasted kernels taste savoury (Maillard products) |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0.162 | 0.1 - 0.25 | g a gram: about 16% (nut kernels 10-25%: entry 123) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 6 | 5.5 - 6.5 | kcal a gram of nut kernel (about 5.5-6.5) |
| residue | 0.12 | 0.05 - 0.2 | g a gram (0.02 g a kcal: entry 266) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1050 | 900 - 1200 | assumption |
| water | 0 | - | dry (a few %: taken as none) |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.3 | - | the kernel; the shell is far harder |
| decayDaysAt20 | 400 | - | assumption: a hard shell protects the kernel for many months |

## insect (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0.15 | 0.1 - 0.2 | g a gram: about 15% fresh (termites 50-60% of dry weight) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 1.5 | 1.1 - 1.9 | kcal a gram of termites as eaten (about 1.1-1.9) |
| residue | 0.075 | 0.03 - 0.12 | g a gram (chitin; 0.05 g a kcal: entry 266) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1050 | - | assumption |
| water | 0.6 | 0.5 - 0.7 | termites about 55-70% water |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |

## fig (solid; family fruit)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0.7 | - | assumption: figs (Ficus) are sweet and very watery; a staple of chimpanzees wherever they grow |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0.4 | - | assumption: figs ripen dull purple-brown, less showy than a berry |
| aroma | 0.6 | - | assumption: ripe figs smell strongly and carry on the air, which is how fruit bats and monkeys find them |
| protein | 0.007 | 0.003 - 0.015 | g a gram: about 0.7% (fruit 3-8% of dry weight: entry 123, remembered conversions) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0.43 | 0.35 - 0.55 | assumption: fresh figs about 0.4-0.5 kcal a gram |
| residue | 0.08 | 0.04 - 0.15 | g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 950 | 800 - 1100 | assumption: fresh fruit near water |
| water | 0.84 | 0.75 - 0.9 | assumption: figs are among the wettest fruit |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 4 | - | assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313) |
| holdN | 1.5 | 0.2 - 8 | assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found |
| season | 0 | - | assumption: figs fruit out of step with the rains, which is why they matter in the lean months (asynchronous fruiting in Ficus) |

## grewiaBerry (solid; family fruit)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0.65 | - | assumption: Grewia berries are sweet and slightly sharp; eaten across the African savanna |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0.3 | - | assumption: the sharpness that goes with the sweetness |
| colour | 0.9 | - | assumption: ripens bright red-orange, which is what a three-cone eye picks out against green |
| aroma | 0.2 | - | assumption: little scent; found by eye, not by nose |
| protein | 0.007 | 0.003 - 0.015 | g a gram: about 0.7% (fruit 3-8% of dry weight: entry 123, remembered conversions) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0.6 | 0.45 - 0.8 | assumption: small dense berries |
| residue | 0.08 | 0.04 - 0.15 | g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 950 | 800 - 1100 | assumption: fresh fruit near water |
| water | 0.7 | 0.6 - 0.8 | assumption |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 4 | - | assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313) |
| holdN | 1.5 | 0.2 - 8 | assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found |
| season | 0.35 | - | assumption: ripens after the rains |

## marula (solid; family fruit)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0.55 | - | assumption: Sclerocarya birrea, juicy and sweet-sharp |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0.5 | - | assumption: markedly sharp, and rich in vitamin C |
| colour | 0.8 | - | assumption: ripens yellow and falls to the ground, where it ferments |
| aroma | 0.8 | - | assumption: windfall marula smells strongly as it ferments, which draws elephants and much else |
| protein | 0.007 | 0.003 - 0.015 | g a gram: about 0.7% (fruit 3-8% of dry weight: entry 123, remembered conversions) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0.4 | 0.3 - 0.55 | assumption |
| residue | 0.08 | 0.04 - 0.15 | g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 950 | 800 - 1100 | assumption: fresh fruit near water |
| water | 0.85 | 0.75 - 0.92 | assumption: very juicy |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 4 | - | assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313) |
| holdN | 1.5 | 0.2 - 8 | assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found |
| season | 0.5 | - | assumption: fruits at the end of the wet season |

## desertDate (solid; family fruit)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0.3 | - | assumption: Balanites aegyptiaca, faintly sweet flesh over a hard oily kernel |
| bitter | 0.5 | - | assumption: the flesh is bitter with saponins, which is why it is a famine food rather than a favourite |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0.7 | - | assumption: ripens yellow |
| aroma | 0.3 | - | assumption |
| protein | 0.007 | 0.003 - 0.015 | g a gram: about 0.7% (fruit 3-8% of dry weight: entry 123, remembered conversions) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0.9 | 0.6 - 1.4 | assumption: flesh plus an oil-rich kernel |
| residue | 0.08 | 0.04 - 0.15 | g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 950 | 800 - 1100 | assumption: fresh fruit near water |
| water | 0.55 | 0.4 - 0.7 | assumption: drier than most |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 4 | - | assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313) |
| holdN | 1.5 | 0.2 - 8 | assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found |
| season | 0.75 | - | assumption: holds its fruit deep into the dry season, which is what makes it worth knowing |

## baobabPulp (solid; family fruit)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0.2 | - | assumption: Adansonia pulp is barely sweet |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0.8 | - | assumption: sharply sour, and among the richest known sources of vitamin C |
| colour | 0.3 | - | assumption: the pod is dull; it is known by the tree, not the colour |
| aroma | 0.1 | - | assumption: little scent |
| protein | 0.007 | 0.003 - 0.015 | g a gram: about 0.7% (fruit 3-8% of dry weight: entry 123, remembered conversions) |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 2.4 | 1.8 - 3 | assumption: dry pulp is energy-dense by weight for the same reason |
| residue | 0.08 | 0.04 - 0.15 | g undigested dry matter a gram (0.16 g a kcal: entry 266, assumption) |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 950 | 800 - 1100 | assumption: fresh fruit near water |
| water | 0.08 | 0.05 - 0.15 | assumption: the pulp is dry and powdery in the pod, which is why it keeps for months |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.05 | - | soft: a blow or an edge meets almost no resistance (Mohs-like, out of 10) |
| decayDaysAt20 | 4 | - | assumption: fallen fruit in tropical heat, taking insects and microbes together (entry 313) |
| holdN | 1.5 | 0.2 - 8 | assumption: newtons needed to pull ripe fruit from its stalk; the plant weakens it as the fruit ripens (abscission), which is why ripe fruit falls. No measured figure found |
| season | 0.8 | - | assumption: pods hang through the dry season and keep |

## bitterPith (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0.9 | 0.7 - 1 | the pith is strongly bitter with vernonioside steroid glucosides, which is why it is not a food (Huffman & Seifu 1989) |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0.1 | 0 - 0.3 | assumption: pith is chewed and the juice swallowed, so it feeds almost nothing |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1000 | - | base default |
| water | 0.8 | - | assumption: a green pith |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |
| wormCure | 0.45 | 0.15 - 0.8 | assumption: the share of the worm load a day of chewing clears. Huffman and Seifu recorded recovery within about a day and a fall in the worm count, but no measured share; to be tested at both ends |
| decayDaysAt20 | 5 | - | assumption: cut pith wilts in days |

## berry (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0.6 | 0 - 0.9 | assumption: the poisonous berries taste bitter; toxicity and bitterness correlate only loosely (Glendinning 1994) |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 1000 | - | base default: effectively lasting |
| density | 1000 | - | base default |
| water | 0 | - | base default |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0 | - | base default: nothing resists a blow or an edge until a substance says otherwise |

## pyrite (solid; family Solid)

| Property | Value | Range | Source |
|---|---|---|---|
| putrid | 0 | - | base default: no decay chemicals |
| volatility | 0 | - | base default: gives off no smell |
| sweet | 0 | - | base default |
| bitter | 0 | - | base default |
| umami | 0 | - | base default: not savoury |
| sour | 0 | - | base default: not sharp |
| colour | 0 | - | base default: 0 green or dull, 1 strongly red, orange or yellow. Only an eye with three kinds of cone (ours) tells ripe colour from green leaves |
| aroma | 0 | - | base default: gives off no scent of its own, apart from decay |
| protein | 0 | - | base default: no protein |
| heatMJkg | 0 | - | base default: does not burn |
| kcalPerG | 0 | - | base default: not food |
| residue | 0 | - | base default: nothing left undigested |
| viscosity | 1000000000000 | - | base default: a solid does not flow |
| edgeLife | 0 | - | base default: holds no edge |
| toughness | 3000 | 1000 - 10000 | assumption: brittle but heavy |
| density | 5000 | 4950 - 5100 | kg/m3, pyrite 4,950-5,100 |
| water | 0 | - | base default |
| stick | 0 | - | base default |
| loosen | 0 | - | base default |
| absorb | 0 | - | base default |
| irritant | 0 | - | base default |
| pathogen | 0 | - | base default |
| hard | 0.63 | 0.6 - 0.65 | Mohs 6-6.5 / 10 |

## Species (family tree; each inherits its family's laws)

| Species | Family | Body kg | Maturity (years) | Lifespan (years) | Hearing low-high Hz |
|---|---|---|---|---|---|
| Antelope | Herbivore | 50 | 1.5 | 15 | 23-35000 |
| Hare | Herbivore | 2 | 0.5 | 5 | 23-35000 |
| Buffalo | Herbivore | 600 | 4 | 20 | 23-35000 |
| Hyena | Carnivore | 60 | 2 | 20 | 48-40000 |
| Leopard | Carnivore | 45 | 2 | 15 | 48-40000 |
| Sabre-tooth | Carnivore | 110 | 2.5 | 15 | 48-40000 |
| Hominin | Hominin | - | 10 | 60 | 31-17600 |

## Process rates

| Rate | Value | Range | Source |
|---|---|---|---|
| washImmersedHalfMin | 15 | 5 - 60 | assumption: wading or swimming carries off half of the loosenable, unstuck part of what is on the coat in about 15 minutes |
| washRainHalfMin | 100 | 30 - 600 | assumption: rain does about a seventh of what immersion does |
| dryHalfMin | 30 | 10 - 120 | assumption: a wet coat loses half its water in about 30 minutes in warm dry air; slower in humid air |
| groomHalfMin | 200 | 60 - 600 | assumption: a groomer picks out half of what clings in the hair in about 3 hours of grooming |
| selfPickHalfMin | 2000 | 500 - 10000 | assumption: picking at oneself, far less well (two-handed social grooming cleans better: Zamma 2011) |
| irritantPainPerHour | 0.012 | 0.004 - 0.04 | assumption: discomfort an hour at a heavy coating of a full irritant |
| heavyGrams | 30 | 10 - 100 | assumption: grams of paste that make a heavy soiling of the coat |
| eatInfectPerHour | 0.002 | 0.0004 - 0.008 | assumption: chance an hour of eating with a heavy pathogen load on the coat that a gut upset follows |
| digPry | 0.4 | 0.2 - 0.6 | from the registered stick chance (0.55 - 0.15 bare) |
| digEdge | 0.25 | 0.1 - 0.4 | from the registered flake chance (0.40 - 0.15) |
| digMass | 0.15 | 0.05 - 0.3 | from the registered stone chance (0.30 - 0.15) |
| soakWaterHalfMin | 10 | 3 - 60 | assumption: a small spill of water soaks into dry savanna soil in minutes (infiltration of sandy loam about 10-30 mm an hour) |
| groundDryHalfMin | 120 | 30 - 600 | assumption: what stays on the surface dries in a couple of hours in warm air |
| bloodShed | 0.012 | 0.005 - 0.03 | assumption: share of body weight shed as blood on the ground at a kill (blood is about 7% of body weight; part spills) |
| insensibleL70 | 0.8 | 0.6 - 1 | L a day through breath and skin at 70 kg (US National Academies DRI: insensible loss about 0.7-0.9 L) |
| urineMinL70 | 0.5 | 0.4 - 0.6 | L a day, the least urine that carries off the day's wastes at 70 kg (Brandis, Fluid Physiology; DRI) |
| stoolWaterL70 | 0.15 | 0.1 - 0.2 | L a day of water in stool at 70 kg (DRI: 100-200 mL) |
| metabolicWaterPerKcal | 0.12 | 0.11 - 0.13 | mL of water made a kcal burned (oxidation of a mixed diet: about 0.11-0.13) |
| heatH | 9 | 6 - 12 | W/m2 a degree, combined convection and radiation (textbook) |
| heatSkin | 35 | - | C, skin temperature |
| heatShadeCut | 0.6 | 0.45 - 0.8 | share of the sun's heating cut by tree cover (canopies cut sunlight 45-80%) |
| heatEMax | 130 | 107 - 160 | W, the most a haired body sheds by sweating and panting (107-160: Ruxton & Wilkinson, re-run by David-Barrett & Dunbar 2016) |
| heatLethal | 42.5 | 41.6 - 43.8 | C core, heatstroke death (people about 41.6-42; monkeys all died at 43.8) |
| heatHarm | 40 | - | C core, damage begins |
| apeTurnoverMlPerKcal | 2.8 | 2.6 - 3 | mL of water turned over a kcal spent, great apes (Pontzer et al. 2021: about 2.79) |
| petRefMmDay | 5.5 | 4 - 7 | mm a day potential evaporation at the reference (central Afar about 2,000 mm a year: Copernicus 2024) |
| petRefT | 27 | 25 - 29 | C, the valley's mean air temperature (model climate, entry 248) |
| petRefRH | 0.5 | - | relative humidity at the reference |
| petPerDegree | 0.06 | 0.05 - 0.07 | share a degree (saturation vapour pressure rises about 6-7% a degree) |
| openWaterFactor | 1 | 0.7 - 1.3 | open water evaporates about as fast as the reference (pan and lake coefficients 0.7-1.3) |
| sandShield | 0.1 | 0.03 - 0.3 | assumption: a dry sand surface cuts evaporation from water beneath by about 90% (water lies protected in sand: Tsavo Trust) |
| seepClayMmDay | 4.5 | 1 - 10 | assumption: seepage through a clay pan floor (1-10 mm a day) |
| seepSandMmDay | 2 | 0.5 - 5 | assumption: water drains along a sand bed (downstream) a day |
| panCatch | 10 | 3 - 30 | squares of land whose run-off a pan collects (entry 240: an assumption; low spots gather the run-off around them) |
| panMaxMm | 1000 | 300 - 2000 | mm, the deepest pans (entry 240: up to about 1 m; seasonal pans and waterholes) |
| sandCatch | 15 | 5 - 40 | assumption: a sand bed takes the run-off of about 15 times its own area (so about 20 mm of rain fills it) |
| holeCatch | 15 | 5 - 40 | assumption: a tree hole takes the rain running down about 15 times its opening (stemflow; about 10 mm fills it) |
| sandStoreMm | 300 | 100 - 600 | assumption: water a full sand bed holds (porosity about 0.3 over about 1 m) |
| holeDepthMm | 150 | 50 - 400 | assumption: water depth of a full tree hole |
| holeShade | 0.9 | 0.5 - 1 | assumption: a hole in a trunk is a little shaded |
| treeRiseDays | 3380 | 1500 - 8000 | days for woody cover to close most of the way to what the soil allows (years: savanna woody cover changes over decades) |
| treeFallDays | 1690 | 700 - 5000 | days for woody cover to thin toward a drier capacity |
| leafRiseDays | 30 | 10 - 60 | days for young leaves to flush after the rains begin (weeks; entry 233) |
| leafFallDays | 15 | 5 - 40 | days for young leaves to harden or drop as the soil dries |
| rootRegrowDays | 792 | 365 - 1500 | days for a dug-out patch of roots and tubers to regrow fully (about 2 years; entry 233) |
| grassGrowPerDay | 0.0339 | 0.015 - 0.06 | share a day grass spreads from what is left, in full growing weather (about 12 weeks to recover: entry 233) |
| lightIgnition | 0.01 | 0.002 - 0.05 | chance one ground strike lights fully dry fuel (no per-strike figure for African savanna found; lightning lights about a third of southern African wildfires today, where people light the rest; lightning fires come when the lightning peak meets dry fuel: Nature Geoscience 2023) |
| topSoilMm | 50 | 25 - 100 | assumption: plant-available water in the top 30 cm where most grass roots are (about 40-60 mm in sandy loam) |
| cureBelow | 0.3 | 0.15 - 0.45 | assumption: below this share of the top soil store the grass stops growing and cures |
| greenAbove | 0.6 | 0.4 - 0.8 | assumption: above this share the grass greens up again |
| cureHalfDays | 14 | 7 - 28 | half of the green grass cures in about 2 weeks of dry top soil, so it is nearly all cured in 6-10 weeks (CFA grassland curing guide: 6-10 weeks) |
| greenHalfDays | 4 | 2 - 10 | assumption: after soaking rain half the grass is green again in about 4 days (savanna green flush within 1-2 weeks of the first rains) |
| fireMx | 0.25 | 0.12 - 0.4 | moisture of extinction of tall grass fuel (Rothermel 1972 fuel model 3: 25%; short grass 12%, some savanna grasses up to 40%) |
| liveGrassMoisture | 1.5 | 1 - 2.5 | moisture content of green grass, g water a g dry (live herbaceous fuel about 100-250%) |
| fireGrassLoad | 0.7 | 0.5 - 1 | fire a full grass cover carries (grass carries savanna surface fires) |
| fireTreeLoad | 0.2 | 0.05 - 0.5 | fire full tree cover adds (crown fires are rare in savanna: entry 232) |
| fireStickLoad | 0.08 | - | fire a fallen branch adds |
| fireGrassBurn | 0.5 | 0.3 - 0.8 | share of grass burned a step at full fire (a 250 m square burns out in about two steps; spread 0.12-0.14 m/s, Lamto) |
| fireTreeBurn | 0.005 | 0.001 - 0.02 | share of tree cover lost a step at full fire (most savanna trees survive a grass fire: Laikipia) |
| fireFollow | 0.7 | 0.5 - 0.9 | share of the gap to what its fuel can carry a square's fire closes in a step |
| fireSpread | 0.25 | 0.1 - 0.4 | chance a step a full fire lights a full, dry neighbour (before wind and slope) |
| ambientQuietDb | 25 | 20 - 35 | dB, background of quiet wild country (rural night about 20-30 dB) |
| ambientRainAddDb | 15 | 10 - 25 | dB added by rain on vegetation (rain noise about 40-50 dB) |
| startleDb | 85 | 80 - 90 | dB at the ear that startles (humans about 80-90 dB: Davis 1984) |
| unseenSense | 0.5 | 0.2 - 0.8 | assumption: how strongly an unseen creature in the same square is noticed by sound and smell, against seeing it (no measured figure; detection of stalking predators is mostly visual and short-range: Isbell et al. 2018) |
| fireCrackleDb1m | 95 | 80 - 110 | assumption: a burning patch of grass and wood crackles loudly at about 95 dB at 1 m (no measured grassfire level found); animals react to fire crackle (reed frogs flee: Grafe et al. 2002; bats wake from torpor; fence lizards: Alvarez-Ruiz et al. 2023) |
| fireCrackleHz | 1000 | 300 - 3000 | assumption: broadband crackle, taken at 1 kHz |
| thunderDb1m | 160 | 150 - 170 | dB at 1 m equivalent (about 120 dB at 100 m; 165-180 dB near the channel) |
| thunderDayKm | 16 | 10 - 20 | km, thunder heard by day before the acoustic shadow (NOAA: usually about 16 km) |
| thunderNightKm | 25 | 20 - 30 | km on a still night (rarely beyond 20-25 km: Met Office) |
| milkWater | 0.87 | 0.85 - 0.9 | share of water in primate milk (great ape milk about 87-89% water: Milligan 2008; human 87%) |

## Illnesses (entry 303; each behind its own switch)

| Number | Value | Range | Source |
|---|---|---|---|
| malariaDaily | 0.03 | 0.01 - 0.08 | assumption: daily chance of a new bout at the warmth optimum, wet ground, no immunity; gives about 30-50% of the young infected at a time with 30-day bouts (wild chimpanzees 30-50% infected: faecal surveys, PMC9515101) |
| malariaDays | 30 | 10 - 90 | assumption: a bout lasts about a month (chronic, low-grade in apes) |
| malariaOptT | 24.5 | 23 - 26 | C: infection probability in wild chimpanzees peaks near 24.5 C (Nature Comms Biol 2022, s42003-022-03962-0) |
| malariaWidthT | 5 | 3 - 8 | assumption: C either side of the optimum where transmission falls to about a third |
| malariaImmuneBouts | 3 | 1 - 6 | assumption: after a few bouts adults are largely protected (Taï: detection falls with age, adults immune) |
| malariaCost | 0.08 | 0.02 - 0.2 | assumption: a fever adds about 8% to the day's energy use (human fever: about 10-13% a degree C; ape malaria is mild) |
| wormHalfDays | 180 | 60 - 400 | assumption: half the worm load is lost in about 6 months without new infection (nodular worms live months to years) |
| wormUptakePerHour | 0.004 | 0.001 - 0.02 | assumption: load picked up an hour of eating where dung lies, in wet weather |
| wormCost | 0.05 | 0.01 - 0.15 | assumption: a full worm load costs about 5% of the day's energy (hosts reallocate energy to fight helminths: baboons, PMC7540947) |
| biteRatePerYear | 0.0044 | 0.002 - 0.02 | snakebites a person a year on the ground: Samburu nomads, Kenya, 2.2% bitten in 5 years (research.rug.nl, snakebite prevalence) |
| biteDeath | 0.1 | 0.05 - 0.25 | assumption: share of untreated bites that kill (Samburu with some treatment: about 6% of bites; untreated puff adder and cobra bites more) |
| carcassShare | 0.05 | 0.01 - 0.2 | assumption: share of plant-eaters dying of something other than hunters whose carcass carries a deadly germ (anthrax kills grazers in savannas, mostly late in the dry season; no share found) |
| carcassCatch | 0.3 | 0.1 - 0.8 | assumption: chance that eating from such a carcass makes one ill |
| carcassDays | 4 | 2 - 7 | assumption: days from the meal to the crisis |
| carcassDeath | 0.4 | 0.2 - 0.7 | assumption: share of the ill who die (untreated gut anthrax in people is often fatal; uncertain) |
| outbreakWetFactor | 2 | 1 - 4 | assumption: outbreaks start this many times more often in the rains than in the dry months, the same number a year (illness and some gut parasites rise in wet seasons in chimpanzees; not all studies agree: PMC6053983) |
| fruitFallShare | 0.5 | 0.2 - 0.8 | assumption: the share of ripe fruit leaving the tree that reaches the ground still edible, the rest being eaten in the canopy by birds and monkeys or spoiling there. No measured share found; fallen fruit is abundant enough that its density on the ground is used to measure food availability in chimpanzee studies (Kibale transects) |
| fruitFallenDays | 4 | 2 - 10 | assumption: days fallen fruit stays worth eating in tropical heat before insects, rot and other animals take it. No figure found; it ferments rather than simply vanishing (overripe fallen fruit in African ape ancestry: Bioscience 2025) |
| orbitalPeriodYears | 21000 | 19000 - 41000 | years in the slow climate cycle that drives East African wet and dry phases. Our period is one of the named episodes of precessionally forced extreme variability (2.7-2.5 Ma, with 1.9-1.7 and 1.1-0.9 Ma: Trauth et al. 2007); the Barsemoi diatomites show an extensive lake cycling with precession between 2.70 and 2.55 Ma (Wilson et al. 2014, Geology). Precession is about 21,000 years; one central Kenya record instead finds obliquity, about 41,000 years (Wilson et al.), so the range covers both and both are to be tested |
| orbitalAmplitude | 0.4 | 0.2 - 0.8 | assumption: how far the rain swings either side of the station record across that cycle (0.4 = 40% wetter at the peak, 40% drier at the trough). No amplitude figure found; the Barsemoi record swings between a deep lake and no lake, so it is large |
| orbitalFastYears | 1500 | 1400 - 1700 | years over which a wet or dry phase can turn (the lake transitions show millennial cyclicity of about 1,400-1,700 years, like Dansgaard-Oeschger events: Wilson et al. 2014) |
| waterCampPull | 0 | -3 - 5 | CONTESTED, so it starts at nothing and must be tested both ways. For: primates in dry habitats frequently sleep close to drinking water, and savanna chimpanzees sleep in valley forests where water pools in the dry season (Kyoto, s10329-013-0400-4). Against: predators gather at water in droughts because prey do (PMC9774585), lions' preferred prey avoid risky waterholes, lemurs treat waterholes as a predation cue and avoid them at times, and one Guinea baboon study puts riverside sleeping down to tall trees and shade rather than water. A negative value means they keep away from water at night, which the evidence allows |
| dryTetherPull | 1.5 | 0.3 - 4 | assumption (the better supported half): the pull back toward a remembered water place when the land is dry, before thirst has set in. In dry periods chimpanzee ranges contract around a fallback water source and every core area held one (Kent dissertation). A pull, not a leash: the brain can override it. Note against it: in droughts predators gather where the prey do, so staying near water carries its own risk - which is why this is a pull on the RANGE and not a pull to sit at the water |
| dryTetherSoil | 0.35 | 0.2 - 0.5 | assumption: the soil wetness (0-1) below which the land counts as dry and the tether begins to pull |
| kinDistressWeight | 0.5 | 0.1 - 1.2 | assumption: how heavily the heard distress of someone close weighs in the hearer's own discomfort, beside grief (0.8) and missing someone (0.5); no figure exists, and it is scaled by closeness and by the hearer's inborn feeling for others |
| kinDistressFloor | 0.5 | 0.3 - 0.8 | assumption: how bad hunger, thirst or pain must be (0-1) before a call carries distress a hearer can feel |
| wellSlumpDays | 3 | 1 - 10 | assumption: days for a scoop hole dug in a dry sand bed to slump back in (no figure found; chimpanzees and elephants reuse wells for days) |
| shellKeepDays | 2 | 0.5 - 7 | assumption: days a struck, cracked nut stays cracked where it lies before it is eaten, taken or rots |
| loosenKeepDays | 2 | 0.5 - 7 | assumption: days loosened soil at a dig stays loose before rain and drying pack it again |
| cancerYearlyAt40 | 0.004 | 0.001 - 0.02 | assumption: chance a year that a cancer starts in a 40-year-old; no incidence figure for wild apes or foragers exists. Set so that cancer is virtually absent before 40, as among wild Ache (cancer is virtually unknown in non-elderly subjects; only older individuals die of it: PubMed 24228924), and kills a few percent of the few who grow old |
| cancerAgePower | 5 | 3 - 6 | cancer incidence rises steeply with age, roughly as the fifth power (the Armitage-Doll multistage model, a textbook result; cited from knowledge, not from a page read here) |
| cancerMonths | 6 | 2 - 18 | assumption: months from a cancer starting to death, with wasting throughout (no figure for untreated wild animals) |
| cancerWasting | 0.25 | 0.1 - 0.5 | assumption: share added to the day's energy use at the end of that course (wasting) |
| heatPullStart | 0.3 | 0.15 - 0.5 | assumption: felt heat (0-1) above which the inborn pull to cool shade begins; moving to a comfortable temperature is an innate behaviour in warm-blooded animals (PMC5503995), and the heat-sensing cells are responsive from birth (PMC1280572), but no threshold figure exists |
| heatPullStrength | 3 | 1 - 6 | assumption: how strongly that pull weighs against hunger, thirst and fear (the old, unregistered value); tested at both ends |
| fallPerNight | 0.0003 | 0.0001 - 0.002 | assumption: chance a night of a fall from the sleeping tree: about one in 9 years (Taï: 12 falls observed in 17 years in one community, an undercount; Kibale: 10% of found corpses died of falls: PMC10550937) |
