export const PHONE = '9890983035'
export const EMAIL = 'rashtriyanursing@gmail.com'
export const ADDRESS_LINES = [
  'Angad Nagar, Bamanwada',
  'Tah-Rajura, Dist-Chandrapur',
  'Maharashtra – 442905',
]
export const SCHOOL_CODE = '824'
export const LOGO = '/images/image copy copy copy copy copy.png'

export const NAV = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT US', to: '/about' },
  {
    label: 'COURSES', to: '/courses',
    children: [
      { label: 'ANM', to: '/courses/anm' },
      { label: 'GNM', to: '/courses/gnm' },
    ],
  },
  { label: 'FACILITIES', to: '/facilities' },
  { label: 'GALLERY', to: '/gallery' },
  { label: 'ADMISSION', to: '/admission' },
  {
    label: 'FACULTY', to: '/faculty',
    children: [
      { label: 'Teaching Faculty', to: '/faculty/teaching' },
      { label: 'Non-Teaching Faculty', to: '/faculty/non-teaching' },
    ],
  },
  { label: 'CAMPUS LIFE', to: '/campus-life' },
  { label: 'CONTACT', to: '/contact' },
]

export const HERO_SLIDES = [
  'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=1920',
]

export const COURSES = [
  {
    slug: 'anm',
    title: 'ANM',
    fullTitle: 'Auxiliary Nurse Midwifery',
    duration: '2 Years',
    seats: 40,
    established: '2012',
    eligibility: '10+2 (Arts / Science / Commerce)',
    fee: '₹45,000 / year',
    overview:
      'A 2-year diploma program focused on community health, midwifery and primary healthcare training for rural and urban settings. ANMs play a critical role in primary healthcare, maternal and child health, and immunization programs.',
    highlights: [
      'Community health & midwifery training',
      'Practical clinical experience',
      'Recognized curriculum',
      'Govt. job opportunities',
    ],
    image: 'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    slug: 'gnm',
    title: 'GNM',
    fullTitle: 'General Nursing & Midwifery',
    duration: '3.5 Years',
    seats: 80,
    established: '2024',
    eligibility: '10+2 with Science (PCB)',
    fee: '₹65,000 / year',
    overview:
      'A 3.5-year diploma program preparing students for comprehensive nursing care across hospitals, clinics and community health. Includes hospital clinical rotations and a 6-month internship.',
    highlights: [
      'Comprehensive nursing & midwifery',
      'Hospital clinical rotations',
      '6-month internship included',
      'State Council approved',
    ],
    image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
]

export const FACILITIES = [
  { image: '/images/facilities-nursing-lab.png', title: 'Nursing Lab', desc: 'Fully equipped fundamental nursing laboratory for practical training.' },
  { image: '/images/facilities-clinical-training.png', title: 'Clinical Training', desc: 'Hospital tie-ups for hands-on clinical experience and rotations.' },
  { image: '/images/facilities-library.png', title: 'Library', desc: 'Extensive collection of nursing textbooks, journals and references.' },
  { image: '/images/facilities-faculty.png', title: 'Experienced Faculty', desc: 'Qualified and dedicated teaching staff with clinical expertise.' },
  { image: '/images/facilities-smart-classroom.png', title: 'Smart Classrooms', desc: 'Modern classrooms with audio-visual teaching aids.' },
  { image: '/images/facilities-hostel.png', title: 'Hostel Facility', desc: 'Safe and comfortable hostel accommodation for students.' },
  { image: '/images/facilities-mess-canteen.png', title: 'Mess & Canteen', desc: 'Hygienic and nutritious meals for resident students.' },
  { image: '/images/facilities-transport.png', title: 'Transport', desc: 'Transport facility connecting campus to clinical sites.' },
]

export const FACILITY_DETAILS = [
  {
    title: 'Advanced Nursing Labs',
    desc: 'State-of-the-art simulation labs equipped with high-fidelity mannequins, IV trainers, and clinical procedure sets. Students practice real-world scenarios in a safe, controlled environment before entering hospitals.',
    image: '/images/facilities-nursing-lab.png',
    features: ['Simulation Mannequins', 'IV Trainers', 'Procedure Sets', '24/7 Access'],
  },
  {
    title: 'Central Library',
    desc: 'A comprehensive library stocked with over 10,000 volumes of nursing and medical textbooks, journals, and research publications. Digital resources and e-library access available round the clock.',
    image: '/images/facilities-library.png',
    features: ['10,000+ Books', 'Digital Library', 'Research Journals', 'Quiet Study Zone'],
  },
  {
    title: 'Hostel Facilities',
    desc: 'Safe, comfortable, and modern hostel accommodation available for both boys and girls. Facilities include furnished rooms, 24/7 security, mess with nutritious meals, Wi-Fi, and recreational areas.',
    image: '/images/facilities-hostel.png',
    features: ['Fully Furnished', '24/7 Security', 'Mess Facility', 'High-Speed Wi-Fi'],
  },
  {
    title: 'Clinical Training',
    desc: 'A modern clinical training facility with 60+ workstations, high-speed internet, and nursing software including EHR training systems, medical databases, and e-learning platforms.',
    image: '/images/facilities-clinical-training.png',
    features: ['60+ Stations', 'High-Speed Internet', 'EHR Software', 'E-Learning Access'],
  },
  {
    title: 'Smart Classrooms',
    desc: 'Fully air-conditioned smart classrooms with interactive projectors, digital boards, audio-visual equipment, and ergonomic seating designed for optimal learning and engagement.',
    image: '/images/facilities-smart-classroom.png',
    features: ['Smart Boards', 'AC Halls', 'Audio-Visual', 'Live Streaming'],
  },
  {
    title: 'Experienced Faculty',
    desc: 'Our dedicated team of qualified nursing educators with extensive clinical expertise committed to mentoring the next generation of healthcare professionals.',
    image: '/images/facilities-faculty.png',
    features: ['Expert Faculty', 'Clinical Background', 'Mentorship', 'Industry Experience'],
  },
  {
    title: 'Transport',
    desc: 'A fleet of modern buses providing safe and convenient transportation to clinical postings, hospital sites, and the city center. GPS-tracked vehicles for student safety.',
    image: '/images/facilities-transport.png',
    features: ['AC Buses', 'GPS Tracking', 'City Coverage', 'Clinical Routes'],
  },
  {
    title: 'Mess & Canteen',
    desc: 'A spacious, hygienic cafeteria serving nutritious vegetarian and non-vegetarian meals. The menu is designed by a nutritionist to support the health needs of student nurses.',
    image: '/images/facilities-mess-canteen.png',
    features: ['Nutritious Menu', 'Hygienic Kitchen', 'Affordable Prices', 'Seating for 200'],
  },
]

export const GALLERY = [
  { src: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Nursing Practical Training' },
  { src: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Laboratory Session' },
  { src: 'https://images.pexels.com/photos/2569623/pexels-photo-2569623.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'College Event' },
  { src: 'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'ANM Students' },
  { src: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Campus Building' },
  { src: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Healthcare Education' },
  { src: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Nursing Simulation Lab' },
  { src: 'https://images.pexels.com/photos/2041540/pexels-photo-2041540.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'College Library' },
  { src: 'https://images.pexels.com/photos/1564506/pexels-photo-1564506.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Smart Classroom' },
  { src: 'https://images.pexels.com/photos/3845806/pexels-photo-3845806.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Nurses Day Celebration' },
  { src: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Convocation 2025' },
  { src: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800', cap: 'Computer Lab' },
]

export const TEACHING_FACULTY = [
  { name: 'Dr. Priya Sharma', designation: 'Principal', qualification: 'Ph.D in Nursing, M.Sc Nursing (OBG)', department: 'Obstetric & Gynecological Nursing', experience: '22 Years', image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Prof. Anita Desai', designation: 'Vice Principal', qualification: 'M.Sc Nursing (Medical-Surgical)', department: 'Medical-Surgical Nursing', experience: '18 Years', image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Dr. Rajesh Kumar', designation: 'Associate Professor', qualification: 'Ph.D, M.Sc Nursing (Community Health)', department: 'Community Health Nursing', experience: '16 Years', image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Ms. Sunita Patil', designation: 'Assistant Professor', qualification: 'M.Sc Nursing (Pediatrics)', department: 'Pediatric Nursing', experience: '12 Years', image: 'https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Dr. Meera Joshi', designation: 'Associate Professor', qualification: 'Ph.D, M.Sc Nursing (Psychiatry)', department: 'Psychiatric Nursing', experience: '14 Years', image: 'https://images.pexels.com/photos/5452296/pexels-photo-5452296.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Mr. Vikram Nair', designation: 'Assistant Professor', qualification: 'M.Sc Nursing (Critical Care)', department: 'Medical-Surgical Nursing', experience: '10 Years', image: 'https://images.pexels.com/photos/5452255/pexels-photo-5452255.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Ms. Kavita More', designation: 'Lecturer', qualification: 'M.Sc Nursing (OBG)', department: 'Obstetric & Gynecological Nursing', experience: '8 Years', image: 'https://images.pexels.com/photos/5452278/pexels-photo-5452278.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Dr. Sanjay Kulkarni', designation: 'Professor', qualification: 'MBBS, MD (Community Medicine)', department: 'Medical Science', experience: '20 Years', image: 'https://images.pexels.com/photos/5452299/pexels-photo-5452299.jpeg?auto=compress&cs=tinysrgb&w=400' },
]

export const NON_TEACHING_FACULTY = [
  { name: 'Mr. Ramesh Iyer', designation: 'Administrative Officer', qualification: 'M.A, MBA', department: 'Administration', experience: '15 Years', image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Ms. Sunita Rao', designation: 'Librarian', qualification: 'B.Lib, M.Lib', department: 'Library', experience: '10 Years', image: 'https://images.pexels.com/photos/5905915/pexels-photo-5905915.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Mr. Deepak Pawar', designation: 'Accountant', qualification: 'B.Com, M.Com', department: 'Accounts', experience: '12 Years', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Mr. Anil Jadhav', designation: 'Lab Technician', qualification: 'B.Sc (Microbiology)', department: 'Nursing Lab', experience: '7 Years', image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400' },
]

export const TESTIMONIALS = [
  { name: 'Priya Kamble', role: 'Alumni, ANM (2023)', currentRole: 'Staff Nurse, Civil Hospital, Chandrapur', rating: 5, text: 'Rashtriya Nursing School gave me the foundation to become a confident nurse. The faculty are deeply committed, the labs are excellent, and the clinical postings gave me real-world experience before I even graduated.', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Rohit Jadhav', role: 'Current Student, GNM Year 2', currentRole: 'Student, Rashtriya Nursing School', rating: 5, text: 'I joined GNM at Rashtriya Nursing School because of its reputation and I have not been disappointed. The professors are approachable, the hostel is clean and safe, and I genuinely look forward to my clinical postings.', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Sneha Pawar', role: 'Alumni, ANM (2021)', currentRole: 'Community Health Worker, PHC Rajura', rating: 5, text: 'The ANM program at Rashtriya Nursing School prepared me perfectly for my role as a community health worker. The practical training and community postings were invaluable. I owe my career to this institution.', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Anjali Borse', role: 'Current Student, ANM Year 1', currentRole: 'Student, Rashtriya Nursing School', rating: 5, text: 'I am a first-generation learner from a rural background and Rashtriya Nursing School made me feel completely at home. The teachers and the community environment are wonderful. I am excited about what the future holds.', image: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Mrs. Lata Shinde', role: 'Parent of ANM Student', currentRole: 'Parent', rating: 5, text: 'As a parent, I was worried about sending my daughter far from home, but the school hostel facilities and security gave me complete peace of mind. The faculty communicate regularly and I can see how much my daughter has grown.', image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Mr. Suresh Thakur', role: 'Parent of GNM Student', currentRole: 'Parent', rating: 5, text: 'We chose Rashtriya Nursing School for our son because of its excellent clinical training network. The placement support is outstanding. The management is transparent and supportive throughout.', image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200' },
]

export const CAMPUS_LIFE = [
  { title: 'Student Group Photo', desc: 'Diverse community of nursing students united in their passion for healthcare.', image: '/images/campus-student-group.png' },
  { title: 'College Events & Cultural Program', desc: 'Annual cultural festivals, Nurses Day celebrations, and talent showcases that bring the campus alive.', image: '/images/campus-events-cultural.png' },
  { title: 'Campus Building', desc: 'Modern nursing college campus with state-of-the-art facilities and infrastructure.', image: '/images/campus-building.png' },
  { title: 'Sports Activities', desc: 'Annual sports meet with athletics, team sports, and outdoor games across the school grounds.', image: '/images/campus-sports.png' },
  { title: 'Seminar / Workshop', desc: 'National-level seminars, BLS/CPR workshops, and guest lectures by healthcare experts.', image: '/images/campus-seminar-workshop.png' },
  { title: 'Practical Nursing Lab Training', desc: 'Hands-on practical training in modern nursing labs with advanced equipment and expert supervision.', image: '/images/campus-practical-lab.png' },
]
