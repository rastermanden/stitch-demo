export const clayTypes = [
  {
    id: "earthenware",
    name: "Earthenware",
    description:
      "One of the oldest clay bodies in human history, earthenware is a low-fire clay that retains some porosity even after firing. It typically presents in warm red, orange, or buff tones due to its iron content, and has long been used for tiles, bricks, and decorative wares. Its accessibility and forgiving nature make it a popular choice for beginners and production potters alike.",
    firingTemp: "1000–1150°C",
    strengths: [
      "Fires at temperatures achievable in a basic electric kiln without advanced equipment",
      "Highly plastic and forgiving to throw, hand-build, or sculpt",
      "Wide range of natural warm body colours without added colourants",
      "Accepts bright, vivid low-fire glazes that would burn off at higher temperatures",
      "Inexpensive and widely available from most ceramic suppliers",
    ],
    weaknesses: [
      "Remains porous after firing, requiring a well-fitting glaze for food- or water-safe use",
      "Significantly weaker and more chip-prone than stoneware or porcelain",
      "Glaze crazing (surface cracking) is common if clay-glaze thermal expansion is mismatched",
      "Not suitable for cookware or oven use due to low thermal shock resistance",
      "Scratches and stains more readily than higher-fired bodies",
    ],
  },
  {
    id: "stoneware",
    name: "Stoneware",
    description:
      "Stoneware is the workhorse of studio and production pottery, fired to mid or high temperatures where it vitrifies into a dense, stone-like body. It ranges in colour from light grey and tan to deep brown, often with subtle speckling from iron or grog content. Its combination of durability, workability, and compatibility with a huge range of glazes makes it the most versatile clay body in contemporary ceramics.",
    firingTemp: "1200–1300°C",
    strengths: [
      "Vitrifies to a dense, non-porous state, making it food- and water-safe without a glaze",
      "Highly durable and chip-resistant — well suited for functional tableware and daily use",
      "Compatible with an enormous range of mid- and high-fire glazes including ash, shino, and tenmoku",
      "Forgiving to throw and handles well at both wheel and hand-building stages",
      "Accepts decorative techniques such as slip trailing, carving, and faceting with ease",
    ],
    weaknesses: [
      "Requires a kiln capable of reaching 1200°C+, which excludes some entry-level electric kilns",
      "Higher firing costs in energy compared to earthenware",
      "The grey/brown body can mute transparent or light-coloured glazes compared to porcelain",
      "Heavier than porcelain, which can be fatiguing for extended throwing sessions",
      "Natural colouration can look muddy under thin, pale glazes",
    ],
  },
  {
    id: "porcelain",
    name: "Porcelain",
    description:
      "Porcelain is a refined, high-fire clay body prized for its brilliant white colour, fine grain, and translucency when thrown thin enough. Composed primarily of kaolin with added feldspar and silica, it vitrifies fully at high temperatures and produces a glass-like, non-porous surface. It is technically demanding to work with but rewards skilled potters with results unmatched in elegance and refinement.",
    firingTemp: "1250–1400°C",
    strengths: [
      "Exceptionally white, bright body that makes glaze colours appear vivid and true",
      "Can be thrown thin enough to achieve translucency, ideal for delicate tableware and lanterns",
      "Fully vitrified — inherently food- and water-safe even unglazed",
      "Produces a smooth, glass-like fired surface with a refined aesthetic",
      "Ideal for detailed surface decoration, fine carving, and celadon or transparent glazes",
    ],
    weaknesses: [
      "Notoriously short and less plastic than stoneware, requiring skilled handling to avoid cracking",
      "Prone to warping and slumping during firing if walls are uneven or forms are unsupported",
      "Highly unforgiving of over-working — loses plasticity quickly if worked too long",
      "Requires a kiln capable of sustained high temperatures with accurate pyrometer control",
      "Expensive compared to stoneware, and waste rates for beginners can be high",
    ],
  },
  {
    id: "terracotta",
    name: "Terracotta",
    description:
      "Terracotta is a specific type of earthenware characterised by its rich, deep red-orange colour, derived from high iron oxide content. It has been used for millennia across Mediterranean, African, and Asian cultures for everything from roof tiles to garden pots and storage vessels. Its natural unglazed surface is itself decorative, and it remains highly breathable even after firing.",
    firingTemp: "950–1100°C",
    strengths: [
      "Distinctive deep red-orange colour is visually striking and requires no glaze to be decorative",
      "Very low firing temperature, accessible in basic kilns and even some primitive firing setups",
      "Breathable, porous body is ideal for outdoor planters, water-storage vessels, and root cellars",
      "Excellent compatibility with terra sigillata and burnishing for polished, low-fire surfaces",
      "Widely available and among the most affordable clay bodies on the market",
    ],
    weaknesses: [
      "Highly porous — absorbs water and is unsuitable for liquid-holding vessels unless thoroughly glazed inside",
      "Frost damage is a serious risk for outdoor unglazed terracotta in freezing climates",
      "Very limited firing range — exceeding 1100°C causes discolouration, bloating, or melting",
      "Fragile compared to higher-fired bodies; chips and breaks easily",
      "Iron content causes darker glazes to appear muddy; bright glazes are harder to achieve",
    ],
  },
  {
    id: "ball-clay",
    name: "Ball Clay",
    description:
      "Ball clay is an exceptionally fine-grained, highly plastic sedimentary clay rarely used on its own but essential as a blending ingredient in ceramic bodies. It is added to porcelain and stoneware recipes to improve workability and plasticity, as pure kaolin alone is too short to throw. Ball clay fires to a creamy white or light buff colour and contributes to a smooth, cohesive body texture.",
    firingTemp: "1200–1300°C (typically in blended bodies)",
    strengths: [
      "Dramatically increases plasticity in blended bodies, making short clays like kaolin throwable",
      "Fine particle size produces a smooth, dense body surface ideal for detailed decoration",
      "Fires to a clean white or cream tone that preserves glaze colour accuracy",
      "High dry strength reduces breakage of greenware before bisque firing",
      "Versatile binder compatible with most mid- and high-fire stoneware and porcelain recipes",
    ],
    weaknesses: [
      "High shrinkage rate — can cause cracking if used in excess or added to a low-shrinkage body",
      "Contains organic material that burns out during firing, potentially causing pinholes in glaze",
      "Not suitable for use as a standalone throwing clay — must be blended into a body recipe",
      "Requires careful recipe balancing; too much ball clay makes a body sticky and difficult to trim",
      "Can introduce variable colouration if sourced from different suppliers or quarries",
    ],
  },
  {
    id: "fire-clay",
    name: "Fire Clay",
    description:
      "Fire clay is a coarse, refractory clay body capable of withstanding extremely high temperatures without deforming. Its high alumina content and low flux levels make it the material of choice for kiln furniture, brick linings, and saggers. When used in studio ceramic bodies, it contributes texture, speckle, and an earthy, rustic quality that many studio potters prize for sculptural work.",
    firingTemp: "1300–1400°C+",
    strengths: [
      "Extremely high refractoriness — essential for kiln furniture and high-temperature applications",
      "Coarse, groggy texture adds visual interest and handmade character to sculptural work",
      "Excellent thermal shock resistance, making it suitable for cookware and woodfire applications",
      "Blending with stoneware produces a textured, speckled body favoured in anagama and wood firing",
      "Generally inexpensive and available in a wide range of particle sizes",
    ],
    weaknesses: [
      "Very short and difficult to throw on the wheel — suitable mainly for hand-building or as a blend",
      "Coarse texture requires thicker walls, which limits delicate or detailed form-making",
      "Absorbs glaze unevenly due to its open, porous surface, making glaze coverage unpredictable",
      "Fired surface can look overly rough for domestic functional ware without careful finishing",
      "High shrinkage differential from coarse particles can cause surface cracking if clay is not adequately open",
    ],
  },
  {
    id: "raku-clay",
    name: "Raku Clay",
    description:
      "Raku clay is a specially formulated body designed to withstand the severe thermal shock of the raku firing process, in which red-hot pots are removed directly from the kiln and plunged into a post-firing reduction chamber. The body is intentionally 'open' — loaded with coarse grog, sand, or organic material — to allow rapid temperature changes without cracking. It is not intended to produce vitrified, watertight wares but rather dramatic, atmospheric surfaces.",
    firingTemp: "900–1000°C",
    strengths: [
      "Formulated to survive extreme thermal shock without cracking — directly enables raku technique",
      "Open, groggy texture creates textural interest and aids carbon absorption during reduction",
      "Low firing temperature is accessible in small, inexpensive raku kilns or propane-fired setups",
      "Produces dramatic, unpredictable metallic and carbon-black surface effects unique to raku",
      "Fast firing cycle (often under an hour) makes it ideal for workshops and demonstration settings",
    ],
    weaknesses: [
      "Porous, non-vitrified body makes finished pieces unsuitable for food or water contact",
      "Groggy texture is rough on the hands during extended throwing or hand-building sessions",
      "Low firing temperature limits glaze options — standard stoneware glazes will not mature properly",
      "Fragile after firing due to open body structure; pieces crack or break more easily than functional wares",
      "Fired results are highly variable and difficult to reproduce consistently, which frustrates production work",
    ],
  },
];

export const glazeTypes = [
  {
    id: "transparent",
    name: "Transparent (Lead-Free)",
    description:
      "A lead-free clear glaze is a fundamental studio glaze that fires to a glassy, colourless surface, allowing the clay body, slip decoration, or underglaze work beneath to show through undistorted. Modern food-safe transparent glazes are formulated with boron or alkaline fluxes to replace the lead once universally used in traditional ceramics. It is the essential base for layering, mixing, and over-glazing in contemporary practice.",
    firingRange: "Cone 06–10 (formulation-dependent)",
    finish: "Glossy",
    strengths: [
      "Food-safe when correctly formulated — allows domestic functional ware with underglaze decoration",
      "Showcases the natural colour and texture of the clay body or any surface decoration beneath",
      "Extremely versatile base for adding stains or oxides to create custom colour glazes",
      "Predictable, consistent results make it ideal for production and repeat-batch firing",
      "Available in a wide range of firing ranges from low-fire earthenware to high-fire stoneware",
    ],
    weaknesses: [
      "Any glaze defects (pinholes, crawling, crazing) are immediately visible against a transparent surface",
      "Requires precise fit to the clay body — thermal expansion mismatch causes crazing or shivering",
      "Bland on its own without underlying decoration; relies entirely on what is beneath it for visual interest",
      "High-gloss finish shows fingerprints, scratches, and surface wear over time",
      "Thin or uneven application produces an 'unwashed' look with dry, matte patches",
    ],
  },
  {
    id: "celadon",
    name: "Celadon",
    description:
      "Celadon is a celebrated East Asian glaze tradition producing pale jade-green, blue-green, or grey-green tones through small amounts of iron oxide in a transparent, feldspathic glaze. Originating in ancient China and Korea, celadon glazes achieve their distinctive colour through subtle interaction between iron oxide and silica in oxidation or reduction atmospheres. Reduction firing deepens and blued the colour, while oxidation produces warmer, yellower greens.",
    firingRange: "Cone 8–11",
    finish: "Glossy to Satin",
    strengths: [
      "Subtle, refined colour palette with exceptional depth and translucency where glaze pools in recesses",
      "Accentuates carved or textured surfaces by pooling colour in low areas and thinning on raised edges",
      "Highly food-safe, non-reactive, and durable — ideal for fine functional tableware",
      "Reproducible with precise recipes — one of the most predictable high-fire glazes in the studio",
      "Culturally significant and aesthetically timeless — appeals to a wide market for studio pottery sales",
    ],
    weaknesses: [
      "Requires precise iron oxide percentages — small variations dramatically shift colour from grey-green to yellow-brown",
      "Reduction firing demands a gas or wood kiln, which is inaccessible to electric-kiln-only studios",
      "Pale, understated colour can look washed out or dull if the clay body is too dark or coarse",
      "High firing temperature is energy-intensive and requires reliable kiln calibration",
      "Pooling in recesses can become overly thick and obscure fine detail in carved surfaces",
    ],
  },
  {
    id: "ash-glaze",
    name: "Ash Glaze",
    description:
      "Ash glazes are made by collecting and processing the ash of burned wood, straw, rice husks, or other plant material, which is rich in calcium, potassium, silica, and other fluxes. When applied to clay and fired at high temperatures, these glazes flow, shift, and develop unique surface textures that are impossible to replicate with synthetic materials. No two ash glaze firings produce identical results, and the variation itself is the aesthetic.",
    firingRange: "Cone 8–12",
    finish: "Matte to Glossy (variable)",
    strengths: [
      "Produces genuinely organic, natural surfaces that directly reflect the raw materials and firing atmosphere",
      "Glaze movement and flow create visual layering and depth unavailable from commercial glaze bases",
      "Environmentally derived from agricultural or forestry waste — low-impact sourcing",
      "Pairs exceptionally well with woodfire and anagama kilns where natural fly ash adds additional surface effects",
      "Produces unique results each firing, making every piece a one-of-a-kind object",
    ],
    weaknesses: [
      "Ash composition varies significantly by source — consistent results require careful testing and batching",
      "Processing raw ash (washing to remove soluble flux) is time-consuming and requires safety precautions",
      "Heavy flow at high temperatures risks pots sticking to kiln shelves — requires wax resist and careful placement",
      "Results are highly dependent on kiln atmosphere, temperature, and placement — not suited to production work",
      "Regulatory restrictions on collecting ash from certain sources may apply in some regions",
    ],
  },
  {
    id: "shino",
    name: "Shino",
    description:
      "Shino is a classic Japanese glaze tradition from the Mino region, characterised by its thick, milky-white, opaque surface with a distinctive crawled or orange-peel texture, and vivid orange-red flashing where the glaze thins over the clay body. Its defining feature is carbon trapping — the thick glaze layer traps carbon from the kiln atmosphere, creating black smudges, blushes, and depth within the white. Shino is one of the most revered and imitated glazes in Western studio ceramics.",
    firingRange: "Cone 8–11",
    finish: "Matte to Satin (textured)",
    strengths: [
      "Carbon trapping creates a unique depth and variation — no two Shino pieces look identical",
      "Thick, textured surface emphasises brushwork, fingerprints, and the hand of the maker",
      "Orange-red flashing on exposed clay body produces a warm, dramatic colour contrast",
      "Well-regarded in the collector and gallery market, associating work with Japanese ceramic tradition",
      "Highly forgiving of imprecise application — uneven thickness enhances the aesthetic rather than harming it",
    ],
    weaknesses: [
      "Thick application is prone to crawling and peeling during firing if not bisqued to the correct temperature",
      "Carbon trapping requires a reduction atmosphere — difficult to achieve predictably in electric kilns",
      "High flux content makes the glaze flow heavily, risking kiln shelf damage if applied too thickly at the base",
      "Not reliably food-safe without testing — crawled surfaces can harbour bacteria in textured pits",
      "Highly variable results make it difficult to produce consistent work for functional tableware sets",
    ],
  },
  {
    id: "tenmoku",
    name: "Tenmoku / Iron Glaze",
    description:
      "Tenmoku glazes are high-iron glazes of Chinese origin that fire to a deep, lustrous brown-black in oxidation, with dramatic effects available in reduction firing. In reduction, iron crystals can develop into the famous oil-spot pattern — scattered rust and gold droplets across a dark field — or into hare's fur streaks. The name comes from the Japanese reading of Tianmu, a Chinese mountain monastery where Japanese monks first encountered these glazes.",
    firingRange: "Cone 8–11",
    finish: "Glossy to Lustrous",
    strengths: [
      "Rich, deep surface colours ranging from warm amber to blue-black depending on atmosphere and temperature",
      "Reduction firing produces spectacular oil-spot and hare's fur effects that command high collector interest",
      "High iron content makes the glaze naturally durable and scratch-resistant when fully matured",
      "Dramatic visual contrast pairs beautifully with both coarse stoneware and fine porcelain bodies",
      "Historically significant in East Asian ceramic tradition, lending cultural gravitas to the work",
    ],
    weaknesses: [
      "Oil-spot and hare's fur effects require precise reduction timing — even small deviations change the result completely",
      "Very high iron content makes the glaze extremely runny at peak temperature, requiring thick clay catchers",
      "Unpredictable in oxidation electric kilns — produces flat brown surfaces without the reduction effects",
      "Glaze runs can fuse pots to kiln shelves, causing expensive damage and wasted work",
      "Dark surface conceals clay body colour and any slip or underglaze decoration applied beneath",
    ],
  },
  {
    id: "crystalline",
    name: "Crystalline Glaze",
    description:
      "Crystalline glazes grow large zinc silicate crystals on the glaze surface during a carefully controlled slow cooling cycle after firing. The crystals form in rosette, star, or snowflake patterns, ranging from a few millimetres to over 20 centimetres across, and can incorporate secondary colours through oxide additions. They represent one of the most technically demanding achievements in studio ceramics, requiring precise chemistry, a programmable kiln, and significant experience.",
    firingRange: "Cone 8–11",
    finish: "Crystalline (glossy between crystals)",
    strengths: [
      "Produces visually spectacular, large-scale crystal formations found in no other ceramic tradition",
      "Crystal colour can be manipulated through oxide additions to create multi-coloured effects within a single firing",
      "Commands premium prices in the gallery and collector market due to technical difficulty",
      "Each piece is genuinely unique — crystal growth patterns are non-repeatable",
      "A mastery benchmark in studio ceramics that demonstrates exceptional technical skill",
    ],
    weaknesses: [
      "Requires a programmable kiln with precise temperature holds of several hours during the cooling cycle",
      "High zinc and low alumina chemistry makes the glaze extremely fluid, requiring individual clay catchers under each pot",
      "Clay body must be nearly grog-free smooth porcelain — any surface roughness disrupts crystal nucleation",
      "Failure rate is high even for experienced crystalline potters; wastage of pots and materials is expected",
      "Glaze is not food-safe — the porous surface between crystals traps bacteria and is difficult to clean",
    ],
  },
  {
    id: "slip-engobe",
    name: "Slip / Engobe",
    description:
      "A slip is a liquid suspension of clay in water, applied to the surface of leather-hard or bone-dry greenware to add colour, texture, or a smooth working surface before firing. An engobe is a refined slip with added non-clay materials such as silica and feldspar that adjust its thermal expansion to better fit a range of clay bodies. Unlike glazes, slips and engobes are clay-based and do not become glassy — they remain opaque and matte unless a transparent glaze is applied over them.",
    firingRange: "Cone 06–10 (matches clay body)",
    finish: "Matte / Opaque (or as base for transparent glaze)",
    strengths: [
      "Allows bold, painterly colour on the clay surface using simple ceramic stains without specialist glaze chemistry",
      "Applied at leather-hard stage, allowing direct integration with surface texture, carving, and slip trailing",
      "Can be used to unify a textured or mixed-body surface with a smooth, even colour field",
      "When combined with a transparent overglaze, creates vivid, food-safe functional ware",
      "Low technical barrier — straightforward to mix and apply with brushes, dipping, or trailing",
    ],
    weaknesses: [
      "Must be applied at the correct stage of dryness — application to bone-dry clay causes flaking and peeling",
      "Thermal expansion must match the clay body closely, or the slip will crack and peel during drying or firing",
      "Matte, unglazed slip surfaces are porous and not food- or water-safe without a glaze overcoat",
      "Colours shift unpredictably during firing — testing on sample tiles is essential before production use",
      "Thick slip application can add significant weight to sculptural work and alter drying dynamics",
    ],
  },
];
