/* ============================================================
   Tanish Jain — portfolio
   Data + rendering + interaction. No dependencies.

   Content source of truth: resume.pdf (Nov 2026).
   Each project: description (card), problem + approach (case study),
   longDescription, highlights, metrics, techStack, tags.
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
      "A LangChain shopping assistant that recommends outfits using live trend data — a Flipkart Grid 5.0 finalist.",
    problem:
      "Shopping assistants rarely understand the context of a request or what is currently in fashion.",
    approach: [
      "Scrape e-commerce and social-media data into a trend-rated recommendation database.",
      "Use LangChain LLM agents to reason over the request and the trend data.",
      "Return context-aware outfit recommendations in conversation.",
    ],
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
      "Compares five classical ML models for predicting heart disease; tuned XGBoost came out best at 0.91 AUC-ROC.",
    problem:
      "Which classical model predicts cardiac risk best from clinical data, once each is properly tuned?",
    approach: [
      "Compare SVM, XGBoost, Random Forest, Logistic Regression and KNN.",
      "Tune each model with GridSearchCV.",
      "Evaluate on accuracy and AUC-ROC.",
    ],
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

/* Extra search terms so a skill finds projects and roles that name it differently. */
const SKILL_ALIASES = {
  "C/C++": ["C", "C++", "C/C++"],
  "Hugging Face Transformers": ["Hugging Face"],
  LLMs: ["LLM", "LLMs", "Ollama", "OpenAI-compatible"],
  VLMs: ["VLM", "Qwen2-VL", "SmolVLM", "vision-language", "MLLM"],
  RAG: ["RAG", "retrieval"],
};

/* Each skill group borrows the colour of the area it serves most. */
const SKILL_GROUP_CAT = ["Tools & Systems", "GenAI & NLP", "CV & Detection", "GenAI & NLP", "Medical Imaging", "Tools & Systems"];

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

/* ─────────────────────────────────────────────────────────────
   HELPERS
   ───────────────────────────────────────────────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (v) =>
  String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const byId = (id) => PROJECTS.find((p) => p.id === id);
const featuredIds = new Set(FEATURED.map((f) => f.id));
const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const smooth = () => (reduceMotion ? "auto" : "smooth");

function statusMarkup(status) {
  const s = status.toLowerCase();
  const cls = s.includes("published") ? "status-pub" : s.includes("accepted") ? "status-acc" : s.includes("alpha") ? "status-alpha" : "status-done";
  return `<span class="status ${cls}">${esc(status)}</span>`;
}
const catMarkup = (cat) => `<span class="cat" data-cat="${esc(cat)}">${esc(CATEGORY_LABEL[cat])}</span>`;
const tagsMarkup = (items) => items.map((t) => `<li>${esc(t)}</li>`).join("");

/* Wrap each character / word in a span so it can animate on its own. */
function splitChars(el, cls) {
  const text = el.textContent;
  el.textContent = "";
  [...text].forEach((ch, i) => {
    const s = document.createElement("span");
    s.className = cls;
    s.style.setProperty("--i", i);
    s.textContent = ch;
    el.appendChild(s);
  });
}
function splitWords(el) {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
}

/* ─────────────────────────────────────────────────────────────
   BOOT
   ───────────────────────────────────────────────────────────── */
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  $$(".sec-title").forEach(splitWords);
  initTheme();
  initHeader();
  initGrid();
  initScramble();
  initClock();
  initCounters();
  initMarquee();
  initFocus();
  renderExperience();
  renderFeatured();
  renderWork();
  renderPapers();
  renderAwards();
  renderSkills();
  renderCerts();
  initCase();
  initTerminal();
  initPalette();
  initCopy();
  $$(".tile:not(.tile-photo):not(.tile-marquee), .skill-group, .award, .cert, .xp-panel, .card, .usage").forEach((el) => el.classList.add("spot"));
  initSpot();
  initReveal();
  $("#year").textContent = new Date().getFullYear();
});

/* ─────────────────────────────────────────────────────────────
   THEME: circular reveal from the toggle (View Transitions API)
   ───────────────────────────────────────────────────────────── */
function syncTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  $("#theme-toggle").setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#0A0E14" : "#F3F5F8");
}
function flipTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  syncTheme();
}
function toggleTheme(origin) {
  if (!document.startViewTransition || reduceMotion) { flipTheme(); return; }
  const r = origin ? origin.getBoundingClientRect() : { left: innerWidth / 2, top: 0, width: 0, height: 0 };
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const t = document.startViewTransition(flipTheme);
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => {});
}
function initTheme() {
  syncTheme();
  $("#theme-toggle").addEventListener("click", (e) => toggleTheme(e.currentTarget));
}

/* ─────────────────────────────────────────────────────────────
   HEADER: stuck state, progress, sliding nav pill, mobile menu
   ───────────────────────────────────────────────────────────── */
function initHeader() {
  const head = $("#site-head"), bar = $("#progress"), nav = $("#nav"), menu = $("#menu-btn");
  const links = $$(".nav-link", nav);
  const pill = document.createElement("span");
  pill.className = "nav-pill";
  pill.setAttribute("aria-hidden", "true");
  nav.prepend(pill);
  let active = null;

  const movePill = (a) => {
    if (!a) { pill.style.opacity = "0"; return; }
    pill.style.left = a.offsetLeft + "px";
    pill.style.width = a.offsetWidth + "px";
    pill.style.opacity = "1";
  };
  links.forEach((a) => a.addEventListener("pointerenter", () => movePill(a)));
  nav.addEventListener("pointerleave", () => movePill(active));

  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    head.classList.toggle("is-stuck", y > 8);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  const setActive = (id) => {
    active = null;
    links.forEach((a) => {
      const on = id && a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", !!on);
      if (on) { a.setAttribute("aria-current", "true"); active = a; } else a.removeAttribute("aria-current");
    });
    movePill(active);
  };
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === "top" ? null : e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  [$("#top"), ...links.map((a) => $(a.getAttribute("href")))].filter(Boolean).forEach((s) => spy.observe(s));

  const setMenu = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  };
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
}

function initCounters() {
  if (reduceMotion) return;
  $$("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count), dec = parseInt(el.dataset.decimals || "0", 10);
    const dur = 1600, t0 = performance.now() + 900;
    el.textContent = (0).toFixed(dec);
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / dur)), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (end * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function initFocus() {
  $$("[data-focus-count]").forEach((el) => {
    const n = PROJECTS.filter((p) => p.category === el.dataset.focusCount).length;
    el.textContent = `${n} project${n === 1 ? "" : "s"}`;
  });
  $$("[data-goto-filter]").forEach((btn) => btn.addEventListener("click", () => {
    workState.filter = btn.dataset.gotoFilter; workState.q = ""; $("#work-search").value = "";
    applyWork();
    $(".more").scrollIntoView({ behavior: smooth(), block: "start" });
  }));
}

function initReveal() {
  $$("[data-reveal-group]").forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty("--ri", i)));
  const els = $$("[data-reveal], [data-reveal-group], .feat-grid, .work-grid");
  if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
  els.forEach((e) => io.observe(e));
}

/* ─────────────────────────────────────────────────────────────
   EXPERIENCE: accessible tabs
   ───────────────────────────────────────────────────────────── */
function renderExperience() {
  const tabs = $("#xp-tabs"), panel = $("#xp-panel");
  const shortOrg = (o) => o.split(" · ")[0].split(" — ")[0].replace(/\s*\(.*\)/, "");
  tabs.innerHTML = EXPERIENCE.map((x, i) => `
      <button class="xp-tab" role="tab" id="xp-tab-${i}" aria-controls="xp-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
        <span class="t-org">${esc(shortOrg(x.org))}</span>
        <span class="t-when">${esc(x.when.replace("—", "to"))}</span>
      </button>`).join("") + `<span class="xp-ind" aria-hidden="true"></span>`;
  const ind = $(".xp-ind", tabs), btns = $$(".xp-tab", tabs);
  const placeInd = (i) => { ind.style.top = btns[i].offsetTop + "px"; ind.style.height = btns[i].offsetHeight + "px"; };
  const show = (i, focus) => {
    const x = EXPERIENCE[i];
    btns.forEach((b, j) => { b.setAttribute("aria-selected", String(i === j)); b.tabIndex = i === j ? 0 : -1; });
    if (focus) btns[i].focus();
    placeInd(i);
    panel.setAttribute("aria-labelledby", `xp-tab-${i}`);
    panel.innerHTML = `<div class="anim">
      <h3 class="xp-role" style="--i:0">${esc(x.role)}</h3>
      <p class="xp-org" style="--i:1">${esc(x.org)}</p>
      <div class="xp-meta" style="--i:2"><span class="pill">${esc(x.when.replace("—", "to"))}</span><span class="pill">${esc(x.where)}</span></div>
      <ul class="xp-list" style="--i:3">${x.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`;
    if (innerWidth <= 900) {
      const b = btns[i];
      tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: smooth() });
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
  addEventListener("resize", () => placeInd(Math.max(0, btns.findIndex((b) => b.getAttribute("aria-selected") === "true"))));
}

/* ─────────────────────────────────────────────────────────────
   WORK
   ───────────────────────────────────────────────────────────── */
const originOf = (e) => (e && e.clientX ? { x: e.clientX, y: e.clientY } : null);

function renderFeatured() {
  $("#featured").innerHTML = FEATURED.map(({ id, image }, k) => {
    const p = byId(id);
    return `
      <button class="ftile" type="button" data-open="${p.id}" style="--k:${k}" aria-label="Open case study: ${esc(p.title)}">
        <img src="${esc(image)}" alt="" loading="lazy" />
        <span class="ftile-open" aria-hidden="true"><svg class="icon"><use href="#i-expand" /></svg>case study</span>
        <span class="ftile-body">
          <span class="ftile-meta">${catMarkup(p.category)}${statusMarkup(p.status)}<span class="status">${esc(p.year)}</span></span>
          <span class="ftile-title">${esc(p.title)}</span>
          <span class="ftile-desc">${esc(p.description)}</span>
          <span class="ftile-metrics">${p.metrics.map((m) => `<span><span>${esc(m.label)}</span><b>${esc(m.value)}</b></span>`).join("")}</span>
        </span>
      </button>`;
  }).join("");
  $$("#featured [data-open]").forEach((b) => b.addEventListener("click", (e) => openCase(b.dataset.open, originOf(e))));
}

const workState = { filter: "All", q: "" };
const MORE = () => PROJECTS.filter((p) => !featuredIds.has(p.id));

function renderWork() {
  const list = MORE();
  $("#work-filters").innerHTML = FILTERS.map((f) => {
    const n = f === "All" ? list.length : list.filter((p) => p.category === f).length;
    return `<button class="chip" type="button" data-filter="${esc(f)}" ${f === "All" ? "" : `data-cat="${esc(f)}"`} aria-pressed="${f === "All"}">${esc(f === "All" ? "All" : CATEGORY_LABEL[f])}<span class="chip-n">${n}</span></button>`;
  }).join("");
  $("#work-grid").innerHTML = list.map((p, k) => {
    const kpi = p.metrics.slice(0, 2).map((m) => `<span>${esc(m.label)}<b>${esc(m.value)}</b></span>`).join("");
    return `
      <button class="card" type="button" data-open="${p.id}" data-cat="${esc(p.category)}" style="--k:${k}"
        data-text="${esc([p.title, p.description, ...p.tags, ...p.techStack].join(" ").toLowerCase())}">
        <span class="card-cover"><img src="${esc(p.cover)}" alt="" loading="lazy" /></span>
        <span class="card-body">
          <span class="card-meta"><span class="dot">${esc(CATEGORY_LABEL[p.category])}</span><span>${esc(p.year)}</span>${p.status === "Alpha" ? "<span>Alpha</span>" : ""}</span>
          <span class="card-title">${esc(p.title)}</span>
          <span class="card-desc">${esc(p.description)}</span>
          <span class="card-kpi">${kpi}</span>
        </span>
      </button>`;
  }).join("");
  $$("#work-filters .chip").forEach((c) => c.addEventListener("click", () => { workState.filter = c.dataset.filter; applyWork(); }));
  $("#work-search").addEventListener("input", (e) => { workState.q = e.target.value.trim().toLowerCase(); applyWork(); });
  $("#work-reset").addEventListener("click", () => { workState.filter = "All"; workState.q = ""; $("#work-search").value = ""; applyWork(); });
  $$("#work-grid .card").forEach((card) => card.addEventListener("click", (e) => openCase(card.dataset.open, originOf(e))));
}

function applyWork() {
  $$("#work-filters .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === workState.filter)));
  let shown = 0;
  $$("#work-grid .card").forEach((card) => {
    const ok = (workState.filter === "All" || card.dataset.cat === workState.filter) && (!workState.q || card.dataset.text.includes(workState.q));
    card.classList.toggle("is-hidden", !ok);
    if (ok) { card.style.setProperty("--k", shown++); card.classList.remove("is-enter"); void card.offsetWidth; card.classList.add("is-enter"); }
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
  const list = [...PUBLICATIONS];
  const statuses = ["All", ...new Set(list.map((p) => p.status))];
  $("#paper-filters").innerHTML = statuses.map((s) => {
    const n = s === "All" ? list.length : list.filter((p) => p.status === s).length;
    return `<button class="chip" type="button" data-status="${esc(s)}" aria-pressed="${s === "All"}">${esc(s)}<span class="chip-n">${n}</span></button>`;
  }).join("");
  $("#papers").innerHTML = list.map((p, i) => {
    const authors = esc(p.authors).replace("Tanish Jain", "<strong>Tanish Jain</strong>");
    const title = p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>` : esc(p.title);
    return `
      <li class="paper" data-status="${esc(p.status)}" data-cat="${paperCat(p)}">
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
    $$("#papers .paper").forEach((li) => {
      const hide = c.dataset.status !== "All" && li.dataset.status !== c.dataset.status;
      li.classList.toggle("is-hidden", hide);
      if (!hide && !reduceMotion) li.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.16,1,.3,1)" });
    });
  }));
  $$("#papers [data-cite]").forEach((b) => b.addEventListener("click", () => copyText(citation(list[+b.dataset.cite]), "Citation copied")));
}
function renderAwards() {
  $("#awards").innerHTML = AWARDS.map((a) => `
    <li class="award"><p class="award-when">${esc(a.event)}, ${esc(a.year)}</p><h4 class="award-title">${esc(a.title)}</h4><p class="award-desc">${esc(a.desc)}</p></li>`).join("");
}

/* ─────────────────────────────────────────────────────────────
   SKILLS
   ───────────────────────────────────────────────────────────── */
function usesOf(skill) {
  const terms = (SKILL_ALIASES[skill] || [skill]).map((t) => t.toLowerCase());
  const hit = (text) => terms.some((t) => new RegExp(`(^|[^a-z0-9+])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9+]|$)`, "i").test(" " + text + " "));
  return {
    projects: PROJECTS.filter((p) => [...p.techStack, ...p.tags].some(hit) || hit(p.longDescription)),
    roles: EXPERIENCE.filter((x) => x.bullets.some(hit)),
  };
}
function renderSkills() {
  $("#skill-groups").innerHTML = SKILLS.map((g, gi) => `
    <div class="skill-group" data-group="${gi}">
      <h3>${esc(g.category)} <span>${g.skills.length}</span></h3>
      <div class="skill-chips">${g.skills.map((s) => `<button class="skill" type="button" aria-pressed="false" data-skill="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    </div>`).join("");
  const usage = $("#usage"), chips = $$(".skill"), empty = usage.innerHTML;
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const on = chip.getAttribute("aria-pressed") === "true";
    chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
    if (on) { usage.innerHTML = empty; usage.classList.remove("has-sel"); return; }
    chip.setAttribute("aria-pressed", "true");
    usage.style.setProperty("--c", getComputedStyle(chip.closest(".skill-group")).getPropertyValue("--c"));
    const s = chip.dataset.skill, { projects, roles } = usesOf(s);
    const total = projects.length + roles.length;
    usage.classList.add("has-sel");
    let k = 0;
    usage.innerHTML = `
      <h3>${esc(s)}</h3>
      <p class="usage-sub">${total ? `Used in ${projects.length} project${projects.length === 1 ? "" : "s"}${roles.length ? ` and ${roles.length} role${roles.length === 1 ? "" : "s"}` : ""}` : "Part of my everyday toolkit, not tied to one project here."}</p>
      <ul class="usage-list">
        ${projects.map((p) => `<li style="--i:${k++}"><button type="button" data-open="${p.id}"><b>${esc(p.title)}</b><span>${esc(p.year)}</span></button></li>`).join("")}
        ${roles.map((x) => `<li style="--i:${k++}"><button type="button" data-role="${EXPERIENCE.indexOf(x)}"><b>${esc(x.role)}</b><span>${esc(x.org.split(" · ")[0].split(" — ")[0])}</span></button></li>`).join("")}
      </ul>`;
    $$("[data-open]", usage).forEach((b) => b.addEventListener("click", (e) => openCase(b.dataset.open, originOf(e))));
    $$("[data-role]", usage).forEach((b) => b.addEventListener("click", () => {
      $("#experience").scrollIntoView({ behavior: smooth() });
      $(`#xp-tab-${b.dataset.role}`).click();
    }));
    if (innerWidth <= 1080) usage.scrollIntoView({ behavior: smooth(), block: "nearest" });
  }));
}
function renderCerts() {
  $("#certs").innerHTML = CERTS.map((c) => `<li class="cert"><p class="cert-title">${esc(c.title)}</p><p class="cert-by">${esc(c.issuer)}, ${esc(c.year)}</p></li>`).join("");
}

/* ─────────────────────────────────────────────────────────────
   CASE STUDY: full-screen view that opens with a circular reveal
   from wherever it was clicked
   ───────────────────────────────────────────────────────────── */
const cs = { id: null, images: [], i: 0, lastFocus: null, order: [], io: null };

function initCase() {
  cs.order = [...FEATURED.map((f) => f.id), ...MORE().map((p) => p.id)];
  const scroller = $("#case-scroll");
  $("#case-close").addEventListener("click", closeCase);
  $("#case-prev").addEventListener("click", () => stepCase(-1));
  $("#case-next").addEventListener("click", () => stepCase(1));
  $("#case-next-card").addEventListener("click", () => stepCase(1));
  $("#case-cover").addEventListener("click", () => openLightbox(0));
  $$("#case-toc a").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    $(a.getAttribute("href")).scrollIntoView({ behavior: smooth(), block: "start" });
  }));
  scroller.addEventListener("scroll", () => {
    const max = scroller.scrollHeight - scroller.clientHeight;
    $("#case-progress").style.transform = `scaleX(${max > 0 ? scroller.scrollTop / max : 0})`;
    $(".case-bar").classList.toggle("show-title", scroller.scrollTop > $("#case-title").offsetTop + 40);
  }, { passive: true });

  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  $("#lightbox-next").addEventListener("click", () => stepLightbox(1));
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    const lb = $("#lightbox").classList.contains("is-open"), open = $("#case").classList.contains("is-open");
    if (lb) {
      if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "Tab") trapFocus(e, $("#lightbox"));
      return;
    }
    if (!open || $("#palette").classList.contains("is-open")) return;
    if (e.key === "Escape") { e.preventDefault(); closeCase(); }
    if (e.key === "ArrowRight") stepCase(1);
    if (e.key === "ArrowLeft") stepCase(-1);
    if (e.key === "Tab") trapFocus(e, $("#case"));
  });
}

function fillCase(p) {
  const root = $("#case");
  root.dataset.cat = p.category;
  const feat = FEATURED.find((f) => f.id === p.id);
  const imgs = p.images && p.images.length ? [...p.images] : [];
  cs.images = feat ? [feat.image, ...imgs.filter((x) => x !== feat.image)] : imgs.length ? imgs : [p.cover];

  const pos = cs.order.indexOf(p.id);
  $("#case-index").textContent = `Case study ${pos + 1} of ${cs.order.length}`;
  $("#case-bar-title").textContent = p.title;
  $("#case-meta").innerHTML = [catMarkup(p.category), statusMarkup(p.status), `<span class="pill">${esc(p.year.replace("–", " to "))}</span>`].join("");
  $("#case-title").textContent = p.title;
  $("#case-summary").textContent = p.description;
  $("#case-actions").innerHTML = p.github
    ? `<a class="btn btn-primary btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#i-github" /></svg><span>View source on GitHub</span></a>` : "";
  $$(".case-hero-inner > *").forEach((el, i) => el.style.setProperty("--i", i));
  $("#case-metrics").innerHTML = p.metrics.map((m, i) => `<div style="--i:${i}"><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join("");

  const cover = $("#case-cover-img");
  cover.src = cs.images[0];
  cover.alt = `${p.title}: ${feat || p.images.length ? "result image" : "project illustration"}`;

  $("#cs-problem-text").textContent = p.problem;
  $("#cs-steps").innerHTML = p.approach.map((s) => `<li>${esc(s)}</li>`).join("");
  $("#cs-results-list").innerHTML = p.highlights.map((h) => `<li>${esc(h)}</li>`).join("");
  $("#cs-detail").textContent = p.longDescription;

  const gallery = cs.images.slice(1);
  $("#cs-gallery").hidden = gallery.length === 0;
  $("#toc-gallery").hidden = gallery.length === 0;
  $("#cs-gallery-grid").innerHTML = gallery.map((src, i) =>
    `<button type="button" data-lb="${i + 1}" aria-label="View image ${i + 2} of ${cs.images.length} full screen"><img src="${esc(src)}" alt="" loading="lazy" /></button>`).join("");
  $$("#cs-gallery-grid [data-lb]").forEach((b) => b.addEventListener("click", () => openLightbox(+b.dataset.lb)));
  $("#cs-stack-list").innerHTML = tagsMarkup([...new Set([...p.techStack, ...p.tags])]);

  const next = byId(cs.order[(pos + 1) % cs.order.length]);
  $("#case-next-title").textContent = next.title;
  $("#case-next-card").style.setProperty("--nc", cssVar(CAT_VAR[next.category]));

  if (cs.io) cs.io.disconnect();
  const blocks = $$("#case .cs, #case-cover");
  const toc = $$("#case-toc a");
  toc.forEach((a, i) => a.classList.toggle("is-active", i === 0));
  blocks.forEach((b) => { b.setAttribute("data-cs-reveal", ""); b.classList.toggle("is-in", reduceMotion); });
  cs.io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      if (e.target.classList.contains("cs")) toc.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { root: $("#case-scroll"), threshold: 0.1, rootMargin: "0px 0px -30% 0px" });
  blocks.forEach((b) => cs.io.observe(b));
}

function openCase(id, origin) {
  const p = byId(id);
  if (!p) return;
  const root = $("#case"), scroller = $("#case-scroll");
  if (!root.classList.contains("is-open")) cs.lastFocus = document.activeElement;
  const o = origin || { x: innerWidth / 2, y: innerHeight / 2 };
  root.style.setProperty("--ox", `${o.x}px`);
  root.style.setProperty("--oy", `${o.y}px`);
  cs.id = id;
  fillCase(p);
  scroller.scrollTop = 0;
  root.classList.add("is-open");
  root.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#case-close").focus({ preventScroll: true }), 60);
}

function stepCase(step) {
  const i = cs.order.indexOf(cs.id), id = cs.order[(i + step + cs.order.length) % cs.order.length];
  const scroller = $("#case-scroll");
  const swap = () => {
    cs.id = id; fillCase(byId(id)); scroller.scrollTop = 0;
    $$(".case-hero-inner > *").forEach((el) => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
  };
  if (reduceMotion) { swap(); return; }
  const out = scroller.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-step * 40}px)` }], { duration: 220, easing: "ease-in", fill: "forwards" });
  out.onfinish = () => {
    swap();
    out.cancel();
    scroller.animate([{ opacity: 0, transform: `translateX(${step * 40}px)` }, { opacity: 1, transform: "none" }], { duration: 480, easing: "cubic-bezier(.16,1,.3,1)" });
  };
}

function closeCase() {
  const root = $("#case");
  root.classList.remove("is-open");
  root.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (cs.lastFocus) cs.lastFocus.focus({ preventScroll: true });
}

function openLightbox(i) {
  cs.i = i;
  const lb = $("#lightbox");
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");
  renderLightbox();
  $("#lightbox-close").focus();
}
function renderLightbox() {
  const p = byId(cs.id), multi = cs.images.length > 1;
  $("#lightbox-img").src = cs.images[cs.i];
  $("#lightbox-img").alt = `${p.title}, image ${cs.i + 1} of ${cs.images.length}`;
  $("#lightbox-caption").textContent = `${p.title} · ${cs.i + 1} of ${cs.images.length}`;
  $("#lightbox-prev").hidden = !multi;
  $("#lightbox-next").hidden = !multi;
}
function stepLightbox(step) {
  if (cs.images.length < 2) return;
  cs.i = (cs.i + step + cs.images.length) % cs.images.length;
  renderLightbox();
}
function closeLightbox() {
  const lb = $("#lightbox");
  lb.classList.remove("is-open");
  lb.setAttribute("aria-hidden", "true");
  $("#case-cover").focus({ preventScroll: true });
}

function trapFocus(e, box) {
  const f = $$('a[href], button:not([hidden]):not([disabled]), input, [tabindex="0"]', box).filter((el) => el.offsetParent !== null && !el.closest("[hidden]"));
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* ─────────────────────────────────────────────────────────────
   COMMAND PALETTE (Ctrl/⌘ K or /)
   ───────────────────────────────────────────────────────────── */
function initPalette() {
  const pal = $("#palette"), input = $("#palette-q"), list = $("#palette-list");
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  $("#kbd-hint").textContent = isMac ? "⌘K" : "Ctrl K";
  let lastFocus = null, items = [], sel = 0;
  const go = (hash) => () => { if ($("#case").classList.contains("is-open")) closeCase(); $(hash).scrollIntoView({ behavior: smooth() }); };
  const ALL = [
    ...[["About", "#about"], ["Experience", "#experience"], ["Selected work", "#work"], ["Research", "#research"], ["Skills", "#skills"], ["Contact", "#contact"]]
      .map(([label, h]) => ({ group: "Sections", label, hint: "Go to", run: go(h) })),
    ...PROJECTS.map((p) => ({ group: "Case studies", label: p.title, hint: CATEGORY_LABEL[p.category], c: CAT_VAR[p.category], keys: p.tags.join(" ") + " " + p.techStack.join(" "), run: () => openCase(p.id) })),
    ...PUBLICATIONS.map((p) => ({ group: "Papers", label: p.title.split(":")[0], hint: p.year, keys: p.title, run: () => (p.url ? window.open(p.url, "_blank", "noopener") : go("#research")()) })),
    { group: "Actions", label: "Copy email address", hint: "tanish.jain140301@gmail.com", run: () => copyText("tanish.jain140301@gmail.com", "Email address copied") },
    { group: "Actions", label: "Download résumé", hint: "PDF", run: () => { const a = document.createElement("a"); a.href = "resume.pdf"; a.download = ""; a.click(); } },
    { group: "Actions", label: "Switch theme", hint: "Light or dark", run: () => toggleTheme($("#theme-toggle")) },
    { group: "Actions", label: "Open GitHub", hint: "tanish1403", run: () => window.open("https://github.com/tanish1403", "_blank", "noopener") },
    { group: "Actions", label: "Open LinkedIn", hint: "tanish-jain", run: () => window.open("https://www.linkedin.com/in/tanish-jain-72332a1b2/", "_blank", "noopener") },
  ];
  const render = () => {
    const q = input.value.trim().toLowerCase();
    items = ALL.filter((it) => !q || (it.label + " " + (it.keys || "") + " " + it.group).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, items.length - 1));
    if (!items.length) { list.innerHTML = `<li class="palette-none">Nothing matches “${esc(input.value)}”. Try a project, tool or section name.</li>`; input.removeAttribute("aria-activedescendant"); return; }
    let html = "", group = "";
    items.forEach((it, i) => {
      if (it.group !== group) { group = it.group; html += `<li class="palette-group" role="presentation">${esc(group)}</li>`; }
      html += `<li class="palette-item" role="option" id="pi-${i}" data-i="${i}" aria-selected="${i === sel}" ${it.c ? `style="--c: var(${it.c})"` : ""}><span>${esc(it.label)}</span><small>${esc(it.hint)}</small></li>`;
    });
    list.innerHTML = html;
    input.setAttribute("aria-activedescendant", `pi-${sel}`);
    const cur = $(`#pi-${sel}`); if (cur) cur.scrollIntoView({ block: "nearest" });
  };
  const open = () => { lastFocus = document.activeElement; pal.classList.add("is-open"); pal.setAttribute("aria-hidden", "false"); input.value = ""; sel = 0; render(); setTimeout(() => input.focus(), 30); };
  const close = (restore = true) => { pal.classList.remove("is-open"); pal.setAttribute("aria-hidden", "true"); if (restore && lastFocus) lastFocus.focus(); };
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
    if (!isOpen && e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName) && !$("#case").classList.contains("is-open")) { e.preventDefault(); open(); return; }
    if (!isOpen) return;
    e.stopImmediatePropagation();
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown" && items.length) { e.preventDefault(); sel = (sel + 1) % items.length; render(); }
    else if (e.key === "ArrowUp" && items.length) { e.preventDefault(); sel = (sel - 1 + items.length) % items.length; render(); }
    else if (e.key === "Enter") { e.preventDefault(); run(sel); }
    else if (e.key === "Tab") e.preventDefault();
  }, true);
}

/* ─────────────────────────────────────────────────────────────
   COPY + TOAST
   ───────────────────────────────────────────────────────────── */
async function copyText(text, msg) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) {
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
    btn.classList.add("is-copied"); $(".copy-label", btn).textContent = "Copied";
    setTimeout(() => { btn.classList.remove("is-copied"); $(".copy-label", btn).textContent = "Copy"; }, 2000);
  });
}
let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message; t.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-on"), 2200);
}

/* ─────────────────────────────────────────────────────────────
   HERO BACKGROUND: dot grid that lights up around the cursor,
   with small data packets running along the grid lines.
   ───────────────────────────────────────────────────────────── */
function initGrid() {
  const canvas = $("#grid-canvas"), hero = canvas.parentElement, ctx = canvas.getContext("2d");
  const GAP = 30;
  let W = 0, H = 0, cols = 0, rows = 0, running = false, raf = 0;
  let dot = "#2A3542", blue = "#4C8DFF", orange = "#FF8A3D";
  const m = { x: -999, y: -999, tx: -999, ty: -999 };
  const packets = [];

  const rgb = (hex) => { const n = parseInt(hex.replace("#", ""), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const read = () => { dot = cssVar("--line-2"); blue = cssVar("--blue"); orange = cssVar("--orange"); };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / GAP) + 1; rows = Math.ceil(H / GAP) + 1;
  };
  const spawn = () => {
    const horiz = Math.random() < 0.6;
    packets.push({
      horiz, line: Math.floor(Math.random() * (horiz ? rows : cols)),
      pos: Math.random() < 0.5 ? -40 : (horiz ? W : H) + 40, dir: 0,
      speed: 1.4 + Math.random() * 2.2, len: 40 + Math.random() * 80, warm: Math.random() < 0.25,
    });
    const p = packets[packets.length - 1];
    p.dir = p.pos < 0 ? 1 : -1;
  };

  function draw() {
    ctx.clearRect(0, 0, W, H);
    m.x += (m.tx - m.x) * 0.14; m.y += (m.ty - m.y) * 0.14;
    const [dr, dg, db] = rgb(dot), [br, bg, bb] = rgb(blue);
    const R = 170;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        let x = c * GAP, y = r * GAP;
        const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy);
        let t = d < R ? 1 - d / R : 0;
        if (t > 0) { const push = t * t * 10; x += (dx / (d || 1)) * push; y += (dy / (d || 1)) * push; }
        const fade = Math.min(1, y / (H * 0.25)) * Math.min(1, (H - y) / (H * 0.35));
        ctx.fillStyle = t > 0
          ? `rgba(${Math.round(dr + (br - dr) * t)},${Math.round(dg + (bg - dg) * t)},${Math.round(db + (bb - db) * t)},${(0.55 + t * 0.45) * Math.max(0.25, fade)})`
          : `rgba(${dr},${dg},${db},${0.95 * Math.max(0.2, fade)})`;
        ctx.beginPath(); ctx.arc(x, y, 1.25 + t * 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    // packets
    if (!reduceMotion && packets.length < 9 && Math.random() < 0.05) spawn();
    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      p.pos += p.speed * p.dir;
      const fixed = p.line * GAP, head = p.pos, tail = p.pos - p.len * p.dir;
      const g = p.horiz ? ctx.createLinearGradient(tail, 0, head, 0) : ctx.createLinearGradient(0, tail, 0, head);
      const col = p.warm ? orange : blue;
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, col);
      ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.globalAlpha = 0.75;
      ctx.beginPath();
      if (p.horiz) { ctx.moveTo(tail, fixed); ctx.lineTo(head, fixed); } else { ctx.moveTo(fixed, tail); ctx.lineTo(fixed, head); }
      ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = col; ctx.beginPath();
      ctx.arc(p.horiz ? head : fixed, p.horiz ? fixed : head, 1.8, 0, Math.PI * 2); ctx.fill();
      const lim = p.horiz ? W : H;
      if (head < -200 || head > lim + 200) packets.splice(i, 1);
    }
  }
  const loop = () => { draw(); if (running) raf = requestAnimationFrame(loop); };
  const start = () => { if (!running && !reduceMotion) { running = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  read(); size(); draw();
  addEventListener("resize", () => { size(); draw(); });
  new MutationObserver(() => { read(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  if (finePointer) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      m.tx = e.clientX - r.left; m.ty = e.clientY - r.top;
      if (m.x < -900) { m.x = m.tx; m.y = m.ty; }
    });
    hero.addEventListener("pointerleave", () => { m.tx = -999; m.ty = -999; });
  }
}

/* Name decodes from random glyphs on load */
function initScramble() {
  const GLYPHS = "01<>/\\{}[]#$%&*+=?";
  $$(".scramble").forEach((el, n) => {
    const target = el.dataset.text;
    if (reduceMotion) { el.textContent = target; return; }
    let frame = 0;
    const start = 6 + n * 8;
    const tick = () => {
      let out = "", done = 0;
      for (let i = 0; i < target.length; i++) {
        const settle = start + i * 4;
        if (frame >= settle) { out += esc(target[i]); done++; }
        else if (frame >= settle - 10) out += `<span class="g">${esc(GLYPHS[Math.floor(Math.random() * GLYPHS.length)])}</span>`;
        else out += "&nbsp;";
      }
      el.innerHTML = out;
      frame++;
      if (done < target.length) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* Live local time in India */
function initClock() {
  const el = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick(); setInterval(tick, 15000);
}

/* Infinite tool marquee built from SKILLS */
function initMarquee() {
  const all = SKILLS.flatMap((g) => g.skills);
  const row = all.map((s) => `<span>${esc(s)}</span>`).join("");
  $("#marquee").innerHTML = row + row.replace(/<span>/g, '<span aria-hidden="true">');
}

/* Cursor spotlight on any .spot element */
function initSpot() {
  if (!finePointer) return;
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest && e.target.closest(".spot");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ─────────────────────────────────────────────────────────────
   TERMINAL: a small shell that answers from the same data the
   rest of the page uses. Plays a short intro until the visitor
   types or clicks a suggestion.
   ───────────────────────────────────────────────────────────── */
function initTerminal() {
  const body = $("#term-body"), form = $("#term-form"), input = $("#term-in");
  const history = [];
  let hIdx = 0, autoplay = !reduceMotion, busy = false;
  const ordered = [...FEATURED.map((f) => byId(f.id)), ...PROJECTS.filter((p) => !featuredIds.has(p.id))];

  const print = (html, cls = "") => {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.innerHTML = html;
    body.appendChild(p);
    body.scrollTop = body.scrollHeight;
    return p;
  };
  const bar = (label, value, max, shown) => {
    const p = print(`<span class="row"><span class="key">${esc(label)}</span><span><span class="bar"></span></span><span class="num">${esc(shown)}</span></span>`);
    requestAnimationFrame(() => requestAnimationFrame(() => { $(".bar", p).style.width = `${Math.round((value / max) * 100)}%`; }));
  };

  const COMMANDS = {
    help: () => {
      print(`<span class="dim">available commands</span>`);
      [["whoami", "who I am, in one paragraph"], ["projects", "list every project"], ["open &lt;n&gt;", "open a case study, e.g. open 1"], ["metrics", "headline results"],
       ["papers", "publications"], ["experience", "where I've worked"], ["skills", "toolkit by area"], ["contact", "ways to reach me"],
       ["resume", "download my résumé"], ["theme", "switch light/dark"], ["clear", "clear the screen"]]
        .forEach(([c, d]) => print(`  <span class="key">${c.padEnd(12)}</span><span class="dim">${d}</span>`));
    },
    whoami: () => {
      print(`<span class="ok">Tanish Jain</span> — machine learning engineer`);
      print(`M.Tech Signal &amp; Image Processing, NIT Rourkela`);
      print(`<span class="dim">Published detection + segmentation research (IEEE, Springer).</span>`);
      print(`<span class="dim">Built an MLLM data-quality pipeline at Samsung R&amp;D.</span>`);
      print(`<span class="dim">Ships local-first AI tools: Priorscope, Hearthforge, EdgePilot.</span>`);
    },
    metrics: () => {
      print(`<span class="dim">{ "best results": … }</span>`);
      bar("ship AP@0.5", 0.79, 1, "0.790");
      bar("ship recall", 0.892, 1, "0.892");
      bar("liver Dice", 0.92, 1, "0.92");
      bar("CAD parts", 62, 64, "62/64");
      bar("face acc.", 0.985, 1, "98.5%");
    },
    projects: () => {
      ordered.forEach((p, i) => print(`  <span class="num">${String(i + 1).padStart(2, "0")}</span>  <button class="lnk" data-open="${p.id}">${esc(p.title)}</button> <span class="dim">${esc(CATEGORY_LABEL[p.category])} · ${esc(p.year)}</span>`));
      print(`<span class="dim">tip: type </span><span class="key">open 1</span><span class="dim"> or click a name</span>`);
    },
    open: (arg) => {
      const n = parseInt(arg, 10);
      const p = n ? ordered[n - 1] : ordered.find((x) => x.id === arg || x.title.toLowerCase().includes((arg || "").toLowerCase()));
      if (!arg || !p) { print(`<span class="err">open: give a project number (1–${ordered.length}) or name</span>`); return; }
      print(`<span class="ok">opening</span> ${esc(p.title)} …`);
      const r = $("#term").getBoundingClientRect();
      setTimeout(() => openCase(p.id, { x: r.left + r.width / 2, y: r.top + r.height / 2 }), 350);
    },
    papers: () => PUBLICATIONS.forEach((p) => print(`  <span class="num">${p.year}</span>  ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title.split(":")[0])}</a>` : esc(p.title.split(":")[0])} <span class="dim">${esc(p.status.toLowerCase())}</span>`)),
    experience: () => EXPERIENCE.forEach((x) => print(`  <span class="key">${esc(x.when.replace(" — ", "→"))}</span>  ${esc(x.role)} <span class="dim">@ ${esc(x.org.split(" · ")[0].split(" — ")[0])}</span>`)),
    skills: () => SKILLS.forEach((g) => print(`  <span class="key">${esc(g.category.padEnd(24))}</span>${esc(g.skills.join(", "))}`)),
    contact: () => {
      print(`  <span class="key">email   </span><a href="mailto:tanish.jain140301@gmail.com">tanish.jain140301@gmail.com</a>`);
      print(`  <span class="key">github  </span><a href="https://github.com/tanish1403" target="_blank" rel="noopener noreferrer">github.com/tanish1403</a>`);
      print(`  <span class="key">linkedin</span> <a href="https://www.linkedin.com/in/tanish-jain-72332a1b2/" target="_blank" rel="noopener noreferrer">linkedin.com/in/tanish-jain</a>`);
    },
    resume: () => { print(`<span class="ok">downloading</span> resume.pdf`); const a = document.createElement("a"); a.href = "resume.pdf"; a.download = ""; a.click(); },
    theme: () => { toggleTheme($("#theme-toggle")); print(`<span class="ok">theme</span> → ${document.documentElement.dataset.theme === "dark" ? "light" : "dark"}`); },
    clear: () => { body.innerHTML = ""; },
    ls: () => print(`about/  experience/  work/  research/  skills/  contact/  <span class="key">resume.pdf</span>`),
    sudo: (arg) => {
      if (/hire/.test(arg || "")) { print(`<span class="ok">[sudo] permission granted.</span> opening your mail client …`); setTimeout(() => (location.href = "mailto:tanish.jain140301@gmail.com?subject=Let%27s%20talk"), 600); }
      else print(`<span class="err">nice try.</span> <span class="dim">(hint: sudo hire tanish)</span>`);
    },
  };
  COMMANDS.ls.hidden = true;

  const run = (raw) => {
    const line = raw.trim();
    print(esc(line), "cmd");
    if (!line) return;
    history.push(line); hIdx = history.length;
    const [name, ...rest] = line.split(/\s+/);
    const fn = COMMANDS[name.toLowerCase()];
    if (fn) fn(rest.join(" "));
    else print(`<span class="err">command not found: ${esc(name)}</span> <span class="dim">— try </span><span class="key">help</span>`);
  };

  // typed intro
  const typeAndRun = (cmd) => new Promise((resolve) => {
    let i = 0;
    busy = true;
    const t = setInterval(() => {
      if (!autoplay) { clearInterval(t); input.value = ""; busy = false; resolve(); return; }
      input.value = cmd.slice(0, ++i);
      if (i >= cmd.length) { clearInterval(t); setTimeout(() => { input.value = ""; run(cmd); busy = false; resolve(); }, 260); }
    }, 70);
  });
  const stopAuto = () => { autoplay = false; };

  print(`<span class="dim">portfolio shell v2.0 — type </span><span class="key">help</span><span class="dim"> or pick a command below</span>`);
  if (autoplay) {
    setTimeout(async () => {
      await typeAndRun("whoami");
      await new Promise((r) => setTimeout(r, 900));
      if (autoplay) await typeAndRun("metrics");
    }, 1100);
  } else {
    COMMANDS.whoami();
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); stopAuto(); if (busy) return; run(input.value); input.value = ""; });
  input.addEventListener("focus", stopAuto);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) { e.preventDefault(); hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx]; }
    else if (e.key === "ArrowDown" && history.length) { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; }
    else if (e.key === "Tab") {
      const v = input.value.trim().toLowerCase();
      const match = Object.keys(COMMANDS).filter((k) => !COMMANDS[k].hidden && k.startsWith(v));
      if (v && match.length === 1) { e.preventDefault(); input.value = match[0] + " "; }
      else if (v && match.length > 1) { e.preventDefault(); print(match.join("   "), "dim"); }
    } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); body.innerHTML = ""; }
  });
  $$("#term-chips button").forEach((b) => b.addEventListener("click", () => { stopAuto(); if (busy) return; run(b.dataset.cmd); }));
  body.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (b) openCase(b.dataset.open, originOf(e));
    else if (!e.target.closest("a") && !window.getSelection().toString()) input.focus({ preventScroll: true });
  });
}
