// Centralized Initial Data Repository for 7Hills Wall Texture CMS

export const initialSiteData = {
  // Section Visibility (Hide / Unhide toggles for every section across pages)
  sectionVisibility: {
    // Home Page Sections
    homeHeroSlider: true,
    homeMilestones: true,
    homeElevatingDesign: true,
    homeShortIntro: true,
    homeFeaturedProducts: true,
    homeBeforeAfter: true,
    homeWhyUs: true,
    homeFAQ: true,
    homeContactTestimonials: true,

    // About Page Sections
    aboutHeroBanner: true,
    aboutMainSection: true,
    aboutClientLogos: true,
    aboutProjectShowcase: true,
    aboutMarqueeGallery: true,
    aboutWhyUs: true,

    // Products Page Sections
    productsHeroBanner: true,
    productsCatalogGrid: true,

    // Gallery Page Sections
    galleryHeroBanner: true,
    galleryProjectShowcase: true,
    galleryPortfolioGrid: true,

    // How We Work / Process Page Sections
    processHeroBanner: true,
    processSteps: true,

    // FAQ Page Sections
    faqHeroBanner: true,
    faqAccordion: true,
    faqContactSection: true,

    // Contact Page Sections
    contactHeroBanner: true,
    contactDirectSection: true,
    contactLocationCards: true,

    // Global Floating Elements
    floatingWhatsAppButton: true
  },

  // SEO Configurations Focused on Bangalore
  seo: {
    home: {
      title: "7Hills Wall Texture (Seven Hills) | Best Stonecrete Plaster Bangalore",
      description: "7Hills Wall Texture (Seven Hills Wall Texture) is Bangalore's premier applicator of authentic stonecrete plaster (8mm-15mm), pebble crete flooring, micro concrete, concrete texture & rustic brickwork. Turnkey supply & apply across Bangalore.",
      keywords: "Seven Hills Wall Texture, 7Hills Wall Texture, 7 Hills Wall Texture, Seven Hills Wall Texture Bangalore, Seven Hills Stonecrete, Stonecrete Plaster Bangalore, Stone Crete Bangalore, Wall Texture Bangalore, Pebble Crete Flooring Bangalore, Concrete Texture Bangalore, Brick Texture Bangalore, Microtopping Bangalore, Balaji Wall Texture alternative Bangalore, Texture Painting Applicators Bangalore"
    },
    about: {
      title: "About Seven Hills Wall Texture | Leading Stonecrete Applicators Bangalore",
      description: "Seven Hills Wall Texture (7Hills) brings 15+ years of architectural excellence, 2700+ completed projects, and 60+ certified master applicators in Bangalore. Specializing in high-durability polymer stone aggregate plasters and turnkey facade solutions.",
      keywords: "About Seven Hills Wall Texture, Seven Hills Wall Texture Bangalore, 7Hills Wall Texture, 7 Hills Wall Texture, Stonecrete Contractors Bangalore, Wall Texture Company Bangalore, Turnkey Plaster Applicators Bangalore, Best Texture Contractors Bengaluru"
    },
    products: {
      title: "Seven Hills Wall Texture Products Bangalore | Price & Technical Specs",
      description: "Explore Seven Hills Wall Texture's complete catalog: Stonecrete Wall Plaster, Anti-Skid Pebble Crete Flooring, Seamless Micro Concrete, 3D Exposed Brick & Granite Granules. View per sq ft specifications, thickness (8-15mm) & coverage.",
      keywords: "Seven Hills Wall Texture Products, 7Hills Products, Stonecrete Plaster Price Bangalore, Stone Crete Wall Plaster Bangalore, Pebble Crete Flooring Price, Micro Concrete Coating Bangalore, Wall Texture Products Bangalore, Seven Hills Catalog"
    },
    gallery: {
      title: "Seven Hills Texture Project Portfolio Bangalore | Finished Projects",
      description: "View real site photographs of luxury villa elevations, boundary walls, commercial plazas, and resort walkways completed with Seven Hills Wall Texture (7Hills) in Bangalore.",
      keywords: "Seven Hills Wall Texture Photos, 7Hills Portfolio, Stonecrete Photos Bangalore, Villa Elevation Texture Photos, Pebble Crete Walkway Images, Concrete Finish Feature Wall Photos Bangalore"
    },
    process: {
      title: "6-Step Stonecrete Process | Seven Hills Quality & Grooving Bangalore",
      description: "Learn how Seven Hills Wall Texture executes flawless texture finishes in Bangalore: Surface wire-combing, mandatory 2m stress-relief V-grooving, polymer stone matrix troweling, washing, curing, and hydrophobic sealer topcoat.",
      keywords: "Seven Hills Wall Texture Process, Stonecrete Application Process Bangalore, Stonecrete Grooving Method, Wall Texture Surface Preparation Bangalore, Turnkey Application Bangalore"
    },
    faq: {
      title: "Stonecrete FAQ Bangalore | Seven Hills Wall Texture Technical Guide",
      description: "Technical answers from Seven Hills Wall Texture: 8mm-15mm thickness guidelines, pedestrian vs vehicular pebblecrete specifications, groove intervals, rain precautions, and Bangalore project timelines.",
      keywords: "Seven Hills Wall Texture FAQ, Stonecrete Thickness FAQ Bangalore, Can Stonecrete Apply in Rain, Stonecrete Grooving Requirements, Pebble Crete Flooring Thickness Bangalore, Wall Texture FAQ"
    },
    contact: {
      title: "Contact Seven Hills Wall Texture Bangalore | Jayanagar Center & Quote",
      description: "Get in touch with Seven Hills Wall Texture (7Hills). Visit our Bangalore Experience Center at Jayanagar 4th T Block or schedule a free site survey & sample presentation. Call +91 9611376688.",
      keywords: "Contact Seven Hills Wall Texture, Seven Hills Wall Texture Bangalore, Wall Texture Jayanagar Bangalore, Stonecrete Quotation Bangalore, Wall Texture Applicators Contact Bengaluru"
    }
  },

  global: {
    companyName: "7Hills Wall Texture",
    shortName: "7HILLS",
    subName: "Wall Texture",
    tagline: "Transforming Walls. Elevating Spaces.",
    description: "Specializing in premium wall textures, Stonecrete finishes, concrete textures, and architectural decorative surface solutions.",
    phone: "9611376688",
    altPhone: "+91 93710 01903",
    email: "7hillswalltexture@gmail.com",
    address: "Jayanagar 4th T Block, Bengaluru, Karnataka, India",
    displayCenterHours: "Monday–Saturday: 10:00 AM–6:00 PM | Sunday: Holiday",
    logoUrl: "/Logo.jpeg",
    whatsappNumber: "919611376688",
    quotePhone: "919611376688",
    whatsappMessage: "Hello 7Hills Wall Texture! I would like to inquire about architectural wall finishes.",
    instagram: "https://www.instagram.com/balaji.walltexture",
    facebook: "https://www.facebook.com/balajiwalltexture2",
    youtube: "https://www.youtube.com/@balajiwalltexture",
    linkedin: "https://www.linkedin.com/company/balaji-wall-texture-llp/"
  },

  heroSlider: [
    {
      id: "slide-1",
      badgeText: "Flagship Architectural Finish",
      title: "Stonecrete Texture",
      highlight: "Wall Plaster & Heavy Duty Flooring",
      subtitle: "Authentic natural stone aggregate coating engineered for exterior facades, villa elevations, boundary walls, and anti-skid plazas.",
      image: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
      primaryBtnText: "Explore Stonecrete",
      primaryBtnLink: "/product/stonecrete-texture"
    },
    {
      id: "slide-2",
      badgeText: "Architect Preferred Facade",
      title: "Rustic Brick Texture",
      highlight: "Exposed 3D Brickwork",
      subtitle: "Authentic 3D exposed brickwork texture providing industrial warmth, rich texture depth, and timeless vintage architectural character.",
      image: "/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg",
      primaryBtnText: "Discover Brick Texture",
      primaryBtnLink: "/product/brick-texture"
    },
    {
      id: "slide-3",
      badgeText: "Modern Minimalist Design",
      title: "Micro Concrete & Microtopping",
      highlight: "Seamless Industrial Sheen",
      subtitle: "Ultra-thin, jointless architectural concrete coating creating sleek industrial-chic feature walls, ceilings, and modern interiors.",
      image: "/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg",
      primaryBtnText: "View Micro Concrete",
      primaryBtnLink: "/product/micro-concrete"
    },
    {
      id: "slide-4",
      badgeText: "Natural Pebble Coating",
      title: "Pebble Crete Aggregate",
      highlight: "Exposed Anti-Slip Surfaces",
      subtitle: "Exposed natural river pebble surface matrix delivering organic texture highlights for pool decks, walkways, courtyards, and wet areas.",
      image: "/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg",
      primaryBtnText: "Explore Pebble Crete",
      primaryBtnLink: "/product/pebble-crete"
    }
  ],

  milestones: [
    { id: 1, number: "500+", label: "Completed Projects", desc: "Villas, Commercial Facades & Public Plazas" },
    { id: 2, number: "15+", label: "Years Experience", desc: "Master Craftsmen & Certified Applicators" },
    { id: 3, number: "100%", label: "Weatherproof", desc: "UV Anti-Fading & Anti-Crack Guarantee" },
    { id: 4, number: "50+", label: "Custom Shades", desc: "Natural Mineral Color Tones & Textures" }
  ],

  elevatingDesign: {
    badge: "Architectural Distinction",
    title: "Elevating Wall & Floor Surface Design",
    subtitle: "Bringing grandeur and permanent structural beauty to raw concrete, brickwork, and plastered walls.",
    paragraph1: "At 7Hills Wall Texture, we bridge the gap between traditional masonry and contemporary architectural finishes. Our specialized aggregate plasters and microtoppings are formulated using high-grade polymers, natural quartz grains, and UV-resistant minerals.",
    paragraph2: "Whether you are designing a high-end luxury villa facade, an anti-skid commercial walkway, or a rustic feature wall, our trained applicator teams execute every project with millimeter precision.",
    points: [
      "Zero Maintenance & Self-Cleaning Sealer Topcoats",
      "Custom Expansion Joint Grooving & Panel Execution",
      "Complete Supply & Apply Turnkey Project Responsibility",
      "Pan-India Project Execution for Large Scale Developments"
    ],
    image1: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%202.jpeg",
    image2: "/images/7hills/Selected%20Concrete%20Texture/C21.jpeg"
  },

  shortIntro: {
    badge: "Short Introduction",
    text: "At 7Hills Wall Texture (Seven Hills Wall Texture), we specialize in creating elegant, durable and distinctive wall finishes that transform spaces. From modern concrete effects to natural stone-inspired finishes, our team delivers quality workmanship with attention to every detail."
  },

  beforeAfter: {
    badge: "Visual Transformation Showcase",
    title: "Before & After Surface Transformations",
    subtitle: "Explore interactive comparisons demonstrating how 7Hills Wall Texture transforms raw unpainted plaster into luxury architectural finishes.",
    beforeLabelCustom: "Before : Base preparation",
    afterLabelCustom: "AFTER: 7Hills Finish",
    items: [
      {
        id: "ba-1",
        title: "Exterior Villa Elevation - Stonecrete Plaster",
        surface: "Raw Grey Cement Plaster → Stonecrete Plaster Finish",
        beforeImage: "/images/7hills/stonecrete-pebble-before.jpg",
        afterImage: "/images/7hills/stonecrete-after.jpg"
      },
      {
        id: "ba-2",
        title: "Feature Entrance Wall - 3D Brickwork Texture",
        surface: "Base Preparation → 3D Rustic Brick Texture",
        beforeImage: "/images/7hills/before-brick%20and%20microtexture.jpg",
        afterImage: "/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg"
      },
      {
        id: "ba-3",
        title: "Resort Walkway - Pebble Crete Anti-Slip Flooring",
        surface: "Raw PCC Concrete Base → Exposed Pebble Aggregate Flooring",
        beforeImage: "/images/7hills/stonecrete-pebble-before.jpg",
        afterImage: "/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg"
      },
      {
        id: "ba-4",
        title: "Modern Facade - Architectural Concrete Microtopping",
        surface: "Base Preparation Wall → Industrial Smooth Microcement",
        beforeImage: "/images/7hills/before-brick%20and%20microtexture.jpg",
        afterImage: "/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg"
      }
    ]
  },

  whyUs: {
    badge: "Why Choose 7Hills",
    title: "Craftsmanship Built To Endure",
    subtitle: "We combine premium raw materials with certified expert application to deliver lifetime surface performance.",
    cards: [
      {
        id: "card-1",
        iconName: "Shield",
        title: "100% Weatherproof & Anti-Fading",
        description: "Formulated with UV-stabilized binder resins that withstand heavy monsoon rains and scorching sun without fading or peeling."
      },
      {
        id: "card-2",
        iconName: "Award",
        title: "Certified Master Applicators",
        description: "We do not sell loose materials to uncertified third parties. Every square foot is applied by our trained in-house craftsmen."
      },
      {
        id: "card-3",
        iconName: "Layers",
        title: "Custom Textures & Color Tones",
        description: "From fine 0.5mm granite granules to heavy 15mm river pebbles, we match custom architectural samples precisely."
      },
      {
        id: "card-4",
        iconName: "Clock",
        title: "Turnkey Project Guarantee",
        description: "Full supply-and-apply commitment with strict adherence to timeline, panel grooving standards, and site safety."
      }
    ]
  },

  products: [
    {
      id: "stonecrete-texture",
      name: "Stonecrete Texture",
      category: "Wall & Floor Plaster",
      tagline: "Authentic Natural Stone Aggregate & Exterior Elevation Plaster",
      description: "7Hills Stonecrete Texture is a high-performance polymer-modified natural stone aggregate coating engineered to replicate the character, texture depth, and structural grandeur of natural stone walls and heavy-duty outdoor flooring.",
      badge: "Flagship Finish",
      mainImage: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
      options: [
        {
          title: "Option 1: Stonecrete Wall-Plaster",
          desc: "Formulated for exterior elevations, boundary walls, entrance arches, and feature facades. Provides 100% weatherproofing and anti-fading color retention.",
          suitableFor: ["Exterior Facades", "Villa Elevations", "Boundary Walls", "Pillars & Columns"]
        },
        {
          title: "Option 2: Stonecrete Flooring",
          desc: "Heavy-duty, anti-skid seamless stone aggregate floor surface designed for outdoor courtyards, resort walkways, and commercial plazas.",
          suitableFor: ["Commercial Plazas", "Pedestrian Walkways", "Outdoor Courtyards", "Driveways & Terraces"]
        }
      ],
      features: [
        "100% Weatherproof & UV Anti-Fading Guarantee",
        "High Structural Adhesion to Plastered & Raw Concrete Surfaces",
        "Available in Custom Natural Mineral Color Tones",
        "Anti-Crack Polymer-Blended Matrix",
        "Supply & Apply Executed by Company-Trained Applicators"
      ],
      specifications: {
        "Application Type": "Supply & Apply",
        "Thickness": "8.0 mm - 15.0 mm",
        "Suitable Surfaces": "Cement Plaster, Concrete, Brickwork, AAC Blocks",
        "Finish Texture": "Aggregate Natural Stone Finish",
        "Durability": "15+ Years Outdoor Endurance",
        "Minimum Order": "3000 Sq. Ft. (Karnataka) / 10000 Sq. Ft. (Pan India)"
      },
      gallery: [
        "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
        "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%202.jpeg",
        "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%203.jpeg",
        "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%204.jpeg",
        "/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_1_HD.webp",
        "/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_2_HD.webp"
      ]
    },
    {
      id: "pebble-crete",
      name: "Pebble Crete",
      category: "Aggregate Flooring & Walls",
      tagline: "Exposed Natural Pebble Aggregate Surface Coating",
      description: "Distinctive exposed pebble coating providing rich organic texture, natural mineral highlights, and exceptional non-slip durability for wet areas, pool decks, and garden walkways.",
      badge: "Popular Outdoor Finish",
      mainImage: "/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg",
      options: [],
      features: [
        "Exposed Natural Rounded Pebble Matrix",
        "Anti-Slip Surface Ideal for Wet Areas & Poolside Decks",
        "Stain Resistant & Easy to Clean",
        "High Impact Strength & Wear Resistance"
      ],
      specifications: {
        "Application Type": "Supply & Apply",
        "Thickness": "15.0 mm - 25.0 mm",
        "Suitable Surfaces": "Concrete Slabs, Pool Decks, Pathway Bases",
        "Finish Texture": "Exposed Pebble Aggregate",
        "Durability": "15+ Years Weatherproof"
      },
      gallery: [
        "/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg",
        "/images/7hills/Selected%20Pebble%20Flooring/ASF3.jpeg",
        "/images/7hills/Selected%20Pebble%20Flooring/ASF4.jpeg",
        "/images/7hills/Pebble%20Stone%20Plaster%20%E2%80%93%20Compound%20%26%20Planter%20Walls%20pending%20for%20more%20pic/PSP3.jpeg"
      ]
    },
    {
      id: "brick-texture",
      name: "Brick Texture",
      category: "Architectural Feature Walls",
      tagline: "Rustic & Exposed 3D Brickwork Architectural Wall Finish",
      description: "Authentic 3D exposed brickwork texture and rustic brick finishes designed to bring industrial warmth, architectural character, and vintage charm to feature walls.",
      badge: "Architect Preferred",
      mainImage: "/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg",
      options: [],
      features: [
        "Realistic 3D Brick Mortar Lines & Tactile Depth",
        "Custom Antique, Terracotta, and Industrial Grey Color Tones",
        "Lightweight Alternative to Heavy Clay Bricks",
        "Indoor & Outdoor Facade Compatibility"
      ],
      specifications: {
        "Application Type": "Supply & Apply",
        "Thickness": "4.0 mm - 6.0 mm",
        "Suitable Surfaces": "Interior Gypsum/Plaster Walls, Exterior Facades",
        "Finish Texture": "Exposed Brickwork Relief",
        "Durability": "Long-Lasting Indoor & Outdoor"
      },
      gallery: [
        "/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg",
        "/images/7hills/Bric%20Texture/Bric%20Texture%202.jpeg",
        "/images/7hills/Bric%20Texture/Bric%20Texture%203.jpeg",
        "/images/7hills/Bric%20Texture/Bric%20Texture%204.jpeg"
      ]
    },
    {
      id: "micro-concrete",
      name: "Micro Concrete Texture",
      category: "Microtopping & Interiors",
      tagline: "Seamless Architectural Microtopping & Concrete Finish",
      description: "Ultra-thin, jointless micro concrete coating providing smooth industrial-chic walls, ceilings, and modern minimalistic interior features.",
      badge: "Interior Chic",
      mainImage: "/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg",
      options: [],
      features: [
        "Seamless Jointless Microtopping Application",
        "Waterproof & Stain Resistant Surface Topcoat",
        "Ultra-Thin High Strength Polymer Composite",
        "Smooth Matte or Satin Industrial Sheen"
      ],
      specifications: {
        "Application Type": "Supply & Apply",
        "Thickness": "2.0 mm - 3.0 mm",
        "Suitable Surfaces": "Plasterboard, Smooth Plaster, Tiles, Concrete",
        "Finish Texture": "Micro Concrete / Microcement",
        "Durability": "High Indoor Longevity"
      },
      gallery: [
        "/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg",
        "/images/7hills/Micro%20Concrete%20Texture%20selected/M2.jpeg"
      ]
    },
    {
      id: "concrete-texture",
      name: "Concrete Texture",
      category: "Facade Microcement",
      tagline: "Architectural Microcement & Exposed Formwork Concrete",
      description: "Create modern architectural concrete finishes and exposed formwork textures for feature walls, commercial building elevations, and contemporary homes.",
      badge: "Modern Architecture",
      mainImage: "/images/7hills/Selected%20Concrete%20Texture/C21.jpeg",
      options: [],
      features: [
        "Authentic Formwork Board-Marked Concrete Look",
        "UV Stabilized Outdoor Weatherproof Matrix",
        "Zero Efflorescence & Moisture Protection",
        "Custom Grey Tone Shades (Light, Medium, Charcoal)"
      ],
      specifications: {
        "Application Type": "Supply & Apply",
        "Thickness": "3.0 mm - 5.0 mm",
        "Suitable Surfaces": "Exterior Plaster Walls, Columns, Boundary Elevations",
        "Finish Texture": "Exposed Concrete Effect",
        "Durability": "15+ Years Weatherproof"
      },
      gallery: [
        "/images/7hills/Selected%20Concrete%20Texture/C21.jpeg",
        "/images/7hills/Selected%20Concrete%20Texture/C22.jpeg",
        "/images/7hills/Selected%20Concrete%20Texture/C23.jpeg"
      ]
    },
    {
      id: "granules-finish",
      name: "Granules Finish",
      category: "Decorative Coating",
      tagline: "Uniform Granule-Based Decorative Aggregate Finish",
      description: "Uniform granule-based finishes adding vibrant visual depth, color harmony, and durable textured protection to residential and commercial walls.",
      badge: "Versatile Finish",
      mainImage: "/images/7hills/Granules_.jpg",
      options: [],
      features: [
        "Uniform Aggregate Granule Spread",
        "High Weather & Scrub Resistance",
        "Wide Spectrum of Color Combinations",
        "Masks Surface Micro-Imperfections"
      ],
      specifications: {
        "Application Type": "Supply & Apply",
        "Thickness": "1.5 mm - 2.5 mm",
        "Suitable Surfaces": "Interior & Exterior Cement Plaster Walls",
        "Finish Texture": "Granular Aggregate Texture",
        "Durability": "10+ Years Endurance"
      },
      gallery: [
        "/images/7hills/Granules_.jpg"
      ]
    }
  ],

  testimonials: [
    {
      id: 1,
      author: "Ar. Vikram R. Mehta",
      role: "Principal Architect, Atelier Design Studio",
      location: "Bengaluru",
      rating: 5,
      comment: "7Hills Wall Texture delivered flawless Stonecrete plaster execution for our luxury villa project in Sadashivanagar. The grooving accuracy and UV color stability are unmatched.",
      projectType: "Luxury Villa Elevation"
    },
    {
      id: 2,
      author: "Suresh Gowda",
      role: "Commercial Developer",
      location: "Mysuru",
      rating: 5,
      comment: "We used Pebble Crete anti-slip flooring across 12,000 sq ft of resort pool decks and walkways. Highly durable, slip-resistant, and aesthetically top class.",
      projectType: "Resort Pool Deck & Walkways"
    },
    {
      id: 3,
      author: "Meera Subramaniam",
      role: "Interior Designer",
      location: "Bengaluru",
      rating: 5,
      comment: "The Micro Concrete texture gave our office lobby feature walls a sleek industrial aesthetic. The applicators were punctual, clean, and highly professional.",
      projectType: "Corporate Office Interior"
    }
  ],

  faqs: [
    {
      id: 1,
      question: "What is the thickness of the Stone Crete Plaster?",
      answer: "Standard Thickness of Stone Crete Plaster is 8mm, 10mm, or 15mm depending on aggregate size. The most common running thickness for wall applications is 8mm.",
      category: "Plaster & Wall"
    },
    {
      id: 2,
      question: "What is the thickness of Stone Crete FLOORING or Pebble Stone FLOORING?",
      answer: "For Pedestrian Walkways: 15mm. For Light Vehicle Traffic: 20mm or 25mm as per requirements. For Heavy Vehicle Traffic: Stone Crete / Pebble Stone flooring is not advisable.",
      category: "Flooring"
    },
    {
      id: 3,
      question: "Do we need expansion joint Grooves?",
      answer: "Yes, expansion joint grooves are mandatory after every 2 meters. The total area of each panel should not exceed 36 to 40 square feet per panel, whether vertical or horizontal.",
      category: "Technical & Application"
    },
    {
      id: 4,
      question: "How are the grooves created on the surface?",
      answer: "You do not have to create the grooves yourself. Our specialized application team will perform precise grooving according to technical specifications.",
      category: "Technical & Application"
    },
    {
      id: 5,
      question: "How many square feet can be completed in a single day?",
      answer: "Our professional application team can execute approximately 200 Square Feet per single working day per team.",
      category: "Technical & Application"
    },
    {
      id: 6,
      question: "Can Stonecrete or texture plaster be applied during rain?",
      answer: "No. Application work can only resume after rain stops to ensure proper curing, adhesion, and surface finish.",
      category: "Technical & Application"
    },
    {
      id: 7,
      question: "Can we purchase only the raw material and apply it ourselves?",
      answer: "No. To guarantee structural bonding, aesthetic quality, and product warranty, only authorized and trained applicators are certified to apply our products.",
      category: "Ordering & Supply"
    },
    {
      id: 8,
      question: "What surface preparation is required for Stone Crete Plaster?",
      answer: "For proper bonding of Stone Crete Plaster, the base plaster surface must be rough, marked by combing with wavy lines using a wire brush or nail comb. The base must be hard and properly cured for a minimum of 5 to 6 days.",
      category: "Plaster & Wall"
    },
    {
      id: 9,
      question: "What surface preparation is required for Stone Crete or Pebble Stone FLOORING?",
      answer: "For proper bonding of Stone Crete or Pebble Stone flooring, it requires a levelled PCC (Plain Cement Concrete) flooring base marked by combing the surface with wavy lines using a wire brush or nail comb.",
      category: "Flooring"
    },
    {
      id: 10,
      question: "Will the rough texture surface attract dust over time?",
      answer: "Application of 7Hills Wall Texture sealer topcoat minimizes dust accumulation, makes the surface hydrophobic, and enables easy water cleaning.",
      category: "Durability & Care"
    },
    {
      id: 11,
      question: "What is the minimum order quantity (MOQ)?",
      answer: "For projects within Karnataka: Minimum order quantity is 3,000 Square Feet. For projects in other states across India: Minimum order quantity is 10,000 Square Feet.",
      category: "Ordering & Supply"
    },
    {
      id: 12,
      question: "What is the standard lead time for project execution?",
      answer: "Standard lead time is a minimum of 2 weeks following the receipt of the advance payment.",
      category: "Ordering & Supply"
    },
    {
      id: 13,
      question: "Do you undertake pan-India projects outside Karnataka?",
      answer: "Yes, we execute projects pan-India provided the total project work quantity meets the minimum threshold of 10,000 Square Feet.",
      category: "Ordering & Supply"
    },
    {
      id: 14,
      question: "Where can we see physical texture samples?",
      answer: "You can visit our Bangalore Experience Center with a prior appointment. For outstation clients, we provide soft copies and physical sample boxes upon request (nominal sample fee applies).",
      category: "Ordering & Supply"
    },
    {
      id: 15,
      question: "What is the expected lifespan of Stonecrete & texture finishes?",
      answer: "It is a permanent architectural finish designed to endure weather and UV exposure for decades. Periodic maintenance or topcoat re-sealing may be done after several years to refresh surface sheen.",
      category: "Durability & Care"
    }
  ],

  processSteps: [
    {
      stepNumber: "01",
      title: "Site Inspection & Surface Prep",
      description: "Our technical team evaluates the base plaster or PCC floor slab, checking moisture content and applying wire-comb roughing."
    },
    {
      stepNumber: "02",
      title: "Panel Grooving & Masking",
      description: "Precise expansion joint grooves (every 2 meters / 36-40 sq. ft.) are marked and set to prevent structural stress cracks."
    },
    {
      stepNumber: "03",
      title: "Polymer Matrix Application",
      description: "Trained master applicators apply the polymer-modified stone/pebble aggregate matrix with trowel precision."
    },
    {
      stepNumber: "04",
      title: "Washing, Curing & Sealer Topcoat",
      description: "Surface is washed to expose natural aggregate facets, cured for optimal strength, and sealed with anti-dust protective coating."
    }
  ],

  galleryItems: [
    {
      id: 1,
      title: "Stonecrete Villa Elevation Facade",
      category: "Stonecrete Plaster",
      image: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
      description: "Natural stone aggregate wall plaster applied on luxury residential elevation in Sadashivanagar, Bengaluru."
    },
    {
      id: 2,
      title: "3D Rustic Brickwork Feature Wall",
      category: "Brick Texture",
      image: "/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg",
      description: "Exposed 3D rustic brick texture with mortar line detailing for cafe entrance facade."
    },
    {
      id: 3,
      title: "Pebble Crete Poolside Deck Flooring",
      category: "Pebble Crete",
      image: "/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg",
      description: "Exposed natural river pebble aggregate coating with anti-slip finish around outdoor swimming pool deck."
    },
    {
      id: 4,
      title: "Architectural Micro Concrete Interior Wall",
      category: "Micro Concrete",
      image: "/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg",
      description: "Seamless jointless microtopping finish for modern corporate reception wall."
    },
    {
      id: 5,
      title: "Board-Marked Concrete Elevation",
      category: "Concrete Texture",
      image: "/images/7hills/Selected%20Concrete%20Texture/C21.jpeg",
      description: "Exposed formwork concrete microcement texture for commercial complex boundary facade."
    },
    {
      id: 6,
      title: "Decorative Granules Wall Finish",
      category: "Granules Finish",
      image: "/images/7hills/Granules_.jpg",
      description: "Uniform granule-based decorative aggregate coating for interior feature accent."
    }
  ],

  aboutPage: {
    heroTitle: "Crafting Architectural Surfaces With Permanent Elegance",
    heroSubtitle: "Over 15 years of leadership in polymer stone aggregate plasters, exposed pebble flooring, and modern microcement textures.",
    storyTitle: "Our Story & Engineering Philosophy",
    storyParagraph1: "Founded with a vision to revolutionize exterior wall and floor finishes, Seven Hills Wall Texture (operating as 7Hills Wall Texture) brings world-class materials and skilled craftsmanship to architectural projects across Bangalore and South India.",
    storyParagraph2: "We specialize in natural stone aggregates, exposed river pebble matrices, micro concrete, and 3D brick textures. By taking full supply-and-apply turnkey responsibility, we guarantee uncompromised quality, structural longevity, and anti-fading color beauty.",
    missionTitle: "Our Mission",
    missionDesc: "To transform standard plastered structures into lasting architectural masterpieces using eco-friendly, weather-tested stone and concrete finishes.",
    visionTitle: "Our Vision",
    visionDesc: "To be India's premier choice for architects, developers, and homeowners seeking high-performance decorative surface finishes.",
    image: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%202.jpeg",
    clientLogosTitle: "Trusted by Leading Architects, Builders & Developers",
    clientLogosSubtitle: "Partnering with India's premier architectural firms and developers on landmark projects.",
    clientLogos: [
      { id: 1, name: "Sobha Developers", logo: "/Logo.jpeg" },
      { id: 2, name: "Prestige Group", logo: "/Logo.jpeg" },
      { id: 3, name: "Brigade Group", logo: "/Logo.jpeg" },
      { id: 4, name: "Total Environment", logo: "/Logo.jpeg" },
      { id: 5, name: "Puravankara", logo: "/Logo.jpeg" },
      { id: 6, name: "Godrej Properties", logo: "/Logo.jpeg" },
      { id: 7, name: "Salarpuria Sattva", logo: "/Logo.jpeg" },
      { id: 8, name: "Bhartiya City", logo: "/Logo.jpeg" }
    ],
    showcaseTitle: "Featured Client Projects & Landmark Executions",
    showcaseSubtitle: "Explore prominent commercial, residential, and institutional landmarks finished with 7Hills textures.",
    projectShowcases: [
      {
        id: "proj-1",
        title: "Prestige Golfshire Luxury Villa",
        client: "Prestige Group",
        clientLogo: "/Logo.jpeg",
        category: "Stonecrete Plaster",
        location: "Nandi Hills, Bengaluru",
        image: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
        description: "Complete exterior elevation with authentic polymer stonecrete plaster with custom anti-crack expansion V-grooves."
      },
      {
        id: "proj-2",
        title: "Sobha Palm Court Facade",
        client: "Sobha Developers",
        clientLogo: "/Logo.jpeg",
        category: "Rustic Brick Texture",
        location: "Yelahanka, Bengaluru",
        image: "/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg",
        description: "3D exposed rustic brick texture finish on facade entrance portals and courtyard boundary partitions."
      },
      {
        id: "proj-3",
        title: "Total Environment Living Spaces",
        client: "Total Environment",
        clientLogo: "/Logo.jpeg",
        category: "Exposed Pebble Crete",
        location: "Whitefield, Bengaluru",
        image: "/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg",
        description: "Anti-skid exposed natural river pebble crete walkway flooring surrounding courtyard pools and terraces."
      },
      {
        id: "proj-4",
        title: "Brigade Tech Gardens Atrium",
        client: "Brigade Group",
        clientLogo: "/Logo.jpeg",
        category: "Micro Concrete",
        location: "Brookefield, Bengaluru",
        image: "/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg",
        description: "Seamless jointless architectural microtopping on modern double-height interior reception accent walls."
      }
    ]
  },

  contactPage: {
    heroTitle: "Get In Touch With Our Surface Experts",
    heroSubtitle: "Visit our Bangalore Experience Center or request a custom site estimate and texture sample kit.",
    experienceCenterTitle: "Bangalore Display & Experience Center",
    experienceCenterAddress: "Jayanagar 4th T Block, Bengaluru, Karnataka, India",
    experienceCenterHours: "Monday–Saturday: 10:00 AM–6:00 PM | Sunday: Closed",
    experienceCenterPhones: "+91 9611376688 | +91 93710 01903",
    experienceCenterEmail: "7hillswalltexture@gmail.com"
  }
};
