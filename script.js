/* ============================================================
   Tanish Jain — portfolio
   Data + rendering + interaction. No dependencies.

   Content source of truth: resume.pdf (Nov 2026).
   ============================================================ */

/* ─────────────────────────────────────────────────────────────
   DATA
   Edit these arrays to update the site. Nothing else is content.
   ───────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: "ship-detection",
    title: "Object Detection in Optical Aerial Images",
    category: "CV & Detection",
    year: "2025–2026",
    cover: "public/projects/covers/ship-detection.svg",
    status: "Published",
    fit: "contain",
    images: [
      "public/projects/ship-detection/af417654-c086-45c8-aa49-c8b1dd72aa96_page-0001.jpg",
      "public/projects/ship-detection/6a13d38d-be4a-44ed-9300-bbebaefc3a5d.png",
      "public/projects/ship-detection/SCCOS.png",
      "public/projects/ship-detection/cover.png",
    ],
    description:
      "Lightweight oriented-object detectors for small ships in degraded satellite imagery — fog, sea clutter and occlusion.",
    longDescription:
      "Designed GeoStatNet and GFCR-Net for small, oriented ship detection in degraded optical satellite imagery. On SCCOS, GeoStatNet reached AP@0.5 / recall of 0.782 / 0.871 and GFCR-Net 0.790 / 0.892, against 0.690 / 0.764 for R3Det. GFCR-Net generalised without fine-tuning to HRSC2016 (0.861 / 0.955) and FGRSCS (0.794 / 0.887).",
    tags: [
      "Oriented object detection",
      "Frequency-domain features",
      "Satellite imagery",
      "Small objects",
    ],
    techStack: ["PyTorch", "Python", "CUDA", "OpenCV"],
    highlights: [
      "GeoStatNet accepted at IEEE SPACE 2026",
      "GFCR-Net published in IEEE GRSL (early access, August 2026)",
      "SCCOS AP@0.5 / recall: 0.782 / 0.871 (GeoStatNet), 0.790 / 0.892 (GFCR-Net)",
      "Versus 0.690 / 0.764 for R3Det on the same benchmark",
      "Generalises to HRSC2016 and FGRSCS without fine-tuning",
    ],
    metrics: [
      { label: "AP@0.5", value: "0.790" },
      { label: "Recall", value: "0.892" },
      { label: "Datasets", value: "3" },
    ],
  },
  {
    id: "cad-inspection",
    title: "CAD Part Checker",
    category: "CV & Detection",
    year: "2026",
    cover: "public/projects/covers/cad-inspection.svg",
    status: "Completed",
    fit: "contain",
    images: [
      "public/projects/cad-inspection/main_TestImage_absent.jpg",
      "public/projects/cad-inspection/main_BG_00.jpg",
      "public/projects/cad-inspection/main_TestImage2_altered.jpg",
      "public/projects/cad-inspection/main_TestImage3_altered.jpg",
      "public/projects/cad-inspection/TestCase2_known_miss.jpg",
    ],
    description:
      "Checks a CAD model against a photo of the real assembly, part by part — DINOv2 presence scoring with optional SAM masks and VLM verifiers.",
    longDescription:
      "Compares a CAD model with a photo of the real assembly and reports, for every part, whether it is present, absent, altered or unverifiable. The photo is aligned to the CAD render, part regions come from the CAD part-id mask, and presence is scored with DINOv2 features against a complete “golden” photo. Optional SAM masks and VLM verifiers such as Qwen2-VL and InternVL3 arbitrate borderline parts. Modes cover a classical CPU baseline, zero-shot, few-shot bank or head, and a fine-tuned DINOv2. Ships as a Streamlit app with a self-contained HTML report and a benchmark script.",
    tags: [
      "Part presence",
      "DINOv2",
      "Zero-shot / few-shot",
      "VLM verification",
      "Inspection",
    ],
    techStack: ["PyTorch", "DINOv2", "SAM", "Qwen2-VL", "Streamlit"],
    highlights: [
      "62 / 64 verifiable parts correct on the sample, with zero false alarms",
      "Found the removed top-right bolt (washer and nut) in the altered photo",
      "Flags altered-but-present parts, not just missing ones",
      "Classical, zero-shot, few-shot bank/head and fine-tuned DINOv2 modes",
      "Parts hidden, hairline or too small in the CAD view are marked unverifiable, never guessed",
    ],
    metrics: [
      { label: "Parts correct", value: "62 / 64" },
      { label: "False alarms", value: "0" },
      { label: "Absent found", value: "2 / 4" },
    ],
    github: "https://github.com/tanish1403/CAD-Inspections",
  },
  {
    id: "liver-segmentation",
    title: "Liver and Tumor Segmentation in CT Scans",
    category: "Medical Imaging",
    year: "2023–2024",
    cover: "public/projects/covers/liver-segmentation.svg",
    status: "Published",
    images: [
      "public/projects/liver-segmentation/Liver_Compare.png",
      "public/projects/liver-segmentation/FlowDiagram.png",
      "public/projects/liver-segmentation/MAE-UNET.png",
      "public/projects/liver-segmentation/Tumor_comparison.png",
      "public/projects/liver-segmentation/cover.png",
    ],
    description:
      "3D volumetric segmentation of liver and tumour in abdominal CT volumes (NIfTI) using 3D feature pooling and attention.",
    longDescription:
      "Built a 3D-UNet-based segmentation model with an integrated 3D feature pooling module and attention for multi-scale volumetric features, evaluated on the LiTS 2017 dataset in NIfTI format. Reached Dice 0.92 for liver and 0.70 for tumour, outperforming U-Net, V-Net and MA-Net baselines. Published as “3D Feature Pooling Module and Attention Mechanism for Liver and Tumor Segmentation” at CVIP 2024 (Springer, pp. 457–468).",
    tags: [
      "3D segmentation",
      "Medical imaging",
      "Attention",
      "LiTS 2017",
      "NIfTI",
    ],
    techStack: ["TensorFlow", "Python", "nibabel", "SimpleITK", "NumPy"],
    highlights: [
      "Published at CVIP 2024, Springer (pp. 457–468)",
      "Dice 0.92 for volumetric liver segmentation",
      "Dice 0.70 for tumour segmentation",
      "Outperforms U-Net, V-Net and MA-Net baselines",
      "Handles NIfTI (.nii / .nii.gz) 3D abdominal volumes",
    ],
    metrics: [
      { label: "Liver Dice", value: "0.92" },
      { label: "Tumor Dice", value: "0.70" },
      { label: "Benchmark", value: "LiTS'17" },
    ],
    github: "https://github.com/tanish1403/Liver_tumor_segmentation",
  },
  {
    id: "edgepilot",
    title: "EdgePilot AI Studio",
    category: "Tools & Systems",
    year: "2026",
    cover: "public/projects/covers/edgepilot.svg",
    status: "Completed",
    images: [],
    description:
      "Local-first Streamlit workbench and edge-inference lab: model hub, chat, vision, retrieval, tabular analysis and OpenVINO benchmarking in one dashboard.",
    longDescription:
      "A modular, local-first AI workbench built with Streamlit and OpenVINO. Modules cover live system health, a curated Hugging Face model hub with token-based authentication and deterministic local caching, instruction chat with SmolLM2, vision Q&A with SmolVLM, PDF/TXT retrieval with source context, and CSV profiling with Plotly charts and IQR-based outlier inspection. The inference lab discovers OpenVINO devices, generates a valid IR model in one click, and benchmarks it with warm-up runs, p50/p95 latency, RSS sampling and CSV export.",
    tags: ["OpenVINO", "Local inference", "Hugging Face", "RAG", "Streamlit"],
    techStack: ["Streamlit", "OpenVINO", "Hugging Face", "Plotly", "Python"],
    highlights: [
      "One-click OpenVINO IR generation, then p50/p95 latency, RSS sampling and CSV export",
      "Hugging Face model hub: token auth, automated downloads, deterministic local caching",
      "Local SmolLM2 chat and SmolVLM vision Q&A running on CPU",
      "PDF/TXT retrieval with source context and Plotly tabular analysis",
      "Tested on an Intel i5 / 16 GB machine with CPU and integrated graphics",
    ],
    metrics: [
      { label: "Runtime", value: "Local" },
      { label: "Acceleration", value: "OpenVINO" },
      { label: "Models", value: "HF Hub" },
    ],
    github: "https://github.com/tanish1403/Edge-Pilot",
  },
  {
    id: "priorscope",
    title: "Priorscope",
    category: "GenAI & NLP",
    year: "2026",
    cover: "public/projects/covers/priorscope.svg",
    status: "Completed",
    images: [],
    description:
      "Local-first research-idea novelty checker: searches paper sources, judges overlap with an LLM, and shows only quotes verified against the paper text.",
    longDescription:
      "Priorscope turns an idea or draft PDF into editable claims, searches arXiv, Crossref and Semantic Scholar (plus OpenAlex when configured), deduplicates and ranks the results, then asks a configured language model which papers overlap the claims. Model-generated quotes are checked against the stored paper text before they are shown, and report numbers and scores are computed by application code rather than the model. Each run records its model, prompt hash, sources, settings and date, and reports export to Markdown, PDF, offline HTML and BibTeX/RIS/CSL-JSON. Local-first on a single SQLite database, with Ollama, OpenAI-compatible and Anthropic providers.",
    tags: [
      "LLM judging",
      "Evidence verification",
      "RAG",
      "Local-first",
      "Research tools",
    ],
    techStack: [
      "FastAPI",
      "React",
      "TypeScript",
      "SQLite",
      "Ollama",
      "arXiv · Crossref · S2",
    ],
    highlights: [
      "Quotes are verified against the paper text before they are displayed",
      "Scores and report numbers computed in code, never supplied by the model",
      "Per-run reproducibility record: model, prompt hash, sources, settings, date",
      "Exports Markdown, PDF, offline HTML, BibTeX, RIS and CSL-JSON",
      "Binds to 127.0.0.1, one SQLite database, no Docker or hosted service",
    ],
    metrics: [
      { label: "Sources", value: "4" },
      { label: "Storage", value: "SQLite" },
      { label: "Runtime", value: "Local" },
    ],
    github: "https://github.com/tanish1403/priorscope",
  },
  {
    id: "hearthforge",
    title: "Hearthforge",
    category: "Tools & Systems",
    year: "2026",
    cover: "public/projects/covers/hearthforge.svg",
    status: "Alpha",
    images: [],
    description:
      "Local-first AI workstation for software development: a coding agent with review gates, per-workspace permissions and any OpenAI-compatible model.",
    longDescription:
      "A modular, local-first workstation for coding with an agent. The agent loop inspects, searches, plans, edits, runs checks, reads failures and reports — and success is computed from recorded evidence, meaning the applied diffs and the exit codes of checks run after the last edit, never from the model claiming it is done. Every change appears as an approve-or-reject diff and is snapshotted for undo. Read, write, exec, network, install and destructive permissions are enforced per workspace in the backend, and privacy modes keep egress at a single point.",
    tags: [
      "Coding agent",
      "Local-first",
      "Human-in-the-loop",
      "Permissions",
      "BM25 retrieval",
    ],
    techStack: [
      "Python",
      "Ollama",
      "OpenAI-compatible APIs",
      "BM25",
      "DuckDuckGo",
    ],
    highlights: [
      "Agent success is verified from diffs and exit codes, not the model’s word",
      "Every edit is a reviewable diff, snapshotted and undoable",
      "Layered permissions per workspace, enforced in the backend",
      "One-step connection to Ollama, llama.cpp, LM Studio, OpenRouter or any OpenAI-compatible API",
      "Early alpha v0.1.0 — unimplemented capabilities are labelled as planned",
    ],
    metrics: [
      { label: "Version", value: "v0.1.0" },
      { label: "Modes", value: "Plan / Build" },
      { label: "License", value: "Apache-2.0" },
    ],
    github: "https://github.com/tanish1403/HearthForge",
  },
  {
    id: "neuralflow",
    title: "NeuralFlow",
    category: "Tools & Systems",
    year: "2024",
    cover: "public/projects/covers/neuralflow.svg",
    status: "Completed",
    images: [
      "public/projects/neuralflow/NF1.png",
      "public/projects/neuralflow/NF2.png",
      "public/projects/neuralflow/NF3.png",
      "public/projects/neuralflow/cover.png",
    ],
    description:
      "No-code / low-code visual drag-and-drop platform for constructing deep learning architectures with GenAI layer suggestions.",
    longDescription:
      "NeuralFlow is a visual deep learning pipeline builder that democratizes ML model construction. Users drag and drop layer blocks (Conv, Pooling, LSTM, Attention, etc.) onto a React Flow canvas, connect them, and generate training-ready TensorFlow/PyTorch code. A GenAI backend analyzes the pipeline structure and suggests optimal layer configurations and hyperparameters.",
    tags: ["TensorFlow", "TypeScript", "React Flow", "GenAI", "Low-code"],
    techStack: [
      "TypeScript",
      "React",
      "React Flow",
      "TensorFlow.js",
      "FastAPI",
    ],
    highlights: [
      "Drag-and-drop visual canvas for neural network construction",
      "GenAI-powered layer suggestions and hyperparameter tuning",
      "Auto-generates TensorFlow/PyTorch training code",
      "Export to Python notebook with one click",
    ],
    metrics: [
      { label: "Layer Blocks", value: "20+" },
      { label: "Code Gen", value: "Auto" },
      { label: "Frameworks", value: "2" },
    ],
    github: "https://github.com/tanish1403/neuralflow-poc",
  },
  {
    id: "android-camera-isp",
    title: "C Android Camera ISP",
    category: "CV & Detection",
    year: "2024",
    cover: "public/projects/covers/android-camera-isp.svg",
    status: "Completed",
    images: [
      "public/projects/android-camera-isp/ISP_1.png",
      "public/projects/android-camera-isp/ISP_2.png",
    ],
    description:
      "Low-level C/C++ Android camera Image Signal Processing (ISP) pipeline for real-time mobile camera frame processing.",
    longDescription:
      "Built a C/C++-based Android camera Image Signal Processing (ISP) project focused on low-level camera-frame processing and real-time imaging workflows. Implemented modular image-processing components for raw camera data, emphasizing efficient computation, low-level debugging, and embedded/mobile camera imaging constraints.",
    tags: ["C/C++", "Android", "ISP pipeline", "Image processing", "Real-time"],
    techStack: ["C", "C++", "Android NDK"],
    highlights: [
      "Low-level raw frame camera ISP pipeline in C/C++",
      "Optimized for mobile and embedded hardware constraints",
      "Modular components for noise reduction, demosaicing, and color correction",
    ],
    metrics: [
      { label: "Language", value: "C/C++" },
      { label: "Target", value: "Android" },
      { label: "Type", value: "ISP" },
    ],
    github: "https://github.com/tanish1403/C-Android-Camera-ISP",
  },
  {
    id: "fashion-genai",
    title: "Conversational Fashion GenAI",
    category: "GenAI & NLP",
    year: "2023",
    cover: "public/projects/covers/fashion-genai.svg",
    status: "Completed",
    images: [],
    description:
      "LangChain agentic fashion chatbot providing context-aware, trend-informed outfit recommendations. Flipkart Grid 5.0 finalist.",
    longDescription:
      "Built an agentic chatbot using LangChain and LLM agents for context-aware, trend-aware product recommendations. Scraped e-commerce and social-media data to populate a trend-rated recommendation database. Submitted as a Flipkart Grid 5.0 finalist team solution.",
    tags: ["LLMs", "LangChain", "Agentic AI", "Web scraping", "Python"],
    techStack: ["Python", "LangChain", "LLMs", "Web scraping"],
    highlights: [
      "Flipkart Grid 5.0 finalist team solution",
      "Multi-agent LangChain architecture for trend-aware recommendations",
      "Automated e-commerce and social-media trend scraping",
    ],
    metrics: [
      { label: "Hackathon", value: "Grid 5.0" },
      { label: "Result", value: "Finalist" },
      { label: "Stack", value: "LangChain" },
    ],
    github: "https://github.com/tanish1403/fashionAIChatbot",
  },
  {
    id: "face-attendance",
    title: "Face Recognition Attendance System",
    category: "CV & Detection",
    year: "2023",
    cover: "public/projects/covers/face-attendance.svg",
    status: "Completed",
    images: [
      "public/projects/face-attendance/FR1.png",
      "public/projects/face-attendance/FR2.png",
      "public/projects/face-attendance/FR3.png",
    ],
    description:
      "Automated classroom attendance tracking using FaceNet transfer learning deployed on lightweight edge hardware.",
    longDescription:
      "Automated classroom attendance system using FaceNet-based face recognition with transfer learning. A lightweight inference backend processes live video streams to identify students and mark attendance in a real-time database with sub-200ms per-frame latency.",
    tags: ["FaceNet", "Transfer learning", "OpenCV", "Python", "Edge AI"],
    techStack: ["Python", "TensorFlow", "OpenCV"],
    highlights: [
      "98.5% face recognition accuracy",
      "Sub-200ms per-frame real-time inference",
      "Automated attendance logging backend",
    ],
    metrics: [
      { label: "Accuracy", value: "98.5%" },
      { label: "Latency", value: "<200ms" },
      { label: "Model", value: "FaceNet" },
    ],
    github: "https://github.com/tanish1403/Face-Recognition-Attendance-System",
  },
  {
    id: "heart-disease",
    title: "Heart Disease Prediction",
    category: "Medical Imaging",
    year: "2023",
    cover: "public/projects/covers/heart-disease.svg",
    status: "Completed",
    images: [
      "public/projects/heart-disease/HD_1.png",
      "public/projects/heart-disease/output.png",
    ],
    description:
      "Comparative machine learning study evaluating SVM, XGBoost, Random Forest and KNN for binary cardiac risk classification.",
    longDescription:
      "A comparative study of classical ML classifiers for heart disease prediction on clinical health datasets. Evaluated SVM, XGBoost, Random Forest, Logistic Regression and KNN with extensive hyperparameter tuning via GridSearchCV.",
    tags: ["Scikit-learn", "XGBoost", "Data analysis", "Python"],
    techStack: ["Python", "Scikit-learn", "XGBoost"],
    highlights: [
      "XGBoost best model: 87.2% accuracy, 0.91 AUC-ROC",
      "5 classifiers benchmarked with GridSearchCV hyperparameter tuning",
    ],
    metrics: [
      { label: "Accuracy", value: "87.2%" },
      { label: "AUC-ROC", value: "0.91" },
      { label: "Best Model", value: "XGBoost" },
    ],
    github:
      "https://github.com/tanish1403/heart-disease-prediction-using-machine-learning",
  },
  {
    id: "query-engine",
    title: "RAG-Powered Query Engine for Tabular Data",
    category: "GenAI & NLP",
    year: "2023",
    cover: "public/projects/covers/query-engine.svg",
    status: "Completed",
    images: ["public/projects/query-engine/demo.jpg"],
    description:
      "Natural-language questions over CSV and tabular data by embedding table rows in Qdrant and synthesising cited answers with OpenAI.",
    longDescription:
      "Built a retrieval-augmented generation query engine for natural-language questions over CSV and tabular datasets: table rows are embedded in Qdrant, semantically relevant contexts are retrieved, and OpenAI models integrated through LangChain generate context-grounded answers with source citations.",
    tags: ["RAG", "Qdrant", "OpenAI", "LangChain", "Python"],
    techStack: ["Python", "OpenAI", "Qdrant", "LangChain"],
    highlights: [
      "RAG pipeline with Qdrant vector similarity retrieval",
      "Context-grounded answers with source citations",
      "Handles complex natural-language queries over structured data",
    ],
    metrics: [
      { label: "Vector DB", value: "Qdrant" },
      { label: "LLM", value: "OpenAI" },
      { label: "Architecture", value: "RAG" },
    ],
    github:
      "https://github.com/tanish1403/LLM-based-Automatic-query-Engine-on-Quadrant-",
  },
];

const PUBLICATIONS = [
  {
    title:
      "GeoStatNet: Geometric-Statistical Feature Fusion for Robust Ship Detection in Degraded Maritime Environments",
    authors: "Tanish Jain, V. Jain, S. K. Dhara",
    venue: "IEEE SPace, Aerospace and defenCE Conference (SPACE 2026)",
    status: "Accepted",
    year: "2026",
  },
  {
    title:
      "GFCR-Net: Gradient-Guided and Frequency-Gated Context Refinement for Robust Ship Detection in Complex Optical Remote Sensing Images",
    authors: "Tanish Jain, V. Jain, S. K. Dhara",
    venue: "IEEE Geoscience and Remote Sensing Letters",
    publisher: "Early access, 28 Aug 2026",
    status: "Published",
    year: "2026",
    url: "https://doi.org/10.1109/LGRS.2026.3728459",
    linkLabel: "doi.org/10.1109/LGRS.2026.3728459",
  },
  {
    title:
      "TSRNet: A Lightweight Thermal Saliency Refinement Network for Tiny Human Detection",
    authors: "V. Jain, Tanish Jain, S. K. Dhara",
    venue: "National Conference on Communications (NCC 2026)",
    publisher: "IEEE, pp. 472–477",
    status: "Published",
    year: "2026",
    url: "https://ieeexplore.ieee.org/document/11478916/",
    linkLabel: "ieeexplore.ieee.org/document/11478916",
  },
  {
    title:
      "SAPNet: A Lightweight and Efficient Saliency-Aware Path Network for Tiny Human Detection in Thermal Aerial Imagery",
    authors: "V. Jain, Tanish Jain, S. K. Dhara",
    venue: "IEEE SPace, Aerospace and defenCE Conference (SPACE 2026)",
    status: "Accepted",
    year: "2026",
  },
  {
    title:
      "3D Feature Pooling Module and Attention Mechanism for Liver and Tumor Segmentation",
    authors: "R. Rabidas, Tanish Jain, S. Kumar, S. Mandia, A. Roy",
    venue:
      "International Conference on Computer Vision and Image Processing (CVIP 2024)",
    publisher: "Springer, pp. 457–468",
    status: "Published",
    year: "2024",
    url: "https://link.springer.com/chapter/10.1007/978-3-031-93688-3_33",
    linkLabel: "link.springer.com/chapter/10.1007/978-3-031-93688-3_33",
  },
];

const AWARDS = [
  {
    title: "M.Tech Initiative delegate",
    event: "IEEE SPACE",
    year: "2026",
    desc: "Selected as a delegate for the M.Tech Initiative at IEEE SPACE 2026.",
  },
  {
    title: "Finalist",
    event: "Flipkart Grid 5.0",
    year: "2023",
    desc: "Finalist team solution for a multi-agent conversational fashion recommender.",
  },
  {
    title: "Grand finalist",
    event: "Smart India Hackathon",
    year: "2022",
    desc: "Grand finalist in India’s national innovation hackathon.",
  },
];

const SKILLS = [
  { category: "Languages", skills: ["C/C++", "Python", "SQL", "MATLAB"] },
  {
    category: "ML frameworks",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "ONNX",
      "Hugging Face Transformers",
    ],
  },
  { category: "Vision & imaging", skills: ["OpenCV", "Pillow"] },
  {
    category: "Generative & multimodal",
    skills: [
      "LLMs",
      "VLMs",
      "RAG",
      "OpenAI",
      "Qdrant",
      "CLIP",
      "PaddleOCR",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    category: "Data & visualisation",
    skills: ["pandas", "NumPy", "SciPy", "Plotly"],
  },
  {
    category: "Edge & dev tools",
    skills: ["OpenVINO", "Streamlit", "Git", "Docker", "CI/CD", "Linux"],
  },
];

const CERTS = [
  {
    title: "Retrieval Augmented Generation (RAG)",
    issuer: "DeepLearning.AI",
    year: "Oct 2026",
  },
  {
    title: "Functions, Tools and Agents with LangChain",
    issuer: "DeepLearning.AI",
    year: "2026",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI / Coursera",
    year: "2023",
  },
  {
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM / Coursera",
    year: "2023",
  },
];

const EXPERIENCE = [
  {
    role: "Developer Intern",
    org: "Samsung R&D Institute India · Platform Intelligence",
    when: "Jan 2026 — Jul 2026",
    where: "Bangalore, India",
    bullets: [
      "Worked on an AI data-generation system, building an MLLM-powered quality-check pipeline that evaluated synthetic training samples across multiple tasks and filtered low-quality data automatically.",
      "Designed a per-sample scoring framework that fused OCR text, image features, vision-language embeddings and zero-shot CLIP embeddings into a custom out-of-distribution quality score, replacing manual review.",
      "Developed a statistical calibration method that sets OOD thresholds from clean in-distribution data alone, removing the need for manually labelled low-quality examples.",
    ],
  },
  {
    role: "PG Researcher",
    org: "PRISM Research Group — with Dr. Sobhan Kanti Dhara",
    when: "Jan 2025 — Jan 2026",
    where: "NIT Rourkela, India",
    bullets: [
      "Led research on lightweight detection of small and oriented objects in satellite imagery under fog, sea clutter and occlusion; designed GeoStatNet and GFCR-Net.",
      "Benchmarked both on SCCOS: GeoStatNet 0.782 AP@0.5 / 0.871 recall, GFCR-Net 0.790 / 0.892, versus 0.690 / 0.764 for R3Det. GFCR-Net generalised without fine-tuning to HRSC2016 (0.861 / 0.955) and FGRSCS (0.794 / 0.887).",
      "Contributed to thermal tiny-object detection research and co-authored SAPNet, TSRNet and CSPNet.",
    ],
  },
  {
    role: "Freelance Deep Learning Engineer",
    org: "Upwork",
    when: "Nov 2023 — Feb 2024",
    where: "Remote",
    bullets: [
      "Built TensorFlow pipelines for gigapixel whole-slide pathology images (up to ~100K × 100K px, SVS) using multiple instance learning, ResNet features and attention pooling for tumour classification.",
      "Developed a cell-level mutation-detection pipeline using Vision Transformers in GPU-enabled Docker containers to generate segmentation masks and flag mutated cells for downstream analysis.",
    ],
  },
  {
    role: "Data Science Intern",
    org: "Navodita Infotech",
    when: "Nov 2023 — Dec 2023",
    where: "India",
    bullets: [
      "Developed a recommender system for an e-commerce platform using TensorFlow Recommenders.",
      "Implemented ML algorithms to analyse user preferences and improve accuracy, working with the development team to integrate the system into the existing site.",
    ],
  },
  {
    role: "Computer Vision Intern",
    org: "Malaviya National Institute of Technology (MNIT)",
    when: "Jun 2023 — Jul 2023",
    where: "Jaipur, India",
    bullets: [
      "Built and deployed a real-time PCB defect-detection web application using a YOLOv7 inference pipeline and Streamlit for live image uploads and instant defect flagging.",
      "Added an interactive labelling canvas to correct missed defects, reducing manual inspection effort and accelerating dataset iteration and model feedback.",
    ],
  },
];

const FILTERS = [
  "All",
  "CV & Detection",
  "Medical Imaging",
  "GenAI & NLP",
  "Tools & Systems",
];

/* Flagship projects shown large at the top of "Selected work",
   with the result image that best shows the work. */
const FEATURED = [
  { id: "ship-detection", image: "public/projects/ship-detection/6a13d38d-be4a-44ed-9300-bbebaefc3a5d.png" },
  { id: "cad-inspection", image: "public/projects/cad-inspection/main_TestImage_absent.jpg" },
  { id: "liver-segmentation", image: "public/projects/liver-segmentation/Liver_Compare.png" },
];

/* Phrases for the hero line "Currently working on …" */
const NOW = [
  "oriented object detection",
  "tiny-object detection in thermal imagery",
  "multimodal data-quality scoring",
  "local-first LLM tools",
];

/* Extra search terms so a skill finds projects and roles that name it differently. */
const SKILL_ALIASES = {
  "C/C++": ["C", "C++", "C/C++"],
  "Hugging Face Transformers": ["Hugging Face"],
  LLMs: ["LLM", "LLMs", "Ollama", "OpenAI-compatible"],
  VLMs: ["VLM", "Qwen2-VL", "SmolVLM", "vision-language", "MLLM"],
  RAG: ["RAG", "retrieval"],
  CLIP: ["CLIP"],
  OpenCV: ["OpenCV"],
  "CI/CD": ["CI/CD"],
};

const CATEGORY_LABEL = {
  "CV & Detection": "Vision",
  "Medical Imaging": "Medical",
  "GenAI & NLP": "Generative AI",
  "Tools & Systems": "Systems",
};

/* ─────────────────────────────────────────────────────────────
   HELPERS
   ───────────────────────────────────────────────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const byId = (id) => PROJECTS.find((p) => p.id === id);
const featuredIds = new Set(FEATURED.map((f) => f.id));

function statusMarkup(status) {
  const s = status.toLowerCase();
  const cls = s.includes("published") ? "status-pub" : s.includes("accepted") ? "status-acc" : s.includes("alpha") ? "status-alpha" : "status-done";
  return `<span class="status ${cls}">${esc(status)}</span>`;
}

const tagsMarkup = (items) => items.map((t) => `<li>${esc(t)}</li>`).join("");

/* ─────────────────────────────────────────────────────────────
   BOOT
   ───────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHeader();
  initHeroCanvas();
  initRotator();
  initCounters();
  initFocus();
  renderExperience();
  renderFeatured();
  renderWork();
  renderPapers();
  renderAwards();
  renderSkills();
  renderCerts();
  initDialog();
  initPalette();
  initCopy();
  initReveal();
  $("#year").textContent = new Date().getFullYear();
});

/* ─────────────────────────────────────────────────────────────
   THEME
   ───────────────────────────────────────────────────────────── */
function syncTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  $("#theme-toggle").setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#0F1822" : "#EEF2F5");
}
function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  syncTheme();
}
function initTheme() {
  syncTheme();
  $("#theme-toggle").addEventListener("click", toggleTheme);
}

/* ─────────────────────────────────────────────────────────────
   HEADER: stuck state, progress bar, scroll spy, mobile menu
   ───────────────────────────────────────────────────────────── */
function initHeader() {
  const head = $("#site-head");
  const bar = $("#progress");
  const nav = $("#nav");
  const menu = $("#menu-btn");
  const links = $$(".nav-link", nav);

  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    head.classList.toggle("is-stuck", y > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => {
        const on = a.getAttribute("href") === "#" + e.target.id;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  const setMenu = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  };
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
}

/* ─────────────────────────────────────────────────────────────
   HERO CANVAS: drifting oriented bounding boxes; the cursor is
   "detected" too. Paused off-screen; static under reduced motion.
   ───────────────────────────────────────────────────────────── */
function initHeroCanvas() {
  const canvas = $("#hero-canvas");
  const hero = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  const LABELS = ["ship", "ship", "ship", "vessel", "ship", "person", "ship", "ship"];
  let W = 0, H = 0, dpr = 1, boxes = [], running = false, raf = 0, t0 = performance.now();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: false, conf: 0.5 };
  const fine = window.matchMedia("(pointer: fine)").matches;

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  let colLine, colDet, colInk;
  const readColors = () => { colLine = css("--line-2"); colDet = css("--det-line"); colInk = css("--ink"); };

  function seed() {
    const n = W < 700 ? 4 : 8;
    boxes = Array.from({ length: n }, (_, i) => ({
      x: Math.random() * W,
      y: H * 0.1 + Math.random() * H * 0.8,
      w: 40 + Math.random() * 90,
      h: 14 + Math.random() * 26,
      a: (Math.random() - 0.5) * 1.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.12,
      va: (Math.random() - 0.5) * 0.0015,
      conf: 0.62 + Math.random() * 0.35,
      label: LABELS[i % LABELS.length],
      lock: i === 1 || i === 5,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    readColors();
    if (!boxes.length) seed();
    draw(performance.now());
  }

  function drawBox(x, y, w, h, a, color, label, alpha, corners) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(a);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color; ctx.lineWidth = 1.5;
    if (corners) {
      const c = Math.min(10, w / 4, h / 3);
      ctx.beginPath();
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
        const px = (sx * w) / 2, py = (sy * h) / 2;
        ctx.moveTo(px - sx * c, py); ctx.lineTo(px, py); ctx.lineTo(px, py - sy * c);
      });
      ctx.stroke();
    } else {
      ctx.strokeRect(-w / 2, -h / 2, w, h);
    }
    if (label) {
      ctx.font = '500 10px "DM Mono", ui-monospace, monospace';
      const tw = ctx.measureText(label).width + 10;
      ctx.fillStyle = color;
      ctx.fillRect(-w / 2 - 0.75, -h / 2 - 15, tw, 15);
      ctx.fillStyle = color === colDet ? "#142130" : colInk;
      ctx.fillText(label, -w / 2 + 4.25, -h / 2 - 4);
    }
    ctx.restore();
  }

  function draw(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    boxes.forEach((b) => {
      if (!reduceMotion) {
        b.x += b.vx; b.y += b.vy; b.a += b.va;
        if (b.x < -100) b.x = W + 100; if (b.x > W + 100) b.x = -100;
        if (b.y < -60) b.y = H + 60; if (b.y > H + 60) b.y = -60;
      }
      const flick = b.conf + Math.sin(t * 0.8 + b.phase) * 0.03;
      const label = `${b.label} ${flick.toFixed(2)}`;
      drawBox(b.x, b.y, b.w, b.h, b.a, b.lock ? colDet : colLine, label, b.lock ? 0.75 : 0.9, false);
    });

    if (pointer.on) {
      pointer.x += (pointer.tx - pointer.x) * 0.18;
      pointer.y += (pointer.ty - pointer.y) * 0.18;
      pointer.conf += (0.97 - pointer.conf) * 0.04;
      const wob = Math.sin(t * 2) * 0.03;
      drawBox(pointer.x, pointer.y, 74, 74, wob, colDet, `visitor ${pointer.conf.toFixed(2)}`, 0.95, true);
    }
  }

  function loop(now) {
    draw(now);
    if (running) raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!running && !reduceMotion) { running = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  resize();
  window.addEventListener("resize", () => { boxes = []; resize(); });
  new MutationObserver(() => { readColors(); if (!running) draw(performance.now()); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  if (fine && !reduceMotion) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      pointer.tx = e.clientX - r.left; pointer.ty = e.clientY - r.top;
      if (!pointer.on) { pointer.x = pointer.tx; pointer.y = pointer.ty; pointer.conf = 0.41; pointer.on = true; }
    });
    hero.addEventListener("pointerleave", () => { pointer.on = false; });
  }
}

/* "Currently working on …" rotator */
function initRotator() {
  const el = $("#rotator");
  if (reduceMotion) return;
  let i = 0;
  setInterval(() => {
    el.classList.add("is-out");
    setTimeout(() => {
      i = (i + 1) % NOW.length;
      el.textContent = NOW[i];
      el.classList.remove("is-out");
    }, 300);
  }, 3200);
}

/* Count-up numbers in the proof strip */
function initCounters() {
  if (reduceMotion) return;
  $$("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || "0", 10);
    const dur = 1400, t0 = performance.now() + 800;
    el.textContent = (0).toFixed(dec);
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / dur));
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* About: focus areas jump to filtered projects */
function initFocus() {
  $$("[data-focus-count]").forEach((el) => {
    const n = PROJECTS.filter((p) => p.category === el.dataset.focusCount).length;
    el.textContent = `${n} project${n === 1 ? "" : "s"}`;
  });
  $$("[data-goto-filter]").forEach((btn) =>
    btn.addEventListener("click", () => {
      workState.filter = btn.dataset.gotoFilter;
      workState.q = "";
      $("#work-search").value = "";
      applyWork();
      $(".more").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }),
  );
}

/* Featured rows fade in once, as the one scroll-triggered reveal */
function initReveal() {
  const els = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  els.forEach((e) => io.observe(e));
}

/* ─────────────────────────────────────────────────────────────
   EXPERIENCE: accessible tabs
   ───────────────────────────────────────────────────────────── */
function renderExperience() {
  const tabs = $("#xp-tabs");
  const panel = $("#xp-panel");
  const shortOrg = (o) => o.split(" · ")[0].split(" — ")[0].replace(/\s*\(.*\)/, "");

  tabs.innerHTML =
    EXPERIENCE.map((x, i) => `
      <button class="xp-tab" role="tab" id="xp-tab-${i}" aria-controls="xp-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
        <span class="t-org">${esc(shortOrg(x.org))}</span>
        <span class="t-when">${esc(x.when.replace("—", "to"))}</span>
      </button>`).join("") + `<span class="xp-ind" aria-hidden="true"></span>`;

  const ind = $(".xp-ind", tabs);
  const btns = $$(".xp-tab", tabs);

  const show = (i, focus) => {
    const x = EXPERIENCE[i];
    btns.forEach((b, j) => {
      b.setAttribute("aria-selected", String(i === j));
      b.tabIndex = i === j ? 0 : -1;
    });
    if (focus) btns[i].focus();
    ind.style.top = btns[i].offsetTop + "px";
    ind.style.height = btns[i].offsetHeight + "px";
    panel.setAttribute("aria-labelledby", `xp-tab-${i}`);
    panel.innerHTML = `
      <h3 class="xp-role">${esc(x.role)}</h3>
      <p class="xp-org">${esc(x.org)}</p>
      <div class="xp-meta"><span class="pill">${esc(x.when.replace("—", "to"))}</span><span class="pill">${esc(x.where)}</span></div>
      <ul class="xp-list">${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    if (window.innerWidth <= 900) {
      const b = btns[i];
      tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  btns.forEach((b, i) => {
    b.addEventListener("click", () => show(i));
    b.addEventListener("keydown", (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) { e.preventDefault(); show((i + keys[e.key] + btns.length) % btns.length, true); }
      if (e.key === "Home") { e.preventDefault(); show(0, true); }
      if (e.key === "End") { e.preventDefault(); show(btns.length - 1, true); }
    });
  });
  show(0);
  window.addEventListener("resize", () => {
    const i = btns.findIndex((b) => b.getAttribute("aria-selected") === "true");
    ind.style.top = btns[i].offsetTop + "px"; ind.style.height = btns[i].offsetHeight + "px";
  });
}

/* ─────────────────────────────────────────────────────────────
   WORK: featured rows + filterable, searchable grid
   ───────────────────────────────────────────────────────────── */
function renderFeatured() {
  $("#featured").innerHTML = FEATURED.map(({ id, image }) => {
    const p = byId(id);
    return `
      <article class="feat reveal">
        <button class="feat-media" type="button" data-open="${p.id}" aria-label="Open case study: ${esc(p.title)}">
          <img src="${esc(image)}" alt="" loading="lazy" />
          <span class="scan" aria-hidden="true"></span>
          <span class="open-hint" aria-hidden="true"><svg class="icon"><use href="#i-expand" /></svg>View case study</span>
        </button>
        <div class="feat-copy">
          <div class="feat-meta">${statusMarkup(p.status)}<span class="pill">${esc(CATEGORY_LABEL[p.category])}</span><span class="pill">${esc(p.year.replace("–", " to "))}</span></div>
          <h3 class="feat-title">${esc(p.title)}</h3>
          <p class="feat-desc">${esc(p.description)}</p>
          <dl class="metrics">${p.metrics.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join("")}</dl>
          <div class="feat-actions">
            <button class="btn btn-ink btn-sm" type="button" data-open="${p.id}">Read case study</button>
            ${p.github ? `<a class="btn btn-line btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-github" /></svg>Source</a>` : ""}
          </div>
        </div>
      </article>`;
  }).join("");
  $$("#featured [data-open]").forEach((b) => b.addEventListener("click", () => openProject(b.dataset.open)));
}

const workState = { filter: "All", q: "" };
const MORE = () => PROJECTS.filter((p) => !featuredIds.has(p.id));

function renderWork() {
  const list = MORE();
  $("#work-filters").innerHTML = FILTERS.map((f) => {
    const n = f === "All" ? list.length : list.filter((p) => p.category === f).length;
    return `<button class="chip" type="button" data-filter="${esc(f)}" aria-pressed="${f === "All"}">${esc(f === "All" ? "All" : CATEGORY_LABEL[f])}<span class="chip-n">${n}</span></button>`;
  }).join("");

  $("#work-grid").innerHTML = list.map((p) => {
    const kpi = p.metrics.slice(0, 2).map((m) => `<span>${esc(m.label)}<b>${esc(m.value)}</b></span>`).join("");
    return `
      <button class="card" type="button" data-open="${p.id}" data-cat="${esc(p.category)}"
        data-text="${esc([p.title, p.description, ...p.tags, ...p.techStack].join(" ").toLowerCase())}">
        <span class="card-cover"><img src="${esc(p.cover)}" alt="" loading="lazy" /></span>
        <span class="card-body">
          <span class="card-meta"><span>${esc(CATEGORY_LABEL[p.category])}</span><span>${esc(p.year)}</span>${p.status === "Alpha" ? "<span>Alpha</span>" : ""}</span>
          <span class="card-title">${esc(p.title)}</span>
          <span class="card-desc">${esc(p.description)}</span>
          <span class="card-kpi">${kpi}</span>
        </span>
      </button>`;
  }).join("");

  $$("#work-filters .chip").forEach((c) =>
    c.addEventListener("click", () => { workState.filter = c.dataset.filter; applyWork(); }));
  $("#work-search").addEventListener("input", (e) => { workState.q = e.target.value.trim().toLowerCase(); applyWork(); });
  $("#work-reset").addEventListener("click", () => { workState.filter = "All"; workState.q = ""; $("#work-search").value = ""; applyWork(); });

  $$("#work-grid .card").forEach((card) => {
    card.addEventListener("click", () => openProject(card.dataset.open));
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

function applyWork() {
  $$("#work-filters .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === workState.filter)));
  let shown = 0;
  $$("#work-grid .card").forEach((card) => {
    const ok = (workState.filter === "All" || card.dataset.cat === workState.filter) &&
      (!workState.q || card.dataset.text.includes(workState.q));
    const was = !card.classList.contains("is-hidden");
    card.classList.toggle("is-hidden", !ok);
    if (ok) {
      shown++;
      if (!was) { card.classList.remove("is-enter"); void card.offsetWidth; card.classList.add("is-enter"); }
    }
  });
  $("#work-empty").hidden = shown > 0;
}

/* ─────────────────────────────────────────────────────────────
   RESEARCH
   ───────────────────────────────────────────────────────────── */
function citation(p) {
  const tail = [p.venue, p.publisher, p.year].filter(Boolean).join(", ");
  return `${p.authors}, "${p.title}," ${tail}.${p.url ? " " + p.url : ""}`;
}

function renderPapers() {
  const sorted = [...PUBLICATIONS];
  const statuses = ["All", ...new Set(sorted.map((p) => p.status))];
  $("#paper-filters").innerHTML = statuses.map((s) => {
    const n = s === "All" ? sorted.length : sorted.filter((p) => p.status === s).length;
    return `<button class="chip" type="button" data-status="${esc(s)}" aria-pressed="${s === "All"}">${esc(s)}<span class="chip-n">${n}</span></button>`;
  }).join("");

  $("#papers").innerHTML = sorted.map((p, i) => {
    const authors = esc(p.authors).replace("Tanish Jain", "<strong>Tanish Jain</strong>");
    const title = p.url
      ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>`
      : esc(p.title);
    return `
      <li class="paper" data-status="${esc(p.status)}">
        <span class="paper-year">${esc(p.year)}</span>
        <div>
          <h3 class="paper-title">${title}</h3>
          <p class="paper-venue">${esc(p.venue)}${p.publisher ? `, ${esc(p.publisher)}` : ""}</p>
          <p class="paper-authors">${authors}</p>
        </div>
        <div class="paper-side">
          ${statusMarkup(p.status)}
          <button class="cite-btn" type="button" data-cite="${i}"><svg class="icon"><use href="#i-quote" /></svg>Copy citation</button>
        </div>
      </li>`;
  }).join("");

  $$("#paper-filters .chip").forEach((c) => c.addEventListener("click", () => {
    $$("#paper-filters .chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
    $$("#papers .paper").forEach((li) => li.classList.toggle("is-hidden", c.dataset.status !== "All" && li.dataset.status !== c.dataset.status));
  }));
  $$("#papers [data-cite]").forEach((b) => b.addEventListener("click", () => copyText(citation(sorted[+b.dataset.cite]), "Citation copied")));
}

function renderAwards() {
  $("#awards").innerHTML = AWARDS.map((a) => `
    <li class="award">
      <p class="award-when">${esc(a.event)}, ${esc(a.year)}</p>
      <h4 class="award-title">${esc(a.title)}</h4>
      <p class="award-desc">${esc(a.desc)}</p>
    </li>`).join("");
}

/* ─────────────────────────────────────────────────────────────
   SKILLS: click a tool to see where it was used
   ───────────────────────────────────────────────────────────── */
function usesOf(skill) {
  const terms = (SKILL_ALIASES[skill] || [skill]).map((t) => t.toLowerCase());
  const hit = (text) => {
    const s = " " + text.toLowerCase() + " ";
    return terms.some((t) => {
      const re = new RegExp(`(^|[^a-z0-9+])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9+]|$)`, "i");
      return re.test(s);
    });
  };
  const projects = PROJECTS.filter((p) => [...p.techStack, ...p.tags].some(hit) || hit(p.longDescription));
  const roles = EXPERIENCE.filter((x) => x.bullets.some(hit));
  return { projects, roles };
}

function renderSkills() {
  $("#skill-groups").innerHTML = SKILLS.map((g) => `
    <div class="skill-group">
      <h3>${esc(g.category)} <span>${g.skills.length}</span></h3>
      <div class="skill-chips">${g.skills.map((s) => `<button class="skill" type="button" aria-pressed="false" data-skill="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    </div>`).join("");

  const usage = $("#usage");
  const chips = $$(".skill");
  const empty = usage.innerHTML;

  chips.forEach((chip) => chip.addEventListener("click", () => {
    const on = chip.getAttribute("aria-pressed") === "true";
    chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
    if (on) { usage.innerHTML = empty; usage.classList.remove("has-sel"); return; }
    chip.setAttribute("aria-pressed", "true");
    const s = chip.dataset.skill;
    const { projects, roles } = usesOf(s);
    const total = projects.length + roles.length;
    usage.classList.add("has-sel");
    usage.innerHTML = `
      <h3>${esc(s)}</h3>
      <p class="usage-sub">${total ? `Used in ${projects.length} project${projects.length === 1 ? "" : "s"}${roles.length ? ` and ${roles.length} role${roles.length === 1 ? "" : "s"}` : ""}` : "Part of my everyday toolkit; not tied to a single project here."}</p>
      <ul class="usage-list">
        ${projects.map((p) => `<li><button type="button" data-open="${p.id}"><b>${esc(p.title)}</b><span>${esc(p.year)}</span></button></li>`).join("")}
        ${roles.map((x) => `<li><button type="button" data-role="${EXPERIENCE.indexOf(x)}"><b>${esc(x.role)}</b><span>${esc(x.org.split(" · ")[0].split(" — ")[0])}</span></button></li>`).join("")}
      </ul>`;
    $$("[data-open]", usage).forEach((b) => b.addEventListener("click", () => openProject(b.dataset.open)));
    if (window.innerWidth <= 1080) usage.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    $$("[data-role]", usage).forEach((b) => b.addEventListener("click", () => {
      $("#experience").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      $(`#xp-tab-${b.dataset.role}`).click();
    }));
  }));
}

function renderCerts() {
  $("#certs").innerHTML = CERTS.map((c) => `
    <li class="cert"><p class="cert-title">${esc(c.title)}</p><p class="cert-by">${esc(c.issuer)}, ${esc(c.year)}</p></li>`).join("");
}

/* ─────────────────────────────────────────────────────────────
   PROJECT DIALOG + LIGHTBOX
   ───────────────────────────────────────────────────────────── */
const dlg = { project: null, images: [], i: 0, lastFocus: null, order: [] };

function initDialog() {
  const d = $("#project-dialog");
  dlg.order = [...FEATURED.map((f) => f.id), ...MORE().map((p) => p.id)];
  $$("[data-close]", d).forEach((b) => b.addEventListener("click", closeDialog));
  $("#stage-prev").addEventListener("click", () => stepGallery(-1));
  $("#stage-next").addEventListener("click", () => stepGallery(1));
  $("#stage-expand").addEventListener("click", openLightbox);
  $("#stage-img").addEventListener("click", openLightbox);
  $("#proj-prev").addEventListener("click", () => stepProject(-1));
  $("#proj-next").addEventListener("click", () => stepProject(1));
  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox-prev").addEventListener("click", () => stepGallery(-1, true));
  $("#lightbox-next").addEventListener("click", () => stepGallery(1, true));
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    const lb = $("#lightbox").classList.contains("is-open");
    const open = d.classList.contains("is-open");
    if (!open && !lb) return;
    if (e.key === "Escape") { e.preventDefault(); lb ? closeLightbox() : closeDialog(); }
    if (e.key === "ArrowRight") stepGallery(1, lb);
    if (e.key === "ArrowLeft") stepGallery(-1, lb);
    if (e.key === "Tab") trapFocus(e, lb ? $("#lightbox") : $(".dialog-card", d));
  });
}

function openProject(id) {
  const p = byId(id);
  if (!p) return;
  const d = $("#project-dialog");
  if (!d.classList.contains("is-open")) dlg.lastFocus = document.activeElement;
  dlg.project = p;
  const feat = FEATURED.find((f) => f.id === id);
  const imgs = p.images && p.images.length ? [...p.images] : [p.cover];
  dlg.images = feat ? [feat.image, ...imgs.filter((x) => x !== feat.image)] : imgs;
  dlg.i = 0;

  const pos = dlg.order.indexOf(id);
  $("#dialog-index").textContent = `Project ${pos + 1} of ${dlg.order.length}`;
  $("#dialog-meta").innerHTML = `${statusMarkup(p.status)}<span>${esc(CATEGORY_LABEL[p.category])}</span><span>${esc(p.year)}</span>`;
  $("#dialog-title").textContent = p.title;
  $("#dialog-metrics").innerHTML = p.metrics.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join("");
  $("#dialog-desc").textContent = p.longDescription;
  $("#dialog-foot").innerHTML = p.github
    ? `<a class="btn btn-ink btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-github" /></svg><span>Source on GitHub</span></a>` : "";
  $("#dialog-highlights").innerHTML = p.highlights.map((h) => `<li>${esc(h)}</li>`).join("");
  $("#dialog-stack").innerHTML = tagsMarkup([...new Set([...p.techStack, ...p.tags])]);
  $("#dialog-media").classList.toggle("is-cover-only", dlg.images.length < 2);
  $(".dialog-body", d).scrollTop = 0;
  renderGallery();

  d.classList.add("is-open");
  d.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => $(".dialog-close", d).focus(), 50);
}

function stepProject(step) {
  const i = dlg.order.indexOf(dlg.project.id);
  openProject(dlg.order[(i + step + dlg.order.length) % dlg.order.length]);
}

function closeDialog() {
  const d = $("#project-dialog");
  d.classList.remove("is-open");
  d.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (dlg.lastFocus) dlg.lastFocus.focus();
}

function renderGallery() {
  const img = $("#stage-img");
  const src = dlg.images[dlg.i];
  img.classList.add("is-loading");
  img.onload = () => img.classList.remove("is-loading");
  img.src = src;
  img.alt = `${dlg.project.title}, image ${dlg.i + 1} of ${dlg.images.length}`;
  if (img.complete) img.classList.remove("is-loading");
  $("#stage-now").textContent = dlg.i + 1;
  $("#stage-total").textContent = dlg.images.length;
  const multi = dlg.images.length > 1;
  $("#stage-prev").hidden = !multi;
  $("#stage-next").hidden = !multi;
  $("#lightbox-prev").hidden = !multi;
  $("#lightbox-next").hidden = !multi;
  $("#stage-thumbs").innerHTML = dlg.images.map((s, i) =>
    `<button type="button" aria-label="Show image ${i + 1}" aria-current="${i === dlg.i}"><img src="${esc(s)}" alt="" loading="lazy" /></button>`).join("");
  $$("#stage-thumbs button").forEach((b, i) => b.addEventListener("click", () => { dlg.i = i; renderGallery(); }));
  if ($("#lightbox").classList.contains("is-open")) renderLightbox();
}

function stepGallery(step) {
  if (dlg.images.length < 2) return;
  dlg.i = (dlg.i + step + dlg.images.length) % dlg.images.length;
  renderGallery();
}

function openLightbox() {
  const lb = $("#lightbox");
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");
  renderLightbox();
  $("#lightbox-close").focus();
}
function renderLightbox() {
  $("#lightbox-img").src = dlg.images[dlg.i];
  $("#lightbox-img").alt = $("#stage-img").alt;
  $("#lightbox-caption").textContent = `${dlg.project.title}, ${dlg.i + 1} of ${dlg.images.length}`;
}
function closeLightbox() {
  const lb = $("#lightbox");
  lb.classList.remove("is-open");
  lb.setAttribute("aria-hidden", "true");
  $("#stage-expand").focus();
}

function trapFocus(e, box) {
  const f = $$('a[href], button:not([hidden]):not([disabled]), input, [tabindex="0"]', box).filter((el) => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ─────────────────────────────────────────────────────────────
   COMMAND PALETTE (Ctrl/⌘ K)
   ───────────────────────────────────────────────────────────── */
function initPalette() {
  const pal = $("#palette");
  const input = $("#palette-q");
  const list = $("#palette-list");
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  $("#kbd-hint").textContent = isMac ? "⌘K" : "Ctrl K";
  let lastFocus = null, items = [], sel = 0;

  const go = (hash) => () => $(hash).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  const ALL = [
    ...[["About", "#about"], ["Experience", "#experience"], ["Selected work", "#work"], ["Research", "#research"], ["Skills", "#skills"], ["Contact", "#contact"]]
      .map(([label, h]) => ({ group: "Sections", label, hint: "Go to", run: go(h) })),
    ...PROJECTS.map((p) => ({ group: "Projects", label: p.title, hint: CATEGORY_LABEL[p.category], keys: p.tags.join(" ") + " " + p.techStack.join(" "), run: () => openProject(p.id) })),
    ...PUBLICATIONS.map((p) => ({ group: "Papers", label: p.title.split(":")[0], hint: p.year, keys: p.title, run: () => (p.url ? window.open(p.url, "_blank", "noopener") : go("#research")()) })),
    { group: "Actions", label: "Copy email address", hint: "tanish.jain140301@gmail.com", run: () => copyText("tanish.jain140301@gmail.com", "Email address copied") },
    { group: "Actions", label: "Download résumé", hint: "PDF", run: () => { const a = document.createElement("a"); a.href = "resume.pdf"; a.download = ""; a.click(); } },
    { group: "Actions", label: "Switch theme", hint: "Light or dark", run: () => toggleTheme() },
    { group: "Actions", label: "Open GitHub", hint: "tanish1403", run: () => window.open("https://github.com/tanish1403", "_blank", "noopener") },
    { group: "Actions", label: "Open LinkedIn", hint: "tanish-jain", run: () => window.open("https://www.linkedin.com/in/tanish-jain-72332a1b2/", "_blank", "noopener") },
  ];

  const render = () => {
    const q = input.value.trim().toLowerCase();
    items = ALL.filter((it) => !q || (it.label + " " + (it.keys || "") + " " + it.group).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, items.length - 1));
    if (!items.length) { list.innerHTML = `<li class="palette-none">Nothing matches “${esc(input.value)}”. Try a project, tool or section name.</li>`; return; }
    let html = "", group = "";
    items.forEach((it, i) => {
      if (it.group !== group) { group = it.group; html += `<li class="palette-group" role="presentation">${esc(group)}</li>`; }
      html += `<li class="palette-item" role="option" id="pi-${i}" data-i="${i}" aria-selected="${i === sel}"><span>${esc(it.label)}</span><small>${esc(it.hint)}</small></li>`;
    });
    list.innerHTML = html;
    input.setAttribute("aria-activedescendant", `pi-${sel}`);
    const cur = $(`#pi-${sel}`); if (cur) cur.scrollIntoView({ block: "nearest" });
  };

  const open = () => {
    lastFocus = document.activeElement;
    pal.classList.add("is-open"); pal.setAttribute("aria-hidden", "false");
    input.value = ""; sel = 0; render();
    setTimeout(() => input.focus(), 30);
  };
  const close = (restore = true) => {
    pal.classList.remove("is-open"); pal.setAttribute("aria-hidden", "true");
    if (restore && lastFocus) lastFocus.focus();
  };
  const run = (i) => { const it = items[i]; if (!it) return; close(false); it.run(); };

  $("#palette-open").addEventListener("click", open);
  $$("[data-pclose]", pal).forEach((b) => b.addEventListener("click", () => close()));
  input.addEventListener("input", () => { sel = 0; render(); });
  list.addEventListener("click", (e) => { const li = e.target.closest(".palette-item"); if (li) run(+li.dataset.i); });
  list.addEventListener("mousemove", (e) => {
    const li = e.target.closest(".palette-item");
    if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; $$(".palette-item", list).forEach((x) => x.setAttribute("aria-selected", String(x === li))); }
  });

  document.addEventListener("keydown", (e) => {
    const isOpen = pal.classList.contains("is-open");
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); isOpen ? close() : open(); return; }
    if (!isOpen && e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); return; }
    if (!isOpen) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % items.length; render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; render(); }
    else if (e.key === "Enter") { e.preventDefault(); run(sel); }
    else if (e.key === "Tab") e.preventDefault();
  });
}

/* ─────────────────────────────────────────────────────────────
   COPY + TOAST
   ───────────────────────────────────────────────────────────── */
async function copyText(text, msg) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (err) {}
    ta.remove();
  }
  toast(msg);
}

function initCopy() {
  const btn = $("#copy-email");
  btn.addEventListener("click", async () => {
    await copyText(btn.dataset.copy, "Email address copied");
    btn.classList.add("is-copied");
    $(".copy-label", btn).textContent = "Copied";
    setTimeout(() => { btn.classList.remove("is-copied"); $(".copy-label", btn).textContent = "Copy"; }, 2000);
  });
}

let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-on"), 2200);
}
