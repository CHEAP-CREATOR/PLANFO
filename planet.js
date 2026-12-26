const planets = {
  Mercury: {number:"01", type:"Terrestrial planet", diameter:"4,879 km", distance:"57.9 million km", year:"88 Earth days", day:"58.6 Earth days", moons:"0", temperature:"167°C average", gravity:"3.7 m/s²", atmosphere:"Almost none; oxygen, sodium and hydrogen", rings:"None", composition:"Rocky, iron-rich planet", description:"The smallest planet and the closest world to the Sun. Mercury is a heavily cratered, airless planet where temperatures swing dramatically between day and night.", fact:"A single year on Mercury lasts only 88 Earth days, but one solar day lasts about 176 Earth days."},
  Venus: {number:"02", type:"Terrestrial planet", diameter:"12,104 km", distance:"108.2 million km", year:"225 Earth days", day:"243 Earth days", moons:"0", temperature:"464°C average", gravity:"8.87 m/s²", atmosphere:"Carbon dioxide with sulfuric-acid clouds", rings:"None", composition:"Rocky planet", description:"Venus is wrapped in thick clouds of sulfuric acid and a dense carbon-dioxide atmosphere. It is the hottest planet in the solar system.", fact:"Venus rotates backward compared with most planets, so the Sun would rise in the west."},
  Earth: {number:"03", type:"Ocean world", diameter:"12,742 km", distance:"149.6 million km", year:"365.25 days", day:"23 hours 56 minutes", moons:"1", temperature:"15°C average", gravity:"9.81 m/s²", atmosphere:"Nitrogen and oxygen", rings:"None", composition:"Rocky, ocean-covered planet", description:"Our home is the only known world where liquid surface oceans and life thrive. It has a protective atmosphere and a powerful magnetic field.", fact:"Earth is the densest planet in the solar system and is protected by a strong magnetic field."},
  Mars: {number:"04", type:"Terrestrial planet", diameter:"6,779 km", distance:"227.9 million km", year:"687 Earth days", day:"24 hours 37 minutes", moons:"2", temperature:"−63°C average", gravity:"3.71 m/s²", atmosphere:"Thin carbon dioxide atmosphere", rings:"None", composition:"Rocky, iron-rich planet", description:"Mars is a cold desert world marked by enormous volcanoes, deep canyons, polar ice caps, and traces of ancient flowing water.", fact:"Olympus Mons on Mars is the largest known volcano in the solar system."},
  Jupiter: {number:"05", type:"Gas giant", diameter:"139,820 km", distance:"778.5 million km", year:"11.86 Earth years", day:"9 hours 56 minutes", moons:"95", temperature:"−110°C average", gravity:"24.79 m/s²", atmosphere:"Hydrogen and helium", rings:"Faint rings", composition:"Hydrogen and helium gas giant", description:"Jupiter is the largest planet, a massive world of colorful clouds and powerful storms. It has a faint ring system and a large family of moons.", fact:"The Great Red Spot is a storm that has been observed for more than 150 years."},
  Saturn: {number:"06", type:"Gas giant", diameter:"116,460 km", distance:"1.43 billion km", year:"29.4 Earth years", day:"10 hours 42 minutes", moons:"146", temperature:"−140°C average", gravity:"10.44 m/s²", atmosphere:"Hydrogen and helium", rings:"Large, prominent rings", composition:"Hydrogen and helium gas giant", description:"Saturn is famous for its spectacular rings, made mostly of countless pieces of ice and rock. It is a low-density world with powerful winds.", fact:"Saturn is less dense than water; in a sufficiently large ocean, it would float."},
  Uranus: {number:"07", type:"Ice giant", diameter:"50,724 km", distance:"2.87 billion km", year:"84 Earth years", day:"17 hours 14 minutes", moons:"28", temperature:"−195°C average", gravity:"8.69 m/s²", atmosphere:"Hydrogen, helium and methane", rings:"Dark narrow rings", composition:"Water, methane and ammonia ices", description:"Uranus is a blue-green ice giant composed of water, methane, and ammonia beneath a hydrogen-rich atmosphere. It rotates almost completely sideways.", fact:"Uranus has an axial tilt of about 98 degrees, causing extreme seasons."},
  Neptune: {number:"08", type:"Ice giant", diameter:"49,244 km", distance:"4.50 billion km", year:"164.8 Earth years", day:"16 hours 6 minutes", moons:"16", temperature:"−200°C average", gravity:"11.15 m/s²", atmosphere:"Hydrogen, helium and methane", rings:"Faint rings and arcs", composition:"Water, methane and ammonia ices", description:"Neptune is a remote, dark blue world with supersonic winds and faint rings. It was the first planet located through mathematical predictions.", fact:"Neptune's winds can reach about 2,100 kilometers per hour, the fastest in the solar system."},
  "Proxima Centauri b": {number:"EXO 01", type:"Potentially rocky exoplanet", diameter:"About 1.1× Earth", distance:"4.24 light-years", year:"11.2 Earth days", day:"Possibly tidally locked", moons:"Unknown", temperature:"Estimated −39°C average", gravity:"Estimated 1.1× Earth", atmosphere:"Unknown; atmospheric presence unconfirmed", rings:"Unknown", composition:"Likely rocky world", description:"Proxima Centauri b is the nearest known exoplanet to Earth. It orbits within the habitable zone of its small red-dwarf star, although strong stellar activity may affect habitability.", fact:"It receives much of its light from a red star and is likely tidally locked, with one side always facing the star."},
  "TRAPPIST-1e": {number:"EXO 02", type:"Rocky temperate exoplanet", diameter:"About 0.92× Earth", distance:"40 light-years", year:"6.1 Earth days", day:"Likely tidally locked", moons:"Unknown", temperature:"Could support temperatures near freezing", gravity:"About 0.93× Earth", atmosphere:"Unknown; possibly dense or thin", rings:"Unknown", composition:"Likely rocky with possible oceans", description:"TRAPPIST-1e is one of seven known worlds around an ultracool dwarf star. It is one of the most promising known Earth-sized planets for study.", fact:"The planet receives a similar amount of stellar energy to Earth, but because the star is redder, its climate could be very different."},
  "51 Pegasi b": {number:"EXO 03", type:"Hot Jupiter", diameter:"About 1.2–1.9× Jupiter", distance:"50 light-years", year:"4.23 Earth days", day:"Likely tidally locked", moons:"Unknown", temperature:"Over 1,000°C estimated", gravity:"Very strong, exact value uncertain", atmosphere:"Hydrogen and helium", rings:"Unknown", composition:"Gas giant", description:"51 Pegasi b became the first confirmed exoplanet orbiting a normal star like the Sun. Its discovery began a new era of exoplanet exploration.", fact:"It is so close to its star that a year lasts only about four Earth days."},
  "Kepler-16b": {number:"EXO 04", type:"Circumbinary gas giant", diameter:"About 0.754× Jupiter", distance:"245 light-years", year:"228.8 Earth days", day:"Unknown", moons:"Unknown", temperature:"About −85°C estimated", gravity:"About 1× Saturn", atmosphere:"Hydrogen and helium", rings:"Possible but not confirmed", composition:"Gas giant", description:"Kepler-16b orbits two stars rather than one. It is a Saturn-sized gas giant discovered by the Kepler space telescope.", fact:"Sunsets on this world could potentially occur with two suns in the sky."},
  "Kepler-452b": {number:"EXO 05", type:"Super-Earth candidate", diameter:"About 1.6× Earth", distance:"1,400 light-years", year:"384.8 Earth days", day:"Unknown", moons:"Unknown", temperature:"Estimated somewhat warmer than Earth", gravity:"Possibly several times Earth", atmosphere:"Unknown", rings:"Unknown", composition:"Likely rocky, possibly gas-rich", description:"Kepler-452b is an Earth-sized to Super-Earth-sized planet in the habitable zone of a star similar to the Sun.", fact:"It completes one orbit in nearly 385 days and is sometimes informally described as an older cousin of Earth."},
  "K2-18 b": {number:"EXO 06", type:"Sub-Neptune", diameter:"About 2.6× Earth", distance:"124 light-years", year:"32.9 Earth days", day:"Unknown", moons:"Unknown", temperature:"Estimated −8°C to 60°C", gravity:"About 8.9 m/s² estimated", atmosphere:"Hydrogen-rich; methane and carbon dioxide detected", rings:"Unknown", composition:"Possible rocky core with deep atmosphere", description:"K2-18 b is a sub-Neptune where astronomers have detected molecules including methane and carbon dioxide in the atmosphere.", fact:"Scientists continue to investigate whether it has a deep ocean, a gas-rich atmosphere, or a different kind of surface environment."},
  "WASP-12b": {number:"EXO 07", type:"Ultra-hot Jupiter", diameter:"About 1.9× Jupiter", distance:"1,400 light-years", year:"1.09 Earth days", day:"Tidally locked", moons:"Unknown", temperature:"More than 2,000°C", gravity:"Strong and planet-dispersing", atmosphere:"Hydrogen, helium and metals", rings:"Unknown", composition:"Inflated hot gas giant", description:"WASP-12b is an extremely hot planet being stretched by its nearby star. It is one of the largest and most intensely heated known hot Jupiters.", fact:"Its atmosphere is so hot and extended that the star is slowly pulling material away from the planet."},
  "TOI-700 d": {number:"EXO 08", type:"Rocky temperate exoplanet", diameter:"About 1.1× Earth", distance:"101 light-years", year:"37.4 Earth days", day:"Likely tidally locked", moons:"Unknown", temperature:"Could permit liquid water", gravity:"Estimated near Earth", atmosphere:"Unknown", rings:"Unknown", composition:"Likely rocky", description:"TOI-700 d is an Earth-sized planet discovered by TESS in the habitable zone of a small red star.", fact:"It is one of several planets in the quiet TOI-700 system and is considered a strong target for atmospheric study."}
};

const additionalPlanetProfiles = [
  {name:"LHS 1140 b",type:"Super-Earth",diameter:"About 1.7× Earth",distance:"49 light-years",year:"24.7 Earth days",visual:"exo-blue",description:"A dense planet orbiting a nearby red dwarf. Its mass and temperate orbit make it an important target for studying rocky worlds.",fact:"Measurements suggest it could be rocky or water-rich; the planet's atmosphere and surface remain under investigation."},
  {name:"Kepler-186f",type:"Rocky exoplanet candidate",diameter:"About 1.17× Earth",distance:"About 582 light-years",year:"129.9 Earth days",visual:"exo-green",description:"Kepler-186f was the first Earth-size planet found in the habitable zone of another star, a cool red dwarf.",fact:"Being in a star's habitable zone does not establish that a planet has liquid water or life."},
  {name:"Kepler-22b",type:"Super-Earth candidate",diameter:"About 2.4× Earth",distance:"About 638 light-years",year:"289.9 Earth days",visual:"exo-earth",description:"Kepler-22b orbits within the habitable zone of a Sun-like star, but its size leaves its composition uncertain.",fact:"It could be rocky, ocean-covered, or surrounded by a thick atmosphere; its surface conditions are not known."},
  {name:"Kepler-10b",type:"Ultra-short-period rocky planet",diameter:"About 1.47× Earth",distance:"About 560 light-years",year:"0.84 Earth days",visual:"exo-hot",description:"This compact rocky planet races around its star at extremely close range, making it far too hot for familiar surface conditions.",fact:"One orbit of Kepler-10b takes less than a day on Earth."},
  {name:"HD 209458 b",type:"Hot Jupiter",diameter:"About 1.4× Jupiter",distance:"About 159 light-years",year:"3.5 Earth days",visual:"exo-gold",description:"A gas giant whose transits across its star helped launch the study of exoplanet atmospheres.",fact:"It was the first exoplanet whose atmosphere was detected while the planet crossed in front of its star."},
  {name:"HD 189733 b",type:"Hot Jupiter",diameter:"About 1.1× Jupiter",distance:"About 64.5 light-years",year:"2.2 Earth days",visual:"exo-blue",description:"A close-orbiting gas giant with a hot atmosphere and strong winds, among the most studied exoplanets.",fact:"Its apparent blue colour comes from atmospheric scattering, not oceans."},
  {name:"WASP-39 b",type:"Hot Saturn",diameter:"About 1.3× Jupiter",distance:"About 700 light-years",year:"4.1 Earth days",visual:"exo-purple",description:"A low-density gas giant with a puffy atmosphere that is especially useful for transmission spectroscopy.",fact:"Observations have identified carbon dioxide and other molecules in its atmosphere."},
  {name:"WASP-17 b",type:"Hot Jupiter",diameter:"About 1.9× Jupiter",distance:"About 1,300 light-years",year:"3.7 Earth days",visual:"exo-red",description:"An unusually inflated gas giant on a close, retrograde orbit around its host star.",fact:"Despite its large size, WASP-17 b has an exceptionally low average density."},
  {name:"HAT-P-7b",type:"Hot Jupiter",diameter:"About 1.5× Jupiter",distance:"About 1,000 light-years",year:"2.2 Earth days",visual:"exo-hot",description:"An intensely heated gas giant orbiting close to its star, with a bright atmosphere that has been observed from space.",fact:"Its orbit is strongly misaligned with the rotation of its host star."},
  {name:"Kepler-7b",type:"Hot Jupiter",diameter:"About 1.6× Jupiter",distance:"About 3,000 light-years",year:"4.9 Earth days",visual:"exo-gold",description:"A very low-density gas giant whose changing brightness revealed reflective clouds in its atmosphere.",fact:"Kepler-7b was one of the first exoplanets to have a crude cloud map made from reflected light."},
  {name:"CoRoT-7b",type:"Super-Earth",diameter:"About 1.6× Earth",distance:"About 490 light-years",year:"0.85 Earth days",visual:"exo-hot",description:"A close-orbiting, likely rocky planet with a scorching dayside and possibly a molten surface.",fact:"Its year lasts around 20 hours because it orbits extremely close to its star."},
  {name:"TOI-1452 b",type:"Super-Earth candidate",diameter:"About 1.7× Earth",distance:"About 100 light-years",year:"11.1 Earth days",visual:"exo-earth",description:"A temperate super-Earth candidate in a small star system, studied as a possible water-rich world.",fact:"Its measured mass and radius allow several possible interiors; a global ocean is only one hypothesis."},
  {name:"GJ 667 Cc",type:"Super-Earth candidate",diameter:"Not directly measured",distance:"About 24 light-years",year:"28.1 Earth days",visual:"exo-green",description:"A nearby planet candidate in a triple-star system, orbiting the red-dwarf member GJ 667 C.",fact:"Its minimum mass was inferred from the gravitational wobble it causes in its host star."},
  {name:"Wolf 1069 b",type:"Rocky exoplanet candidate",diameter:"Not directly measured",distance:"About 31 light-years",year:"15.6 Earth days",visual:"exo-red",description:"A roughly Earth-mass planet orbiting a nearby red dwarf within its star's temperate zone.",fact:"The planet was found using changes in the star's motion rather than a direct image."},
  {name:"Ross 128 b",type:"Rocky exoplanet candidate",diameter:"Not directly measured",distance:"About 11 light-years",year:"9.9 Earth days",visual:"exo-purple",description:"A nearby planet with a minimum mass similar to Earth's, orbiting the relatively quiet red dwarf Ross 128.",fact:"It receives about 1.4 times the stellar energy Earth receives from the Sun."},
  {name:"Gliese 12 b",type:"Rocky exoplanet candidate",diameter:"About 1.0× Earth",distance:"About 40 light-years",year:"12.8 Earth days",visual:"exo-blue",description:"A nearby, roughly Earth-size planet whose temperate orbit makes it a promising target for atmospheric observations.",fact:"Whether it has kept an atmosphere is still an open question."},
  {name:"LP 791-18 d",type:"Rocky exoplanet candidate",diameter:"About 1.0× Earth",distance:"About 86 light-years",year:"2.75 Earth days",visual:"exo-earth",description:"A small planet in a compact system whose orbit may be influenced by a neighbouring larger planet.",fact:"Gravitational interactions could drive tidal heating inside the planet, though its interior activity is not directly confirmed."},
  {name:"TOI-700 e",type:"Rocky exoplanet candidate",diameter:"About 0.95× Earth",distance:"About 100 light-years",year:"27.8 Earth days",visual:"exo-green",description:"An Earth-size planet in the temperate region of the TOI-700 system, orbiting a cool red dwarf.",fact:"It is one of several known planets in its system; habitability has not been established."},
  {name:"GJ 1002 b",type:"Rocky exoplanet candidate",diameter:"Not directly measured",distance:"About 16 light-years",year:"10.3 Earth days",visual:"exo-blue",description:"A nearby, roughly Earth-mass planet orbiting a small red dwarf within its temperate zone.",fact:"It was detected through the tiny gravitational pull it exerts on its host star."},
  {name:"GJ 1002 c",type:"Rocky exoplanet candidate",diameter:"Not directly measured",distance:"About 16 light-years",year:"21.2 Earth days",visual:"exo-purple",description:"A second temperate-mass planet identified in the nearby GJ 1002 system.",fact:"Both known planets in this system were found by measuring their host star's motion."}
];

const solarSystemFieldNotes = {
  Mercury: {
    worldGeology: "A battered crust surrounds a disproportionately large iron core. In permanently shadowed polar craters, water ice can survive despite the planet's scorching days.",
    worldExploration: "Mariner 10 first flew past Mercury; NASA's MESSENGER later mapped the planet from orbit and found evidence of ancient volcanic activity.",
    worldMystery: "How did Mercury lose so much of its rocky outer layer, and what processes still shape its magnetic field?"
  },
  Venus: {
    worldGeology: "Volcanic plains, immense highland regions, and a crushing carbon-dioxide atmosphere make Venus a natural laboratory for runaway greenhouse climates.",
    worldExploration: "Radar mapping by NASA's Magellan spacecraft pierced the clouds to reveal a surface shaped by volcanoes and tectonic forces.",
    worldMystery: "Is Venus volcanically active today, and how did two similar rocky planets—Venus and Earth—evolve into such different climates?"
  },
  Earth: {
    worldGeology: "Moving tectonic plates recycle the crust, while oceans, clouds, and a magnetic field help regulate the surface environment.",
    worldExploration: "Weather satellites, ocean observatories, and crewed and robotic missions let us study Earth as a connected planetary system.",
    worldMystery: "How did life begin, and how will the planet's interconnected climate, oceans, and ecosystems respond to ongoing change?"
  },
  Mars: {
    worldGeology: "Ancient river channels, lake sediments, polar ice, and the enormous canyon Valles Marineris preserve a record of a wetter past.",
    worldExploration: "Orbiters, landers, and rovers—including Curiosity and Perseverance—study rocks, weather, and the planet's potential habitability.",
    worldMystery: "How long did surface water persist, and could traces of ancient microbial life be preserved in Martian rocks?"
  },
  Jupiter: {
    worldGeology: "Jupiter has no solid surface to stand on: pressure rises through deep hydrogen clouds toward a hot, dense interior.",
    worldExploration: "NASA's Juno spacecraft measured Jupiter's gravity, magnetic field, auroras, and deep atmospheric structure from orbit.",
    worldMystery: "How deep do the cloud bands and storms reach, and what lies inside Jupiter's dense central region?"
  },
  Saturn: {
    worldGeology: "The rings are a broad, thin disk of icy fragments. Moons such as Enceladus add fresh material and reveal active ocean worlds.",
    worldExploration: "The Cassini mission transformed our view of Saturn, while its Huygens probe descended through the clouds of Titan.",
    worldMystery: "When did the rings form, and what do Enceladus's plumes tell us about the ocean beneath its ice?"
  },
  Uranus: {
    worldGeology: "This pale ice giant is tipped almost onto its side, wrapped in a cold atmosphere and surrounded by dark rings and many moons.",
    worldExploration: "Voyager 2 made the only close flyby in 1986. Most detailed knowledge still comes from that brief encounter and Earth-based telescopes.",
    worldMystery: "What tipped Uranus over, and why is its magnetic field strongly tilted and offset from the planet's centre?"
  },
  Neptune: {
    worldGeology: "Methane colors the clouds blue, while immense storms and exceptionally fast winds churn through the cold atmosphere.",
    worldExploration: "Voyager 2 flew past Neptune in 1989. Since then, large telescopes and Hubble have tracked changing storms and clouds from afar.",
    worldMystery: "What powers Neptune's active weather so far from the Sun, and how did its captured moon Triton reach its unusual orbit?"
  }
};

Object.entries(solarSystemFieldNotes).forEach(([name, notes]) => Object.assign(planets[name], notes));

const hiddenSolarWorlds = {
  Pluto: {
    number:"DWARF 01", type:"Dwarf planet · Kuiper Belt", diameter:"2,377 km", distance:"About 5.9 billion km", year:"248 Earth years", day:"6.4 Earth days", moons:"5",
    temperature:"About −229°C average", gravity:"0.62 m/s²", atmosphere:"Thin nitrogen, methane, and carbon monoxide", rings:"None confirmed", composition:"Rock and water ice",
    description:"A small, complex world at the solar system's frontier. Pluto has blue atmospheric haze, moving nitrogen-ice glaciers, and mountains built from water ice.",
    fact:"Pluto's largest moon, Charon, is so large relative to Pluto that the pair orbit a point in space between them.",
    worldGeology:"New Horizons revealed a surprisingly active surface, including the bright, heart-shaped Tombaugh Regio and mountains of water ice.",
    worldExploration:"NASA's New Horizons spacecraft made the first close flyby in July 2015, returning detailed images and atmospheric measurements.",
    worldMystery:"What powers Pluto's changing glaciers, and how did its unusual moon system form?"
  },
  Ceres: {
    number:"DWARF 02", type:"Dwarf planet · Asteroid Belt", diameter:"About 940 km", distance:"About 413.7 million km", year:"4.6 Earth years", day:"9.1 hours", moons:"0",
    temperature:"About −105°C average", gravity:"0.27 m/s²", atmosphere:"Extremely tenuous exosphere", rings:"None known", composition:"Rock and water-rich material",
    description:"The largest body in the asteroid belt is a dwarf planet with bright salt deposits, water-rich minerals, and signs of past internal activity.",
    fact:"NASA's Dawn mission found bright sodium-carbonate deposits inside Occator Crater.",
    worldGeology:"Ceres is differentiated into layers, and its bright crater deposits suggest salty brines once moved—or may still move—below the surface.",
    worldExploration:"NASA's Dawn spacecraft orbited Ceres from 2015 to 2018, mapping its craters, minerals, and gravity.",
    worldMystery:"How much liquid water remains inside Ceres, and are any of its briny reservoirs still active?"
  },
  Haumea: {
    number:"DWARF 03", type:"Ringed dwarf planet · Kuiper Belt", diameter:"About 1,740 km across its long axis", distance:"About 6.5 billion km", year:"About 284 Earth years", day:"About 3.9 hours", moons:"2",
    temperature:"About −223°C", gravity:"About 0.4 m/s²", atmosphere:"No substantial atmosphere detected", rings:"Narrow ring discovered in 2017", composition:"Rapidly rotating, ice-rich dwarf planet",
    description:"Haumea is a fast-spinning dwarf planet in the Kuiper Belt. Its rotation stretches it into an elongated shape, and it has two moons and a narrow ring.",
    fact:"Haumea completes a rotation in less than four hours, making it one of the fastest-spinning large objects in the solar system.",
    worldGeology:"Its rapid rotation gives Haumea an elongated shape. A surface rich in crystalline water ice and a family of icy objects point to a violent past.",
    worldExploration:"Haumea has not been visited by a spacecraft. Astronomers study it through telescopes and by observing distant stars pass behind it.",
    worldMystery:"How did Haumea's rapid spin, moons, ring, and surrounding family of icy bodies form?"
  },
  Makemake: {
    number:"DWARF 04", type:"Dwarf planet · Kuiper Belt", diameter:"About 1,430 km", distance:"About 6.8 billion km", year:"About 305 Earth years", day:"About 22.5 hours", moons:"1",
    temperature:"About −243°C", gravity:"About 0.5 m/s²", atmosphere:"Very thin methane atmosphere may form near perihelion", rings:"None known", composition:"Icy dwarf planet",
    description:"Makemake is a bright, distant dwarf planet in the Kuiper Belt. Frozen methane and other ices cover its surface, and one small moon is known.",
    fact:"Makemake is the second-brightest object in the Kuiper Belt as seen from Earth, after Pluto.",
    worldGeology:"Methane and other volatile ices coat a cold surface that receives little sunlight. A small moon, nicknamed MK 2, orbits the dwarf planet.",
    worldExploration:"No spacecraft has visited Makemake. Hubble and ground-based observatories have measured its size, surface, and moon.",
    worldMystery:"How does its thin, possibly seasonal atmosphere change as Makemake moves along its long orbit?"
  },
  Eris: {
    number:"DWARF 05", type:"Dwarf planet · Scattered disc", diameter:"About 2,400 km", distance:"About 10 billion km", year:"About 557 Earth years", day:"About 25.9 hours", moons:"1",
    temperature:"About −232°C", gravity:"About 0.8 m/s²", atmosphere:"A very thin atmosphere may form near perihelion", rings:"None known", composition:"Rock and volatile ices",
    description:"Eris is a remote, highly reflective dwarf planet in the scattered disc. Its discovery revealed how many Pluto-sized worlds may inhabit the distant solar system.",
    fact:"Eris is accompanied by Dysnomia, a moon that helped astronomers estimate the dwarf planet's mass.",
    worldGeology:"Eris is so distant and cold that frozen volatile ices dominate what we can infer about its surface and seasonal environment.",
    worldExploration:"Eris has never been visited by a spacecraft. Its size, mass, and orbit are inferred from telescope observations and its moon.",
    worldMystery:"What does the surface look like at close range, and does Eris develop a temporary atmosphere as it approaches the Sun?"
  },
  Ganymede: {
    number:"MOON 05", type:"Magnetic moon · Jupiter", diameter:"5,268 km", distance:"1,070,400 km", year:"11.86 Earth years", day:"7.15 Earth days", moons:"0", parent:"Jupiter",
    temperature:"About −163°C average", gravity:"1.43 m/s²", atmosphere:"Extremely thin oxygen", rings:"None known", composition:"Water ice and silicate rock",
    description:"Jupiter's largest moon is larger than Mercury. Its layered interior likely includes a deep ocean, while an intrinsic magnetic field sets it apart from every other known moon.",
    fact:"Ganymede is the only moon known to generate its own magnetic field.",
    worldGeology:"Dark, ancient terrain and younger grooved regions record a complex history. Magnetic measurements support a conductive, salty ocean deep inside.",
    worldExploration:"Voyager and Galileo studied Ganymede up close. NASA's Juno spacecraft has also observed it, and ESA's JUICE mission is on its way to Jupiter.",
    worldMystery:"How deep is its ocean, and how do its magnetic field and interior layers interact?"
  },
  Callisto: {
    number:"MOON 06", type:"Ancient moon · Jupiter", diameter:"4,821 km", distance:"1,882,700 km", year:"11.86 Earth years", day:"16.69 Earth days", moons:"0", parent:"Jupiter",
    temperature:"About −139°C average", gravity:"1.24 m/s²", atmosphere:"Extremely thin carbon dioxide and oxygen", rings:"None known", composition:"Water ice and rock",
    description:"Callisto is a heavily cratered moon whose ancient surface preserves a long record of impacts. Evidence also suggests a salty ocean may lie beneath its crust.",
    fact:"Callisto's surface is among the most densely cratered in the solar system.",
    worldGeology:"Its old, battered crust is marked by enormous impact structures, including the multi-ring Valhalla basin.",
    worldExploration:"Voyager and Galileo mapped Callisto and detected evidence consistent with an electrically conductive subsurface ocean.",
    worldMystery:"How much liquid water lies below its ancient crust, and could future missions directly investigate it?"
  },
  Triton: {
    number:"MOON 07", type:"Captured moon · Neptune", diameter:"2,707 km", distance:"354,800 km", year:"164.8 Earth years", day:"5.88 Earth days", moons:"0", parent:"Neptune",
    temperature:"About −235°C", gravity:"0.78 m/s²", atmosphere:"Thin nitrogen with traces of methane", rings:"None known", composition:"Water ice and frozen nitrogen",
    description:"Neptune's largest moon travels in a retrograde orbit, suggesting it was captured from the Kuiper Belt. Voyager 2 observed active nitrogen geysers on its frozen surface.",
    fact:"Triton orbits Neptune in the opposite direction to the planet's rotation.",
    worldGeology:"A young, icy surface, nitrogen frost, and observed plumes point to an active world despite its extreme distance from the Sun.",
    worldExploration:"Voyager 2 made the only close flyby in 1989, revealing varied terrain and plume activity.",
    worldMystery:"What powers Triton's surface activity, and how will its inward-moving orbit evolve over time?"
  },
  Phobos: {
    number:"MOON 08", type:"Inner moon · Mars", diameter:"About 22 km", distance:"About 9,376 km from Mars", year:"687 Earth days", day:"7 hours 39 minutes", moons:"0", parent:"Mars",
    temperature:"Roughly −112°C to 27°C at the surface", gravity:"About 0.006 m/s²", atmosphere:"No substantial atmosphere", rings:"None known", composition:"Dark, carbon-rich rocky material",
    description:"Phobos is a small, irregular moon that races around Mars three times a day. It is slowly spiraling inward under the planet's gravity.",
    fact:"Phobos orbits Mars faster than Mars rotates, so it rises in the west and sets in the east.",
    worldGeology:"The large Stickney impact crater dominates its battered surface, while long grooves may record the stresses of impacts and tides.",
    worldExploration:"Mariners, Viking, Mars Express, and other orbiters have imaged Phobos; several sample-return missions have been proposed.",
    worldMystery:"Is Phobos a captured asteroid or the remnant of material that once orbited Mars?"
  },
  Deimos: {
    number:"MOON 09", type:"Outer moon · Mars", diameter:"About 12 km", distance:"About 23,460 km from Mars", year:"687 Earth days", day:"30 hours 18 minutes", moons:"0", parent:"Mars",
    temperature:"Roughly −113°C to 17°C at the surface", gravity:"About 0.003 m/s²", atmosphere:"No substantial atmosphere", rings:"None known", composition:"Dark, carbon-rich rocky material",
    description:"Deimos is the smaller and more distant of Mars's two moons. Its lumpy shape and dusty surface make it look more like a small asteroid than a planet.",
    fact:"Deimos takes a little over 30 hours to orbit Mars, longer than the planet's day.",
    worldGeology:"Fine material appears to soften the outlines of many craters, giving Deimos a smoother look than nearby Phobos.",
    worldExploration:"Viking orbiters provided detailed views, and later Mars missions have observed Deimos from orbit and from the surface.",
    worldMystery:"What are Deimos and Phobos made of, and where did Mars's two small moons originate?"
  },
  Charon: {
    number:"MOON 10", type:"Moon · Pluto system", diameter:"About 1,212 km", distance:"About 5.9 billion km", year:"About 248 Earth years", day:"6.4 Earth days", moons:"0", parent:"Pluto",
    temperature:"About −220°C", gravity:"0.29 m/s²", atmosphere:"No substantial atmosphere", rings:"None known", composition:"Water ice and rock",
    description:"Charon is Pluto's largest moon and a complex icy world in its own right. The two bodies are so similar in scale that their shared centre of orbit lies between them.",
    fact:"Pluto and Charon are tidally locked: each always shows the same hemisphere to the other.",
    worldGeology:"New Horizons revealed water-ice mountains, deep canyons, and a reddish polar region nicknamed Mordor Macula.",
    worldExploration:"NASA's New Horizons spacecraft returned the first close-up images of Charon during its 2015 Pluto-system flyby.",
    worldMystery:"How did Charon's canyons and polar coloring form, and what does its interior reveal about the Pluto system's origin?"
  },
  Mimas: {
    number:"MOON 11", type:"Cratered moon · Saturn", diameter:"About 396 km", distance:"About 1.43 billion km", year:"29.4 Earth years", day:"22 hours 37 minutes", moons:"0", parent:"Saturn",
    temperature:"About −200°C", gravity:"0.064 m/s²", atmosphere:"No substantial atmosphere", rings:"None known", composition:"Water ice with a small rocky component",
    description:"Mimas is a small icy moon of Saturn dominated by Herschel, an enormous impact crater that gives it a distinctive, cratered appearance.",
    fact:"Herschel Crater is about one-third the diameter of Mimas itself.",
    worldGeology:"The giant impact left high crater walls and a central peak. Mimas's low density suggests it is made mostly of water ice.",
    worldExploration:"Voyager first revealed the cratered world; Cassini later made repeated close observations and mapped its surface.",
    worldMystery:"Could Mimas contain a young internal ocean, or can its unusual libration be explained without one?"
  },
  Europa: {
    number:"MOON 01", type:"Ocean moon · Jupiter", diameter:"3,122 km", distance:"671,100 km", year:"11.86 Earth years", day:"3.55 Earth days", moons:"0", parent:"Jupiter",
    temperature:"About −160°C at the surface", gravity:"1.31 m/s²", atmosphere:"Extremely thin oxygen", rings:"None", composition:"Water ice over a likely salty ocean",
    description:"Jupiter's smooth, fractured moon is one of the strongest places to investigate for environments that might support life beneath an icy shell.",
    fact:"Europa may contain more liquid water beneath its ice than all of Earth's oceans combined.",
    worldGeology:"Long dark cracks cross a young icy surface. Tidal flexing from Jupiter may keep a global ocean liquid below the crust.",
    worldExploration:"Voyager and Galileo transformed our view of Europa. NASA's Europa Clipper launched in 2024 to conduct repeated close flybys.",
    worldMystery:"How thick is the ice shell, and does ocean water exchange material with the surface?"
  },
  Titan: {
    number:"MOON 02", type:"Atmosphere-rich moon · Saturn", diameter:"5,150 km", distance:"1,221,870 km", year:"29.4 Earth years", day:"15.9 Earth days", moons:"0", parent:"Saturn",
    temperature:"About −179°C average", gravity:"1.35 m/s²", atmosphere:"Dense nitrogen with methane", rings:"None", composition:"Water-ice crust and rocky interior",
    description:"Saturn's largest moon has a thick orange haze, weather, rivers, and lakes—but its surface liquids are methane and ethane.",
    fact:"Titan is the only moon known to have stable lakes and seas on its surface.",
    worldGeology:"A methane-based weather cycle carves channels and fills polar lakes, while a deep interior may hide a water-rich layer.",
    worldExploration:"The Huygens probe landed on Titan in 2005 after travelling with Cassini, giving us our first view from its surface.",
    worldMystery:"What chemistry happens in Titan's lakes, and could its hidden interior contain a liquid-water ocean?"
  },
  Enceladus: {
    number:"MOON 03", type:"Geyser moon · Saturn", diameter:"504 km", distance:"238,000 km", year:"29.4 Earth years", day:"1.37 Earth days", moons:"0", parent:"Saturn",
    temperature:"About −198°C average", gravity:"0.11 m/s²", atmosphere:"Transient water-rich plumes", rings:"Feeds material into Saturn's E ring", composition:"Water ice and rocky core",
    description:"This bright, icy moon vents water-rich material from fractures near its south pole, revealing an ocean hidden beneath its crust.",
    fact:"Cassini sampled Enceladus's plume and detected water, salts, organic compounds, and molecular hydrogen.",
    worldGeology:"Tidal heating may maintain a global subsurface ocean, while fractures called tiger stripes vent material into space.",
    worldExploration:"Cassini made repeated close flybys and flew through the plumes, giving scientists direct samples without landing.",
    worldMystery:"Does the hidden ocean have the chemical energy and conditions needed for microbial life?"
  },
  Io: {
    number:"MOON 04", type:"Volcanic moon · Jupiter", diameter:"3,643 km", distance:"421,700 km", year:"11.86 Earth years", day:"1.77 Earth days", moons:"0", parent:"Jupiter",
    temperature:"About −130°C average; much hotter at lava flows", gravity:"1.80 m/s²", atmosphere:"Thin sulfur dioxide", rings:"None", composition:"Silicate rock with a metal-rich interior",
    description:"Jupiter's gravity and neighbouring moons constantly flex Io, driving a landscape transformed by hundreds of active volcanoes.",
    fact:"Io is the most volcanically active world known, with eruptions that send material high above its surface.",
    worldGeology:"Lava flows, sulfur compounds, and volcanic mountains continually resurface Io, erasing many old impact craters.",
    worldExploration:"Voyager first revealed Io's active eruptions. Galileo and Juno later studied its volcanoes and interaction with Jupiter's magnetic field.",
    worldMystery:"How does heat move through Io's interior, and how rapidly do its largest eruptions reshape the surface?"
  }
};

Object.assign(planets, hiddenSolarWorlds);

additionalPlanetProfiles.forEach((profile, index) => {
  planets[profile.name] = {
    number: `EXO ${String(index + 9).padStart(2, '0')}`,
    type: profile.type,
    diameter: profile.diameter,
    distance: profile.distance,
    year: profile.year,
    day: "Unknown",
    moons: "Unknown",
    temperature: "Not directly measured",
    gravity: "Not directly measured",
    atmosphere: "Not yet characterized",
    rings: "Unknown",
    composition: "Composition not confirmed",
    description: profile.description,
    fact: profile.fact,
    worldGeology: "The planet's size and orbit can be estimated from observations, but its surface, interior, and climate have not been directly seen.",
    worldExploration: "No spacecraft has visited this world. Astronomers study how it dims or tugs on its host star to infer its properties.",
    worldMystery: "Does it have an atmosphere, clouds, oceans, or a solid surface? Future observations may narrow down the possibilities.",
    visual: profile.visual
  };
});

const params = new URLSearchParams(window.location.search);
const key = params.get('planet') || 'Mercury';
const planet = planets[key] || planets.Mercury;

function setText(id, value) { document.getElementById(id).textContent = value; }
setText('headerNumber', planet.number);
setText('planetType', planet.type);
setText('planetName', key);
setText('planetDescription', planet.description);
setText('diameter', planet.diameter);
setText('distanceLabel', planet.parent ? `Orbital distance from ${planet.parent}` : 'Distance from Sun');
setText('distance', planet.distance);
setText('year', planet.year);
setText('day', planet.day);
setText('moons', planet.moons);
if (planet.parent) {
  setText('moonLabel', 'Parent planet');
  setText('moons', planet.parent);
}
setText('temperature', planet.temperature);
setText('gravity', planet.gravity);
setText('atmosphere', planet.atmosphere);
setText('ringsDetail', planet.rings);
setText('composition', planet.composition);
setText('planetFact', planet.fact);
setText('worldGeology', planet.worldGeology);
setText('worldExploration', planet.worldExploration);
setText('worldMystery', planet.worldMystery);

document.title = `${key} — Planet Details`;
const cutsceneWorlds = window.cutsceneWorlds;
const visual = document.getElementById('detailPlanet');
visual.className = `detail-planet ${key.toLowerCase()}`;
const detailRings = document.getElementById('rings');
detailRings.className = cutsceneWorlds.ringedWorlds.has(key) ? `rings ${key.toLowerCase()}` : 'rings';
detailRings.style.display = 'none';

const exoplanetVisuals = {
  "Proxima Centauri b":"exoplanet-proxima",
  "TRAPPIST-1e":"exoplanet-trappist",
  "51 Pegasi b":"exoplanet-51",
  "Kepler-16b":"exoplanet-kepler16",
  "Kepler-452b":"exoplanet-kepler452",
  "K2-18 b":"exoplanet-k2",
  "WASP-12b":"exoplanet-wasp",
  "TOI-700 d":"exoplanet-toi"
};

const exoplanetVisual = exoplanetVisuals[key];
visual.className = exoplanetVisual
  ? `detail-planet ${exoplanetVisual}`
  : planet.visual
    ? `detail-planet exoplanet-extra ${planet.visual}`
    : `detail-planet ${key.toLowerCase()}`;

const planetCanvas = document.getElementById('planetCanvas');
const gl = planetCanvas ? planetCanvas.getContext('webgl', {
  alpha: true,
  antialias: true,
  premultipliedAlpha: false,
  powerPreference: 'high-performance'
}) : null;

function createPlanetTexture(name) {
  const textureCanvas = document.createElement('canvas');
  textureCanvas.width = 512;
  textureCanvas.height = 256;
  const context = textureCanvas.getContext('2d');
  const base = {
    Mercury: ['#777873', '#b9b3a3', '#4b4d4d'],
    Venus: ['#9e6345', '#d4b07a', '#f1cf96'],
    Earth: ['#1d5f91', '#63a99e', '#b7c49a'],
    Mars: ['#632b24', '#a94330', '#e2764e'],
    Jupiter: ['#76604f', '#b77d60', '#ead8b8'],
    Saturn: ['#67401f', '#c18b3f', '#f6d27f'],
    Uranus: ['#3b7282', '#78bdc4', '#c8f1e9'],
    Neptune: ['#122d65', '#28569f', '#5a95d5'],
  };
  const lower = name.toLowerCase();
  const visualPalette = {
    'exo-red': ['#542c27', '#b85e45', '#f1a16f'],
    'exo-earth': ['#1d536c', '#559d85', '#b6d29a'],
    'exo-gold': ['#704329', '#c88a42', '#f4d18a'],
    'exo-ring': ['#4e534e', '#a29a78', '#e1d2a7'],
    'exo-green': ['#304938', '#729c68', '#bad69a'],
    'exo-blue': ['#203e68', '#4e8cae', '#a1d7e5'],
    'exo-hot': ['#682c26', '#d46135', '#ffd080'],
    'exo-purple': ['#363b59', '#77738e', '#c2b8c8']
  };
  const visualClass = Array.from(visual.classList).find((className) => visualPalette[className]);
  let colors = visualPalette[visualClass] || base[name] || ['#59677a', '#8398b2', '#b7c5d4'];
  const namedPalettes = {
    Pluto: ['#563c40', '#b07b65', '#f0d7b8'],
    Ceres: ['#414651', '#87877f', '#d1c9b8'],
    Europa: ['#51465b', '#c8b99f', '#fff0d7'],
    Titan: ['#614432', '#bb8049', '#f2cd91'],
    Enceladus: ['#536984', '#a7d5e3', '#ffffff'],
    Io: ['#853c3c', '#dc813f', '#ffe191'],
    Haumea: ['#515b6d', '#bfc2c4', '#f3efe3'],
    Makemake: ['#4c3a45', '#a36c58', '#d7b7a0'],
    Eris: ['#555d6d', '#b8bec2', '#e6e3dc'],
    Ganymede: ['#44434a', '#877968', '#dfcdb1'],
    Callisto: ['#393b42', '#716657', '#c9b9a2'],
    Triton: ['#54566a', '#9c8b83', '#e0d6ca'],
    Phobos: ['#3c3434', '#786454', '#b49a7b'],
    Deimos: ['#403a38', '#786953', '#b8a487'],
    Charon: ['#504653', '#a18a77', '#ded0bc'],
    Mimas: ['#656779', '#b8aa96', '#f0e5d0']
  };
  colors = namedPalettes[name] || colors;
  if (lower.includes('sun')) colors = ['#8f351d', '#ef8a32', '#fff2a1'];

  const gradient = context.createLinearGradient(0, 0, 0, 256);
  gradient.addColorStop(0, colors[2]);
  gradient.addColorStop(.5, colors[1]);
  gradient.addColorStop(1, colors[0]);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 256);

  if (['Jupiter', 'Saturn', 'Neptune', 'Venus', 'Uranus'].includes(name)) {
    for (let y = 0; y < 256; y += 7) {
      const wave = Math.sin(y * .13) * 5;
      const band = Math.sin(y * .19);
      context.fillStyle = name === 'Saturn'
        ? band > 0 ? 'rgba(255,230,165,.34)' : 'rgba(111,62,33,.25)'
        : `rgba(255,235,205,${.04 + Math.abs(band) * .11})`;
      context.fillRect(0, y + wave, 512, 3 + (y % 9));
    }
  }

  if (name === 'Earth') {
    context.fillStyle = '#64a66f';
    context.beginPath();
    context.ellipse(140, 100, 52, 75, -.35, 0, Math.PI * 2);
    context.ellipse(310, 145, 70, 42, .25, 0, Math.PI * 2);
    context.ellipse(390, 65, 32, 24, -.2, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = 'rgba(255,255,255,.48)';
    context.fillRect(80, 56, 150, 5);
    context.fillRect(260, 175, 170, 4);
  } else if (name === 'Jupiter') {
    context.fillStyle = '#9d5142';
    context.beginPath();
    context.ellipse(360, 155, 42, 22, -.08, 0, Math.PI * 2);
    context.fill();
  } else if (name === 'Mars') {
    context.fillStyle = 'rgba(69,39,32,.48)';
    context.beginPath();
    context.ellipse(180, 135, 48, 20, .18, 0, Math.PI * 2);
    context.ellipse(360, 80, 28, 14, -.2, 0, Math.PI * 2);
    context.fill();
  } else if (name === 'Mercury' || name === 'Moon') {
    context.fillStyle = 'rgba(55,55,55,.42)';
    [[100,80,18],[240,155,26],[390,95,13],[330,210,16]].forEach(([x,y,r]) => {
      context.beginPath();
      context.arc(x,y,r,0,Math.PI*2);
      context.fill();
      context.strokeStyle = 'rgba(235,230,210,.22)';
      context.stroke();
    });
  }

  const image = context.getImageData(0, 0, 512, 256);
  for (let i = 0; i < image.data.length; i += 4) {
    const noise = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const shade = noise * 10 - 5;
    image.data[i] = clamp(image.data[i] + shade, 0, 255);
    image.data[i + 1] = clamp(image.data[i + 1] + shade, 0, 255);
    image.data[i + 2] = clamp(image.data[i + 2] + shade, 0, 255);
  }
  context.putImageData(image, 0, 0);
  return textureCanvas;
}

let renderSphere = null;

if (gl && planetCanvas) {
  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec2 aUV;
    uniform mat4 uProjection;
    uniform mat4 uModelView;
    uniform float uRingPass;
    varying vec2 vUV;
    varying vec3 vNormal;
    varying float vRingRadius;
    void main() {
      vec4 viewPosition = uModelView * vec4(aPosition, 1.0);
      gl_Position = uProjection * viewPosition;
      vUV = aUV;
      vRingRadius = aUV.x;
      vNormal = normalize((uModelView * vec4(aPosition, 0.0)).xyz);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    varying vec2 vUV;
    varying vec3 vNormal;
    varying float vRingRadius;
    uniform sampler2D uTexture;
    uniform float uRingPass;
    uniform vec3 uRingTint;
    uniform float uRingOpacity;
    void main() {
      if (uRingPass > 0.5) {
        float gapDistance = min(abs(vRingRadius - 1.28), min(abs(vRingRadius - 1.41), abs(vRingRadius - 1.53)));
        float ringGap = smoothstep(0.003, 0.012, gapDistance);
        float fineBands = 0.82 + 0.18 * sin(vRingRadius * 105.0);
        float brightness = fineBands * mix(0.42, 1.08, ringGap);
        float alpha = mix(0.08, 0.82, ringGap) * uRingOpacity;
        gl_FragColor = vec4(uRingTint * brightness, alpha);
        return;
      }
      vec3 normal = normalize(vNormal);
      vec3 light = normalize(vec3(-0.45, 0.65, 0.85));
      float diffuse = max(dot(normal, light), 0.0);
      float rim = pow(1.0 - max(normal.z, 0.0), 2.2);
      vec4 surface = texture2D(uTexture, vUV);
      vec3 lit = surface.rgb * (0.3 + diffuse * 0.78);
      lit += vec3(0.1, 0.24, 0.42) * rim * 0.16;
      gl_FragColor = vec4(pow(max(lit, vec3(0.0)), vec3(0.96)), 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || 'Unable to compile WebGL shader');
    }
    return shader;
  }

  try {
    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || 'Unable to link WebGL program');
    }
    gl.useProgram(program);

    const latitudeSegments = 96;
    const longitudeSegments = 96;
    const positions = [];
    const uv = [];
    const indices = [];

    for (let latitude = 0; latitude <= latitudeSegments; latitude++) {
      const phi = latitude * Math.PI / latitudeSegments;
      for (let longitude = 0; longitude <= longitudeSegments; longitude++) {
        const theta = longitude * Math.PI * 2 / longitudeSegments;
        const x = Math.sin(phi) * Math.cos(theta);
        const y = Math.cos(phi);
        const z = Math.sin(phi) * Math.sin(theta);
        positions.push(x, y, z);
        uv.push(longitude / longitudeSegments, 1 - latitude / latitudeSegments);
      }
    }

    for (let latitude = 0; latitude < latitudeSegments; latitude++) {
      for (let longitude = 0; longitude < longitudeSegments; longitude++) {
        const first = latitude * (longitudeSegments + 1) + longitude;
        const second = first + longitudeSegments + 1;
        indices.push(first, first + 1, second, second, first + 1, second + 1);
      }
    }

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
    const positionLocation = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);

    const uvBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    const uvLocation = gl.getAttribLocation(program, 'aUV');
    gl.enableVertexAttribArray(uvLocation);
    gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 0, 0);

    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, createPlanetTexture(key));

    const projectionLocation = gl.getUniformLocation(program, 'uProjection');
    const modelViewLocation = gl.getUniformLocation(program, 'uModelView');
    const ringPassLocation = gl.getUniformLocation(program, 'uRingPass');
    const ringTintLocation = gl.getUniformLocation(program, 'uRingTint');
    const ringOpacityLocation = gl.getUniformLocation(program, 'uRingOpacity');
    const hasRings = cutsceneWorlds.ringedWorlds.has(key);
    const ringTints = {
      Jupiter: [0.72, 0.62, 0.42],
      Saturn: [0.96, 0.78, 0.48],
      Uranus: [0.52, 0.76, 0.78],
      Neptune: [0.42, 0.63, 0.9],
      Haumea: [0.82, 0.88, 0.97]
    };
    const ringTint = ringTints[key] || [0.84, 0.78, 0.64];
    const ringOpacities = { Jupiter: 0.42, Saturn: 0.95, Uranus: 0.58, Neptune: 0.4, Haumea: 0.82 };
    const ringOpacity = ringOpacities[key] || 0.7;
    let ringIndexCount = 0;
    let ringPositionBuffer;
    let ringUvBuffer;
    let ringIndexBuffer;

    if (hasRings) {
      const segments = 192;
      const radii = [1.12, 1.18, 1.24, 1.3, 1.36, 1.42, 1.48, 1.54, 1.6];
      const ringPositions = [];
      const ringUvs = [];
      const ringIndices = [];
      radii.forEach((radius) => {
        for (let segment = 0; segment <= segments; segment++) {
          const angle = segment / segments * Math.PI * 2;
          ringPositions.push(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
          ringUvs.push(radius, 0);
        }
      });
      for (let band = 0; band < radii.length - 1; band++) {
        const bandStart = band * (segments + 1);
        const nextBand = bandStart + segments + 1;
        for (let segment = 0; segment < segments; segment++) {
          const inner = bandStart + segment;
          const outer = nextBand + segment;
          ringIndices.push(inner, outer, inner + 1, outer, outer + 1, inner + 1);
        }
      }

      ringPositionBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, ringPositionBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(ringPositions), gl.STATIC_DRAW);
      gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);

      ringUvBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, ringUvBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(ringUvs), gl.STATIC_DRAW);
      gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 0, 0);

      ringIndexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ringIndexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ringIndices), gl.STATIC_DRAW);
      ringIndexCount = ringIndices.length;
    }

    function perspective(fieldOfView, aspect, near, far) {
      const f = 1 / Math.tan(fieldOfView / 2);
      const range = 1 / (near - far);
      return new Float32Array([
        f / aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (near + far) * range, -1,
        0, 0, near * far * range * 2, 0
      ]);
    }

    function identity() {
      return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,-3.05,1]);
    }

    function multiply(a, b) {
      const result = new Float32Array(16);
      for (let column = 0; column < 4; column++) {
        for (let row = 0; row < 4; row++) {
          result[column * 4 + row] =
            a[row] * b[column * 4] +
            a[4 + row] * b[column * 4 + 1] +
            a[8 + row] * b[column * 4 + 2] +
            a[12 + row] * b[column * 4 + 3];
        }
      }
      return result;
    }

    function rotationX(angle) {
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      return new Float32Array([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]);
    }

    function rotationY(angle) {
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]);
    }

    function rotationZ(angle) {
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      return new Float32Array([c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]);
    }

    function scaleMatrix(scale) {
      return new Float32Array([scale,0,0,0, 0,scale,0,0, 0,0,scale,0, 0,0,0,1]);
    }

    renderSphere = function (xDegrees, yDegrees, sphereZoom) {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(planetCanvas.clientWidth * pixelRatio));
      const height = Math.max(1, Math.round(planetCanvas.clientHeight * pixelRatio));
      if (planetCanvas.width !== width || planetCanvas.height !== height) {
        planetCanvas.width = width;
        planetCanvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      let modelView = identity();
      modelView = multiply(modelView, rotationY(yDegrees * Math.PI / 180));
      modelView = multiply(modelView, rotationX(xDegrees * Math.PI / 180));
      modelView = multiply(modelView, scaleMatrix(.575 * sphereZoom));

      gl.uniformMatrix4fv(projectionLocation, false, perspective(38 * Math.PI / 180, 1, 0.1, 100));
      gl.uniform1f(ringPassLocation, 0);
      gl.disable(gl.BLEND);
      gl.enable(gl.CULL_FACE);
      gl.uniformMatrix4fv(modelViewLocation, false, modelView);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer);
      gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      if (hasRings) {
        let ringModelView = identity();
        ringModelView = multiply(ringModelView, rotationY(yDegrees * Math.PI / 180));
        ringModelView = multiply(ringModelView, rotationX(xDegrees * Math.PI / 180));
        ringModelView = multiply(ringModelView, rotationX(20 * Math.PI / 180));
        ringModelView = multiply(ringModelView, rotationZ(-12 * Math.PI / 180));
        ringModelView = multiply(ringModelView, scaleMatrix(.575 * sphereZoom));

        gl.uniformMatrix4fv(modelViewLocation, false, ringModelView);
        gl.uniform1f(ringPassLocation, 1);
        gl.uniform3fv(ringTintLocation, new Float32Array(ringTint));
        gl.uniform1f(ringOpacityLocation, ringOpacity);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.disable(gl.CULL_FACE);
        gl.depthMask(false);
        gl.bindBuffer(gl.ARRAY_BUFFER, ringPositionBuffer);
        gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, ringUvBuffer);
        gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ringIndexBuffer);
        gl.drawElements(gl.TRIANGLES, ringIndexCount, gl.UNSIGNED_SHORT, 0);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
        gl.enable(gl.CULL_FACE);
        gl.uniform1f(ringPassLocation, 0);
      }
    };
    visual.classList.add('webgl-ready');
  } catch (error) {
    console.error('WebGL planet rendering failed; showing the CSS illustration instead.', error);
    planetCanvas.style.display = 'none';
  }
}

const showcase = visual.closest('.planet-showcase');
const resetButton = document.getElementById('planetResetButton');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let rotateX = 0;
let rotateY = 0;
let zoom = 1;
let velocityX = 0;
let velocityY = 0;
let dragging = false;
let lastPointerX = 0;
let lastPointerY = 0;
let lastPointerTime = 0;
let animationFrame = 0;
const pointers = new Map();
let pinchDistance = 0;
let pinchZoom = 1;

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function renderPlanet() {
  if (renderSphere) {
    visual.style.transform = `scale(${zoom.toFixed(3)})`;
    renderSphere(rotateX, rotateY, 1);
  } else {
    visual.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${zoom.toFixed(3)})`;
  }
}

function stopMomentum() {
  if (animationFrame) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }
}

function startInertia() {
  if (reduceMotion.matches) return;
  stopMomentum();

  function tick() {
    if (dragging) {
      animationFrame = 0;
      return;
    }

    if (Math.abs(velocityX) > 0.01 || Math.abs(velocityY) > 0.01) {
      rotateX = clamp(rotateX - velocityX, -75, 75);
      rotateY += velocityY;
      velocityX *= 0.94;
      velocityY *= 0.94;
      renderPlanet();
      animationFrame = window.requestAnimationFrame(tick);
    } else if (!showcase.matches(':hover') && Math.abs(zoom - 1) < 0.001) {
      rotateY += 0.015;
      renderPlanet();
      animationFrame = window.requestAnimationFrame(tick);
    } else {
      animationFrame = 0;
    }
  }

  animationFrame = window.requestAnimationFrame(tick);
}

function pointerDistance() {
  const [first, second] = Array.from(pointers.values());
  if (!first || !second) return 0;
  return Math.hypot(second.x - first.x, second.y - first.y);
}

visual.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  stopMomentum();
  dragging = true;
  visual.classList.add('dragging');
  showcase.classList.add('is-dragging');
  visual.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (pointers.size === 1) {
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    lastPointerTime = performance.now();
  } else if (pointers.size === 2) {
    velocityX = 0;
    velocityY = 0;
    pinchDistance = pointerDistance();
    pinchZoom = zoom;
  }
});

visual.addEventListener('pointermove', (event) => {
  if (!pointers.has(event.pointerId)) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (pointers.size === 2) {
    const distance = pointerDistance();
    if (pinchDistance > 0) {
      zoom = clamp(pinchZoom * (distance / pinchDistance), 0.72, 1.55);
      renderPlanet();
    }
    return;
  }

  if (!dragging) return;
  const now = performance.now();
  const deltaX = event.clientX - lastPointerX;
  const deltaY = event.clientY - lastPointerY;
  const elapsed = Math.max(8, now - lastPointerTime);

  rotateY += deltaX * 0.55;
  rotateX = clamp(rotateX - deltaY * 0.45, -75, 75);
  velocityY = (deltaX * 0.55) / elapsed * 16;
  velocityX = (deltaY * 0.45) / elapsed * 16;

  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  lastPointerTime = now;
  renderPlanet();
});

function releasePointer(event) {
  pointers.delete(event.pointerId);
  if (pointers.size === 0) {
    dragging = false;
    visual.classList.remove('dragging');
    showcase.classList.remove('is-dragging');
    startInertia();
  } else if (pointers.size === 1) {
    const [remainingPointer] = pointers.values();
    lastPointerX = remainingPointer.x;
    lastPointerY = remainingPointer.y;
    lastPointerTime = performance.now();
    velocityX = 0;
    velocityY = 0;
    pinchDistance = 0;
  }
}

visual.addEventListener('pointerup', releasePointer);
visual.addEventListener('pointercancel', releasePointer);

visual.addEventListener('wheel', (event) => {
  event.preventDefault();
  stopMomentum();
  zoom = clamp(zoom - event.deltaY * 0.001, 0.72, 1.55);
  renderPlanet();
  window.clearTimeout(visual.zoomTimer);
  visual.zoomTimer = window.setTimeout(startInertia, 500);
}, { passive: false });

visual.addEventListener('dblclick', () => {
  rotateX = 0;
  rotateY = 0;
  zoom = 1;
  velocityX = 0;
  velocityY = 0;
  renderPlanet();
});

resetButton.addEventListener('click', () => {
  stopMomentum();
  rotateX = 0;
  rotateY = 0;
  zoom = 1;
  velocityX = 0;
  velocityY = 0;
  renderPlanet();
});

visual.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 10 : 4;
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', '0'].includes(event.key)) return;
  event.preventDefault();
  stopMomentum();
  if (event.key === 'ArrowLeft') rotateY -= step;
  if (event.key === 'ArrowRight') rotateY += step;
  if (event.key === 'ArrowUp') rotateX = clamp(rotateX - step, -75, 75);
  if (event.key === 'ArrowDown') rotateX = clamp(rotateX + step, -75, 75);
  if (event.key === '+' || event.key === '=') zoom = clamp(zoom + 0.08, 0.72, 1.55);
  if (event.key === '-') zoom = clamp(zoom - 0.08, 0.72, 1.55);
  if (event.key === '0') { rotateX = 0; rotateY = 0; zoom = 1; }
  renderPlanet();
});

visual.tabIndex = 0;
visual.setAttribute('role', 'application');
visual.setAttribute('aria-label', `${key}. 3D planet. Drag or use arrow keys to rotate; use plus and minus keys to zoom.`);
renderPlanet();

window.addEventListener('resize', renderPlanet, { passive: true });

const isExoplanet = Boolean(exoplanetVisual || planet.visual);
document.getElementById('backLink').href = isExoplanet ? 'index.html#beyond' : 'index.html#planets';
document.getElementById('backText').textContent = isExoplanet ? 'Back to exoplanets' : 'Back to planets';

const returnCutscene = document.getElementById('planetReturnCutscene');
const returnCutsceneWorld = document.getElementById('returnCutsceneWorld');
let returnCutscenePlaying = false;

document.getElementById('backLink').addEventListener('click', (event) => {
  event.preventDefault();
  if (returnCutscenePlaying) return;
  returnCutscenePlaying = true;

  const returnPlanet = visual.cloneNode(false);
  returnPlanet.removeAttribute('id');
  returnPlanet.classList.remove('webgl-ready');
  returnPlanet.classList.add('return-cutscene-planet');
  returnCutsceneWorld.replaceChildren(returnPlanet);

  if (cutsceneWorlds.ringedWorlds.has(key)) {
    const worldRings = document.createElement('span');
    worldRings.className = `return-cutscene-rings cutscene-rings-${key.toLowerCase()}`;
    worldRings.setAttribute('aria-hidden', 'true');
    returnCutsceneWorld.append(worldRings);
  }

  cutsceneWorlds.appendMoons(returnCutsceneWorld, key);

  document.getElementById('returnDestination').textContent = isExoplanet
    ? 'Returning to distant worlds'
    : 'Returning to the solar system';
  document.getElementById('returnPlanetName').textContent = key;
  returnCutscene.setAttribute('aria-hidden', 'false');
  document.body.classList.add('return-cutscene-open');
  returnCutscene.classList.add('active');
  window.SpaceAudio.playTravel('return');

  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 1350;
  window.setTimeout(() => {
    window.location.href = document.getElementById('backLink').href;
  }, duration);
});
