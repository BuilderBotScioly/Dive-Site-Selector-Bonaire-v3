(function () {
  const regionProfiles = {
    washington: {
      island: "Bonaire",
      access: "Shore",
      difficulty: "Advanced",
      depth: "25-100 ft",
      current: "Moderate to strong",
      entry:
        "Remote rocky entries and a more exposed coastline mean this region is best on a calm day.",
      highlights:
        "Wild northern scenery, healthier-looking reef sections, and fewer crowds than central sites.",
      bestFor:
        "Experienced shore divers who want a quieter, more adventurous north-island feel.",
      note:
        "Washington Slagbaai access, closures, and sea state can change, so this region is best treated as a plan-ahead zone."
    },
    northwest: {
      island: "Bonaire",
      access: "Shore",
      difficulty: "Intermediate",
      depth: "20-100 ft",
      current: "Light to moderate",
      entry:
        "Mostly rocky shoreline entries with a little more carrying and footing than central-town sites.",
      highlights:
        "Classic Bonaire shore-diving scenery, coral slope profiles, and regular turtle sightings.",
      bestFor:
        "Divers comfortable with shore entries who want scenic west-coast reef dives.",
      note:
        "Usually worth saving for decent visibility and manageable surge because entries are part of the challenge."
    },
    kralendijk: {
      island: "Bonaire",
      access: "Shore",
      difficulty: "Beginner",
      depth: "15-85 ft",
      current: "Usually light",
      entry:
        "Convenient central entries with shorter drives, easier setups, and forgiving profiles.",
      highlights:
        "Easy logistics, lots of fish life, and great options for repeat dives or late-afternoon water time.",
      bestFor:
        "Check-out dives, night dives, photographers, and mixed-experience buddy teams.",
      note:
        "These are the sites that are easiest to fit around meals, tank swaps, and relaxed two-dive days."
    },
    airport: {
      island: "Bonaire",
      access: "Shore",
      difficulty: "Beginner",
      depth: "20-90 ft",
      current: "Light to mild",
      entry:
        "Generally easy south-of-town entries with sandy starts or manageable ironshore access.",
      highlights:
        "Reliable conditions, practical resort-area access, and easy pairing into short drive loops.",
      bestFor:
        "Simple shore logistics, easy first dives, and building a flexible day plan from the resort corridor.",
      note:
        "A strong part of the island for low-drama diving when you want convenience more than adventure."
    },
    centralSouth: {
      island: "Bonaire",
      access: "Shore",
      difficulty: "Intermediate",
      depth: "25-100 ft",
      current: "Light to moderate",
      entry:
        "Straightforward to moderately challenging shore entries, depending on site and surge.",
      highlights:
        "Several of Bonaire's signature dives live here, including pier, wreck, and double-reef style layouts.",
      bestFor:
        "Divers who want iconic Bonaire sites without the longer north-park drive.",
      note:
        "This stretch is great when you want variety in one day: reef slope, structure, or a deeper first dive."
    },
    south: {
      island: "Bonaire",
      access: "Shore",
      difficulty: "Intermediate",
      depth: "20-100 ft",
      current: "Light to moderate",
      entry:
        "Mostly open south-coast entries with easier beach or ironshore setups when conditions cooperate.",
      highlights:
        "Open water feel, photogenic salt-pan scenery, and several famous southern yellow-rock dives.",
      bestFor:
        "Divers who want broad reef profiles and a simple out-and-back driving plan from the resort area.",
      note:
        "The south often feels less crowded, but wind and open-water chop still matter for comfort on entry."
    },
    klein: {
      island: "Klein Bonaire",
      access: "Boat",
      difficulty: "Intermediate",
      depth: "20-90 ft",
      current: "Light to moderate",
      entry:
        "Usually approached by boat from the Kralendijk side, with conditions varying by pickup point and mooring.",
      highlights:
        "Bright sand, clear blue water, healthy coral sections, and classic boat-dive drift potential.",
      bestFor:
        "Boat divers, multilevel profiles, and divers wanting a relaxed day built around Klein Bonaire.",
      note:
        "Boat routes, moorings, and afternoon access windows can change, so operator advice matters here."
    }
  };

  const siteGroups = [
    {
      area: "Washington Slagbaai",
      region: "washington",
      sites: [
        { id: "north-salina", name: "North Salina", lat: 12.329, lng: -68.3944 },
        { id: "south-salina", name: "South Salina", lat: 12.3247, lng: -68.3911 },
        { id: "bloodlet", name: "Bloodlet", lat: 12.3209, lng: -68.3878 },
        { id: "rappel", name: "Rappel", lat: 12.3164, lng: -68.3839 },
        { id: "boca-bartol", name: "Boca Bartol", lat: 12.3118, lng: -68.3794 },
        { id: "boka-slagbaai", name: "Boka Slagbaai", lat: 12.3066, lng: -68.3752 },
        { id: "playa-funchi", name: "Playa Funchi", lat: 12.3011, lng: -68.3709 },
        { id: "nukove", name: "Nukove", lat: 12.2967, lng: -68.3668 },
        { id: "webers-joy", name: "Weber's Joy", lat: 12.2918, lng: -68.3622 },
        { id: "toris-reef", name: "Tori's Reef", lat: 12.2863, lng: -68.3577 },
        { id: "jeff-davis-memorial", name: "Jeff Davis Memorial", lat: 12.2815, lng: -68.3539 },
        { id: "taylor-made", name: "Taylor Made", lat: 12.2768, lng: -68.3496 }
      ]
    },
    {
      area: "North West Coast",
      region: "northwest",
      sites: [
        { id: "karpata", name: "Karpata", lat: 12.2892, lng: -68.3687 },
        { id: "1000-steps", name: "1000 Steps", lat: 12.2753, lng: -68.3704 },
        { id: "tolo", name: "Tolo", lat: 12.2587, lng: -68.3654 },
        { id: "black-durgon", name: "Black Durgon", lat: 12.2523, lng: -68.3619 },
        { id: "country-garden", name: "Country Garden", lat: 12.2468, lng: -68.3591 },
        { id: "la-machaca", name: "La Machaca", lat: 12.2396, lng: -68.3553 },
        { id: "oil-slick-leap", name: "Oil Slick Leap", lat: 12.224, lng: -68.3403 },
        { id: "la-danias-leap", name: "La Dania's Leap", lat: 12.2144, lng: -68.3348 },
        { id: "cliffs", name: "The Cliff", lat: 12.1978, lng: -68.3249 },
        { id: "andrea-i", name: "Andrea I", lat: 12.2459, lng: -68.3578 },
        { id: "andrea-ii", name: "Andrea II", lat: 12.2404, lng: -68.3532 },
        { id: "front-porch", name: "Front Porch", lat: 12.1807, lng: -68.3064 },
        { id: "reef-scientifico", name: "Reef Scientifico", lat: 12.1862, lng: -68.3129 }
      ]
    },
    {
      area: "Kralendijk",
      region: "kralendijk",
      sites: [
        { id: "bari-reef", name: "Bari Reef", lat: 12.1707, lng: -68.2892 },
        { id: "buddys-reef", name: "Buddy's Reef", lat: 12.1687, lng: -68.2914 },
        { id: "sand-dollar-reef", name: "Sand Dollar Reef", lat: 12.1667, lng: -68.2899 },
        { id: "something-special", name: "Something Special", lat: 12.1553, lng: -68.2831 },
        { id: "town-pier", name: "Town Pier", lat: 12.1511, lng: -68.2769, difficulty: "Advanced" },
        { id: "calabas", name: "Calabas Reef", lat: 12.1487, lng: -68.2815 },
        { id: "small-wall", name: "Small Wall", lat: 12.1463, lng: -68.2799 },
        { id: "yellow-submarine", name: "Yellow Submarine", lat: 12.1446, lng: -68.2784 },
        { id: "carls-hill", name: "Carl's Hill", lat: 12.1427, lng: -68.2801 }
      ]
    },
    {
      area: "Airport Corridor",
      region: "airport",
      sites: [
        { id: "windsock", name: "Windsock", lat: 12.1321, lng: -68.2845 },
        { id: "the-lake", name: "The Lake", lat: 12.1223, lng: -68.2838 },
        { id: "donkey-beach", name: "Donkey Beach", lat: 12.1146, lng: -68.2818 },
        { id: "punt-vierkant", name: "Punt Vierkant", lat: 12.1048, lng: -68.2799 },
        { id: "18-palms", name: "18 Palms", lat: 12.0956, lng: -68.2791 },
        { id: "bachelors-beach", name: "Bachelor's Beach", lat: 12.0391, lng: -68.2813, difficulty: "Intermediate" },
        { id: "aquarius", name: "Aquarius", lat: 12.0427, lng: -68.2793, difficulty: "Intermediate" }
      ]
    },
    {
      area: "Central South",
      region: "centralSouth",
      sites: [
        { id: "hilma-hooker", name: "Hilma Hooker", lat: 12.0948, lng: -68.2824, difficulty: "Advanced" },
        { id: "wreck-of-the-windjammer", name: "Wreck of the Windjammer", lat: 12.0906, lng: -68.2818, difficulty: "Advanced" },
        { id: "alice-in-wonderland", name: "Alice in Wonderland", lat: 12.0818, lng: -68.2794 },
        { id: "angel-city", name: "Angel City", lat: 12.0708, lng: -68.2786 },
        { id: "salt-pier", name: "Salt Pier", lat: 12.0536, lng: -68.2774 },
        { id: "sweet-dreams", name: "Sweet Dreams", lat: 12.0619, lng: -68.2781 },
        { id: "salt-city", name: "Salt City", lat: 12.0582, lng: -68.2778 },
        { id: "jerrys-reef", name: "Jerry's Reef", lat: 12.0739, lng: -68.2787 },
        { id: "jeannies-glory", name: "Jeannie's Glory", lat: 12.0487, lng: -68.2782 }
      ]
    },
    {
      area: "South",
      region: "south",
      sites: [
        { id: "pink-beach", name: "Pink Beach", lat: 12.0095, lng: -68.2814 },
        { id: "white-slave", name: "White Slave", lat: 12.0019, lng: -68.2835 },
        { id: "margate-bay", name: "Margate Bay", lat: 11.9935, lng: -68.2868 },
        { id: "red-slave", name: "Red Slave", lat: 11.9881, lng: -68.2917 },
        { id: "invisibles", name: "Invisibles", lat: 11.9672, lng: -68.3044, difficulty: "Advanced" },
        { id: "lighthouse-point", name: "Lighthouse Point", lat: 11.9624, lng: -68.3123, difficulty: "Advanced" },
        { id: "cai", name: "Cai", lat: 12.0189, lng: -68.2796 },
        { id: "petris-pillar", name: "Petri's Pillar", lat: 11.9792, lng: -68.2986, difficulty: "Advanced" }
      ]
    },
    {
      area: "Klein Bonaire",
      region: "klein",
      sites: [
        { id: "no-name", name: "No Name Beach", lat: 12.1745, lng: -68.3241, difficulty: "Beginner" },
        { id: "rock-pile", name: "Rock Pile", lat: 12.1764, lng: -68.3217 },
        { id: "ebo-special", name: "Ebo's Special", lat: 12.1672, lng: -68.3281 },
        { id: "forest", name: "Forest", lat: 12.1858, lng: -68.3192 },
        { id: "jerrys-jam", name: "Jerry's Jam", lat: 12.1887, lng: -68.3098 },
        { id: "montes-divi-tree", name: "Monte's Divi Tree", lat: 12.1639, lng: -68.3073 },
        { id: "leonoras-reef", name: "Leonora's Reef", lat: 12.1541, lng: -68.3162 },
        { id: "hands-off", name: "Hands Off", lat: 12.1603, lng: -68.3128 },
        { id: "keepsake", name: "Keepsake", lat: 12.1702, lng: -68.3141 },
        { id: "mi-dushi", name: "Mi Dushi", lat: 12.1731, lng: -68.3097 },
        { id: "nearest-point", name: "Nearest Point", lat: 12.1648, lng: -68.3049 },
        { id: "joannes-sunchi", name: "Joanne's Sunchi", lat: 12.1685, lng: -68.3014 },
        { id: "sampler", name: "Sampler", lat: 12.1789, lng: -68.3061 },
        { id: "south-reef", name: "South Reef", lat: 12.1513, lng: -68.3112 },
        { id: "bon-bini-na-kas", name: "Bon Bini Na Kas", lat: 12.1814, lng: -68.3119 },
        { id: "munks-haven", name: "Munk's Haven", lat: 12.1864, lng: -68.3156 },
        { id: "sharons-serenity", name: "Sharon's Serenity", lat: 12.1584, lng: -68.3195 },
        { id: "carls-hill-annex", name: "Carl's Hill Annex", lat: 12.1621, lng: -68.3234 }
      ]
    }
  ];

  const overrides = {
    "1000-steps": {
      note: "The famous climb back out is the part most divers remember, even though the dive profile itself is friendly.",
      highlights: "Turtles, beautiful water color, and one of Bonaire's most photographed shore-dive entries."
    },
    "bachelors-beach": {
      entry: "The steps and short carry are the challenge more than the underwater route.",
      highlights: "A rewarding southern reef dive very close to the resort corridor."
    },
    "hilma-hooker": {
      depth: "60-100+ ft",
      current: "Mild to moderate",
      highlights: "Bonaire's signature wreck dive with a dramatic silhouette and deeper profile.",
      bestFor: "Experienced divers planning gas, depth, and no-decompression time carefully.",
      note: "Best handled as a depth-focused dive rather than a casual long-bottom-time reef dive."
    },
    "town-pier": {
      current: "Usually mild",
      highlights: "Dark under-pier atmosphere, sponge growth, and one of the island's best-known night-dive settings.",
      bestFor: "Advanced divers, photographers, and guided or permission-based pier dives.",
      note: "Access and permission can vary, so this is a site to confirm locally before planning around."
    },
    "salt-pier": {
      highlights: "Massive pier structure, fish schools, and one of the island's most iconic photo dives.",
      note: "Always confirm current commercial access restrictions before building the day around this site."
    },
    "no-name-beach": {
      highlights: "Easy beach-and-reef combination with clear water and one of the most relaxed Klein Bonaire experiences.",
      bestFor: "Beginner divers, snorkelers, and easy boat days that mix beach time and reef time.",
      note: "A very good first Klein dive if you want the day to start simply."
    },
    "wreck-of-the-windjammer": {
      difficulty: "Advanced",
      depth: "45-90 ft",
      current: "Mild to moderate",
      highlights: "Wreck-oriented dive planning with more structure than a simple reef drift.",
      bestFor: "Divers who want another structure-heavy profile after Hilma Hooker.",
      note: "Conditions and wreck condition can change, so think of this as a guide-level planning marker."
    },
    "oil-slick-leap": {
      difficulty: "Intermediate",
      highlights: "Memorable north-west entry, good reef life, and a site many people remember for the leap.",
      note: "The entry style makes it fun on the way in and more serious on the way out."
    },
    "the-cliff": {
      difficulty: "Intermediate",
      highlights: "Steeper wall feeling and a stronger sense of vertical relief than many easy central sites."
    },
    "invisibles": {
      highlights: "Open-water southern feel with fewer casual divers and a more committing profile.",
      bestFor: "Experienced divers who want a bigger, less sheltered south-end dive."
    },
    "lighthouse-point": {
      highlights: "Far-south exposure and a more adventurous end-of-the-road feeling underwater and topside."
    },
    "hands-off": {
      highlights: "Clear Klein Bonaire water, pretty reef structure, and a very classic boat-dive feel."
    }
  };

  const locationOverrides = {
    "boka-slagbaai": {
      lat: 12.305064,
      lng: -68.369203,
      markerType: "parking"
    },
    "playa-funchi": {
      lat: 12.305064,
      lng: -68.369203,
      markerType: "parking"
    },
    nukove: {
      lat: 12.295247,
      lng: -68.358368,
      markerType: "parking"
    },
    "webers-joy": {
      lat: 12.295247,
      lng: -68.358368,
      markerType: "parking"
    },
    "toris-reef": {
      lat: 12.295247,
      lng: -68.358368,
      markerType: "parking"
    },
    "taylor-made": {
      lat: 12.269552,
      lng: -68.345332,
      markerType: "parking"
    },
    karpata: {
      lat: 12.219807,
      lng: -68.352001,
      markerType: "parking"
    },
    "1000-steps": {
      lat: 12.210908,
      lng: -68.321448,
      markerType: "parking"
    },
    "country-garden": {
      lat: 12.238816,
      lng: -68.356117,
      markerType: "parking"
    },
    "la-machaca": {
      area: "Kralendijk",
      lat: 12.172441,
      lng: -68.288247,
      markerType: "parking"
    },
    "oil-slick-leap": {
      lat: 12.215482,
      lng: -68.337174,
      markerType: "parking"
    },
    "la-danias-leap": {
      lat: 12.215482,
      lng: -68.337174,
      markerType: "parking"
    },
    cliffs: {
      lat: 12.20753,
      lng: -68.317841,
      markerType: "parking"
    },
    "andrea-i": {
      lat: 12.188016,
      lng: -68.296542,
      markerType: "parking"
    },
    "andrea-ii": {
      lat: 12.191701,
      lng: -68.297058,
      markerType: "parking"
    },
    "front-porch": {
      lat: 12.181163,
      lng: -68.29341,
      markerType: "parking"
    },
    "reef-scientifico": {
      lat: 12.20051,
      lng: -68.308609,
      markerType: "parking"
    },
    "bari-reef": {
      lat: 12.171549,
      lng: -68.28776,
      markerType: "parking"
    },
    "buddys-reef": {
      lat: 12.170679,
      lng: -68.287134,
      markerType: "parking"
    },
    "sand-dollar-reef": {
      lat: 12.167748,
      lng: -68.286469,
      markerType: "parking"
    },
    "something-special": {
      lat: 12.156141,
      lng: -68.278767,
      markerType: "parking"
    },
    "town-pier": {
      lat: 12.149517,
      lng: -68.276635,
      markerType: "parking"
    },
    calabas: {
      lat: 12.143436,
      lng: -68.275477,
      markerType: "parking"
    },
    "small-wall": {
      lat: 12.146711,
      lng: -68.276346,
      markerType: "parking"
    },
    "yellow-submarine": {
      lat: 12.146711,
      lng: -68.276346,
      markerType: "parking"
    },
    "carls-hill": {
      lat: 12.144727,
      lng: -68.274702,
      markerType: "parking"
    },
    windsock: {
      lat: 12.128418,
      lng: -68.284839,
      markerType: "parking"
    },
    "the-lake": {
      lat: 12.12479,
      lng: -68.286429,
      markerType: "parking"
    },
    "donkey-beach": {
      lat: 12.119708,
      lng: -68.289201,
      markerType: "parking"
    },
    "punt-vierkant": {
      lat: 12.113556,
      lng: -68.292189,
      markerType: "parking"
    },
    "bachelors-beach": {
      lat: 12.12479,
      lng: -68.286429,
      markerType: "parking"
    },
    "hilma-hooker": {
      lat: 12.113556,
      lng: -68.292189,
      markerType: "entryParking"
    },
    "salt-pier": {
      lat: 12.082336,
      lng: -68.282957,
      markerType: "accessPoint"
    },
    "pink-beach": {
      lat: 12.062847,
      lng: -68.282235,
      markerType: "accessPoint"
    },
    "white-slave": {
      lat: 12.057557,
      lng: -68.281204,
      markerType: "accessPoint"
    }
  };

  function buildCatalogSite(site, group) {
    const profile = regionProfiles[group.region];
    const override = overrides[site.id] || {};
    const locationOverride = locationOverrides[site.id] || {};

    return {
      id: site.id,
      name: site.name,
      island: override.island || profile.island,
      area: locationOverride.area || group.area,
      lat: locationOverride.lat || site.lat,
      lng: locationOverride.lng || site.lng,
      access: override.access || site.access || profile.access,
      difficulty: override.difficulty || site.difficulty || profile.difficulty,
      depth: override.depth || site.depth || profile.depth,
      current: override.current || site.current || profile.current,
      entry: override.entry || site.entry || profile.entry,
      highlights: override.highlights || site.highlights || profile.highlights,
      bestFor: override.bestFor || site.bestFor || profile.bestFor,
      note: override.note || site.note || profile.note,
      markerType: locationOverride.markerType || (profile.access === "Boat" ? "boatSite" : "catalog")
    };
  }

  window.BONAIRE_SITE_CATALOG = siteGroups.flatMap((group) =>
    group.sites.map((site) => buildCatalogSite(site, group))
  );
})();
