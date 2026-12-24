# Heat physics for ~2.5 Ma East African hominins (30-45 kg, savanna-woodland)

Researched 14 Dec 2026. Purpose: put numbers and sources behind the heat-load formula
`heat load = (air T + work heat − tolerance + sun term − water term) / 12 °C`, clamped 0-1,
with the new "sun heat" term and the unsourced "standing in water cools 6 °C".

How to read the tags:
- **[measured]** a number someone measured
- **[model]** a number from a published model (its assumptions, not a measurement)
- **[secondary]** a number I saw only in a review, abstract, press piece or search snippet; I could not check the full paper
- **[inference]** my own arithmetic or reasoning; not a published number

---

## Findings

### 1. Sun vs shade: globe / operative temperature

**F1. The "~8 °C" study is Dzyuban et al. 2022, Phoenix bus stops (not savanna).** [measured]
Int J Biometeorol 66:345-? (Special Issue), "Public transit infrastructure and heat perceptions in hot and dry climates", Table 2, June-July 2018, Kestrel 4400 small black globe at 1.1 m.
- Morning: air 34.6 °C (sun sites) vs 33.6 (shade). Globe 43.3 (sun) vs 35.1 (shade). **Sun-shade globe difference 8.2 °C.**
- Afternoon: air 41.8 vs 41.2. Globe 52.0 vs 44.3. **Sun-shade difference 7.7 °C.**
- So globe in sun was ~9-10 °C above air; globe in shade was still 1.5-3 °C above air.
- The authors warn that the small Kestrel globe **over-reads** in sun compared with a standard 150 mm globe.
- Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC8807448/ (full text read through Europe PMC)

**F2. African grassland data from Hetem et al. 2007: standard globe in sun ~10-11 °C above shade air. Entering shade dropped globe by 7-14 °C.** [measured]
J Exp Zool 307A:342-356. Lichtenburg, South Africa (26°S, 1450 m), open grassland with scattered trees, September 2003 (spring), mostly cloudless.
- Hourly mean air temperature ranged 10-27 °C (absolute max 35 °C). Hourly mean **standard (150 mm) black globe** temperature ranged 9-38 °C (absolute max 45 °C). That puts the midday globe about 11 °C above air (hourly means).
- Horse entering shade at 12:25: standard globe **37 °C → 23.3 °C** (−13.7 °C).
- Impala in shade: 24.7 ± 0.8 °C vs exposed station 31.4 ± 1.3 °C (−6.7 °C).
- **Wind matters as much as sun.** A wildebeest lying or sheltering from a ~3 m/s wind while still in sun had a globe reading of 31.7 ± 2.5 °C, against 22.3 ± 3.0 °C at the exposed station (+9.4 °C), and up to 10 °C higher in the morning.
- Peak photosynthetically active radiation (PAR) was about 1800 µmol/m²/s at 13:00, with maxima above 2000.
- Source: https://wiredspace.wits.ac.za/bitstreams/6247092f-b127-45f6-a7c9-bc80726505c7/download

**F3. Savanna black-globe ranges (southern Africa; 30 mm mini-globe in the open).** [measured]
- Okavango Delta, Botswana (Mole et al. 2016, Conserv Physiol 4:cow044). Hot-dry season: globe ranged 11-50 °C, mean daily maximum 42.6 ± 4.6 °C. Cool season: mean daily maximum 34.7 ± 6.2 °C. Globe peaked at about 14:00.
  - Elephants were most likely to seek shade and rest at globe > 35 °C, to wet themselves at > 33 °C, and fed less above 33 °C.
  - Air and globe temperatures were correlated (rs = 0.96), but the paper does not report the air-globe difference.
  - https://pmc.ncbi.nlm.nih.gov/articles/PMC5066386
- Kalahari, Botswana (Boyers et al. 2019, Conserv Physiol coz064). Mean daily maximum globe was 42.7 ± 2.7 °C (hot-wet season) and 42.1 ± 2.8 °C (hot-dry). Absolute maximum was 51 °C. https://pmc.ncbi.nlm.nih.gov/articles/PMC6839429

**F4. Tree canopies in African savanna cut sunlight by 45-80%. They also lower the air maximum by up to ~6 °C and the soil by 5-10 °C.** [secondary, FAO review]
- Belsky et al. 1989/90, Tsavo, Kenya (J Appl Ecol): irradiance under *Acacia tortilis* and baobab was 45-65% lower, and still 30-40% lower under leafless dry-season trees. Soil at 5 cm was at least 5-9 °C cooler under trees than in open grassland.
- Akpo & Grouzis 1996, Sahel savanna, Senegal: about 20% of midday radiation reaches the ground under *A. tortilis* and *Balanites*. Maximum air temperature was up to 6 °C lower under canopies.
- Range across parkland studies: trees intercept 20-80% of incoming sun, depending on size and species.
- Source: FAO "Agroforestry parklands in sub-Saharan Africa", ch. on microclimate: https://www.fao.org/4/x3940e/X3940E05.htm
- Belsky paper record: https://www.britishecologicalsociety.org/applied-ecology-resources/document/19900641528/

**F5. Better metric statement (Mitchell et al. 2024).** Black-globe temperature measured on or near the animal, not air temperature, is the relevant measure of radiant heat load. J Exp Biol 227, "Measurement of microclimates in a warming world: problems and solutions". [secondary: abstract only] https://repository.up.ac.za/handle/2263/102090

### 2. Solar radiation at midday, East Africa

**F6. Models of hominin heat load use 865 W/m² as the midday clear-sky maximum.** [model]
Ruxton & Wilkinson 2011 (PNAS 108:20965-20969) use 865 W/m² maximum solar radiation with 40 °C maximum air temperature on a "hot, cloudless equatorial day". The same parameters are kept by Dávid-Barrett & Dunbar 2016.
- Daytime shape: S(t) = Smax·sin(π(t−6)/12) for 06:00-18:00.
- Diffuse sky radiation = S/9.
- Ground reflectivity = 15%.
- Sources: https://pmc.ncbi.nlm.nih.gov/articles/PMC3248486 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC4874949

**F7. Measured East African midday W/m² values: not found.** Kenyan studies report daily totals instead, e.g. 3-7 kWh/m²/day for Thika-Nairobi (Wasike 2015 MSc, JKUAT) and about 5.5 kWh/m²/day for Ethiopia. A preprint notes that Africa has very few ground pyranometers. See Gaps.
- http://ir.jkuat.ac.ke/bitstream/handle/123456789/1643/Wasike,%20Nahashon%20Wanyonyi%20-%20MSc.%20Physics%20-2015.pdf
- https://www.preprints.org/manuscript/202101.0545/v1/download

### 3. Radiant load: biped vs quadruped, hair, sweating capacity

**F8. Ruxton & Wilkinson 2011 (PNAS) model parameters and results.** [model; read in full text on PMC]
- Female model: 30 kg, 1.07 m² skin, walking at 1.2 m/s, metabolic heat 209 W.
- Male model: 55 kg, 1.6 m², 334 W (they say a 45 kg male gives the same qualitative result).
- Share of skin in direct sun:
  - Biped: 8% with the sun overhead, up to 23% near dawn and dusk.
  - Quadruped: 18% overhead, up to 21% near dawn and dusk.
- Maximum sweat evaporation: 500 W/m² on bare skin, 100 W/m² under thick hair. That gives a 30 kg body 107 W if hair-covered and 473 W if mostly hairless (15% hair cover).
- Hair-covered 30 kg walker at midday: excess heat about 150-170 W, more than sweating can remove. Hairless walker: 350-400 W, which sweating can cover.
- "A 1 °C core rise triggers heat stroke in modern humans" (their threshold). A 50 W excess raises a 30 kg body by 1 °C in about 30 min.
- **A hair-covered hominin could walk in full midday sun for only about 10-20 min before overheating.**
- Conclusion: bipedal posture gives little advantage while fur is present. Hair loss is what opened up midday activity.
- https://pmc.ncbi.nlm.nih.gov/articles/PMC3248486

**F9. Dávid-Barrett & Dunbar 2016 (J Hum Evol 94:72-82): corrections that matter for this model.** [model; full text read]
- Altitude: East African australopith sites, corrected for later tectonic sinking, average **1313 m**. Mean annual temperature at those sites is about 25 °C, not the 32.5 °C mean implied by the Ruxton & Wilkinson daily curve.
- Night: at about 1000 m in East Africa, nights are commonly 10 °C and sometimes 5 °C. That night cold makes full hair loss costly.
- Activity: primates travel only about 16-20% of the day. Chimpanzees average 17.1% (range 7.5-27.6%) and baboons 20-35%. Travel happens mostly in the morning and late afternoon, with midday rest in shade.
- They modelled shade as **cutting shortwave radiation by 50%** from 11:00 to 14:30.
- Bipedal advantage at midday: **more than 11-12%** lower heat load than a quadruped, whether furred or not. There is **no advantage in fully shaded forest.**
- https://pmc.ncbi.nlm.nih.gov/articles/PMC4874949 (also the CC-BY PDF at acris.aalto.fi)

**F10. Wheeler's original numbers (1991, 1993), popular-press level only.** [secondary]
- A quadrupedal posture receives about **60% more** direct solar radiation than a bipedal one around midday (scale model of a Lucy-sized hominin photographed along the sun's path).
- Water needed on a typical savanna day: about **5 pints** for a knuckle-walker vs about **3 pints** upright (roughly 2.8 L vs 1.7 L).
- Source: Folger, Discover, Nov 1993: https://www.discovermagazine.com/the-naked-and-the-bipedal-14055
- Primary papers, not read: Wheeler 1991a J Hum Evol 21:107-115 (doi 10.1016/0047-2484(91)90002-D); 1991b J Hum Evol 21:117-136 (doi 10.1016/0047-2484(91)90003-E); 1992 J Hum Evol 23:379-388 (doi 10.1016/0047-2484(92)90086-O).

**F11. Sweating ability, apes vs humans.**
- Human eccrine sweat-gland density is on average **10 times** that of chimpanzees and macaques, while hair-follicle density is chimp-like. Kamberov et al. 2018, J Hum Evol 125:99-105, https://pmc.ncbi.nlm.nih.gov/articles/PMC6289065 [measured]
- Humans can produce up to about **5 times** more sweat than chimpanzees. Humans raise skin blood flow 16-fold under heat, against only 3-fold in baboons (Whitford 1976; Wyss & Rowell 1976, as cited in Thompson et al. 2014, Am J Phys Anthropol, howler monkey paper). [secondary] https://dukespace.lib.duke.edu/server/api/core/bitstreams/b9a10eaa-2865-48d3-85bd-fbe94a54416d/content
- Baboons and chimpanzees do sweat under heat (moisture loss from skin rose), and their breathing rate also rose. Their rectal temperature rose but they never became hyperthermic at dry-bulb temperatures up to 40 °C, resting in a lab. Hiley 1976, J Physiol 254:657-671, PMID 815544. [measured; abstract]
- **Panting is minor in primates.** In patas monkeys (savanna monkey, 4-6 kg), total evaporative heat loss rose to **76 W/m² at 40 °C air**, of which breathing contributed only **8 W/m²** (about 10%); the rest came from sweating. Rectal temperature stayed 37.6-38.4 °C from 15-40 °C. Kolka & Elizondo 1983, J Appl Physiol 55:1603-1608, PMID 6643195. [measured; abstract]
- Human sweat rates in hot exercise are about **1-2 L/h, up to ~2.9 L/h**. For example, summer rowing averaged 1.98 L/h (range 0.99-2.92) in ACSM position stand Table 2 (Sawka et al. 2007, Med Sci Sports Exerc 39:377-390). [secondary: table row seen through search, not the full PDF] https://pubmed.ncbi.nlm.nih.gov/17277604/

### 4. Body temperature responses and limits

**F12. Namib baboons (adaptive heterothermy).** [measured; abstract level]
- Brain & Mitchell 1999, Int J Primatol 20:585-598, free-ranging chacma baboons with intraperitoneal radio transmitters: **core temperature swung by up to 5.3 °C a day and regularly exceeded 41 °C**. The daily pattern depended on whether drinking water was available. They used cool sub-surface sand to slow the daily rise.
- C. Brain's PhD (Wits, 1993): baboons used evaporative cooling **only when water was available to drink**.
- https://scilit.com/publications/8a4b0fd01c0790abd2f938347728bb27 ; https://wiredspace.wits.ac.za/items/500163cc-e5eb-42fd-bdd1-8da8a35e8309
- Mitchell, Fuller, Mitchell & Maloney (Proc Aust Physiol Pharmacol Soc 32(2) Suppl 1:104P, about 2001; the year is my reading of the volume). Captive *Papio ursinus*: daily core amplitude was about 1 °C at a constant 23 °C. A daily heat cycle (15 → 35 °C) increased it, and adding water deprivation more than doubled it. Namib baboons show more than 3 °C when hydrated and **about 5 °C when dehydrated**. Brain temperature reached 40 °C in heat-stressed, dehydrated baboons, with no selective brain cooling. https://www.aups.org.au/Proceedings/32(2)Suppl.1/104P

**F13. Daily core temperature range in primates** (Thompson et al. 2014, Table 1) [secondary compilation]:
- Captive *Pan troglodytes*: 4.0 °C (rectal).
- Wild Namib *P. h. ursinus*: 5.3 °C.
- Captive *Papio*: 1.8-2.5 °C.
- Humans: 0.5-1.6 °C.

**F14. Human danger and lethal limits.**
- Critical thermal maximum (CTM, the lowest deep-body temperature that kills) estimated at **41.6-42.0 °C** for humans. Sedated men held for 1 h at 41.6-42.0 °C survived without lasting harm. Bynum et al. 1978, Am J Physiol 235:R228-36, PMID 727284. [measured; abstract]
- Ruxton & Wilkinson used +1 °C core as their overheating threshold (F8). This is a conservative modelling choice.

**F15. Savanna chimpanzees (Fongoli, Senegal).** [secondary]
- In the hot dry season they rest more and travel less at the hottest time of day. They use caves in the dry season and **soak in pools in the hot early rainy season**. Pruetz & Bertolani 2009, PaleoAnthropology 2009:252-262. https://works.bepress.com/jill-pruetz/7
- Cave mean temperature was 24.2 °C, against 29.6 °C in nearby woodland, 26.4 °C in gallery forest and 24.6 °C in grassland (2001-2004 means; press report of Pruetz 2007, Primates). https://archive.news.iastate.edu/news/2007/apr/caves.shtml
- Urine markers show seasonal dehydration and heat stress, but no severe energy shortfall. Wessling et al. 2018, J Hum Evol 121:1-11.
- **No measured cooling effect of pool soaking was found.**

### 5. Cooling from water

**F16. Limb immersion removes 30-150 W, depending on water temperature.** [measured; abstracts]
- Feet in water after 2 h at 35 °C (subjects in protective clothing): heat loss **151 ± 15 W at 10 °C water, down to 55 ± 5 W at 30 °C water**. Water-cooled socks during treadmill walking reduced the rise of core temperature once it was above 37.5 °C. Livingstone, Nolan & Keefe 1995, Aviat Space Environ Med 66:232-237, PMID 7661832.
- Hands up to the wrist: **124 ± 14 W (10 °C water) down to 31 ± 4 W (30 °C water)**, more during harder work. This lowered the rate of core temperature rise. Livingstone, Nolan & Cattroll 1989, Aviat Space Environ Med 60:1166-1171, PMID 2604672.
- Hand-and-forearm immersion cools the core only slowly, about **0.01-0.05 °C/min (0.6-3 °C/h)** (review of firefighter cooling). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4588265/
- Some recent trials found **no** reduction in core temperature rise from feet in 20-22 °C water during resting heat exposure (2019 JAMA research letter and others, summarised in search results). Evidence is mixed.
- Whole-body cold water immersion (about 10 °C) cools heat-stroke patients at about 0.2 °C/min. Water conducts heat about **25 times** better than air.

**F17. Savanna pool water is warm.** In western Kenya, mean water temperature in small and large pools was **4-6 °C above mean air temperature**. Example: lowland Kisian air 23.4 °C, pools 27.1-27.7 °C. Paaijmans et al. 2010, Malaria J 9:196. [measured] https://pmc.ncbi.nlm.nih.gov/articles/PMC2912924

**F18. Wetting is a real behaviour in savanna mammals.** Elephants wet themselves once globe temperature passes ~33 °C (F3). Fongoli chimpanzees soak in pools (F15). Baboons use cool sand (F12). Wet skin cools by evaporation in the same way as sweat, up to the evaporation ceiling (F8: 500 W/m² bare, 100 W/m² under thick hair).

### 6. Comfort ranges (thermoneutral zones) for setting tolerance and scale

**F19. Thermoneutral zones (the air-temperature range where resting metabolism is lowest).**
- Humans, semi-nude, resting: **28-32 °C** (Stolwijk & Hardy 1966). Sweating begins around 32 °C. A metabolic upper limit exists at or below 40 °C (Henderson et al. 2021, Physiol Rep 9:e14973). [measured] https://pmc.ncbi.nlm.nih.gov/articles/PMC8374383/
- Rhesus macaque: **24.7-30.6 °C** (Johnson & Elizondo 1979). Squirrel monkey: 25-35 °C. Human zones span only about 2 °C. All via Thompson et al. 2014. [secondary]
- Non-human primate zones are 3-10 °C wide (Thompson et al. 2016, Int J Primatol 37:495). [secondary] https://dukespace.lib.duke.edu/server/api/core/bitstreams/ac09dc86-263c-49f2-9547-0d93a640ff73/content
- Chimpanzee: **about 20-29 °C** for animals used to heated winter quarters, and about 17 °C (lower) for cold-acclimated animals. Bruhn & Benedict 1936, "The respiratory metabolism of the chimpanzee", Proc Am Acad Arts Sci. [secondary: search snippet only; old captive study]
- Baboons: Hill 2006 (Am J Phys Anthropol 129:242-249, De Hoop) found baboons rest more and use more shade once temperature exceeds the "approximate thermal neutral zone". **I did not find the numbers.**

---

## Inferences (my reasoning; not published values)

**I1. Sun term size.** In open savanna at midday, a black globe reads **about 8-14 °C above shade air**. Phoenix gives 8-10 °C with an over-reading small globe; Hetem's South African grassland gives about 11 °C from hourly means and 13.7 °C from the horse entering shade. So the 8 °C the model already uses is the **lower end** for a black globe.
- But a black globe is not a hominin body. It absorbs about 95% of sunlight, faces the sun equally from all sides, and has a small surface for losing heat.
- A rough heat budget for an upright 30 kg body at noon, using Ruxton & Wilkinson's numbers (8% of 1.07 m² skin in direct sun, 865 W/m², 85% absorbed), gives about 63 W of direct sun. Diffuse and ground-reflected light add roughly 40-80 W more (my estimate).
- Dividing ~100-150 W by a whole-body dry heat-exchange coefficient of about 11-16 W per °C (h ≈ 10-15 W/m²K × 1.07 m²; assumed) gives **about 6-12 °C of "equivalent air temperature"**.
- **Suggested range for the sun term: 6-12 °C at noon for an upright body. 8 °C is a defensible central value.** A crouching or quadrupedal posture (18% of skin in direct sun) would add about 1.5-2 times more direct-beam heat.

**I2. Time of day.** Use Dávid-Barrett & Dunbar's curve sun = Smax·sin(π(t−6)/12): zero at 06:00 and 18:00, full at 12:00. Note that for an upright body the direct beam falls on more skin when the sun is low. With my linear interpolation between Ruxton & Wilkinson's 23% (dawn) and 8% (noon), direct-beam heat on a biped is about **86 W at 09:00 vs 63 W at noon**. So for bipeds the sun term is **flatter through the day** than the sine curve suggests (it peaks mid-morning and mid-afternoon). Globe temperatures themselves peak around 13:00-14:00 (F2, F3).

**I3. Tree cover.** A canopy removes 45-80% of sunlight (F4), and modellers used 50% (F9). So `sun term × (1 − 0.5 to 0.8 × tree cover)` is evidence-based. Full shade still leaves the globe 1.5-3 °C above air (F1), but because the weather input is already a shade reading, setting the shade term to about 0 is reasonable.

**I4. Wind** changes the globe-in-sun reading by up to ~10 °C (F2). If the model has wind, the sun term should shrink in strong wind. If not, this is a known simplification.

**I5. "Standing in water cools 6 °C" is plausible only as an upper-middle value, and only when the water is cooler than skin.**
- Feet or hands remove 55-150 W (F16), from adults in protective clothing (hot skin, so near maximum).
- Converted with the same 11-16 W/°C coefficient: about **3.5-5 °C equivalent for feet in 30 °C water**, and about **6-9 °C for ~100 W** (wading in cooler water or a larger area wet).
- But savanna pools run 4-6 °C **warmer** than air (F17). On a hot afternoon (air 30-35 °C), pool water is probably near or above skin temperature (~33-35 °C), so immersion cooling would approach zero (inference; no midday pool data).
- Shaded rivers and springs would be cooler (no data found).
- Suggested: make the water term depend on (skin temperature ≈ 34 °C − water temperature), or use **about 2-5 °C for wading in warm savanna water**, with 6 °C as the cool-water case. Splashing or soaking that wets the skin adds evaporation (like sweat), which for a furred body is capped at about 100 W/m² (F8).

**I6. How fast does a 30-45 kg body heat up?**
- Heat stored per °C = mass × 3.47 kJ/kg/°C (standard body specific heat; I did not separately verify it here). That is 104 kJ/°C at 30 kg and 156 kJ/°C at 45 kg.
- So **every 50 W of heat the body cannot shed raises core temperature about 1.7 °C/h at 30 kg, or 1.2 °C/h at 45 kg.**
- Ruxton & Wilkinson's 150-170 W excess (furred, walking, midday, 40 °C air) means **about 5 °C/h at 30 kg, or 3.5 °C/h at 45 kg**. That matches their "10-20 min to overheat" with a +1 °C threshold.
- A resting animal in shade makes far less heat, roughly 40-50 W resting metabolism for 30 kg (from Kleiber's rule; not checked against a source).

**I7. Danger band for core temperature.**
- Normal is about 37 °C.
- Human heat stroke threshold is usually given as above 40 °C (clinical; not re-checked here). Human lethal range: 41.6-42 °C (F14).
- Namib baboons tolerate above 41 °C when short of water (F12).
- So a hominin has roughly **3-4 °C of core headroom**, and at 1.5-5 °C/h of unshed heat that lasts **about 40 min to 3 h** of uncompensated exposure.

**I8. The "/12 °C" scale.**
- Tolerance near the top of the thermoneutral zone (about 29-32 °C for apes and humans; F19) plus 12 °C puts full heat load (1.0) at an **operative temperature of about 41-44 °C**.
- That is where elephants stop feeding and seek shade (globe > 33-35 °C; F3), and where African savanna globes peak on hot days (42-51 °C; F3).
- It also fits behaviour: baboons and chimps rest in shade at midday instead of travelling (F9, F15).
- I see no evidence-based reason to change 12. A defensible range is **about 10-15 °C**. The width of primate comfort zones (3-10 °C; F19) argues against going much below 10.
- This remains a model choice, not a measured constant. The hard physiological anchors are 3-4 °C of core headroom (I7) and the heating rates (I6).

**I9. Hair.** Under thick hair the evaporation ceiling is about 1/5 of bare skin (100 vs 500 W/m²; F8). Human-like sweat-gland density did not exist yet; apes have about 1/10 of it (F11). So a 2.5 Ma hominin's sweating should be modelled as ape-like (low) unless the project deliberately assumes early hair loss. The timing of hair loss is disputed: about 3 Ma in Ruxton & Wilkinson, later with *Homo* in Dávid-Barrett & Dunbar.

---

## Gaps

- **G1.** No **East African** (Kenya, Tanzania, Ethiopia) measured sun-vs-shade black-globe study was found. The best savanna-type data are southern African (Lichtenburg, Okavango, Kalahari), and the 8 °C figure comes from urban Phoenix.
- **G2.** No **measured midday W/m²** for an East African savanna station was found. Only modelled values (865 W/m²) and daily totals (3-7 kWh/m²/day) exist. Converting Hetem's PAR (about 1800 µmol/m²/s) gives about **840 W/m²** (inference, using ~4.57 µmol/J and PAR ≈ 47% of total sunlight).
- **G3.** Wheeler 1991a/b and 1993 primary papers not read. The "60% more radiation for quadrupeds" and water figures are from popular press.
- **G4.** No published W-to-°C conversion of solar load on a standing body was read. Breckenridge & Goldman 1971, "Solar heat load in man", J Appl Physiol 31:659-663, is the key source but was not accessible. I1 is my own estimate.
- **G5.** **Baboon thermoneutral zone in °C** (Hill 2006; Stelzner & Hausfater 1986) not found. The chimpanzee zone (20-29 °C) rests on a 1936 captive study seen only as a snippet.
- **G6.** No measured **rate of core temperature rise in sun** for free-ranging primates without water. Only daily ranges (up to 5.3 °C) and lab data exist.
- **G7.** **No measured cooling effect of pool soaking for any primate** (Fongoli is descriptive only). No midday temperatures for savanna pools or rivers. Immersion data come from human limbs, not wading hominins.
- **G8.** **Lethal core temperature for non-human primates** not found. Namib baboons tolerate above 41 °C. Human lethal range is 41.6-42 °C.
- **G9.** No primate data on how much **panting** can remove at full effort. Patas data suggest breathing gives only about 10% of evaporative loss.
- **G10.** Sweat-rate figures for chimpanzees in g/m²/h (Whitford 1976) not obtained. Only the "humans up to 5×" comparison.
