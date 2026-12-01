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
    "photo": {
      "src": "assets/profile.webp",
      "alt": "Portrait of Mohamed Alremeithi"
    },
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
        "description": "Proof-based mathematics with an emphasis on the mathematical structures, statistical principles and numerical methods underlying machine learning and deep learning.",
        "tags": [
          "Linear & Abstract Algebra",
          "Multivariable Calculus",
          "Probability Theory",
          "Mathematical Statistics",
          "Real Analysis",
          "Numerical Analysis"
        ]
      },
      {
        "label": "02 / STATISTICAL LEARNING",
        "symbol": "𝔼[ℓ(y, f(x))]",
        "title": "Machine learning",
        "description": "My interest in machine learning lies in understanding how and why models learn, exploring their underlying mathematical structures, and translating that understanding into practice.",
        "tags": [
          "Supervised Learning",
          "Unsupervised Learning",
          "Reinforcement Learning",
          "Ensemble Methods",
          "Clustering & Dimensionality Reduction",
          "Representation Learning"
        ]
      },
      {
        "label": "03 / NEURAL SYSTEMS",
        "symbol": "∇_θ ℒ",
        "title": "Deep learning & LLMs",
        "description": "Mathematical and computational foundations of deep learning, with an emphasis on neural network architectures, optimization, LLM post-training, efficient inference and applied AI systems.",
        "tags": [
          "CNN, RNN & Seq2Seq",
          "Attention & Transformers",
          "Fine-tuning (LoRA, PEFT)",
          "RLHF (PPO) & DPO",
          "Quantization",
          "LLM Benchmarking",
          "Semantic & Hybrid Retrieval (HNSW, BM25, MMR)",
          "Agentic AI (ReAct, Tool Development)"
        ]
      }
    ],
    "stack": [
      {
        "label": "Languages",
        "value": "Python · C++ · Swift · JavaScript / TypeScript"
      },
      {
        "label": "ML / numerical",
        "value": "PyTorch · scikit-learn · TensorFlow / Keras · NumPy · SciPy · pandas · UMAP · NetworkX"
      },
      {
        "label": "LLM tooling",
        "value": "Hugging Face Transformers · TRL · PEFT · Unsloth · bitsandbytes · LangChain"
      },
      {
        "label": "Retrieval",
        "value": "ChromaDB · Sentence Transformers · BM25 · HNSW-inspired search · MMR"
      },
      {
        "label": "Evaluation",
        "value": "BLEU / ROUGE · ROC-AUC · TTFT / ITL · Token Throughput · MMLU / GAIA / LLMPerf (studied) · Weights & Biases · SHAP · Fairlearn"
      },
      {
        "label": "Infrastructure",
        "value": "vLLM · GPU training · Data / model parallelism (concepts) · NYU Greene HPC"
      }
    ]
  },
  "projects": [
    {
      "id": "dpo",
      "group": "dl",
      "category": "LLM post-training · alignment",
      "title": "Preference Fine-Tuning of Qwen3-14B with DPO",
      "summary": "Fine-tuned Qwen3-14B on pairs of preferred and rejected YouTube titles using Direct Preference Optimization (DPO), an alternative to conventional PPO-based reinforcement learning from human feedback (RLHF). Used 4-bit model loading and LoRA adapters through Unsloth and TRL on an NVIDIA H100 without updating the base weights.",
      "tags": [
        "Qwen3",
        "DPO",
        "LoRA",
        "Unsloth",
        "TRL",
        "H100"
      ],
      "methods": [
        "I used a dataset of YouTube-title preferences, where each prompt is paired with a preferred and a rejected title. This gives the training objective an explicit comparison between two responses to the same input.",
        "I loaded Qwen3-14B with 4-bit quantized base weights and attached rank-32 LoRA adapters to the query, key, value and output projections in attention, as well as the gate, up and down projections in the feed-forward blocks. Only the adapter parameters were optimized.",
        "I configured TRL’s DPO trainer to favor chosen over rejected responses relative to a reference policy, with β = 0.15 and precomputed reference log probabilities. DPO reformulates a KL-regularized RLHF objective as a preference-classification loss, avoiding a separately trained reward model and an explicit reinforcement learning loop.",
        "To manage training memory on an H100 GPU, I used gradient checkpointing, mixed precision and gradient accumulation. I inspected trainable parameter counts, logged training diagnostics and examined example generations."
      ],
      "limitations": "The original evaluation split fell back to the training split because the validation set was named valid. Independent preference evaluation is still required. Quantized parameter accounting also needs reconciliation before reporting trainable-parameter ratios. No quality or efficiency gains are claimed.",
      "evidence": "DL & LLMs · HW4 Problem 3 · cells 12, 17, 20–21, 32, 44–45",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1nwwgbWHhzUyaeBbnPl3OrhFbPMToGaoU"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "inference",
      "group": "systems",
      "category": "Inference engineering · profiling",
      "title": "LLM Inference Benchmarking with vLLM",
      "summary": "Built a benchmarking tool for OPT-125M using vLLM to understand how inference workloads affect runtime. Varied the number of requests and input and output sequence lengths, measuring generation time and aggregate token throughput.",
      "tags": [
        "vLLM",
        "OPT-125M",
        "PyTorch",
        "Benchmarking"
      ],
      "methods": [
        "I represented each request as a prompt with a target input length and output-token budget. A synthetic workload generator uses the tokenizer to construct prompts of controlled length, allowing request count and sequence length to be varied systematically.",
        "I configured the vLLM engine for OPT-125M, exposing tensor parallelism, GPU memory utilization and the maximum number of batched tokens as configurable parameters. The harness submits groups of requests with deterministic sampling and a generation-token limit.",
        "I timed the generation call separately from engine initialization, counted input tokens with the tokenizer and output tokens from generated sequences, and calculated aggregate token throughput as total processed tokens divided by elapsed time.",
        "I organized workload sweeps into tabular records so that request volume, input length and generation limits could be studied independently. The focus is on measurement design and the computational behavior of inference, not a claimed runtime optimization."
      ],
      "limitations": "Synthetic prompts, one recorded timing per configuration and no standardized warm-up limit comparability. The submitted request count is not necessarily vLLM’s internal batch size. The metric combines input and output tokens; separate prefill/decode measurements and repeated trials are needed for stronger claims.",
      "evidence": "DL & LLMs · HW4 Problem 2 · cells 9, 11, 14, 16, 18, 20–21",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1mhbUTWjeIhOh_H5I9mUSvYjNEFEtsEE6"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "quant",
      "group": "systems",
      "category": "Numerical ML · model compression",
      "title": "Simulated INT8 Quantization of a CNN",
      "summary": "Implemented the arithmetic behind INT8 quantization in PyTorch using a CNN trained on CIFAR-10. The implementation handles weight scaling, activation profiling, requantization between layers and bias scaling explicitly, rather than relying on a quantization library.",
      "tags": [
        "PyTorch",
        "INT8 simulation",
        "Activation profiling",
        "Numerical precision"
      ],
      "methods": [
        "I started with a trained convolutional network and implemented symmetric maximum-absolute-value scaling for convolutional and fully connected weights. For a nonzero tensor W, I used s = 127 / max|W|, then rounded sW and clipped the values to the signed INT8 range. I handled the all-zero case separately.",
        "I collected input and intermediate activation values using forward hooks on training samples. These profiles determine the initial input scale and the requantization scale at each subsequent layer, taking preceding weight and activation scales into account.",
        "I constructed a quantized forward pass that rescales, rounds and clips intermediate values between layers. Forward pre-hooks check that inputs remain integer-valued and within the permitted range, making numerical assumptions explicit in the implementation.",
        "I also studied a network with a final-layer bias, scaling that bias into the corresponding accumulator units and checking signed INT32 bounds. I set up separate CIFAR-10 test evaluations for baseline and quantized variants."
      ],
      "limitations": "This is simulated quantization: integer-valued weights and activations remain in floating-point tensors, and layers use floating-point operations. Actual integer kernels, memory savings and hardware acceleration were not established. The bias experiment uses a separate model.",
      "evidence": "DL & LLMs · HW3 Problem 4 · cells 6, 13, 21–23, 26, 31–33, 35–42",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1R2d3xzBjxxYWyUahc-innNfGVaT28tmv"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "hnsw",
      "group": "ml",
      "category": "Algorithms · vector search",
      "title": "Approximate Nearest-Neighbor Search with HNSW-Inspired Graphs",
      "summary": "Built a layered proximity graph in NumPy and NetworkX to search for nearby vectors without exhaustively scanning the index at query time. Used random layer assignment and greedy Euclidean-distance traversal, with brute-force search as a reference.",
      "tags": [
        "NumPy",
        "NetworkX",
        "ANN",
        "Vector geometry"
      ],
      "methods": [
        "I assigned each vector a random hierarchy height from a geometric distribution and represented each layer as a NetworkX graph. Higher layers contain fewer vectors, while the bottom layer contains the complete indexed set.",
        "During insertion, I traversed existing graph neighbors using Euclidean distance and connected the inserted vector to nearby nodes within each of its layers. The final neighbor-selection step explicitly scans and sorts existing layer nodes.",
        "For a query, I started at the top-layer entry point and repeatedly moved to a neighbor only when it reduced the distance to the query. I carried the resulting node into the next layer and recorded the traversal path for visualization and debugging.",
        "I implemented exhaustive Euclidean nearest-neighbor search as a reference and designed a random-query experiment to investigate how the neighborhood-size parameter affects agreement with the exact search."
      ],
      "limitations": "The index uses exhaustive layer-wise candidate selection rather than canonical HNSW construction and uses greedy single-neighbor traversal rather than a full candidate-queue search. Experiments use a small two-dimensional synthetic dataset; large-scale recall, build time and query latency remain unverified.",
      "evidence": "DL & LLMs · HW3 Problem 1 · cells 2, 5, 7, 9, 12, 20, 23",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1cZwlGjaoDdysLtc5O9pdwUDGRDsSg_Dd"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "conformal",
      "group": "ml",
      "category": "Statistical ML · uncertainty",
      "title": "Uncertainty Quantification with Conformal Prediction",
      "summary": "Applied split conformal prediction to image classification and implemented conformalized neural quantile regression in Keras. Used separate calibration and test sets to study prediction sets, interval coverage and width, including calibration across age groups.",
      "tags": [
        "Conformal prediction",
        "Quantile regression",
        "Keras",
        "Calibration"
      ],
      "methods": [
        "For multiclass classification, I used saved pretrained ResNet-152 softmax probabilities and separated them into calibration and test sets. I defined the nonconformity score as one minus the probability assigned to the true class and used a finite-sample-adjusted calibration quantile to construct prediction sets.",
        "For regression, I used the MEPS utilization target and trained a shared neural network with separate lower- and upper-quantile outputs using pinball loss. I split the data into training, calibration and test subsets, fitting the feature standardizer on training data only.",
        "I calibrated the predicted intervals using the maximum of the lower-bound and upper-bound residuals on the calibration set. The resulting quantile correction adjusts both interval endpoints; evaluation considers empirical coverage together with mean interval width on held-out observations.",
        "I extended the procedure to age-group-specific calibration and separately trained group models, investigating how the choice of calibration population changes the uncertainty-estimation problem."
      ],
      "limitations": "The experiments use a single data split. Finite-sample marginal coverage is conditional on the assumptions of the conformal procedure, including exchangeability. Neither individual conditional coverage nor reliability under distribution shift is established.",
      "evidence": "Responsible Data Science · HW3 Questions 1–2 · cells 11–19, 27–34, 39–44",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1tVFJOSoHR3OyIS2oeHosYofTpebGthVo"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "flan",
      "group": "dl",
      "category": "Sequence modeling · adaptation",
      "title": "FLAN-T5 Fine-Tuning: Full Parameters vs. LoRA",
      "summary": "Built two training workflows for dialogue summarization on DialogSum: full fine-tuning of FLAN-T5 and parameter-efficient fine-tuning with LoRA. Set up beam-search generation and ROUGE evaluation to examine the trade-offs between updating all model weights and training adapters.",
      "tags": [
        "FLAN-T5",
        "DialogSum",
        "LoRA",
        "PEFT",
        "ROUGE"
      ],
      "methods": [
        "I prepared DialogSum dialogue–summary pairs as supervised sequence-to-sequence examples, formatting each dialogue as a summarization instruction and tokenizing the target separately. Padding tokens in the targets are masked from the loss; training uses subsampled train and validation splits with a sequence-to-sequence data collator.",
        "For full fine-tuning, I initialized a pretrained FLAN-T5 model and configured Hugging Face Trainer to update its parameters. For parameter-efficient adaptation, I attached rank-32 LoRA modules to the attention query and value projections and trained the adapters through a separate trainer.",
        "I inspected the parameter counts to distinguish frozen base weights from trainable adapter weights. The two training configurations use different learning rates and epoch counts, so the experiment is a workflow comparison rather than a controlled ablation.",
        "I implemented generation using beam search and a fixed output budget, then used human reference summaries and ROUGE evaluation to set up a comparison across model variants."
      ],
      "limitations": "The PEFT save cell calls the full-model trainer, so checkpoint provenance must be corrected. A course-provided ROUGE table is not evidence of my own training runs. Performance comparisons require regenerated predictions from verified checkpoints and a consistent evaluation protocol.",
      "evidence": "DL & LLMs · HW4 Problem 1 · cells 30–36, 43–47, 52–59, 63, 70–74",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/11ReRmMBflN5OpOAnKGoKKTXArZVsP8l2"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "election",
      "group": "systems",
      "category": "Applied LLM systems",
      "title": "Multi-Tool LLM Agent for Election Analysis",
      "summary": "Co-developed an LLM agent that answers election-related questions using structured data and web search. Built time-aware search tools, the FastAPI bridge and the Next.js interface for a system designed to explore different approaches to tool routing.",
      "tags": [
        "FastAPI",
        "Next.js",
        "Web retrieval",
        "Tool use",
        "RAG"
      ],
      "methods": [
        "My web-search implementation separates time-sensitive news queries from general fact lookups. I added temporal-intent detection, query normalization and alternative search queries so that the retrieval path can respond to the information requested.",
        "For recent-news queries, I implemented RSS parsing, publication-date filtering and relevance ranking using query terms. General search uses DuckDuckGo and Wikipedia retrieval paths, with fallback behavior and formatted source information.",
        "I developed the Next.js frontend and FastAPI bridge. The API defines structured request and response models and exposes the agent through a chat endpoint, including response content and chart references, separating the user interface from the Python agent backend.",
        "The wider team system integrates structured election-data querying, retrieval and tool-based reasoning. It implements multiple orchestration configurations, including fixed routing, dynamic ReAct-style routing and plan-and-execute, with a shared benchmark framework for comparing them."
      ],
      "limitations": "The orchestration and benchmark are team-level work. Repository benchmark documentation conflicts with saved evaluation outputs; no benchmark percentages are reported. The system’s answers depend on the reliability and completeness of its tools and source data.",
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
      "title": "Semantic News Clustering and Exploration",
      "summary": "Co-developed a news exploration application that maps articles by meaning rather than keywords alone. The team combined sentence embeddings and ChromaDB with PCA, UMAP, clustering and diverse article retrieval, exposing the pipeline through an interactive interface.",
      "tags": [
        "Sentence Transformers",
        "PCA",
        "UMAP",
        "HDBSCAN",
        "MMR",
        "ChromaDB"
      ],
      "methods": [
        "The team pipeline retrieves news articles, converts text to dense sentence embeddings and stores vectors in ChromaDB. Cosine similarity provides a geometric basis for semantic search and article relevance.",
        "The system offers UMAP, t-SNE and a custom PCA implementation. The PCA code centers the embedding matrix, computes its singular value decomposition and projects each article onto the leading right singular vectors, providing an interpretable linear alternative to nonlinear projections.",
        "The clustering module includes a custom K-means implementation that alternates nearest-centroid assignment with centroid updates, alongside Gaussian mixture models, HDBSCAN and other clustering options. This provides different approaches to partitioning and identifying structure in the data.",
        "The team also implemented farthest-point sampling to select diverse articles and maximal marginal relevance to balance relevance with redundancy. The FastAPI backend exposes these capabilities to a Next.js interface, with cluster-summary generation and a local summarization fallback."
      ],
      "limitations": "This describes the team implementation; individual component ownership is not established in the supplied repository. Semantic clusters and two-dimensional projections are exploratory, not validated ground truth. No quality or latency benchmarks have been independently established.",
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
      "title": "Neural Networks and Backpropagation with NumPy",
      "summary": "Implemented forward propagation, sigmoid cross-entropy and analytical gradients for a multilayer neural network in NumPy. Used the chain rule to compute backpropagation explicitly and supplied the objective and gradients to SciPy for optimization.",
      "tags": [
        "NumPy",
        "Backpropagation",
        "Optimization"
      ],
      "methods": [
        "I represented each layer with a weight matrix including bias parameters, and reshaped a flattened parameter vector into those matrices for optimization. The forward pass computes successive affine transformations and sigmoid activations.",
        "I implemented a one-hot classification objective using per-output sigmoid cross-entropy and added an L2 penalty that excludes bias weights. This let me examine how regularization changes the objective independently of network depth.",
        "I applied the chain rule layer by layer, propagating output errors backward through transposed weight matrices and sigmoid derivatives. I accumulated outer products of error and activation vectors to construct the gradients, including regularization terms.",
        "I passed the objective and analytical gradient to SciPy’s optimizer to fit the network, rather than relying on a deep-learning framework to differentiate the model."
      ],
      "limitations": "This extends a provided coursework implementation. The unregularized backpropagation function retains a regularization term in its cost, and the fitting run did not establish optimizer convergence or held-out generalization. Further gradient checks and independent evaluation are needed.",
      "evidence": "DL & LLMs · HW1 Problem 4 · cells 27–31",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1t-csZDP1zf7J_sClPe6sOVg4WFlxJAjm"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "gru",
      "group": "dl",
      "category": "Sequence modeling",
      "title": "GRU Dialogue Models with Attention",
      "summary": "Extended a PyTorch dialogue model built around a GRU encoder and Luong attention. Added Weights & Biases sweeps to study how learning rate, optimizer choice, teacher forcing and gradient clipping affect training.",
      "tags": [
        "GRU",
        "Attention",
        "Seq2seq",
        "PyTorch"
      ],
      "methods": [
        "The starting architecture uses a GRU encoder and Luong-style attention decoder. Variable-length dialogue pairs are tokenized, padded and masked so that padded target positions do not contribute to the negative log-likelihood loss.",
        "I worked with the provided attention mechanisms that score encoder states against the decoder state, form an attention-weighted context vector and combine it with recurrent output for next-token prediction.",
        "I extended the training loop to support Weights & Biases sweeps, logging the training loss and saving the lowest-loss checkpoint for each run. I varied learning rate, optimizer choice, teacher-forcing ratio, gradient clipping and the decoder learning-rate multiplier.",
        "I used the greedy decoder and saved checkpoints to inspect generated replies and examine training behavior across configurations."
      ],
      "limitations": "The GRU and attention architecture comes from the supplied tutorial; the experiment extends its training and logging workflow. Checkpoint selection uses training loss, which is not an independent measure of dialogue quality or generalization.",
      "evidence": "DL & LLMs · HW2 Question 1",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1236QebmymVtv0wFupVOSLKNJIX4BYNof"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "retrieval",
      "group": "systems",
      "category": "Retrieval engineering",
      "title": "Hybrid Retrieval with BM25 and Dense Embeddings",
      "summary": "Built a document retrieval pipeline over Wikipedia passages using MiniLM embeddings, ChromaDB and BM25. Explored how lexical and semantic search can work together, and used maximal marginal relevance (MMR) to select relevant passages with less redundancy.",
      "tags": [
        "BM25",
        "ChromaDB",
        "MiniLM",
        "MMR",
        "t-SNE"
      ],
      "methods": [
        "I collected Wikipedia documents across different subject areas, segmented them into overlapping character-based chunks and indexed their MiniLM sentence embeddings in Chroma. I preserved topic metadata to make retrieved passages easier to inspect.",
        "I compared nearest-neighbor similarity search with maximal marginal relevance, which balances relevance to the query against redundancy among selected passages. I also varied chunk size and retrieval depth and implemented timing and topic-diversity measurements.",
        "I built a BM25 index over the chunk text and implemented a hybrid ranking function. The function converts vector-store distances using 1 / (1 + distance), combines that score with BM25 using a weighted sum and sorts passages by the combined score.",
        "I used t-SNE to visualize embedding geometry and set up a comparison intended to explore MiniLM and MPNet embeddings."
      ],
      "limitations": "The MPNet comparison incorrectly passes the MiniLM embedding object to the second index; it cannot establish a model comparison. The hybrid score components are not calibrated to comparable scales, and the example output loop prints an earlier result set. Relevance and latency require controlled evaluation.",
      "evidence": "DL & LLMs · HW3 Problem 2",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1yKxDxmEYTFrpLjF-QoxOQ8626WXb0hmf"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "scaling",
      "group": "systems",
      "category": "GPU computing",
      "title": "GPU Training Performance and Scaling Analysis",
      "summary": "Profiled ResNet-18 training in PyTorch to study how batch size affects runtime and GPU memory. Used CUDA-synchronized timing for the training workload and separately modeled multi-GPU scaling and communication costs analytically.",
      "tags": [
        "PyTorch",
        "GPU memory",
        "Batch sizing",
        "Scaling"
      ],
      "methods": [
        "I set up a ResNet-18 training workload with CIFAR-10 data loaders and SGD with momentum. I varied batch size and reinitialized the model and optimizer for each configuration to define comparable workloads.",
        "I wrote separate timing routines for the per-batch computation path and total epoch duration. The computation-path timer uses CUDA synchronization around device transfers, forward propagation, backpropagation and optimizer updates to account for asynchronous GPU execution.",
        "I used a warm-up epoch before recording a subsequent epoch time and tracked memory-allocation failures as batch sizes increased. The code also exposes PyTorch DataParallel as an optional configuration.",
        "In separate analytical exercises, I modeled epoch time, throughput and scaling efficiency from specified communication and computation costs, and compared synchronous updates with asynchronous worker completion times."
      ],
      "limitations": "The recorded GPU timings are not a validated multi-GPU scaling benchmark. Analytical GPU-count scenarios are calculations based on assignment assumptions, not measured cluster runs. Timing and memory observations are hardware- and workload-specific.",
      "evidence": "DL & LLMs · HW2 Questions 3–5",
      "links": [
        {
          "label": "Colab · HW2 Q3",
          "url": "https://colab.research.google.com/drive/1NFj8vA0jthwG0zILnDHOUeXjcpdZl4Q0"
        },
        {
          "label": "Colab · HW2 Q4",
          "url": "https://colab.research.google.com/drive/1pPQjYKGwstrgpwKu-dblfVcpx9iR1pMN"
        },
        {
          "label": "Colab · HW2 Q5",
          "url": "https://colab.research.google.com/drive/1KxsHQ_tx9y9djPibKdj0hxRmz4Isc5hS"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "fairness",
      "group": "ml",
      "category": "Responsible ML",
      "title": "Fairness-Aware ML for Hospital Readmission",
      "summary": "Trained random forest classifiers for hospital readmission prediction and used Fairlearn to examine how errors vary across groups. Explored class weighting, adversarial debiasing and equalized-odds threshold optimization to study the trade-off between predictive performance and fairness.",
      "tags": [
        "Random forest",
        "Fairlearn",
        "Equalized odds",
        "Threshold optimization"
      ],
      "methods": [
        "I prepared a hospital readmission classification dataset and trained baseline and class-weighted random forests. I used Fairlearn MetricFrame to examine overall accuracy, precision, recall and error rates alongside metrics disaggregated by the sensitive attribute.",
        "I compared baseline and tuned configurations across random train/test splits to inspect variation in false-negative and false-positive rates, demographic parity and equalized odds metrics.",
        "I configured Fairlearn’s adversarial classifier with separate predictor and adversary networks, varying the fairness penalty to study the interaction between prediction and demographic-parity constraints.",
        "I implemented equalized-odds postprocessing using ThresholdOptimizer with the fitted random forest’s probabilities, optimizing balanced accuracy subject to its fairness constraint. This changes the decision rule rather than retraining the underlying forest."
      ],
      "limitations": "The dataset is imbalanced and the experiment does not establish clinical utility. Fairness metrics reflect the chosen sensitive attribute and evaluation setup; satisfying one metric does not imply overall fairness. Postprocessing was fitted on training predictions rather than a separate calibration set.",
      "evidence": "Responsible Data Science · HW1",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/11ygYEjdFDeeD6vstAqXbOh5vGX9WANUq"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "shap",
      "group": "ml",
      "category": "Interpretability",
      "title": "Text Classifier Interpretability with SHAP",
      "summary": "Used SHAP to examine why a TF-IDF-based text classifier makes particular predictions. Ranked vocabulary terms associated with misclassified examples and implemented a feature-removal experiment to investigate their influence on the model.",
      "tags": [
        "SHAP",
        "TF-IDF",
        "Feature selection"
      ],
      "methods": [
        "I converted documents into TF-IDF features and fitted an SGDClassifier with logistic loss. The sparse representation makes it possible to connect classifier behavior to individual vocabulary terms.",
        "I used SHAP’s LinearExplainer with the training feature matrix as the background and examined waterfall plots for individual documents to understand how terms contributed to the model’s output.",
        "For misclassified examples, I aggregated the occurrence count and absolute attribution magnitude of terms whose contribution aligned with the incorrect predicted class. I ranked candidate features by their accumulated attribution weight.",
        "I removed selected columns from the sparse feature matrices, refitted the classifier and set up before-and-after explanations to investigate how the feature removal affected the model’s behavior."
      ],
      "limitations": "Candidate feature removal was guided by errors on the test set and then evaluated on that same set. This introduces test-set leakage. A separate feature-selection split and untouched final test set are required before reporting any improvement.",
      "evidence": "Responsible Data Science · HW2 Problem 3 · cells 11, 17, 22, 30–32",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1r_RJvdykdL-NU7IH7-j48_8pZ6a0sNMQ"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "metrics",
      "group": "math",
      "category": "Evaluation algorithms",
      "title": "ROUGE-L Text Evaluation with Dynamic Programming",
      "summary": "Implemented longest common subsequence (LCS) scoring from scratch to compute ROUGE-L-style precision, recall and F-scores. Extended the experiment to sentence-level summary matching and set up comparisons with an existing ROUGE library.",
      "tags": [
        "Dynamic programming",
        "LCS",
        "ROUGE"
      ],
      "methods": [
        "I constructed a dynamic programming table for the longest common subsequence of reference and predicted token sequences. Matching tokens extend the diagonal subproblem; nonmatching tokens take the maximum of the adjacent subproblems.",
        "I used the LCS length to compute overlap precision relative to the prediction length and recall relative to the reference length, then combined them using a configurable F-beta expression. Empty sequences and zero-overlap cases are handled explicitly.",
        "I experimented with sentence-level aggregation by splitting summaries into sentences and selecting the maximum pairwise LCS match for each reference sentence. I set up comparison calls against the rouge_score library on example summaries."
      ],
      "limitations": "The custom sentence aggregation can count overlapping predicted matches more than once and is not the standard union-LCS ROUGE-Lsum algorithm. It requires correction and edge-case testing before any library-equivalence claim.",
      "evidence": "DL & LLMs · HW5 Problem 2 · cells 18, 20, 24",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1bXl1joftU_hmtuDPRMpp8V5DGEHeglPG"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "stat-learning",
      "group": "ml",
      "category": "Classical statistical learning",
      "title": "Bias–Variance, Ensemble Learning and Model Evaluation",
      "summary": "Used repeated polynomial regression experiments to examine how model complexity affects bias and variance. Also investigated decision trees and boosting with scikit-learn, and used ROC and precision–recall curves to study classification across decision thresholds.",
      "tags": [
        "Regression",
        "AdaBoost",
        "Decision trees",
        "ROC",
        "PR"
      ],
      "methods": [
        "I generated noisy observations from a known nonlinear function, fitted polynomial models across repeated noise realizations on fixed inputs and computed the squared bias and variance of their predictions on a fixed evaluation grid. This separates the effect of model complexity from irreducible observation noise.",
        "I used scikit-learn preprocessing and model pipelines to compare decision trees and gradient boosting over training subsets of different sizes, recording model-fitting time and test predictions under a common evaluation setup.",
        "I trained logistic regression and AdaBoost classifiers and used their prediction scores to construct ROC and precision–recall curves on a stratified train/test split. This examines model behavior across thresholds instead of relying on a single accuracy value.",
        "I also calculated true-positive and false-positive rates, precision and recall from confusion-matrix counts to connect classifier evaluation back to the underlying definitions."
      ],
      "limitations": "These are educational experiments using specific datasets and configurations. The polynomial error calculation is a bias–variance estimate including noise rather than independently observed test MSE. No general model-superiority claim is made.",
      "evidence": "DL & LLMs · HW1 Problems 1–3, 5",
      "links": [
        {
          "label": "Colab · Polynomial regression",
          "url": "https://colab.research.google.com/drive/1Z7oMWRNA57ttGTuqZ_JV5rnoNClPoeOE"
        },
        {
          "label": "Colab · Trees and boosting",
          "url": "https://colab.research.google.com/drive/1WIa7lkV-1pSPqit148WBibkVA5G9vyK9"
        },
        {
          "label": "Colab · ROC and PR analysis",
          "url": "https://colab.research.google.com/drive/1jzwW3nQomarHXtcnMvujpGDrmdAM9fCO"
        },
        {
          "label": "Colab · Classification metrics",
          "url": "https://colab.research.google.com/drive/1NjexaH3n40Ale6N1qGmP0nfY9AF4A6xl"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "privacy",
      "group": "ml",
      "category": "Data reliability",
      "title": "Missing Data and Synthetic Data Evaluation",
      "summary": "Investigated how different missing-data mechanisms and imputation strategies affect model evaluation across groups. In a separate experiment, used DataSynthesizer and statistical measures including KL divergence and mutual information to assess whether synthetic data preserves properties of the original data.",
      "tags": [
        "MCAR",
        "MAR",
        "MNAR",
        "Synthetic data",
        "Statistical tests"
      ],
      "methods": [
        "Using a law-school dataset, I explored missing completely at random, missing at random and missing not at random scenarios. I trained classifiers after deletion or imputation and compared the resulting evaluation workflows using overall and group-specific metrics.",
        "In separate MLP experiments, I used a training-fitted standardization pipeline and varied model initialization seeds and train/test split seeds independently to examine variability in group-level evaluation.",
        "In a separate synthetic-data experiment, I used DataSynthesizer’s random, independent-attribute and correlated-attribute generation modes. I varied its privacy-budget and dependency-model settings to examine how they influence synthetic data construction.",
        "I implemented statistical fidelity checks using descriptive statistics, Kolmogorov–Smirnov statistics for numerical features, KL divergence for categorical distributions and comparisons of pairwise mutual information to inspect preservation of feature dependencies."
      ],
      "limitations": "Missingness mechanisms and synthetic-data settings are exercise-specific. Statistical similarity does not establish downstream utility or privacy. No independently verified end-to-end differential privacy guarantee is claimed.",
      "evidence": "Responsible Data Science · HW2 Problem 2; HW3 Problem 3",
      "links": [
        {
          "label": "Colab · Missing data",
          "url": "https://colab.research.google.com/drive/1O_l8-a_jcXJwZYBuMhv3gZ9N0p1BvxDY"
        },
        {
          "label": "Colab · Synthetic data",
          "url": "https://colab.research.google.com/drive/19JTdOxOx-nsChgavdKhPatHbzRx50n69"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "agents",
      "group": "dl",
      "category": "LLM applications",
      "title": "Extractive Question Answering and LLM Tool Use",
      "summary": "Explored how BERT extracts answers from a passage by inspecting start and end token logits. Also built a LangChain ReAct-style agent that can call search, comparison and analysis tools, with a Streamlit interface for testing the workflow.",
      "tags": [
        "BERT",
        "ReAct",
        "Prompting"
      ],
      "methods": [
        "For extractive QA, I used a pretrained BERT question-answering model and tokenizer to encode question–context pairs. I inspected start and end logits, selected token indices and extracted the corresponding token span, examining how WordPiece tokenization affects the returned text.",
        "I experimented with prompting and external tools using OpenAI model calls, including a calculator and web-search interface for tasks that can benefit from additional information or computation.",
        "I defined Search, Compare and Analyze tools for a LangChain ReAct-style agent. The comparison tool validates structured item/category input, and the analysis tool summarizes the comparison through a separate prompt chain.",
        "I configured bounded agent iterations and parsing-error handling, and created a simple Streamlit interface for interacting with the tool-enabled workflow."
      ],
      "limitations": "The QA extraction uses independent start/end argmax decisions rather than constrained joint span scoring. Agent tests are small demonstrations; correct tool selection, factual grounding and reasoning quality have not been established on a standardized benchmark.",
      "evidence": "DL & LLMs · HW2 Questions 2, 6; HW5 Problem 1",
      "links": [
        {
          "label": "Colab · Extractive QA",
          "url": "https://colab.research.google.com/drive/1C1q8OG3yUIWl1Ve8a0gzLCKZuRZQcgH2"
        },
        {
          "label": "Colab · Prompting strategies",
          "url": "https://colab.research.google.com/drive/1-sLkiU1urC1cKvZHNcu2IcoAygkEyjHj"
        },
        {
          "label": "Colab · ReAct tool integration",
          "url": "https://colab.research.google.com/drive/1V0dt1v1aYdnJjkK2cGYMlN1lSsIA70gn"
        }
      ],
      "role": null,
      "status": "COURSEWORK",
      "evidenceType": "Google Colab"
    },
    {
      "id": "compute",
      "group": "math",
      "category": "Scaling laws · computation",
      "title": "Compute-Optimal LLM Pretraining and Scaling Laws",
      "summary": "Analyzed the Kaplan and Chinchilla scaling laws to understand how a fixed training-compute budget can be divided between model parameters and training tokens. Examined published IsoFLOP relationships and the assumptions behind their compute-optimal recommendations.",
      "tags": [
        "Scaling laws",
        "IsoFLOP analysis",
        "Compute budgets"
      ],
      "methods": [
        "I read Hoffmann et al.’s Training Compute-Optimal Large Language Models, focusing on the IsoFLOP analysis and its reported power-law relationships between optimal parameter count, training-token count and compute budget.",
        "I compared the reported scaling exponents with Kaplan et al.’s earlier findings, examining how different assumptions about compute allocation lead to different recommendations for model size and dataset size.",
        "I used the paper’s compute-budget tables to compare Gopher’s training configuration with the corresponding compute-optimal estimate and examined the matched-compute Gopher–Chinchilla comparison.",
        "I analyzed the implications of the reported scaling relationships for much larger models, distinguishing parameter count from the data and computational resources required to train a model under the study’s assumptions."
      ],
      "limitations": "This is a literature-based mathematical analysis, not a new scaling-law fit or pretraining experiment. The conclusions are specific to the cited study and its training regime; no large-scale training result is attributed to me.",
      "evidence": "DL & LLMs · HW3 Problem 3",
      "links": [
        {
          "label": "Google Colab notebook",
          "url": "https://colab.research.google.com/drive/1nQvtFfW9xXMPa4Y13UbICQY6zmr8kvMc"
        }
      ],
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
      "role": "CO-FOUNDER & PRESIDENT · STUDENT LEADERSHIP",
      "organization": "UAE Society NYC",
      "instagram": "https://www.instagram.com/uaesocietynyc/",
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
        "detail": "Mohamed-Alremeithi",
        "icon": "github",
        "url": "https://github.com/Mohamed-Alremeithi"
      },
      {
        "label": "Email",
        "detail": "m.alremeithi@nyu.edu",
        "icon": "email",
        "url": "mailto:m.alremeithi@nyu.edu"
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
      "description": "Mathematical foundations, applied machine learning and deep learning, from learning algorithms and neural architectures to LLM post-training, retrieval and inference."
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
