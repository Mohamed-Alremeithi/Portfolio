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
      "category": "Deep learning",
      "title": "Preference optimization of an LLM",
      "summary": "Parameter-efficient fine-tuning of Qwen3-14B-Instruct for YouTube title preferences using Direct Preference Optimization.",
      "tags": [
        "Qwen3-14B",
        "DPO",
        "LoRA",
        "4-bit",
        "TRL"
      ],
      "methods": [
        "Load a 4-bit quantized instruction model and train low-rank adapters.",
        "Optimize the relative log-probability of preferred versus rejected responses against a reference policy.",
        "Track training and validation losses, then evaluate outputs qualitatively."
      ],
      "evidence": "Training curves, adapter configuration, preference dataset documentation, representative outputs, and baseline comparison.",
      "results": "",
      "links": [],
      "status": "COURSEWORK",
      "verified": false
    },
    {
      "id": "summarize",
      "group": "dl",
      "category": "Deep learning",
      "title": "Parameter-efficient dialogue summarization",
      "summary": "Adaptation of FLAN-T5 to dialogue summarization, comparing parameter-efficient training with a baseline.",
      "tags": [
        "FLAN-T5",
        "PEFT",
        "ROUGE",
        "Transformers"
      ],
      "methods": [
        "Establish baseline performance on held-out dialogue summaries.",
        "Adapt a sequence-to-sequence model using parameter-efficient fine-tuning.",
        "Compare ROUGE-1, ROUGE-2, ROUGE-L and ROUGE-Lsum and inspect failure cases."
      ],
      "evidence": "Evaluation table, example summaries, training configuration, and discussion of metric limitations.",
      "results": "",
      "links": [],
      "status": "COURSEWORK",
      "verified": false
    },
    {
      "id": "quant",
      "group": "dl",
      "category": "Deep learning",
      "title": "CNN quantization to INT8",
      "summary": "Experimenting with quantized weights and activations to study neural-network inference under reduced precision.",
      "tags": [
        "PyTorch",
        "INT8",
        "CNNs",
        "Quantization"
      ],
      "methods": [
        "Represent weights and activations using integer quantization and scaling.",
        "Evaluate the quantized network against the original precision baseline.",
        "Analyze accuracy degradation and the numerical consequences of reduced precision."
      ],
      "evidence": "FP32 versus INT8 metrics, quantization scheme, calibration details, and reproducible evaluation.",
      "results": "",
      "links": [],
      "status": "COURSEWORK",
      "verified": false
    },
    {
      "id": "fair",
      "group": "ml",
      "category": "Responsible ML",
      "title": "Fairness-aware clinical prediction",
      "summary": "Evaluation and mitigation of classification disparities in a hospital diabetes dataset, studying accuracy–fairness trade-offs.",
      "tags": [
        "Random forest",
        "Fairlearn",
        "Equalized odds",
        "FNR / FPR"
      ],
      "methods": [
        "Train a baseline classifier and evaluate minority-class performance and subgroup errors.",
        "Tune the model and examine demographic parity and equalized-odds metrics.",
        "Apply threshold-based mitigation and compare performance across groups."
      ],
      "evidence": "Confusion matrices, groupwise metrics, thresholding protocol, and limitations of the clinical dataset.",
      "results": "",
      "links": [],
      "status": "COURSEWORK",
      "verified": false
    },
    {
      "id": "ann",
      "group": "systems",
      "category": "Retrieval systems",
      "title": "Approximate nearest-neighbor search",
      "summary": "Evaluation of HNSW-based approximate vector retrieval, exploring graph connectivity and recall relative to brute-force search.",
      "tags": [
        "HNSW",
        "Vector search",
        "Recall@k",
        "Embeddings"
      ],
      "methods": [
        "Construct approximate nearest-neighbor indexes with varying graph connectivity.",
        "Use exhaustive search as a ground-truth nearest-neighbor baseline.",
        "Compare retrieval recall under different index configurations."
      ],
      "evidence": "Recall–configuration plots, benchmark protocol, dataset dimensions, and latency if measured.",
      "results": "",
      "links": [],
      "status": "COURSEWORK",
      "verified": false
    },
    {
      "id": "agent",
      "group": "systems",
      "category": "Applied AI system",
      "title": "Election information & analysis agent",
      "summary": "An information-retrieval and exploration system for Israeli elections from 2019–2022, combining semantic search with document analysis.",
      "tags": [
        "FastAPI",
        "Next.js",
        "ChromaDB",
        "UMAP",
        "K-means"
      ],
      "methods": [
        "Build a retrieval pipeline over relevant election information and news.",
        "Use document embeddings, dimensionality reduction, and clustering for exploration.",
        "Expose system capabilities through a backend API and web interface."
      ],
      "evidence": "Architecture diagram, source repository, interface screenshots, retrieval evaluation, and individual contribution.",
      "results": "",
      "links": [],
      "status": "COURSEWORK",
      "verified": false
    },
    {
      "id": "hybrid",
      "group": "systems",
      "category": "Retrieval systems",
      "title": "Semantic and hybrid document retrieval",
      "summary": "Comparative experimentation with dense sentence embeddings, lexical BM25 retrieval, and maximal marginal relevance.",
      "tags": [
        "MiniLM",
        "MPNet",
        "BM25",
        "MMR",
        "ChromaDB"
      ],
      "methods": [
        "Encode documents and queries using sentence-transformer models.",
        "Explore dense, lexical, and combined ranking methods.",
        "Use maximal marginal relevance to balance relevance and diversity."
      ],
      "evidence": "Representative queries, ranking comparisons, retrieval metrics, and reproducible notebook.",
      "results": "",
      "links": [],
      "status": "COURSEWORK",
      "verified": false
    },
    {
      "id": "math",
      "group": "math",
      "category": "Mathematics · planned section",
      "title": "Mathematical notes & explorations",
      "summary": "Reserved for proof-based expositions, mathematical derivations, and experiments connecting advanced mathematics with learning algorithms.",
      "tags": [
        "Proofs",
        "Analysis",
        "Probability",
        "Optimization"
      ],
      "methods": [
        "Add original mathematical write-ups or derivations.",
        "State assumptions, definitions, propositions, and proofs clearly.",
        "Where relevant, connect the theoretical result with a reproducible numerical example."
      ],
      "evidence": "Add your own notes, problem solutions, or mathematical ML investigations.",
      "planned": true,
      "results": "",
      "links": [],
      "status": "PLANNED",
      "verified": false
    }
  ],
  "projectNote": "Prototype entries based on prior coursework; repository links, experiment outputs, contribution details, and final project selection are pending review.",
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
      "description": "Coursework and applied experiments across model training, retrieval, and responsible ML. Open a project for its technical outline."
    },
    "education": {
      "title": "Education",
      "description": "A foundation in both theoretical mathematics and computational methods."
    },
    "community": {
      "title": "Leadership & community",
      "description": "Building communities alongside my academic and technical work."
    }
  }
};
