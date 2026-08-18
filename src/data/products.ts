import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // =========================================================================
  // 1. HARDWARE, TOOLS, NAILS & FASTENERS ("from a nail...")
  // =========================================================================
  {
    id: 'hard-001',
    sku: 'PUR-HRD-NAILS500',
    title: 'Galvanized Carbon Steel Wire Nails (Box of 500 pcs - 2.5 inch / 65mm)',
    brand: 'Tata Agrico',
    category: 'hardware',
    subcategory: 'Fasteners & Nails',
    price: 149,
    originalPrice: 199,
    discount: 25,
    rating: 4.8,
    reviewsCount: 3410,
    image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 5000,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    isTrending: true,
    badge: 'Deal of the Day',
    description: 'High tensile cold-drawn steel wire construction nails with diamond sharp points and checkered flat heads. Hot-dip zinc galvanized for superior corrosion resistance in timber, framing, and masonry.',
    specifications: {
      Material: 'High Tensile Carbon Steel (Zinc Coated)',
      Quantity: '500 Pieces per Heavy Duty Box',
      Length: '2.5 inch (65mm)',
      Gauge: '10 Gauge (3.0mm shank diameter)',
      HeadType: 'Checkered Flat Countersunk Head'
    },
    seller: { name: 'Tata Agrico Official Store', rating: 4.9, deliveryDays: 1 },
    tags: ['nail', 'nails', 'steel nail', 'hardware', 'fastener', 'carpentry', 'tata']
  },
  {
    id: 'hard-002',
    sku: 'PUR-HRD-STANLEYHAM',
    title: 'Stanley 16oz Fiberglass Curved Claw Framing Hammer',
    brand: 'Stanley',
    category: 'hardware',
    subcategory: 'Hand Tools',
    price: 499,
    originalPrice: 799,
    discount: 38,
    rating: 4.9,
    reviewsCount: 5120,
    image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 240,
    isActive: true,
    isExpress: true,
    badge: 'Best Seller',
    description: 'Forged high-carbon steel head with polished smooth face and precision curved claw for effortless nail pulling. Shock-absorbing ribbed fiberglass core with anti-slip bi-material ergonomic handle.',
    specifications: {
      Weight: '16 oz (450g) Head Weight',
      Handle: 'Vibration Dampening Fiberglass Core',
      ClawType: 'Curved High Leverage Claw'
    },
    seller: { name: 'Stanley Black & Decker India', rating: 4.8, deliveryDays: 1 },
    tags: ['hammer', 'tools', 'stanley', 'nail puller', 'hardware', 'carpentry']
  },
  {
    id: 'hard-003',
    sku: 'PUR-HRD-DEWALT20V',
    title: 'DeWalt 20V MAX Cordless Brushless Hammer Drill & Impact Driver Combo Kit',
    brand: 'DeWalt',
    category: 'hardware',
    subcategory: 'Power Tools',
    price: 14999,
    originalPrice: 21999,
    discount: 32,
    rating: 4.9,
    reviewsCount: 1890,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 65,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    badge: 'Top Rated',
    description: 'High-efficiency brushless motors delivering 57% more runtime. 2-speed transmission (0-550 & 0-2,000 RPM) with 15 clutch settings, 3-mode LED work light with 20-minute spotlight mode, and 2x 20V Lithium batteries.',
    specifications: {
      Motor: 'Brushless High-Torque Motor',
      Torque: '65 Nm Max Torque',
      ChuckSize: '1/2 inch Metal Ratcheting Chuck',
      Includes: 'DCD778 Drill, 2x 2Ah Batteries, Fast Charger & Heavy Duty TSTAK Bag'
    },
    seller: { name: 'DeWalt Industrial Retail', rating: 4.9, deliveryDays: 1 },
    tags: ['dewalt', 'drill', 'power tools', 'cordless drill', 'hammer drill', 'hardware']
  },
  {
    id: 'hard-004',
    sku: 'PUR-HRD-ANVIL50',
    title: 'Cast Steel 50kg Heavy-Duty Blacksmith Anvil with Round Horn & Hardy Hole',
    brand: 'Forgemaster',
    category: 'hardware',
    subcategory: 'Metalworking & Forging',
    price: 18500,
    originalPrice: 24500,
    discount: 24,
    rating: 4.9,
    reviewsCount: 320,
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&auto=format&fit=crop&q=80'],
    stock: 25,
    isActive: true,
    isExpress: false,
    description: 'Forged from high-grade cast steel with induction-hardened 55 HRC working face. Smooth tapered round horn for bending and shaping, with square hardy hole and round pritchel hole.',
    specifications: {
      Weight: '50 Kilograms (110 lbs)',
      Hardness: '55 HRC Surface Hardened Face',
      Material: 'Single Piece Cast Steel Block'
    },
    seller: { name: 'Industrial Tools Corp', rating: 4.7, deliveryDays: 3 },
    tags: ['anvil', 'blacksmith', 'metalwork', 'forging', 'tools', 'hardware']
  },
  {
    id: 'hard-005',
    sku: 'PUR-HRD-BRAD1000',
    title: 'Stainless Steel 304 Precision Brad & Finish Nails (18 Gauge, 1,000 pcs)',
    brand: 'FastenMaster',
    category: 'hardware',
    subcategory: 'Fasteners & Nails',
    price: 349,
    originalPrice: 499,
    discount: 30,
    rating: 4.8,
    reviewsCount: 1420,
    image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80'],
    stock: 2500,
    isActive: true,
    isExpress: true,
    badge: 'Trending',
    description: 'Marine-grade 304 stainless steel 18-gauge headless brad nails for cabinetry, molding, woodworking, and trim work with zero rust risk.',
    specifications: {
      Material: 'Grade 304 Stainless Steel',
      Quantity: '1,000 Nails per Plastic Storage Case',
      Gauge: '18 Gauge (1.2mm)',
      Length: '1.5 inch (38mm)'
    },
    seller: { name: 'FastenMaster Direct', rating: 4.9, deliveryDays: 1 },
    tags: ['nail', 'nails', 'brad nails', 'finish nail', 'fasteners', 'hardware', 'carpentry']
  },
  {
    id: 'hard-006',
    sku: 'PUR-HRD-CONCNAILS',
    title: 'Hardened Carbon Steel Masonry Concrete Nails (Pack of 300 pcs - Fluted Shank)',
    brand: 'Tata Agrico',
    category: 'hardware',
    subcategory: 'Fasteners & Nails',
    price: 279,
    originalPrice: 399,
    discount: 30,
    rating: 4.9,
    reviewsCount: 980,
    image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80'],
    stock: 3200,
    isActive: true,
    isExpress: true,
    description: 'Heat-treated 52 HRC hardened steel concrete nails with spiral fluted shanks for maximum holding power in brick, mortar, concrete blocks, and stone.',
    specifications: {
      Hardness: '52 HRC Hardened Steel',
      Quantity: '300 pcs',
      Shank: 'Spiral Fluted Shank',
      Length: '2.0 inch (50mm)'
    },
    seller: { name: 'Tata Agrico Official Store', rating: 4.9, deliveryDays: 1 },
    tags: ['nail', 'nails', 'concrete nails', 'masonry nails', 'hardware', 'fasteners', 'tata']
  },
  {
    id: 'hard-007',
    sku: 'PUR-HRD-SCREWKIT',
    title: 'Assorted Self-Tapping Wood & Drywall Screws Kit with Wall Plugs (450 pcs)',
    brand: 'Stanley',
    category: 'hardware',
    subcategory: 'Fasteners & Nails',
    price: 399,
    originalPrice: 599,
    discount: 33,
    rating: 4.8,
    reviewsCount: 2310,
    image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?w=600&auto=format&fit=crop&q=80'],
    stock: 1800,
    isActive: true,
    isExpress: true,
    badge: 'Popular',
    description: 'Zinc-plated Philips drive bugle head screws with matching nylon wall anchors across 8 essential sizes in an organizer box.',
    specifications: {
      Quantity: '450 Pieces (Screws + Wall Anchors)',
      Drive: 'Phillips Cross Recess #2',
      Box: 'Compartment Organizer Included'
    },
    seller: { name: 'Stanley Black & Decker India', rating: 4.8, deliveryDays: 1 },
    tags: ['screws', 'screw', 'fastener', 'fasteners', 'nails', 'hardware', 'stanley']
  },

  // =========================================================================
  // 2. AUTOMOTIVE, CARS, WHEELS & VEHICLES ("a wheel to car...")
  // =========================================================================
  {
    id: 'auto-001',
    sku: 'PUR-AUT-BBS19WHEEL',
    title: 'BBS Super RS 19-inch Forged Aircraft-Grade Alloy Wheel Rim (Set of 4 Rims)',
    brand: 'BBS',
    category: 'automotive',
    subcategory: 'Wheels & Rims',
    price: 185000,
    originalPrice: 220000,
    discount: 16,
    rating: 5.0,
    reviewsCount: 410,
    image: 'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 12,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    badge: 'Flagship Edition',
    description: 'Iconic cross-spoke two-piece forged aluminium design. Precision CNC-machined titanium fasteners with diamond-cut polished rim lip and high-gloss silver center. Ultra-lightweight engineered for high-speed sports cars.',
    specifications: {
      Size: '19 x 8.5J Front / 19 x 9.5J Rear',
      BoltPattern: '5x112 / 5x120 Universal PCD',
      Finish: 'Brilliant Silver with Diamond Cut Polished Rim',
      Weight: '8.4 kg per wheel (Ultra Lightweight Forged)'
    },
    seller: { name: 'BBS Motorsport Official', rating: 4.9, deliveryDays: 2 },
    tags: ['wheel', 'wheels', 'alloy wheel', 'bbs', 'rim', 'car wheel', 'automotive']
  },
  {
    id: 'auto-002',
    sku: 'PUR-AUT-MICHELIN4S',
    title: 'Michelin Pilot Sport 4S High-Performance Radial Car Tire (245/40ZR19 98Y XL)',
    brand: 'Michelin',
    category: 'automotive',
    subcategory: 'Tires & Wheels',
    price: 19800,
    originalPrice: 24500,
    discount: 19,
    rating: 4.9,
    reviewsCount: 1620,
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&auto=format&fit=crop&q=80'],
    stock: 80,
    isActive: true,
    isExpress: true,
    badge: 'Best Seller',
    description: 'The reference standard in ultra-high performance summer street tires. Bi-compound technology for exceptional dry braking and wet traction with Dynamic Response Aramid & nylon hybrid belt.',
    specifications: {
      Size: '245/40ZR19',
      SpeedRating: 'Y (Up to 300 km/h)',
      Treadwear: '300 AA A',
      Warranty: '5 Years Manufacturer Warranty'
    },
    seller: { name: 'Michelin India Certified', rating: 4.9, deliveryDays: 1 },
    tags: ['tire', 'tyre', 'michelin', 'car tire', 'wheel', 'automotive']
  },
  {
    id: 'auto-003',
    sku: 'PUR-AUT-TESLASPLAID',
    title: 'Tesla Model S Plaid (Tri-Motor All-Wheel Drive, 1,020 HP, 0-100 in 1.99s)',
    brand: 'Tesla',
    category: 'automotive',
    subcategory: 'Electric Hypercars',
    price: 14500000,
    originalPrice: 16000000,
    discount: 9,
    rating: 5.0,
    reviewsCount: 285,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 5,
    isActive: true,
    isExpress: false,
    isFeatured: true,
    isTrending: true,
    badge: 'Super Car',
    description: 'The quickest accelerating production car in existence. Tri-motor all-wheel drive with carbon-sleeved rotors producing 1,020 horsepower. 17-inch cinematic touchscreen with 10 teraflops gaming computer, Full Self-Driving hardware, and 600 km EPA range.',
    specifications: {
      Acceleration: '0-100 km/h in 1.99 seconds',
      TopSpeed: '322 km/h (200 mph)',
      Powertrain: 'Tri-Motor All-Wheel Drive (1,020 HP)',
      Range: '600 km per single charge',
      Interior: 'Yoke Steering, 22-speaker 960W active noise-cancelling audio'
    },
    variants: [
      { id: 'v-col', name: 'Color', options: ['Solid Black', 'Pearl White Multi-Coat', 'Ultra Red', 'Deep Blue'], selected: 'Solid Black' },
      { id: 'v-wheels', name: 'Wheels', options: ['21" Arachnid Wheels', '19" Tempest Wheels'], selected: '21" Arachnid Wheels' }
    ],
    seller: { name: 'Tesla Motors Global Direct', rating: 5.0, deliveryDays: 7 },
    tags: ['car', 'tesla', 'electric car', 'hypercar', 'plaid', 'automotive', 'luxury car']
  },
  {
    id: 'auto-004',
    sku: 'PUR-AUT-PORSCHE911',
    title: 'Porsche 911 GT3 RS (4.0L Naturally Aspirated Flat-6, Weissach Package, Guards Red)',
    brand: 'Porsche',
    category: 'automotive',
    subcategory: 'Supercars',
    price: 37500000,
    originalPrice: 41000000,
    discount: 8,
    rating: 5.0,
    reviewsCount: 140,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 2,
    isActive: true,
    isExpress: false,
    isFeatured: true,
    badge: 'Exotic Dream',
    description: 'Aerodynamic perfection engineered for the track. 525 PS high-revving 9,000 RPM boxer engine with active DRS swan-neck rear wing, carbon fiber roll cage, and PCCB ceramic composite brakes.',
    specifications: {
      Engine: '4.0-litre 6-cylinder Boxer (525 PS / 9000 RPM)',
      Transmission: '7-speed Porsche Doppelkupplung (PDK)',
      Downforce: '860 kg of downforce at 285 km/h',
      Weight: '1,450 kg (Weissach Carbon Spec)'
    },
    seller: { name: 'Porsche Centre Mumbai', rating: 5.0, deliveryDays: 10 },
    tags: ['car', 'porsche', '911 gt3 rs', 'supercar', 'porsche 911', 'automotive']
  },
  {
    id: 'auto-005',
    sku: 'PUR-AUT-THARROXX',
    title: 'Mahindra Thar Roxx 4x4 (AX7L Diesel Automatic 4WD, Stealth Black)',
    brand: 'Mahindra',
    category: 'automotive',
    subcategory: '4x4 SUV',
    price: 2249000,
    originalPrice: 2399000,
    discount: 6,
    rating: 4.9,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80'],
    stock: 8,
    isActive: true,
    isExpress: false,
    badge: 'Best Seller SUV',
    description: 'The iconic 5-door 4x4 off-roader with panoramic Skyroof, 2.2L mHawk turbo diesel delivering 175 PS & 370 Nm, Level 2 ADAS suite, Harman Kardon 9-speaker audio, and electronic locking differentials.',
    specifications: {
      Engine: '2.2L mHawk CRDe Turbo Diesel',
      Drivetrain: '4WD with Low-Range Gearbox & Electronic Locking Diff',
      Sunroof: 'Dual-Pane Panoramic Skyroof',
      Safety: '6 Airbags, Level 2 ADAS, ESP, Hill Descent Control'
    },
    seller: { name: 'Mahindra Auto Direct', rating: 4.8, deliveryDays: 5 },
    tags: ['car', 'thar', 'mahindra', '4x4', 'suv', 'thar roxx', 'automotive']
  },
  {
    id: 'auto-006',
    sku: 'PUR-AUT-DUCATIV4',
    title: 'Ducati Panigale V4 S (1,103cc Desmosedici Stradale Engine, 215.5 HP)',
    brand: 'Ducati',
    category: 'automotive',
    subcategory: 'Superbikes',
    price: 3350000,
    originalPrice: 3500000,
    discount: 4,
    rating: 5.0,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80'],
    stock: 4,
    isActive: true,
    isExpress: false,
    badge: 'Track Beast',
    description: 'The pinnacle of Italian sports motorcycle engineering. MotoGP-derived aerodynamic carbon winglets, Öhlins Smart EC 2.0 electronic suspension, forged aluminium wheels, and Brembo Stylema brakes.',
    specifications: {
      Engine: '1,103 cc Desmosedici Stradale 90° V4',
      Power: '215.5 HP (158.5 kW) @ 13,000 rpm',
      DryWeight: '174 kg',
      TopSpeed: 'Over 310 km/h'
    },
    seller: { name: 'Ducati Official India', rating: 4.9, deliveryDays: 7 },
    tags: ['bike', 'superbike', 'ducati', 'panigale', 'motorcycle', 'automotive']
  },
  {
    id: 'auto-007',
    sku: 'PUR-AUT-JOHNDEERE',
    title: 'John Deere 5050D 4WD Heavy Agricultural Tractor (50 HP, Power Steering)',
    brand: 'John Deere',
    category: 'automotive',
    subcategory: 'Tractors & Heavy Commercial',
    price: 890000,
    originalPrice: 960000,
    discount: 7,
    rating: 4.9,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&auto=format&fit=crop&q=80'],
    stock: 10,
    isActive: true,
    isExpress: false,
    description: 'Heavy duty 3-cylinder turbocharged diesel engine with dual clutch, oil-immersed multi-disc brakes, 1600kg hydraulic lift capacity, and planetary final drive for demanding farming operations.',
    specifications: {
      Horsepower: '50 HP @ 2100 RPM',
      Transmission: '8 Forward + 4 Reverse Collarshift',
      HydraulicLift: '1600 kg Auto Depth & Draft Control'
    },
    seller: { name: 'John Deere Equipment India', rating: 4.9, deliveryDays: 5 },
    tags: ['tractor', 'john deere', 'vehicle', 'farming', 'automotive', 'heavy vehicle']
  },

  // =========================================================================
  // 3. AEROSPACE, SPACE ROCKETS & AVIATION ("...to space rocket")
  // =========================================================================
  {
    id: 'aero-001',
    sku: 'PUR-AER-LVM3ROCKET',
    title: 'ISRO LVM3 Heavy-Lift Orbital Launch Vehicle Scale Model & Cryogenic Stage Simulator (1:10 Mission Replica)',
    brand: 'ISRO Space Heritage',
    category: 'aerospace',
    subcategory: 'Space Launch Systems',
    price: 45999,
    originalPrice: 59999,
    discount: 23,
    rating: 5.0,
    reviewsCount: 540,
    image: 'https://images.unsplash.com/photo-1517976487504-59a1a0842099?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517976487504-59a1a0842099?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 18,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    isTrending: true,
    badge: 'Space Heritage Edition',
    description: 'Officially certified aerospace scale model of India’s heaviest orbital rocket (LVM3 / Chandrayaan launch vehicle). Built from aircraft-grade composite titanium-resin with functional stage separation, Vikas core engine details, and interactive telemetry telemetry lights & launch countdown acoustics.',
    specifications: {
      Scale: '1:10 Heavy Orbital Mission Replica (4.3 meters tall)',
      Stages: 'S200 Solid Strap-ons, L110 Liquid Core, C25 Cryogenic Stage',
      Acoustics: 'Integrated 40W Launch Sound Synthesizer with Real Rocket Countdown Audio',
      Materials: 'Aerospace Carbon Fiber & Machined Brass Cryo Nozzles'
    },
    seller: { name: 'Antrix Space Technologies', rating: 5.0, deliveryDays: 2 },
    tags: ['space rocket', 'rocket', 'isro', 'spacecraft', 'lvm3', 'aerospace', 'chandrayaan']
  },
  {
    id: 'aero-002',
    sku: 'PUR-AER-FALCONHEAVY',
    title: 'SpaceX Falcon Heavy Triple-Core Orbital Booster Functional Kit (Titanium Grid Fins & Autonomous Stage Separation)',
    brand: 'SpaceX Engineering',
    category: 'aerospace',
    subcategory: 'Orbital Rockets & Boosters',
    price: 125000,
    originalPrice: 150000,
    discount: 17,
    rating: 5.0,
    reviewsCount: 380,
    image: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 8,
    isActive: true,
    isExpress: true,
    badge: 'Engineering Marvel',
    description: 'Precision engineered 27-Merlin 1D engine bell scale configuration with 3 reusable booster cores, actuated titanium aerodynamic grid fins, cold gas thruster simulation, and motorized carbon landing legs.',
    specifications: {
      Engines: '27 High-Detail Merlin 1D Engine Clusters',
      Boosters: 'Triple Autonomous Separation Cores with Pneumatic Latches',
      GridFins: 'Active Servo-Controlled Titanium Grid Fins'
    },
    seller: { name: 'Orbital Dynamics Lab', rating: 4.9, deliveryDays: 3 },
    tags: ['space rocket', 'spacex', 'falcon heavy', 'rocket', 'aerospace', 'booster']
  },
  {
    id: 'aero-003',
    sku: 'PUR-AER-CELESTRON8SE',
    title: 'Celestron NexStar 8SE Computerized Schmidt-Cassegrain Telescope (203mm / 8" Aperture)',
    brand: 'Celestron',
    category: 'aerospace',
    subcategory: 'Astronomical Telescopes',
    price: 195000,
    originalPrice: 225000,
    discount: 13,
    rating: 4.9,
    reviewsCount: 620,
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80'],
    stock: 14,
    isActive: true,
    isExpress: true,
    badge: 'Astronomers Choice',
    description: 'Explore Jupiter’s cloud belts, Saturn’s rings, nebulae, and deep space galaxies. Features 8-inch high transmission StarBright XLT optical coatings, SkyAlign automated alignment, and database of 40,000+ celestial targets.',
    specifications: {
      Aperture: '203.2 mm (8 inches)',
      FocalLength: '2032 mm (f/10)',
      Mount: 'Motorized Altazimuth GoTo with Computer Hand Control',
      LightGathering: '843x light gathering power compared to human eye'
    },
    seller: { name: 'Space Optics India', rating: 4.9, deliveryDays: 2 },
    tags: ['telescope', 'astronomy', 'celestron', 'space', 'stars', 'aerospace']
  },
  {
    id: 'aero-004',
    sku: 'PUR-AER-INSPIRE3',
    title: 'DJI Inspire 3 8K Full-Frame Cinema Drone (Zenmuse X9-8K Air Gimbal & RTK Centimeter Precision)',
    brand: 'DJI',
    category: 'aerospace',
    subcategory: 'Aviation & Drones',
    price: 1150000,
    originalPrice: 1290000,
    discount: 11,
    rating: 5.0,
    reviewsCount: 190,
    image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&auto=format&fit=crop&q=80'],
    stock: 6,
    isActive: true,
    isExpress: true,
    badge: 'Hollywood Grade',
    description: 'Unmatched aerial cinematography. Full-frame 8K/75fps ProRes RAW and 8K/25fps CinemaDNG video, dual native ISO 800/4000, 360° pan gimbal tilt, and RTK centimeter-level repeatable flight paths.',
    specifications: {
      Camera: 'Zenmuse X9-8K Air Full-Frame Cinema Gimbal',
      MaxSpeed: '94 km/h (58 mph)',
      Transmission: 'O3 Pro Video Transmission up to 15 km',
      Sensors: 'Omnidirectional Obstacle Sensing with Night Vision FPV'
    },
    seller: { name: 'DJI Enterprise Official', rating: 4.9, deliveryDays: 2 },
    tags: ['drone', 'dji', 'inspire 3', '8k drone', 'aerospace', 'aviation', 'camera']
  },

  // =========================================================================
  // 4. MARINE, YACHTS & WATERCRAFT
  // =========================================================================
  {
    id: 'mar-001',
    sku: 'PUR-MAR-SUNSEEKER68',
    title: 'Sunseeker Manhattan 68 Luxury Ocean Motor Yacht (Twin MAN V8 1200 HP, 4 En-Suite Cabins)',
    brand: 'Sunseeker',
    category: 'marine',
    subcategory: 'Luxury Yachts',
    price: 285000000,
    originalPrice: 310000000,
    discount: 8,
    rating: 5.0,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d17?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1569263979104-865ab7cd8d17?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 1,
    isActive: true,
    isExpress: false,
    isFeatured: true,
    badge: 'Ultimate Luxury',
    description: 'An extraordinary standard of superyacht luxury. 68-foot ocean cruiser with flybridge jacuzzi, bespoke teak deck salon, Seakeeper gyro stabilization, hydraulic submersible bathing platform, and 32-knot cruising speed.',
    specifications: {
      LengthOverall: '21.10 meters (69 ft 3 in)',
      Beam: '5.26 meters (17 ft 3 in)',
      Engines: 'Twin MAN V8-1200 Shaft Drive (2,400 Total HP)',
      Accommodation: '8 Guests in 4 Luxury Cabins + 2 Crew Quarters'
    },
    seller: { name: 'Sunseeker International Marine', rating: 5.0, deliveryDays: 20 },
    tags: ['yacht', 'boat', 'sunseeker', 'luxury yacht', 'marine', 'ocean']
  },
  {
    id: 'mar-002',
    sku: 'PUR-MAR-SEADOORXT300',
    title: 'Sea-Doo RXT-X 300 Jet Ski (Rotax 1630 ACE 300 HP Supercharged Engine, Launch Control)',
    brand: 'Sea-Doo',
    category: 'marine',
    subcategory: 'Personal Watercraft',
    price: 2150000,
    originalPrice: 2350000,
    discount: 9,
    rating: 4.9,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&auto=format&fit=crop&q=80'],
    stock: 5,
    isActive: true,
    isExpress: false,
    badge: 'High Performance',
    description: '0 to 96 km/h in just 3.6 seconds. Supercharged 300 HP Rotax engine with ST3 revolutionary deep-V fiberglass hull, waterproof Bluetooth 100W sound system, and Ergolock racing seat with knee pockets.',
    specifications: {
      Engine: 'Rotax 1630 ACE Supercharged 300 HP',
      Capacity: '3 Passengers / 272 kg',
      SoundSystem: 'BRP Premium Audio Bluetooth System 100W'
    },
    seller: { name: 'BRP Sea-Doo Watersports', rating: 4.9, deliveryDays: 5 },
    tags: ['jet ski', 'seadoo', 'watercraft', 'boat', 'marine', 'watersports']
  },

  // =========================================================================
  // 5. HEAVY MACHINERY & INDUSTRIAL
  // =========================================================================
  {
    id: 'mach-001',
    sku: 'PUR-MCH-CAT320GC',
    title: 'Caterpillar 320 GC Hydraulic Heavy Crawler Excavator (146 HP Cat C4.4 Engine)',
    brand: 'Caterpillar',
    category: 'machinery',
    subcategory: 'Earthmoving & Excavators',
    price: 6200000,
    originalPrice: 6800000,
    discount: 9,
    rating: 4.9,
    reviewsCount: 160,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80'],
    stock: 3,
    isActive: true,
    isExpress: false,
    description: 'Unmatched reliability for high-production construction and mining. Electro-hydraulic control system reducing fuel consumption up to 20%, 1.00 m³ heavy duty rock bucket, and certified ROPS sound-suppressed cab.',
    specifications: {
      OperatingWeight: '20,500 kg (45,200 lbs)',
      NetPower: '146 HP (108 kW) Cat C4.4 Turbo Engine',
      MaxDiggingDepth: '6,720 mm (22 ft 1 in)'
    },
    seller: { name: 'Caterpillar Machinery Direct', rating: 4.9, deliveryDays: 7 },
    tags: ['excavator', 'cat', 'caterpillar', 'heavy machinery', 'construction', 'machinery']
  },
  {
    id: 'mach-002',
    sku: 'PUR-MCH-BAMBUX1C',
    title: 'Bambu Lab X1-Carbon Combo 3D Multi-Material Printer (with Automatic Material System AMS 16-Color)',
    brand: 'Bambu Lab',
    category: 'machinery',
    subcategory: '3D Printers & Additive',
    price: 149999,
    originalPrice: 179999,
    discount: 17,
    rating: 5.0,
    reviewsCount: 1420,
    image: 'https://images.unsplash.com/photo-1631556097152-c39479cbfeab?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1631556097152-c39479cbfeab?w=600&auto=format&fit=crop&q=80'],
    stock: 30,
    isActive: true,
    isExpress: true,
    badge: 'Innovation of the Year',
    description: 'Print carbon-fiber reinforced materials at up to 500 mm/s. Features dual auto bed leveling, AI lidar first-layer inspection, chamber temperature regulation, and AMS unit for 16-color multi-filament printing.',
    specifications: {
      BuildVolume: '256 x 256 x 256 mm³',
      PrintSpeed: 'Up to 500 mm/s with 20000 mm/s² acceleration',
      Hotend: '300°C All-Metal with Hardened Steel Nozzle for Carbon Fiber'
    },
    seller: { name: 'Additive Tech India', rating: 4.9, deliveryDays: 1 },
    tags: ['3d printer', 'bambu lab', 'x1 carbon', 'machinery', 'laser', 'hardware']
  },

  // =========================================================================
  // 6. GOLD, BULLION & DIAMONDS
  // =========================================================================
  {
    id: 'gold-001',
    sku: 'PUR-GLD-1KGBAR',
    title: '24K 999.9 Pure Fine Gold Bullion Bar (1,000g / 1 Kilogram with LBMA Assay Certificate)',
    brand: 'MMTC-PAMP / Valcambi',
    category: 'luxury_gold',
    subcategory: 'Gold Bullion Bars',
    price: 8250000,
    originalPrice: 8500000,
    discount: 3,
    rating: 5.0,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&auto=format&fit=crop&q=80'],
    stock: 15,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    badge: 'LBMA Certified',
    description: 'Certified 999.9 pure 24-karat investment grade gold bullion. Individually serialized with Swiss assay certification, tamper-evident security CertiPAMP packaging, and guaranteed 100% buyback value.',
    specifications: {
      Weight: '1,000.0 Grams (1 Kilogram)',
      Purity: '999.9 / 24 Karat Fine Gold',
      Certification: 'LBMA (London Bullion Market Association) Good Delivery'
    },
    seller: { name: 'MMTC-PAMP India Sovereign Vault', rating: 5.0, deliveryDays: 1 },
    tags: ['gold', 'gold bar', '24k gold', 'bullion', 'luxury', 'gold bullion']
  },
  {
    id: 'gold-002',
    sku: 'PUR-GLD-5CTDIAMOND',
    title: '5.00 Carat VVS1 Round Brilliant Solitaire Diamond Engagement Ring (Platinum 950)',
    brand: 'De Beers Forevermark',
    category: 'luxury_gold',
    subcategory: 'Diamond Solitaires',
    price: 4890000,
    originalPrice: 5400000,
    discount: 9,
    rating: 5.0,
    reviewsCount: 75,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80'],
    stock: 2,
    isActive: true,
    isExpress: true,
    badge: 'GIA Certified',
    description: 'A breathtaking 5.00-carat D-Color, VVS1 clarity natural solitaire diamond with GIA Triple Excellent Cut rating. Set in a hand-forged Platinum 950 cathedral band with secret micro-pavé halo.',
    specifications: {
      DiamondWeight: '5.00 Carats Natural Diamond',
      Color_Clarity: 'D Color (Flawless White), VVS1 Clarity',
      Metal: 'Solid Platinum 950 Hallmarked'
    },
    seller: { name: 'De Beers Forevermark Vault', rating: 5.0, deliveryDays: 2 },
    tags: ['diamond', 'solitaire', 'ring', 'diamond ring', 'luxury', 'gold']
  },

  // =========================================================================
  // 7. SOLAR & CLEAN ENERGY
  // =========================================================================
  {
    id: 'sol-001',
    sku: 'PUR-SOL-10KWTESLA',
    title: '10kW Rooftop Bifacial Solar Grid Array System with Tesla Powerwall 3 (13.5 kWh Battery Storage)',
    brand: 'Tesla Energy',
    category: 'solar_energy',
    subcategory: 'Solar Power Systems',
    price: 820000,
    originalPrice: 950000,
    discount: 14,
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=80'],
    stock: 8,
    isActive: true,
    isExpress: false,
    badge: 'Zero Electricity Bill',
    description: 'Complete whole-home 24/7 off-grid and grid-tied energy independence. Includes 24x 420W Tier-1 bifacial monocrystalline solar panels, integrated solar inverter, and Tesla Powerwall 3 lithium battery with automated storm watch backup.',
    specifications: {
      SystemCapacity: '10.08 kW DC Solar Array',
      BatteryCapacity: '13.5 kWh Tesla Powerwall 3',
      DailyGeneration: '45 - 55 Units (kWh) per day',
      Warranty: '25-Year Panel Generation Warranty + 10-Year Battery Warranty'
    },
    seller: { name: 'Tesla Clean Energy India', rating: 4.9, deliveryDays: 5 },
    tags: ['solar', 'solar panel', 'powerwall', 'clean energy', 'solar system', 'battery']
  },
  {
    id: 'sol-002',
    sku: 'PUR-SOL-ECOFLOWPRO',
    title: 'EcoFlow DELTA Pro 3600Wh Portable Power Station (3600W AC Output, Expandable to 25kWh)',
    brand: 'EcoFlow',
    category: 'solar_energy',
    subcategory: 'Portable Power Stations',
    price: 289990,
    originalPrice: 329990,
    discount: 12,
    rating: 4.9,
    reviewsCount: 480,
    image: 'https://images.unsplash.com/photo-1628135889332-9b2f6797f1f0?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1628135889332-9b2f6797f1f0?w=600&auto=format&fit=crop&q=80'],
    stock: 20,
    isActive: true,
    isExpress: true,
    description: 'The world’s first portable home battery designed for whole-home emergency backup, RVs, and outdoor heavy equipment. Powers heavy AC appliances, EVs, and tools with 3600W pure sine wave output.',
    specifications: {
      BatteryCapacity: '3600 Wh LFP Battery (6500+ Cycles)',
      ACOutput: '3600W (Surge 7200W) X-Boost',
      ChargingSpeed: 'Full Charge in 1.8 hours via standard AC wall outlet'
    },
    seller: { name: 'EcoFlow Official Store', rating: 4.8, deliveryDays: 2 },
    tags: ['power station', 'ecoflow', 'solar battery', 'inverter', 'solar']
  },

  // =========================================================================
  // 8. MUSICAL INSTRUMENTS
  // =========================================================================
  {
    id: 'inst-001',
    sku: 'PUR-INS-STEINWAYD',
    title: 'Steinway & Sons Model D Concert Grand Piano (8’ 11¾” Satin Ebony Finish)',
    brand: 'Steinway & Sons',
    category: 'instruments',
    subcategory: 'Pianos & Keyboards',
    price: 16500000,
    originalPrice: 18000000,
    discount: 8,
    rating: 5.0,
    reviewsCount: 110,
    image: 'https://images.unsplash.com/photo-1520523839898-507125cd53c1?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1520523839898-507125cd53c1?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 2,
    isActive: true,
    isExpress: false,
    badge: 'The Gold Standard',
    description: 'The pinnacle of concert hall grand pianos. Over 98% of world-renowned concert pianists choose the Steinway Model D. Handcrafted from solid Bavarian spruce with patented Diaphragmatic soundboard and Accelerated Action.',
    specifications: {
      Length: '274 cm (8 feet 11¾ inches)',
      Width: '157 cm (61¾ inches)',
      Weight: '480 kg (990 lbs)',
      Action: 'Steinway Accelerated Action with Hard Rock Maple Bushings'
    },
    seller: { name: 'Steinway & Sons Hamburg Direct', rating: 5.0, deliveryDays: 14 },
    tags: ['piano', 'steinway', 'grand piano', 'instrument', 'music', 'concert piano']
  },
  {
    id: 'inst-002',
    sku: 'PUR-INS-STRATOCASTER',
    title: 'Fender Custom Shop \'59 Stratocaster Heavy Relic Electric Guitar (Faded Sonic Blue)',
    brand: 'Fender',
    category: 'instruments',
    subcategory: 'Guitars',
    price: 425000,
    originalPrice: 475000,
    discount: 11,
    rating: 5.0,
    reviewsCount: 380,
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop&q=80'],
    stock: 6,
    isActive: true,
    isExpress: true,
    badge: 'Custom Shop',
    description: 'Handcrafted by Fender Master Builders in Corona, California. Hand-wound Texas Special single-coil pickups, quartersawn maple neck with 9.5" radius rosewood fretboard, and aged nitrocellulose lacquer finish.',
    specifications: {
      Body: 'Select Lightweight Alder with Heavy Relic Finish',
      Neck: '\'59 Oval "C" Profile Quartersawn Maple',
      Pickups: 'Custom Shop Hand-Wound \'59 Single-Coil Strat'
    },
    seller: { name: 'Fender Custom Instruments', rating: 4.9, deliveryDays: 2 },
    tags: ['guitar', 'fender', 'stratocaster', 'electric guitar', 'music', 'instruments']
  },
  {
    id: 'inst-003',
    sku: 'PUR-INS-RIKHISITAR',
    title: 'Rikhi Ram Premium Concert Sitar (Kharaj Pancham / Ravi Shankar Style, Seasoned Tun Wood)',
    brand: 'Rikhi Ram Musical',
    category: 'instruments',
    subcategory: 'Classical Indian Instruments',
    price: 78500,
    originalPrice: 95000,
    discount: 17,
    rating: 4.9,
    reviewsCount: 220,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80'],
    stock: 8,
    isActive: true,
    isExpress: true,
    description: 'Handcrafted by master luthiers of the legendary Rikhi Ram family. Double gourd configuration made from 30-year seasoned Tun wood, engraved celluloider inlays, natural deer bone bridges, and fiberglass flight case.',
    specifications: {
      Wood: '30-Year Naturally Cured Tun Wood',
      Style: '7 Main Strings + 13 Sympathetic (Taraf) Strings',
      Includes: 'Deluxe Padded Fiberglass Travel Case, Mizrab Set, Extra German Roslau Strings'
    },
    seller: { name: 'Rikhi Ram & Sons New Delhi', rating: 4.9, deliveryDays: 2 },
    tags: ['sitar', 'classical music', 'indian instruments', 'ravi shankar', 'instruments']
  },

  // =========================================================================
  // 9. MOBILES & TABLETS
  // =========================================================================
  {
    id: 'mob-001',
    sku: 'PUR-MOB-IPH15PM',
    title: 'Apple iPhone 15 Pro Max (256 GB) - Natural Titanium',
    brand: 'Apple',
    category: 'mobiles',
    subcategory: 'Smartphones',
    price: 148900,
    originalPrice: 159900,
    discount: 7,
    rating: 4.9,
    reviewsCount: 6820,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 35,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    isTrending: true,
    isRecommended: true,
    badge: 'Best Seller',
    description: 'Forged in titanium with aerospace-grade durability. Features the groundbreaking A17 Pro chip, customizable Action button, and 5x optical telephoto camera.',
    specifications: {
      Display: '6.7-inch Super Retina XDR OLED 120Hz ProMotion',
      Processor: 'Apple A17 Pro (3nm)',
      Camera: '48MP Main + 12MP Ultra-Wide + 12MP 5x Telephoto',
      Battery: '4441 mAh (Up to 29 hours video playback)'
    },
    variants: [
      { id: 'v-color', name: 'Color', options: ['Natural Titanium', 'Blue Titanium', 'Black Titanium', 'White Titanium'], selected: 'Natural Titanium' },
      { id: 'v-storage', name: 'Storage', options: ['256 GB', '512 GB', '1 TB'], selected: '256 GB' }
    ],
    seller: { name: 'Appario Retail Pvt Ltd', rating: 4.8, deliveryDays: 1 },
    tags: ['iphone', 'apple', 'smartphone', 'flagship', 'titanium', '5g', 'pro max']
  },
  {
    id: 'mob-002',
    sku: 'PUR-MOB-S24ULTRA',
    title: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 12GB RAM, 512GB Storage)',
    brand: 'Samsung',
    category: 'mobiles',
    subcategory: 'Smartphones',
    price: 134999,
    originalPrice: 144999,
    discount: 7,
    rating: 4.8,
    reviewsCount: 4210,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 22,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    isTrending: true,
    badge: 'Amazon Choice',
    description: 'Galaxy AI is here. Search like never before with Circle to Search, get real-time translation on calls, and capture vivid 200MP photos with 100x Space Zoom.',
    specifications: {
      Display: '6.8-inch Dynamic AMOLED 2X QHD+ 120Hz Corning Gorilla Armor',
      Processor: 'Snapdragon 8 Gen 3 for Galaxy',
      Camera: '200MP + 50MP Periscope (5x) + 10MP (3x) + 12MP Ultra-wide',
      Battery: '5000 mAh with 45W Fast Charging'
    },
    variants: [
      { id: 'v-color', name: 'Color', options: ['Titanium Gray', 'Titanium Black', 'Titanium Violet'], selected: 'Titanium Gray' }
    ],
    seller: { name: 'Samsung Official Store', rating: 4.9, deliveryDays: 1 },
    tags: ['samsung', 'galaxy', 's24 ultra', 'ai', 'spen', 'android', 'camera']
  },

  // =========================================================================
  // 10. LAPTOPS & COMPUTERS
  // =========================================================================
  {
    id: 'lap-001',
    sku: 'PUR-LAP-MBP16M3M',
    title: 'Apple MacBook Pro 16" (M3 Max Chip, 48GB Unified RAM, 1TB SSD, Space Black)',
    brand: 'Apple',
    category: 'laptops',
    subcategory: 'Laptops',
    price: 349900,
    originalPrice: 399900,
    discount: 13,
    rating: 4.9,
    reviewsCount: 2840,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 18,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    badge: 'Monster Performance',
    description: 'Engineered for extreme creative workflows. M3 Max with 16-core CPU, 40-core GPU, Liquid Retina XDR display with 1600 nits peak HDR brightness, and up to 22 hours battery life.',
    specifications: {
      Chip: 'Apple M3 Max (16-Core CPU, 40-Core GPU)',
      Memory: '48GB Unified Memory (300GB/s bandwidth)',
      Storage: '1TB Superfast NVMe SSD'
    },
    seller: { name: 'Apple Authorized Reseller', rating: 4.9, deliveryDays: 1 },
    tags: ['macbook', 'apple', 'm3 max', 'laptop', 'space black', 'workstation']
  },
  {
    id: 'lap-002',
    sku: 'PUR-LAP-ROG16',
    title: 'ASUS ROG Zephyrus G16 (Intel Core Ultra 9, RTX 4080 12GB, 32GB RAM, 2TB SSD, OLED 240Hz)',
    brand: 'Asus',
    category: 'laptops',
    subcategory: 'Gaming Laptops',
    price: 189990,
    originalPrice: 249990,
    discount: 24,
    rating: 4.8,
    reviewsCount: 1450,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80'],
    stock: 25,
    isActive: true,
    isExpress: true,
    badge: 'Pro Gaming Rig',
    description: 'Ultra-thin CNC aluminum gaming laptop. 2.5K 240Hz ROG Nebula OLED display with 0.2ms response time, NVIDIA GeForce RTX 4080 laptop GPU, and Vapor Chamber cooling.',
    specifications: {
      Display: '16-inch 2.5K (2560 x 1600) 240Hz 0.2ms OLED',
      GPU: 'NVIDIA GeForce RTX 4080 (12GB GDDR6)',
      RAM: '32GB LPDDR5X 7467MHz Dual Channel'
    },
    seller: { name: 'ASUS Republic of Gamers', rating: 4.8, deliveryDays: 1 },
    tags: ['asus', 'rog', 'gaming laptop', 'rtx 4080', 'oled', 'laptops']
  },

  // =========================================================================
  // 11. ELECTRONICS & AUDIO
  // =========================================================================
  {
    id: 'ele-001',
    sku: 'PUR-ELE-SONYXM5',
    title: 'Sony WH-1000XM5 Wireless Industry Leading Noise Cancelling Headphones (Silver)',
    brand: 'Sony',
    category: 'electronics',
    subcategory: 'Headphones',
    price: 28990,
    originalPrice: 34990,
    discount: 17,
    rating: 4.8,
    reviewsCount: 9240,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80'],
    stock: 55,
    isActive: true,
    isExpress: true,
    badge: 'Best Seller',
    description: 'Auto NC Optimizer noise cancellation with 8 microphones and two processors. Crystal-clear hands-free calling, 30 hours battery life with quick charge, and multipoint connection.',
    specifications: {
      Battery: '30 Hours with ANC On (3 min charge = 3 hours playback)',
      Drivers: '30mm Carbon Fiber Composite Soft Edge Dome'
    },
    seller: { name: 'Sony Brand Shop', rating: 4.9, deliveryDays: 1 },
    tags: ['sony', 'headphones', 'noise cancelling', 'bluetooth', 'audio']
  },
  {
    id: 'ele-002',
    sku: 'PUR-ELE-PS5PRO',
    title: 'Sony PlayStation 5 Pro Console (2TB Ultra-High Speed SSD, PSSR AI Upscaling, 4K 120FPS)',
    brand: 'Sony',
    category: 'electronics',
    subcategory: 'Gaming Consoles',
    price: 69990,
    originalPrice: 74990,
    discount: 7,
    rating: 4.9,
    reviewsCount: 3100,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80'],
    stock: 40,
    isActive: true,
    isExpress: true,
    badge: 'Hottest Console',
    description: 'PlayStation Spectral Super Resolution (PSSR) AI-driven clarity, advanced ray tracing fidelity, and steady 60fps/120fps 4K gaming with DualSense haptic feedback.',
    specifications: {
      Storage: '2TB Custom NVMe SSD',
      GPU: 'Upgraded RDNA Architecture with 67% More Compute Units'
    },
    seller: { name: 'PlayStation Official Store', rating: 4.9, deliveryDays: 1 },
    tags: ['ps5 pro', 'playstation', 'gaming console', 'sony', 'electronics']
  },

  // =========================================================================
  // 12. GROCERY & GOURMET (FROM BANANAS TO TENDER COCONUTS & VEDIC GHEE)
  // =========================================================================
  {
    id: 'gro-001',
    sku: 'PUR-GRO-A2GHEE',
    title: 'Sri Sri Tattva Vedic A2 Desi Cow Cultured Ghee (1000 ml Airtight Glass Jar)',
    brand: 'Sri Sri Tattva',
    category: 'grocery',
    subcategory: 'Organic Ghee',
    price: 1850,
    originalPrice: 2450,
    discount: 24,
    rating: 4.9,
    reviewsCount: 5200,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80'],
    stock: 110,
    isActive: true,
    isExpress: true,
    badge: 'Organic Certified',
    description: 'Crafted from fresh curd of grass-fed Gir cows using the ancient Vedic Bilona two-way churning technique. Granular aroma, rich in vitamins A, D, E, K and natural antioxidants.',
    specifications: {
      Volume: '1 Litre Airtight Glass Jar',
      Ingredients: '100% Pure A2 Gir Cow Milk Fat'
    },
    seller: { name: 'Country Delight Direct', rating: 4.9, deliveryDays: 1 },
    tags: ['ghee', 'a2 cow', 'organic', 'grocery', 'vedic', 'dairy']
  },
  {
    id: 'gro-003',
    sku: 'PUR-GRO-ALPHONSO',
    title: 'Fresh Organic Ratnagiri Alphonso Mangoes (GI Certified 1 Dozen / 12 Pcs Crate)',
    brand: 'Devgad Farms',
    category: 'grocery',
    subcategory: 'Fresh Fruits',
    price: 1450,
    originalPrice: 1999,
    discount: 27,
    rating: 5.0,
    reviewsCount: 2310,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop&q=80'],
    stock: 85,
    isActive: true,
    isExpress: true,
    badge: 'Seasonal King',
    description: 'The King of Mangoes. Tree-ripened naturally without carbide. Rich saffron colored velvety pulp, intoxicating natural sweet fragrance, directly harvested from coastal Konkan orchards.',
    specifications: {
      Quantity: '1 Dozen (12 Pieces GI Certified A-Grade)',
      Origin: 'Ratnagiri / Devgad, Maharashtra'
    },
    seller: { name: 'Konkan Fruit Growers Direct', rating: 5.0, deliveryDays: 1 },
    tags: ['mango', 'alphonso', 'fruit', 'organic', 'fresh', 'grocery']
  },
  {
    id: 'gro-004',
    sku: 'PUR-GRO-COCONUT4',
    title: 'Fresh Tender Green Coconuts with Sweet Water (Pack of 4 Coconuts)',
    brand: 'Fresh Farm Direct',
    category: 'grocery',
    subcategory: 'Fresh Produce',
    price: 199,
    originalPrice: 280,
    discount: 29,
    rating: 4.8,
    reviewsCount: 1540,
    image: 'https://images.unsplash.com/photo-1544476915-ed1370594142?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1544476915-ed1370594142?w=600&auto=format&fit=crop&q=80'],
    stock: 300,
    isActive: true,
    isExpress: true,
    badge: '100% Fresh',
    description: 'Naturally chilled sweet electrolyte-rich tender coconut water packed with potassium, magnesium, and natural enzymes. Harvested fresh from organic coastal plantations.',
    specifications: {
      Quantity: '4 Fresh Green Tender Coconuts (approx 350-450ml water each)',
      Origin: 'Coastal Karnataka & Tamil Nadu Farms'
    },
    seller: { name: 'Fresh Farm Direct', rating: 4.8, deliveryDays: 1 },
    tags: ['coconut', 'tender coconut', 'fresh', 'grocery', 'coconut water']
  },
  {
    id: 'gro-005',
    sku: 'PUR-GRO-BANANA1',
    title: 'Single Fresh Organic Robusta Banana (1 Piece Farm Harvested)',
    brand: 'Fresh Farm Direct',
    category: 'grocery',
    subcategory: 'Fresh Fruits',
    price: 10,
    originalPrice: 15,
    discount: 33,
    rating: 4.7,
    reviewsCount: 3890,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80'],
    stock: 5000,
    isActive: true,
    isExpress: true,
    description: 'Sweet, energy-rich fresh organic Robusta banana harvested daily. Packed with dietary fiber, potassium, and vitamin B6.',
    specifications: {
      Quantity: '1 Single Piece Banana',
      Quality: 'A-Grade Freshly Picked'
    },
    seller: { name: 'Daily Grocery Essentials', rating: 4.8, deliveryDays: 1 },
    tags: ['banana', 'fruit', 'fresh fruit', 'grocery', 'single banana']
  },

  // =========================================================================
  // 13. HOME & KITCHEN
  // =========================================================================
  {
    id: 'home-001',
    sku: 'PUR-HOM-DELONGHI',
    title: 'De\'Longhi Magnifica S Automatic Bean-to-Cup Espresso Coffee Machine',
    brand: 'De\'Longhi',
    category: 'home_kitchen',
    subcategory: 'Coffee Makers',
    price: 54990,
    originalPrice: 69990,
    discount: 21,
    rating: 4.9,
    reviewsCount: 1840,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&auto=format&fit=crop&q=80'],
    stock: 28,
    isActive: true,
    isExpress: true,
    isFeatured: true,
    badge: 'Barista Quality',
    description: '15-bar Italian pump with integrated 13-setting silent conical steel burr grinder. Manual Cappuccino System creates rich, creamy microfoam for lattes, flat whites, and espressos.',
    specifications: {
      Pressure: '15 Bar Professional Pump',
      WaterTank: '1.8 Litres Removable Tank with Water Filter',
      BeanHopper: '250g Capacity with Aroma Preservation Lid'
    },
    seller: { name: 'De\'Longhi Appliances India', rating: 4.9, deliveryDays: 1 },
    tags: ['coffee machine', 'espresso', 'delonghi', 'coffee', 'kitchen', 'home_kitchen']
  },
  {
    id: 'home-002',
    sku: 'PUR-HOM-LODGESKILLET',
    title: 'Lodge 10.25 Inch Pre-Seasoned Cast Iron Skillet with Dual Helper Handles',
    brand: 'Lodge Cast Iron',
    category: 'home_kitchen',
    subcategory: 'Cookware',
    price: 3499,
    originalPrice: 4599,
    discount: 24,
    rating: 4.9,
    reviewsCount: 7890,
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80'],
    stock: 120,
    isActive: true,
    isExpress: true,
    badge: 'Heirloom Quality',
    description: 'Cast in South Pittsburg, Tennessee since 1896. Pre-seasoned with 100% natural vegetable oil for a natural, easy-release finish that gets better with every single cook. Oven, stove, grill, and campfire safe.',
    specifications: {
      Diameter: '10.25 inches (26 cm)',
      Material: '100% Pure Virgin Cast Iron'
    },
    seller: { name: 'Lodge Official Retailer', rating: 4.9, deliveryDays: 1 },
    tags: ['cast iron', 'skillet', 'pan', 'cookware', 'lodge', 'home_kitchen']
  },
  {
    id: 'home-003',
    sku: 'PUR-HOM-PRESTIGECOOKER',
    title: 'Prestige Deluxe Alpha Svachh Stainless Steel Pressure Cooker (5.5 Litres)',
    brand: 'Prestige',
    category: 'home_kitchen',
    subcategory: 'Pressure Cookers',
    price: 2999,
    originalPrice: 3995,
    discount: 25,
    rating: 4.8,
    reviewsCount: 14200,
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80'],
    stock: 250,
    isActive: true,
    isExpress: true,
    badge: 'Indian Kitchen Essential',
    description: 'Unique Svachh deep lid controls froth spillage onto the stove. Alpha sandwich bottom ensures even heat distribution on gas and induction stoves. Heavy-duty 304 food-grade stainless steel with pressure indicator.',
    specifications: {
      Capacity: '5.5 Litres',
      BodyMaterial: 'AISI 304 Stainless Steel Tri-Ply Base',
      Warranty: '10 Years Manufacturer Warranty'
    },
    seller: { name: 'TTK Prestige Limited', rating: 4.8, deliveryDays: 1 },
    tags: ['pressure cooker', 'prestige', 'cooker', 'kitchen', 'home_kitchen']
  },

  // =========================================================================
  // 14. FASHION & APPAREL
  // =========================================================================
  {
    id: 'fas-001',
    sku: 'PUR-FAS-BANARASI',
    title: 'Pure Katan Silk Handloom Banarasi Saree with Rich Zari Weave (Royal Purple & Gold)',
    brand: 'Banaras Loom Heritage',
    category: 'fashion',
    subcategory: 'Ethnic Wear',
    price: 14999,
    originalPrice: 22999,
    discount: 35,
    rating: 4.9,
    reviewsCount: 3180,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80'],
    stock: 45,
    isActive: true,
    isExpress: true,
    badge: 'Handloom Mark Certified',
    description: 'Woven by master weavers of Varanasi over 28 days. Genuine pure mulberry katan silk with intricate floral Kadwa zari bootis and heavy pallu.',
    specifications: {
      Fabric: '100% Pure Mulberry Katan Silk',
      Length: '6.3 Meters (includes 80cm matching blouse piece)'
    },
    seller: { name: 'Varanasi Weavers Guild', rating: 4.9, deliveryDays: 1 },
    tags: ['saree', 'banarasi silk', 'handloom', 'ethnic wear', 'silk saree', 'fashion']
  },
  {
    id: 'fas-002',
    sku: 'PUR-FAS-LEVIS501',
    title: 'Levi\'s Men\'s 501 Original Fit Denim Jeans (Dark Stonewash, 100% Cotton)',
    brand: 'Levi\'s',
    category: 'fashion',
    subcategory: 'Denim & Jeans',
    price: 3799,
    originalPrice: 4999,
    discount: 24,
    rating: 4.7,
    reviewsCount: 8400,
    image: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1542272604-780c96856592?w=600&auto=format&fit=crop&q=80'],
    stock: 140,
    isActive: true,
    isExpress: true,
    badge: 'Timeless Classic',
    description: 'The archetype of all jeans since 1873. Iconic straight leg fit, signature button fly, and copper rivets made from durable non-stretch denim.',
    specifications: {
      Fit: 'Original Straight Leg Fit',
      Closure: 'Classic 5-Button Fly'
    },
    seller: { name: 'Levi Strauss India', rating: 4.8, deliveryDays: 1 },
    tags: ['jeans', 'levis', '501', 'denim', 'pants', 'fashion']
  },

  // =========================================================================
  // 15. FOOTWEAR & CROCS
  // =========================================================================
  {
    id: 'foot-001',
    sku: 'PUR-FTW-JORDAN1',
    title: 'Nike Air Jordan 1 Retro High OG (Chicago Lost & Found Colorway)',
    brand: 'Nike',
    category: 'footwear',
    subcategory: 'Sneakers',
    price: 16995,
    originalPrice: 19995,
    discount: 15,
    rating: 4.9,
    reviewsCount: 4620,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80'],
    stock: 35,
    isActive: true,
    isExpress: true,
    badge: 'Sneakerhead Grail',
    description: 'The legendary high-top that started it all in 1985. Premium cracked leather vintage aesthetic with encapsulated Air-Sole heel unit and solid rubber outsole.',
    specifications: {
      Upper: 'Full-Grain Premium Leather',
      Cushioning: 'Encapsulated Nike Air-Sole unit'
    },
    seller: { name: 'Nike Retail India', rating: 4.9, deliveryDays: 1 },
    tags: ['shoes', 'sneakers', 'nike', 'jordan 1', 'air jordan', 'footwear']
  },
  {
    id: 'foot-002',
    sku: 'PUR-FTW-CROCSCLOG',
    title: 'Crocs Unisex Classic Clog (Navy Blue, Lightweight Croslite Foam)',
    brand: 'Crocs',
    category: 'footwear',
    subcategory: 'Clogs & Sandals',
    price: 2995,
    originalPrice: 3995,
    discount: 25,
    rating: 4.8,
    reviewsCount: 18400,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=80'],
    stock: 220,
    isActive: true,
    isExpress: true,
    badge: 'Comfort Favorite',
    description: 'Water-friendly, buoyant Croslite foam cushioning with ventilation ports to shed water and debris. Pivoting heel strap gives a secure fit, customizable with Jibbitz charms.',
    specifications: {
      Material: '100% Croslite Closed-Cell Resin',
      Weight: 'Ultra-lightweight (approx 150g per shoe)'
    },
    seller: { name: 'Crocs Official Store', rating: 4.8, deliveryDays: 1 },
    tags: ['crocs', 'clogs', 'sandals', 'footwear', 'shoes', 'croc']
  },
  {
    id: 'slip-001',
    sku: 'PUR-SLP-PUMALEADCAT',
    title: 'Puma Leadcat 2.0 Unisex Soft Foam Cushioned Comfort Slides / Slippers',
    brand: 'Puma',
    category: 'fashion',
    subcategory: 'Slippers & Slides',
    price: 999,
    originalPrice: 1999,
    discount: 50,
    rating: 4.8,
    reviewsCount: 12400,
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=600&auto=format&fit=crop&q=80'],
    stock: 450,
    isActive: true,
    isExpress: true,
    badge: 'Bestseller',
    description: 'The iconic Leadcat 2.0 slides deliver cloud-like comfort with an ultra-soft molded footbed, padded synthetic leather strap, and grippy EVA outsole engineered for daily wear and post-workout lounging.',
    specifications: {
      Footbed: 'Molded CMEVA Soft Foam Footbed',
      Strap: 'Padded Synthetic Leather Band with Bold Puma Cat Branding',
      Outsole: 'Anti-Skid Textured EVA Outsole',
      WaterResistance: 'Water-Friendly & Quick Drying'
    },
    seller: { name: 'Puma India Official', rating: 4.9, deliveryDays: 1 },
    tags: ['slippers', 'slipper', 'slides', 'puma', 'flip flops', 'chappals', 'footwear', 'comfort slides']
  },
  {
    id: 'slip-002',
    sku: 'PUR-SLP-BIRKEVA',
    title: 'Birkenstock Arizona EVA Waterproof Dual-Strap Ergonomic Arch Slides / Slippers',
    brand: 'Birkenstock',
    category: 'fashion',
    subcategory: 'Slippers & Slides',
    price: 3490,
    originalPrice: 4490,
    discount: 22,
    rating: 4.9,
    reviewsCount: 8650,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80'],
    stock: 180,
    isActive: true,
    isExpress: true,
    badge: 'Orthopedic Choice',
    description: 'Ultra-lightweight, flexible, and 100% waterproof. Modeled on the legendary cork sandal, these German-engineered EVA slides feature deep heel cups and anatomical longitudinal arch support.',
    specifications: {
      Material: '100% High-Grade Odor-Neutral EVA',
      Footbed: 'Anatomically Shaped Orthopedic Birkenstock Footbed',
      Straps: 'Two Straps, Each with Individually Adjustable Buckles',
      Origin: 'Made in Germany'
    },
    seller: { name: 'Birkenstock Brand Store', rating: 4.9, deliveryDays: 1 },
    tags: ['slippers', 'slipper', 'birkenstock', 'slides', 'chappal', 'sandals', 'footwear', 'waterproof slides']
  },
  {
    id: 'slip-003',
    sku: 'PUR-SLP-HAVAIANAS',
    title: 'Havaianas Brasil Logo Classic Durable Anti-Slip Beach Flip-Flops / Slippers',
    brand: 'Havaianas',
    category: 'fashion',
    subcategory: 'Slippers & Slides',
    price: 849,
    originalPrice: 1299,
    discount: 35,
    rating: 4.7,
    reviewsCount: 15300,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&auto=format&fit=crop&q=80'],
    stock: 620,
    isActive: true,
    isExpress: true,
    badge: 'Popular',
    description: 'The world-famous Brazilian rubber flip-flop slipper with authentic rice pattern textured footbed, brick pattern slip-resistant outsole, and soft blister-free thong toe straps.',
    specifications: {
      Material: '100% Premium Marshmallow-Soft Vulcanized Rubber',
      SoleType: 'Non-Slip Rice Pattern Textured Footbed',
      Strap: 'Flexible PVC Thong Strap with Brazilian Flag Detail',
      Durability: 'Heat-Resistant, Water-Resistant & Non-Deforming'
    },
    seller: { name: 'Havaianas Official Retail', rating: 4.8, deliveryDays: 1 },
    tags: ['slippers', 'slipper', 'flip flops', 'flipflops', 'havaianas', 'chappals', 'beach wear', 'slides']
  },
  {
    id: 'slip-004',
    sku: 'PUR-SLP-BATACOMFIT',
    title: 'Bata Comfit Orthopedic Memory Foam Daily Wear Indoor/Outdoor Slippers / Chappals',
    brand: 'Bata',
    category: 'fashion',
    subcategory: 'Slippers & Slides',
    price: 699,
    originalPrice: 1199,
    discount: 42,
    rating: 4.8,
    reviewsCount: 9400,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=80'],
    stock: 500,
    isActive: true,
    isExpress: true,
    badge: 'Comfort Fit',
    description: 'Designed for soothing foot relief and pain-free home walking. Features multi-density memory foam padding, wide soft strap, and a flexible anti-slip grooved rubber base.',
    specifications: {
      Insole: 'High-Resilience Dual-Layer Memory Foam Cushion',
      Sole: 'Anti-Skid Grooved Rubber Outsole',
      Fit: 'Relaxed Wide Fit with Padded Lining',
      Usage: 'Daily House Slipper / Outdoor Chappal'
    },
    seller: { name: 'Bata India Direct', rating: 4.8, deliveryDays: 1 },
    tags: ['slippers', 'slipper', 'bata', 'chappal', 'chappals', 'memory foam', 'orthopedic slipper', 'slides']
  },

  // =========================================================================
  // 16. BEVERAGES & SPIRITS
  // =========================================================================
  {
    id: 'bev-001',
    sku: 'PUR-BEV-BLUELABEL',
    title: 'Johnnie Walker Blue Label Blended Scotch Whisky (750ml, Handcrafted Glass Decanter)',
    brand: 'Johnnie Walker',
    category: 'beverages_spirits',
    subcategory: 'Scotch Whisky',
    price: 22500,
    originalPrice: 26000,
    discount: 13,
    rating: 5.0,
    reviewsCount: 1890,
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600&auto=format&fit=crop&q=80'],
    stock: 35,
    isActive: true,
    isExpress: true,
    badge: 'Rare Casks',
    description: 'An exquisite blend of Scotland’s rarest whiskies. Only 1 in 10,000 casks has the elusive quality, character, and flavor to deliver the remarkable signature taste of Blue Label.',
    specifications: {
      Volume: '750 ml Bottle (Numbered Decanter with Silk-Lined Presentation Box)',
      ABV: '40% Alcohol By Volume',
      Origin: 'Distilled and Blended in Scotland'
    },
    seller: { name: 'Diageo Sovereign Reserves', rating: 5.0, deliveryDays: 1 },
    tags: ['whisky', 'blue label', 'johnnie walker', 'scotch', 'liquor', 'beverages_spirits']
  },
  {
    id: 'bev-002',
    sku: 'PUR-BEV-OLDMONK',
    title: 'Old Monk The Legend Blended Rum (1000 ml Monk Head Sculpted Glass Decanter)',
    brand: 'Old Monk',
    category: 'beverages_spirits',
    subcategory: 'Rum',
    price: 1950,
    originalPrice: 2400,
    discount: 19,
    rating: 4.9,
    reviewsCount: 8900,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80'],
    stock: 90,
    isActive: true,
    isExpress: true,
    badge: 'Cult Classic',
    description: 'The legendary dark vatted rum matured in seasoned oak vats in Solan brewery. Smooth vanilla, caramel, and warm spices presented in the rare embossed monk head collector decanter.',
    specifications: {
      Volume: '1000 ml Collector Glass Bottle',
      ABV: '42.8% Alcohol By Volume'
    },
    seller: { name: 'Mohan Meakin Brewery Direct', rating: 4.9, deliveryDays: 1 },
    tags: ['rum', 'old monk', 'the legend', 'liquor', 'beverages_spirits']
  },

  // =========================================================================
  // 17. BEAUTY & COSMETICS
  // =========================================================================
  {
    id: 'bt-001',
    sku: 'PUR-BTY-MACLIP',
    title: 'M.A.C Matte Lipstick - Ruby Woo (3g Vivid Bluish-Red Icon)',
    brand: 'M.A.C',
    category: 'beauty',
    subcategory: 'Lipsticks',
    price: 2150,
    originalPrice: 2400,
    discount: 10,
    rating: 4.9,
    reviewsCount: 14200,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=80'],
    stock: 80,
    isActive: true,
    isExpress: true,
    badge: 'Iconic Red',
    description: 'The world\'s most famous matte red lipstick. 10-hour longwear color with a velvety high-pigment matte finish.',
    specifications: {
      Shade: 'Ruby Woo (Very matte vivid blue-red)',
      Formulation: 'Creamy Matte Stick'
    },
    seller: { name: 'Nykaa E-Retail Pvt Ltd', rating: 4.8, deliveryDays: 1 },
    tags: ['lipstick', 'mac', 'ruby woo', 'makeup', 'beauty', 'cosmetics']
  },

  // =========================================================================
  // 18. BOOKS & STATIONERY
  // =========================================================================
  {
    id: 'bk-001',
    sku: 'PUR-BOK-ATOMICHAB',
    title: 'Atomic Habits by James Clear (Hardcover Collector\'s Edition)',
    brand: 'Penguin Random House',
    category: 'books',
    subcategory: 'Self-Help & Productivity',
    price: 649,
    originalPrice: 899,
    discount: 28,
    rating: 4.9,
    reviewsCount: 38400,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80'],
    stock: 350,
    isActive: true,
    isExpress: true,
    badge: '#1 Global Bestseller',
    description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones. Over 15 million copies sold worldwide.',
    specifications: {
      Format: 'Deluxe Hardcover with Gold Foil Ribbed Spine',
      Pages: '320 Pages'
    },
    seller: { name: 'Bookswagon Direct', rating: 4.9, deliveryDays: 1 },
    tags: ['book', 'atomic habits', 'james clear', 'reading', 'books', 'stationery']
  },
  {
    id: 'bk-002',
    sku: 'PUR-BOK-PARKERJOTTER',
    title: 'Parker Jotter Stainless Steel Chrome Trim Ballpoint Pen (Refillable Medium Blue Ink)',
    brand: 'Parker',
    category: 'books',
    subcategory: 'Pens & Stationery',
    price: 375,
    originalPrice: 500,
    discount: 25,
    rating: 4.9,
    reviewsCount: 12400,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 650,
    isActive: true,
    isExpress: true,
    badge: 'Bestseller Pen',
    isFeatured: true,
    isTrending: true,
    description: 'The iconic design icon since 1954. Expertly crafted all-stainless steel barrel with high-shine arrow clip and signature click retraction mechanism. Quinkflow ballpoint refill for ultra-smooth skip-free writing.',
    specifications: {
      BodyMaterial: 'Ultra-durable Stainless Steel with Chrome Trim',
      InkColor: 'Royal Blue Quinkflow Gel Refill',
      Mechanism: 'Push Button Click Retractable',
      TipSize: '0.7mm Medium Point'
    },
    seller: { name: 'Parker Official Store', rating: 4.9, deliveryDays: 1 },
    tags: ['pen', 'pens', 'parker', 'ballpoint pen', 'jotter', 'stationery', 'writing']
  },
  {
    id: 'bk-003',
    sku: 'PUR-BOK-MONTBLANC145',
    title: 'Montblanc Meisterstück Classique Fountain Pen (Handcrafted 14K Gold Nib, Precious Black Resin)',
    brand: 'Montblanc',
    category: 'books',
    subcategory: 'Luxury Fountain Pens',
    price: 52000,
    originalPrice: 58000,
    discount: 10,
    rating: 5.0,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1585336261026-7fcf1e4a5d89?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1585336261026-7fcf1e4a5d89?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 15,
    isActive: true,
    isExpress: true,
    badge: 'Luxury Writing',
    description: 'The definitive luxury writing instrument. Deep black precious resin with gold-coated fittings and the iconic white snowcap emblem. Handcrafted Au585 / 14K solid gold nib with rhodium-coated inlay.',
    specifications: {
      NibMaterial: 'Hand-ground 14K Solid Gold (Au 585)',
      Barrel: 'Deep Black Precious Natural Resin with Gold Trim',
      FillingSystem: 'Piston Converter & Ink Cartridge Compatible'
    },
    seller: { name: 'Montblanc Boutiques International', rating: 5.0, deliveryDays: 1 },
    tags: ['pen', 'pens', 'fountain pen', 'montblanc', 'luxury pen', 'meisterstuck', 'gold nib', 'stationery']
  },
  {
    id: 'bk-004',
    sku: 'PUR-BOK-PILOTG2',
    title: 'Pilot G2 Premium Retractable Smooth Gel Ink Rollerball Pens (Pack of 10 - 0.7mm Fine, Black)',
    brand: 'Pilot',
    category: 'books',
    subcategory: 'Pens & Stationery',
    price: 499,
    originalPrice: 750,
    discount: 33,
    rating: 4.8,
    reviewsCount: 8900,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 420,
    isActive: true,
    isExpress: true,
    badge: 'Top Value',
    description: 'America’s #1 selling gel pen. Dynamic gel ink formula for exceptionally smooth writing with cushioned contoured ergonomic rubber grip for extended notes and exams.',
    specifications: {
      Quantity: 'Pack of 10 Pens',
      TipSize: '0.7mm Fine Point Gel',
      InkColor: 'Vibrant Deep Black'
    },
    seller: { name: 'Pilot Pen Corporation Direct', rating: 4.9, deliveryDays: 1 },
    tags: ['pen', 'pens', 'gel pen', 'pilot', 'rollerball', 'pilot g2', 'stationery', 'office']
  },
  {
    id: 'bk-005',
    sku: 'PUR-BOK-APPLEPENCIL2',
    title: 'Apple Pencil (2nd Generation, Magnetic Wireless Pairing & Pixel-Perfect Precision)',
    brand: 'Apple',
    category: 'books',
    subcategory: 'Digital Stylus & Pens',
    price: 10900,
    originalPrice: 11900,
    discount: 8,
    rating: 4.9,
    reviewsCount: 7820,
    image: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 90,
    isActive: true,
    isExpress: true,
    badge: 'Apple Original',
    description: 'Pixel-perfect precision and industry-leading low latency for drawing, sketching, coloring, and note-taking. Features double-tap tool switching and magnetically attaches and charges on iPad Pro & iPad Air.',
    specifications: {
      Compatibility: 'iPad Pro 11-inch & 12.9-inch, iPad Air, iPad mini',
      Features: 'Pressure and Tilt Sensitivity, Magnetic Snap-on Wireless Charge'
    },
    seller: { name: 'Apple Authorized Reseller', rating: 4.9, deliveryDays: 1 },
    tags: ['pen', 'pencil', 'apple pencil', 'stylus', 'digital pen', 'apple', 'stationery', 'ipad']
  },
  {
    id: 'bk-006',
    sku: 'PUR-BOK-UNIBALL5',
    title: 'Uni-ball Eye UB-150 Micro Waterproof Liquid Ink Rollerball Pen (Pack of 5, Blue)',
    brand: 'Uni-ball',
    category: 'books',
    subcategory: 'Pens & Stationery',
    price: 299,
    originalPrice: 400,
    discount: 25,
    rating: 4.8,
    reviewsCount: 4300,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 500,
    isActive: true,
    isExpress: true,
    description: 'Featuring Uni Super Ink that is water-resistant, tamper-proof, and fade-resistant. Stainless steel tip with continuous ink flow control window for school and office documents.',
    specifications: {
      Quantity: '5 Rollerball Pens',
      TipSize: '0.5mm Micro Tip',
      InkType: 'Waterproof Uni Super Ink'
    },
    seller: { name: 'Mitsubishi Pencil Co Direct', rating: 4.8, deliveryDays: 1 },
    tags: ['pen', 'pens', 'uniball', 'rollerball pen', 'micro pen', 'stationery']
  },
  {
    id: 'bk-007',
    sku: 'PUR-BOK-MOLESKINE',
    title: 'Moleskine Classic Hardcover Ruled Journal Notebook (Large 5 x 8.25 inch, 240 Pages)',
    brand: 'Moleskine',
    category: 'books',
    subcategory: 'Notebooks & Journals',
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    rating: 4.9,
    reviewsCount: 6540,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80'
    ],
    stock: 180,
    isActive: true,
    isExpress: true,
    badge: 'Writer Choice',
    description: 'Legendary notebook with rounded corners, elastic closure band, bookmark ribbon, and expandable inner back pocket. 70 g/m² acid-free ivory pages perfect for fountain pens and ballpoints.',
    specifications: {
      Pages: '240 Lined Acid-Free Pages',
      Size: 'Large (13 x 21 cm)',
      Cover: 'Durable Bound Hardcover'
    },
    seller: { name: 'Moleskine Official India', rating: 4.9, deliveryDays: 1 },
    tags: ['notebook', 'journal', 'moleskine', 'diary', 'stationery', 'pen', 'books']
  },

  // =========================================================================
  // 19. SPORTS & FITNESS
  // =========================================================================
  {
    id: 'sp-001',
    sku: 'PUR-SPT-YONEXASTROX',
    title: 'Yonex Astrox 99 Pro Badminton Racquet (Cherry Sunburst, 4U G5, Made in Japan)',
    brand: 'Yonex',
    category: 'sports',
    subcategory: 'Badminton',
    price: 18990,
    originalPrice: 23990,
    discount: 21,
    rating: 4.9,
    reviewsCount: 1650,
    image: 'https://images.unsplash.com/photo-1613918108466-292b78a8ef95?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1613918108466-292b78a8ef95?w=600&auto=format&fit=crop&q=80'],
    stock: 40,
    isActive: true,
    isExpress: true,
    badge: 'Pro Choice',
    description: 'The weapon of world champions. Rotational Generator System with Namd graphite in the entire body creates unstoppable steep smashes.',
    specifications: {
      Frame: 'HM Graphite + NAMD + VOLUME CUT RESIN + Tungsten',
      Flex: 'Extra Stiff'
    },
    seller: { name: 'Sunrise Sports India (Yonex Official)', rating: 4.9, deliveryDays: 1 },
    tags: ['badminton', 'yonex', 'astrox 99', 'racquet', 'sports', 'fitness']
  },

  // =========================================================================
  // 20. WATCHES & ACCESSORIES
  // =========================================================================
  {
    id: 'acc-001',
    sku: 'PUR-ACC-ROLEXSUB',
    title: 'Rolex Submariner Date 41mm (Oystersteel, Cerachrom Black Bezel, 300m Waterproof)',
    brand: 'Rolex',
    category: 'accessories',
    subcategory: 'Luxury Watches',
    price: 1150000,
    originalPrice: 1250000,
    discount: 8,
    rating: 5.0,
    reviewsCount: 490,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80'],
    stock: 3,
    isActive: true,
    isExpress: true,
    badge: 'Luxury Grail',
    description: 'The benchmark of divers’ watches since 1953. Calibre 3235 automatic manufacture movement with 70 hours power reserve and Glidelock clasp.',
    specifications: {
      Case: '41mm Oystersteel with Cerachrom Ceramic Bezel',
      Movement: 'Rolex Calibre 3235 Superlative Chronometer'
    },
    seller: { name: 'Ethos Watch Boutiques', rating: 5.0, deliveryDays: 1 },
    tags: ['watch', 'rolex', 'submariner', 'luxury watch', 'accessories']
  }
];
