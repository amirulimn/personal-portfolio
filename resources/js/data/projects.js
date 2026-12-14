export const projects = [
    {
        id: 'optisafe',

        title: 'OptiSafe',

        subtitle: 'Real-Time Microsleep Detection Intelligent System',

        year: '2026',

        category: 'Artificial Intelligence',

        description:
            'Developed a real-time AI and IoT-based microsleep detection system designed to improve driver safety. The system uses Eye Aspect Ratio (EAR) and Mouth Aspect Ratio (MAR) to detect signs of driver fatigue and trigger immediate alerts.',

        technologies: [
            'Python',
            'PHP',
            'OpenCV',
            'dlib',
            'Raspberry Pi',
            'Raspberry Pi Imager',
            'MySQL',
        ],

        highlights: [
            'Real-time driver monitoring',
            'Automated fatigue detection and alerts',
            'Historical analytics dashboard',
            '90% detection accuracy in UAT',
            'ICIIC 2026 Gold Medal',
            'MaGlEx 2025 Silver Medal',
        ],

        images: [
            {
                src: '/images/optisafe/dashboard.png',
                caption: 'Monitoring Dashboard',
            },
            {
                src: '/images/optisafe/drowsy.png',
                caption: 'Real-Time Drowsiness Detection',
            },
            {
                src: '/images/optisafe/yawn.png',
                caption: 'Real-Time Yawning Detection',
            },
            {
                src: '/images/optisafe/history.png',
                caption: 'Historical Analytics',
            },
            {
                src: '/images/optisafe/prototype1.png',
                caption: 'Hardware Prototype 1',
            },
            {
                src: '/images/optisafe/prototype2.png',
                caption: 'Hardware Prototype 2',
            },
             {
                src: '/images/optisafe/prototype3.png',
                caption: 'Hardware Prototype 3',
            },
        ],

        github: null,
        demo: null,
        featured: true,
    },

    {
        id: 'inventory-forecasting',

        title: 'Weekly Inventory Demand Forecasting',

        subtitle: 'ABC Classification Using Machine Learning',

        year: '2026',

        category: 'Data Analytics',

        description:
            'Developed a machine learning-based inventory forecasting solution to predict weekly medicine demand using ABC classification. Integrated interactive Power BI visualisations to support inventory planning, historical analysis and model performance evaluation.',

        technologies: [
            'Python',
            'Pandas',
            'NumPy',
            'Scikit-learn',
            'Random Forest',
            'XGBoost',
            'Power BI',
            'JupyterLab',
        ],

        highlights: [
            'Weekly medicine demand forecasting',
            'ABC demand classification',
            'Machine learning model comparison',
            'Interactive Power BI dashboard',
            'Historical actual vs predicted analysis',
        ],

        images: [
            {
                src: '/images/inventory-forecasting/forecast.jpeg',
                caption: 'Weekly Demand Forecast',
            },
            {
                src: '/images/inventory-forecasting/model.jpeg',
                caption: 'Model Performance Evaluation',
            },
                        {
                src: '/images/inventory-forecasting/dataprocessing.png',
                caption: 'Data Processing',
            },
        ],

        github: null,
        demo: null,
        featured: true,
    },

    {
        id: 'software-testing',

        title: 'Software Testing & Quality Assurance',

        subtitle: 'Enterprise Application Testing',

        year: '2026',

        category: 'Quality Assurance',

        description:
            'Conducted software testing activities across multiple enterprise applications during my internship, including MySPR, MyGCC, KTM Mobile, Perfect 10, IOAD and ODL UPNM. Responsibilities included test documentation, functional testing, defect reporting and retesting.',

        technologies: [
            'Software Testing',
            'Test Script',
            'Test Case Design',
            'Jira',
            'UAT',
            'PAT',
            'FAT',
        ],

        highlights: [
            'Functional and system testing',
            'Test script and test case preparation',
            'Defect documentation and reporting',
            'Retesting and system validation',
            'User Acceptance Testing',
        ],

        images: [
            {
                src: '/images/software-testing/uat.png',
                caption: 'UAT Session With Clients',
            },
            {
                src: '/images/software-testing/testdoc.png',
                caption: 'Test Cases Documentation',
            },
        ],

        github: null,
        demo: null,
        featured: false,
    },

    {
        id: 'bank-marketing',

        title: 'Bank Marketing Predictive Analytics',

        subtitle: 'Machine Learning, Big Data and Analytics',

        year: '2025',

        category: 'Data Analytics',

        description:
            'Developed a data-driven predictive model using the UCI Bank Marketing Dataset to forecast client subscription behaviour in a Portuguese bank marketing campaign. Applied machine learning and data analytics techniques to identify meaningful customer patterns.',

        technologies: [
            'Python',
            'Power BI',
            'JupyterLab',
            'Pandas',
            'Scikit-learn',
            'Machine Learning',
            'Logistic Regression',
            'KNN',
            'Decision Tree',
            'Naive Bayes',

        ],

        highlights: [
            'Exploratory data analysis',
            'Interactive Power BI visualisations',
            'Data preprocessing',
            'Predictive modelling',
            'Customer subscription classification',
            'Model performance evaluation',
        ],

        images: [
            {
                src: '/images/bank-marketing/analysis.png',
                caption: 'Exploratory Data Analysis',
            },
            {
                src: '/images/bank-marketing/evaluation.png',
                caption: 'Model Evaluation',
            },
                   {
                src: '/images/bank-marketing/preprocessing.png',
                caption: 'Data Preprocessing',
            },
        ],

        github: null,
        demo: null,
        featured: false,
    },

    {
        id: 'taxpro',

        title: 'TaxPro',

        subtitle: 'Tax Declaration System — System Design',

        year: '2024',

        category: 'UI/UX Design',

        description:
            'Designed the graphical user interface of TaxPro using Figma, enabling tourists to complete tax declarations online through a more convenient and streamlined digital experience.',

        technologies: [
            'Figma',
            'UI/UX Design',
            'Prototyping',
            'System Design',
        ],

        highlights: [
            'Digital tax declaration interface',
            'User-centred interface design',
            'Interactive Figma prototype',
            'Streamlined declaration workflow',
        ],

        images: [
            {
                src: '/images/taxpro/homepage.png',
                caption: 'Landing Page',
            },
            {
                src: '/images/taxpro/declaration.png',
                caption: 'Tax Declaration Interface',
            },
            {
                src: '/images/taxpro/workflow.png',
                caption: 'Interface Workflow',
            },
        ],

        github: null,
        demo: null,
        featured: false,
    },

    {
        id: 'quiz-programmer',

        title: 'Quiz 4 Little Programmer',

        subtitle: 'SPM Software Development Project',

        year: '2021',

        category: 'Software Development',

        description:
            'An early software development project completed during my SPM studies, marking the beginning of my journey in programming and application development.',

        technologies: [],

        highlights: [],

        images: [
            {
                src: '/images/quiz/homepage.png',
                caption: 'Main Interface',
            },
            {
                src: '/images/quiz/quiz.png',
                caption: 'Quiz Interface',
            },
        ],

        github: null,
        demo: null,
        featured: false,
    },

    {
    id: 'lensamemoria',

    title: 'LensaMemoria',

    subtitle: 'Photography Portfolio & Content Management System',

    year: '2026',

    category: 'Software Development',

    description:
        'Developed a photography portfolio and content management system that enables photographers to showcase their work through a dedicated website. The system features a public-facing interface where visitors can explore photography portfolios and albums, alongside an administrative dashboard that allows photographers to manage, organise and update their photography collections.',

    technologies: [
        'PHP',
        'Laravel',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
        'Bootstrap',
        'Laragon',
    ],

    highlights: [
        'Public-facing photography portfolio website',
        'Dedicated administrative dashboard',
        'Admin and public user interfaces',
        'Photo upload and management',
        'Photography album management',
        'Dynamic portfolio content management',
        'Responsive and user-friendly interface',
    ],

    images: [
        {
            src: '/images/lensamemoria/homepage.png',
            caption: 'Photography Website Homepage',
        },
        {
            src: '/images/lensamemoria/portfolio.png',
            caption: 'Photography Portfolio',
        },
        {
            src: '/images/lensamemoria/album.png',
            caption: 'Photography Album Gallery',
        },
        {
            src: '/images/lensamemoria/admin-dashboard.png',
            caption: 'Administrative Dashboard',
        },
        {
            src: '/images/lensamemoria/manage-album.png',
            caption: 'Album Management',
        },
        {
            src: '/images/lensamemoria/manage-photos.png',
            caption: 'Photo Management',
        },
    ],

    github: null,
    demo: null,
    featured: true,
},

];