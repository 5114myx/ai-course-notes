"use strict";

const COURSE_CATEGORIES = [
  { id: "ml", name: "机器学习基础", color: "#ff7657", glow: "rgba(255,118,87,.08)" },
  { id: "dl", name: "深度学习", color: "#c8f169", glow: "rgba(200,241,105,.08)" },
  { id: "cv", name: "计算机视觉", color: "#62d9d0", glow: "rgba(98,217,208,.08)" },
  { id: "nlp", name: "自然语言处理", color: "#9d8cff", glow: "rgba(157,140,255,.09)" },
  { id: "genai", name: "生成式 AI", color: "#f2bd5c", glow: "rgba(242,189,92,.08)" },
  { id: "project", name: "项目实战", color: "#73a7ff", glow: "rgba(115,167,255,.08)" }
];

const DEFAULT_NOTES = [
  {
    id: "gradient-descent",
    title: "梯度下降：从直觉到收敛",
    category: "ml",
    date: "2026-10-12",
    updatedAt: "2026-12-05T09:30:00+08:00",
    readingTime: 8,
    summary: "用山谷与指南针建立优化直觉，理解学习率、批量大小和收敛之间的关系。",
    tags: ["优化算法", "梯度", "学习率"],
    content: `## 一句话理解

梯度下降是在参数空间中不断寻找“下坡方向”的迭代过程。模型通过损失函数知道自己错得有多离谱，而梯度告诉我们每个参数应该往哪个方向调整。

> 核心不是一次走多远，而是长期是否走在正确的方向上。

## 数学表达

对于参数 $\\theta$ 和损失函数 $L(\\theta)$：

<div class="formula">θ<sub>t+1</sub> = θ<sub>t</sub> − η ∇L(θ<sub>t</sub>)</div>

其中 **η** 是学习率，**∇L** 是损失函数对参数的梯度。公式可以拆成三个动作：计算方向、决定步长、更新位置。

## 三种常见变体

- **批量梯度下降（BGD）**：每次使用全部样本，方向稳定，但计算开销大。
- **随机梯度下降（SGD）**：每次只使用一个样本，更新频繁，噪声较大。
- **小批量梯度下降（Mini-batch）**：兼顾速度与稳定性，是深度学习中的默认选择。

## 学习率的影响

学习率过小会让训练像在泥地里走路，收敛缓慢；学习率过大则可能越过最低点，甚至在损失面上来回震荡。

在实践中，可以先使用较小学习率观察损失变化，再结合 **余弦退火** 或 **Warmup** 找到更稳定的训练节奏。

## 易错点

1. 梯度下降不保证找到全局最优，但通常可以找到足够好的局部区域。
2. 梯度爆炸可以通过梯度裁剪缓解，梯度消失则需要更合适的激活函数或网络结构。
3. 训练损失下降不代表验证效果一定提升，要同时观察泛化能力。

\`\`\`python
for batch in dataloader:
    loss = criterion(model(batch.x), batch.y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
\`\`\`

## 我的理解

把训练想象成在雾中下山：梯度只是脚下坡面的方向，学习率是每一步的迈幅。真正可靠的路线来自很多次小步修正，而不是一次完美的选择。`
  },
  {
    id: "bias-variance",
    title: "偏差、方差与泛化",
    category: "ml",
    date: "2026-10-03",
    updatedAt: "2026-12-02T19:10:00+08:00",
    readingTime: 6,
    summary: "模型为什么会学不会，或者学得太死？用误差分解理解欠拟合与过拟合。",
    tags: ["泛化", "过拟合", "模型评估"],
    content: `## 误差从哪里来

模型的预测误差可以拆成三个部分：偏差、方差与不可约误差。偏差描述模型平均预测与真实规律的差距，方差描述模型对训练集扰动的敏感程度。

<div class="formula">E[(y − f̂(x))²] = Bias² + Variance + Noise</div>

## 偏差与方差的权衡

- 模型过于简单时，偏差高，容易 **欠拟合**。
- 模型过于复杂时，方差高，容易 **过拟合**。
- 增加数据量通常能降低方差，但不能自动解决高偏差。

## 如何判断

| 状态 | 训练误差 | 验证误差 | 常见策略 |
| --- | --- | --- | --- |
| 欠拟合 | 高 | 高 | 增强模型、增加特征 |
| 过拟合 | 低 | 高 | 正则化、数据增强、早停 |
| 理想状态 | 低 | 低 | 保持验证集监控 |

> 不要只看一个分数。训练集和验证集之间的“差距”往往比分数本身更说明问题。

## 正则化的直觉

L2 正则化倾向于让参数更小、更平滑；L1 正则化会推动部分参数变为零，因此具有稀疏效果。Dropout 则像是在每次更新时随机屏蔽一部分神经元，迫使网络学习更稳健的表示。

## 课程结论

泛化不是“把训练集背下来”，而是从有限样本中抓住可迁移的结构。评估模型时，数据切分方式和验证策略与模型结构同样重要。`
  },
  {
    id: "transformer-attention",
    title: "Transformer 与注意力机制",
    category: "dl",
    date: "2026-11-08",
    updatedAt: "2026-12-06T14:20:00+08:00",
    readingTime: 12,
    summary: "从 Q、K、V 到多头注意力，梳理现代大模型最核心的计算结构。",
    tags: ["Transformer", "Attention", "自注意力"],
    content: `## 为什么需要注意力

循环网络必须按顺序处理序列，长距离依赖容易被压缩在固定大小的隐状态里。注意力机制允许每个位置直接关注序列中的其他位置，把信息传递路径缩短为一步。

## Q、K、V 的角色

可以把注意力理解为一次信息检索：

- **Query（查询）**：我现在想找什么。
- **Key（键）**：每个位置提供什么线索。
- **Value（值）**：每个位置真正携带的信息。

查询与键计算相似度，经过缩放和 Softmax 得到权重，再对 Value 加权求和。

<div class="formula">Attention(Q, K, V) = softmax(QKᵀ / √dₖ)V</div>

## 为什么要缩放

当向量维度 $d_k$ 增大时，点积结果的方差会变大，Softmax 容易进入饱和区，梯度接近零。除以 $\\sqrt{d_k}$ 能让注意力分布更稳定。

## 多头注意力

一个注意力头只能学习一种关系模式。多头注意力让模型在多个子空间中并行查找不同关系，例如：

1. 语法依赖；
2. 指代关系；
3. 语义相似性；
4. 局部位置模式。

所有头的结果拼接后再经过线性变换，形成当前层的输出。

## 结构复习

一个 Transformer Block 通常包含：

- 多头自注意力；
- 残差连接与 LayerNorm；
- 前馈网络（FFN）；
- 第二次残差连接与 LayerNorm。

## 复杂度

标准注意力的时间和显存复杂度与序列长度平方相关。因此长上下文模型会使用稀疏注意力、滑动窗口、FlashAttention 或线性注意力等方案。

> 注意力的强大来自“动态选择信息”，而不只是更大的矩阵乘法。`
  },
  {
    id: "cnn-foundations",
    title: "卷积神经网络：看见局部模式",
    category: "cv",
    date: "2026-10-26",
    updatedAt: "2026-11-29T10:45:00+08:00",
    readingTime: 8,
    summary: "用感受野、权重共享和层级特征，理解 CNN 如何处理图像。",
    tags: ["CNN", "卷积", "感受野"],
    content: `## 卷积在做什么

卷积核是在图像上滑动的小型模式检测器。浅层卷积更容易捕捉边缘、角点和颜色变化，深层卷积则组合成纹理、物体部件，最终形成语义特征。

## 三个关键性质

- **局部连接**：每个神经元只看输入的一个局部区域。
- **权重共享**：同一个卷积核在整张图上复用，显著减少参数。
- **平移等变性**：输入中的模式移动后，特征图中的响应也会相应移动。

## 输出尺寸

<div class="formula">O = ⌊(I + 2P − K) / S⌋ + 1</div>

其中 I 是输入尺寸，P 是 padding，K 是卷积核大小，S 是步长。

## 感受野

两层 3×3 卷积的有效感受野相当于一层 5×5 卷积，但参数更少，并多了一次非线性变换，因此表达能力更强。

## 常见组件

1. **卷积层**：提取局部特征。
2. **池化层**：降低空间分辨率，增强一定的不变性。
3. **归一化层**：稳定训练过程。
4. **残差连接**：改善深层网络的梯度传播。

## 与 ViT 的关系

CNN 把局部性和平移等变作为结构先验，Vision Transformer 则通过数据学习位置关系。在小数据场景中，CNN 的归纳偏置通常更高效；数据规模增大后，ViT 的上限更高。

> 不要只记网络结构，还要问：每一层为了让下一层看见什么，而牺牲了哪些信息？`
  },
  {
    id: "prompt-engineering",
    title: "提示工程：把意图写清楚",
    category: "nlp",
    date: "2026-11-17",
    updatedAt: "2026-12-04T16:00:00+08:00",
    readingTime: 5,
    summary: "一套可以复用的提示结构：角色、任务、上下文、约束与输出格式。",
    tags: ["Prompt", "LLM", "上下文"],
    content: `## 提示词不是咒语

提示工程的目标不是寻找神奇句式，而是减少任务中的歧义，并给模型提供完成工作所需的信息。

## 五段式结构

1. **角色**：模型应以什么专业视角工作。
2. **任务**：最终需要完成什么。
3. **上下文**：哪些背景、资料和限制条件必须考虑。
4. **约束**：输出长度、风格、禁止事项。
5. **格式**：使用表格、JSON、列表还是段落。

> 一个信息完整的普通句子，通常优于堆满修饰词的“万能提示”。

## 常用技巧

- 给出少量高质量示例，帮助模型对齐格式与判断标准。
- 要求模型先列提纲、再回答，适合复杂任务。
- 明确“不知道时如何处理”，能降低无依据编造。
- 使用可检查的输出结构，例如字段、引用或评分表。

## 反例

不推荐：“请详细专业地解释一下。”

更清晰：“面向没有机器学习基础的产品经理，用 300 字解释 Transformer 的注意力机制。包含一个类比和两个实际应用，不要使用数学公式。”

## 我的检查清单

每次写完提示词，问自己三个问题：

- 优秀答案应该满足哪些可观察标准？
- 模型是否缺少完成任务的必要上下文？
- 输出能不能被程序或人快速验证？`
  },
  {
    id: "diffusion-models",
    title: "扩散模型：从噪声中生成",
    category: "genai",
    date: "2026-11-22",
    updatedAt: "2026-12-03T20:30:00+08:00",
    readingTime: 10,
    summary: "前向加噪与反向去噪构成了扩散模型，也连接起 Score Matching 与生成过程。",
    tags: ["Diffusion", "生成模型", "Score"],
    content: `## 两个过程

扩散模型包含一对相反的过程：

- **前向过程**：逐步向真实图像加入高斯噪声，直到它接近纯噪声。
- **反向过程**：学习在每一步去除少量噪声，从纯噪声恢复数据。

训练时，模型通常只需要预测某个时刻加入的噪声，而不必直接生成完整图像。

## 训练目标

给定清晰样本 $x_0$、随机时间步 $t$ 和噪声 $\\epsilon$，构造加噪样本：

<div class="formula">xₜ = √ᾱₜ x₀ + √(1 − ᾱₜ) ε</div>

网络根据 $x_t$ 与 $t$ 预测 $\\epsilon$，目标是最小化预测噪声和真实噪声之间的均方误差。

## 为什么有效

直接学习从纯噪声到复杂图像的映射很难，但在每个小时间步里，去噪只需要完成一个相对简单的局部任务。把很多个简单步骤连起来，就能生成高度复杂的分布。

## Classifier-Free Guidance

训练时随机丢弃条件，让同一个网络同时学习有条件和无条件预测。采样时把两者组合，增强生成结果对提示词的遵循程度：

<div class="formula">ε̃ = ε<sub>uncond</sub> + s · (ε<sub>cond</sub> − ε<sub>uncond</sub>)</div>

引导系数越高，通常越贴合文本，但多样性会下降，过度时还会出现颜色过饱和或结构失真。

## 与其他生成模型

- GAN 依靠生成器与判别器对抗，采样快但训练不稳定。
- VAE 优化ELBO，潜空间连续，但结果可能偏模糊。
- Diffusion 训练稳定、质量高，但采样需要多步迭代。

> 扩散模型的本质，是把“生成”拆成一连串“去噪决策”。`
  },
  {
    id: "rag-systems",
    title: "RAG：让模型连接外部知识",
    category: "genai",
    date: "2026-11-29",
    updatedAt: "2026-12-01T11:15:00+08:00",
    readingTime: 10,
    summary: "检索增强生成的关键并不只是向量数据库，而是完整的信息召回与验证链路。",
    tags: ["RAG", "Embedding", "检索"],
    content: `## RAG 解决什么问题

大模型参数中的知识可能过时，也无法覆盖企业内部资料。RAG 在回答前先检索外部知识，把相关片段放入上下文，让生成基于可更新的证据。

## 基本流程

1. 文档解析与清洗；
2. 分块（Chunking）；
3. 向量化并建立索引；
4. 根据用户问题召回候选片段；
5. 重排与过滤；
6. 将证据与问题一起交给生成模型；
7. 输出答案并附带来源。

## 分块策略

固定长度分块简单，但容易切断语义。更好的方式是按标题、段落或逻辑结构切分，并允许相邻块重叠。每个块还需要保留标题、来源、时间等元数据。

## 混合检索

向量检索擅长语义近似，关键词检索擅长精确名称和编号。将 BM25 与向量召回结合，再进行 RRF 融合或 Cross-Encoder 重排，通常能显著提高稳定性。

## 常见失败点

- **召回缺失**：正确证据根本没有进入候选集。
- **上下文污染**：无关片段干扰模型判断。
- **分块破坏语义**：答案被切分到不同块中。
- **没有评测**：只凭几个演示问题判断系统效果。

> RAG 的瓶颈通常是检索质量，而不是生成模型的参数大小。

## 评测维度

至少需要分别测量：检索命中率、上下文相关性、答案忠实度、答案完整性和引用正确性。`
  },
  {
    id: "model-evaluation",
    title: "模型评估：选择正确的尺子",
    category: "project",
    date: "2026-11-11",
    updatedAt: "2026-11-27T13:40:00+08:00",
    readingTime: 7,
    summary: "从数据切分、指标选择到误差分析，建立可信的模型评估流程。",
    tags: ["评测", "指标", "误差分析"],
    content: `## 先定义“好”

评估不是训练结束后的附加步骤。开始建模前就应该明确：最终业务需要模型优化什么，哪类错误代价最高，什么分数可以接受。

## 分类任务指标

- **Accuracy**：类别平衡时直观，但容易被多数类掩盖问题。
- **Precision**：预测为正的样本中有多少是真的。
- **Recall**：真实正例中找回了多少。
- **F1**：Precision 与 Recall 的调和平均。
- **AUROC / AUPRC**：评估不同阈值下的排序能力。

<div class="formula">F1 = 2 × Precision × Recall / (Precision + Recall)</div>

## 数据切分

随机切分可能造成数据泄漏。时间相关任务应按时间切分；同一用户或同一文档的样本应尽量进入同一集合；超参数选择必须只使用训练集和验证集。

## 误差分析

不要只看整体均值。把错误样本按类别、长度、置信度、来源分组，判断错误是否集中出现。一个清晰的错误切片，往往比提升 0.1% 的总体分数更有价值。

## 离线与在线

离线指标衡量模型在固定数据上的表现，在线 A/B 测试衡量它是否真正改变用户行为。两者需要结合，不能用离线分数直接替代产品价值。

> 指标是工具，不是目标。先确认指标真的代表了你想优化的行为。`
  },
  {
    id: "ai-capstone",
    title: "课程项目复盘：构建 AI 知识助手",
    category: "project",
    date: "2026-12-05",
    updatedAt: "2026-12-05T21:05:00+08:00",
    readingTime: 12,
    summary: "从需求拆解到 RAG 服务上线，一次完整的 AI 应用工程实践记录。",
    tags: ["项目复盘", "AI 应用", "工程化"],
    content: `## 项目目标

构建一个面向课程资料的问答助手：用户可以用自然语言检索讲义、论文与课堂笔记，并得到带来源引用的回答。

## 架构

前端负责对话与文件管理，API 层处理鉴权和会话，检索服务负责文档解析、索引与重排，生成服务负责组织上下文并调用大模型。

\`\`\`text
Upload → Parse → Chunk → Embed → Index
Question → Rewrite → Retrieve → Rerank → Generate → Cite
\`\`\`

## 做得好的地方

1. 先建立 60 条高覆盖评测问题，再开始调优。
2. 检索和生成日志分开记录，方便定位问题。
3. 每个回答都保留来源块，支持点击回看原文。
4. 对无答案问题设置了拒答策略。

## 遇到的困难

最大问题不是模型生成，而是 PDF 解析质量。双栏论文的阅读顺序错误导致上下文断裂，后来改为版面分析后再分块。

另一个问题是评测标准模糊。团队最初只看“回答像不像”，后来拆成检索是否命中、答案是否忠实、引用是否准确三个独立维度。

## 下一步

- 增加按章节和文档类型的元数据过滤；
- 引入轻量重排模型；
- 支持多轮对话中的问题改写；
- 建立线上反馈进入评测集的闭环。

> 一个可用的 AI 产品，80% 的工作发生在模型之外：数据、检索、评测与产品交互。`
  }
];

const STORAGE_KEYS = {
  customNotes: "siyu-ai-custom-notes-v1",
  bookmarks: "siyu-ai-bookmarks-v1",
  completed: "siyu-ai-completed-v1",
  recent: "siyu-ai-recent-v1",
  theme: "siyu-ai-theme-v1"
};

const state = {
  notes: [],
  bookmarks: new Set(readStorage(STORAGE_KEYS.bookmarks, [])),
  completed: new Set(readStorage(STORAGE_KEYS.completed, [])),
  recent: readStorage(STORAGE_KEYS.recent, []),
  activeView: "all",
  activeCategory: "all",
  query: "",
  bookmarksOnly: false,
  sort: "updated",
  currentNoteId: null,
  toastTimer: null
};

const elements = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  cacheElements();
  loadNotes();
  restoreTheme();
  renderCourseNavigation();
  renderCategoryChips();
  populateCategorySelect();
  bindEvents();
  updateDashboard();
  renderNotes();
  renderWeekDots();
}

function cacheElements() {
  const ids = [
    "sidebar", "sidebarClose", "sidebarScrim", "menuBtn", "newNoteBtn", "allCount",
    "bookmarkCount", "courseCount", "courseList", "weekMinutes", "weekDots",
    "completionText", "completionBar", "currentView", "searchInput", "themeToggle",
    "githubLink", "continueBtn", "exploreBtn", "statNotes", "statMinutes", "statDone",
    "libraryTitle", "bookmarkFilter", "sortSelect", "categoryChips", "notesGrid",
    "emptyState", "emptyCreateBtn", "readerOverlay", "readerPanel", "readerCategory",
    "readerProgressText", "readerBookmark", "readerCloseTop", "readerProgressBar",
    "readerScroll", "readerNumber", "readerDate", "readerReadTime", "readerTitle",
    "readerSummary", "readerTags", "readerBody", "readerToc", "completeBtn",
    "completeLabel", "noteDialog", "noteForm", "noteTitleInput", "noteCategoryInput",
    "noteTimeInput", "noteSummaryInput", "noteContentInput", "cancelNoteBtn", "toast",
    "toastText"
  ];

  ids.forEach((id) => {
    elements[id] = document.getElementById(id);
  });
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setPrimaryView(button.dataset.view));
  });

  document.querySelectorAll("[data-close-reader]").forEach((button) => {
    button.addEventListener("click", closeReader);
  });

  elements.menuBtn.addEventListener("click", openSidebar);
  elements.sidebarClose.addEventListener("click", closeSidebar);
  elements.sidebarScrim.addEventListener("click", closeSidebar);
  elements.newNoteBtn.addEventListener("click", openNoteDialog);
  elements.emptyCreateBtn.addEventListener("click", openNoteDialog);
  elements.cancelNoteBtn.addEventListener("click", () => elements.noteDialog.close());
  elements.themeToggle.addEventListener("click", toggleTheme);
  elements.searchInput.addEventListener("input", handleSearch);
  elements.bookmarkFilter.addEventListener("click", toggleBookmarkFilter);
  elements.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderNotes();
  });
  elements.continueBtn.addEventListener("click", openContinueNote);
  elements.exploreBtn.addEventListener("click", () => {
    document.getElementById("library").scrollIntoView({ behavior: "smooth" });
  });
  elements.readerCloseTop.addEventListener("click", closeReader);
  elements.readerBookmark.addEventListener("click", () => toggleBookmark(state.currentNoteId));
  elements.completeBtn.addEventListener("click", () => toggleComplete(state.currentNoteId));
  elements.readerScroll.addEventListener("scroll", updateReadingProgress, { passive: true });
  elements.noteForm.addEventListener("submit", createNote);
  elements.searchInput.addEventListener("focus", () => {
    if (window.innerWidth <= 680) {
      elements.searchInput.closest(".search-box").classList.add("mobile-open");
    }
  });
  elements.searchInput.addEventListener("blur", () => {
    if (window.innerWidth <= 680 && !elements.searchInput.value) {
      setTimeout(() => elements.searchInput.closest(".search-box").classList.remove("mobile-open"), 120);
    }
  });

  document.addEventListener("keydown", handleKeyboard);
}

function handleKeyboard(event) {
  const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.searchInput.focus();
  }

  if (event.key === "Escape") {
    if (!elements.readerOverlay.hidden) closeReader();
    if (elements.noteDialog.open) elements.noteDialog.close();
    closeSidebar();
  }

  if (!isTyping && event.key.toLowerCase() === "n") {
    event.preventDefault();
    openNoteDialog();
  }
}

function loadNotes() {
  const customNotes = readStorage(STORAGE_KEYS.customNotes, []);
  state.notes = [...customNotes, ...DEFAULT_NOTES].filter((note, index, notes) => {
    return notes.findIndex((item) => item.id === note.id) === index;
  });
}

function renderCourseNavigation() {
  const counts = getCategoryCounts();
  elements.courseCount.textContent = `${COURSE_CATEGORIES.length} 门`;
  elements.courseList.innerHTML = COURSE_CATEGORIES.map((category) => `
    <button class="course-item ${state.activeCategory === category.id ? "active" : ""}" data-category-nav="${category.id}">
      <span class="course-dot" style="color:${category.color};background:${category.color}"></span>
      <span>${escapeHtml(category.name)}</span>
      <small>${counts[category.id] || 0}</small>
    </button>
  `).join("");

  elements.courseList.querySelectorAll("[data-category-nav]").forEach((button) => {
    button.addEventListener("click", () => selectCategory(button.dataset.categoryNav));
  });
}

function renderCategoryChips() {
  elements.categoryChips.innerHTML = [
    `<button class="category-chip active" data-category="all">全部</button>`,
    ...COURSE_CATEGORIES.map((category) => (
      `<button class="category-chip" data-category="${category.id}">${escapeHtml(category.name)}</button>`
    ))
  ].join("");

  elements.categoryChips.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => selectCategory(button.dataset.category));
  });
}

function populateCategorySelect() {
  elements.noteCategoryInput.innerHTML = COURSE_CATEGORIES.map((category) => (
    `<option value="${category.id}">${escapeHtml(category.name)}</option>`
  )).join("");
}

function selectCategory(categoryId) {
  state.activeCategory = categoryId;
  state.activeView = "all";
  state.bookmarksOnly = false;
  syncNavigation();
  renderCourseNavigation();
  renderNotes();
  closeSidebar();
  document.getElementById("library").scrollIntoView({ behavior: "smooth", block: "start" });
}

function setPrimaryView(view) {
  state.activeView = view;
  state.activeCategory = "all";
  state.bookmarksOnly = false;
  if (view === "recent") state.sort = "recentRead";
  syncNavigation();
  renderCourseNavigation();
  renderNotes();
  closeSidebar();
}

function syncNavigation() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.activeView && !state.bookmarksOnly);
  });

  elements.categoryChips.querySelectorAll("[data-category]").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === state.activeCategory);
  });

  elements.bookmarkFilter.classList.toggle("active", state.bookmarksOnly);
  elements.bookmarkFilter.setAttribute("aria-pressed", String(state.bookmarksOnly));

  const viewNames = {
    all: state.activeCategory === "all" ? "全部笔记" : categoryName(state.activeCategory),
    bookmarks: "我的收藏",
    recent: "最近阅读"
  };
  elements.currentView.textContent = state.bookmarksOnly ? "我的收藏" : (viewNames[state.activeView] || "全部笔记");

  if (state.bookmarksOnly) {
    elements.libraryTitle.textContent = "我的收藏";
  } else if (state.activeView === "recent") {
    elements.libraryTitle.textContent = "最近阅读";
  } else if (state.activeCategory !== "all") {
    elements.libraryTitle.textContent = categoryName(state.activeCategory);
  } else {
    elements.libraryTitle.textContent = "最近更新的笔记";
  }
}

function getVisibleNotes() {
  const normalizedQuery = state.query.trim().toLowerCase();
  let notes = [...state.notes];

  if (state.bookmarksOnly || state.activeView === "bookmarks") {
    notes = notes.filter((note) => state.bookmarks.has(note.id));
  }

  if (state.activeView === "recent") {
    notes = state.recent
      .map((id) => notes.find((note) => note.id === id))
      .filter(Boolean);
  }

  if (state.activeCategory !== "all") {
    notes = notes.filter((note) => note.category === state.activeCategory);
  }

  if (normalizedQuery) {
    notes = notes.filter((note) => {
      const haystack = [
        note.title,
        note.summary,
        note.content,
        categoryName(note.category),
        ...(note.tags || [])
      ].join(" ").toLowerCase();
      return normalizedQuery.split(/\s+/).every((token) => haystack.includes(token));
    });
  }

  if (state.sort === "title") {
    notes.sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
  } else if (state.sort === "reading") {
    notes.sort((a, b) => b.readingTime - a.readingTime);
  } else if (state.sort === "recentRead") {
    notes.sort((a, b) => state.recent.indexOf(a.id) - state.recent.indexOf(b.id));
  } else {
    notes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }

  return notes;
}

function renderNotes() {
  const notes = getVisibleNotes();
  elements.notesGrid.innerHTML = notes.map((note, index) => renderNoteCard(note, index)).join("");
  elements.emptyState.hidden = notes.length > 0;
  elements.notesGrid.hidden = notes.length === 0;

  elements.notesGrid.querySelectorAll(".note-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest(".card-bookmark")) return;
      openReader(card.dataset.noteId);
    });
  });

  elements.notesGrid.querySelectorAll(".card-bookmark").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleBookmark(button.dataset.noteId);
    });
  });

  elements.allCount.textContent = state.notes.length;
  elements.bookmarkCount.textContent = state.bookmarks.size;
  syncNavigation();
}

function renderNoteCard(note, index) {
  const category = getCategory(note.category);
  const isBookmarked = state.bookmarks.has(note.id);
  const isMastered = state.completed.has(note.id);
  const date = formatCardDate(note.date);
  const tags = (note.tags || []).slice(0, 3);

  return `
    <article class="note-card" data-note-id="${escapeHtml(note.id)}" tabindex="0"
      style="--card-accent:${category.color};--card-glow:${category.glow}">
      <div class="note-card-top">
        <span class="card-category"><i></i>${escapeHtml(category.name)}</span>
        <button class="card-bookmark ${isBookmarked ? "active" : ""}" data-note-id="${escapeHtml(note.id)}"
          aria-label="${isBookmarked ? "取消收藏" : "收藏"}：${escapeHtml(note.title)}">
          <svg><use href="#icon-bookmark"></use></svg>
        </button>
      </div>
      <h3>${highlight(escapeHtml(note.title), state.query)}</h3>
      <p>${highlight(escapeHtml(note.summary), state.query)}</p>
      <div class="card-tags">
        ${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div class="card-footer">
        <span>${isMastered ? `<span class="mastered-badge"><svg><use href="#icon-check"></use></svg></span>` : ""}${date} · ${note.readingTime} 分钟</span>
        <span class="card-open" aria-hidden="true"><svg><use href="#icon-arrow"></use></svg></span>
      </div>
    </article>
  `;
}

function openReader(noteId) {
  const note = state.notes.find((item) => item.id === noteId);
  if (!note) return;

  state.currentNoteId = noteId;
  state.recent = [noteId, ...state.recent.filter((id) => id !== noteId)].slice(0, 10);
  writeStorage(STORAGE_KEYS.recent, state.recent);

  const category = getCategory(note.category);
  elements.readerCategory.textContent = category.name;
  elements.readerNumber.textContent = `NOTE ${String(state.notes.indexOf(note) + 1).padStart(2, "0")}`;
  elements.readerDate.textContent = formatReaderDate(note.date);
  elements.readerReadTime.textContent = `${note.readingTime} 分钟阅读`;
  elements.readerTitle.textContent = note.title;
  elements.readerSummary.textContent = note.summary;
  elements.readerTags.innerHTML = (note.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  elements.readerBody.innerHTML = markdownToHtml(note.content);
  updateReaderBookmark();
  updateCompleteButton();
  renderReaderToc();

  elements.readerOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  elements.readerScroll.scrollTop = 0;
  elements.readerProgressBar.style.width = "0%";
  elements.readerProgressText.textContent = "0%";
  setTimeout(() => elements.readerCloseTop.focus(), 50);
  updateLibraryAfterRecent();
}

function closeReader() {
  if (elements.readerOverlay.hidden) return;
  elements.readerOverlay.hidden = true;
  document.body.style.overflow = "";
  state.currentNoteId = null;
  updateLibraryAfterRecent();
}

function renderReaderToc() {
  const headings = [...elements.readerBody.querySelectorAll("h2")];
  headings.forEach((heading, index) => {
    heading.id = `reader-heading-${index}`;
  });
  elements.readerToc.innerHTML = headings.map((heading, index) => (
    `<a href="#reader-heading-${index}" data-toc-index="${index}">${escapeHtml(heading.textContent)}</a>`
  )).join("");

  elements.readerToc.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const target = document.getElementById(link.getAttribute("href").slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function updateReadingProgress() {
  const scroll = elements.readerScroll;
  const maxScroll = scroll.scrollHeight - scroll.clientHeight;
  const progress = maxScroll > 0 ? Math.min(100, Math.round((scroll.scrollTop / maxScroll) * 100)) : 100;
  const roundedProgress = Math.max(progress, scroll.scrollTop > 30 ? 1 : 0);
  elements.readerProgressBar.style.width = `${roundedProgress}%`;
  elements.readerProgressText.textContent = `${roundedProgress}%`;

  const headings = [...elements.readerBody.querySelectorAll("h2")];
  let activeIndex = 0;
  headings.forEach((heading, index) => {
    if (heading.getBoundingClientRect().top < 130) activeIndex = index;
  });
  elements.readerToc.querySelectorAll("a").forEach((link, index) => {
    link.classList.toggle("active", index === activeIndex);
  });
}

function toggleBookmark(noteId) {
  if (!noteId) return;
  if (state.bookmarks.has(noteId)) {
    state.bookmarks.delete(noteId);
    showToast("已取消收藏");
  } else {
    state.bookmarks.add(noteId);
    showToast("已加入收藏");
  }
  persistSets();
  updateReaderBookmark();
  updateDashboard();
  renderNotes();
}

function updateReaderBookmark() {
  const active = state.currentNoteId && state.bookmarks.has(state.currentNoteId);
  elements.readerBookmark.classList.toggle("active", Boolean(active));
  elements.readerBookmark.setAttribute("aria-label", active ? "取消收藏笔记" : "收藏笔记");
}

function toggleComplete(noteId) {
  if (!noteId) return;
  if (state.completed.has(noteId)) {
    state.completed.delete(noteId);
    showToast("已取消掌握标记");
  } else {
    state.completed.add(noteId);
    showToast("太棒了，又掌握了一篇");
  }
  persistSets();
  updateCompleteButton();
  updateDashboard();
  renderNotes();
}

function updateCompleteButton() {
  const completed = state.currentNoteId && state.completed.has(state.currentNoteId);
  elements.completeBtn.classList.toggle("completed", Boolean(completed));
  elements.completeLabel.textContent = completed ? "已标记为掌握" : "标记为已掌握";
}

function updateDashboard() {
  const total = state.notes.length;
  const completed = state.completed.size;
  const progress = total ? Math.round((completed / total) * 100) : 0;
  const weekMinutes = Math.min(999, 132 + state.recent.length * 12 + completed * 8);

  elements.allCount.textContent = total;
  elements.bookmarkCount.textContent = state.bookmarks.size;
  elements.statNotes.textContent = String(total).padStart(2, "0");
  elements.statMinutes.textContent = String(weekMinutes).padStart(2, "0");
  elements.statDone.textContent = String(completed).padStart(2, "0");
  elements.weekMinutes.textContent = `${weekMinutes} min`;
  elements.completionText.textContent = `${progress}%`;
  elements.completionBar.style.width = `${progress}%`;
}

function renderWeekDots() {
  const days = ["一", "二", "三", "四", "五", "六", "日"];
  const today = new Date().getDay() || 7;
  elements.weekDots.innerHTML = days.map((day, index) => {
    const dayNumber = index + 1;
    const done = dayNumber <= today;
    return `<span class="week-dot ${done ? "done" : ""} ${dayNumber === today ? "today" : ""}">
      <i></i><span>${day}</span>
    </span>`;
  }).join("");
}

function updateLibraryAfterRecent() {
  elements.bookmarkCount.textContent = state.bookmarks.size;
  if (state.activeView === "recent") renderNotes();
}

function handleSearch(event) {
  state.query = event.target.value;
  if (state.query.trim()) {
    state.activeView = "all";
    state.activeCategory = "all";
  }
  renderNotes();
}

function toggleBookmarkFilter() {
  state.bookmarksOnly = !state.bookmarksOnly;
  state.activeView = "all";
  state.activeCategory = "all";
  renderNotes();
}

function openContinueNote() {
  if (state.recent.length) {
    openReader(state.recent[0]);
    return;
  }
  const latest = [...state.notes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0];
  openReader(latest.id);
}

function openNoteDialog() {
  elements.noteForm.reset();
  elements.noteTimeInput.value = "5";
  elements.noteDialog.showModal();
  setTimeout(() => elements.noteTitleInput.focus(), 80);
  closeSidebar();
}

function createNote(event) {
  event.preventDefault();
  const title = elements.noteTitleInput.value.trim();
  if (!title) {
    elements.noteTitleInput.focus();
    return;
  }

  const now = new Date();
  const note = {
    id: `custom-${Date.now()}`,
    title,
    category: elements.noteCategoryInput.value,
    date: formatIsoDate(now),
    updatedAt: now.toISOString(),
    readingTime: Number(elements.noteTimeInput.value) || 5,
    summary: elements.noteSummaryInput.value.trim() || "这是一篇由你创建的知识笔记。",
    tags: ["我的笔记", categoryName(elements.noteCategoryInput.value)],
    content: elements.noteContentInput.value.trim() || `## ${title}\n\n开始补充你的理解与思考。`
  };

  const customNotes = readStorage(STORAGE_KEYS.customNotes, []);
  writeStorage(STORAGE_KEYS.customNotes, [note, ...customNotes]);
  state.notes.unshift(note);
  elements.noteDialog.close();
  elements.noteForm.reset();
  updateDashboard();
  renderCourseNavigation();
  renderNotes();
  showToast("新笔记已保存在本机");
  setTimeout(() => openReader(note.id), 160);
}

function showToast(message) {
  elements.toastText.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  writeStorage(STORAGE_KEYS.theme, nextTheme);
}

function restoreTheme() {
  const stored = readStorage(STORAGE_KEYS.theme, null);
  const preferred = stored || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  document.documentElement.dataset.theme = preferred;
}

function openSidebar() {
  elements.sidebar.classList.add("open");
  elements.sidebarScrim.classList.add("show");
}

function closeSidebar() {
  elements.sidebar.classList.remove("open");
  elements.sidebarScrim.classList.remove("show");
}

function markdownToHtml(markdown) {
  const source = String(markdown || "").replace(/\r\n/g, "\n").trim();
  if (!source) return "<p>这篇笔记还没有正文。</p>";

  const codeBlocks = [];
  let working = source.replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const token = `@@CODEBLOCK${codeBlocks.length}@@`;
    codeBlocks.push(`<pre><code>${escapeHtml(code)}</code></pre>`);
    return token;
  });

  working = escapeHtml(working);
  const lines = working.split("\n");
  const output = [];
  let inList = null;
  let paragraph = [];

  function flushParagraph() {
    if (paragraph.length) {
      output.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  }

  function closeList() {
    if (inList) {
      output.push(`</${inList}>`);
      inList = null;
    }
  }

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (/^@@CODEBLOCK\d+@@$/.test(line)) {
      flushParagraph();
      closeList();
      output.push(line);
      return;
    }

    if (!line) {
      flushParagraph();
      closeList();
      return;
    }

    if (/^#{1,3}\s/.test(line)) {
      flushParagraph();
      closeList();
      const level = line.match(/^#+/)[0].length;
      const text = line.replace(/^#+\s+/, "");
      output.push(`<h${level}>${inlineMarkdown(text)}</h${level}>`);
      return;
    }

    if (/^>\s/.test(line)) {
      flushParagraph();
      closeList();
      output.push(`<blockquote><p>${inlineMarkdown(line.replace(/^>\s*/, ""))}</p></blockquote>`);
      return;
    }

    if (/^[-*]\s/.test(line)) {
      flushParagraph();
      if (inList !== "ul") {
        closeList();
        output.push("<ul>");
        inList = "ul";
      }
      output.push(`<li>${inlineMarkdown(line.replace(/^[-*]\s+/, ""))}</li>`);
      return;
    }

    if (/^\d+\.\s/.test(line)) {
      flushParagraph();
      if (inList !== "ol") {
        closeList();
        output.push("<ol>");
        inList = "ol";
      }
      output.push(`<li>${inlineMarkdown(line.replace(/^\d+\.\s+/, ""))}</li>`);
      return;
    }

    if (/^---+$/.test(line)) {
      flushParagraph();
      closeList();
      output.push("<hr>");
      return;
    }

    paragraph.push(line);
  });

  flushParagraph();
  closeList();

  let html = output.join("\n");
  if (working.includes("| ---")) {
    html = parseTables(html);
  }
  codeBlocks.forEach((block, index) => {
    html = html.replace(`@@CODEBLOCK${index}@@`, block);
  });
  html = html.replace(/<p>(&lt;div class="formula"&gt;[\s\S]*?&lt;\/div&gt;)<\/p>/g, (_, formula) => {
    return formula
      .replace("&lt;div class=&quot;formula&quot;&gt;", '<div class="formula">')
      .replace("&lt;/div&gt;", "</div>");
  });
  return html;
}

function parseTables(html) {
  const lines = html.split("\n");
  const output = [];
  let i = 0;

  while (i < lines.length) {
    if (lines[i].startsWith("<p>|") && lines[i + 1] && lines[i + 1].includes("| ---")) {
      const headerLine = lines[i].replace(/^<p>|<\/p>$/g, "");
      const headerCells = splitTableRow(headerLine);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].startsWith("<p>|")) {
        rows.push(splitTableRow(lines[i].replace(/^<p>|<\/p>$/g, "")));
        i += 1;
      }
      output.push(`<table><thead><tr>${headerCells.map((cell) => `<th>${cell}</th>`).join("")}</tr></thead><tbody>`);
      rows.forEach((row) => {
        output.push(`<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`);
      });
      output.push("</tbody></table>");
    } else {
      output.push(lines[i]);
      i += 1;
    }
  }
  return output.join("\n");
}

function splitTableRow(line) {
  return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

function inlineMarkdown(text) {
  return text
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}

function highlight(value, query) {
  if (!query || !query.trim()) return value;
  const tokens = query.trim().split(/\s+/).filter(Boolean).map(escapeRegExp);
  if (!tokens.length) return value;
  return value.replace(new RegExp(`(${tokens.join("|")})`, "gi"), "<mark>$1</mark>");
}

function getCategoryCounts() {
  return state.notes.reduce((counts, note) => {
    counts[note.category] = (counts[note.category] || 0) + 1;
    return counts;
  }, {});
}

function getCategory(id) {
  return COURSE_CATEGORIES.find((category) => category.id === id) || COURSE_CATEGORIES[0];
}

function categoryName(id) {
  return getCategory(id).name;
}

function formatCardDate(date) {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  return `${month}.${day}`;
}

function formatReaderDate(date) {
  if (!date) return "";
  return date.replaceAll("-", ".");
}

function formatIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function persistSets() {
  writeStorage(STORAGE_KEYS.bookmarks, [...state.bookmarks]);
  writeStorage(STORAGE_KEYS.completed, [...state.completed]);
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The site remains usable when local storage is unavailable.
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
