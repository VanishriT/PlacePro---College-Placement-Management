/**
 * PlacePro – College Placement Management System
 * Relational Database Layer & Seed Data Store
 * Supports 12 Relational Entities, In-Memory Caching, LocalStorage Persistence & Join Helpers.
 */

const STORAGE_KEY = 'PlacePro_v1_database';

// Default Seed Data
const INITIAL_SEED_DATA = {
  admins: [
    {
      id: 'adm_1',
      name: 'Dr. K. S. Venkatesh',
      email: 'tpo@placepro.edu',
      role: 'Head of Training & Placement',
      department: 'Central Placement Cell',
      phone: '+91 98450 12345',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'adm_2',
      name: 'Prof. Ananya Roy',
      email: 'officer@placepro.edu',
      role: 'Placement Officer (CS & IT)',
      department: 'Department of Computer Science',
      phone: '+91 98450 67890',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
    }
  ],

  companies: [
    {
      id: 'comp_1',
      name: 'Google India',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
      website: 'https://careers.google.com',
      industry: 'Technology & Cloud',
      tier: 'Super Dream',
      rating: 4.9,
      contact_email: 'university-india@google.com',
      location: 'Bengaluru / Hyderabad',
      description: 'Global technology leader in search, cloud computing, artificial intelligence, and software engineering.'
    },
    {
      id: 'comp_2',
      name: 'Microsoft IDC',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
      website: 'https://careers.microsoft.com',
      industry: 'Software & Enterprise Cloud',
      tier: 'Super Dream',
      rating: 4.8,
      contact_email: 'campus-hiring@microsoft.com',
      location: 'Hyderabad / Noida / Bengaluru',
      description: 'Building empowering cloud tools, developer platforms, AI technologies, and Windows operating systems.'
    },
    {
      id: 'comp_3',
      name: 'Amazon Web Services',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
      website: 'https://amazon.jobs',
      industry: 'Cloud Infrastructure & E-Commerce',
      tier: 'Super Dream',
      rating: 4.7,
      contact_email: 'in-campus-recruitment@amazon.com',
      location: 'Bengaluru / Chennai',
      description: 'The world’s most comprehensive and broadly adopted cloud platform, offering over 200 fully featured services.'
    },
    {
      id: 'comp_4',
      name: 'Morgan Stanley',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Morgan_Stanley_Logo_1.svg',
      website: 'https://morganstanley.com/careers',
      industry: 'Investment Banking & FinTech',
      tier: 'Dream',
      rating: 4.7,
      contact_email: 'campus.india@morganstanley.com',
      location: 'Mumbai / Bengaluru',
      description: 'Global financial services firm providing investment banking, securities, wealth management and investment management services.'
    },
    {
      id: 'comp_5',
      name: 'Deloitte USI',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg',
      website: 'https://deloitte.com/careers',
      industry: 'Management & Technology Consulting',
      tier: 'Dream',
      rating: 4.5,
      contact_email: 'deloitte-campus@deloitte.com',
      location: 'Hyderabad / Bengaluru / Gurugram',
      description: 'Global leader in professional services providing audit, consulting, financial advisory, risk management, and tax services.'
    },
    {
      id: 'comp_6',
      name: 'Tata Consultancy Services',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg',
      website: 'https://tcs.com/careers',
      industry: 'IT Services & Digital Solutions',
      tier: 'Mass / Core',
      rating: 4.2,
      contact_email: 'campus.talent@tcs.com',
      location: 'Pan India (Multiple Locations)',
      description: 'An Indian multinational IT services and consulting company with a presence across 149 locations in 46 countries.'
    },
    {
      id: 'comp_7',
      name: 'Infosys Limited',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg',
      website: 'https://infosys.com/careers',
      industry: 'Next-Gen Digital Services',
      tier: 'Mass / Core',
      rating: 4.1,
      contact_email: 'talentacquisition@infosys.com',
      location: 'Mysuru / Bengaluru / Pune',
      description: 'Global leader in next-generation digital services and consulting enabling clients across 56 countries to navigate digital transformation.'
    },
    {
      id: 'comp_8',
      name: 'Larsen & Toubro (L&T)',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/L%26T.png',
      website: 'https://larsentoubro.com/corporate/careers',
      industry: 'Core Engineering & Construction',
      tier: 'Core',
      rating: 4.4,
      contact_email: 'careers@larsentoubro.com',
      location: 'Mumbai / Chennai / Vadodara',
      description: 'Indian multinational conglomerate company, with business interests in engineering, construction, manufacturing, and financial services.'
    }
  ],

  students: [
    {
      id: 'stud_1',
      usn: '1RV21CS042',
      name: 'Rahul Sharma',
      email: 'rahul.cs21@placepro.edu',
      phone: '+91 98765 43210',
      dob: '2003-05-14',
      gender: 'Male',
      department: 'Computer Science & Engineering',
      dept_code: 'CSE',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 8.95,
      tenth_percentage: 94.2,
      twelfth_percentage: 91.5,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_rahul_sharma.pdf',
      resume_name: 'Rahul_Sharma_Resume_2025.pdf',
      resume_size: '245 KB',
      resume_updated_at: '2026-08-15',
      bio: 'Enthusiastic Full Stack Developer & Competitive Programmer. Passionate about distributed systems, microservices, and modern web architectures.',
      placement_status: 'Placed',
      placed_company_id: 'comp_2',
      package_lpa: 28.5,
      created_at: '2026-07-01'
    },
    {
      id: 'stud_2',
      usn: '1RV21IS018',
      name: 'Priya Patel',
      email: 'priya.is21@placepro.edu',
      phone: '+91 98765 11223',
      dob: '2003-09-22',
      gender: 'Female',
      department: 'Information Science & Engineering',
      dept_code: 'ISE',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 9.32,
      tenth_percentage: 96.0,
      twelfth_percentage: 94.8,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_priya_patel.pdf',
      resume_name: 'Priya_Patel_SDE_Resume.pdf',
      resume_size: '310 KB',
      resume_updated_at: '2026-08-18',
      bio: 'Aspiring Cloud Architect & ML Engineer. Winner of Smart India Hackathon 2024. Active open-source contributor.',
      placement_status: 'In Process',
      placed_company_id: null,
      package_lpa: null,
      created_at: '2026-07-05'
    },
    {
      id: 'stud_3',
      usn: '1RV21EC085',
      name: 'Aditya Verma',
      email: 'aditya.ec21@placepro.edu',
      phone: '+91 98765 77889',
      dob: '2003-02-10',
      gender: 'Male',
      department: 'Electronics & Communication',
      dept_code: 'ECE',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 7.85,
      tenth_percentage: 86.5,
      twelfth_percentage: 82.0,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_aditya_verma.pdf',
      resume_name: 'Aditya_Verma_Hardware_Software.pdf',
      resume_size: '180 KB',
      resume_updated_at: '2026-08-10',
      bio: 'Embedded Systems & IoT specialist with solid grasp of C/C++, Verilog, and Microcontroller interfacing.',
      placement_status: 'In Process',
      placed_company_id: null,
      package_lpa: null,
      created_at: '2026-07-10'
    },
    {
      id: 'stud_4',
      usn: '1RV21AI033',
      name: 'Sneha Kulkarni',
      email: 'sneha.ai21@placepro.edu',
      phone: '+91 98765 99001',
      dob: '2003-11-05',
      gender: 'Female',
      department: 'Artificial Intelligence & Data Science',
      dept_code: 'AI&DS',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 9.60,
      tenth_percentage: 98.0,
      twelfth_percentage: 97.2,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_sneha_kulkarni.pdf',
      resume_name: 'Sneha_Kulkarni_DataScientist.pdf',
      resume_size: '420 KB',
      resume_updated_at: '2026-08-20',
      bio: 'Deep Learning and Natural Language Processing researcher. Published paper on LLM fine-tuning in IEEE 2024.',
      placement_status: 'Placed',
      placed_company_id: 'comp_1',
      package_lpa: 34.0,
      created_at: '2026-07-02'
    },
    {
      id: 'stud_5',
      usn: '1RV21ME062',
      name: 'Karthik Gowda',
      email: 'karthik.me21@placepro.edu',
      phone: '+91 98765 44332',
      dob: '2002-12-18',
      gender: 'Male',
      department: 'Mechanical Engineering',
      dept_code: 'MECH',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 7.20,
      tenth_percentage: 79.4,
      twelfth_percentage: 76.5,
      backlogs: 1,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_karthik_gowda.pdf',
      resume_name: 'Karthik_Gowda_DesignEng.pdf',
      resume_size: '290 KB',
      resume_updated_at: '2026-08-01',
      bio: 'CAD/CAM & CFD enthusiast with hands-on experience in SolidWorks, ANSYS, and Industrial Automation.',
      placement_status: 'Looking',
      placed_company_id: null,
      package_lpa: null,
      created_at: '2026-07-15'
    },
    {
      id: 'stud_6',
      usn: '1RV21CS104',
      name: 'Aishwarya Nair',
      email: 'aishwarya.cs21@placepro.edu',
      phone: '+91 98765 33445',
      dob: '2003-07-30',
      gender: 'Female',
      department: 'Computer Science & Engineering',
      dept_code: 'CSE',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 8.45,
      tenth_percentage: 91.0,
      twelfth_percentage: 88.5,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_aishwarya.pdf',
      resume_name: 'Aishwarya_Nair_FullStack.pdf',
      resume_size: '260 KB',
      resume_updated_at: '2026-08-12',
      bio: 'React, Node.js, and Cloud native engineer. Passionate about building accessible, beautiful UI/UX applications.',
      placement_status: 'In Process',
      placed_company_id: null,
      package_lpa: null,
      created_at: '2026-07-08'
    },
    {
      id: 'stud_7',
      usn: '1RV21CV015',
      name: 'Rohan Deshmukh',
      email: 'rohan.cv21@placepro.edu',
      phone: '+91 98765 88990',
      dob: '2002-08-14',
      gender: 'Male',
      department: 'Civil Engineering',
      dept_code: 'CIVIL',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 6.90,
      tenth_percentage: 75.0,
      twelfth_percentage: 71.0,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_rohan.pdf',
      resume_name: 'Rohan_Deshmukh_Structural.pdf',
      resume_size: '210 KB',
      resume_updated_at: '2026-07-28',
      bio: 'Structural Design and Project Estimation specialist with proficiency in AutoCAD and STAAD.Pro.',
      placement_status: 'Looking',
      placed_company_id: null,
      package_lpa: null,
      created_at: '2026-07-20'
    },
    {
      id: 'stud_8',
      usn: '1RV21IS092',
      name: 'Tanvi Saxena',
      email: 'tanvi.is21@placepro.edu',
      phone: '+91 98765 66778',
      dob: '2003-04-19',
      gender: 'Female',
      department: 'Information Science & Engineering',
      dept_code: 'ISE',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 8.70,
      tenth_percentage: 92.5,
      twelfth_percentage: 89.0,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_tanvi.pdf',
      resume_name: 'Tanvi_Saxena_Backend.pdf',
      resume_size: '305 KB',
      resume_updated_at: '2026-08-14',
      bio: 'Backend specialist with high expertise in Golang, Java Spring Boot, and PostgreSQL distributed DBs.',
      placement_status: 'Placed',
      placed_company_id: 'comp_4',
      package_lpa: 22.0,
      created_at: '2026-07-04'
    },
    {
      id: 'stud_9',
      usn: '1RV21EC044',
      name: 'Manish Hegde',
      email: 'manish.ec21@placepro.edu',
      phone: '+91 98765 22334',
      dob: '2003-01-25',
      gender: 'Male',
      department: 'Electronics & Communication',
      dept_code: 'ECE',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 6.40,
      tenth_percentage: 68.0,
      twelfth_percentage: 65.5,
      backlogs: 2,
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_manish.pdf',
      resume_name: 'Manish_Hegde_ECE.pdf',
      resume_size: '195 KB',
      resume_updated_at: '2026-08-05',
      bio: 'Enthusiastic learner working hard on clearing backlogs and mastering Python, Networking, and Linux systems.',
      placement_status: 'Looking',
      placed_company_id: null,
      package_lpa: null,
      created_at: '2026-07-22'
    },
    {
      id: 'stud_10',
      usn: '1RV21AI012',
      name: 'Varun S.',
      email: 'varun.ai21@placepro.edu',
      phone: '+91 98765 55667',
      dob: '2003-10-11',
      gender: 'Male',
      department: 'Artificial Intelligence & Data Science',
      dept_code: 'AI&DS',
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: 8.10,
      tenth_percentage: 87.0,
      twelfth_percentage: 84.0,
      backlogs: 0,
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
      resume_url: 'resume_varun.pdf',
      resume_name: 'Varun_S_AI_Dev.pdf',
      resume_size: '350 KB',
      resume_updated_at: '2026-08-16',
      bio: 'Computer Vision developer with experience in OpenCV, PyTorch, and Edge AI deployment on NVIDIA Jetson.',
      placement_status: 'In Process',
      placed_company_id: null,
      package_lpa: null,
      created_at: '2026-07-12'
    }
  ],

  jobs: [
    {
      id: 'job_1',
      company_id: 'comp_1',
      title: 'Software Development Engineer - I (Frontend & Systems)',
      role_type: 'Full Time',
      work_mode: 'Hybrid',
      location: 'Bengaluru, Karnataka',
      salary_lpa: 32.5,
      stipend_pm: 120000,
      vacancies: 8,
      deadline: '2026-09-15',
      status: 'Active',
      description: 'Join Google’s world-class engineering team to build next-generation web applications, cloud scale tools, and intuitive digital interfaces used by billions daily.',
      responsibilities: 'Design and develop robust web applications, optimize client-side performance, collaborate with UX designers and backend infrastructure teams.',
      created_at: '2026-08-01'
    },
    {
      id: 'job_2',
      company_id: 'comp_2',
      title: 'Cloud Software Engineer (Azure Core & AI)',
      role_type: 'Full Time',
      work_mode: 'Hybrid',
      location: 'Hyderabad, Telangana',
      salary_lpa: 28.0,
      stipend_pm: 100000,
      vacancies: 12,
      deadline: '2026-09-20',
      status: 'Active',
      description: 'Engineer high-throughput distributed systems, Azure AI integration pipelines, and resilient hyper-scale cloud microservices.',
      responsibilities: 'Write scalable C#, C++, or Go code, participate in code reviews, monitor production microservices, build observability tooling.',
      created_at: '2026-08-05'
    },
    {
      id: 'job_3',
      company_id: 'comp_3',
      title: 'SDE - Cloud & Infrastructure Services',
      role_type: 'Full Time',
      work_mode: 'On-site',
      location: 'Bengaluru, Karnataka',
      salary_lpa: 30.0,
      stipend_pm: 110000,
      vacancies: 15,
      deadline: '2026-09-18',
      status: 'Active',
      description: 'Work at the cutting edge of AWS serverless, container orchestration, and real-time event-driven distributed architectures.',
      responsibilities: 'Build low-latency APIs in Java/Python, manage database sharding, lead automated CI/CD pipeline deployments.',
      created_at: '2026-08-08'
    },
    {
      id: 'job_4',
      company_id: 'comp_4',
      title: 'Technology Analyst - Quantitative & FinTech',
      role_type: 'Full Time',
      work_mode: 'Hybrid',
      location: 'Mumbai, Maharashtra',
      salary_lpa: 24.0,
      stipend_pm: 90000,
      vacancies: 10,
      deadline: '2026-09-25',
      status: 'Active',
      description: 'Develop algorithmic trading systems, risk analytics engines, and ultra-secure transaction pipelines for premier financial markets.',
      responsibilities: 'Implement algorithmic models in Python/C++, optimize relational & time-series SQL databases, ensure strict compliance & low latency.',
      created_at: '2026-08-10'
    },
    {
      id: 'job_5',
      company_id: 'comp_5',
      title: 'Associate Consultant - Technology & AI Advisory',
      role_type: 'Full Time',
      work_mode: 'Hybrid',
      location: 'Bengaluru / Hyderabad',
      salary_lpa: 13.5,
      stipend_pm: 50000,
      vacancies: 25,
      deadline: '2026-09-30',
      status: 'Active',
      description: 'Help Fortune 500 enterprises modernize legacy architectures, adopt enterprise AI, and implement digital transformations.',
      responsibilities: 'Analyze business workflows, design scalable enterprise cloud architectures, present technical proposals to enterprise leaders.',
      created_at: '2026-08-12'
    },
    {
      id: 'job_6',
      company_id: 'comp_6',
      title: 'Digital & Ninja Software Engineer',
      role_type: 'Full Time',
      work_mode: 'On-site',
      location: 'Pan India (Bengaluru, Pune, Chennai)',
      salary_lpa: 7.5,
      stipend_pm: 30000,
      vacancies: 60,
      deadline: '2026-10-05',
      status: 'Active',
      description: 'Premier digital role at TCS focusing on IoT, Full Stack Development, Cloud Engineering, and Cyber Security projects.',
      responsibilities: 'Develop client software, participate in agile sprints, write automated unit tests, and maintain enterprise software.',
      created_at: '2026-08-15'
    },
    {
      id: 'job_7',
      company_id: 'comp_7',
      title: 'Specialist Programmer (Power Programmer)',
      role_type: 'Full Time',
      work_mode: 'Hybrid',
      location: 'Mysuru / Bengaluru / Pune',
      salary_lpa: 9.5,
      stipend_pm: 35000,
      vacancies: 40,
      deadline: '2026-10-10',
      status: 'Active',
      description: 'Elite programming cadre at Infosys solving high-complexity problems in AI, Big Data, Full Stack, and Cloud Native development.',
      responsibilities: 'Solve complex competitive programming challenges, build full-stack prototypes, mentor junior associates.',
      created_at: '2026-08-16'
    },
    {
      id: 'job_8',
      company_id: 'comp_8',
      title: 'Graduate Engineer Trainee (GET) - Core Systems',
      role_type: 'Full Time',
      work_mode: 'On-site',
      location: 'Mumbai / Vadodara / Chennai',
      salary_lpa: 8.0,
      stipend_pm: 30000,
      vacancies: 20,
      deadline: '2026-10-15',
      status: 'Active',
      description: 'Flagship engineering leadership program for Mechanical, Civil, and Electronics graduates in industrial automation and mega projects.',
      responsibilities: 'Supervise engineering drawings, coordinate industrial automation workflows, inspect field quality and safety standards.',
      created_at: '2026-08-18'
    },
    {
      id: 'job_9',
      company_id: 'comp_1',
      title: 'Summer SDE Intern 2026',
      role_type: 'Internship',
      work_mode: 'Hybrid',
      location: 'Bengaluru, Karnataka',
      salary_lpa: 0,
      stipend_pm: 125000,
      vacancies: 10,
      deadline: '2026-09-12',
      status: 'Active',
      description: '10-week summer internship working directly with Google engineering mentors on production codebase and user-facing features.',
      responsibilities: 'Collaborate with a designated engineering mentor, build a self-contained feature, and present project at intern showcase.',
      created_at: '2026-08-02'
    },
    {
      id: 'job_10',
      company_id: 'comp_3',
      title: 'Applied AI & ML Research Intern',
      role_type: 'Internship',
      work_mode: 'Remote',
      location: 'Bengaluru / Remote',
      salary_lpa: 0,
      stipend_pm: 95000,
      vacancies: 6,
      deadline: '2026-09-28',
      status: 'Active',
      description: 'Work with Amazon AI Labs on transformer models, multimodal vision systems, and automated generative pipelines.',
      responsibilities: 'Benchmark ML models, prepare clean datasets, train and fine-tune neural nets using Amazon SageMaker.',
      created_at: '2026-08-14'
    }
  ],

  job_eligibility: [
    {
      id: 'elig_1',
      job_id: 'job_1',
      min_cgpa: 8.0,
      min_tenth_pct: 80.0,
      min_twelfth_pct: 80.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'AI&DS'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['Data Structures', 'Algorithms', 'JavaScript / TypeScript', 'React / Angular', 'Problem Solving'],
      other_notes: 'Strong problem-solving track record on LeetCode/Codeforces preferred.'
    },
    {
      id: 'elig_2',
      job_id: 'job_2',
      min_cgpa: 8.0,
      min_tenth_pct: 75.0,
      min_twelfth_pct: 75.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'ECE', 'AI&DS'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['C# / C++', 'Cloud Computing', 'Operating Systems', 'Data Structures', 'Git'],
      other_notes: 'Azure or AWS certifications are a huge plus.'
    },
    {
      id: 'elig_3',
      job_id: 'job_3',
      min_cgpa: 7.5,
      min_tenth_pct: 75.0,
      min_twelfth_pct: 75.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'ECE', 'AI&DS'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['Java / Python', 'Distributed Systems', 'SQL', 'Algorithms', 'Linux'],
      other_notes: 'Must be familiar with Object Oriented Design patterns.'
    },
    {
      id: 'elig_4',
      job_id: 'job_4',
      min_cgpa: 8.5,
      min_tenth_pct: 85.0,
      min_twelfth_pct: 85.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'AI&DS'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['Python', 'SQL', 'Data Structures', 'Mathematical Modeling', 'C++'],
      other_notes: 'Excellent aptitude and quantitative reasoning required.'
    },
    {
      id: 'elig_5',
      job_id: 'job_5',
      min_cgpa: 7.0,
      min_tenth_pct: 70.0,
      min_twelfth_pct: 70.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'ECE', 'AI&DS', 'MECH', 'CIVIL'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['Communication', 'SQL', 'Python', 'Problem Solving', 'Cloud Basics'],
      other_notes: 'Open to all engineering streams with good analytical mindset.'
    },
    {
      id: 'elig_6',
      job_id: 'job_6',
      min_cgpa: 6.5,
      min_tenth_pct: 60.0,
      min_twelfth_pct: 60.0,
      max_backlogs: 1,
      eligible_departments: ['CSE', 'ISE', 'ECE', 'AI&DS', 'MECH', 'CIVIL'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['C / C++ / Java', 'Basic SQL', 'Analytical Skills', 'Communication'],
      other_notes: 'National Qualifier Test (NQT) score will be used for shortlisting.'
    },
    {
      id: 'elig_7',
      job_id: 'job_7',
      min_cgpa: 7.5,
      min_tenth_pct: 70.0,
      min_twelfth_pct: 70.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'ECE', 'AI&DS'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['Java / Python', 'Data Structures', 'Algorithms', 'System Design Basics'],
      other_notes: 'HackWithInfy winners are fast-tracked.'
    },
    {
      id: 'elig_8',
      job_id: 'job_8',
      min_cgpa: 6.8,
      min_tenth_pct: 65.0,
      min_twelfth_pct: 65.0,
      max_backlogs: 0,
      eligible_departments: ['MECH', 'CIVIL', 'ECE'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['AutoCAD / SolidWorks', 'Engineering Mechanics', 'Project Planning', 'Communication'],
      other_notes: 'Site mobility and physical aptitude for core field projects required.'
    },
    {
      id: 'elig_9',
      job_id: 'job_9',
      min_cgpa: 8.5,
      min_tenth_pct: 85.0,
      min_twelfth_pct: 85.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'AI&DS'],
      eligible_batches: ['2026'],
      required_skills: ['Data Structures', 'Algorithms', 'C++ / Java / Python', 'Git'],
      other_notes: 'Pre-final year students only.'
    },
    {
      id: 'elig_10',
      job_id: 'job_10',
      min_cgpa: 8.0,
      min_tenth_pct: 80.0,
      min_twelfth_pct: 80.0,
      max_backlogs: 0,
      eligible_departments: ['CSE', 'ISE', 'AI&DS'],
      eligible_batches: ['2025', '2026'],
      required_skills: ['Python', 'PyTorch / TensorFlow', 'Machine Learning', 'Linear Algebra'],
      other_notes: 'Prior research project or GitHub portfolio required.'
    }
  ],

  applications: [
    {
      id: 'app_1',
      job_id: 'job_2',
      student_id: 'stud_1',
      applied_at: '2026-08-06 10:30:00',
      status: 'Selected',
      timeline: [
        { stage: 'Applied', date: '2026-08-06 10:30', notes: 'Application submitted successfully.' },
        { stage: 'Under Review', date: '2026-08-08 14:15', notes: 'Profile verified against eligibility criteria.' },
        { stage: 'Shortlisted', date: '2026-08-10 11:00', notes: 'Shortlisted for online technical test.' },
        { stage: 'Interview Scheduled', date: '2026-08-12 16:30', notes: 'Final Technical & AA Interview scheduled.' },
        { stage: 'Selected', date: '2026-08-20 18:00', notes: 'Offer Letter released for 28.5 LPA!' }
      ],
      notes: 'Superb performance in distributed systems and algorithms round.'
    },
    {
      id: 'app_2',
      job_id: 'job_1',
      student_id: 'stud_4',
      applied_at: '2026-08-03 11:20:00',
      status: 'Selected',
      timeline: [
        { stage: 'Applied', date: '2026-08-03 11:20', notes: 'Application submitted.' },
        { stage: 'Under Review', date: '2026-08-05 09:00', notes: 'Eligibility verified.' },
        { stage: 'Shortlisted', date: '2026-08-07 14:00', notes: 'Shortlisted for Google Technical Interview.' },
        { stage: 'Interview Scheduled', date: '2026-08-11 10:00', notes: 'Google Meet rounds 1 & 2.' },
        { stage: 'Selected', date: '2026-08-19 17:30', notes: 'Selected for SDE-1 position (34 LPA)!' }
      ],
      notes: 'Exceptional problem solver; recommended for Fast-Track Offer.'
    },
    {
      id: 'app_3',
      job_id: 'job_1',
      student_id: 'stud_2',
      applied_at: '2026-08-04 15:40:00',
      status: 'Interview Scheduled',
      timeline: [
        { stage: 'Applied', date: '2026-08-04 15:40', notes: 'Application submitted.' },
        { stage: 'Under Review', date: '2026-08-06 12:00', notes: 'Reviewed by TPO.' },
        { stage: 'Shortlisted', date: '2026-08-10 16:00', notes: 'Shortlisted based on CGPA and Hackathon win.' },
        { stage: 'Interview Scheduled', date: '2026-08-22 10:30', notes: 'Upcoming Technical Round 2 scheduled.' }
      ],
      notes: 'Passed Round 1 with high score. Round 2 in 2 days.'
    },
    {
      id: 'app_4',
      job_id: 'job_3',
      student_id: 'stud_2',
      applied_at: '2026-08-09 14:10:00',
      status: 'Shortlisted',
      timeline: [
        { stage: 'Applied', date: '2026-08-09 14:10', notes: 'Application submitted.' },
        { stage: 'Under Review', date: '2026-08-12 11:30', notes: 'Resume verified.' },
        { stage: 'Shortlisted', date: '2026-08-18 15:00', notes: 'Shortlisted for Online Assessment.' }
      ],
      notes: 'Online test link sent to student email.'
    },
    {
      id: 'app_5',
      job_id: 'job_4',
      student_id: 'stud_8',
      applied_at: '2026-08-11 09:15:00',
      status: 'Selected',
      timeline: [
        { stage: 'Applied', date: '2026-08-11 09:15', notes: 'Application submitted.' },
        { stage: 'Under Review', date: '2026-08-13 10:00', notes: 'Criteria matched 100%.' },
        { stage: 'Shortlisted', date: '2026-08-15 14:00', notes: 'Shortlisted for FinTech Hackathon round.' },
        { stage: 'Interview Scheduled', date: '2026-08-18 11:00', notes: 'HR & Tech interview completed.' },
        { stage: 'Selected', date: '2026-08-23 16:00', notes: 'Selected for Technology Analyst (22 LPA)!' }
      ],
      notes: 'Strong backend knowledge in Golang & Distributed systems.'
    },
    {
      id: 'app_6',
      job_id: 'job_5',
      student_id: 'stud_3',
      applied_at: '2026-08-14 16:45:00',
      status: 'Under Review',
      timeline: [
        { stage: 'Applied', date: '2026-08-14 16:45', notes: 'Application submitted.' },
        { stage: 'Under Review', date: '2026-08-16 09:30', notes: 'Profile being screened by Deloitte HR team.' }
      ],
      notes: 'Pending aptitude test evaluation.'
    },
    {
      id: 'app_7',
      job_id: 'job_1',
      student_id: 'stud_6',
      applied_at: '2026-08-05 13:20:00',
      status: 'Shortlisted',
      timeline: [
        { stage: 'Applied', date: '2026-08-05 13:20', notes: 'Applied for SDE role.' },
        { stage: 'Under Review', date: '2026-08-08 10:00', notes: 'Eligible with 8.45 CGPA.' },
        { stage: 'Shortlisted', date: '2026-08-14 11:30', notes: 'Invited for Coding Assessment on HackerRank.' }
      ],
      notes: 'Completed HackerRank round. Waiting for shortlist results.'
    },
    {
      id: 'app_8',
      job_id: 'job_8',
      student_id: 'stud_5',
      applied_at: '2026-08-19 10:00:00',
      status: 'Under Review',
      timeline: [
        { stage: 'Applied', date: '2026-08-19 10:00', notes: 'Applied for L&T Core GET program.' },
        { stage: 'Under Review', date: '2026-08-21 14:00', notes: 'Verifying backlogs clearance certificate.' }
      ],
      notes: 'Student has 1 active backlog.'
    },
    {
      id: 'app_9',
      job_id: 'job_7',
      student_id: 'stud_10',
      applied_at: '2026-08-17 12:15:00',
      status: 'Applied',
      timeline: [
        { stage: 'Applied', date: '2026-08-17 12:15', notes: 'Application received for Specialist Programmer.' }
      ],
      notes: 'Fresh application.'
    }
  ],

  interviews: [
    {
      id: 'int_1',
      application_id: 'app_3',
      job_id: 'job_1',
      student_id: 'stud_2',
      round: 'Technical Interview',
      date: '2026-08-28',
      time: '14:30',
      mode: 'Online',
      meeting_link: 'https://meet.google.com/xyz-ppqr-stu',
      venue: 'Online (Google Meet)',
      interviewer_name: 'Dr. Siddharth Sen',
      interviewer_designation: 'Senior Staff Engineer, Google India',
      instructions: 'Please be ready with a working camera, microphone, and your preferred IDE setup. System Design and Live Coding questions will be asked.',
      status: 'Scheduled',
      feedback: '',
      created_at: '2026-08-22'
    },
    {
      id: 'int_2',
      application_id: 'app_7',
      job_id: 'job_1',
      student_id: 'stud_6',
      round: 'Technical Interview',
      date: '2026-08-29',
      time: '11:00',
      mode: 'Online',
      meeting_link: 'https://meet.google.com/abc-uvwx-yza',
      venue: 'Online (Google Meet)',
      interviewer_name: 'Megha Singhania',
      interviewer_designation: 'Frontend Lead, Google',
      instructions: 'Prepare for deep dive into React internals, state management, and web performance optimization.',
      status: 'Scheduled',
      feedback: '',
      created_at: '2026-08-23'
    },
    {
      id: 'int_3',
      application_id: 'app_4',
      job_id: 'job_3',
      student_id: 'stud_2',
      round: 'Aptitude Test',
      date: '2026-08-30',
      time: '10:00',
      mode: 'Online',
      meeting_link: 'https://amazon.hirepro.in/assessment/test-9941',
      venue: 'HirePro Proctored Portal',
      interviewer_name: 'AWS Campus Hiring Team',
      interviewer_designation: 'Campus Recruitment Lead',
      instructions: '90-minute online coding & debugging assessment. Keep government ID card handy.',
      status: 'Scheduled',
      feedback: '',
      created_at: '2026-08-24'
    },
    {
      id: 'int_4',
      application_id: 'app_1',
      job_id: 'job_2',
      student_id: 'stud_1',
      round: 'Final Interview',
      date: '2026-08-18',
      time: '15:00',
      mode: 'Online',
      meeting_link: 'https://teams.microsoft.com/l/meetup-join/1992',
      venue: 'Microsoft Teams',
      interviewer_name: 'Vikram Joshi',
      interviewer_designation: 'Partner Director of Engineering, Microsoft',
      instructions: 'Managerial & Cultural Fitment Discussion.',
      status: 'Selected',
      feedback: 'Outstanding technical articulation and cultural alignment.',
      created_at: '2026-08-12'
    },
    {
      id: 'int_5',
      application_id: 'app_2',
      job_id: 'job_1',
      student_id: 'stud_4',
      round: 'Final Interview',
      date: '2026-08-16',
      time: '16:00',
      mode: 'Online',
      meeting_link: 'https://meet.google.com/def-ghij-klm',
      venue: 'Google Meet',
      interviewer_name: 'Rachel Green',
      interviewer_designation: 'Director of AI Engineering',
      instructions: 'Discussion on published ML paper and scalability challenges.',
      status: 'Selected',
      feedback: 'Selected immediately at highest CTC tier.',
      created_at: '2026-08-10'
    }
  ],

  notifications: [
    {
      id: 'notif_1',
      recipient_type: 'student',
      recipient_id: 'stud_2',
      title: 'Interview Scheduled: Google India',
      message: 'Your Technical Interview with Google India is scheduled for Aug 28, 2026 at 2:30 PM.',
      type: 'interview',
      link: '#interviews',
      is_read: false,
      created_at: '2026-08-25 09:00:00'
    },
    {
      id: 'notif_2',
      recipient_type: 'student',
      recipient_id: 'stud_1',
      title: 'Congratulations! Offer Letter Released 🎉',
      message: 'Microsoft IDC has released your official Offer Letter for 28.5 LPA (Cloud SDE)!',
      type: 'offer',
      link: '#my-applications',
      is_read: true,
      created_at: '2026-08-20 18:00:00'
    },
    {
      id: 'notif_3',
      recipient_type: 'student',
      recipient_id: 'stud_2',
      title: 'Application Shortlisted: AWS',
      message: 'You have been shortlisted for the Online Assessment for AWS Cloud & Infrastructure role.',
      type: 'application',
      link: '#my-applications',
      is_read: false,
      created_at: '2026-08-24 14:00:00'
    },
    {
      id: 'notif_4',
      recipient_type: 'all',
      recipient_id: 'all',
      title: 'New Dream Company Drive: Amazon Web Services',
      message: 'Amazon has opened applications for 2025/2026 batches with 30 LPA package. Deadline: Sept 18.',
      type: 'job',
      link: '#jobs',
      is_read: false,
      created_at: '2026-08-24 11:30:00'
    },
    {
      id: 'notif_5',
      recipient_type: 'admin',
      recipient_id: 'adm_1',
      title: 'New Student Applications (15)',
      message: '15 new student applications were received for Google and Microsoft drives today.',
      type: 'application',
      link: '#applications',
      is_read: false,
      created_at: '2026-08-25 10:15:00'
    }
  ],

  skills: [
    'Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'C#', 'Golang',
    'React', 'Node.js', 'Next.js', 'Spring Boot', 'Django', 'FastAPI',
    'SQL', 'PostgreSQL', 'MongoDB', 'Redis',
    'Data Structures', 'Algorithms', 'System Design', 'Operating Systems', 'Computer Networks',
    'AWS', 'Microsoft Azure', 'Docker', 'Kubernetes', 'CI/CD',
    'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow', 'NLP', 'Computer Vision',
    'AutoCAD', 'SolidWorks', 'STAAD.Pro', 'Embedded Systems', 'Verilog', 'IoT',
    'Problem Solving', 'Communication', 'Agile Methodology'
  ],

  student_skills: [
    { id: 'ss_1', student_id: 'stud_1', skill_name: 'Java', proficiency: 'Advanced' },
    { id: 'ss_2', student_id: 'stud_1', skill_name: 'Data Structures', proficiency: 'Advanced' },
    { id: 'ss_3', student_id: 'stud_1', skill_name: 'Algorithms', proficiency: 'Advanced' },
    { id: 'ss_4', student_id: 'stud_1', skill_name: 'React', proficiency: 'Advanced' },
    { id: 'ss_5', student_id: 'stud_1', skill_name: 'Node.js', proficiency: 'Intermediate' },
    { id: 'ss_6', student_id: 'stud_1', skill_name: 'SQL', proficiency: 'Advanced' },
    { id: 'ss_7', student_id: 'stud_1', skill_name: 'Docker', proficiency: 'Intermediate' },
    
    { id: 'ss_8', student_id: 'stud_2', skill_name: 'Python', proficiency: 'Advanced' },
    { id: 'ss_9', student_id: 'stud_2', skill_name: 'Data Structures', proficiency: 'Advanced' },
    { id: 'ss_10', student_id: 'stud_2', skill_name: 'Algorithms', proficiency: 'Advanced' },
    { id: 'ss_11', student_id: 'stud_2', skill_name: 'AWS', proficiency: 'Advanced' },
    { id: 'ss_12', student_id: 'stud_2', skill_name: 'JavaScript / TypeScript', proficiency: 'Advanced' },
    { id: 'ss_13', student_id: 'stud_2', skill_name: 'React / Angular', proficiency: 'Advanced' },
    { id: 'ss_14', student_id: 'stud_2', skill_name: 'Problem Solving', proficiency: 'Advanced' },
    
    { id: 'ss_15', student_id: 'stud_4', skill_name: 'Python', proficiency: 'Advanced' },
    { id: 'ss_16', student_id: 'stud_4', skill_name: 'PyTorch', proficiency: 'Advanced' },
    { id: 'ss_17', student_id: 'stud_4', skill_name: 'Deep Learning', proficiency: 'Advanced' },
    { id: 'ss_18', student_id: 'stud_4', skill_name: 'Data Structures', proficiency: 'Advanced' },
    { id: 'ss_19', student_id: 'stud_4', skill_name: 'Algorithms', proficiency: 'Advanced' }
  ],

  certifications: [
    {
      id: 'cert_1',
      student_id: 'stud_1',
      title: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      issue_date: '2024-03-15',
      expiry_date: '2027-03-15',
      credential_id: 'AWS-SAA-8849201',
      url: 'https://aws.amazon.com/verification'
    },
    {
      id: 'cert_2',
      student_id: 'stud_2',
      title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
      issuer: 'Microsoft',
      issue_date: '2024-01-20',
      expiry_date: 'No Expiry',
      credential_id: 'MSFT-AZ-992104',
      url: 'https://learn.microsoft.com/credentials'
    },
    {
      id: 'cert_3',
      student_id: 'stud_2',
      title: 'Problem Solving (Advanced) Certificate',
      issuer: 'HackerRank',
      issue_date: '2024-05-10',
      expiry_date: 'No Expiry',
      credential_id: 'HR-PS-ADV-4412',
      url: 'https://hackerrank.com/certificates'
    },
    {
      id: 'cert_4',
      student_id: 'stud_4',
      title: 'Deep Learning Specialization (5 Courses)',
      issuer: 'DeepLearning.AI & Coursera',
      issue_date: '2024-02-18',
      expiry_date: 'No Expiry',
      credential_id: 'COURSERA-DLS-7741',
      url: 'https://coursera.org/verify'
    }
  ],

  projects: [
    {
      id: 'proj_1',
      student_id: 'stud_1',
      title: 'Distributed Real-Time Code Execution Engine',
      tech_stack: ['Go', 'Docker', 'gRPC', 'Redis', 'React'],
      description: 'Built a sandboxed microservices platform executing untrusted user code in isolated Docker containers with sub-100ms latency and resource capping.',
      github_url: 'https://github.com/rahulsharma/code-sandbox-engine',
      live_url: 'https://sandbox.rahulsharma.dev'
    },
    {
      id: 'proj_2',
      student_id: 'stud_2',
      title: 'CampusMed – Smart Healthcare Booking with AI Triaging',
      tech_stack: ['Next.js', 'FastAPI', 'PyTorch', 'PostgreSQL', 'AWS Lambda'],
      description: 'Award-winning Smart India Hackathon project providing medical symptom triage using fine-tuned BioBERT and instant clinic appointment queuing.',
      github_url: 'https://github.com/priyapatel/campus-med-ai',
      live_url: 'https://campusmed.org'
    },
    {
      id: 'proj_3',
      student_id: 'stud_4',
      title: 'Multimodal Vision-Language Search on Video Archives',
      tech_stack: ['Python', 'CLIP', 'FAISS', 'FastAPI', 'Streamlit'],
      description: 'Semantic text-to-moment search within hours of college lecture recordings using zero-shot embeddings and vector database search.',
      github_url: 'https://github.com/snehak/lecture-video-search',
      live_url: 'https://lecturesearch.ai'
    }
  ]
};

// Relational DB Engine
class PlaceProDB {
  constructor() {
    this.data = null;
    this.init();
  }

  init() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.data = JSON.parse(stored);
      } else {
        this.reset();
      }
    } catch (e) {
      console.warn('Error reading from localStorage, initializing seed data:', e);
      this.reset();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }

  reset() {
    // Deep clone initial seed data
    this.data = JSON.parse(JSON.stringify(INITIAL_SEED_DATA));
    this.save();
    return this.data;
  }

  exportJSON() {
    return JSON.stringify(this.data, null, 2);
  }

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.students && parsed.jobs && parsed.companies) {
        this.data = parsed;
        this.save();
        return true;
      }
      throw new Error('Invalid schema format');
    } catch (e) {
      console.error('Failed to import database JSON:', e);
      return false;
    }
  }

  // Generic Entity Methods
  getAll(table) {
    return this.data[table] ? [...this.data[table]] : [];
  }

  getById(table, id) {
    if (!this.data[table]) return null;
    return this.data[table].find(item => item.id === id) || null;
  }

  insert(table, item) {
    if (!this.data[table]) this.data[table] = [];
    if (!item.id) {
      const prefix = table.substring(0, 4);
      item.id = `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    }
    if (!item.created_at) {
      item.created_at = new Date().toISOString().replace('T', ' ').substring(0, 19);
    }
    this.data[table].unshift(item);
    this.save();
    return item;
  }

  update(table, id, updates) {
    if (!this.data[table]) return null;
    const idx = this.data[table].findIndex(item => item.id === id);
    if (idx === -1) return null;
    this.data[table][idx] = { ...this.data[table][idx], ...updates, updated_at: new Date().toISOString() };
    this.save();
    return this.data[table][idx];
  }

  delete(table, id) {
    if (!this.data[table]) return false;
    const initialLen = this.data[table].length;
    this.data[table] = this.data[table].filter(item => item.id !== id);
    const deleted = this.data[table].length < initialLen;
    if (deleted) this.save();
    return deleted;
  }

  // Complex Join Helpers
  getStudentFullProfile(studentId) {
    const student = this.getById('students', studentId);
    if (!student) return null;

    const skills = (this.data.student_skills || []).filter(s => s.student_id === studentId);
    const certifications = (this.data.certifications || []).filter(c => c.student_id === studentId);
    const projects = (this.data.projects || []).filter(p => p.student_id === studentId);
    
    // Applications with joined Job & Company
    const rawApps = (this.data.applications || []).filter(a => a.student_id === studentId);
    const applications = rawApps.map(app => {
      const job = this.getById('jobs', app.job_id);
      const company = job ? this.getById('companies', job.company_id) : null;
      return { ...app, job, company };
    });

    // Interviews with joined Job & Company
    const rawInts = (this.data.interviews || []).filter(i => i.student_id === studentId);
    const interviews = rawInts.map(interview => {
      const job = this.getById('jobs', interview.job_id);
      const company = job ? this.getById('companies', job.company_id) : null;
      return { ...interview, job, company };
    });

    const placedCompany = student.placed_company_id ? this.getById('companies', student.placed_company_id) : null;

    return {
      ...student,
      placedCompany,
      skills,
      certifications,
      projects,
      applications,
      interviews
    };
  }

  getJobFullDetails(jobId) {
    const job = this.getById('jobs', jobId);
    if (!job) return null;

    const company = this.getById('companies', job.company_id);
    const eligibility = (this.data.job_eligibility || []).find(e => e.job_id === jobId) || null;
    const applicants = (this.data.applications || []).filter(a => a.job_id === jobId);

    return {
      ...job,
      company,
      eligibility,
      applicantCount: applicants.length,
      applicants
    };
  }

  getAllJobsWithDetails() {
    return (this.data.jobs || []).map(job => this.getJobFullDetails(job.id));
  }

  getAllApplicationsWithDetails() {
    return (this.data.applications || []).map(app => {
      const student = this.getById('students', app.student_id);
      const job = this.getById('jobs', app.job_id);
      const company = job ? this.getById('companies', job.company_id) : null;
      const interviews = (this.data.interviews || []).filter(i => i.application_id === app.id);
      return {
        ...app,
        student,
        job,
        company,
        interviews
      };
    });
  }

  getAllInterviewsWithDetails() {
    return (this.data.interviews || []).map(interview => {
      const student = this.getById('students', interview.student_id);
      const job = this.getById('jobs', interview.job_id);
      const company = job ? this.getById('companies', job.company_id) : null;
      return {
        ...interview,
        student,
        job,
        company
      };
    });
  }

  // Placement Statistics Aggregator
  getPlacementStats() {
    const students = this.getAll('students');
    const companies = this.getAll('companies');
    const jobs = this.getAll('jobs');
    const applications = this.getAll('applications');
    const interviews = this.getAll('interviews');

    const totalStudents = students.length;
    const placedStudents = students.filter(s => s.placement_status === 'Placed');
    const inProcessStudents = students.filter(s => s.placement_status === 'In Process');
    const lookingStudents = students.filter(s => s.placement_status === 'Looking');

    const placedPackages = placedStudents
      .map(s => s.package_lpa)
      .filter(pkg => typeof pkg === 'number' && pkg > 0);

    const highestPackage = placedPackages.length > 0 ? Math.max(...placedPackages) : 0;
    const averagePackage = placedPackages.length > 0 
      ? Number((placedPackages.reduce((acc, curr) => acc + curr, 0) / placedPackages.length).toFixed(2)) 
      : 0;
    
    const placementRate = totalStudents > 0 ? Number(((placedStudents.length / totalStudents) * 100).toFixed(1)) : 0;

    // Placed by department
    const deptPlacements = {};
    students.forEach(s => {
      const code = s.dept_code || s.department || 'Other';
      if (!deptPlacements[code]) deptPlacements[code] = { total: 0, placed: 0 };
      deptPlacements[code].total++;
      if (s.placement_status === 'Placed') deptPlacements[code].placed++;
    });

    // Package Distribution Brackets
    const packageDistribution = {
      'Super Dream (> 20 LPA)': 0,
      'Dream (12 - 20 LPA)': 0,
      'High Core (7 - 12 LPA)': 0,
      'Standard (< 7 LPA)': 0
    };

    placedStudents.forEach(s => {
      const p = s.package_lpa || 0;
      if (p >= 20) packageDistribution['Super Dream (> 20 LPA)']++;
      else if (p >= 12) packageDistribution['Dream (12 - 20 LPA)']++;
      else if (p >= 7) packageDistribution['High Core (7 - 12 LPA)']++;
      else packageDistribution['Standard (< 7 LPA)']++;
    });

    // Company Wise Placements / Offers
    const companyOffers = {};
    applications.filter(a => a.status === 'Selected').forEach(app => {
      const job = this.getById('jobs', app.job_id);
      if (job) {
        const comp = this.getById('companies', job.company_id);
        const compName = comp ? comp.name : 'Unknown';
        companyOffers[compName] = (companyOffers[compName] || 0) + 1;
      }
    });

    // Status breakdown
    const applicationStatusCounts = {
      Applied: applications.filter(a => a.status === 'Applied').length,
      'Under Review': applications.filter(a => a.status === 'Under Review').length,
      Shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
      'Interview Scheduled': applications.filter(a => a.status === 'Interview Scheduled').length,
      Selected: applications.filter(a => a.status === 'Selected').length,
      Rejected: applications.filter(a => a.status === 'Rejected').length
    };

    return {
      totalStudents,
      totalCompanies: companies.length,
      totalJobs: jobs.filter(j => j.status === 'Active').length,
      totalApplications: applications.length,
      placedCount: placedStudents.length,
      inProcessCount: inProcessStudents.length,
      lookingCount: lookingStudents.length,
      placementRate,
      highestPackage,
      averagePackage,
      upcomingInterviewsCount: interviews.filter(i => i.status === 'Scheduled').length,
      deptPlacements,
      packageDistribution,
      companyOffers,
      applicationStatusCounts
    };
  }

  // Create Notification Helper
  addNotification({ recipient_type = 'all', recipient_id = 'all', title, message, type = 'system', link = '#' }) {
    return this.insert('notifications', {
      recipient_type,
      recipient_id,
      title,
      message,
      type,
      link,
      is_read: false
    });
  }
}

// Global Singleton DB Instance
window.DB = new PlaceProDB();
