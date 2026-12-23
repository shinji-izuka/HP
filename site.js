// Edit the content in SITE_DATA; every page is filled from it.
const SITE_DATA = {
  nav: [
    { id: "research", href: "research.html", label: "Research" },
    { id: "publications", href: "publications.html", label: "Publications" },
    { id: "talks", href: "talks.html", label: "Talks" },
    { id: "achievements", href: "achievements.html", label: "Achievements" },
    { id: "profile", href: "profile.html", label: "Profile" },
    { id: "connect", href: "connect.html", label: "Connect" }
  ],
  selectedPublications: [
    { title: "Paraneoplastic Chronic Periaortitis with Histologic Findings Mimicking IgG4-related Disease", venue: "Internal Medicine", meta: "Case report · Sep 2026", role: "Co-author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/42749639/" },
    { title: "ERN ReCONNET-SLICC-SLEuro consensus on the therapeutic management of rare systemic lupus erythematosus manifestations (part 2)", venue: "The Lancet Rheumatology", meta: "Consensus · Oct 2026", role: "Co-author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/42648304/" },
    { title: "Distinct periarticular muscle transcriptomes: inflammation in rheumatoid arthritis versus metabolic dysregulation in osteoarthritis", venue: "Clinical and Experimental Rheumatology", meta: "Article · Sep 2026", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/41930654/" },
    { title: "International development and validation of a multilingual bank of items for the self-assessment of essential knowledge by systemic lupus erythematosus patients: the SLE Knowledge Assessment score (SLAKE)", venue: "Rheumatology", meta: "Article · Feb 2026", role: "Co-author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/41386268/" },
    { title: "Beyond simple positivity: dissecting anti-PL-12 antibodies as a blueprint for future therapeutics in anti-synthetase syndrome", venue: "Rheumatology", meta: "Perspective · Dec 2025", role: "Sole author", copy: "Single-author perspective on anti-PL-12 antibodies and future therapeutic direction in anti-synthetase syndrome.", href: "https://pubmed.ncbi.nlm.nih.gov/40833779/" },
    { title: "More than an immunosuppressant—lower serious infection rates with methotrexate in early rheumatoid arthritis", venue: "Rheumatology", meta: "Perspective · Nov 2025", role: "Sole author", copy: "Concise clinical perspective on methotrexate and infection risk in early rheumatoid arthritis.", href: "https://pubmed.ncbi.nlm.nih.gov/40576195/" },
    { title: "ERN ReCONNET-SLICC-SLEuro expert consensus on the therapeutic management of rare systemic lupus erythematosus manifestations", venue: "The Lancet Rheumatology", meta: "Consensus · Jul 2025", role: "Co-author", copy: "Participation in an international consensus framework covering rare SLE manifestations and treatment strategy.", href: "https://pubmed.ncbi.nlm.nih.gov/40418946/" },
    { title: "Integration of transcriptome and immunophenotyping data highlights differences in the pathogenetic kinetics of B cells across immune-mediated disease", venue: "RMD Open", meta: "Article · Apr 2025", role: "First author", copy: "Combines immunophenotyping and transcriptomics to identify disease-state dynamics across immune-mediated disease.", href: "https://pubmed.ncbi.nlm.nih.gov/40210259/" },
    { title: "The role of monocytes and macrophages in idiopathic inflammatory myopathies: insights into pathogenesis and potential targets", venue: "Frontiers in Immunology", meta: "Review · Mar 2025", role: "First author", copy: "Review of monocyte and macrophage biology in IIM, with biomarker and therapeutic implications.", href: "https://pubmed.ncbi.nlm.nih.gov/40181992/" },
    { title: "Framework for implementing treat-to-target in systemic lupus erythematosus routine clinical care: consensus statements from an international task force", venue: "Autoimmunity Reviews", meta: "Consensus · Apr 2025", role: "Co-author", copy: "International task-force consensus on putting treat-to-target SLE care into routine clinical practice.", href: "https://pubmed.ncbi.nlm.nih.gov/39961575/" },
    { title: "Muscle Tissue Transcriptome of Idiopathic Inflammatory Myopathy Reflects the Muscle Damage Process by Monocytes and Presence of Skin Lesions", venue: "Arthritis & Rheumatology", meta: "Article · Jan 2025", role: "First author", copy: "Profiles muscle tissue transcriptome patterns and links them with monocyte-driven pathology in IIM.", href: "https://pubmed.ncbi.nlm.nih.gov/39162115/" },
    { title: "Machine learning-driven immunophenotypic stratification of mixed connective tissue disease, corroborating the clinical heterogeneity", venue: "Rheumatology", meta: "Article · Mar 2025", role: "First author", copy: "Shows how machine-learning-assisted immunophenotyping can separate clinically distinct MCTD phenotypes.", href: "https://pubmed.ncbi.nlm.nih.gov/38479808/" },
    { title: "Characteristics of anti-melanoma differentiation associated gene 5 antibody-positive dermatomyositis with thrombotic microangiopathy", venue: "Modern Rheumatology", meta: "Article · Aug 2024", role: "Co-author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/38343273/" },
    { title: "Long-term risks of malignancy in myositis-specific antibody-positive idiopathic inflammatory myopathy", venue: "Rheumatology International", meta: "Article · Feb 2023", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/36175662/" },
    { title: "Jaccoud's Arthropathy in Systemic Lupus Erythematosus", venue: "Internal Medicine", meta: "Case report · Mar 2023", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/35871583/" },
    { title: "Self-limited Polymyalgia Rheumatica-like Syndrome Following mRNA-1273 SARS-CoV-2 Vaccination", venue: "Internal Medicine", meta: "Case report · Mar 2022", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/34980802/" },
    { title: "Cutaneous ulcerations with systemic lupus erythematosus", venue: "CMAJ", meta: "Case report · Nov 2021", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/34782378/" },
    { title: "Hypertrophic pachymeningitis in eosinophilic granulomatosis with polyangiitis", venue: "Modern Rheumatology Case Reports", meta: "Case report · Jan 2022", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/34480185/" },
    { title: "Adverse drug reactions to trimethoprim-sulfamethoxazole in systemic lupus erythematosus", venue: "Lupus", meta: "Article · Sep 2021", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/34304628/" },
    { title: "Gastrointestinal Amyloidosis", venue: "The New England Journal of Medicine", meta: "Case report · Jun 2021", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/34077646/" },
    { title: "Tongue Tremor in Systemic Lupus Erythematosus", venue: "Annals of Neurology", meta: "Case report · Jul 2021", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/33881776/" },
    { title: "Type II cryoglobulinaemic vasculitis with primary Sjögren's syndrome successfully treated with belimumab and hydroxychloroquine", venue: "Clinical and Experimental Rheumatology", meta: "Case report · Mar 2021", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/33666157/" },
    { title: "A case of recurrence of adult-onset Still's disease in the third trimester: a case report and literature review", venue: "BMC Pregnancy and Childbirth", meta: "Case report · Feb 2021", role: "Co-author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/33627085/" },
    { title: "Cricoarytenoid arthritis in rheumatoid arthritis", venue: "Rheumatology", meta: "Case report · Aug 2021", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/33367876/" },
    { title: "Acute exacerbation of rheumatoid arthritis-associated interstitial lung disease: clinical features and prognosis", venue: "Rheumatology", meta: "Article · May 2021", role: "First author", copy: "Clinical study on acute exacerbation, prognostic factors, and mortality in RA-associated interstitial lung disease.", href: "https://pubmed.ncbi.nlm.nih.gov/33241299/" },
    { title: "Non-COVID-19 Patients with Life-threatening Diseases Who Visited a Fever Clinic: A Single-center, Observational Study in Tokyo, Japan", venue: "Internal Medicine", meta: "Article · Dec 2020", role: "Co-author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/33132334/" },
    { title: "Serum aldolase serves as a useful marker for diagnosis and assessment of disease activity in patients with adult-onset Still's disease", venue: "Clinical and Experimental Rheumatology", meta: "Letter · Feb 2020", role: "First author", copy: "", href: "https://pubmed.ncbi.nlm.nih.gov/32105595/" },
    { title: "Digital approaches in myositis", venue: "Health Policy and Technology", meta: "Editorial · Sep 2024", role: "First author", copy: "Explores digital, AI-enabled, and telemedicine approaches for the future of myositis care and monitoring.", href: "https://doi.org/10.1016/j.hlpt.2024.100906" }
  ],
  books: [
    {
      title: "Diagnostic Essentials When Rheumatic or Connective Tissue Disease Is Suspected",
      meta: "Book chapter · 2025",
      copy: "Differential diagnosis contribution for clinicians evaluating possible rheumatic or collagen diseases."
    },
    {
      title: "Internal Medicine Specialist Problem Collection",
      meta: "Question author · 2024",
      copy: "Board-style problem writing for internal medicine specialist preparation."
    },
    {
      title: "Questions Frequently Asked by Patients in Internal Medicine",
      meta: "Clinical writing · Apr 2024",
      copy: "On cancer anxiety in patients with dermatomyositis."
    },
    {
      title: "Visual Case Challenge",
      meta: "Clinical education · Dec 2023",
      copy: "Visual case-based contribution in the Journal of the Japanese Society of Internal Medicine."
    },
    {"title": "Acute exacerbation of interstitial lung disease in rheumatoid arthritis: clinical features and prognosis", "meta": "Review in Japanese · Jun 2022", "copy": "Rheumatology (リウマチ科), vol. 67, no. 6."},
    {"title": "Internal Medicine Specialist Problem Collection 2", "meta": "Question author · Apr 2021", "copy": "Igaku-Shoin."}
  ],
  awards: [
    { date: "Nov 2026", title: "Poster Award, 13th JCR Basic Research Conference", note: "Japan College of Rheumatology." },
    { date: "Mar 2026", title: "GCOM 2026 Career Enhancement Award", note: "MIHRA Foundation." },
    { date: "2026", title: "Top 15 Peer Reviewers of 2025", note: "Rheumatology (Oxford)." },
    { date: "Sep 2025", title: "APLAR 2025 Travel Award on JCR", note: "" },
    { date: "Apr 2025", title: "JCR 2025 Excellent Abstract Award", note: "Japan College of Rheumatology." },
    { date: "Nov 2024", title: "Tadamitsu Kishimoto International Travel Award", note: "" },
    { date: "Nov 2024", title: "EMEUNET Top 10 Abstracts at ACR 2024", note: "European Alliance of Associations for Rheumatology network recognition." },
    { date: "Jun 2024", title: "EMEUNET Top 10 Abstracts at EULAR 2024", note: "Selected abstract distinction." },
    { date: "Apr 2024", title: "JCR 2024 Excellent Abstract Award", note: "Japan College of Rheumatology." },
    { date: "Jan 2024", title: "Ursula and Fritz Melchers Travel Award", note: "International travel award." },
    { date: "Nov 2023", title: "ACR-EULAR-APLAR Research Exchange Program", note: "International rheumatology exchange selection." },
    { date: "Jun 2023", title: "Young Scientist, 72nd Lindau Nobel Laureate Meeting", note: "Physiology/Medicine cohort." },
    { date: "Jun 2023", title: "EMEUNET Top 10 Abstracts at EULAR 2023", note: "Selected abstract distinction." },
    { date: "Jun 2023", title: "EULAR 2023 Abstract Award", note: "European rheumatology congress recognition." },
    { date: "Apr 2023", title: "JCR 2023 Excellent Abstract Award", note: "Japan College of Rheumatology." },
    { date: "Nov 2022", title: "EMEUNET Top 10 Abstracts at ACR 2022", note: "Selected abstract distinction." },
    { date: "Oct 2022", title: "APLAR 2022 Excellent Abstract Award on JCR", note: "Asia-Pacific rheumatology recognition." },
    { date: "Mar 2021", title: "NCGM Hakoneyama Award 2020", note: "National Center for Global Health and Medicine." },
    { date: "Oct 2019", title: "APLAR 2019 travel grant", note: "Japan College of Rheumatology." }
  ],
  timeline: [
    {
      date: "2016",
      title: "Graduated from Tottori University",
      note: "M.D., Faculty of Medicine, 2010–2016."
    },
    {
      date: "2016–2021",
      title: "Clinical and rheumatology training",
      note: "National Center for Global Health and Medicine (NCGM), Tokyo."
    },
    {
      date: "2021",
      title: "Entered graduate school at The University of Tokyo",
      note: "Doctoral research in rheumatology and multi-omics."
    },
    {
      date: "Apr 2022–Mar 2025",
      title: "JSPS Research Fellow (DC1)",
      note: "Fellowship held during the doctoral program."
    },
    {
      date: "2025–present",
      title: "Specially Appointed Clinical Fellow, The University of Tokyo Hospital",
      note: "Department of Allergy and Rheumatology."
    }
  ],
  grants: [
    {
      date: "Jul 2025–Mar 2027",
      title: "Elucidating the Pathogenesis of Idiopathic Inflammatory Myopathies via Integrated Peripheral Blood and Tissue Multi-omics",
      note: "Principal Investigator · JSPS Grant-in-Aid for Research Activity Start-up."
    },
    {
      date: "Apr 2022–Mar 2025",
      title: "Stratification of Rheumatic Diseases and Exploration of Prognostic Predictors Using Large-Scale Multi-Omics Data",
      note: "Grant-in-Aid for JSPS Fellows."
    }
  ],
  roles: [
    { date: "2026–present", title: "Rheumatology (Oxford) Associate Editor", note: "Editorial role." },
    { date: "2026–present", title: "BMJ Connections Rheumatology Social Media Editor", note: "Editorial and science communication role." },
    { date: "2026–present", title: "Japanese Scientists To Advance Rheumatology (J-STAR) - Basic Research", note: "Committee member." },
    {
      date: "2025–present",
      title: "Japanese Scientists To Advance Rheumatology (J-STAR) - International Relationship",
      note: "Committee member."
    },
    {
      date: "Dec 2024–present",
      title: "American College of Rheumatology International Adviser",
      note: "Committee member."
    },
    {
      date: "2024–present",
      title: "RMD Open Social Media Editor",
      note: "Editorial and science communication role."
    },
    {
      date: "2023–2024",
      title: "American College of Rheumatology Social Media Ambassador",
      note: "Public-facing rheumatology communication role."
    },
    {
      date: "Nov 2024",
      title: "Annals of the Rheumatic Diseases Guest Social Media Editor",
      note: "Short-term editorial role."
    }
  ],
  memberships: [
    { title: "International Myositis Society (iMyoS)", note: "2026" },
    { title: "Myositis Clinical Trial Consortium (MCTC)", note: "2025–present" },
    { title: "The Japanese Society of Clinical Immunology", note: "2025–present" },
    { title: "Myositis International Health & Research Collaborative Alliance (MIHRA)", note: "2024–present" },
    { title: "Japanese Society for Immunology", note: "2023–present" },
    { title: "International Myositis Assessment & Clinical Studies Group (IMACS)", note: "2022–present" },
    { title: "European Lupus Society", note: "2019–present" },
    { title: "American College of Rheumatology", note: "2019–present" },
    { title: "Japan College of Rheumatology", note: "2018–present" },
    { title: "The Japanese Society of Internal Medicine", note: "2018–present" }
  ],
  qualifications: [
    { date: "Rheumatology", title: "Board-certified rheumatologist and instructor", note: "Japan College of Rheumatology." },
    { date: "Ultrasound", title: "JCR-certified sonographer", note: "Japan College of Rheumatology." },
    { date: "Internal medicine", title: "Board-certified doctor of internal medicine", note: "The Japanese Society of Internal Medicine." }
  ],
  media: [
    { date: "Jun 2017", title: "General Physician Dr. G (総合診療医ドクターG)", note: "NHK General TV." }
  ],
  themes: [
    {
      title: "Idiopathic Inflammatory Myopathies",
      image: "images/light-myositis.jpg",
      alt: "A cable of luminous fibres fraying to the right, where small glowing cells gather",
      copy: "I investigate disease heterogeneity, monocyte and macrophage biology, and tissue-level injury signatures across muscle and blood.",
      tags: ["myositis", "monocytes", "tissue transcriptome"]
    },
    {
      title: "Systemic Lupus Erythematosus",
      image: "images/light-lupus.jpg",
      alt: "A glowing cell nucleus wound from fine threads, with strands of DNA escaping from it",
      copy: "My lupus work spans patient stratification, consensus building, and translational frameworks that aim to improve treatment precision.",
      tags: ["SLE", "treat-to-target", "international consensus"]
    },
    {
      title: "Multi-Omics Stratification",
      image: "images/light-omics.jpg",
      alt: "Four tilted rings of data bars, joined by arcs of light through the centre",
      copy: "Clinical phenotypes become more actionable when they are integrated with immunophenotyping, transcriptomics, and other omics layers.",
      tags: ["multi-omics", "stratification", "biomarkers"]
    },
    {
      title: "Computational Rheumatology",
      image: "images/light-model.jpg",
      alt: "Fine trajectories folding into a three-lobed shape around a dark centre",
      copy: "I use machine learning and bioinformatics to discover immune cell programs, classify disease states, and surface translational targets.",
      tags: ["machine learning", "bioinformatics", "precision medicine"]
    }
  ],
  talks: [
    { date: "Jun 2026", type: "International", title: "Integrated Genomics and Cross-Tissue Single-Cell Transcriptomics Define Monocyte-Driven Tissue Injury in Myositis", venue: "EULAR 2026", note: "" },
    { date: "Mar 2026", type: "International", title: "Phenotype-based stratification of idiopathic inflammatory myopathies integrating peripheral blood single-cell transcriptomes", venue: "6th Global Conference on Myositis", note: "" },
    { date: "Mar 2026", type: "International", title: "Artificial Intelligence in Myositis: Expert Perspectives", venue: "6th Global Conference on Myositis, patient-led workshop", note: "" },
    { date: "Oct 2025", type: "Japan", title: "Exploring the pathogenic mechanisms of idiopathic inflammatory myopathies by single-cell RNA sequencing of peripheral blood", venue: "52nd Annual Meeting of the Japanese Society for Clinical Immunology", note: "Presented in Japanese; title translated." },
    { date: "Sep 2025", type: "International", title: "Anti-synthetase syndrome", venue: "The Egyptian Society of Clinical Immunology and Rheumatology 2025", note: "" },
    { date: "Sep 2025", type: "International", title: "Deciphering immune cell heterogeneity in idiopathic inflammatory myopathies via single-cell RNA sequencing of peripheral blood", venue: "APLAR 2025", note: "APLAR 2025 Travel Award on JCR." },
    { date: "Apr 2025", type: "Japan", title: "Pathogenic Mechanisms of Idiopathic Inflammatory Myopathies Revealed by Single-Cell RNA-sequencing of Peripheral Blood", venue: "69th Annual General Assembly and Scientific Meeting of the Japan College of Rheumatology", note: "JCR 2025 Excellent Abstract Award." },
    { date: "Nov 2024", type: "International", title: "Comprehensive Single-cell Profiling of Diverse Circulating Immune Cells in Idiopathic Inflammatory Myopathies Identifies a Novel Pathogenic Subset of Monocytes", venue: "ACR Convergence 2024", note: "EMEUNET Top 10 Abstracts at ACR 2024." },
    { date: "Jun 2024", type: "International", title: "Transcriptomic Landscapes in Idiopathic Inflammatory Myopathy: Divergent Pathways and Immune Cells Potentially Driving Muscle Damage", venue: "EULAR 2024", note: "EMEUNET Top 10 Abstracts at EULAR 2024." },
    { date: "Apr 2024", type: "Japan", title: "Muscle Infiltrating Monocytes as a Potential Pathogenesis in Myositis Revealed by Deconvolution Analysis", venue: "68th Annual General Assembly and Scientific Meeting of the Japan College of Rheumatology", note: "JCR 2024 Excellent Abstract Award." },
    { date: "Apr 2024", type: "Japan", title: "Stratifying patients with immune-mediated diseases by machine learning of immunophenotypes", venue: "121st Annual Meeting of the Japanese Society of Internal Medicine", note: "Presented in Japanese; title translated." },
    { date: "2024", type: "Japan", title: "Immunophenotypic Categorization: A New Approach to Systemic Immune-Mediated Diseases", venue: "52nd Annual Meeting of the Japanese Society for Immunology", note: "" },
    { date: "Nov 2023", type: "International", title: "Machine Learning-Based Stratification of Mixed Connective Tissue Disease Using Immunophenotyping Data from Patients with Related Autoimmune Diseases", venue: "ACR Convergence 2023", note: "" },
    { date: "Jun 2023", type: "International", title: "Immunophenotyping-based transcriptome analysis on systemic immune-mediated diseases", venue: "EULAR 2023", note: "EULAR 2023 Abstract Award and EMEUNET Top 10 Abstracts." },
    { date: "May 2023", type: "Japan", title: "Immunophenotyping-Based Stratification of Mixed Connective Tissue Disease: Advancing Understanding of Heterogeneity by machine learning models", venue: "2nd International Symposium on Clinical Immunology", note: "" },
    { date: "Apr 2023", type: "Japan", title: "Machine learning-based diagnosis of systemic immune-mediated diseases by immunophenotyping data", venue: "67th Annual General Assembly and Scientific Meeting of the Japan College of Rheumatology", note: "JCR 2023 Excellent Abstract Award." },
    { date: "Nov 2022", type: "Japan", title: "Stratifying autoimmune diseases by peripheral blood immune cells", venue: "9th JCR Basic Research Conference", note: "Presented in Japanese; title translated." },
    { date: "Nov 2022", type: "International", title: "Immunophenotypic Categorization of Systemic Immune-mediated Diseases", venue: "ACR Convergence 2022", note: "EMEUNET Top 10 Abstracts at ACR 2022." },
    { date: "Jun 2022", type: "International", title: "Long-term and Short-term Risk of Malignancy in Idiopathic Inflammatory Myopathy", venue: "EULAR 2022", note: "" },
    { date: "Apr 2021", type: "Japan", title: "Risk factors for adverse drug reactions to trimethoprim-sulfamethoxazole in systemic lupus erythematosus", venue: "65th Annual General Assembly and Scientific Meeting of the Japan College of Rheumatology", note: "" },
    { date: "Nov 2020", type: "International", title: "Adverse Drug Reactions to Trimethoprim-sulfamethoxazole as a Prophylactic Agent Against Pneumocystis Pneumonia in Patients with Systemic Lupus Erythematosus: anti-Sm Antibody as a Possible Risk Factor", venue: "ACR Convergence 2020", note: "" },
    { date: "Aug 2020", type: "Japan", title: "Risk factors for acute exacerbation and mortality in rheumatoid arthritis-associated interstitial lung disease", venue: "64th Annual General Assembly and Scientific Meeting of the Japan College of Rheumatology", note: "Presented in Japanese; title translated." },
    { date: "Jun 2020", type: "International", title: "Risk Factors for Developing and Mortality for Acute Exacerbation of Rheumatoid Arthritis-associated Interstitial Lung Disease", venue: "EULAR 2020", note: "" },
    { date: "Apr 2019", type: "International", title: "Serum aldolase: a useful marker of diagnosis and disease activity in patients with adult-onset Still's disease", venue: "21st APLAR Congress, with the Australian Rheumatology Association", note: "" }
  ],
  profiles: [
    {
      label: "researchmap",
      domain: "researchmap.jp",
      copy: "Profile, awards, projects, committee memberships, and paper list.",
      href: "https://researchmap.jp/shinji04"
    },
    {
      label: "ORCID",
      domain: "orcid.org",
      copy: "Persistent researcher identity and linked works.",
      href: "https://orcid.org/0000-0002-9724-4911"
    },
    {
      label: "Google Scholar",
      domain: "scholar.google.co.jp",
      copy: "Citation view and cross-disciplinary discovery.",
      href: "https://scholar.google.co.jp/citations?user=rGD6khYAAAAJ"
    },
    {
      label: "PubMed Author Search",
      domain: "pubmed.ncbi.nlm.nih.gov",
      copy: "Latest indexed publications and abstracts.",
      href: "https://pubmed.ncbi.nlm.nih.gov/?term=Izuka+Shinji%5BAuthor%5D&sort=date"
    },
    {
      label: "KAKEN Project",
      domain: "kaken.nii.ac.jp",
      copy: "Current JSPS start-up grant for integrated peripheral blood and tissue multi-omics in IIM.",
      href: "https://kaken.nii.ac.jp/grant/KAKENHI-PROJECT-25K23897/"
    },
    {
      label: "Department Website",
      domain: "ryumachi.umin.jp",
      copy: "The University of Tokyo Hospital Department of Allergy and Rheumatology.",
      href: "http://ryumachi.umin.jp/"
    },
    {
      label: "Department Staff Page",
      domain: "ryumachi.umin.jp",
      copy: "Current staff listing for the department.",
      href: "https://ryumachi.umin.jp/staff/index.html"
    },
    {
      label: "Graduate Story",
      domain: "ryumachi.umin.jp",
      copy: "Public profile note on doctoral motivation and training path.",
      href: "https://ryumachi.umin.jp/student/daigakuin/inozuka.html"
    },
    {
      label: "Lindau meeting report",
      domain: "jsps.go.jp",
      copy: "Participant report on the 72nd Lindau Nobel Laureate Meeting (in Japanese).",
      href: "https://www.jsps.go.jp/file/storage/j-lindau/voice/voice_19/r5lindau_izuka_report.pdf"
    },
    {
      label: "LinkedIn",
      domain: "linkedin.com",
      copy: "Professional profile and external connection point.",
      href: "https://www.linkedin.com/in/shinji-izuka-a2b80b192/"
    },
    {
      label: "X",
      domain: "x.com",
      copy: "Research updates, conference activity, and academic communication.",
      href: "https://x.com/IzukaShinji"
    },
    {
      label: "Bluesky",
      domain: "bsky.app",
      copy: "Additional social profile and science network presence.",
      href: "https://bsky.app/profile/shinjiizuka.bsky.social"
    },
    {
      label: "ResearchGate",
      domain: "researchgate.net",
      copy: "Publication network and research visibility channel.",
      href: "https://www.researchgate.net/profile/Shinji-Izuka"
    }
  ]
};

// ---------- Rendering ----------
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ARROW = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>';
const EXT = 'target="_blank" rel="noopener noreferrer"';
const MONTHS = "JanFebMarAprMayJunJulAugSepOctNovDec";
const stamp = (d) => { if (/^\d+$/.test(d)) return Number(d) * 12; const [m, y] = d.split(" "); return Number(y) * 12 + MONTHS.indexOf(m) / 3; };
const note = (t) => (t ? `<p class="note">${esc(t)}</p>` : "");
const fill = (id, items, fn) => { const el = document.getElementById(id); if (el) el.innerHTML = items.map(fn).join(""); };

const publications = SITE_DATA.selectedPublications
  .map((p) => { const [type, date] = p.meta.split(" · "); return { ...p, type, date }; })
  .sort((a, b) => stamp(b.date) - stamp(a.date));

const pubRow = (p) => `<li data-type="${esc(p.type)}"><a class="row" href="${esc(p.href)}" ${EXT}>
  <div class="when"><b>${esc(p.venue)}</b>${esc(p.type)}, ${esc(p.date)}<br>${esc(p.role)}</div>
  <div><h3>${esc(p.title)}</h3>${note(p.copy)}</div>${ARROW}</a></li>`;
const talkRow = (t) => `<li data-type="${esc(t.type)}"><div class="row">
  <div class="when"><b>${esc(t.date)}</b>${esc(t.type)}</div>
  <div><h3>${esc(t.title)}</h3><p class="note">${esc(t.venue)}</p>${note(t.note)}</div></div></li>`;
const dateRow = (d) => `<li><div class="row">
  <div class="when">${esc(d.date || d.meta)}</div>
  <div><h3>${esc(d.title)}</h3>${note(d.note || d.copy)}</div></div></li>`;
const linkRow = (l) => `<li><a class="row" href="${esc(l.href)}" ${EXT}>
  <div class="when">${esc(l.domain)}</div>
  <div><h3>${esc(l.label)}</h3>${note(l.copy)}</div>${ARROW}</a></li>`;

function renderHeader() {
  const host = document.querySelector("[data-site-header]");
  const page = document.body.dataset.page;
  host.innerHTML = `<a class="skip" href="#main">Skip to content</a>
    <header class="top">
      <a class="name" href="index.html"${page === "home" ? ' aria-current="page"' : ""}>Shinji Izuka</a>
      <button class="menu" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav id="site-nav" aria-label="Main">${SITE_DATA.nav.map((n) =>
        `<a href="${n.href}"${n.id === page ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`).join("")}</nav>
    </header>`;
  const top = host.querySelector(".top");
  const menu = host.querySelector(".menu");
  const setMenu = (open) => {
    top.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  };
  menu.addEventListener("click", () => setMenu(!top.classList.contains("open")));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && top.classList.contains("open")) { setMenu(false); menu.focus(); } });
  matchMedia("(min-width: 901px)").addEventListener("change", () => setMenu(false));
}

function renderFooter() {
  const pick = ["researchmap", "ORCID", "Google Scholar", "LinkedIn", "X", "Bluesky"];
  document.querySelector("[data-site-footer]").innerHTML = `<footer class="foot">
    <div class="foot-main"><h2>Shinji Izuka, M.D., Ph.D.</h2><a class="more" href="connect.html">All profiles</a></div>
    <ul>${SITE_DATA.profiles.filter((p) => pick.includes(p.label)).map((p) => `<li><a href="${esc(p.href)}" ${EXT}>${esc(p.label)}</a></li>`).join("")}</ul>
    <small>© ${new Date().getFullYear()} Shinji Izuka. Department of Allergy and Rheumatology, The University of Tokyo Hospital</small>
  </footer>`;
}

function initFilters(hostId, listId, items) {
  const host = document.getElementById(hostId);
  if (!host) return;
  const types = ["All", ...new Set(items.map((i) => i.type))];
  host.innerHTML = types.map((t, i) => `<button type="button" aria-pressed="${i === 0}">${esc(t)}</button>`).join("");
  host.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    host.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    document.querySelectorAll(`#${listId} > li`).forEach((li) => { li.hidden = btn.textContent !== "All" && li.dataset.type !== btn.textContent; });
  });
}

// ---------- Particle figure (drawn by field.js) ----------
const STILL = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const amount = () => (innerWidth < 735 ? 60000 : 160000);

// Home: scrolling carries the particles from the helix through the four steps.
function initSequence() {
  const root = document.querySelector(".seq");
  if (!root) return;
  const canvas = root.querySelector("canvas"), field = createField(canvas, amount());
  if (!field) { root.classList.add("flat"); return; }
  const intro = root.querySelector(".intro"), cap = root.querySelector(".cap");
  const steps = [...root.querySelectorAll(".steps li")];
  let W = 0, H = 0, now = -1, prev = 0, frame = 0, visible = true, mx = 0, my = 0, lx = 0, ly = 0;
  const place = (form) => {
    const a = W / H;
    if (form === 0) return W < 735 ? [0, -0.72, 0, 0.8] : [0, -0.86, 0, 1];
    if (W < 735) return [0, -0.5, 0, clamp(a * 0.98, 0.36, 0.7)];
    return [clamp(a * 0.92, 0.8, 1.7), 0, 0, clamp(a * 0.58, 0.55, 0.92)];
  };
  const target = () => clamp(-root.getBoundingClientRect().top / (root.offsetHeight - H) * 4.2, 0, 4);
  function tick(ms) {
    frame = 0;
    if (!H) return;
    const t = STILL ? Math.round(target()) : target();
    const ease = 1 - Math.exp(-Math.min(200, ms - prev) / 170); prev = ms;   // same speed at any frame rate
    now = now < 0 || STILL ? t : now + (t - now) * ease;
    lx += (mx - lx) * 0.05; ly += (my - ly) * 0.05;
    const k = Math.min(3, Math.floor(now));
    field.draw(k, k + 1, clamp((now - k - 0.16) / 0.68), STILL ? 4 : ms / 1000, place, [lx * 0.16, ly * 0.1]);
    const out = clamp(1 - (now - 0.08) / 0.24);
    intro.style.opacity = out;
    intro.style.visibility = out ? "visible" : "hidden";
    intro.style.transform = `translateY(${(1 - out) * -50}px)`;
    cap.style.opacity = clamp((now - 0.6) / 0.2);
    steps.forEach((li, i) => { li.style.opacity = clamp(1 - (Math.abs(now - i - 1.02) - 0.26) / 0.16); });
    if (visible && !STILL) wake();
  }
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const size = new ResizeObserver(() => { [W, H] = field.resize(); if (frame) cancelAnimationFrame(frame); tick(performance.now()); });
  size.observe(canvas);
  const inView = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
  inView.observe(root);
  addEventListener("scroll", () => { if (visible) wake(); }, { passive: true });
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } }, { passive: true });
}

// Home: the statement darkens word by word while it is read.
function initStatement() {
  const p = document.querySelector(".statement");
  if (!p || STILL) return;
  p.innerHTML = p.textContent.trim().split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(" ");
  const words = [...p.children];
  const sync = () => {
    const b = p.getBoundingClientRect(), done = clamp((innerHeight * 0.9 - b.top) / (innerHeight * 0.45 + b.height * 0.4));
    words.forEach((w, i) => w.classList.toggle("dim", i / words.length >= done));
  };
  sync();
  addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
}

// Research: the same figure, driven by the list beside it.
function initFlow() {
  const root = document.querySelector(".flow");
  if (!root) return;
  const canvas = root.querySelector("canvas"), field = createField(canvas, amount());
  if (!field) { root.querySelector("figure").remove(); return; }
  const buttons = [...root.querySelectorAll(".flow-steps button")];
  let from = 1, to = 1, t = 1, W = 0, H = 0, frame = 0, visible = false, prev = 0, timer = 0;
  const place = () => [0, 0, 0, clamp((W / H) * 0.62, 0.4, 0.95)];
  function tick(ms) {
    frame = 0;
    if (!H) return;
    t = STILL ? 1 : Math.min(1, t + Math.min(0.05, (ms - prev) / 1000) / 1.9);
    prev = ms;
    field.draw(from, to, t, STILL ? 4 : ms / 1000, place);
    if (visible && !STILL) wake();
  }
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
  function go(i) {
    if (i + 1 !== to) { from = to; to = i + 1; t = 0; }
    buttons.forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
    wake();
  }
  const size = new ResizeObserver(() => { [W, H] = field.resize(); if (frame) cancelAnimationFrame(frame); tick(performance.now()); });
  size.observe(canvas);
  // Plays through once on first view, then waits for the reader.
  const inView = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (!visible) return;
    wake();
    if (!timer && !STILL) timer = setInterval(() => { if (to >= 4) clearInterval(timer); else go(to); }, 4200);
  }, { threshold: 0.3 });
  inView.observe(canvas);
  buttons.forEach((b, i) => b.addEventListener("click", () => { clearInterval(timer); timer = -1; go(i); }));
}

renderHeader();
renderFooter();
// Home shows a short, hand-picked list; the subpages hold everything.
const HOME_PAPERS = ["ERN ReCONNET-SLICC-SLEuro consensus on the therapeutic management of rare systemic lupus erythematosus manifestations (part 2)"];
const HOME_AWARDS = ["GCOM 2026 Career Enhancement Award", "ACR-EULAR-APLAR Research Exchange Program"];
fill("home-publications", HOME_PAPERS.map((t) => publications.find((p) => p.title.startsWith(t))).filter(Boolean), pubRow);
fill("home-awards", SITE_DATA.awards.filter((a) => HOME_AWARDS.includes(a.title)), dateRow);
fill("research-chapters", SITE_DATA.themes, (t) => `<li class="chapter"><img src="${esc(t.image)}" width="2880" height="1620" alt="${esc(t.alt)}" loading="lazy"><div><h3>${esc(t.title)}</h3><p>${esc(t.copy)}</p></div></li>`);
document.querySelectorAll("[data-honours]").forEach((el) => { el.innerHTML = `
  <article class="chapter lindau"><img src="images/lindau-harbour.jpg" width="2600" height="1463" alt="Lindau harbour on Lake Constance in evening light, with its lighthouse" loading="${document.body.dataset.page === "achievements" ? "eager" : "lazy"}">
    <div><h3>72nd Lindau Nobel Laureate Meeting</h3><p>Selected as a Young Scientist, Physiology/Medicine, 2023</p></div>
    <small>Photo: <a href="https://commons.wikimedia.org/wiki/File:Lindau_-_Hafen_am_Abend.JPG" ${EXT}>Franzfoto</a>, <a href="https://creativecommons.org/licenses/by/3.0/" ${EXT}>CC BY 3.0</a>, resized</small></article>
  <ul class="counts">
    <li><img src="images/light-four.jpg" width="1200" height="1200" alt="The number four, drawn in light" loading="lazy"><h3>EMEUNET Top 10 Abstracts, four times</h3><p>ACR 2022, EULAR 2023, EULAR 2024 and ACR 2024</p></li>
    <li><img src="images/light-three.jpg" width="1200" height="1200" alt="The number three, drawn in light" loading="lazy"><h3>JCR Excellent Abstract Award, three years running</h3><p>Japan College of Rheumatology, 2023, 2024 and 2025</p></li>
  </ul>`; });
fill("publications-list", publications, pubRow);
/* Paper films: question, method, finding. Every number comes from the paper's abstract or results. */
const FILMS = [
  { file: "muscle", name: "Myositis", paper: "Muscle Tissue Transcriptome", beats: [
    ["What damages muscle in myositis?", "Dermatomyositis and polymyositis weaken muscle, but the immune cells involved are not fully known."],
    ["We read the genes active in muscle.", "RNA sequencing of biopsies from 25 patients, 16 with dermatomyositis and 9 with polymyositis."],
    ["Damage rose with monocytes.", "Patients with higher creatine kinase, a marker of muscle damage, had a higher estimated share of monocytes in their muscle."]] },
  { file: "mctd", name: "Mixed connective tissue disease", paper: "Machine learning-driven", beats: [
    ["Is it one disease?", "Mixed connective tissue disease overlaps with lupus, myositis and systemic sclerosis."],
    ["We trained models on related diseases.", "Machine learning on the immune cell profiles of 193 patients with those three diseases, then applied to 22 with mixed disease."],
    ["Two immune profiles emerged.", "16 of the 22 patients had a lupus-like profile, and more lupus-related symptoms. The other 6 did not."]] },
  { file: "bcell", name: "B cells across diseases", paper: "Integration of transcriptome", beats: [
    ["Do six immune diseases share a pattern?", "Patients are usually grouped by diagnosis. We grouped them by their immune cells instead."],
    ["We compared 23 types of immune cell.", "Cell counts and gene activity from 235 patients with six immune-mediated diseases."],
    ["B cells split patients into two groups.", "66 patients had more differentiated B cells and 169 had more naïve ones. The naïve group had more frequent flares."]] }
];
const BEATS = [[.5, 5.1], [6.5, 11.1], [12.5, 17.7]];
document.querySelectorAll("[data-films]").forEach((root) => {
  const info = FILMS.map((f) => ({ ...f, pub: publications.find((p) => p.title.startsWith(f.paper)) }));
  const small = matchMedia("(max-width: 900px)").matches;
  root.className = "films" + (STILL ? " still" : "");
  root.innerHTML = `
    <div class="screen"><video muted playsinline preload="none" aria-hidden="true"></video><div class="veil"></div><ol class="beats"></ol></div>
    <div class="band reel">
      <ul>${info.map((f) => `<li><button type="button"><i></i><b>${esc(f.name)}</b><span>${esc(f.pub.venue)}, ${esc(String(f.pub.date).match(/\d{4}/)[0])}</span></button></li>`).join("")}</ul>
      <p><a class="more" ${EXT}>Read the paper</a>${STILL ? "" : `<button type="button" class="more hold">Pause</button>`}<span class="fine">Artistic illustration, not study data.</span></p>
    </div>`;
  const video = root.querySelector("video"), beats = root.querySelector(".beats"), tabs = [...root.querySelectorAll(".reel li button")], link = root.querySelector(".reel a"), hold = root.querySelector(".hold");
  let now = 0, held = STILL, seen = false;
  const play = () => { if (!held && seen) video.play().catch(() => {}); };
  const show = (n) => {
    now = n; const f = info[n];
    tabs.forEach((b, i) => { b.setAttribute("aria-pressed", i === n); b.firstChild.style.transform = "scaleX(0)"; });
    beats.innerHTML = f.beats.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("");
    link.href = f.pub.href; link.setAttribute("aria-label", `Read the paper: ${f.pub.title}`);
    video.poster = `films/${f.file}${STILL ? "-finding" : ""}.jpg`;
    if (!STILL) { video.src = `films/${f.file}${small ? "-small" : ""}.mp4`; play(); }
    tick();
  };
  const tick = () => {
    if (STILL) return;
    const t = video.currentTime || 0;
    [...beats.children].forEach((li, i) => li.classList.toggle("on", (t >= BEATS[i][0] && t < BEATS[i][1]) || (i === 2 && !!video.error)));
    if (video.duration) tabs[now].firstChild.style.transform = `scaleX(${t / video.duration})`;
  };
  const loop = () => { tick(); if (!video.paused) requestAnimationFrame(loop); };
  video.addEventListener("play", loop);
  ["seeked", "timeupdate", "error"].forEach((e) => video.addEventListener(e, tick));
  video.addEventListener("ended", () => show((now + 1) % info.length));
  tabs.forEach((b, i) => b.addEventListener("click", () => { if (hold) { held = false; hold.textContent = "Pause"; } show(i); }));
  if (hold) hold.addEventListener("click", () => { held = !held; hold.textContent = held ? "Play" : "Pause"; held ? video.pause() : play(); });
  show(0);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? play() : video.pause(); }, { threshold: .25 }).observe(root.querySelector(".screen"));
});

fill("books-list", SITE_DATA.books, dateRow);
fill("talks-list", SITE_DATA.talks, talkRow);
const themeTile = (t) => `<li><img src="${esc(t.image)}" width="2880" height="1620" alt="${esc(t.alt)}" loading="lazy"><h3>${esc(t.title)}</h3><p>${esc(t.copy)}</p><p class="kw">${t.tags.map(esc).join(", ")}</p></li>`;
fill("research-themes", SITE_DATA.themes, themeTile);
fill("qualifications-list", SITE_DATA.qualifications, dateRow);
fill("media-list", SITE_DATA.media, dateRow);
fill("grants-list", SITE_DATA.grants, dateRow);
fill("awards-list", SITE_DATA.awards, dateRow);
fill("roles-list", SITE_DATA.roles, dateRow);
fill("memberships-list", SITE_DATA.memberships, (m) => `<li>${esc(m.title)}<span>${esc(m.note)}</span></li>`);
fill("profile-timeline", SITE_DATA.timeline, dateRow);
fill("profiles-list", SITE_DATA.profiles, linkRow);
initFilters("publication-filters", "publications-list", publications);
initFilters("talk-filters", "talks-list", SITE_DATA.talks);
initSequence();
initStatement();
initFlow();
