// Edit this file to update portfolio content. Keep the JSON syntax.
window.PORTFOLIO_CONTENT = {
  "profile": {
    "name": "Mohamed Alremeithi",
    "eyebrow": "NYU Courant · Mathematics & Data Science",
    "headline": [
      "Mathematics.",
      "Machine learning.",
      "Deep learning."
    ],
    "intro": "Exploring the mathematical foundations of intelligent systems — from probability and optimization to neural networks, representation learning, and the engineering of learning algorithms.",
    "pageTitle": "Mohamed Alremeithi — Mathematics × Machine Learning",
    "description": "Mohamed Alremeithi — mathematics, machine learning and deep learning. Selected technical work and research interests."
  },
  "facts": [
    {
      "label": "Academic focus",
      "value": "Mathematics & Data Science"
    },
    {
      "label": "Primary domain",
      "value": "ML / Deep Learning"
    },
    {
      "label": "Research direction",
      "value": "Mathematical ML"
    }
  ],
  "about": {
    "paragraphs": [
      "I study **Mathematics and Data Science at New York University**, with a particular interest in the mathematical structures underlying modern machine learning and deep learning.",
      "My academic training spans real analysis, linear algebra, probability, mathematical statistics, numerical analysis, and abstract algebra. On the computational side, I work with neural networks, language model adaptation, statistical learning, efficient retrieval, and model evaluation.",
      "I'm interested in going beyond using models as black boxes: understanding why learning algorithms work, how their representations emerge, and how mathematical insights can inform better architectures and training procedures."
    ],
    "researchLabel": "Research interests · exploratory",
    "researchTitle": "Questions I want to understand",
    "interests": [
      "Optimization dynamics and generalization in deep networks",
      "Geometry of learned representations",
      "Probability, statistics and learning theory",
      "Mathematical structure and symmetries in neural architectures"
    ]
  },
  "expertise": {
    "domains": [
      {
        "label": "01 / THEORY",
        "symbol": "∀ ε > 0",
        "title": "Mathematics",
        "description": "Proof-based reasoning, continuous and discrete structures, stochastic models, and numerical computation.",
        "tags": [
          "Real analysis",
          "Linear algebra",
          "Probability",
          "Math statistics",
          "Abstract algebra",
          "Numerical analysis"
        ]
      },
      {
        "label": "02 / STATISTICAL LEARNING",
        "symbol": "𝔼[ℓ(y, f(x))]",
        "title": "Machine learning",
        "description": "Supervised learning, model selection, empirical evaluation, algorithmic fairness, and high-dimensional representations.",
        "tags": [
          "Classification",
          "Cross-validation",
          "Fairness metrics",
          "UMAP",
          "Clustering",
          "ANN search"
        ]
      },
      {
        "label": "03 / NEURAL SYSTEMS",
        "symbol": "∇_θ ℒ",
        "title": "Deep learning & LLMs",
        "description": "Transformer-based models, parameter-efficient adaptation, preference optimization, quantization, and retrieval systems.",
        "tags": [
          "PyTorch",
          "Transformers",
          "LoRA / PEFT",
          "DPO",
          "INT8",
          "RAG"
        ]
      }
    ],
    "stack": [
      {
        "label": "Languages",
        "value": "Python · JavaScript / TypeScript (project tooling)"
      },
      {
        "label": "ML / numerical",
        "value": "NumPy · pandas · scikit-learn · PyTorch"
      },
      {
        "label": "LLM tooling",
        "value": "Hugging Face Transformers · TRL · PEFT · Unsloth · bitsandbytes"
      },
      {
        "label": "Retrieval",
        "value": "ChromaDB · sentence-transformers · BM25 · HNSW"
      },
      {
        "label": "Evaluation",
        "value": "Fairlearn · SHAP · Weights & Biases · Matplotlib"
      },
      {
        "label": "Infrastructure",
        "value": "FastAPI · Next.js · Git · NYU Greene HPC · CUDA GPU workflows"
      }
    ]
  },
  "projects": [
    {
      "id": "dpo",
      "group": "dl",
      "category": "LLM training · post-training",
      "title": "Parameter-efficient preference optimization of Qwen3-14B",
      "summary": "Implemented a DPO training pipeline using quantized model loading and low-rank adapters on an NVIDIA H100 GPU.",
      "tags": [
        "Qwen3",
        "DPO",
        "LoRA",
        "Unsloth",
        "TRL",
        "H100"
      ],
      "methods": [
        "Configure rank-32 LoRA adapters across attention and MLP projection modules of a 4-bit-loaded Qwen3-14B model.",
        "Train on chosen/rejected YouTube-title preference pairs using DPO, reference log-probability precomputation and gradient accumulation.",
        "Log optimization diagnostics and compare example generations."
      ],
      "limitations": "The original evaluation split reused training examples. Held-out preference evaluation must be repeated before reporting model quality.",
      "evidence": "DL & LLMs · HW4 Problem 3 · cells 12, 17, 20–21, 32, 44–45",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "inference",
      "group": "systems",
      "category": "Inference engineering · profiling",
      "title": "LLM inference throughput and workload scaling",
      "summary": "Implemented a vLLM benchmark harness for controlled synthetic request workloads with OPT-125M.",
      "tags": [
        "vLLM",
        "OPT-125M",
        "PyTorch",
        "Benchmarking"
      ],
      "methods": [
        "Generate prompts with controlled token lengths and vary request count, input length and output token limits.",
        "Time generation calls and count generated tokens and locally tokenized inputs.",
        "Analyze workload-dependent aggregate throughput."
      ],
      "limitations": "Synthetic workloads; one timing per configuration, with no standardized warm-up. Submitted request counts are distinct from internal scheduling batches, and throughput counts input and output tokens together.",
      "evidence": "DL & LLMs · HW4 Problem 2 · cells 9, 11, 14, 16, 18, 20–21",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "quant",
      "group": "systems",
      "category": "Numerical ML · model compression",
      "title": "Simulated INT8 neural network quantization",
      "summary": "Implemented quantization arithmetic for CNN weights and activations, including scale propagation, rounding, clipping and bias-scale handling.",
      "tags": [
        "PyTorch",
        "INT8 simulation",
        "Activation profiling",
        "Numerical precision"
      ],
      "methods": [
        "Train a small CNN on CIFAR-10; quantize weights via maximum-absolute-value scaling.",
        "Profile activations with forward hooks on training samples and implement layerwise requantization.",
        "Evaluate baseline and simulated quantized networks on the CIFAR-10 test set; investigate bias scaling separately."
      ],
      "limitations": "Simulated quantization: rounded values are stored in floating-point tensors and evaluated using floating-point layers. Actual integer-kernel execution, memory savings and hardware performance were not established.",
      "evidence": "DL & LLMs · HW3 Problem 4 · cells 6, 13, 21–23, 26, 31–33, 35–42",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "hnsw",
      "group": "ml",
      "category": "Algorithms · vector search",
      "title": "HNSW-inspired hierarchical proximity-graph search",
      "summary": "Implemented layered proximity graphs and greedy nearest-neighbor traversal, with an exhaustive Euclidean search reference.",
      "tags": [
        "NumPy",
        "NetworkX",
        "ANN",
        "Vector geometry"
      ],
      "methods": [
        "Sample geometric-distribution layer assignments and connect each inserted vector to nearest existing nodes within its layers.",
        "Implement greedy descent and track search paths across layers.",
        "Compare nearest-neighbor agreement over random synthetic queries and explore the neighborhood-size parameter."
      ],
      "limitations": "Small, low-dimensional synthetic experiment. Graph construction scans existing nodes rather than using canonical HNSW candidate traversal; production-scale behavior is not established.",
      "evidence": "DL & LLMs · HW3 Problem 1 · cells 2, 5, 7, 9, 12, 20, 23",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "conformal",
      "group": "ml",
      "category": "Statistical ML · uncertainty",
      "title": "Conformal prediction and calibrated uncertainty",
      "summary": "Implemented split conformal classification and neural conformalized quantile regression with separate training, calibration and test sets.",
      "tags": [
        "Conformal prediction",
        "Quantile regression",
        "Keras",
        "Calibration"
      ],
      "methods": [
        "Construct multiclass nonconformity scores from pretrained ResNet-152 predictions.",
        "Fit a two-output quantile regression network with pinball loss on MEPS training data; fit preprocessing only on training data.",
        "Compute conformal correction from held-out calibration scores; evaluate coverage and mean interval width on independent test observations. Explore age-group-specific calibration."
      ],
      "limitations": "Single experimental split and model run. Conformal coverage depends on exchangeability and the calibration procedure; conditional coverage and robustness under distribution shift are not established.",
      "evidence": "Responsible Data Science · HW3 Questions 1–2 · cells 11–19, 27–34, 39–44",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "flan",
      "group": "dl",
      "category": "Sequence modeling · adaptation",
      "title": "Full fine-tuning and LoRA adaptation of FLAN-T5",
      "summary": "Implemented supervised full fine-tuning and parameter-efficient adaptation workflows for dialogue summarization.",
      "tags": [
        "FLAN-T5",
        "DialogSum",
        "LoRA",
        "PEFT",
        "ROUGE"
      ],
      "methods": [
        "Preprocess dialogue-summary pairs and configure sequence-to-sequence training.",
        "Train rank-32 LoRA adapters on query and value projections and inspect trainable parameter counts.",
        "Implement beam-search generation and ROUGE evaluation."
      ],
      "limitations": "Checkpoint-saving and evaluation provenance need correction before model-quality comparisons can be reported.",
      "evidence": "DL & LLMs · HW4 Problem 1 · cells 30–36, 43–47, 52–59, 63, 70–74",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "election",
      "group": "systems",
      "category": "Applied LLM systems",
      "title": "Multi-tool election analysis agent",
      "summary": "Co-developed a domain-specific LLM analyst with structured data tools, web retrieval, orchestration strategies and an evaluation harness.",
      "tags": [
        "FastAPI",
        "Next.js",
        "Web retrieval",
        "Tool use",
        "RAG"
      ],
      "methods": [
        "Implement web-search and operational web-search tools, including retrieval and temporal query handling.",
        "Build the Next.js frontend and FastAPI bridge; co-write the milestone paper.",
        "Team system includes single-pass, retrieval-only, fixed-routing and dynamic-routing configurations, with a plan-and-execute implementation."
      ],
      "limitations": "Team-level benchmark documentation and saved outputs need reconciliation before publishing performance claims. Individual contributions are identified separately.",
      "evidence": "Election Agent repository · README member contributions, tools, API and benchmark source",
      "links": [
        {
          "label": "GitHub repository",
          "url": "https://github.com/YardenMorad2003/election-agent"
        }
      ],
      "role": "Documented contributions: operational web-search and web-search tools; Next.js frontend and FastAPI bridge; joint milestone paper writing.",
      "status": "TEAM PROJECT",
      "evidenceType": "GitHub"
    },
    {
      "id": "cosmic",
      "group": "ml",
      "category": "Applied ML",
      "title": "Semantic news exploration and narrative clustering",
      "summary": "Co-authored a full-stack news exploration system combining semantic embeddings, projection, unsupervised clustering and diversified retrieval.",
      "tags": [
        "Sentence Transformers",
        "PCA",
        "UMAP",
        "HDBSCAN",
        "MMR",
        "ChromaDB"
      ],
      "methods": [
        "Team pipeline supports UMAP, t-SNE and SVD-based PCA for semantic projection.",
        "Team system integrates clustering with K-means, Gaussian mixtures and HDBSCAN, and uses farthest-point sampling and maximal marginal relevance.",
        "The team system integrates a FastAPI/Next.js interface, vector storage and summary-generation options."
      ],
      "limitations": "No verified quality or latency benchmarks are reported. Component-level individual attribution has not been established in the supplied archive.",
      "evidence": "Cosmic Ostriches repository · README and backend/ml implementation",
      "links": [
        {
          "label": "GitHub repository",
          "url": "https://github.com/kd2657/cosmic-ostriches"
        }
      ],
      "role": "Named team co-author; component-level attribution pending confirmation.",
      "status": "TEAM PROJECT",
      "evidenceType": "GitHub"
    },
    {
      "id": "backprop",
      "group": "dl",
      "category": "Neural network fundamentals",
      "title": "Neural network training from first principles",
      "summary": "Implemented a multi-layer neural network with analytical gradient computation and regularized objectives in NumPy.",
      "tags": [
        "NumPy",
        "Backpropagation",
        "Optimization"
      ],
      "methods": [
        "Implement sigmoid forward propagation and loss.",
        "Derive and implement layerwise gradients and L2 regularization.",
        "Use SciPy numerical optimization to explore parameter fitting."
      ],
      "limitations": "The original evaluation used fitting data and the optimization run requires convergence checks; held-out generalization is not established.",
      "evidence": "DL & LLMs · HW1 Problem 4 · cells 27–31",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "gru",
      "group": "dl",
      "category": "Sequence modeling",
      "title": "Attention-based recurrent dialogue models",
      "summary": "Investigated attention-equipped recurrent encoder–decoder models and training diagnostics.",
      "tags": [
        "GRU",
        "Attention",
        "Seq2seq",
        "PyTorch"
      ],
      "methods": [
        "Configure recurrent dialogue models with attention.",
        "Inspect training loss across configurations."
      ],
      "limitations": "Training losses alone do not establish conversational quality.",
      "evidence": "DL & LLMs · HW2 Question 1",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "retrieval",
      "group": "systems",
      "category": "Retrieval engineering",
      "title": "Hybrid sparse–dense retrieval",
      "summary": "Explored lexical and embedding-based retrieval, document chunking and diversified search.",
      "tags": [
        "BM25",
        "ChromaDB",
        "MiniLM",
        "MPNet",
        "MMR"
      ],
      "methods": [
        "Index documents with sentence embeddings; compare similarity and MMR search.",
        "Implement hybrid ranking using lexical BM25 and dense similarity.",
        "Explore chunk-size and embedding-model choices."
      ],
      "limitations": "Small educational query set; no standardized retrieval benchmark or production relevance claim.",
      "evidence": "DL & LLMs · HW3 Problem 2",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "scaling",
      "group": "systems",
      "category": "GPU computing",
      "title": "Training workload and scaling analysis",
      "summary": "Investigated batch-size-dependent training behavior and analytical scaling trade-offs.",
      "tags": [
        "PyTorch",
        "GPU memory",
        "Batch sizing",
        "Scaling"
      ],
      "methods": [
        "Time training under varying batch sizes and observe memory limits.",
        "Analyze throughput scaling under modeled hardware configurations."
      ],
      "limitations": "Large GPU-count calculations are analytical, not measured distributed-training runs. No general hardware capacity or speedup claim.",
      "evidence": "DL & LLMs · HW2 Questions 3–5",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "fairness",
      "group": "ml",
      "category": "Responsible ML",
      "title": "Fairness-constrained clinical prediction",
      "summary": "Investigated classification trade-offs in hospital readmission prediction with fairness-aware methods.",
      "tags": [
        "Random forest",
        "Fairlearn",
        "Equalized odds",
        "Threshold optimization"
      ],
      "methods": [
        "Train baseline and reweighted random forests; inspect recall and group-specific metrics.",
        "Evaluate fairness interventions and threshold-based postprocessing."
      ],
      "limitations": "Class imbalance and clinical relevance require more extensive evaluation. This is an educational experiment, not a clinically validated prediction system.",
      "evidence": "Responsible Data Science · HW1",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "shap",
      "group": "ml",
      "category": "Interpretability",
      "title": "SHAP-informed feature analysis",
      "summary": "Explored attribution-guided feature removal for text classification using TF-IDF and a linear classifier.",
      "tags": [
        "SHAP",
        "TF-IDF",
        "Feature selection"
      ],
      "methods": [
        "Inspect SHAP contributions on misclassified documents.",
        "Use attribution patterns to identify candidate features for removal and refit a classifier."
      ],
      "limitations": "Feature selection used errors from the test set. An independent evaluation split is needed to assess the effect of feature removal.",
      "evidence": "Responsible Data Science · HW2 Problem 3 · cells 11, 17, 22, 30–32",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "metrics",
      "group": "math",
      "category": "Evaluation algorithms",
      "title": "Sequence evaluation with dynamic programming",
      "summary": "Implemented longest-common-subsequence computations and explored ROUGE-style summary evaluation.",
      "tags": [
        "Dynamic programming",
        "LCS",
        "ROUGE"
      ],
      "methods": [
        "Construct dynamic programming tables for LCS.",
        "Compute LCS-based precision and recall and explore sentence-level aggregation."
      ],
      "limitations": "The custom sentence-level aggregation is not verified as equivalent to standard ROUGE-Lsum. No library-equivalence claim.",
      "evidence": "DL & LLMs · HW5 Problem 2 · cells 18, 20, 24",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "stat-learning",
      "group": "ml",
      "category": "Classical statistical learning",
      "title": "Bias–variance, ensemble learning and classifier evaluation",
      "summary": "Studied polynomial model complexity, ensemble methods and classifier evaluation.",
      "tags": [
        "Regression",
        "AdaBoost",
        "Decision trees",
        "ROC",
        "PR"
      ],
      "methods": [
        "Simulate polynomial regression across datasets and estimate bias and variance.",
        "Compare classifiers and inspect ROC and precision–recall metrics."
      ],
      "limitations": "The regression error estimate uses a bias–variance decomposition including noise variance; independent generalization and model superiority are not established.",
      "evidence": "DL & LLMs · HW1 Problems 1–3, 5",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "privacy",
      "group": "ml",
      "category": "Data reliability",
      "title": "Missingness, synthetic data and statistical fidelity",
      "summary": "Investigated how missingness and synthetic-data generation interact with data properties and fairness.",
      "tags": [
        "MCAR",
        "MAR",
        "MNAR",
        "Synthetic data",
        "Statistical tests"
      ],
      "methods": [
        "Explore missingness mechanisms and imputation strategies.",
        "Generate synthetic data and examine distributional similarity using statistical measures."
      ],
      "limitations": "No formal end-to-end privacy guarantee, robustness or production data quality claim.",
      "evidence": "Responsible Data Science · HW2 Problem 2; HW3 Problem 3",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "agents",
      "group": "dl",
      "category": "LLM applications",
      "title": "Tool use and extractive question answering",
      "summary": "Explored pretrained extractive QA, prompting strategies and ReAct-style tool integration.",
      "tags": [
        "BERT",
        "ReAct",
        "Prompting"
      ],
      "methods": [
        "Inspect BERT token-level answer-span predictions.",
        "Configure tool-using agent demonstrations and explore prompting approaches."
      ],
      "limitations": "Educational examples, not a standardized reasoning benchmark.",
      "evidence": "DL & LLMs · HW2 Questions 2, 6; HW5 Problem 1",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "compute",
      "group": "math",
      "category": "Scaling laws · computation",
      "title": "Compute-optimal pretraining analysis",
      "summary": "Analyzed compute-constrained language-model scaling relationships.",
      "tags": [
        "Scaling laws",
        "Compute budgets",
        "Numerical analysis"
      ],
      "methods": [
        "Explore relationships between model size, training data and computational budget.",
        "Calculate implications of the specified scaling-law model."
      ],
      "limitations": "Analytical coursework; no large-scale pretraining run.",
      "evidence": "DL & LLMs · HW3 Problem 3",
      "links": [],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    }
  ],
  "projectNote": "Coursework and collaborative projects. Technical approaches, limitations and evidence are included in each project.",
  "education": [
    {
      "period": "Undergraduate studies\nExpected Dec 2026",
      "institution": "New York University",
      "degree": "Mathematics & Data Science · Courant Institute",
      "description": "Joint major with coursework in proof-based mathematics, statistics, machine learning, and deep learning.",
      "courses": [
        {
          "title": "Pure mathematics",
          "description": "Calculus I–III, discrete mathematics, linear algebra, real analysis, abstract algebra"
        },
        {
          "title": "Applied mathematics",
          "description": "Probability, mathematical statistics, numerical analysis"
        },
        {
          "title": "Data science & AI",
          "description": "Fundamentals of Machine Learning, Introduction to Deep Learning & LLMs, Responsible Data Science, Software Development"
        }
      ]
    }
  ],
  "leadership": [
    {
      "role": "PRESIDENT · STUDENT LEADERSHIP",
      "organization": "UAE Society NYC",
      "description": "A cross-campus community connecting Emirati students and young professionals in New York through cultural exchange, academic collaboration, and professional networking.",
      "highlights": [
        {
          "title": "Community building",
          "description": "Connecting students across NYC universities and fostering a sense of belonging."
        },
        {
          "title": "Programming & partnerships",
          "description": "Coordinating cultural, social, and professional initiatives and collaborating with student organizations."
        },
        {
          "title": "Organizational continuity",
          "description": "Managing board coordination, student resources, and leadership transition."
        }
      ]
    }
  ],
  "contact": {
    "title": "Research. Engineering. Collaboration.",
    "description": "Interested in opportunities at the intersection of mathematical machine learning and deep learning.",
    "links": [
      {
        "label": "GitHub",
        "url": ""
      },
      {
        "label": "LinkedIn",
        "url": ""
      },
      {
        "label": "Email",
        "url": ""
      },
      {
        "label": "CV",
        "url": ""
      }
    ],
    "copyright": "© 2026 Mohamed Alremeithi",
    "version": "Portfolio / v0.2"
  },
  "sections": {
    "about": {
      "title": "About me",
      "description": "Bridging rigorous mathematics and empirical machine learning."
    },
    "expertise": {
      "title": "Areas of expertise",
      "description": "Mathematical foundations, algorithmic reasoning, and hands-on implementation."
    },
    "work": {
      "title": "Projects & experiments",
      "description": "Selected work across machine learning, deep learning and computational systems. Explore the technical approach, tools and limitations behind each project."
    },
    "education": {
      "title": "Education",
      "description": "A foundation in both theoretical mathematics and computational methods."
    },
    "community": {
      "title": "Leadership & community",
      "description": "Building communities alongside my academic and technical work."
    }
  },
  "favoriteIds": [
    "dpo",
    "inference",
    "quant",
    "hnsw",
    "conformal",
    "election",
    "flan",
    "cosmic"
  ]
};
