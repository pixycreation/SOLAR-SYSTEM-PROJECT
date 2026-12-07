/* ==========================================================================
   Solar System Explorer — content source
   All figures are rounded published NASA / ESA values, written for students.
   ========================================================================== */

const PLANETS = [
  {
    id: 'sun',
    name: 'Sun',
    kind: 'Star',
    type: 'Our star · centre of the Solar System',
    title: 'THE SUN — OUR STAR',
    cardTag: 'The star that holds everything together',
    tagline: 'The powerhouse at the centre of everything.',
    intro: [
      'The Sun is a giant ball of glowing gas — mostly hydrogen and helium — held together by its own gravity. Deep in its core, hydrogen atoms fuse into helium and release enormous amounts of energy, which travels outward as light and heat.',
      'It makes up 99.86% of all the mass in the Solar System, so its gravity is what keeps the eight planets travelling in orbit around it. Sunlight takes about 8 minutes and 20 seconds to reach Earth.'
    ],
    stats: [
      { label: 'Diameter', value: '1,392,700 km', note: 'About 109 Earths wide' },
      { label: 'Distance from Sun', value: '0 km', note: 'It is the centre' },
      { label: 'Length of day', value: '≈ 25 Earth days', note: 'One rotation at the equator' },
      { label: 'Length of year', value: '≈ 230 million years', note: 'One lap around the Milky Way' },
      { label: 'Temperature', value: '5,500 °C', note: 'Core reaches 15 million °C' },
      { label: 'Moons', value: '0', note: 'But eight planets orbit it' }
    ],
    atmosphere: 'The Sun has no solid surface. Its visible "surface", the photosphere, sits beneath the chromosphere and the corona — a superheated outer atmosphere that streams out as the solar wind.',
    composition: 'About 73% hydrogen and 25% helium by mass, with small amounts of oxygen, carbon, iron and other elements. Its energy comes from nuclear fusion in the core.',
    unique: [
      'It contains 99.86% of the mass of the entire Solar System.',
      'About 1.3 million Earths could fit inside the Sun.',
      'Its magnetic activity swings on an 11-year cycle, producing sunspots and solar storms.'
    ],
    facts: [
      'The Sun is so large that light travelling straight through it would take roughly 2 seconds to cross its interior — but the energy inside can take thousands of years to reach the surface.',
      'Sunspots look dark because they are cooler than the rest of the surface — still around 3,500 °C.',
      'The Sun is middle-aged: it is about 4.6 billion years old and roughly halfway through its life.',
      'Auroras on Earth are caused by charged particles from the Sun crashing into our atmosphere.'
    ],
    accent: '#ffb347',
    chips: ['Yellow dwarf star', '4.6 billion years old', 'No solid surface'],
    cardStats: [
      { label: 'Diameter', value: '1.39M km' },
      { label: 'Surface', value: '5,500 °C' }
    ]
  },

  {
    id: 'mercury',
    name: 'Mercury',
    kind: 'Rocky planet',
    type: 'Planet 1 of 8 · closest to the Sun',
    title: 'MERCURY — THE SWIFT WORLD',
    cardTag: 'Small, cratered and racing around the Sun',
    tagline: 'The smallest planet, and the fastest traveller.',
    intro: [
      'Mercury is the closest planet to the Sun and the smallest of the eight. With almost no atmosphere to protect it, its surface is covered in craters that have barely changed for billions of years.',
      'Mercury swings between extreme heat and extreme cold. In daylight the ground can reach 427 °C, while the night side plunges to about −173 °C.'
    ],
    stats: [
      { label: 'Diameter', value: '4,879 km', note: 'About 0.38 Earths wide' },
      { label: 'Distance from Sun', value: '57.9 million km', note: '0.39 AU · 8 light-minutes' },
      { label: 'Length of day', value: '58.6 Earth days', note: 'Sunrise to sunrise: 176 days' },
      { label: 'Length of year', value: '88 Earth days', note: 'Fastest orbit of all planets' },
      { label: 'Temperature', value: '−173 °C to 427 °C', note: 'No air to hold heat in' },
      { label: 'Moons', value: '0', note: 'None' }
    ],
    atmosphere: 'Mercury has almost no atmosphere — only a thin exosphere of escaping oxygen, sodium, hydrogen and helium. Without air, there is no weather, no wind and no sound.',
    composition: 'A rocky world with a huge iron core that takes up about 85% of its radius, surrounded by a thin silicate crust covered in impact craters.',
    unique: [
      'The most cratered planet in the Solar System, with a surface that has barely changed in billions of years.',
      'Its iron core is enormous — roughly 85% of the planet\'s radius.',
      'The planet is slowly shrinking as its core cools, wrinkling the crust into long cliff-like scarps.'
    ],
    facts: [
      'One full day on Mercury (sunrise to sunrise) lasts about 176 Earth days — two Mercury years.',
      'Mercury is not the hottest planet, even though it is closest to the Sun. Venus is hotter.',
      'Ice may survive inside craters at Mercury\'s poles that never receive direct sunlight.',
      'Mercury races around the Sun at about 47 km/s — faster than any other planet.'
    ],
    accent: '#c3cddd',
    chips: ['Rocky planet', 'No moons', 'No real atmosphere'],
    cardStats: [
      { label: 'Diameter', value: '4,879 km' },
      { label: 'Year', value: '88 days' }
    ]
  },

  {
    id: 'venus',
    name: 'Venus',
    kind: 'Rocky planet',
    type: 'Planet 2 of 8 · Earth\'s twin in size',
    title: 'VENUS — THE HOTTEST WORLD',
    cardTag: 'Earth\'s twin, wrapped in a crushing haze',
    tagline: 'Almost the same size as Earth, but nothing like home.',
    intro: [
      'Venus is the second planet from the Sun and Earth\'s closest planetary neighbour. It is almost the same size as Earth, yet its surface is hot enough to melt lead — around 465 °C, hotter than Mercury.',
      'The reason is a runaway greenhouse effect. Venus is wrapped in a thick carbon-dioxide atmosphere with clouds of sulphuric acid that trap heat far more effectively than Earth\'s atmosphere does.'
    ],
    stats: [
      { label: 'Diameter', value: '12,104 km', note: 'About 0.95 Earths wide' },
      { label: 'Distance from Sun', value: '108.2 million km', note: '0.72 AU' },
      { label: 'Length of day', value: '243 Earth days', note: 'Rotates backwards' },
      { label: 'Length of year', value: '225 Earth days', note: 'A day is longer than its year' },
      { label: 'Temperature', value: '≈ 465 °C', note: 'Hot enough to melt lead' },
      { label: 'Moons', value: '0', note: 'None' }
    ],
    atmosphere: 'Extremely thick: about 96.5% carbon dioxide and 3.5% nitrogen, with sulphuric-acid clouds. Surface pressure is about 92 times Earth\'s — the same as 900 metres underwater.',
    composition: 'A rocky world with an iron core, a thick silicate mantle and vast volcanic plains, including thousands of volcanoes and lava channels.',
    unique: [
      'The hottest planet in the Solar System, despite being farther from the Sun than Mercury.',
      'It spins backwards: on Venus, the Sun rises in the west and sets in the east.',
      'Its day lasts longer than its year — 243 Earth days to rotate, 225 to orbit.'
    ],
    facts: [
      'Venus is the brightest planet in our night sky, often called the morning star or evening star.',
      'Soviet Venera landers reached the surface, but were destroyed by the heat and pressure within a couple of hours.',
      'It rains sulphuric acid high in the clouds, but the drops evaporate long before reaching the ground.',
      'Earth and Venus are so alike in size and mass that they are often called twin planets.'
    ],
    accent: '#f0c27a',
    chips: ['Rocky planet', 'No moons', 'Runaway greenhouse'],
    cardStats: [
      { label: 'Diameter', value: '12,104 km' },
      { label: 'Surface', value: '465 °C' }
    ]
  },

  {
    id: 'earth',
    name: 'Earth',
    kind: 'Rocky planet',
    type: 'Planet 3 of 8 · our home world',
    title: 'EARTH — OUR HOME',
    cardTag: 'The only world we know that supports life',
    tagline: 'The only known world where life has taken hold.',
    intro: [
      'Earth is the third planet from the Sun and the only place in the Universe where life is known to exist. Liquid water covers about 71% of its surface, and a protective atmosphere keeps the planet warm enough for oceans to stay liquid.',
      'A strong magnetic field deflects most of the solar wind, while our unusually large Moon steadies the tilt of the planet. Together, these conditions have allowed life to flourish for billions of years.'
    ],
    stats: [
      { label: 'Diameter', value: '12,742 km', note: 'The largest rocky planet' },
      { label: 'Distance from Sun', value: '149.6 million km', note: '1 AU · 8.3 light-minutes' },
      { label: 'Length of day', value: '23 h 56 min', note: 'One full rotation' },
      { label: 'Length of year', value: '365.25 days', note: 'Leap year every 4 years' },
      { label: 'Temperature', value: '≈ 15 °C average', note: '−89 °C to 57 °C extremes' },
      { label: 'Moons', value: '1', note: 'The Moon (Luna)' }
    ],
    atmosphere: 'About 78% nitrogen, 21% oxygen and 0.9% argon, with a little carbon dioxide. The atmosphere protects us from harmful radiation, burns up most meteors and traps enough heat to keep the surface habitable.',
    composition: 'A layered world: a solid iron–nickel inner core, a molten outer core, a rocky mantle and a thin crust. Liquid water covers 71% of the surface, and the oceans hold about 97% of Earth\'s water.',
    unique: [
      'The only planet known to support life, with liquid water on its surface.',
      'Earth\'s magnetic field creates the auroras and shields the atmosphere from the solar wind.',
      'Active plate tectonics constantly recycle the crust and build mountains and ocean trenches.'
    ],
    facts: [
      'Earth is the only planet not named after a Greek or Roman god.',
      'The Moon is unusually large compared with its planet, and it helps stabilise Earth\'s tilt and seasons.',
      'Earth\'s spin is gradually slowing: days become about 1.7 milliseconds longer every century.',
      'More than 80% of the ocean floor has never been mapped in detail — we know the Moon\'s surface better.'
    ],
    accent: '#5b9cff',
    chips: ['Rocky planet', '1 moon', 'Liquid water & life'],
    cardStats: [
      { label: 'Diameter', value: '12,742 km' },
      { label: 'Year', value: '365 days' }
    ]
  },

  {
    id: 'mars',
    name: 'Mars',
    kind: 'Rocky planet',
    type: 'Planet 4 of 8 · the red planet',
    title: 'MARS — THE RED PLANET',
    cardTag: 'A cold desert with the tallest volcano known',
    tagline: 'A frozen desert that once had rivers and lakes.',
    intro: [
      'Mars is the fourth planet from the Sun and the most explored world after Earth. Its surface is covered in rusty iron-oxide dust, which gives the planet its distinctive red colour.',
      'Dry riverbeds, deltas and layered rocks show that liquid water once flowed there. Today Mars is cold, dry and has a very thin atmosphere — but it remains one of the best places to search for signs of past life.'
    ],
    stats: [
      { label: 'Diameter', value: '6,779 km', note: 'About half the width of Earth' },
      { label: 'Distance from Sun', value: '227.9 million km', note: '1.52 AU' },
      { label: 'Length of day', value: '24 h 37 min', note: 'Very close to an Earth day' },
      { label: 'Length of year', value: '687 Earth days', note: 'Nearly two Earth years' },
      { label: 'Temperature', value: '≈ −63 °C average', note: '−125 °C to 20 °C' },
      { label: 'Moons', value: '2', note: 'Phobos and Deimos' }
    ],
    atmosphere: 'Thin and mostly carbon dioxide (about 95%), with some nitrogen and argon. Surface pressure is under 1% of Earth\'s, so liquid water would quickly boil or freeze.',
    composition: 'A rocky planet with an iron-rich core, a silicate mantle and a crust of basaltic rock covered by fine iron-oxide dust. Water ice is found at both poles and below the surface.',
    unique: [
      'Home to Olympus Mons, the tallest volcano known — about 22 km high, nearly three times Everest.',
      'Valles Marineris is a canyon system over 4,000 km long and up to 7 km deep.',
      'Mars has polar ice caps made of water ice and frozen carbon dioxide.'
    ],
    facts: [
      'Mars looks red because its dust contains rusted iron — the same iron oxide that forms on a rusty nail.',
      'Giant dust storms can wrap the entire planet and last for weeks or months.',
      'Its moon Phobos orbits so quickly that it rises and sets twice every Martian day.',
      'Several rovers and orbiters are studying Mars right now, and samples are being prepared for return to Earth.'
    ],
    accent: '#ff7a4d',
    chips: ['Rocky planet', '2 moons', 'Thin CO₂ atmosphere'],
    cardStats: [
      { label: 'Diameter', value: '6,779 km' },
      { label: 'Year', value: '687 days' }
    ]
  },

  {
    id: 'jupiter',
    name: 'Jupiter',
    kind: 'Gas giant',
    type: 'Planet 5 of 8 · the largest planet',
    title: 'JUPITER — THE GIANT',
    cardTag: 'A stormy giant that could swallow 1,300 Earths',
    tagline: 'The biggest planet — a world of storms and moons.',
    intro: [
      'Jupiter is the largest planet in the Solar System: a huge ball of hydrogen and helium with no solid surface to stand on. More than 1,300 Earths could fit inside it.',
      'Its colourful cloud bands are driven by incredibly fast winds, and its most famous feature — the Great Red Spot — is a storm wider than Earth that has been observed for centuries. Jupiter also has the strongest magnetic field of any planet.'
    ],
    stats: [
      { label: 'Diameter', value: '139,820 km', note: 'About 11 Earths wide' },
      { label: 'Distance from Sun', value: '778.5 million km', note: '5.2 AU' },
      { label: 'Length of day', value: '9 h 56 min', note: 'The shortest day of any planet' },
      { label: 'Length of year', value: '11.9 Earth years', note: 'A slow, distant orbit' },
      { label: 'Temperature', value: '≈ −145 °C', note: 'At the cloud tops' },
      { label: 'Moons', value: '95', note: 'Confirmed, with more being found' }
    ],
    atmosphere: 'About 90% hydrogen and 10% helium, with clouds of ammonia, water and methane. Bands of light and dark clouds race around the planet in opposite directions.',
    composition: 'A gas giant with a deep hydrogen–helium interior that becomes liquid, then metallic hydrogen under immense pressure, likely around a dense rocky core.',
    unique: [
      'The most massive planet — more than twice the mass of all the other planets combined.',
      'The Great Red Spot is a storm that has lasted for at least 350 years.',
      'Its four largest moons — Io, Europa, Ganymede and Callisto — were first seen by Galileo in 1610.'
    ],
    facts: [
      'Jupiter spins so quickly that a full day lasts less than 10 hours, flattening it slightly at the poles.',
      'Ganymede, its largest moon, is bigger than the planet Mercury.',
      'Europa may hide a salty ocean beneath its icy crust — one of the best places to look for life.',
      'Jupiter acts like a cosmic shield, its gravity deflecting or capturing many comets and asteroids.'
    ],
    accent: '#e8b37a',
    chips: ['Gas giant', '95 moons', 'No solid surface'],
    cardStats: [
      { label: 'Diameter', value: '139,820 km' },
      { label: 'Day', value: '9.9 hours' }
    ]
  },

  {
    id: 'saturn',
    name: 'Saturn',
    kind: 'Gas giant',
    type: 'Planet 6 of 8 · the ringed planet',
    title: 'SATURN — THE RINGED WORLD',
    cardTag: 'The most spectacular rings in the Solar System',
    tagline: 'A pale gold giant wearing a halo of ice.',
    intro: [
      'Saturn is the sixth planet from the Sun and the second largest. It is famous for its brilliant rings — billions of pieces of water ice and rock orbiting in a disc tens of thousands of kilometres wide.',
      'Saturn is a gas giant made mostly of hydrogen and helium. It is the least dense planet in the Solar System: with an average density lower than water, it would float in a big enough ocean.'
    ],
    stats: [
      { label: 'Diameter', value: '116,460 km', note: 'About 9 Earths wide' },
      { label: 'Distance from Sun', value: '1.43 billion km', note: '9.5 AU' },
      { label: 'Length of day', value: '10 h 33 min', note: 'Fast spin, flattened poles' },
      { label: 'Length of year', value: '29.4 Earth years', note: 'A long, cold orbit' },
      { label: 'Temperature', value: '≈ −178 °C', note: 'At the cloud tops' },
      { label: 'Moons', value: '274', note: 'The most of any planet' }
    ],
    atmosphere: 'About 96% hydrogen and 3% helium, with traces of methane and ammonia. Its bands are softer and paler than Jupiter\'s, and a hexagonal jet stream circles the north pole.',
    composition: 'A gas giant of hydrogen and helium around a dense core of rock and ice. Its rings are almost entirely water ice, with some rocky material, and are mostly less than a kilometre thick.',
    unique: [
      'The ring system is about 280,000 km across but extremely thin — a scale model would be thinner than a sheet of paper.',
      'A six-sided hexagonal storm sits over Saturn\'s north pole.',
      'It has the most known moons of any planet, including Titan, which has lakes of liquid methane.'
    ],
    facts: [
      'Saturn is less dense than water — it would float, if you could find an ocean big enough.',
      'Its rings are slowly raining material onto the planet and will one day fade away.',
      'Titan is the only moon with a thick atmosphere, and it rains liquid methane there.',
      'Enceladus shoots geysers of water vapour into space from an ocean beneath its icy crust.'
    ],
    accent: '#f2d9a0',
    chips: ['Gas giant', '274 moons', 'Ice rings'],
    cardStats: [
      { label: 'Diameter', value: '116,460 km' },
      { label: 'Year', value: '29 years' }
    ]
  },

  {
    id: 'uranus',
    name: 'Uranus',
    kind: 'Ice giant',
    type: 'Planet 7 of 8 · the tipped-over planet',
    title: 'URANUS — THE SIDEWAYS PLANET',
    cardTag: 'An ice giant rolling around the Sun on its side',
    tagline: 'A cold blue world that spins on its side.',
    intro: [
      'Uranus is the seventh planet from the Sun and the third largest. It is an ice giant: a deep atmosphere of hydrogen and helium around a slushy interior of water, methane and ammonia ices.',
      'Methane in the upper atmosphere absorbs red light, giving the planet its pale blue-green colour. Uranus is tipped over by about 98°, so it effectively rolls around the Sun on its side.'
    ],
    stats: [
      { label: 'Diameter', value: '50,724 km', note: 'About 4 Earths wide' },
      { label: 'Distance from Sun', value: '2.87 billion km', note: '19.2 AU' },
      { label: 'Length of day', value: '17 h 14 min', note: 'Rotates backwards' },
      { label: 'Length of year', value: '84 Earth years', note: 'One season lasts 21 years' },
      { label: 'Temperature', value: '≈ −224 °C', note: 'Coldest atmosphere of any planet' },
      { label: 'Moons', value: '28', note: 'Named after Shakespeare characters' }
    ],
    atmosphere: 'Mostly hydrogen (about 83%) and helium (15%), with about 2% methane. Methane gives Uranus its blue-green colour, and the atmosphere is extremely cold and calm-looking.',
    composition: 'An ice giant with a rocky core surrounded by a hot, dense "slush" of water, methane and ammonia. It likely has no distinct solid surface.',
    unique: [
      'Tilted by about 98° — the planet rolls around the Sun on its side.',
      'Because of that tilt, each pole gets about 42 years of continuous daylight, then 42 years of darkness.',
      'It has 13 faint, narrow rings made of dark particles and small moons.'
    ],
    facts: [
      'Uranus was the first planet discovered with a telescope, by William Herschel in 1781.',
      'It is the coldest planet in the Solar System, even though Neptune is farther from the Sun.',
      'Only one spacecraft has ever visited: Voyager 2 flew past in 1986.',
      'Its moons are named after characters from Shakespeare and Alexander Pope, such as Titania and Oberon.'
    ],
    accent: '#8fe3ea',
    chips: ['Ice giant', '28 moons', 'Tilted 98°'],
    cardStats: [
      { label: 'Diameter', value: '50,724 km' },
      { label: 'Year', value: '84 years' }
    ]
  },

  {
    id: 'neptune',
    name: 'Neptune',
    kind: 'Ice giant',
    type: 'Planet 8 of 8 · the outermost planet',
    title: 'NEPTUNE — THE WINDY WORLD',
    cardTag: 'The farthest planet, with the fastest winds',
    tagline: 'A deep blue giant at the edge of the planetary system.',
    intro: [
      'Neptune is the eighth and outermost planet, about 4.5 billion kilometres from the Sun. It is an ice giant, similar in structure to Uranus, with methane in its atmosphere giving it a rich blue colour.',
      'Neptune is a world of extremes. Its winds reach about 2,100 km/h — the fastest measured anywhere in the Solar System — and it takes 165 Earth years to complete a single orbit.'
    ],
    stats: [
      { label: 'Diameter', value: '49,244 km', note: 'About 3.9 Earths wide' },
      { label: 'Distance from Sun', value: '4.5 billion km', note: '30.1 AU' },
      { label: 'Length of day', value: '16 h 6 min', note: 'Rapid spin for its size' },
      { label: 'Length of year', value: '165 Earth years', note: 'It completed one orbit in 2011' },
      { label: 'Temperature', value: '≈ −214 °C', note: 'At the cloud tops' },
      { label: 'Moons', value: '16', note: 'Including backwards-orbiting Triton' }
    ],
    atmosphere: 'About 80% hydrogen, 19% helium and 1.5% methane. Methane absorbs red light, leaving the deep blue that Voyager 2 photographed in 1989.',
    composition: 'An ice giant with a rocky core, a mantle of water, ammonia and methane ices, and a hydrogen–helium atmosphere. Heat still radiating from its interior helps drive its storms.',
    unique: [
      'The fastest winds in the Solar System, reaching about 2,100 km/h.',
      'It was the first planet found by mathematics — predicted before it was seen.',
      'Its largest moon, Triton, orbits backwards and is probably a captured world from the Kuiper Belt.'
    ],
    facts: [
      'Neptune was discovered in 1846 after astronomers calculated where an unseen planet must be.',
      'It completed its first full orbit since discovery in 2011 — a Neptune year is 165 Earth years.',
      'Voyager 2 spotted a storm called the Great Dark Spot in 1989; it had disappeared by the 1990s.',
      'Neptune has five main rings, and its moon Triton has geysers of nitrogen ice.'
    ],
    accent: '#5b7dff',
    chips: ['Ice giant', '16 moons', '2,100 km/h winds'],
    cardStats: [
      { label: 'Diameter', value: '49,244 km' },
      { label: 'Year', value: '165 years' }
    ]
  }
];

/* Navigation order for previous / next controls (planets only, as specified). */
const PLANET_ORDER = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

const QUIZ = [
  {
    question: 'Which planet is closest to the Sun?',
    options: ['Venus', 'Mercury', 'Earth', 'Mars'],
    answer: 1,
    explain: 'Mercury orbits at about 58 million km from the Sun — closer than any other planet, and it races around in just 88 days.'
  },
  {
    question: 'Which planet has the hottest surface?',
    options: ['Mercury', 'Mars', 'Venus', 'Jupiter'],
    answer: 2,
    explain: 'Venus is hotter than Mercury because its thick carbon-dioxide atmosphere traps heat in a runaway greenhouse effect — about 465 °C.'
  },
  {
    question: 'What is the largest planet in the Solar System?',
    options: ['Saturn', 'Neptune', 'Earth', 'Jupiter'],
    answer: 3,
    explain: 'Jupiter is about 11 Earths wide, and more than 1,300 Earths could fit inside it.'
  },
  {
    question: 'How many moons does Earth have?',
    options: ['0', '1', '2', '4'],
    answer: 1,
    explain: 'Earth has one natural satellite, the Moon, which helps stabilise our planet\'s tilt.'
  },
  {
    question: 'Which planet is famous for its bright rings?',
    options: ['Saturn', 'Mars', 'Mercury', 'Venus'],
    answer: 0,
    explain: 'Saturn\'s rings are made of billions of pieces of water ice and rock, spread into a disc hundreds of thousands of kilometres wide.'
  },
  {
    question: 'What gives Mars its reddish colour?',
    options: ['Red-hot lava', 'Rusted iron dust', 'Red clouds of gas', 'Frozen methane'],
    answer: 1,
    explain: 'Iron oxide — rust — in the Martian dust gives Mars its red colour.'
  },
  {
    question: 'Which planet rotates on its side?',
    options: ['Neptune', 'Venus', 'Uranus', 'Saturn'],
    answer: 2,
    explain: 'Uranus is tilted by about 98°, probably after a giant collision early in its history, so it rolls around the Sun on its side.'
  },
  {
    question: 'About how long does sunlight take to reach Earth?',
    options: ['8 seconds', '8 minutes', '8 hours', '8 days'],
    answer: 1,
    explain: 'Light travels about 150 million km from the Sun to Earth in roughly 8 minutes and 20 seconds.'
  },
  {
    question: 'What is the Sun mostly made of?',
    options: ['Rock and iron', 'Hydrogen and helium', 'Liquid water', 'Methane ice'],
    answer: 1,
    explain: 'The Sun is about 73% hydrogen and 25% helium. It shines by fusing hydrogen into helium in its core.'
  },
  {
    question: 'Which planet has the fastest winds in the Solar System?',
    options: ['Jupiter', 'Neptune', 'Venus', 'Saturn'],
    answer: 1,
    explain: 'Neptune\'s winds reach about 2,100 km/h — the fastest measured on any planet, despite its great distance from the Sun.'
  }
];
