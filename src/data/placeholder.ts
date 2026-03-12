export const heroSlides = [
  {
    id: 1,
    image: '/images/hero/nature.png',
    title: 'Conserving Nature, One Tree at a Time',
    description: 'Join our mission to restore forests, protect biodiversity, and create a greener future for generations to come.',
    cta: 'Read More',
    slug: 'nature-conservation',
  },
  {
    id: 2,
    image: '/images/hero/education.png',
    title: 'Empowering Communities Through Education',
    description: 'Bringing quality education to underserved communities, empowering children with knowledge and hope.',
    cta: 'Read More',
    slug: 'education-program',
  },
  {
    id: 3,
    image: '/images/hero/healthcare.png',
    title: 'Healthcare For Every Village',
    description: 'Providing free medical camps and essential healthcare services to remote villages across the country.',
    cta: 'Read More',
    slug: 'healthcare-initiative',
  },
  {
    id: 4,
    image: '/images/hero/distribution.png',
    title: 'Standing Together in Times of Need',
    description: 'Distributing essential supplies, food, and clothing to families affected by disasters and poverty.',
    cta: 'Read More',
    slug: 'village-distribution',
  },
];

export const teamMembers = [
  {
    id: 1,
    name: 'Aarav Sharma',
    role: 'Founder & Director',
    bio: 'A passionate environmentalist with 15+ years of experience in grassroots conservation and community development.',
    image: '/images/team/founder1.png',
  },
  {
    id: 2,
    name: 'Priya Nair',
    role: 'Co-Founder & Program Lead',
    bio: 'Former educator turned social entrepreneur. Leads all education and healthcare outreach programs.',
    image: '/images/team/founder2.png',
  },
  {
    id: 3,
    name: 'Rajesh Kumar',
    role: 'Head of Operations',
    bio: 'Expert in logistics and campaign management. Ensures smooth execution of all distribution drives.',
    image: '/images/team/founder3.png',
  },
  {
    id: 4,
    name: 'Meera Patel',
    role: 'Community Outreach Manager',
    bio: 'Connects with local communities to identify needs and build lasting partnerships for social change.',
    image: '/images/team/founder4.png',
  },
];

export const volunteers = [
  { id: 1, name: 'Ankit Verma', contribution: 'Tree Planting Drive Lead', image: '/images/team/vol1.png' },
  { id: 2, name: 'Sneha Gupta', contribution: 'Education Program Volunteer', image: '/images/team/vol2.png' },
  { id: 3, name: 'Vikram Singh', contribution: 'Healthcare Camp Coordinator', image: '/images/team/vol3.png' },
  { id: 4, name: 'Kavya Reddy', contribution: 'Social Media & Outreach', image: '/images/team/vol4.png' },
  { id: 5, name: 'Rohit Das', contribution: 'Field Operations Support', image: '/images/team/vol5.png' },
  { id: 6, name: 'Fatima Sheikh', contribution: 'Women Empowerment Programs', image: '/images/team/vol6.png' },
];

export const allCampaigns = [
  {
    id: 1,
    title: 'Green Valley Reforestation',
    summary: 'Planted 10,000 trees across 5 villages in Uttarakhand, restoring degraded forest land and creating green corridors for wildlife.',
    description: `The Green Valley Reforestation campaign was one of our most ambitious environmental projects to date. Spanning across five villages in the Garhwal region of Uttarakhand, this initiative aimed to restore degraded forest land that had been affected by decades of deforestation and climate change.

Over the course of three months, our team of 150 volunteers worked alongside local communities to plant over 10,000 native tree saplings including Deodar, Rhododendron, and Oak species. The project not only focused on tree planting but also included soil conservation measures, water harvesting structures, and creating nurseries managed by women's self-help groups.

The reforestation effort has already begun showing results — local water sources that had dried up are slowly reviving, bird species are returning, and the community has reported cooler temperatures in the reforested areas. We also conducted environmental education workshops in local schools, empowering the next generation to become guardians of their forests.`,
    date: '2025-12-15',
    image: '/images/campaigns/environment.png',
    slug: 'green-valley-reforestation',
    category: 'Environment',
    location: 'Uttarakhand, India',
    gallery: [
      '/images/hero/nature.png',
      '/images/campaigns/environment.png',
      '/images/about/about.png',
      '/images/hero/distribution.png',
    ],
    impact: {
      villagesReached: 5,
      volunteersInvolved: 150,
      donationsCollected: '₹12,50,000',
      suppliesDistributed: '10,000 saplings',
    },
  },
  {
    id: 2,
    title: 'Rural Literacy Mission',
    summary: 'Established 3 community learning centers in Rajasthan, providing free education to over 500 children in remote areas.',
    description: `The Rural Literacy Mission is our flagship education initiative that aims to bridge the education gap in some of India's most remote villages. In Rajasthan, where dropout rates remain high especially among girls, we established three community learning centers equipped with books, digital learning tools, and trained educators.

Each center serves approximately 150-200 children aged 5-14, offering after-school tutoring, weekend workshops, and summer camps. Our curriculum goes beyond traditional academics — we incorporate life skills training, digital literacy, creative arts, and environmental awareness.

A key highlight of this initiative has been the women's literacy program, which runs parallel to the children's education. Over 80 women have enrolled in basic literacy and numeracy courses, many learning to read and write for the first time. The centers also serve as community gathering spaces where village meetings, health awareness talks, and skill development workshops are regularly conducted.`,
    date: '2025-11-28',
    image: '/images/hero/education.png',
    slug: 'rural-literacy-mission',
    category: 'Education',
    location: 'Rajasthan, India',
    gallery: [
      '/images/hero/education.png',
      '/images/about/about.png',
      '/images/hero/nature.png',
      '/images/hero/healthcare.png',
    ],
    impact: {
      villagesReached: 8,
      volunteersInvolved: 45,
      donationsCollected: '₹8,75,000',
      suppliesDistributed: '3,000 books & supplies',
    },
  },
  {
    id: 3,
    title: 'Winter Relief Distribution',
    summary: 'Distributed warm clothing, blankets, and food supplies to 2,000+ families in flood-affected regions of Bihar.',
    description: `When devastating floods hit Bihar in late 2025, Happy Earth Foundation mobilized within 48 hours to provide critical relief to affected communities. Our Winter Relief Distribution campaign reached over 2,000 families across 15 villages in the Darbhanga and Madhubani districts.

The distribution included warm blankets, winter clothing for adults and children, dry ration kits sufficient for two weeks, clean drinking water, basic medicines, and hygiene kits. We also set up temporary medical camps in collaboration with local health workers to address immediate health concerns including waterborne diseases and respiratory issues.

Beyond immediate relief, our team conducted damage assessments and helped families file for government assistance. We also initiated a reconstruction support program, providing building materials and labor assistance to help families rebuild their homes. The camp also established a child-friendly space where children could play and receive emotional support during the difficult period.`,
    date: '2025-11-10',
    image: '/images/hero/distribution.png',
    slug: 'winter-relief-distribution',
    category: 'Social Welfare',
    location: 'Bihar, India',
    gallery: [
      '/images/hero/distribution.png',
      '/images/hero/healthcare.png',
      '/images/about/about.png',
      '/images/campaigns/environment.png',
    ],
    impact: {
      villagesReached: 15,
      volunteersInvolved: 200,
      donationsCollected: '₹18,00,000',
      suppliesDistributed: '5,000+ kits',
    },
  },
  {
    id: 4,
    title: 'Clean River Campaign',
    summary: 'Organized massive river cleanup drives along 12 km of riverbank, removing over 5 tons of plastic waste.',
    description: `The Clean River Campaign targeted the alarming pollution levels in the Yamuna river tributaries near Delhi. Volunteers spent weekends over two months cleaning riverbanks, removing plastic waste, and planting riparian vegetation to prevent soil erosion.

This campaign brought together corporate volunteers, student groups, and local fishing communities in a unified effort to reclaim their waterways. Educational workshops on waste management and plastic alternatives were conducted in nearby communities.`,
    date: '2025-10-05',
    image: '/images/campaigns/environment.png',
    slug: 'clean-river-campaign',
    category: 'Environment',
    location: 'Delhi NCR, India',
    gallery: [
      '/images/campaigns/environment.png',
      '/images/hero/nature.png',
      '/images/about/about.png',
    ],
    impact: {
      villagesReached: 6,
      volunteersInvolved: 320,
      donationsCollected: '₹5,00,000',
      suppliesDistributed: '5 tons waste removed',
    },
  },
  {
    id: 5,
    title: 'Mobile Health Clinic',
    summary: 'Launched a mobile health clinic serving 3,000+ patients in remote tribal areas with zero access to healthcare.',
    description: `Our Mobile Health Clinic initiative brings healthcare directly to communities that have no access to medical facilities. A fully equipped van with a doctor, nurse, and pharmacist travels to remote tribal areas in Jharkhand, providing free consultations, basic diagnostics, medications, and health education.

The clinic operates 5 days a week, visiting different villages on a rotating schedule. It has become a lifeline for communities where the nearest hospital is often 50+ kilometers away.`,
    date: '2025-09-20',
    image: '/images/hero/healthcare.png',
    slug: 'mobile-health-clinic',
    category: 'Healthcare',
    location: 'Jharkhand, India',
    gallery: [
      '/images/hero/healthcare.png',
      '/images/hero/distribution.png',
      '/images/about/about.png',
    ],
    impact: {
      villagesReached: 22,
      volunteersInvolved: 35,
      donationsCollected: '₹15,00,000',
      suppliesDistributed: '3,000+ consultations',
    },
  },
  {
    id: 6,
    title: 'Women Empowerment Workshop',
    summary: 'Conducted skill development workshops for 200+ rural women, teaching tailoring, handicrafts, and financial literacy.',
    description: `The Women Empowerment Workshop series in Madhya Pradesh focused on providing rural women with practical skills to generate independent income. Over three months, 200+ women participated in workshops covering tailoring, handicraft production, basic accounting, digital payments, and entrepreneurship.

Participants received starter kits including sewing machines and raw materials. Several women have since started small businesses, contributing to their family income and gaining financial independence.`,
    date: '2025-08-12',
    image: '/images/about/about.png',
    slug: 'women-empowerment-workshop',
    category: 'Social Welfare',
    location: 'Madhya Pradesh, India',
    gallery: [
      '/images/about/about.png',
      '/images/hero/education.png',
      '/images/hero/distribution.png',
    ],
    impact: {
      villagesReached: 10,
      volunteersInvolved: 25,
      donationsCollected: '₹6,50,000',
      suppliesDistributed: '200 starter kits',
    },
  },
];

export const recentCampaigns = allCampaigns.slice(0, 3);

export const impactStats = [
  { label: 'Villages Reached', value: 250, icon: 'village', suffix: '+' },
  { label: 'Trees Planted', value: 50000, icon: 'tree', suffix: '+' },
  { label: 'Volunteers', value: 1200, icon: 'volunteer', suffix: '+' },
  { label: 'Lives Impacted', value: 100000, icon: 'heart', suffix: '+' },
  { label: 'Campaigns', value: 85, icon: 'campaign', suffix: '+' },
  { label: 'Donations Received', value: 25, icon: 'donation', suffix: 'L+' },
];

export const donationPresets = [100, 500, 1000, 5000];
