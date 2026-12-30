/* ==========================================================================
   Ameera Guest House — Site Configuration & Interactive Behavior
   ========================================================================== */

const SITE_CONFIG = {
  guesthouseName: 'Ameera Guest House',
  location: 'K. Dhilaasa, Dhiffushi 08030, North Malé Atoll, Maldives',
  email: 'ameerasales@gmail.com',
  // Optional: paste a Formspree or Web3Forms endpoint URL to email inquiries automatically in the background
  formEndpoint: '',
  // Official WhatsApp & Phone numbers
  whatsappNumber: '9607927596',
  whatsappDisplay: '+960 792 7596',
  secondaryPhone: '+960 781 7596',
  instagramUrl: 'https://www.instagram.com/ameeramaldives',
  toursInstagramUrl: 'https://www.instagram.com/ameeratours',
  facebookUrl: 'https://www.facebook.com/ameeramaldives/',
  tripadvisorUrl: 'https://www.tripadvisor.com/Hotel_Review-g6855151-d11435509-Reviews-Ameera_Maldives-Dhiffushi_Island.html',
  islandGuideUrl: 'https://ameerabrochure.my.canva.site/dhiffushi-island-guide',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Ameera%20Maldives%2C%20Dhilaasa%2C%20K%2C%20Dhiffushi%2008030%2C%20Maldives',

  // On-demand speedboat transfer (Velana Airport MLE <-> Dhiffushi) — $35 USD one-way
  sharedSpeedboatRoundTripPerGuest: 70, // $35 USD each way per person

  // Meal plans offered at Ameera Guest House (room rates quoted on request)
  mealPlans: {
    ro: {
      code: 'RO',
      label: 'Room Only',
      note: 'Accommodation only — ideal for exploring Dhiffushi’s local cafés and restaurants.'
    },
    bb: {
      code: 'B&B',
      label: 'Bed & Breakfast',
      note: 'Includes daily breakfast at Ameera Restaurant (open daily 7:00 AM – 10:00 PM).'
    },
    hb: {
      code: 'HB',
      label: 'Half Board',
      note: 'Includes daily breakfast and dinner at Ameera Restaurant (open daily 7:00 AM – 10:00 PM).'
    },
    fb: {
      code: 'FB',
      label: 'Full Board',
      note: 'Includes daily breakfast, lunch and dinner at Ameera Restaurant (open daily 7:00 AM – 10:00 PM).'
    }
  },

  // Unified room profile (10 Superior Double Rooms total — rates quoted directly on request)
  rooms: {
    'superior-double': {
      name: 'Superior Double Room',
      meta: '10 Rooms Total · Up to 3 Guests (4 w/ 2 Bunk Beds on Request) · Balcony on Request',
      image: 'assets/images/room-superior-wide.jpg',
      imageAlt: 'Handcrafted wooden Superior Double Room at Ameera Guest House with thatched ceiling and cozy daybed',
      gallery: [
        { src: 'assets/images/room-superior-wide.jpg', alt: 'Superior Double Room wide view with thatched ceiling and daybed' },
        { src: 'assets/images/room-superior-bed.jpg', alt: 'Handcrafted wooden bed and cozy tropical room lighting' },
        { src: 'assets/images/instagram/ameera-room-bright.jpg', alt: 'Bright Superior Double Room with vaulted woven ceiling and daybed' },
        { src: 'assets/images/instagram/ameera-courtyard-doors.jpg', alt: 'Shaded tropical garden courtyard and teak room doors' },
        { src: 'assets/images/room-balcony.jpg', alt: 'Private first-floor balcony available on request subject to availability' },
        { src: 'assets/images/room-amenities.jpg', alt: 'In-room teak wardrobe, TV, safe, minibar, and coffee station' },
        { src: 'assets/images/room-bathroom.jpg', alt: 'En-suite bathroom with handcrafted wood mirror and fresh towels' }
      ],
      description:
        'All 10 rooms at Ameera Guest House are handcrafted tropical-style Superior Double Rooms with thatched ceiling charm and cozy décor. Each room sleeps up to 3 guests standard, or up to 4 guests on request with 2 bunk beds. A limited number of first-floor rooms feature a private balcony and can be requested in your inquiry subject to availability.',
      amenities: [
        '10 Handcrafted Superior Double Rooms',
        'Standard Occupancy: Up to 3 Guests (4 w/ 2 Bunk Beds on Request)',
        'Air Conditioning, Ceiling Fan & Universal Sockets',
        'Private Balcony Available on Request (Subject to Availability)',
        'Unlimited Drinking Water Free of Charge',
        'Free Snorkeling Equipment During Your Stay',
        'Free Bath & Beach Towels, Hair Dryer, Soap & Shampoo',
        'Flat-Screen TV, Mini Bar, Tea/Coffee, Safe & Free Wi-Fi'
      ]
    }
  },

  excursions: [
    // Snorkel Adventures (8)
    {
      id: 'snorkelling-turtles',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: 'Turtle Adventure',
      destination: 'Turtle Reef',
      duration: '1–2 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Capture unforgettable moments swimming with sea turtles while exploring colorful tropical fish and coral reef.',
      image: 'assets/images/excursions/snorkelling-turtles.jpg',
      imageAlt: 'Sea turtle swimming over colorful coral reef fish in clear Maldives waters'
    },
    {
      id: 'snorkelling-stingrays',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: 'Sting Ray Adventure',
      destination: 'Turtle Reef',
      duration: '1–2 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Snorkel across clear shallow reef waters to encounter graceful stingrays alongside colorful tropical fish.',
      image: 'assets/images/excursions/snorkelling-stingrays.jpg',
      imageAlt: 'Two stingrays gliding beneath the clear sunlit surface alongside schooling reef fish'
    },
    {
      id: 'snorkelling-sharks',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: 'Shark Adventure',
      destination: 'Champagiri',
      duration: '3 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM or 2:00 PM',
      description: 'Create lifelong memories swimming alongside beautiful and gentle nurse sharks in clear atoll water.',
      image: 'assets/images/excursions/snorkelling-sharks.jpg',
      imageAlt: 'Swimmer gliding peacefully alongside gentle nurse sharks in turquoise water'
    },
    {
      id: 'two-point-snorkelling',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: '2 Point Snorkelling',
      destination: 'Turtle Reef & Fish Point',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Explore two vibrant reef spots—swimming alongside sea turtles, colorful reef fish, and coral gardens.',
      image: 'assets/images/excursions/two-point-snorkelling.jpg',
      imageAlt: 'Vibrant hard coral garden teeming with colorful orange anthias and butterflyfish'
    },
    {
      id: 'snorkelling-manta',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: 'Manta Adventure',
      destination: 'Dhiya Adi / Dhiffushi Lagoon',
      duration: '2.5 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Head out across North Malé manta cleaning channels and lagoon reef points for an unforgettable drift snorkel.',
      image: 'assets/images/excursions/snorkelling-manta.jpg',
      imageAlt: 'Manta ray gliding effortlessly through turquoise Maldives reef waters'
    },
    {
      id: 'swimming-dolphin',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: 'Swimming with Dolphins',
      destination: 'Dhiffushi Lagoon',
      duration: '1–2 hrs',
      transfer: 'By speedboat',
      idealTime: 'Daytime',
      description: 'Venture into the outer lagoon channel by speedboat for a chance to swim near wild pods of dolphins.',
      image: 'assets/images/excursions/swimming-dolphin.jpg',
      imageAlt: 'Snorkeler swimming alongside wild spinner dolphins in deep blue water'
    },
    {
      id: 'live-coral-garden',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: 'Coral Adventure',
      destination: 'Coral Garden',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Enjoy the vibrant colors of one of the finest coral gardens and reef snorkel spots in the Maldives.',
      image: 'assets/images/excursions/live-coral-garden.jpg',
      imageAlt: 'Freediver gliding down a sunlit coral reef wall surrounded by orange reef fish'
    },
    {
      id: 'whale-shark',
      category: 'snorkelling',
      categoryLabel: 'Snorkel Adventures',
      title: 'Whale Shark Adventure',
      destination: 'South Ari Atoll',
      duration: 'Full day until 5:00 PM',
      transfer: 'By speedboat',
      idealTime: '6:30 AM',
      description: 'A dream full-day expedition to South Ari Atoll for the chance to swim alongside majestic whale sharks.',
      image: 'assets/images/excursions/whale-shark.jpg',
      imageAlt: 'Whale shark gliding through clear blue Maldives waters with sun rays'
    },

    // Sandbank & Dining (14)
    {
      id: 'relaxing-sandbank',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Relaxing at Sandbank',
      destination: 'Dhiffushi Sandbank',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Unwind on a powder-white sandbank surrounded by crystal-clear shallow turquoise lagoon water.',
      image: 'assets/images/excursions/relaxing-sandbank.jpg',
      imageAlt: 'Secluded white-sand Maldives sandbank surrounded by calm turquoise water'
    },
    {
      id: 'sandbank-breakfast',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Sandbank Breakfast',
      destination: 'Dhiffushi Sandbank',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Start the morning with a shaded table setup and breakfast served right on Dhiffushi Sandbank.',
      image: 'assets/images/excursions/sandbank-breakfast.jpg',
      imageAlt: 'Shaded dining table and umbrella set on a tranquil white-sand Maldives sandbank'
    },
    {
      id: 'sandbank-lunch',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Sandbank Lunch',
      destination: 'Dhiffushi Sandbank',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '12:00 PM',
      description: 'Enjoy a midday island lunch beneath a beach umbrella on our white-sand sandbank.',
      image: 'assets/images/excursions/sandbank-lunch.jpg',
      imageAlt: 'Guest enjoying a shaded lunch table under a beige umbrella along the turquoise sandbank shore'
    },
    {
      id: 'sandbank-lunch-bbq',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Sandbank Lunch BBQ',
      destination: 'Dhiffushi Sandbank',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '12:00 PM',
      description: 'Freshly grilled island BBQ lunch served on cushioned sandbank seating overlooking the lagoon.',
      image: 'assets/images/excursions/sandbank-lunch-bbq.jpg',
      imageAlt: 'Guests relaxing on white sandbank cushions under an umbrella with waiter service'
    },
    {
      id: 'jetski-sandbank',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Jetski Sandbank',
      destination: 'Dhiffushi Sandbank',
      duration: '30 min',
      idealTime: 'Daytime',
      description: 'Zip across the turquoise water by jetski straight to Dhiffushi’s white-sand sandbank.',
      image: 'assets/images/excursions/jetski-sandbank.jpg',
      imageAlt: 'Jetskis anchored along a pristine white-sand Maldives sandbank'
    },
    {
      id: 'sandbank-dinner-bbq',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Sandbank Dinner BBQ',
      destination: 'Dhiffushi Sandbank',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '5:30 PM',
      description: 'Candlelit sunset BBQ feast prepared for an unforgettable evening on the sandbank.',
      image: 'assets/images/excursions/sandbank-dinner-bbq.jpg',
      imageAlt: 'Romantic candlelit BBQ dinner for two on a Maldives sandbank at sunset'
    },
    {
      id: 'beach-lunch',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Beach Lunch',
      destination: 'Dhiffushi Beach',
      duration: '1–2 hrs',
      idealTime: '12:00 PM',
      description: 'Barefoot beachfront table setup beneath the palms for a relaxed midday meal.',
      image: 'assets/images/excursions/beach-lunch.jpg',
      imageAlt: 'Beachfront wooden table dressed with fresh lunch dishes beneath coconut palms'
    },
    {
      id: 'beach-lunch-bbq',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Beach Lunch Live BBQ',
      destination: 'Dhiffushi Beach',
      duration: '1–2 hrs',
      idealTime: '12:00 PM',
      description: 'Flame-grilled live beach BBQ lunch prepared fresh by the water’s edge.',
      image: 'assets/images/excursions/beach-lunch-bbq.jpg',
      imageAlt: 'Live beach grill cooking fresh island skewers by the ocean'
    },
    {
      id: 'beach-dinner',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Beach Dinner',
      destination: 'Dhiffushi Beach',
      duration: '1–2 hrs',
      idealTime: '6:30 PM',
      description: 'Twilight dinner table dressed with warm lanterns along Dhiffushi Beach.',
      image: 'assets/images/excursions/beach-dinner.jpg',
      imageAlt: 'Lantern-lit dinner table on the beach with golden sunset reflections'
    },
    {
      id: 'beach-dinner-bbq',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Beach Dinner Live BBQ',
      destination: 'Dhiffushi Beach',
      duration: '1–2 hrs',
      idealTime: '6:30 PM',
      description: 'Private candlelit canopy and live grilled BBQ dinner on Dhiffushi Beach.',
      image: 'assets/images/excursions/beach-dinner-bbq.jpg',
      imageAlt: 'Private draped canopy with glowing beach lanterns for live BBQ dinner'
    },
    {
      id: 'bonfire-beach',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Bonfire at the Beach',
      destination: 'Dhiffushi Beach',
      duration: '2–3 hrs',
      idealTime: '8:00 PM',
      description: 'Cozy evening beach bonfire under the Maldivian stars to unwind with friends and family.',
      image: 'assets/images/excursions/bonfire-beach.jpg',
      imageAlt: 'Crackling evening beach bonfire sending glowing sparks into the dusk sky'
    },
    {
      id: 'floating-breakfast-continental',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Floating Breakfast Continental',
      destination: 'Dhiffushi',
      duration: '1–2 hrs',
      idealTime: '8:00 AM',
      description: 'Continental morning spread served in a woven floating tray right in Dhiffushi’s calm shallows.',
      image: 'assets/images/excursions/floating-breakfast-continental.jpg',
      imageAlt: 'Fresh pineapple, papaya, coconut, and berries arranged on a wooden board beside turquoise pool water'
    },
    {
      id: 'floating-breakfast-tropical',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Floating Breakfast Tropical',
      destination: 'Dhiffushi',
      duration: '1–2 hrs',
      idealTime: '8:00 AM',
      description: 'Fresh tropical fruits, island bites, and morning refreshments served on a floating breakfast tray.',
      image: 'assets/images/excursions/floating-breakfast-tropical.jpg',
      imageAlt: 'Sunlit spread of ripe papaya, fresh citrus, pears, and strawberries on striped linen'
    },
    {
      id: 'floating-lunch',
      category: 'sandbank-dining',
      categoryLabel: 'Sandbank & Dining',
      title: 'Floating Lunch',
      destination: 'Dhiffushi',
      duration: '1–2 hrs',
      idealTime: '12:00 PM',
      description: 'A shaded shallow-water lunch setup right inside the turquoise Dhiffushi lagoon.',
      image: 'assets/images/excursions/floating-lunch.jpg',
      imageAlt: 'Shallow lagoon lunch table with blue umbrella in clear Dhiffushi waters'
    },

    // Island Life & Cruises (10)
    {
      id: 'island-hopping-2',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Island Hopping (2 Islands)',
      destination: 'Thulusdhoo & Asdhoo',
      duration: 'Full day until 5:00 PM',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Discover two contrasting Kaafu Atoll islands—Thulusdhoo and Asdhoo—in one full-day tour.',
      image: 'assets/images/excursions/island-hopping-2.jpg',
      imageAlt: 'Aerial view of Maldives islands ringed by glowing turquoise coral reefs in deep blue ocean'
    },
    {
      id: 'island-hopping-3',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Island Hopping (3 Islands)',
      destination: 'Thulusdhoo, Huraa & Asdhoo',
      duration: 'Full day until 5:00 PM',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Full-day North Malé island hopping itinerary visiting Thulusdhoo, Huraa, and Asdhoo.',
      image: 'assets/images/excursions/island-hopping-3.jpg',
      imageAlt: 'Speedboat cruising past tropical Maldives islands and turquoise lagoon water villas'
    },
    {
      id: 'picnic-island-full',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Picnic Island (Full Day)',
      destination: 'Asdhoo Sun Island',
      duration: 'Full day until 5:00 PM',
      transfer: 'By speedboat',
      idealTime: '9:00 AM',
      description: 'Spend a full sunlit day soaking up island life on Asdhoo Sun Island.',
      image: 'assets/images/excursions/picnic-island-full.jpg',
      imageAlt: 'Aerial view of a wide white-sand beach tip and lush tropical picnic island surrounded by reefs'
    },
    {
      id: 'picnic-island-half',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Picnic Island (Half Day)',
      destination: 'Asdhoo Sun Island',
      duration: '4 hrs',
      transfer: 'By speedboat',
      idealTime: '8:00 AM – 12:00 PM',
      description: 'Morning getaway to Asdhoo Sun Island for tranquil beaches, swimming, and island exploration.',
      image: 'assets/images/excursions/picnic-island-half.jpg',
      imageAlt: 'Top-down aerial view of an emerald green picnic island ringed by turquoise shallows'
    },
    {
      id: 'overnight-picnic-island',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Overnight Picnic Island',
      destination: 'Asdhoo Sun Island',
      duration: 'Overnight',
      transfer: 'By speedboat',
      idealTime: '5:00 PM – 7:00 AM',
      description: 'Sleep beneath the stars on an overnight beachfront camping escape at Asdhoo Sun Island.',
      image: 'assets/images/excursions/overnight-picnic-island.jpg',
      imageAlt: 'Beachfront overnight island tents lined along golden sunset sands'
    },
    {
      id: 'day-fishing',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Day Fishing',
      destination: 'Dhiffushi Reef',
      duration: '2 hrs',
      transfer: 'By speedboat / dhoni',
      idealTime: '9:00 AM',
      description: 'Morning reef fishing excursion along Dhiffushi’s productive coral ledges.',
      image: 'assets/images/excursions/day-fishing.jpg',
      imageAlt: 'Angler reeling in a fishing rod over sparkling open daytime ocean water'
    },
    {
      id: 'night-fishing',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Night Fishing (Sunset)',
      destination: 'Dhiffushi Outer Reef',
      duration: '2 hrs',
      transfer: 'By speedboat',
      idealTime: '5:00 PM',
      description: 'Traditional sunset-to-dusk hand-line fishing trip along Dhiffushi’s outer reef.',
      image: 'assets/images/excursions/night-fishing.jpg',
      imageAlt: 'Silhouette of a fisherman casting a line from a boat against a golden sunset ocean'
    },
    {
      id: 'glamping-shell-island',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Glamping on Shell Island',
      destination: 'Shell Island',
      duration: 'Overnight',
      transfer: 'By speedboat',
      idealTime: '5:00 PM – 7:00 AM',
      description: 'Luxury beachfront canopy glamping overnight on Shell Island surrounded by lantern light.',
      image: 'assets/images/excursions/glamping-shell-island.jpg',
      imageAlt: 'Canopy bed glamping setup with glowing evening lights on Shell Island sandbank'
    },
    {
      id: 'dolphin-cruising',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Dolphin Cruising',
      destination: 'Dhiffushi Lagoon',
      duration: '1–2 hrs',
      transfer: 'By speedboat',
      idealTime: '5:00 PM',
      description: 'Late-afternoon boat cruise across the lagoon to watch wild dolphins glide beside the bow.',
      image: 'assets/images/excursions/dolphin-cruising.jpg',
      imageAlt: 'Pod of wild spinner dolphins gliding through sunlit turquoise ocean water'
    },
    {
      id: 'morning-trolling',
      category: 'cruising-islands',
      categoryLabel: 'Island Life & Cruises',
      title: 'Morning Trolling',
      destination: 'Dhiffushi Outer Reef',
      duration: '2–3 hrs',
      transfer: 'By speedboat / dhoni',
      idealTime: '5:30 AM',
      description: 'Early-sunrise big-game trolling across the outer atoll channel for pelagic sport fish.',
      image: 'assets/images/excursions/morning-trolling.jpg',
      imageAlt: 'Trolling rods rigged off the stern into a glowing sunrise wake'
    },

    // Water Activities (8)
    {
      id: 'jetski-fun-ride',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      title: 'Jetski Fun Ride',
      destination: 'Dhiffushi Lagoon',
      duration: '30 min',
      idealTime: 'Daytime',
      description: 'High-energy 30-minute jetski ride across the wide, open turquoise Dhiffushi lagoon.',
      image: 'assets/images/excursions/jetski-fun-ride.jpg',
      imageAlt: 'Rider cruising on a white jetski along shallow crystal water beside a palm-lined Maldives beach'
    },
    {
      id: 'jetski-dolphin',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      title: 'Jetski Dolphin',
      destination: 'Dhiffushi Lagoon',
      duration: '30 min',
      idealTime: 'Daytime',
      description: 'Guided 30-minute jetski excursion cruising out to spot dolphins in the lagoon.',
      image: 'assets/images/excursions/jetski-dolphin.jpg',
      imageAlt: 'Pods of dolphins leaping beside a jetski in clear blue Maldives waters'
    },
    {
      id: 'jetski-tour',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      title: 'Jetski Tour',
      destination: 'Dhiffushi Lagoon, Sandbank, Outer Reef & Dolphin',
      duration: '1 hr',
      idealTime: 'Daytime',
      description: 'Complete 1-hour guided jetski adventure covering lagoon, sandbank, outer reef, and dolphin waters.',
      image: 'assets/images/excursions/jetski-tour.jpg',
      imageAlt: 'Rider carving across vivid turquoise lagoon water on a yellow and white jetski'
    },
    {
      id: 'banana-rides',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      title: 'Banana Rides',
      destination: 'Dhiffushi Lagoon',
      duration: '20 min',
      idealTime: 'Daytime',
      description: 'Fun group towable banana boat ride across the calm Dhiffushi lagoon.',
      image: 'assets/images/excursions/banana-rides.jpg',
      imageAlt: 'Group riding a yellow towable banana boat across sparkling turquoise waves off a palm beach'
    },
    {
      id: 'funtube',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      title: 'Funtube',
      destination: 'Dhiffushi Lagoon',
      duration: '20 min',
      idealTime: 'Daytime',
      description: 'Exciting 20-minute inflatable funtube ride skimming across turquoise lagoon water.',
      image: 'assets/images/excursions/funtube.jpg',
      imageAlt: 'Laughing guests holding on during an inflatable funtube ride over sea spray'
    },
    {
      id: 'kayaking',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      title: 'Kayaking',
      destination: 'Dhiffushi Lagoon',
      duration: '1 hr',
      idealTime: 'Daytime',
      description: 'Paddle at your own pace across crystal-clear shallow water along Dhiffushi’s shore.',
      image: 'assets/images/excursions/kayaking.jpg',
      imageAlt: 'Couple paddling a bright green kayak across glowing shallow turquoise lagoon water'
    },
    {
      id: 'paddle-boarding',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      title: 'Paddle Boarding',
      destination: 'Dhiffushi Lagoon',
      duration: '1 hr',
      idealTime: 'Daytime',
      description: 'Stand-up paddleboarding session over calm emerald shallows under tropical skies.',
      image: 'assets/images/excursions/paddle-boarding.jpg',
      imageAlt: 'Split-level view of a stand-up paddleboarder gliding above clear blue ocean water'
    },
    {
      id: 'scuba-diving',
      category: 'watersports',
      categoryLabel: 'Water Activities',
      operator: 'Operated by a 3rd party',
      title: 'Scuba Diving',
      destination: 'Dive sites nearby Dhiffushi',
      duration: '2 hrs',
      transfer: 'By speedboat / dhoni',
      idealTime: '9:00 AM',
      description: 'Discover rich North Malé reef walls and channels at nearby dive sites around Dhiffushi.',
      image: 'assets/images/excursions/scuba-diving.jpg',
      imageAlt: 'Scuba diver swimming above a coral reef under dramatic sunlit rays and rising bubbles'
    },

    // Island Weddings (4)
    {
      id: 'wedding-beach',
      category: 'weddings',
      categoryLabel: 'Island Weddings',
      title: 'Wedding on the Beach',
      destination: 'Dhiffushi Beach',
      duration: '3 hrs',
      idealTime: '4:00 PM',
      description: 'Intimate tropical floral arch ceremony set directly on Dhiffushi Beach at golden hour.',
      image: 'assets/images/excursions/wedding-beach.jpg',
      imageAlt: 'Bamboo seating with peach sashes facing a draped white floral wedding arch on a sunlit beach'
    },
    {
      id: 'wedding-sandbank',
      category: 'weddings',
      categoryLabel: 'Island Weddings',
      title: 'Wedding on the Sandbank',
      destination: 'Dhiffushi Sandbank',
      duration: '3 hrs',
      transfer: 'By speedboat',
      idealTime: '3:00 PM',
      description: 'Private vow renewal or symbolic ceremony framed by ocean horizon on a secluded sandbank.',
      image: 'assets/images/excursions/wedding-sandbank.jpg',
      imageAlt: 'White aisle lined with pink floral arrangements leading to a beachfront wedding arch beside turquoise water'
    },
    {
      id: 'wedding-picnic-island',
      category: 'weddings',
      categoryLabel: 'Island Weddings',
      title: 'Wedding Picnic Island',
      destination: 'Asdu Sun Island',
      duration: '3 hrs',
      transfer: 'By speedboat',
      idealTime: '4:00 PM',
      description: 'Traditional Maldivian Bodu Beru celebration and beach wedding setup on Asdu Sun Island.',
      image: 'assets/images/excursions/wedding-picnic-island.jpg',
      imageAlt: 'Bride walking barefoot in gentle ocean waves in an embroidered white beach wedding gown'
    },
    {
      id: 'wedding-all-inclusive',
      category: 'weddings',
      categoryLabel: 'Island Weddings',
      title: 'Wedding All Inclusive',
      destination: 'Asdu Sun Island',
      duration: '4 hrs',
      transfer: 'By speedboat',
      idealTime: '4:00 PM – 8:00 PM',
      description: 'Includes full wedding ceremony on Asdu Sun Island, photo shoot with drone, and romantic candlelight beach dinner.',
      image: 'assets/images/excursions/wedding-all-inclusive.jpg',
      imageAlt: 'Beachfront wedding arch draped in blue and white fabric over a pink rose petal aisle by sparkling ocean water'
    }
  ],

  gallery: [
    {
      src: 'assets/images/exterior-day.jpg',
      alt: 'Ameera Guest House exterior on Dhiffushi with driftwood art and timber pitched entrance',
      caption: 'Welcome to Ameera Guest House — handcrafted island charm in Dhiffushi.'
    },
    {
      src: 'assets/images/instagram/vivir-aerial-pavilion.jpg',
      alt: 'Drone aerial view of a wooden boardwalk and shaded overwater pavilion stretching into a turquoise Maldives reef',
      caption: 'Aerial view of overwater pavilion & turquoise reef.'
    },
    {
      src: 'assets/images/instagram/ameera-welcome-juice.jpg',
      alt: 'Smiling Ameera Guest House team member serving two fresh watermelon welcome juices',
      caption: 'Warm island welcome with fresh watermelon juice.'
    },
    {
      src: 'assets/images/room-superior-wide.jpg',
      alt: 'Handcrafted wooden Superior Double Room at Ameera Guest House with thatched ceiling and daybed',
      caption: 'Superior Double Room — handcrafted wooden details, woven ceiling, and cozy daybed.'
    },
    {
      src: 'assets/images/instagram/vivir-sandbar-boat.jpg',
      alt: 'Drone aerial view of a curving white sandbank in turquoise water with an excursion speedboat moored alongside',
      caption: 'Curving white sandbank & excursion speedboat.'
    },
    {
      src: 'assets/images/instagram/ameera-grilled-lobster.jpg',
      alt: 'Smiling Ameera Restaurant team member carrying two plates of fresh whole island lobster',
      caption: 'Fresh island lobster served at Ameera Restaurant.'
    },
    {
      src: 'assets/images/instagram/vivir-jetty-lagoon.jpg',
      alt: 'Wooden jetty extending over crystal-clear turquoise lagoon waters beside a palm-lined white sand beach',
      caption: 'Wooden jetty over glowing turquoise lagoon.'
    },
    {
      src: 'assets/images/instagram/ameera-restaurant-guests.jpg',
      alt: 'Guests enjoying open-air sandy-floor dining with woven armchairs at Ameera Restaurant',
      caption: 'Open-air sandy-floor dining at Ameera Restaurant.'
    },
    {
      src: 'assets/images/instagram/ameera-room-bright.jpg',
      alt: 'Bright Superior Double Room at Ameera Guest House with vaulted woven ceiling, handcrafted wooden headboard, and daybed',
      caption: 'Superior Double Room with vaulted woven ceiling.'
    },
    {
      src: 'assets/images/dining-beach-dinner.jpg',
      alt: 'Candlelit private beach dinner setup under fairy lights at Ameera Guest House',
      caption: 'Private candlelit beach dinners arranged right along Dhiffushi’s shore.'
    },
    {
      src: 'assets/images/ameera-speedboat.jpg',
      alt: 'Ameera Dhiffushi Maldives speedboat cruising on crystal-clear turquoise water',
      caption: 'Our Ameera speedboat for 40-minute on-demand transfers and reef excursions.'
    },
    {
      src: 'assets/images/excursions/whale-shark.jpg',
      alt: 'Whale shark gliding through clear blue Maldives waters with sun rays',
      caption: 'Full-day whale shark expedition in South Ari Atoll.'
    },
    {
      src: 'assets/images/excursions/snorkelling-manta.jpg',
      alt: 'Overhead drone shot of a reef manta ray gliding through turquoise waters',
      caption: 'Manta ray gliding across crystal-clear turquoise reef waters.'
    },
    {
      src: 'assets/images/excursion-sandbank.jpg',
      alt: 'Aerial view of travelers relaxing on a white-sand Maldives sandbank in turquoise lagoon',
      caption: 'Private sandbank escapes surrounded by crystal-clear shallow turquoise lagoons.'
    },
    {
      src: 'assets/images/instagram/vivir-lagoon-floats.jpg',
      alt: 'Guests relaxing in colorful inflatable floats in crystal-clear shallow turquoise Maldives water',
      caption: 'Relaxing in crystal-clear turquoise lagoon shallows.'
    },
    {
      src: 'assets/images/excursions/snorkelling-turtles.jpg',
      alt: 'Hawksbill sea turtle gliding closely over a Maldives coral reef',
      caption: 'Swimming alongside hawksbill sea turtles over Turtle Reef.'
    },
    {
      src: 'assets/images/excursions/live-coral-garden.jpg',
      alt: 'Freediver gliding down a sunlit coral reef wall surrounded by orange reef fish',
      caption: 'Coral reef snorkelling tour teeming with tropical reef fish.'
    },
    {
      src: 'assets/images/courtyard-sand.jpg',
      alt: 'Sandy courtyard inside Ameera Guest House with thatched palm roof and driftwood sculpture',
      caption: 'Our barefoot sandy courtyard beneath a traditional woven palm canopy.'
    },
    {
      src: 'assets/images/instagram/ameera-courtyard-doors.jpg',
      alt: 'Shaded tropical garden courtyard with warm teak sliding glass doors for rooms 102 and 103 at Ameera Guest House',
      caption: 'Shaded tropical garden courtyard & teak room doors.'
    },
    {
      src: 'assets/images/instagram/ameera-honeymoon-room.jpg',
      alt: 'Happy honeymoon couple in an Ameera Guest House room decorated with palm-leaf lettering and hibiscus flowers',
      caption: 'Honeymoon room setup with palm-leaf art & hibiscus.'
    },
    {
      src: 'assets/images/awards-wall.jpg',
      alt: 'Framed Booking.com Guest Review Awards and TripAdvisor Certificates of Excellence at Ameera',
      caption: 'Award-winning hospitality recognized by Booking.com (9.4 & 9.5) and TripAdvisor.'
    },
    {
      src: 'assets/images/room-balcony.jpg',
      alt: 'First-floor balcony at Ameera Guest House with live-edge wood table and woven ceiling',
      caption: 'Private first-floor balcony with handcrafted live-edge wooden seating.'
    },
    {
      src: 'assets/images/room-amenities.jpg',
      alt: 'In-room teak wardrobe, flat-screen TV, safe box, minibar, and coffee station',
      caption: 'Thoughtful in-room comforts: TV, safe, minibar, kettle, and unlimited drinking water.'
    },
    {
      src: 'assets/images/room-bathroom.jpg',
      alt: 'Bathroom with handcrafted wooden mirror frame, vessel sink, and warm wooden sconces',
      caption: 'En-suite bathroom with live-edge wooden mirror, fresh towels, and amenities.'
    },
    {
      src: 'assets/images/instagram/ameera-restaurant-sign.jpg',
      alt: 'Hand-drawn Ameera Restaurant chalkboard sign framed by lush tropical palms in golden afternoon light',
      caption: 'Ameera Restaurant entrance sign in golden island light.'
    },
    {
      src: 'assets/images/restaurant-day.jpg',
      alt: 'Open-air sandy-floor dining hall at Restaurant by Ameera with ocean-marbled tables',
      caption: 'Restaurant by Ameera — relaxed sandy-floor dining serving Maldivian & international favorites.'
    },
    {
      src: 'assets/images/lounge-seating.jpg',
      alt: 'Wooden garden lounge table with woven armchairs and warm terracotta cushions on sand',
      caption: 'Shaded island lounge seating — ideal for coffee, board games, and afternoon conversations.'
    }
  ]
};

(function initAmeeraSite() {
  'use strict';

  const STORAGE_KEY = 'ameera_quote_draft_v1';

  const state = {
    activeMealPlan: 'bb',
    activeExcursionCategory: 'snorkelling',
    selectedExcursions: new Set(),
    activeModalRoomId: null,
    activeGalleryIndex: 0,
    toastTimer: null,
    activeDateInput: null,
    activeDateTrigger: null,
    popoverYear: new Date().getFullYear(),
    popoverMonth: new Date().getMonth(),
    lastQuoteText: '',
    lastQuoteRef: '',
    lastQuotePayload: null
  };

  // DOM References
  const header = document.getElementById('site-header');
  const heroBrand = document.getElementById('hero-brand');
  const heroBrandLogo = document.getElementById('hero-brand-logo');
  const headerBrandLogo = document.querySelector('#site-header .brand__logo');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let brandMetrics = null;
  let scrollRafId = null;
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOpenBtn = document.getElementById('mobile-menu-open');
  const mobileCloseBtn = document.getElementById('mobile-menu-close');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-drawer__links a, #mobile-drawer-book');

  const quickForm = document.getElementById('quick-booking-form');
  const quickCheckin = document.getElementById('quick-checkin');
  const quickCheckout = document.getElementById('quick-checkout');
  const quickGuests = document.getElementById('quick-guests');
  const quickRooms = document.getElementById('quick-rooms');

  const mealPlanBtns = document.querySelectorAll('.meal-plan-btn');
  const mealPlanNote = document.getElementById('meal-plan-note');

  const bookingForm = document.getElementById('booking-form');
  const bookCheckin = document.getElementById('book-checkin');
  const bookCheckout = document.getElementById('book-checkout');
  const bookRooms = document.getElementById('book-rooms');
  const bookMealPlan = document.getElementById('book-meal-plan');
  const bookAdults = document.getElementById('book-adults');
  const bookChildren = document.getElementById('book-children');
  const bookBunkRequest = document.getElementById('book-bunk-request');
  const bookTransfer = document.getElementById('book-transfer');
  const bookName = document.getElementById('book-name');
  const bookEmail = document.getElementById('book-email');
  const bookPhone = document.getElementById('book-phone');
  const bookFlight = document.getElementById('book-flight');
  const bookNotes = document.getElementById('book-notes');
  const formError = document.getElementById('booking-form-error');
  const resetQuoteBtn = document.getElementById('reset-quote-btn');

  const selectedExcursionsList = document.getElementById('selected-excursions-list');
  const excursionTabsContainer = document.getElementById('excursion-tabs');
  const excursionsGrid = document.getElementById('excursions-grid');
  const excursionsReviewBtn = document.getElementById('excursions-review-btn');

  const estRoomLabel = document.getElementById('est-room-label');
  const estRoomAmount = document.getElementById('est-room-amount');
  const estMealLabel = document.getElementById('est-meal-label');
  const estMealAmount = document.getElementById('est-meal-amount');
  const estTransferLabel = document.getElementById('est-transfer-label');
  const estTransferAmount = document.getElementById('est-transfer-amount');
  const estExcursionRow = document.getElementById('est-excursion-row');
  const estExcursionLabel = document.getElementById('est-excursion-label');
  const estTotalAmount = document.getElementById('est-total-amount');

  const confirmationBox = document.getElementById('booking-confirmation');
  const confRefId = document.getElementById('conf-ref-id');
  const confSummaryCard = document.getElementById('conf-summary-card');
  const confCopyBtn = document.getElementById('conf-copy-btn');
  const confEmailBtn = document.getElementById('conf-email-btn');
  const confWhatsappBtn = document.getElementById('conf-whatsapp-btn');
  const confEditBtn = document.getElementById('conf-edit-btn');
  const confResetBtn = document.getElementById('conf-reset-btn');

  const floatingWhatsapp = document.getElementById('floating-whatsapp');

  const roomModal = document.getElementById('room-modal');
  const roomModalThumbs = document.getElementById('room-modal-thumbs');
  const roomModalClose = document.getElementById('room-modal-close');
  const roomModalCancel = document.getElementById('room-modal-cancel');
  const roomModalSelect = document.getElementById('room-modal-select');

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const galleryToggleBtn = document.getElementById('gallery-toggle-btn');
  const extraGalleryItems = document.querySelectorAll('.gallery-item--extra');

  const datePopover = document.getElementById('date-popover');
  const dateTriggerBtns = document.querySelectorAll('[data-date-trigger]');
  const toastEl = document.getElementById('toast');

  // Utilities
  function formatDateISO(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseDateISO(value) {
    if (!value) return null;
    const parts = value.split('-').map(Number);
    if (parts.length !== 3) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function getNightsCount(checkinStr, checkoutStr) {
    const start = parseDateISO(checkinStr);
    const end = parseDateISO(checkoutStr);
    if (!start || !end) return 0;
    const diffMs = end.getTime() - start.getTime();
    return Math.round(diffMs / (1000 * 60 * 60 * 24));
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function formatFriendlyDate(isoStr) {
    const parsed = parseDateISO(isoStr);
    if (!parsed) return isoStr || 'TBD';
    return parsed.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function saveQuoteDraft() {
    try {
      const draft = {
        checkin: bookCheckin?.value || '',
        checkout: bookCheckout?.value || '',
        roomsCount: bookRooms?.value || '1',
        mealPlan: bookMealPlan?.value || state.activeMealPlan,
        adults: bookAdults?.value || '2',
        children: bookChildren?.value || '0',
        bunkRequest: Boolean(bookBunkRequest?.checked),
        transfer: bookTransfer ? bookTransfer.checked : true,
        excursions: Array.from(state.selectedExcursions),
        fullName: bookName?.value || '',
        email: bookEmail?.value || '',
        phone: bookPhone?.value || '',
        flight: bookFlight?.value || '',
        notes: bookNotes?.value || ''
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  function loadQuoteDraft() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      const todayStr = formatDateISO(new Date());

      if (draft.checkin && draft.checkin >= todayStr && bookCheckin) {
        bookCheckin.value = draft.checkin;
        if (quickCheckin) quickCheckin.value = draft.checkin;
      }
      if (draft.checkout && (!bookCheckin?.value || draft.checkout > bookCheckin.value) && bookCheckout) {
        bookCheckout.value = draft.checkout;
        if (quickCheckout) quickCheckout.value = draft.checkout;
      }
      if (draft.roomsCount && bookRooms) {
        bookRooms.value = String(draft.roomsCount);
        if (quickRooms) quickRooms.value = String(Math.min(Number(draft.roomsCount) || 1, 4));
      }
      if (draft.mealPlan && SITE_CONFIG.mealPlans[draft.mealPlan]) {
        setMealPlan(draft.mealPlan, true);
      }
      if (draft.adults && bookAdults) bookAdults.value = String(draft.adults);
      if (draft.children !== undefined && bookChildren) bookChildren.value = String(draft.children);
      if (typeof draft.bunkRequest === 'boolean' && bookBunkRequest) {
        bookBunkRequest.checked = draft.bunkRequest;
      }
      if (typeof draft.transfer === 'boolean' && bookTransfer) {
        bookTransfer.checked = draft.transfer;
      }
      if (Array.isArray(draft.excursions)) {
        state.selectedExcursions = new Set(draft.excursions.filter((id) => getExcursionById(id)));
      }
      if (draft.fullName && bookName) bookName.value = draft.fullName;
      if (draft.email && bookEmail) bookEmail.value = draft.email;
      if (draft.phone && bookPhone) bookPhone.value = draft.phone;
      if (draft.flight && bookFlight) bookFlight.value = draft.flight;
      if (draft.notes && bookNotes) bookNotes.value = draft.notes;
    } catch {
      // Ignore malformed stored draft
    }
  }

  function resetQuoteDraft() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }

    state.selectedExcursions.clear();
    initializeDefaults();
    if (bookRooms) bookRooms.value = '1';
    if (quickRooms) quickRooms.value = '1';
    if (bookAdults) bookAdults.value = '2';
    if (quickGuests) quickGuests.value = '2';
    if (bookChildren) bookChildren.value = '0';
    if (bookBunkRequest) bookBunkRequest.checked = false;
    if (bookTransfer) bookTransfer.checked = true;
    if (bookName) bookName.value = '';
    if (bookEmail) bookEmail.value = '';
    if (bookPhone) bookPhone.value = '';
    if (bookFlight) bookFlight.value = '';
    if (bookNotes) bookNotes.value = '';
    clearFormError();
    setMealPlan('bb', true);
    renderSelectedExcursions();

    if (confirmationBox) confirmationBox.hidden = true;
    if (bookingForm) bookingForm.hidden = false;
    showToast('Stay selections reset.');
  }

  function syncModalBodyLock() {
    const anyOpen =
      (roomModal && !roomModal.hidden) ||
      (lightboxModal && !lightboxModal.hidden) ||
      (mobileDrawer && mobileDrawer.classList.contains('is-open'));
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  }

  // Hydrate Configurable Contact Info & Default Dates
  function initializeDefaults() {
    const contactEmailLink = document.getElementById('contact-email-link');
    const contactWhatsappLink = document.getElementById('contact-whatsapp-link');
    if (contactEmailLink) {
      contactEmailLink.textContent = SITE_CONFIG.email;
      contactEmailLink.href = `mailto:${SITE_CONFIG.email}`;
    }
    if (contactWhatsappLink) {
      contactWhatsappLink.textContent = SITE_CONFIG.whatsappDisplay;
      contactWhatsappLink.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
    }
    if (floatingWhatsapp) {
      const helloMsg = encodeURIComponent(
        'Hello Ameera Guest House, I would like to inquire about a stay in Dhiffushi.'
      );
      floatingWhatsapp.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${helloMsg}`;
    }

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const checkoutDefault = new Date(tomorrow);
    checkoutDefault.setDate(tomorrow.getDate() + 4);

    const todayStr = formatDateISO(today);
    const tomorrowStr = formatDateISO(tomorrow);
    const checkoutStr = formatDateISO(checkoutDefault);

    [quickCheckin, bookCheckin].forEach((input) => {
      if (input) {
        input.min = todayStr;
        input.value = tomorrowStr;
      }
    });

    [quickCheckout, bookCheckout].forEach((input) => {
      if (input) {
        input.min = tomorrowStr;
        input.value = checkoutStr;
      }
    });

    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
      footerYear.textContent = String(today.getFullYear());
    }
  }

  // Sticky Header Scroll State & Banner Logo Glide Transition
  function measureBrandMetrics() {
    if (!heroBrandLogo || !headerBrandLogo) {
      brandMetrics = null;
      return;
    }
    const prevTransform = heroBrandLogo.style.transform;
    heroBrandLogo.style.transform = '';
    const originRect = heroBrandLogo.getBoundingClientRect();
    const targetRect = headerBrandLogo.getBoundingClientRect();
    heroBrandLogo.style.transform = prevTransform;

    if (originRect.height > 0 && targetRect.height > 0) {
      const y = window.scrollY || window.pageYOffset || 0;
      brandMetrics = {
        originLeft: originRect.left,
        originTop: originRect.top + y,
        originHeight: originRect.height,
        targetLeft: targetRect.left,
        targetTop: targetRect.top,
        targetHeight: targetRect.height
      };
    }
  }

  function applyScrollVisuals() {
    scrollRafId = null;
    const y = Math.max(0, window.scrollY || window.pageYOffset || 0);

    if (prefersReducedMotion) {
      const isScrolled = y > 80;
      if (header) {
        header.classList.toggle('is-scrolled', isScrolled);
        header.classList.toggle('is-brand-docked', isScrolled);
      }
      if (heroBrand) {
        heroBrand.classList.toggle('is-docked', isScrolled);
        heroBrand.style.setProperty('--banner-fade', isScrolled ? '1' : '0');
      }
      if (heroBrandLogo) heroBrandLogo.style.transform = '';
      if (floatingWhatsapp) floatingWhatsapp.classList.toggle('is-visible', isScrolled);
      return;
    }

    const SCROLL_DIST = 160;
    const p = Math.min(1, y / SCROLL_DIST);
    const isScrolled = y > 60;
    const isDocked = p >= 0.92;

    if (header) {
      header.classList.toggle('is-scrolled', isScrolled);
      header.classList.toggle('is-brand-docked', isDocked);
    }
    if (heroBrand) {
      heroBrand.classList.toggle('is-docked', isDocked);
      heroBrand.style.setProperty('--banner-fade', String(Math.min(1, p * 2.2)));
    }
    if (floatingWhatsapp) floatingWhatsapp.classList.toggle('is-visible', isScrolled);

    if (heroBrand && heroBrandLogo && brandMetrics) {
      if (!isDocked && p > 0) {
        const e = 1 - Math.pow(1 - p, 2);
        const targetScale = brandMetrics.targetHeight / brandMetrics.originHeight;
        const scale = 1 + (targetScale - 1) * e;
        const tx = (brandMetrics.targetLeft - brandMetrics.originLeft) * e;
        const ty = y + (brandMetrics.targetTop - brandMetrics.originTop) * e;
        heroBrandLogo.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      } else if (p === 0) {
        heroBrandLogo.style.transform = '';
        heroBrand.style.setProperty('--banner-fade', '0');
      }
    }
  }

  function handleScroll() {
    if (scrollRafId !== null) return;
    scrollRafId = window.requestAnimationFrame(applyScrollVisuals);
  }

  // Mobile Drawer
  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'true');
    syncModalBodyLock();
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'false');
    syncModalBodyLock();
  }

  // Meal Plan Switcher & Room Card Rate Updates
  function setMealPlan(planKey, syncSelect = true) {
    if (!SITE_CONFIG.mealPlans[planKey]) return;
    state.activeMealPlan = planKey;
    const plan = SITE_CONFIG.mealPlans[planKey];

    mealPlanBtns.forEach((btn) => {
      const isMatch = btn.dataset.mealPlan === planKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    if (mealPlanNote) {
      mealPlanNote.textContent = plan.note;
    }

    // Update each room card display to Request Quote and selected meal plan label
    document.querySelectorAll('[data-room-price]').forEach((priceEl) => {
      const roomId = priceEl.dataset.roomPrice;
      const room = SITE_CONFIG.rooms[roomId];
      if (!room) return;
      priceEl.textContent = 'Request Quote';
    });

    document.querySelectorAll('[data-room-unit]').forEach((unitEl) => {
      unitEl.textContent = plan.label;
    });

    if (syncSelect && bookMealPlan) {
      bookMealPlan.value = planKey;
    }

    updateStayEstimate();
    saveQuoteDraft();
  }

  // Room Detail Modal
  function openRoomModal(roomId) {
    const room = SITE_CONFIG.rooms[roomId];
    if (!room || !roomModal) return;

    state.activeModalRoomId = roomId;

    const modalImg = document.getElementById('room-modal-img');
    const modalMeta = document.getElementById('room-modal-meta');
    const modalTitle = document.getElementById('room-modal-title');
    const modalDesc = document.getElementById('room-modal-desc');
    const modalAmenities = document.getElementById('room-modal-amenities');
    const modalRates = document.getElementById('room-modal-rates');

    if (modalImg) {
      modalImg.src = room.image;
      modalImg.alt = room.imageAlt;
    }
    if (roomModalThumbs) {
      const photos = room.gallery && room.gallery.length
        ? room.gallery
        : [{ src: room.image, alt: room.imageAlt }];
      roomModalThumbs.innerHTML = photos
        .map(
          (photo, idx) => `
            <button
              type="button"
              class="room-modal__thumb${idx === 0 ? ' is-active' : ''}"
              data-room-thumb-index="${idx}"
              aria-label="View photo ${idx + 1}: ${escapeHtml(photo.alt)}"
              aria-pressed="${idx === 0 ? 'true' : 'false'}"
            >
              <img src="${photo.src}" alt="" loading="lazy">
            </button>
          `
        )
        .join('');
    }
    if (modalMeta) modalMeta.textContent = room.meta;
    if (modalTitle) modalTitle.textContent = room.name;
    if (modalDesc) modalDesc.textContent = room.description;

    if (modalAmenities) {
      modalAmenities.innerHTML = room.amenities.map((item) => `<li>${item}</li>`).join('');
    }

    if (modalRates) {
      const planOrder = ['ro', 'bb', 'hb', 'fb'];
      modalRates.innerHTML = planOrder
        .map((key) => {
          const plan = SITE_CONFIG.mealPlans[key];
          if (!plan) return '';
          return `<div class="rate-pill"><span>${plan.label}</span><strong>Request Quote</strong></div>`;
        })
        .join('');
    }

    roomModal.hidden = false;
    syncModalBodyLock();
    if (roomModalClose) roomModalClose.focus();
  }

  function closeRoomModal() {
    if (!roomModal) return;
    roomModal.hidden = true;
    state.activeModalRoomId = null;
    syncModalBodyLock();
  }

  function selectRoomAndScroll(roomId) {
    const room = SITE_CONFIG.rooms[roomId] || SITE_CONFIG.rooms['superior-double'];
    if (room) {
      updateStayEstimate();
      saveQuoteDraft();
      showToast(`${room.name} ready for your quote request.`);
    }
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Excursions Menu Rendering, Selection & Chip List
  function getExcursionById(id) {
    return SITE_CONFIG.excursions.find((item) => item.id === id) || null;
  }

  function renderExcursionMenu(category) {
    if (!excursionsGrid) return;
    state.activeExcursionCategory = category;

    if (excursionTabsContainer) {
      excursionTabsContainer.querySelectorAll('[data-excursion-tab]').forEach((tab) => {
        const isActive = tab.dataset.excursionTab === category;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });
    }

    const items =
      category === 'all'
        ? SITE_CONFIG.excursions
        : SITE_CONFIG.excursions.filter((item) => item.category === category);

    excursionsGrid.innerHTML = items
      .map((item) => {
        const isSelected = state.selectedExcursions.has(item.id);
        const mediaHtml = item.image
          ? `
            <div class="excursion-card__media">
              <img src="${item.image}" alt="${item.imageAlt || item.title}" loading="lazy">
            </div>
          `
          : '';
        const operatorBadge = item.operator
          ? `<p class="excursion-card__partner">${item.operator}</p>`
          : '';
        const transferRow = item.transfer
          ? `<li><strong>Transfer:</strong> ${item.transfer}</li>`
          : '';

        return `
          <article class="excursion-card ${item.image ? '' : 'excursion-card--editorial'} ${
          isSelected ? 'is-selected' : ''
        }" data-excursion-id="${item.id}">
            ${mediaHtml}
            <div class="excursion-card__body">
              <div class="excursion-card__top">
                <span class="excursion-card__tag">${item.categoryLabel}</span>
                <span class="excursion-card__duration">${item.duration}</span>
              </div>
              <h3 class="excursion-card__title">${item.title}</h3>
              ${operatorBadge}
              <p class="excursion-card__desc">${item.description}</p>
              <ul class="excursion-meta">
                <li><strong>Destination:</strong> ${item.destination}</li>
                <li><strong>Ideal Time:</strong> ${item.idealTime}</li>
                ${transferRow}
              </ul>
              <div class="excursion-card__footer">
                <div class="excursion-card__price">Request Quote <span>Ask during inquiry</span></div>
                <button type="button" class="excursion-toggle-btn" data-toggle-excursion="${item.id}" aria-pressed="${String(
          isSelected
        )}">
                  ${isSelected ? '✓ Added to Inquiry' : '+ Add to Inquiry'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderSelectedExcursions() {
    if (selectedExcursionsList) {
      if (state.selectedExcursions.size === 0) {
        selectedExcursionsList.innerHTML =
          '<span class="chip-empty">No excursions added yet — select any adventure above or mention in notes.</span>';
      } else {
        selectedExcursionsList.innerHTML = Array.from(state.selectedExcursions)
          .map((id) => {
            const item = getExcursionById(id);
            if (!item) return '';
            return `
              <span class="excursion-chip">
                <span>${item.title}</span>
                <button type="button" data-remove-excursion="${id}" aria-label="Remove ${item.title}">×</button>
              </span>
            `;
          })
          .join('');
      }
    }

    if (excursionsReviewBtn) {
      const count = state.selectedExcursions.size;
      excursionsReviewBtn.textContent =
        count > 0 ? `Review Selected (${count})` : 'Review Selected Inquiry';
    }

    if (excursionsGrid) {
      excursionsGrid.querySelectorAll('[data-toggle-excursion]').forEach((btn) => {
        const id = btn.dataset.toggleExcursion;
        const selected = state.selectedExcursions.has(id);
        btn.setAttribute('aria-pressed', String(selected));
        btn.textContent = selected ? '✓ Added to Inquiry' : '+ Add to Inquiry';
        const card = btn.closest('.excursion-card');
        if (card) card.classList.toggle('is-selected', selected);
      });
    }

    updateStayEstimate();
  }

  function toggleExcursion(id) {
    const item = getExcursionById(id);
    if (!item) return;

    if (state.selectedExcursions.has(id)) {
      state.selectedExcursions.delete(id);
      showToast(`Removed "${item.title}" from inquiry.`);
    } else {
      state.selectedExcursions.add(id);
      showToast(`Added "${item.title}" to your inquiry.`);
    }
    renderSelectedExcursions();
    saveQuoteDraft();
  }

  // Stay Request Summary Calculator
  function calculateEstimate() {
    const room = SITE_CONFIG.rooms['superior-double'];
    const roomsCount = Number(bookRooms ? bookRooms.value : 1) || 1;
    const planKey = bookMealPlan ? bookMealPlan.value : state.activeMealPlan;
    const plan = SITE_CONFIG.mealPlans[planKey] || SITE_CONFIG.mealPlans.bb;

    const adults = Number(bookAdults ? bookAdults.value : 2);
    const children = Number(bookChildren ? bookChildren.value : 0);
    const totalGuests = adults + children;
    const includeTransfer = bookTransfer ? bookTransfer.checked : true;

    const nights = getNightsCount(
      bookCheckin ? bookCheckin.value : '',
      bookCheckout ? bookCheckout.value : ''
    );

    const validNights = nights > 0 ? nights : 0;
    const transferTotal = includeTransfer
      ? totalGuests * SITE_CONFIG.sharedSpeedboatRoundTripPerGuest
      : 0;

    return {
      room,
      roomsCount,
      plan,
      adults,
      children,
      totalGuests,
      nights,
      validNights,
      transferTotal,
      includeTransfer
    };
  }

  function updateStayEstimate() {
    const est = calculateEstimate();
    const roomQtyPrefix = `${est.roomsCount === 6 ? '6+' : est.roomsCount} × `;

    if (estExcursionRow && estExcursionLabel) {
      if (state.selectedExcursions.size > 0) {
        estExcursionRow.hidden = false;
        estExcursionLabel.textContent = `Excursions (${state.selectedExcursions.size} selected)`;
      } else {
        estExcursionRow.hidden = true;
      }
    }

    if (est.nights <= 0) {
      if (estRoomLabel) estRoomLabel.textContent = `${roomQtyPrefix}${est.room.name} · Select valid dates`;
      if (estRoomAmount) estRoomAmount.textContent = '—';
      if (estMealLabel) estMealLabel.textContent = `${est.plan.label}`;
      if (estMealAmount) estMealAmount.textContent = '—';
      if (estTransferLabel) {
        estTransferLabel.textContent = est.includeTransfer
          ? `Round-trip Speedboat (${est.totalGuests} guest${est.totalGuests === 1 ? '' : 's'})`
          : 'Speedboat Transfer (Self-arranged)';
      }
      if (estTransferAmount) {
        estTransferAmount.textContent = est.includeTransfer ? `$${est.transferTotal} USD` : 'Not included';
      }
      if (estTotalAmount) estTotalAmount.textContent = 'Check dates';
      return;
    }

    const nightText = `${est.nights} night${est.nights === 1 ? '' : 's'}`;
    if (estRoomLabel) estRoomLabel.textContent = `${roomQtyPrefix}${est.room.name} · ${nightText}`;
    if (estRoomAmount) estRoomAmount.textContent = 'Request Quote';

    if (estMealLabel) {
      estMealLabel.textContent = `${est.plan.label} (${est.adults} adult${est.adults === 1 ? '' : 's'}${
        est.children > 0 ? `, ${est.children} child` : ''
      })`;
    }
    if (estMealAmount) {
      estMealAmount.textContent = est.plan.code === 'RO' ? 'No meals' : 'Included in quote';
    }

    if (estTransferLabel) {
      estTransferLabel.textContent = est.includeTransfer
        ? `Round-trip Speedboat (${est.totalGuests} guest${est.totalGuests === 1 ? '' : 's'})`
        : 'Speedboat Transfer (Self-arranged)';
    }
    if (estTransferAmount) {
      estTransferAmount.textContent = est.includeTransfer ? `$${est.transferTotal} USD` : 'Not included';
    }

    if (estTotalAmount) {
      estTotalAmount.textContent = 'Request Quote';
    }
  }

  // Summary, Visual Review Card & WhatsApp / Email Builders
  function buildInquirySummary(refId) {
    const est = calculateEstimate();
    const excursions = Array.from(state.selectedExcursions)
      .map((id) => {
        const item = getExcursionById(id);
        return item ? item.title : null;
      })
      .filter(Boolean);

    const checkinFriendly = formatFriendlyDate(bookCheckin?.value || '');
    const checkoutFriendly = formatFriendlyDate(bookCheckout?.value || '');
    const roomsText = est.roomsCount >= 6 ? '6+ Rooms (Group)' : `${est.roomsCount} Room${est.roomsCount > 1 ? 's' : ''}`;
    const phoneVal = bookPhone?.value.trim();

    const lines = [
      'Hello Ameera Team! I would like to request a stay quote:',
      `Reference: ${refId}`,
      '',
      '— STAY DETAILS —',
      `Dates: ${checkinFriendly} to ${checkoutFriendly} (${est.validNights} night${est.validNights === 1 ? '' : 's'})`,
      `Accommodation: ${roomsText} · ${est.room.name}`,
      `Bedding Setup: ${bookBunkRequest?.checked ? '2 Bunk Beds Requested (up to 4 guests/room)' : 'Standard Superior Double (up to 3 guests/room)'}`,
      `Guests: ${est.adults} Adult(s)${est.children > 0 ? `, ${est.children} Child(ren)` : ''}`,
      `Meal Plan: ${est.plan.label}`,
      `Speedboat Transfer (MLE ↔ Dhiffushi): ${est.includeTransfer ? `Yes ($${est.transferTotal} USD round-trip · $35/person one-way)` : 'No / Quote Private Speedboat'}`,
      `Excursions to Quote: ${excursions.length ? excursions.join(', ') : 'None selected'}`,
      '',
      '— GUEST DETAILS —',
      `Name: ${bookName?.value.trim() || 'Guest'}`,
      `Email: ${bookEmail?.value.trim() || 'Not provided'}`,
      phoneVal ? `Phone / WhatsApp: ${phoneVal}` : null,
      `Flight Info: ${bookFlight?.value.trim() || 'Will share later'}`,
      `Special Requests: ${bookNotes?.value.trim() || 'None'}`
    ].filter((line) => line !== null);

    return lines.join('\n');
  }

  function renderConfirmationCard(refId, est) {
    if (!confSummaryCard) return;

    const excursions = Array.from(state.selectedExcursions)
      .map((id) => getExcursionById(id))
      .filter(Boolean);

    const roomsText = est.roomsCount >= 6 ? '6+ Rooms' : `${est.roomsCount} Room${est.roomsCount > 1 ? 's' : ''}`;
    const guestsText = `${est.adults} Adult${est.adults === 1 ? '' : 's'}${
      est.children > 0 ? `, ${est.children} Child${est.children === 1 ? '' : 'ren'}` : ''
    }`;
    const phoneVal = bookPhone?.value.trim() || '';
    const flightVal = bookFlight?.value.trim() || '';
    const notesVal = bookNotes?.value.trim() || '';

    const excursionsMarkup = excursions.length
      ? `<div class="quote-summary-chips">${excursions
          .map((item) => `<span class="quote-summary-chip">${escapeHtml(item.title)}</span>`)
          .join('')}</div>`
      : 'None selected';

    const rows = [
      {
        label: 'Dates',
        value: `${escapeHtml(formatFriendlyDate(bookCheckin?.value || ''))} → ${escapeHtml(
          formatFriendlyDate(bookCheckout?.value || '')
        )} (${est.validNights} night${est.validNights === 1 ? '' : 's'})`
      },
      {
        label: 'Accommodation',
        value: `${escapeHtml(roomsText)} · ${escapeHtml(est.room.name)}${
          bookBunkRequest?.checked ? ' (2 Bunk Beds)' : ''
        }`
      },
      {
        label: 'Guests & Plan',
        value: `${escapeHtml(guestsText)} · ${escapeHtml(est.plan.label)}`
      },
      {
        label: 'Speedboat',
        value: est.includeTransfer
          ? `Round-trip included ($${est.transferTotal} USD)`
          : 'Self-arranged / Quote private boat'
      },
      {
        label: 'Excursions',
        valueHtml: excursionsMarkup
      },
      {
        label: 'Guest',
        value: `${escapeHtml(bookName?.value.trim() || 'Guest')} · ${escapeHtml(
          bookEmail?.value.trim() || ''
        )}${phoneVal ? ` · ${escapeHtml(phoneVal)}` : ''}`
      }
    ];

    if (flightVal) {
      rows.push({ label: 'Flight', value: escapeHtml(flightVal) });
    }
    if (notesVal) {
      rows.push({ label: 'Notes', value: escapeHtml(notesVal) });
    }

    confSummaryCard.innerHTML = rows
      .map(
        (row) => `
          <div class="quote-summary-row">
            <span class="quote-summary-row__label">${row.label}</span>
            <span class="quote-summary-row__value">${row.valueHtml || row.value}</span>
          </div>
        `
      )
      .join('');
  }

  function buildWhatsAppUrl(summaryText) {
    const encoded = encodeURIComponent(summaryText);
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
  }

  // Form Submission & Validation
  function showFormError(message) {
    if (!formError) return;
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearFormError() {
    if (!formError) return;
    formError.textContent = '';
    formError.hidden = true;
  }

  function validateBookingForm() {
    clearFormError();
    const checkinVal = bookCheckin?.value || '';
    const checkoutVal = bookCheckout?.value || '';
    const nights = getNightsCount(checkinVal, checkoutVal);

    if (!checkinVal || !checkoutVal || nights <= 0) {
      showFormError('Please select a check-out date that is at least one night after your check-in date.');
      return false;
    }

    const nameVal = bookName?.value.trim() || '';
    if (!nameVal) {
      showFormError('Please enter your full name so our Ameera team knows how to address you.');
      if (bookName) bookName.focus();
      return false;
    }

    const emailVal = bookEmail?.value.trim() || '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      showFormError('Please enter a valid email address for your confirmation.');
      if (bookEmail) bookEmail.focus();
      return false;
    }

    return true;
  }

  function generateReferenceId() {
    const year = new Date().getFullYear();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    return `AMR-${year}-${randomCode}`;
  }

  // Gallery Lightbox
  function openLightbox(index) {
    if (!lightboxModal || !SITE_CONFIG.gallery.length) return;
    const total = SITE_CONFIG.gallery.length;
    state.activeGalleryIndex = ((index % total) + total) % total;
    const item = SITE_CONFIG.gallery[state.activeGalleryIndex];

    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = `${item.caption} (${state.activeGalleryIndex + 1} / ${total})`;
    }

    lightboxModal.hidden = false;
    syncModalBodyLock();
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    syncModalBodyLock();
  }

  // Custom Date Popover Calendar
  function getPairedDateInputs(inputEl) {
    if (!inputEl) return { isCheckout: false, pairEl: null };
    if (inputEl === quickCheckin) return { isCheckout: false, pairEl: quickCheckout };
    if (inputEl === quickCheckout) return { isCheckout: true, pairEl: quickCheckin };
    if (inputEl === bookCheckin) return { isCheckout: false, pairEl: bookCheckout };
    if (inputEl === bookCheckout) return { isCheckout: true, pairEl: bookCheckin };
    return { isCheckout: false, pairEl: null };
  }

  function getMinSelectableDateStr(inputEl) {
    const todayStr = formatDateISO(new Date());
    const minAttr = inputEl?.min || todayStr;
    const { isCheckout, pairEl } = getPairedDateInputs(inputEl);
    if (isCheckout && pairEl?.value) {
      const checkinDate = parseDateISO(pairEl.value);
      if (checkinDate) {
        const nextDay = new Date(checkinDate);
        nextDay.setDate(checkinDate.getDate() + 1);
        const nextDayStr = formatDateISO(nextDay);
        return nextDayStr > minAttr ? nextDayStr : minAttr;
      }
    }
    return minAttr;
  }

  function positionDatePopover() {
    if (!datePopover || datePopover.hidden || !state.activeDateInput) return;
    const anchor = state.activeDateInput.closest('.date-input-wrap') || state.activeDateInput;
    const rect = anchor.getBoundingClientRect();
    const popWidth = datePopover.offsetWidth || 288;
    const popHeight = datePopover.offsetHeight || 305;
    const pad = 10;

    let left = rect.left;
    if (left + popWidth > window.innerWidth - pad) {
      left = window.innerWidth - popWidth - pad;
    }
    left = Math.max(pad, left);

    const spaceBelow = window.innerHeight - rect.bottom - pad;
    const top =
      spaceBelow >= popHeight || rect.top < popHeight + pad
        ? Math.min(rect.bottom + 6, window.innerHeight - popHeight - pad)
        : Math.max(pad, rect.top - popHeight - 6);

    datePopover.style.left = `${left}px`;
    datePopover.style.top = `${top}px`;
  }

  function closeDatePopover() {
    if (!datePopover || datePopover.hidden) return;
    datePopover.hidden = true;
    state.activeDateInput = null;
    state.activeDateTrigger = null;
  }

  function renderDatePopover() {
    if (!datePopover || !state.activeDateInput) return;

    const year = state.popoverYear;
    const month = state.popoverMonth;
    const now = new Date();
    const todayStr = formatDateISO(now);
    const minDateStr = getMinSelectableDateStr(state.activeDateInput);
    const selectedStr = state.activeDateInput.value || '';

    const { isCheckout, pairEl } = getPairedDateInputs(state.activeDateInput);
    const rangeStart = isCheckout ? pairEl?.value || '' : selectedStr;
    const rangeEnd = isCheckout ? selectedStr : pairEl?.value || '';
    const hasValidRange = Boolean(rangeStart && rangeEnd && rangeStart < rangeEnd);

    const monthTitle = new Date(year, month, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const isAtCurrentMonth =
      year < now.getFullYear() || (year === now.getFullYear() && month <= now.getMonth());

    const dayCells = [];
    for (let i = 0; i < firstDayIndex; i += 1) {
      dayCells.push('<span aria-hidden="true"></span>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = formatDateISO(new Date(year, month, day));
      const isDisabled = iso < minDateStr;
      const isSelected = iso === selectedStr;
      const isToday = iso === todayStr;
      const isInRange = hasValidRange && iso > rangeStart && iso < rangeEnd;

      const classes = ['date-popover__day'];
      if (isSelected) classes.push('is-selected');
      if (isToday) classes.push('is-today');
      if (isInRange) classes.push('is-in-range');

      dayCells.push(
        `<button type="button" class="${classes.join(' ')}" data-pick-date="${iso}"${
          isDisabled ? ' disabled' : ''
        }>${day}</button>`
      );
    }

    datePopover.innerHTML = `
      <div class="date-popover__header">
        <button type="button" class="date-popover__nav" data-cal-nav="-1" aria-label="Previous month"${
          isAtCurrentMonth ? ' disabled' : ''
        }>‹</button>
        <span class="date-popover__month">${monthTitle}</span>
        <button type="button" class="date-popover__nav" data-cal-nav="1" aria-label="Next month">›</button>
      </div>
      <div class="date-popover__weekdays">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>
      <div class="date-popover__days">
        ${dayCells.join('')}
      </div>
    `;

    positionDatePopover();
  }

  function openDatePopover(inputEl, triggerBtn) {
    if (!datePopover || !inputEl) return;
    if (!datePopover.hidden && state.activeDateInput === inputEl) {
      closeDatePopover();
      return;
    }

    const baseDate = parseDateISO(inputEl.value) || new Date();
    state.activeDateInput = inputEl;
    state.activeDateTrigger = triggerBtn || null;
    state.popoverYear = baseDate.getFullYear();
    state.popoverMonth = baseDate.getMonth();

    datePopover.hidden = false;
    renderDatePopover();
  }

  function selectDateFromPopover(isoDate) {
    const inputEl = state.activeDateInput;
    if (!inputEl) return;

    inputEl.value = isoDate;

    const { isCheckout, pairEl } = getPairedDateInputs(inputEl);
    if (!isCheckout && pairEl) {
      const nights = getNightsCount(isoDate, pairEl.value);
      if (!pairEl.value || nights <= 0) {
        const picked = parseDateISO(isoDate);
        if (picked) {
          picked.setDate(picked.getDate() + 1);
          pairEl.value = formatDateISO(picked);
        }
      }
    }

    inputEl.dispatchEvent(new Event('change', { bubbles: true }));
    closeDatePopover();
  }

  // Event Listeners
  function bindEvents() {
    window.addEventListener('scroll', handleScroll, { passive: true });
    if (heroBrandLogo) {
      heroBrandLogo.addEventListener('load', () => {
        measureBrandMetrics();
        applyScrollVisuals();
      });
    }
    if (headerBrandLogo) {
      headerBrandLogo.addEventListener('load', () => {
        measureBrandMetrics();
        applyScrollVisuals();
      });
    }
    measureBrandMetrics();
    applyScrollVisuals();

    if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openMobileDrawer);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileDrawer);
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileDrawer);
    mobileLinks.forEach((link) => link.addEventListener('click', closeMobileDrawer));

    // Hero Quick-Availability Sync
    if (quickForm) {
      quickForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nights = getNightsCount(quickCheckin?.value, quickCheckout?.value);
        if (nights <= 0) {
          showToast('Please choose a check-out date after check-in.');
          return;
        }
        if (bookCheckin && quickCheckin) bookCheckin.value = quickCheckin.value;
        if (bookCheckout && quickCheckout) bookCheckout.value = quickCheckout.value;
        if (bookRooms && quickRooms) bookRooms.value = quickRooms.value;

        const guestCount = Number(quickGuests ? quickGuests.value : 2);
        if (bookAdults) {
          bookAdults.value = String(Math.min(Math.max(guestCount, 1), 4));
        }
        if (guestCount >= 4 && bookBunkRequest && !bookBunkRequest.checked) {
          bookBunkRequest.checked = true;
          showToast('4 guests selected — we enabled the 2 bunk beds room setup request.');
        }

        updateStayEstimate();
        saveQuoteDraft();
        if (confirmationBox) confirmationBox.hidden = true;
        if (bookingForm) bookingForm.hidden = false;
        const bookSection = document.getElementById('book');
        if (bookSection) bookSection.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Meal Plan Switcher
    mealPlanBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMealPlan(btn.dataset.mealPlan, true);
      });
    });

    if (bookMealPlan) {
      bookMealPlan.addEventListener('change', () => {
        setMealPlan(bookMealPlan.value, false);
      });
    }

    // Room Detail Modal & Select Buttons
    document.querySelectorAll('[data-open-room]').forEach((btn) => {
      btn.addEventListener('click', () => openRoomModal(btn.dataset.openRoom));
    });

    document.querySelectorAll('[data-select-room]').forEach((btn) => {
      btn.addEventListener('click', () => selectRoomAndScroll(btn.dataset.selectRoom));
    });

    if (roomModalClose) roomModalClose.addEventListener('click', closeRoomModal);
    if (roomModalCancel) roomModalCancel.addEventListener('click', closeRoomModal);
    if (roomModalSelect) {
      roomModalSelect.addEventListener('click', () => {
        const roomId = state.activeModalRoomId;
        closeRoomModal();
        if (roomId) selectRoomAndScroll(roomId);
      });
    }
    if (roomModal) {
      roomModal.addEventListener('click', (e) => {
        if (e.target === roomModal) closeRoomModal();
      });
    }

    if (roomModalThumbs) {
      roomModalThumbs.addEventListener('click', (e) => {
        const thumbBtn = e.target.closest('[data-room-thumb-index]');
        if (!thumbBtn) return;
        const room = SITE_CONFIG.rooms[state.activeModalRoomId];
        if (!room || !room.gallery) return;
        const idx = Number(thumbBtn.dataset.roomThumbIndex || 0);
        const photo = room.gallery[idx];
        const modalImg = document.getElementById('room-modal-img');
        if (photo && modalImg) {
          modalImg.src = photo.src;
          modalImg.alt = photo.alt;
        }
        roomModalThumbs.querySelectorAll('.room-modal__thumb').forEach((el) => {
          const active = el === thumbBtn;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-pressed', String(active));
        });
      });
    }

    // Excursion Category Tabs, Toggles & Chip Removal
    if (excursionTabsContainer) {
      excursionTabsContainer.addEventListener('click', (e) => {
        const tab = e.target.closest('[data-excursion-tab]');
        if (!tab) return;
        renderExcursionMenu(tab.dataset.excursionTab);
      });
    }

    if (excursionsGrid) {
      excursionsGrid.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('[data-toggle-excursion]');
        if (!toggleBtn) return;
        toggleExcursion(toggleBtn.dataset.toggleExcursion);
      });
    }

    if (selectedExcursionsList) {
      selectedExcursionsList.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('[data-remove-excursion]');
        if (!removeBtn) return;
        toggleExcursion(removeBtn.dataset.removeExcursion);
      });
    }

    // Live Estimator Input Listeners & Draft Recording
    [bookCheckin, bookCheckout, bookRooms, bookMealPlan, bookAdults, bookChildren, bookBunkRequest, bookTransfer].forEach(
      (el) => {
        if (el) {
          el.addEventListener('change', () => {
            clearFormError();
            if (el === bookCheckin && bookCheckin.value && bookCheckout) {
              if (!bookCheckout.value || getNightsCount(bookCheckin.value, bookCheckout.value) <= 0) {
                const next = parseDateISO(bookCheckin.value);
                if (next) {
                  next.setDate(next.getDate() + 1);
                  bookCheckout.value = formatDateISO(next);
                }
              }
            }
            if (el === bookAdults || el === bookChildren || el === bookRooms) {
              const total = Number(bookAdults?.value || 0) + Number(bookChildren?.value || 0);
              const rooms = Number(bookRooms?.value || 1) || 1;
              if (total > rooms * 3 && bookBunkRequest && !bookBunkRequest.checked) {
                bookBunkRequest.checked = true;
                showToast(`${total} guests in ${rooms} room${rooms > 1 ? 's' : ''} — enabled 2 bunk beds request.`);
              }
            }
            updateStayEstimate();
            saveQuoteDraft();
          });
        }
      }
    );

    if (quickCheckin) {
      quickCheckin.addEventListener('change', () => {
        if (quickCheckin.value && quickCheckout) {
          if (!quickCheckout.value || getNightsCount(quickCheckin.value, quickCheckout.value) <= 0) {
            const next = parseDateISO(quickCheckin.value);
            if (next) {
              next.setDate(next.getDate() + 1);
              quickCheckout.value = formatDateISO(next);
            }
          }
        }
      });
    }

    [bookName, bookEmail, bookPhone, bookFlight, bookNotes].forEach((el) => {
      if (el) {
        el.addEventListener('input', saveQuoteDraft);
      }
    });

    if (resetQuoteBtn) {
      resetQuoteBtn.addEventListener('click', resetQuoteDraft);
    }

    // Booking Form Submission: Record Selections & Present 2 Customer-Friendly Delivery Options
    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateBookingForm()) return;

        saveQuoteDraft();
        const refId = generateReferenceId();
        const est = calculateEstimate();
        const summary = buildInquirySummary(refId);
        const selectedExcursionsListText = Array.from(state.selectedExcursions)
          .map((id) => {
            const item = getExcursionById(id);
            return item ? item.title : null;
          })
          .filter(Boolean);

        state.lastQuoteRef = refId;
        state.lastQuoteText = summary;
        state.lastQuotePayload = {
          refId,
          name: bookName?.value.trim() || 'Guest',
          email: bookEmail?.value.trim() || '',
          phone: bookPhone?.value.trim() || '',
          checkin: bookCheckin?.value || '',
          checkout: bookCheckout?.value || '',
          nights: est.validNights,
          roomsCount: est.roomsCount,
          room: est.room.name,
          bunkBedsRequested: Boolean(bookBunkRequest?.checked),
          adults: est.adults,
          children: est.children,
          mealPlan: est.plan.label,
          includeTransfer: est.includeTransfer,
          transferTotalUsd: est.transferTotal,
          excursions: selectedExcursionsListText,
          flight: bookFlight?.value.trim() || '',
          notes: bookNotes?.value.trim() || '',
          summary
        };

        if (confRefId) confRefId.textContent = `REF: ${refId}`;
        renderConfirmationCard(refId, est);

        if (confEmailBtn) {
          const subject = encodeURIComponent(`Quote Request ${refId} — Ameera Guest House`);
          const body = encodeURIComponent(summary);
          confEmailBtn.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
        }

        if (confWhatsappBtn) {
          confWhatsappBtn.href = buildWhatsAppUrl(summary);
        }

        bookingForm.hidden = true;
        if (confirmationBox) confirmationBox.hidden = false;
        showToast('Quote summary ready — choose WhatsApp or Email!');
      });
    }

    if (confEmailBtn) {
      confEmailBtn.addEventListener('click', async (e) => {
        if (!SITE_CONFIG.formEndpoint || !state.lastQuotePayload) return;
        e.preventDefault();
        const titleEl = confEmailBtn.querySelector('strong');
        const origTitle = titleEl ? titleEl.textContent : '';
        if (titleEl) titleEl.textContent = 'Sending Email...';

        try {
          const response = await fetch(SITE_CONFIG.formEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(state.lastQuotePayload)
          });

          if (response.ok) {
            showToast('Quote request emailed directly to Ameera Guest House!');
          } else {
            window.location.href = confEmailBtn.href;
          }
        } catch {
          window.location.href = confEmailBtn.href;
        } finally {
          if (titleEl) titleEl.textContent = origTitle;
        }
      });
    }

    if (confCopyBtn) {
      confCopyBtn.addEventListener('click', async () => {
        const text = state.lastQuoteText || '';
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          showToast('Quote summary copied to clipboard.');
        } catch {
          showToast('Please use Send via WhatsApp or Send via Email.');
        }
      });
    }

    if (confEditBtn) {
      confEditBtn.addEventListener('click', () => {
        if (confirmationBox) confirmationBox.hidden = true;
        if (bookingForm) bookingForm.hidden = false;
      });
    }

    if (confResetBtn) {
      confResetBtn.addEventListener('click', resetQuoteDraft);
    }

    // Gallery Lightbox
    document.querySelectorAll('[data-gallery-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.dataset.galleryIndex || 0));
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => openLightbox(state.activeGalleryIndex - 1));
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => openLightbox(state.activeGalleryIndex + 1));
    }
    if (lightboxModal) {
      lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) closeLightbox();
      });
    }

    if (galleryToggleBtn && extraGalleryItems.length) {
      galleryToggleBtn.addEventListener('click', () => {
        const isExpanded = galleryToggleBtn.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !isExpanded;
        extraGalleryItems.forEach((item) => {
          item.hidden = !nextExpanded;
        });
        galleryToggleBtn.setAttribute('aria-expanded', String(nextExpanded));
        galleryToggleBtn.textContent = nextExpanded
          ? 'Show Fewer Photos'
          : `View All ${SITE_CONFIG.gallery.length} Photos (+${extraGalleryItems.length})`;
      });
    }

    // Global Keyboard Controls (Escape & Lightbox Arrows)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (datePopover && !datePopover.hidden) closeDatePopover();
        if (mobileDrawer?.classList.contains('is-open')) closeMobileDrawer();
        if (roomModal && !roomModal.hidden) closeRoomModal();
        if (lightboxModal && !lightboxModal.hidden) closeLightbox();
      } else if (lightboxModal && !lightboxModal.hidden) {
        if (e.key === 'ArrowLeft') openLightbox(state.activeGalleryIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(state.activeGalleryIndex + 1);
      }
    });

    // Custom Calendar Popover Controls
    dateTriggerBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetId = btn.dataset.dateTrigger;
        const inputEl = targetId ? document.getElementById(targetId) : null;
        if (inputEl) openDatePopover(inputEl, btn);
      });
    });

    if (datePopover) {
      datePopover.addEventListener('click', (e) => {
        e.stopPropagation();
        const navBtn = e.target.closest('[data-cal-nav]');
        if (navBtn && !navBtn.disabled) {
          const step = Number(navBtn.dataset.calNav || 0);
          const next = new Date(state.popoverYear, state.popoverMonth + step, 1);
          state.popoverYear = next.getFullYear();
          state.popoverMonth = next.getMonth();
          renderDatePopover();
          return;
        }

        const dayBtn = e.target.closest('[data-pick-date]');
        if (dayBtn && !dayBtn.disabled) {
          selectDateFromPopover(dayBtn.dataset.pickDate);
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!datePopover || datePopover.hidden) return;
      if (!datePopover.contains(e.target) && !e.target.closest('[data-date-trigger]')) {
        closeDatePopover();
      }
    });

    window.addEventListener('scroll', () => {
      if (datePopover && !datePopover.hidden) positionDatePopover();
    }, { passive: true });

    window.addEventListener('resize', () => {
      measureBrandMetrics();
      applyScrollVisuals();
      if (datePopover && !datePopover.hidden) positionDatePopover();
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isExpanded));
        panel.hidden = isExpanded;
      });
    });
  }

  // Scroll Reveal Observer with Immediate Fallback
  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  // Transfers Overhead Drone Boat Arrival Sequence
  function initTransferDroneSequence() {
    const transfersSection = document.getElementById('transfers');
    const replayBoatBtn = document.getElementById('replay-boat-btn');
    if (!transfersSection) return;

    function triggerTransferArrival() {
      transfersSection.classList.add('is-arriving');
    }

    function replayTransferArrival() {
      if (prefersReducedMotion) {
        triggerTransferArrival();
        return;
      }
      transfersSection.classList.remove('is-arriving');
      void transfersSection.offsetWidth;
      transfersSection.classList.add('is-arriving');
    }

    if (replayBoatBtn) {
      replayBoatBtn.addEventListener('click', replayTransferArrival);
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      triggerTransferArrival();
      return;
    }

    if (window.location.hash === '#transfers') {
      triggerTransferArrival();
    }

    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#transfers') {
        triggerTransferArrival();
      }
    });

    const transferObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerTransferArrival();
            transferObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -15px 0px' }
    );

    transferObserver.observe(transfersSection);
  }

  // Boot
  initializeDefaults();
  setMealPlan('bb', true);
  loadQuoteDraft();
  renderExcursionMenu(state.activeExcursionCategory);
  renderSelectedExcursions();
  updateStayEstimate();
  bindEvents();
  initScrollReveals();
  initTransferDroneSequence();
})();
