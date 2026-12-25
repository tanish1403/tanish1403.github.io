/* Portfolio content. Edit these arrays to update the site; app logic lives in script.js. */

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
      "Two lightweight detectors that find small, rotated ships in satellite images degraded by fog, sea clutter and occlusion — published at IEEE GRSL and IEEE SPACE.",
    problem:
      "Ships in optical satellite imagery are often tiny, arbitrarily rotated and partly hidden by fog, sea clutter or occlusion. Standard oriented detectors lose recall in exactly these conditions.",
    approach: [
      "GeoStatNet fuses geometric and statistical features so small ships stay distinguishable from background clutter.",
      "GFCR-Net adds gradient-guided, frequency-gated context refinement to recover weak, low-contrast targets.",
      "Both were benchmarked on SCCOS against R3Det under the same protocol.",
      "GFCR-Net was then run on HRSC2016 and FGRSCS without any fine-tuning to test generalisation.",
    ],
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
      "GeoStatNet published at IEEE SPACE 2026",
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
      "Compares a photo of a real assembly with its CAD model and reports, part by part, what is present, missing, altered or impossible to verify.",
    problem:
      "Checking a physical assembly against its CAD model is usually manual: someone has to look at every bolt, washer and bracket and decide whether it is there and correct.",
    approach: [
      "Align the photo to the CAD render and take each part's region from the CAD part-id mask.",
      "Score every part's presence with DINOv2 features against a complete “golden” photo.",
      "Send borderline parts to optional SAM masks and VLM verifiers such as Qwen2-VL and InternVL3.",
      "Report each part as present, absent, altered or unverifiable in a Streamlit app, an HTML report and a benchmark script.",
    ],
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
      "A 3D U-Net with feature pooling and attention that segments liver and tumours in CT volumes — Dice 0.92 for liver, published at CVIP 2024.",
    problem:
      "Liver and tumour boundaries in CT volumes are hard to segment: tumours are small and low-contrast, and their shape changes from slice to slice.",
    approach: [
      "Load 3D abdominal CT volumes from LiTS 2017 in NIfTI format.",
      "Build a 3D U-Net with an integrated 3D feature pooling module for multi-scale volumetric features.",
      "Add attention so the network focuses on liver and tumour regions.",
      "Evaluate against U-Net, V-Net and MA-Net baselines.",
    ],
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
      "A local AI workbench: download Hugging Face models, chat, ask questions about images and PDFs, and benchmark OpenVINO inference — all on a laptop CPU.",
    problem:
      "Trying out local models usually means juggling separate scripts for downloading, chatting, retrieval and benchmarking, with no consistent way to measure speed.",
    approach: [
      "A curated Hugging Face model hub with token authentication and deterministic local caching.",
      "Chat with SmolLM2, vision Q&A with SmolVLM, PDF/TXT retrieval and CSV profiling in one Streamlit dashboard.",
      "An inference lab that discovers OpenVINO devices and generates an IR model in one click.",
      "Benchmarks with warm-up runs, p50/p95 latency, RSS memory sampling and CSV export.",
    ],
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
      "Checks whether a research idea is already published — searching arXiv, Crossref and Semantic Scholar, and only showing quotes verified against the paper text.",
    problem:
      "Checking an idea's novelty means searching several databases and then trusting an LLM's summary — including quotes it may have invented.",
    approach: [
      "Turn an idea or draft PDF into editable claims.",
      "Search arXiv, Crossref and Semantic Scholar (plus OpenAlex when configured), then deduplicate and rank the results.",
      "Ask a configured language model which papers overlap each claim.",
      "Verify every quote against the stored paper text, compute scores in code, and record the model, prompt hash and sources for each run.",
    ],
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
      "A local coding agent you can trust: every edit is a reviewable, undoable diff, and “done” is decided by test results, not by the model.",
    problem:
      "Coding agents often claim success they haven't earned, and make changes that are hard to review or roll back.",
    approach: [
      "The agent loop inspects, searches, plans, edits, runs checks, reads failures and reports.",
      "Success is computed from recorded evidence: the applied diffs and the exit codes of checks run after the last edit.",
      "Every change appears as an approve-or-reject diff and is snapshotted for undo.",
      "Read, write, exec, network, install and destructive permissions are enforced per workspace in the backend.",
    ],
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
      "Design a neural network by dragging layers onto a canvas; NeuralFlow suggests configurations and writes the TensorFlow or PyTorch code for you.",
    problem:
      "Trying a model idea still means writing boilerplate training code before you can see whether the architecture makes sense.",
    approach: [
      "Drag layer blocks such as Conv, Pooling, LSTM and Attention onto a React Flow canvas and connect them.",
      "A GenAI backend analyses the pipeline and suggests layer configurations and hyperparameters.",
      "Generate training-ready TensorFlow or PyTorch code and export it to a notebook.",
    ],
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
      "A camera image-signal-processing pipeline in C/C++ for Android: noise reduction, demosaicing and colour correction on raw frames.",
    problem:
      "Raw sensor frames need a chain of processing steps before they become a usable photo, and on a phone that has to happen within tight compute limits.",
    approach: [
      "Modular C/C++ components for raw camera data: noise reduction, demosaicing and colour correction.",
      "Built for Android through the NDK, with attention to efficient computation and low-level debugging.",
    ],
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
      "A LangChain shopping assistant that recommends outfits using live trend data — built for Flipkart Grid 5.0, where the team reached the second round.",
    problem:
      "Shopping assistants rarely understand the context of a request or what is currently in fashion.",
    approach: [
      "Scrape e-commerce and social-media data into a trend-rated recommendation database.",
      "Use LangChain LLM agents to reason over the request and the trend data.",
      "Return context-aware outfit recommendations in conversation.",
    ],
    longDescription:
      "Built an agentic chatbot using LangChain and LLM agents for context-aware, trend-aware product recommendations. Scraped e-commerce and social-media data to populate a trend-rated recommendation database. Built for Flipkart Grid 5.0, where the team was a semi-finalist (reached the second round).",
    tags: ["LLMs", "LangChain", "Agentic AI", "Web scraping", "Python"],
    techStack: ["Python", "LangChain", "LLMs", "Web scraping"],
    highlights: [
      "Flipkart Grid 5.0 semi-finalist (reached round 2)",
      "Multi-agent LangChain architecture for trend-aware recommendations",
      "Automated e-commerce and social-media trend scraping",
    ],
    metrics: [
      { label: "Hackathon", value: "Grid 5.0" },
      { label: "Result", value: "Round 2" },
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
      "Marks classroom attendance from live video using FaceNet face recognition — 98.5% accuracy at under 200 ms per frame.",
    problem:
      "Taking classroom attendance by hand is slow and easy to get wrong.",
    approach: [
      "Identify students with FaceNet embeddings and transfer learning.",
      "Process live video streams in a lightweight inference backend.",
      "Write attendance to a real-time database automatically.",
    ],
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
      "Compares eight ML models for predicting heart disease; Random Forest came out best at 90.16% accuracy.",
    problem:
      "Which model predicts cardiac risk best from clinical data, once each is properly tuned?",
    approach: [
      "Compare Random Forest, Logistic Regression, Naive Bayes, a neural network, SVM, a decision tree, XGBoost and KNN.",
      "Tune each model with GridSearchCV.",
      "Evaluate on accuracy and AUC-ROC.",
    ],
    longDescription:
      "A comparative study of eight ML classifiers for heart disease prediction on clinical health datasets. Evaluated Random Forest, Logistic Regression, Naive Bayes, a neural network, SVM, a decision tree, XGBoost and KNN with extensive hyperparameter tuning via GridSearchCV.",
    tags: ["Scikit-learn", "XGBoost", "Data analysis", "Python"],
    techStack: ["Python", "Scikit-learn", "XGBoost"],
    highlights: [
      "Random Forest best model: 90.16% accuracy",
      "8 classifiers benchmarked with GridSearchCV hyperparameter tuning",
    ],
    metrics: [
      { label: "Accuracy", value: "90.16%" },
      { label: "Best Model", value: "Random Forest" },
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
      "Ask questions about a spreadsheet in plain English and get answers with citations, using retrieval over Qdrant and OpenAI models.",
    problem:
      "Getting answers out of a CSV usually needs SQL or manual filtering.",
    approach: [
      "Embed table rows in a Qdrant vector database.",
      "Retrieve the rows most relevant to each question.",
      "Generate grounded answers with source citations using OpenAI models through LangChain.",
    ],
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
    authors: "Tanish Jain, Vidhan Jain, Sobhan Kanti Dhara",
    venue: "2026 IEEE Space, Aerospace and Defence Conference (SPACE)",
    publisher: "IEEE, pp. 1–6",
    where: "Bangalore, India · 19–21 Jul 2026",
    status: "Published",
    year: "2026",
    url: "https://ieeexplore.ieee.org/abstract/document/11741769",
    doi: "10.1109/SPACE70111.2026.11741769",
  },
  {
    title:
      "GFCR-Net: Gradient-Guided and Frequency-Gated Context Refinement for Robust Ship Detection in Complex Optical Remote Sensing Images",
    authors: "Tanish Jain, Vidhan Jain, Sobhan Kanti Dhara",
    venue: "IEEE Geoscience and Remote Sensing Letters",
    publisher: "Early access, 28 Aug 2026",
    status: "Published",
    year: "2026",
    url: "https://doi.org/10.1109/LGRS.2026.3728459",
    doi: "10.1109/LGRS.2026.3728459",
  },
  {
    title:
      "SAPNet: A Lightweight and Efficient Saliency-Aware Path Network for Tiny Human Detection in Thermal Aerial Imagery",
    authors: "Vidhan Jain, Tanish Jain, Sobhan Kanti Dhara",
    venue: "2026 IEEE Space, Aerospace and Defence Conference (SPACE)",
    publisher: "IEEE, pp. 1–6",
    where: "Bangalore, India · 19–21 Jul 2026",
    status: "Published",
    year: "2026",
    url: "https://ieeexplore.ieee.org/abstract/document/11741883",
    doi: "10.1109/SPACE70111.2026.11741883",
  },
  {
    title:
      "TSRNet: A Lightweight Thermal Saliency Refinement Network for Tiny Human Detection",
    authors: "Vidhan Jain, Tanish Jain, Sobhan Kanti Dhara",
    venue: "National Conference on Communications (NCC 2026)",
    publisher: "IEEE, pp. 472–477",
    status: "Published",
    year: "2026",
    url: "https://ieeexplore.ieee.org/document/11478916/",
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
    doi: "10.1007/978-3-031-93688-3_33",
  },
];

/* Recognition. `featured` gets the large card. */
const AWARDS = [
  {
    title: "M.Tech Initiative delegate",
    event: "IEEE SPACE 2026",
    place: "Bangalore",
    year: "2026",
    rank: "Selected delegate",
    icon: "i-medal",
    featured: true,
    desc: "Selected as a delegate for the M.Tech Initiative at the IEEE Space, Aerospace and Defence Conference, where two of my papers, GeoStatNet and SAPNet, appear in the proceedings.",
    proof: [
      { label: "GeoStatNet on IEEE Xplore", url: "https://ieeexplore.ieee.org/abstract/document/11741769" },
      { label: "SAPNet on IEEE Xplore", url: "https://ieeexplore.ieee.org/abstract/document/11741883" },
    ],
  },
  {
    title: "Grand finalist",
    event: "Smart India Hackathon",
    year: "2022",
    rank: "Grand finalist",
    icon: "i-trophy",
    desc: "Grand finalist in the Government of India's national innovation hackathon.",
  },
];

const SKILLS = [
  { category: "Languages", skills: ["Python", "C/C++", "SQL", "TypeScript", "MATLAB"] },
  {
    category: "ML & deep learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Hugging Face Transformers", "ONNX", "CUDA"],
  },
  {
    category: "Computer vision",
    skills: ["OpenCV", "Object detection", "Oriented detection", "YOLOv7", "DINOv2", "SAM", "CLIP", "Vision Transformers", "FaceNet", "Pillow"],
  },
  {
    category: "Medical imaging",
    skills: ["3D segmentation", "3D U-Net", "Whole-slide imaging", "Multiple instance learning", "NIfTI", "SimpleITK"],
  },
  {
    category: "LLMs, RAG & agents",
    skills: ["LLMs", "VLMs / MLLMs", "RAG", "Embeddings", "Vector search", "Qdrant", "BM25", "LangChain", "LangGraph", "AI agents", "Tool calling", "LLM evaluation", "Ollama", "PaddleOCR"],
  },
  {
    category: "APIs & backend",
    skills: ["FastAPI", "REST APIs", "OpenAI API", "Anthropic API", "OpenAI-compatible APIs", "Hugging Face Hub", "SQLite", "React", "Streamlit"],
  },
  {
    category: "Edge & MLOps",
    skills: ["OpenVINO", "Model benchmarking", "Docker", "Android NDK", "Git", "CI/CD", "Linux"],
  },
  { category: "Data & visualisation", skills: ["pandas", "NumPy", "SciPy", "Plotly", "Web scraping"] },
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
    id: "samsung",
    company: "Samsung R&D Institute India",
    role: "Developer Intern",
    org: "Samsung R&D Institute India · Platform Intelligence",
    when: "Jan 2026 — Jul 2026",
    where: "Bangalore, India",
    bullets: [
      "Worked in the Platform Intelligence team on an AI data-generation system, building an MLLM-powered quality-check pipeline that evaluated synthetic training samples across multiple tasks and filtered low-quality data automatically.",
      "Designed a per-sample scoring framework that fused OCR text, image features, vision-language embeddings and zero-shot CLIP embeddings into a custom out-of-distribution quality score, replacing manual review.",
      "Developed a statistical calibration method that sets OOD thresholds from clean in-distribution data alone, removing the need for manually labelled low-quality examples.",
    ],
  },
  {
    id: "prism",
    company: "PRISM Research Group, NIT Rourkela",
    title: "PG Researcher under Dr. Sobhan Kanti Dhara",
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
    id: "upwork",
    company: "Upwork",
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
    id: "navodita",
    company: "Navodita Infotech",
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
    id: "mnit",
    company: "Malaviya National Institute of Technology Jaipur (MNIT)",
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

/* Extra search terms so a skill finds projects and roles that name it differently. */
const SKILL_ALIASES = {
  "C/C++": ["C", "C++", "C/C++"],
  "Hugging Face Transformers": ["Hugging Face"],
  "Hugging Face Hub": ["Hugging Face"],
  LLMs: ["LLM", "LLMs", "Ollama", "OpenAI-compatible", "language model"],
  "VLMs / MLLMs": ["VLM", "VLMs", "Qwen2-VL", "SmolVLM", "InternVL3", "vision-language", "MLLM"],
  RAG: ["RAG", "retrieval"],
  Embeddings: ["embedding", "embeddings", "embed"],
  "Vector search": ["Qdrant", "vector"],
  "AI agents": ["agent", "agents", "agentic"],
  "Tool calling": ["agent loop", "LLM agents", "tools"],
  "LLM evaluation": ["LLM judging", "quality-check", "verified against"],
  "Object detection": ["detection", "detector", "detectors", "YOLOv7"],
  "Oriented detection": ["oriented"],
  "Vision Transformers": ["Vision Transformers"],
  "3D segmentation": ["3D segmentation", "segmentation"],
  "3D U-Net": ["3D U-Net", "3D-UNet"],
  "Whole-slide imaging": ["whole-slide", "SVS"],
  "Multiple instance learning": ["multiple instance learning"],
  "REST APIs": ["FastAPI", "APIs", "REST"],
  "OpenAI API": ["OpenAI"],
  "Anthropic API": ["Anthropic"],
  "OpenAI-compatible APIs": ["OpenAI-compatible"],
  "Model benchmarking": ["benchmark", "benchmarks", "benchmarked", "benchmarking", "p50/p95"],
  "Android NDK": ["Android"],
  "Web scraping": ["scraping", "scraped"],
};


const CATEGORY_LABEL = {
  "CV & Detection": "Vision",
  "Medical Imaging": "Medical",
  "GenAI & NLP": "Generative AI",
  "Tools & Systems": "Systems",
};
const CAT_VAR = {
  "CV & Detection": "--c-vision",
  "Medical Imaging": "--c-medical",
  "GenAI & NLP": "--c-genai",
  "Tools & Systems": "--c-systems",
};
const paperCat = (p) => (/liver|tumou?r/i.test(p.title) ? "Medical Imaging" : "CV & Detection");

/* ============================================================
   RÉSUMÉ CONTENT
   The résumé builder (resume.js) assembles one résumé per profile
   from the data above plus the fields below. Everything is plain
   text so the PDF, Word and text exports stay ATS-readable.
   ============================================================ */

const PROFILE = {
  name: "Tanish Jain",
  location: "Hanumangarh, Rajasthan",
  phone: "+91 8305143933",
  email: "tanish.jain140301@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tanish-jain-72332a1b2/" },
    { label: "GitHub", url: "https://github.com/tanish1403" },
    { label: "Portfolio", url: "https://tanish1403.github.io" },
  ],
};

const EDUCATION = [
  {
    school: "National Institute of Technology, Rourkela",
    degree: "M.Tech, Signal and Image Processing",
    gpa: "GPA: 9.7",
    when: "Aug 2024 - Jun 2026",
    where: "Rourkela, India",
  },
  {
    school: "Assam University, Silchar",
    degree: "B.Tech, Electronics and Communications Engineering",
    gpa: "GPA: 8.2",
    when: "Aug 2020 - May 2024",
    where: "Silchar, India",
  },
];

/* Achievements as they appear on the résumé. */
const ACHIEVEMENTS = [
  "Selected as a delegate for the M.Tech Initiative at IEEE SPACE (2026).",
  "Smart India Hackathon Grand Finalist (2022).",
];

/* Two résumé bullets per project, written from the project details above. */
const RESUME_PROJECTS = {
  "ship-detection": {
    stack: "Oriented Object Detection, PyTorch, Remote Sensing",
    bullets: [
      "Designed GeoStatNet and GFCR-Net, lightweight oriented detectors for small ships in satellite images degraded by fog, sea clutter and occlusion.",
      "On SCCOS, reached AP@0.5/recall of 0.782/0.871 (GeoStatNet) and 0.790/0.892 (GFCR-Net) versus 0.690/0.764 for R3Det; GFCR-Net generalized to HRSC2016 and FGRSCS without fine-tuning.",
    ],
  },
  "cad-inspection": {
    stack: "DINOv2, SAM, Qwen2-VL, PyTorch, Streamlit",
    bullets: [
      "Built a CAD-to-photo assembly inspector that aligns a photo to the CAD render and labels each part present, absent, altered or unverifiable using DINOv2 features against a golden reference.",
      "Added SAM masks and VLM verifiers (Qwen2-VL, InternVL3) for borderline parts; 62 of 64 verifiable parts correct with zero false alarms on the sample, shipped as a Streamlit app with HTML reports.",
    ],
  },
  "liver-segmentation": {
    stack: "3D Medical Image Segmentation, TensorFlow",
    bullets: [
      "Built a 3D-UNet-based segmentation model with integrated 3D feature pooling and attention for multi-scale volumetric features, evaluated on the LiTS 2017 dataset in NIfTI format.",
      "Achieved Dice scores of 0.92 for liver and 0.70 for tumor segmentation, outperforming U-Net, V-Net, and MA-Net baselines; published at CVIP 2024 (Springer).",
    ],
  },
  edgepilot: {
    stack: "OpenVINO, Hugging Face, RAG, Streamlit",
    bullets: [
      "Built a modular, local-first Streamlit workbench unifying LLM text generation, vision-language inference, document retrieval (RAG), and interactive data analysis in one dashboard.",
      "Implemented Hugging Face Hub model management with token-based authentication, automated downloads, local caching, and model storage management.",
      "Developed an OpenVINO inference and benchmarking module with device discovery, model compilation, p50/p95 latency metrics, memory monitoring, and CSV exports.",
    ],
  },
  priorscope: {
    stack: "LLMs, RAG, FastAPI, React, SQLite",
    bullets: [
      "Built a local-first novelty checker that turns an idea or draft PDF into claims, searches the arXiv, Crossref and Semantic Scholar APIs, and ranks overlapping papers with a configurable LLM (Ollama, OpenAI-compatible or Anthropic API).",
      "Verified every model-generated quote against stored paper text and computed scores in code, with a per-run record of model, prompt hash and sources; exports to Markdown, PDF, HTML and BibTeX.",
    ],
  },
  hearthforge: {
    stack: "AI Agents, Tool Calling, Ollama, BM25",
    bullets: [
      "Built a local coding agent whose loop inspects, plans, edits, runs checks and reports, with success decided from applied diffs and check exit codes rather than the model's claim.",
      "Every edit is an approve-or-reject diff with undo snapshots and per-workspace permissions enforced in the backend; connects to Ollama, llama.cpp, LM Studio or any OpenAI-compatible API.",
    ],
  },
  neuralflow: {
    stack: "TypeScript, React Flow, FastAPI, GenAI",
    bullets: [
      "Built a drag-and-drop neural-network builder on React Flow that generates training-ready TensorFlow or PyTorch code and exports it to a notebook.",
      "Added a GenAI backend that analyzes the pipeline and suggests layer configurations and hyperparameters.",
    ],
  },
  "android-camera-isp": {
    stack: "C/C++, Android NDK, Image Processing",
    bullets: [
      "Implemented a modular C/C++ image-signal-processing pipeline for raw Android camera frames covering noise reduction, demosaicing and color correction.",
      "Built for Android through the NDK with attention to efficient computation, low-level debugging and mobile hardware constraints.",
    ],
  },
  "fashion-genai": {
    stack: "LLMs, LangChain, Agentic AI, Web Scraping",
    bullets: [
      "Built an agentic chatbot using LangChain and LLM agents for context-aware, trend-aware product recommendations; scraped e-commerce and social-media data to populate a trend-rated recommendation database.",
      "Built for Flipkart Grid 5.0, where the team reached the second round.",
    ],
  },
  "face-attendance": {
    stack: "FaceNet, TensorFlow, OpenCV",
    bullets: [
      "Built a classroom attendance system that identifies students from live video with FaceNet embeddings and transfer learning, logging attendance to a real-time database.",
      "Reached 98.5% recognition accuracy at under 200 ms per frame.",
    ],
  },
  "heart-disease": {
    stack: "Scikit-learn, XGBoost",
    bullets: [
      "Benchmarked eight classifiers, including Random Forest, Logistic Regression, SVM, XGBoost and a neural network, on clinical data with GridSearchCV hyperparameter tuning.",
      "Random Forest performed best at 90.16% accuracy.",
    ],
  },
  "query-engine": {
    stack: "Python, OpenAI API, Qdrant, LangChain",
    bullets: [
      "Built a Retrieval-Augmented Generation (RAG) query engine for natural-language questions over CSV and tabular datasets by embedding table rows in Qdrant and retrieving semantically relevant contexts.",
      "Integrated OpenAI models through LangChain to generate context-grounded answers with source citations for complex natural-language queries over structured data.",
    ],
  },
};

/* Skill lines reused by the profiles below. Each term is backed by a
   project or role on this site. */
const RS = {
  lang: ["Languages", "Python, C/C++, SQL, TypeScript, MATLAB"],
  langShort: ["Languages", "Python, C/C++, SQL"],
  ml: ["ML Frameworks", "PyTorch, TensorFlow, Scikit-learn, XGBoost, Hugging Face Transformers, ONNX"],
  cv: ["Computer Vision", "OpenCV, object and oriented detection, segmentation, YOLOv7, DINOv2, SAM, CLIP, Vision Transformers, FaceNet"],
  cvDeep: ["Computer Vision & Imaging", "OpenCV, Pillow, object and oriented detection, small-object detection, segmentation, YOLOv7, DINOv2, SAM, CLIP, Vision Transformers, FaceNet, camera ISP"],
  med: ["Medical Imaging", "3D segmentation, 3D U-Net, attention, whole-slide imaging (SVS), multiple instance learning, NIfTI, SimpleITK"],
  genai: ["LLMs, RAG & Agents", "LLMs, VLMs/MLLMs, RAG, embeddings, vector search, Qdrant, BM25, LangChain, LangGraph, AI agents, tool calling, LLM evaluation, Ollama, PaddleOCR"],
  genaiShort: ["Generative & Multimodal AI", "LLMs, VLMs, RAG, embeddings, vector search, Qdrant, CLIP, LangChain, LangGraph, PaddleOCR"],
  api: ["APIs & Backend", "FastAPI, REST APIs, OpenAI API, Anthropic API, OpenAI-compatible APIs, Hugging Face Hub, SQLite, React, Streamlit"],
  apiShort: ["APIs & Deployment", "FastAPI, REST APIs, OpenAI API, Hugging Face Hub, Streamlit, Docker"],
  edge: ["Edge & MLOps", "OpenVINO, ONNX, model benchmarking (p50/p95 latency), Docker, Android NDK, CUDA, Git, CI/CD, Linux"],
  tools: ["Dev Tools", "Docker, CUDA, Git, CI/CD, Linux"],
  data: ["Data & Visualization", "pandas, NumPy, SciPy, Plotly, web scraping"],
};

/* One résumé per audience. `projects` and `experience` are ids, in order.
   `pubFirst` lists matching papers first. `order` sets the section order. */
const RESUME_PROFILES = [
  {
    id: "ai-engineer",
    label: "AI / ML Engineer",
    fit: "Generalist ML roles: vision, LLMs and deployment",
    summary:
      "AI and machine learning engineer with experience building end-to-end deep learning, computer vision and LLM systems. Delivered an MLLM-based quality-check pipeline at Samsung R&D, published five peer-reviewed papers at IEEE and Springer venues, and built local-first RAG, agent and edge-inference tools. Combines applied engineering and research experience to ship practical AI solutions.",
    experience: ["samsung", "prism", "upwork", "mnit"],
    projects: ["priorscope", "edgepilot", "cad-inspection"],
    skills: [RS.lang, RS.ml, RS.cv, RS.genai, RS.apiShort, RS.data],
  },
  {
    id: "computer-vision",
    label: "Computer Vision Engineer",
    fit: "Detection, segmentation and visual inspection",
    summary:
      "Computer vision and AI engineer with experience building end-to-end deep learning systems and research-driven vision models. Delivered an MLLM-based quality-check pipeline at Samsung R&D and designed lightweight satellite object-detection models published in IEEE venues. Combines applied engineering and research experience to build practical AI and computer vision solutions.",
    experience: ["samsung", "prism", "upwork", "mnit"],
    projects: ["cad-inspection", "liver-segmentation", "android-camera-isp"],
    skills: [RS.langShort, RS.ml, RS.cvDeep, RS.genaiShort, ["Edge & Dev Tools", "OpenVINO, ONNX, Android NDK, CUDA, Streamlit, Docker, Git, CI/CD, Linux"], RS.data],
  },
  {
    id: "genai",
    label: "GenAI / LLM Engineer",
    title: "Generative AI / LLM Engineer",
    fit: "RAG, agents, LLM APIs and evaluation",
    summary:
      "AI engineer focused on LLM and multimodal systems: retrieval-augmented generation, agents with tool calling, and evaluation pipelines whose outputs can be checked. Built an MLLM-powered data-quality pipeline at Samsung R&D, a citation-verified research assistant over scholarly APIs, and RAG over tabular data with Qdrant and OpenAI. Backed by computer vision research published at IEEE and Springer venues.",
    experience: ["samsung", "prism", "upwork", "mnit"],
    projects: ["priorscope", "query-engine", "hearthforge", "edgepilot"],
    skills: [RS.lang, RS.genai, RS.api, ["ML Frameworks", "PyTorch, TensorFlow, Hugging Face Transformers, Scikit-learn, CLIP"], RS.tools, RS.data],
  },
  {
    id: "medical",
    label: "Medical Imaging AI",
    title: "Medical Imaging AI Engineer",
    fit: "CT, pathology and clinical ML",
    summary:
      "Machine learning engineer with medical imaging experience across 3D CT segmentation, gigapixel whole-slide pathology and clinical risk prediction. Published a 3D feature-pooling and attention model for liver and tumor segmentation at CVIP 2024 (Springer), built multiple-instance-learning pipelines for tumor classification on whole-slide images, and holds an M.Tech in Signal and Image Processing from NIT Rourkela.",
    experience: ["samsung", "prism", "upwork", "mnit"],
    projects: ["liver-segmentation", "heart-disease", "cad-inspection"],
    pubFirst: /liver|tumou?r/i,
    skills: [RS.langShort, RS.med, RS.ml, ["Computer Vision", "OpenCV, segmentation, detection, Vision Transformers, DINOv2, SAM, CLIP"], ["Generative & Multimodal AI", "VLMs, MLLMs, LLM evaluation, LangChain"], RS.tools, RS.data],
  },
  {
    id: "research",
    label: "ML Researcher",
    title: "Machine Learning Researcher",
    fit: "Research labs, R&D teams and PhD applications",
    summary:
      "Machine learning researcher in computer vision and remote sensing with five peer-reviewed papers at IEEE and Springer venues, including two first-author IEEE papers on robust ship detection. Designs lightweight models for small, oriented and low-contrast targets in satellite, thermal aerial and medical imagery, and brings industry experience from Samsung R&D in multimodal data-quality scoring.",
    order: ["Summary", "Education", "Publications", "Work Experience", "Projects", "Technical Skills", "Certifications", "Achievements"],
    experience: ["samsung", "prism", "upwork", "mnit"],
    projects: ["ship-detection", "liver-segmentation", "cad-inspection"],
    skills: [RS.lang, RS.ml, RS.cvDeep, RS.med, RS.genaiShort, RS.data],
  },
  {
    id: "edge",
    label: "Edge AI & ML Systems",
    title: "Edge AI & ML Systems Engineer",
    fit: "On-device inference, tooling and agents",
    summary:
      "ML systems engineer who builds AI that runs on the hardware people already own: OpenVINO inference and benchmarking on laptop CPUs, a C/C++ camera ISP for Android, and local-first LLM tools with permissioned agents. Brings research on lightweight detection models published at IEEE venues and industry experience at Samsung R&D.",
    experience: ["samsung", "prism", "upwork", "mnit"],
    projects: ["edgepilot", "android-camera-isp", "hearthforge", "neuralflow"],
    skills: [RS.lang, RS.edge, RS.ml, RS.api, ["LLMs & Agents", "LLMs, VLMs, RAG, AI agents, tool calling, Ollama, BM25"], RS.data],
  },
  {
    id: "complete",
    label: "Complete profile",
    title: "Machine Learning Engineer",
    fit: "Everything: all roles, projects, papers and skills",
    complete: true,
    summary:
      "Machine learning engineer working across computer vision, medical imaging, LLM systems and edge AI. Delivered an MLLM-based quality-check pipeline at Samsung R&D, published five peer-reviewed papers at IEEE and Springer venues, and built twelve projects spanning detection, segmentation, RAG, agents and on-device inference.",
    experience: ["samsung", "prism", "upwork", "navodita", "mnit"],
    projects: ["ship-detection", "cad-inspection", "liver-segmentation", "priorscope", "edgepilot", "hearthforge", "query-engine", "fashion-genai", "neuralflow", "android-camera-isp", "face-attendance", "heart-disease"],
    skills: [RS.lang, RS.ml, RS.cvDeep, RS.med, RS.genai, RS.api, RS.edge, RS.data],
  },
];
