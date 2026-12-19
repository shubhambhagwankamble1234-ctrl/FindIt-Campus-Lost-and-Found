import type { FeedbackEntry, FoundItem } from '../types';

export const HERO_IMAGE_URL = '/src/assets/images/hero_campus_desk_1797666160422.jpg';

export const INITIAL_ITEMS: FoundItem[] = [
  {
    id: 'item-calc-101',
    name: 'Scientific Calculator',
    category: 'Electronics',
    location: 'Engineering Block B — Room 204',
    dateFound: '2026-12-17',
    shortDescription: 'Matte dark-slate scientific calculator left on a second-row lecture desk.',
    description:
      'Found on a window-side desk in Room 204 immediately after the afternoon calculus lecture. The LCD display and keypad are intact with no visible cracks. Stored safely at the campus demo desk pending owner verification.',
    status: 'Available',
    imageUrl: '/src/assets/images/item_calculator_1797666162076.jpg',
    visualKey: 'calculator',
    createdAt: 1797580800000,
  },
  {
    id: 'item-bottle-102',
    name: 'Blue Water Bottle',
    category: 'Personal',
    location: 'Central Library — Quiet Reading Wing',
    dateFound: '2026-12-16',
    shortDescription: 'Cobalt-blue insulated stainless steel flask with brushed metal screw cap.',
    description:
      'Discovered beside study carrel #14 near the north staircase in the Central Library. It is a matte cobalt-blue 750 ml double-walled steel bottle with a steel loop handle. Cleaned externally and kept with lost items.',
    status: 'Available',
    imageUrl: '/src/assets/images/item_water_bottle_1797666162361.jpg',
    visualKey: 'water-bottle',
    createdAt: 1797494400000,
  },
  {
    id: 'item-bag-103',
    name: 'Black Backpack',
    category: 'Accessories',
    location: 'Main Cafeteria — Outdoor Seating',
    dateFound: '2026-12-15',
    shortDescription: 'Structured matte black canvas daypack with dark gunmetal zippers.',
    description:
      'Found leaning against a shaded bench outside the Main Cafeteria around 4:30 PM. Contains a blank spiral folder and a spare umbrella; no wallet or student ID was inside. Please describe the key tag or pocket contents when claiming.',
    status: 'Available',
    imageUrl: '/src/assets/images/item_backpack_1797666162924.jpg',
    visualKey: 'backpack',
    createdAt: 1797408000000,
  },
  {
    id: 'item-math-104',
    name: 'Engineering Mathematics Notebook',
    category: 'ID & Books',
    location: 'Lecture Hall Complex — Hall C',
    dateFound: '2026-12-14',
    shortDescription: 'Hardbound ruled notebook containing Laplace transform and matrix lecture notes.',
    description:
      'Left behind on the back row of Lecture Hall C following the morning tutorial. The dark navy cover has neat divider tabs for Units 1 through 4. No full student name is written on the front flyleaf, so mention a specific page note to verify ownership.',
    status: 'Available',
    visualKey: 'math-notebook',
    createdAt: 1797321600000,
  },
  {
    id: 'item-earbuds-105',
    name: 'Wireless Earbuds Case',
    category: 'Electronics',
    location: 'Campus Sports Pavilion — Bleachers',
    dateFound: '2026-12-13',
    shortDescription: 'Matte white charging case containing both wireless earbuds.',
    description:
      'Picked up from the lower bleacher row overlooking the indoor badminton court. Both earbuds sit cleanly inside the white magnetic case and hold charge. To claim, share the Bluetooth pairing name or a small identifying mark on the hinge.',
    status: 'Claim Requested',
    imageUrl: '/src/assets/images/item_earbuds_1797666163129.jpg',
    visualKey: 'earbuds',
    createdAt: 1797235200000,
  },
  {
    id: 'item-notebook-106',
    name: 'Student Notebook',
    category: 'Stationery',
    location: 'Computer Lab 2 — Row D',
    dateFound: '2026-12-12',
    shortDescription: 'A5 dot-grid softcover notebook with indigo elastic closure band.',
    description:
      'Found next to workstation D-08 in Computer Lab 2 after the evening programming session. Roughly half filled with flowcharts, algorithm sketches, and sticky bookmarks in blue and gray.',
    status: 'Available',
    visualKey: 'student-notebook',
    createdAt: 1797148800000,
  },
  {
    id: 'item-wallet-107',
    name: 'Black Wallet',
    category: 'Personal',
    location: 'Main Gate Bus Stop — Bench 2',
    dateFound: '2026-12-10',
    shortDescription: 'Slim matte black pebbled leather bifold wallet found before evening rush.',
    description:
      'Turned in near Bench 2 by the campus shuttle stop. For student privacy, no card numbers or personal identifiers are listed on this board. Verified ownership confirmation is required before release.',
    status: 'Claimed',
    imageUrl: '/src/assets/images/item_wallet_1797666162146.jpg',
    visualKey: 'wallet',
    createdAt: 1796976000000,
  },
  {
    id: 'item-draw-108',
    name: 'Drawing Instruments Box',
    category: 'Stationery',
    location: 'Mechanical Workshop — Drafting Studio',
    dateFound: '2026-12-11',
    shortDescription: 'Compact steel geometry and drafting compass case with divider set.',
    description:
      'Located beside drafting table #6 in the ground-floor studio. Includes a precision bow compass, divider, extension bar, spare lead tube, and miniature screwdriver nestled in a fitted tray.',
    status: 'Available',
    visualKey: 'drawing-box',
    createdAt: 1797062400000,
  },
];

export const INITIAL_FEEDBACK: FeedbackEntry[] = [
  {
    id: 'fb-demo-1',
    studentName: 'Aarav Kulkarni',
    department: 'Mechanical Engineering · Demo Testimonial',
    rating: 5,
    message:
      'Spotting my calculator right away without scrolling through crowded group chats saved me right before mid-semester exams.',
    createdAt: 1797494400000,
    isDemo: true,
  },
  {
    id: 'fb-demo-2',
    studentName: 'Meera Deshmukh',
    department: 'Computer Science · Demo Testimonial',
    rating: 5,
    message:
      'Reporting a notebook took less than a minute, and keeping finder contact details off the public card feels thoughtful.',
    createdAt: 1797321600000,
    isDemo: true,
  },
  {
    id: 'fb-demo-3',
    studentName: 'Rohan Verma',
    department: 'Civil Engineering · Demo Testimonial',
    rating: 4,
    message:
      'Having Hindi and Marathi right inside the board makes it easy for everyone on campus to check lost belongings quickly.',
    createdAt: 1797148800000,
    isDemo: true,
  },
];
