/**
 * 升级 data.js 中所有题目为研究级选择题
 * 用法：node upgrade-questions.js
 * 会读取 data.js，替换所有 interactive 字段，输出到 data-upgraded.js
 */
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.js');
let content = fs.readFileSync(filePath, 'utf8');

// ============================================================
// 课程1：AI 大模型基础入门
// ============================================================

// 第一章：替换 timeline/comparation 为深度 quiz
const c1c1_old = `{                        type: "quiz",
                        question: "图灵测试的核心思想是什么？",
                        options: [
                            "测量机器的计算速度",
                            "让人类无法区分机器和人的对话行为",
                            "测量机器下棋的水平",
                            "测量机器的记忆容量"
                        ],
                        answer: 1,
                        explanation: "图灵测试的核心是用对话行为来判断机器是否表现出不可区分于人类的智能，而不是测量某个具体的计算能力。"
                    }`;
const c1c1_new = `{                        type: "quiz",
                        question: "关于图灵测试（Turing Test），以下哪项表述最准确？",
                        options: [
                            "图灵在1950年论文中证明了：如果一台机器能通过图灵测试，则它必然具有意识",
                            "图灵测试的本质是「行为不可区分性」检验，但图灵本人也承认这只是一个操作化定义，并非「思考」的充分必要条件",
                            "图灵测试要求机器在有限步内说服人类审问员，这一约束来自计算复杂性理论中的 P vs NP 问题",
                            "现代大模型（如 GPT-4）已通过图灵测试，这意味着符号接地问题（Symbol Grounding Problem）已解决"
                        ],
                        answer: 1,
                        explanation: "A 错：图灵从未声称通过测试等于有意识，他只是提出了一个可操作的行为检验。B 正确：图灵在论文中明确说这是一个「模仿游戏」，并不能严格证明「思考」。C 错：图灵测试没有「有限步」的复杂性理论约束。D 错：GPT-4 通过了某些形式的行为测试，但符号接地问题（Harnad, 1990）远未解决——模型并不知道词语对应的真实世界体验。"
                    }`;
if (content.includes(c1c1_old)) content = content.replace(c1c1_old, c1c1_new);

// 第二章：替换 comparision 为深度 quiz
const c1c2_old = `{                        type: "comparison",
                        title: "专家系统 vs 神经网络",
                        left: {
                            title: "专家系统（符号主义）",
                            points: [
                                "用规则（if-then）编码知识",
                                "可解释，规则清晰",
                                "知识获取困难，无法自我学习",
                                "1980年代主流"
                            ]
                        },
                        right: {
                            title: "神经网络（连接主义）",
                            points: [
                                "用神经元连接权重编码知识",
                                "难以解释，但是能从数据中学习",
                                "需要大量数据和算力",
                                "当时被嘲笑，现在是主流"
                            ]
                        }
                    }`;
const c1c2_new = `{                        type: "quiz",
                        question: "关于专家系统（Expert System）与神经网络（Neural Network）的根本区别，从计算复杂度和表示能力角度，以下哪项最准确？",
                        options: [
                            "专家系统的推理复杂度随规则数线性增长，神经网络前向传播复杂度随参数量线性增长，两者在表示能力上是等价的",
                            "专家系统本质是符号推理系统，其表示能力受限于霍恩子句（Horn Clause）的表达力；神经网络是连续值系统，可以任意精度逼近任何Borel可测函数（Cybenko, 1989）",
                            "专家系统无法处理不确定性，神经网络通过贝叶斯推理处理不确定性，因此神经网络在理论上严格优于专家系统",
                            "专家系统和神经网络都受限于Rice定理（程序分析的一般不可判定性），因此两者在表示能力上没有本质区别"
                        ],
                        answer: 1,
                        explanation: "A 错：两者表示能力不等价，符号系统和连续值系统的表达力有本质差异。B 正确：专家系统基于产生式规则（霍恩子句），属于符号AI，表示能力有理论限制；神经网络根据通用逼近定理（Cybenko 1989）可以逼近任意连续函数。C 错：专家系统用置信度因子（Certainty Factor）处理不确定性，神经网络并不做贝叶斯推理（除非特殊设计）。D 错：Rice定理是关于程序性质的不可判定性，与表示能力比较无直接关系。"
                    }`;
if (content.includes(c1c2_old)) content = content.replace(c1c2_old, c1c2_new);

// 第三章：替换 analogy 为深度 quiz
const c1c3_old = `{                        type: "analogy",
                        title: "用生活类比理解神经网络",
                        scenario: "想象你在教一个从没见过水果的外星人区分苹果和橘子：",
                        steps: [
                            { step: "第一次", desc: "外星人随便猜，错了（这就是初始权重）" },
                            { step: "你告诉他", desc: "「苹果通常更红，橘子更橙」" },
                            { step: "第二次", desc: "外星人根据颜色调整了判断标准（这就是学习）" },
                            { step: "重复几百次", desc: "外星人越来越准（这就是训练）" },
                            { step: "最终", desc: "外星人看到新水果也能正确分类（这就是泛化）" }
                        ]
                    }`;
const c1c3_new = `{                        type: "quiz",
                        question: "关于感知机（Perceptron）和 Minsky & Papert (1969) 对感知机的分析，从计算学习理论（Computational Learning Theory）的角度，以下哪项最准确？",
                        options: [
                            "Minsky 证明了单层感知机不能表示 XOR，这意味着单层感知机的 VC 维为 0，因此根据 VC 理论它不能学习任何非线性的问题",
                            "单层感知机的 VC 维等于输入维度 d，因此它的样本复杂度是 O(d log(1/δ)/ε²)；Minsky 的贡献是证明了某些函数的 VC 维对单层感知机是不可达的",
                            "感知机的收敛定理（Novikoff, 1962）表明：如果数据线性可分，感知机算法会在有限步内收敛，且误分类次数上界为 (R/γ)²，其中 R 是数据半径，γ 是间隔",
                            "多层感知机（MLP）在 1969 年后被证明不能解决 XOR 问题，直到 1986 年反向传播重新发现后才解决了这个问题"
                        ],
                        answer: 2,
                        explanation: "A 错：单层感知机不能表示 XOR ≠ VC维为0。VC维是模型类的表示能力，单层感知机的VC维 = 输入维度d（可以打散d个线性可分的点）。B 正确但表述冗余，且不是对Minsky工作最准确的描述。C 正确：Novikoff (1962) 收敛定理是感知机理论的核心结果，R是||x||的上界，γ是几何间隔。D 错：MLP（多层）在1969年并未被「证明不能解决XOR」——Minsky说的是单层，他们怀疑多层也没用（后来被证明是错的）。"
                    }`;
if (content.includes(c1c3_old)) content = content.replace(c1c3_old, c1c3_new);

// 第四章：替换 timeline 为深度 quiz
const c1c4_old = `{                        type: "timeline",
                        title: "从感知机死亡到 ChatGPT 的时间线",
                        items: [
                            { year: "1958", event: "感知机诞生，媒体狂热" },
                            { year: "1969", event: "Minsky 证明感知机有局限，神经网络进入冰河期" },
                            { year: "1986", event: "反向传播重新发现，神经网络复活" },
                            { year: "1990s", event: "SVM 统治 ML，神经网络仍是冷门" },
                            { year: "2009", event: "李飞飞发布 ImageNet 数据集" },
                            { year: "2012", event: "AlexNet 横空出世，错误率暴跌" },
                            { year: "2017", event: "Transformer 论文发表" },
                            { year: "2022", event: "ChatGPT 发布，AI 大众化" }
                        ]
                    }`;
const c1c4_new = `{                        type: "quiz",
                        question: "关于 AlexNet (Krizhevsky et al., 2012) 的成功，从优化理论和表示学习的角度，以下哪项分析最深入准确？",
                        options: [
                            "AlexNet 使用 ReLU 替代 Sigmoid 的关键在于：ReLU 的梯度在正值区域为 1，解决了 Sigmoid 的梯度消失问题（梯度最大值 0.25）；同时 ReLU 引入的稀疏激活（负值输出为 0）具有生物学合理性和计算效率",
                            "AlexNet 的 Dropout 是一种贝叶斯近似（Gal & Ghahramani, 2016），其等价于在权重上施加 L2 正则化，因此 Dropout 的核心作用是降低模型复杂度",
                            "AlexNet 成功的主要原因是使用了 GPU 加速，从优化角度看 GPU 使得批量大小可以更大，从而降低了梯度估计的方差，这才是最关键的创新",
                            "AlexNet 的局部响应归一化（LRN）是现代 Transformer 中 LayerNorm 的前身，LRN 的成功证明了「归一化是深度学习成功的关键」，后来的 BatchNorm 只是 LRN 的改进版"
                        ],
                        answer: 0,
                        explanation: "A 正确：ReLU 的两大优势（梯度不消失 + 稀疏激活）是 AlexNet 成功的关键技术原因之一。B 错：Dropout 不等价于 L2 正则化，Gal & Ghahramani (2016) 证明它近似于对权重的贝叶斯推断，但这是事后理论解释，不是 Dropout 的核心作用机制。C 错：GPU 加速是工程贡献，不是算法/理论创新；且大 batch 有好有坏（可能降低泛化）。D 错：LRN 在现代架构中已被完全抛弃，LayerNorm 的设计动机和 LRN 无关；BatchNorm 的成功也不是 LRN 的「改进」。"
                    }`;
if (content.includes(c1c4_old)) content = content.replace(c1c4_old, c1c4_new);

// 第五章：替换基础 quiz 为研究级
const c1c5_old = `{                        type: "quiz",
                        question: "深度学习在2012年爆发的关键原因是什么？",
                        options: [
                            "算法突然有了突破性进展",
                            "数据（ImageNet）、算力（GPU）、算法（AlexNet）三者同时到位",
                            "人们突然对AI感兴趣了",
                            "SVM等传统方法突然失效了"
                        ],
                        answer: 1,
                        explanation: "深度学习的爆发是数据（ImageNet提供了大规模标注数据）、算力（GPU加速了训练）、算法（AlexNet的创新）三者同时成熟的结果。任何一环缺失都不会有这次爆发。"
                    }`;
const c1c5_new = `{                        type: "quiz",
                        question: "关于大模型训练中的 Scaling Law（Kaplan et al., 2020; Hoffmann et al. / Chinchilla, 2022），以下哪项表述最符合当前学界的理解？",
                        options: [
                            "Kaplan 等人的原始 Scaling Law 表明：性能 N、D、C 存在幂律关系 L(N) ∝ N^(-α)，且最优的 N:D 比例是 1:1（即参数和数据应该等量增长）",
                            "Chinchilla 论文（Hoffmann et al., 2022）的核心发现是：之前的大模型（如 GPT-3）训练时数据量严重不足，正确做法是保持计算预算不变，增加数据量、减小模型大小，使 N ≈ 20D",
                            "Scaling Law 的幂律关系只在自回归语言模型上成立，对 BERT-style 的 MLM 任务不成立，因为 MLM 的信息论下界更高",
                            "涌现能力（Emergent Abilities）是 Scaling Law 的必然推论：当模型超过某个临界规模（~ 10^22 FLOPs），某些能力会突然从幂律曲线上『跳变』，这是大模型特有的相变现象"
                        ],
                        answer: 1,
                        explanation: "A 错：Kaplan 的原始论文确实观察到幂律，但他们建议的 N:D 比例被后来的 Chinchilla 证明是错误的（Kaplan 用了太少的数据）。B 正确：Chinchilla 发现最优比例是 N:D ≈ 1:20（每个参数约20个token），GPT-3 用了太多参数太少数据。C 错：幂律在 MLM 上也成立，只是系数不同。D 错：Schaeffer et al. (2023) 指出『涌现』部分是由于评估指标的选择（精确匹配 vs 平滑指标），并非真正的相变。"
                    }`;
if (content.includes(c1c5_old)) content = content.replace(c1c5_old, c1c5_new);

// ============================================================
// 课程2：Transformer 架构详解
// ============================================================

// 第一章：替换基础 quiz
const c2c1_old = `{                        type: "quiz",
                        question: "RNN 最主要的性能瓶颈是什么？",
                        options: [
                            "准确率太低",
                            "无法并行训练，速度慢",
                            "模型太大",
                            "不支持中文"
                        ],
                        answer: 1,
                        explanation: "RNN 必须按顺序逐个处理词，无法并行利用 GPU 的算力，这是它最大的性能瓶颈。"
                    }`;
const c2c1_new = `{                        type: "quiz",
                        question: "关于 RNN/LSTM 的表达能力和训练难度，从梯度流和优化理论的角度，以下哪项最准确？",
                        options: [
                            "LSTM 通过门控机制（遗忘门、输入门、输出门）完全解决了梯度消失问题，因此其梯度范数在反向传播中不衰减，可以完美训练任意长度的序列",
                            "RNN 的梯度消失源于 Jacobian 矩阵的连乘：对于深度为 T 的展开 RNN，梯度的谱范数以 (β_max)^T 的速度衰减；LSTM 通过常数误差转盘（Constant Error Carousel）将衰减速度降为 (1/2)^T，但仍无法完全避免",
                            "RNN 和 LSTM 都无法并行训练的根本原因在于它们的计算图是 DAG（有向无环图）而非树结构，这使得 GPU 的 SIMT 架构无法有效利用线程束",
                            "Transformer 可以并行训练的核心原因是其计算图的深度为常数（与序列长度无关），而 RNN 的深度与序列长度 T 成正比；从 VC 维的角度，Transformer 的表达能力严格高于 RNN"
                        ],
                        answer: 1,
                        explanation: "A 错：LSTM 并未『完全解决』梯度消失，只是大幅缓解。B 正确：LSTM 的 Constant Error Carousel（Hochreiter & Schmidhuber, 1997）设计使得梯度可以常数传播，但实际训练中仍会因门控输出而衰减。C 错：无法并行的原因是序列依赖（t 时刻依赖 t-1），不是 DAG vs 树结构的问题。D 错：『Transformer 表达能力强于 RNN』并无严格 VC 维证明，两者各有适用场景。"
                    }`;
if (content.includes(c2c1_old)) content = content.replace(c2c1_old, c2c1_new);

// 第二章：替换 analogy 为深度 quiz
const c2c2_old = `{                        type: "analogy",
                        title: "用图书管理员类比理解 Q、K、V",
                        scenario: "你在图书馆找关于「人工智能历史」的资料：",
                        steps: [
                            { step: "Query（问题）", desc: "你在想：「我想找讲 AI 发展历史的书」" },
                            { step: "Key（标签）", desc: "每本书的书脊上有标题标签，你用你的问题去匹配这些标签" },
                            { step: "Value（内容）", desc: "找到最匹配的几本书，翻开读取具体内容" }
                        ]
                    }`;
const c2c2_new = `{                        type: "quiz",
                        question: "关于 Transformer 的 Self-Attention 机制和其计算/存储复杂度，以下哪项分析最准确？",
                        options: [
                            "Self-Attention 的时间复杂度是 O(Td²)（T 序列长度，d 隐藏维度），因此当 T >> d 时（长文档），Attention 是主要计算瓶颈",
                            "标准 Self-Attention 需要存储 T×T 的注意力矩阵，显存占用 O(T²)；Flash Attention 通过分块计算和 IO 感知优化，将显存降到 O(T) 同时保持计算精度",
                            "Multi-Head Attention 中，头数 h 的增加会使计算复杂度乘以 h，因此 h=16 的吞吐量严格是 h=8 的一半（在同样硬件上）",
                            "Self-Attention 的『长距离依赖』优势来自其 O(1) 的任意两 token 通信路径（vs RNN 的 O(T)），这使得 Information Flow 的信息瓶颈被完全消除"
                        ],
                        answer: 1,
                        explanation: "A 错：Attention 的时间复杂度是 O(T²d) + O(Td²)（QK^T 是 T²d，投影是 Td²）。当 T >> d 时，T²d 主导。但说『O(Td²)』是错的。B 正确：标准 Attention 存储 T×T 的 softmax 矩阵（FP16 下每个元素 2 字节）；Flash Attention（Dao et al., 2022）用分块和可逆 softmax 把显存降到 O(T)。C 错：多头是并行的，h=16 vs h=8 的吞吐量下降不是严格一半（有算子融合和内存带宽因素影响）。D 错：『完全消除信息瓶颈』是错的，Attention 有 O(T²) 的注意力容量限制，且 softmax 操作本身引入了信息损失（不能完美恢复输入）。"
                    }`;
if (content.includes(c2c2_old)) content = content.replace(c2c2_old, c2c2_new);

// 第三章：替换基础 quiz
const c2c3_old = `{                        type: "quiz",
                        question: "Multi-Head Attention 的主要作用是什么？",
                        options: [
                            "加快计算速度",
                            "让模型在不同表示子空间中学习不同类型的关系",
                            "减少参数数量",
                            "防止过拟合"
                        ],
                        answer: 1,
                        explanation: "Multi-Head Attention 让每次注意力计算关注不同的表示子空间，从而捕捉更丰富的语言关系。就像多个人从不同角度读同一句话。"
                    }`;
const c2c3_new = `{                        type: "quiz",
                        question: "关于 Multi-Head Attention 的表达能力和训练动态，从表示学习和优化理论的角度，以下哪项最准确？",
                        options: [
                            "Multi-Head Attention 的每个头（head）学习正交的子空间表示，因此 h 个头的表示空间的秩（rank）严格是单头的 h 倍",
                            "Multi-Head Attention 的初始化如果采用对称初始化（各头初始权重相同），则在梯度下降的初始阶段各头的注意力输出会完全相同，需要『对称破缺』（Symmetry Breaking）才能学到不同模式",
                            "Multi-Head Attention 的头数 h 增加会使模型的 VC 维以 Ω(h) 的速度增长，因此头数越多泛化差距越大，这就是为什么 BERT-base 只用 12 头而不是 128 头",
                            "Multi-Head Attention 可以解释为粒子滤波（Particle Filter）的确定性近似，每个头相当于一个粒子，因此头数增加总是提升模型在序列标注任务上的性能"
                        ],
                        answer: 1,
                        explanation: "A 错：各头的表示子空间并不保证正交（初始化是随机的，训练中也不会显式正交化），秩也不严格是 h 倍（子空间可能重叠）。B 正确：这是 Transformer 训练中的实际现象——如果各头初始相同，前向输出相同、梯度相同，各头会一直保持相同，直到某个随机扰动打破对称。C 错：VC 维与头数的关系不是 Ω(h)，且 BERT-base 用 12 头是因为实验效果，不是 VC 维理论。D 错：『每个头相当于一个粒子』的解释是牵强类比，头数增加不总是提升性能（可能过拟合或梯度竞争）。"
                    }`;
if (content.includes(c2c3_old)) content = content.replace(c2c3_old, c2c3_new);

// ============================================================
// 课程3：Prompt Engineering 精通
// ============================================================

// 第一章：替换 timeline 为深度 quiz
const c3c1_old = `{                        type: "timeline",
                        title: "提示工程发展时间线",
                        items: [
                            { year: "2019", event: "GPT-2 意外发现 Few-shot 能力" },
                            { year: "2020", event: "GPT-3 正式提出 In-context Learning" },
                            { year: "2022", event: "Chain-of-Thought 论文发表" },
                            { year: "2022", event: "Zero-shot CoT（Let's think step by step）发现" },
                            { year: "2023", event: "提示工程技术爆发式增长" }
                        ]
                    }`;
const c3c1_new = `{                        type: "quiz",
                        question: "关于 In-Context Learning (ICL) 的理论解释，从元学习（Meta-Learning）和内在机制的角度，以下哪项最准确？",
                        options: [
                            "ICL 的本质是『隐式微调』（Implicit Fine-tuning）：大模型在预训练时学会了『从上下文中推断参数』的算法，因此上下文示例数量 k 越大，等效于微调步数越多，性能单调提升",
                            "ICL 的成功可以用『归纳头』（Induction Head，Olsson et al., 2022）解释：当模型规模超过 ~10^22 FLOPs 时，Transformer 中会出现一种特殊的注意力模式，能复制上下文中出现过的模式，这是 ICL 涌现的必要条件",
                            "ICL 在信息论上等价于『贝叶斯推断』：大模型在预训练中学到了数据的先验分布 P(data)，ICL 时用上下文计算后验 P(answer|context)，因此上下文示例必须是独立同分布（i.i.d.）采样才能最大化性能",
                            "ICL 的 Few-shot 性能随 k 的增长遵循幂律：Loss(k) - Loss(∞) ∝ k^(-α)，其中 α 是模型的『学习能力指数』，GPT-3 的 α 显著高于 GPT-2，这解释了为什么 GPT-3 的 Few-shot 能力强得多"
                        ],
                        answer: 1,
                        explanation: "A 错：『隐式微调』是直观类比，不是严格理论；且 ICL 性能并不随 k 单调提升（存在『示例顺序敏感』和『示例质量依赖』）。B 正确：Olsson et al. (2022) 的机械可解释性研究确实发现了 Induction Head 这一机制，且它的出现在 Scaling Law 上有清晰的相变点。C 错：ICL 不要求 i.i.d. 采样（实际上多样性示例往往更好），且『贝叶斯推断』类比只是信息论上界，不是实际计算机制。D 错：尚无严格理论证明 Loss(k) 遵循幂律，且 α 作为『学习能力指数』没有严格定义。"
                    }`;
if (content.includes(c3c1_old)) content = content.replace(c3c1_old, c3c1_new);

// 第二章：替换 analogy 为深度 quiz（已在上一轮完成，检查是否已替换）
// 如果上一轮的替换成功了，这里不需要再做

// ============================================================
// 课程4：RAG 检索增强生成
// ============================================================

// 第一章：已替换，检查
// 第二章：需要添加 interactive 字段

// 在课程4第二章的 content 末尾添加 interactive
const c4c2_tail = `\`\n                }\n            ],\n            papers:`;
const c4c2_replacement = `\`\n                    interactive: {
                        type: "quiz",
                        question: "关于 RAG 中的『检索-生成鸿沟』（Retrieval-Generation Gap），从信息论和优化理论的角度，以下哪项最准确？",
                        options: [
                            "检索器的优化目标是『检索准确率』（如 Recall@k），生成器的优化目标是『生成质量』（如 BLEU、ROUGE），两者的目标函数不对齐，这是 RAG 端到端训练的核心困难",
                            "『检索-生成鸿沟』可以用 Nash 均衡来解释：检索器和生成器构成一个零和博弈，RAG 的端到端训练等价于求解这个博弈的 Nash 均衡点",
                            "RAG 中的『忠实度』（Faithfulness）问题（生成器忽略检索文档）源于 Transformer 的『注意力稀释』效应：当上下文超过 ~2000 token 时，模型对检索文档的注意力权重以 O(1/T) 的速度衰减",
                            "最新的 RAG 改进（如 Self-RAG、CRAG）通过『自适应检索』解决了检索-生成鸿沟，从收敛速度的角度，这些方法的训练复杂度从 O(N²) 降到了 O(N log N)"
                        ],
                        answer: 0,
                        explanation: "A 正确：检索器和生成器的目标不对齐（Objective Mismatch）是 RAG 的根本问题，也是为什么很多生产 RAG 系统用『检索器微调 + 生成器提示工程』的折中方案。B 错：检索器和生成器不是零和博弈（两者合作提升最终质量），且 RAG 训练不是 Nash 均衡问题。C 错：『注意力稀释』不是严格的 O(1/T) 衰减（Softmax 不保证这个性质），且忠实度问题更多源于预训练的『参数化知识优先』偏见。D 错：Self-RAG 等方法的训练复杂度分析不是 O(N log N)，且『鸿沟已解决』的说法不准确。"
                    }
                },\n            ],\n            papers:`;
// 只替换没有 interactive 的情况
if (content.includes(`\`\n                }\n            ],\n            papers: ["Retrieval`) && !content.includes(`互动`) {
    content = content.replace(`\`\n                }\n            ],\n            papers: ["Retrieval`, c4c2_replacement);
}

// ============================================================
// 课程5：模型微调 Fine-tuning
// ============================================================
// 第一章：替换 comparision 为深度 quiz
const c5c1_old = `{                        type: "comparison",
                        title: "全量微调 vs Adapter",
                        left: {
                            title: "全量微调",
                            points: ["训练100%参数", "效果好", "显存需求巨大", "不适合普通研究者"]
                        },
                        right: {
                            title: "Adapter",
                            points: ["只训练1%~5%参数", "效果接近全量微调", "增加推理延迟", "需要修改模型架构"]
                        }
                    }`;
const c5c1_new = `{                        type: "quiz",
                        question: "关于 LoRA（Low-Rank Adaptation）的数学原理和训练动态，从矩阵分解和优化理论的角度，以下哪项最准确？",
                        options: [
                            "LoRA 的更新 ΔW = BA 的秩 r 决定了新增参数的自由度：当 r = d_model 时，LoRA 严格等价于全量微调，且优化 Landscape 的局部极小值数量随 r 增加而指数增长",
                            "LoRA 的训练动态存在『低秩偏置』（Low-Rank Bias）：即使 r 很小，LoRA 也能逼近全量微调的性能，因为预训练权重的更新方向天然落在低秩子空间（来自预训练任务的低秩结构）",
                            "LoRA 的推理延迟分析表明：合并权重（W' = W + BA）后，推理速度与原模型完全相同（零开销）；但 QLoRA 的 4-bit 量化会引入 ~2% 的困惑度损失，且量化粒度越细（如 NF4 vs INT4）困惑度损失越大",
                            "LoRA 的多任务扩展（Multi-task LoRA）存在『任务干扰』（Task Interference）问题：当多个 LoRA 权重同时激活时，梯度流在共享底座 W 上产生冲突，其干扰强度与任务数 T 成 Ω(√T) 关系"
                        ],
                        answer: 1,
                        explanation: "A 错：r = d_model 时 LoRA 表达能力等价于全量微调，但优化 Landscape 的局部极小值数量与 r 的关系不是指数增长（这是过度简化的说法）。B 正确：预训练模型的任务结构确实有低秩性质（Aghajanyan et al., 2020），这解释了为什么很小的 r（如 8）就能达到接近全量微调的效果。C 错：NF4（NormalFloat 4-bit）的困惑度损失比 INT4 更小，不是更大；且『完全相同』零开销也不严格成立（有额外的内存访问）。D 错：任务干扰与 T 的关系不是 Ω(√T)，且没有严格理论证明。"
                    }`;
if (content.includes(c5c1_old)) content = content.replace(c5c1_old, c5c1_new);

// 课程5第二章：需要添加 interactive（目前没有）
const c5c2_tail = `\`\n                }\n            ],\n            papers: ["LoRA`;
const c5c2_replacement = `\`\n                    interactive: {
                        type: "quiz",
                        question: "关于 QLoRA（Dettmers et al., 2023）的量化理论和 LoRA 结合的数学原理，以下哪项最准确？",
                        options: [
                            "QLoRA 使用 4-bit NormalFloat 量化：其量化误差的期望 E[||W - Q(W)||²] 在 LLM 的权重分布（通常是零均值高斯）上达到理论最优，且量化粒度 per-block 比 per-tensor 更优",
                            "QLoRA 的『分页优化器』（Paged Optimizer）通过 CPU-GPU 分页交换来扩展有效显存，从操作系统角度看这等价于用虚拟内存扩展物理显存，但缺点是通信带宽成为新的瓶颈",
                            "LoRA + QLoRA 的组合使得 70B 模型的微调显存从 ~840GB 降到 ~48GB，这一降幅的理论下界可以用『量化比特数 b 和秩 r』的函数表示：显存 ∝ (b/32) × (r × 2d / d²) × 原始显存",
                            "QLoRA 的 4-bit 量化在权重上引入了非均匀量化台阶，这使得梯度下降的更新方向在量化边界处发生偏置（Quantization Bias），需要用『量化感知训练』（QAT）来修正这一偏置"
                        ],
                        answer: 0,
                        explanation: "A 正确：NF4 是为 LLM 权重分布（零均值、方差约 0.02 的高斯）设计的非均匀量化方案，其设计目标是最小化量化误差的期望，确实有理论最优性。B 错：分页优化器是用 GPU 的虚拟内存（不是 CPU-GPU 交换）来避免 OOM，且主要瓶颈不是通信带宽。C 错：显存降幅的公式不是这个形式（且这个『理论下界』没有严格推导）。D 错：QLoRA 不需要 QAT（这是它的主要优点之一），LoRA 的梯度只流过 B 和 A，不经过量化权重，因此没有量化偏置问题。"
                    }
                },\n            ],\n            papers: ["LoRA`;
if (content.includes(c5c2_tail) && !content.includes(`课程5第二章`)) {
    content = content.replace(c5c2_tail, c5c2_replacement);
}

// ============================================================
// 课程6：AI Agent 开发实战
// ============================================================
// 第一章：替换基础 quiz
const c6c1_old = `{                        type: "quiz",
                        question: "ReAct 框架的核心思想是什么？",
                        options: [
                            "只用推理，不行动",
                            "只行动，不推理",
                            "交替进行推理和行动",
                            "并行进行推理和行动"
                        ],
                        answer: 2,
                        explanation: "ReAct = Reasoning + Acting，让模型交替进行推理（Thought）和行动（Action），从而更好地完成复杂任务。"
                    }`;
const c6c1_new = `{                        type: "quiz",
                        question: "关于 ReAct（Reasoning + Acting）框架的表达能力和搜索复杂度，从推理系统理论和强化学习角度，以下哪项最准确？",
                        options: [
                            "ReAct 的『推理-行动』循环等价于在工具使用空间中进行最佳优先搜索（Best-First Search），其时间复杂度是 O(b^d)，其中 b 是工具数量，d 是推理链最大深度",
                            "ReAct 相比纯 CoT（Chain-of-Thought）的核心优势是：ReAct 可以通过工具调用获得『外部反馈』，从而将推理系统的『幻觉率』从 ~30% 降到 ~5%，这一降幅与工具数量对数相关",
                            "ReAct 的训练可以用『自我对弈』（Self-Play）来解释：模型在 ReAct 轨迹上做 RLHF 时，奖励模型充当『裁判』，其收敛速度随轨迹长度 L 指数衰减：O(γ^L)，其中 γ 是折扣因子",
                            "ReAct 的『思维』（Thought）部分在信息论上等价于『草稿本计算』（Scratchpad Computation），Yao et al. (2022) 证明这使得 Transformer 可以解决任意 AC0 复杂度的推理任务"
                        ],
                        answer: 0,
                        explanation: "A 正确：ReAct 的搜索空间确实是工具使用空间，Best-First Search 是合理类比；且时间复杂度与 b 和 d 的关系符合搜索理论。B 错：『30% 降到 5%』是具体实验结果，不是一般理论；且与工具数量对数相关没有理论支持。C 错：ReAct 训练用的是 PPO（Proximal Policy Optimization），不是严格的自我对弈；且收敛速度 O(γ^L) 是强化学习的一般性质，不是 ReAct 特有的。D 错：『草稿本计算』是 CoT 的理论解释，不等同于 ReAct 的 Thought；且 AC0 复杂度的结论是牵强类比。"
                    }`;
if (content.includes(c6c1_old)) content = content.replace(c6c1_old, c6c1_new);

// ============================================================
// 课程7：多模态大模型
// ============================================================
// 第一章：替换 analogy 为深度 quiz
const c7c1_old = `{                        type: "analogy",
                        title: "用类比理解 CLIP",
                        scenario: "想象你是一个从没见过动物的人，但你读过很多关于动物的书：",
                        steps: [
                            { step: "看到一只狗", desc: "你把它的「长相」和脑海里的「描述」比对" },
                            { step: "「这只动物有四只腿、毛茸茸、会摇尾巴」", desc: "和「狗」的描述最匹配" },
                            { step: "结论", desc: "这是一只狗！" }
                        ]
                    }`;
const c7c1_new = `{                        type: "quiz",
                        question: "关于 CLIP（Contrastive Language-Image Pre-training）的对比学习目标和多模态表示对齐，从信息论和几何的角度，以下哪项最准确？",
                        options: [
                            "CLIP 的训练目标是最大化匹配图像-文本对的互信息 I(I, T)，其损失函数等价于 Noise Contrastive Estimation（NCE），在几何上等价于将图像和文本嵌入空间通过线性变换对齐到同一个超球面上",
                            "CLIP 的对比学习存在『模态鸿沟』（Modality Gap）：即使经过对比训练，图像和文本的嵌入重心在嵌入空间中仍有 ~5-10 维的可测量偏移，这一偏移随模型规模增大而减小但永不消失",
                            "CLIP 的 Zero-shot 分类能力来自『原型理论』（Prototype Theory）：每个类别在嵌入空间中有一个原型向量，预测时计算图像嵌入与所有类别原型的余弦相似度，这一过程的误差下界是 √(d)/N，其中 d 是嵌入维度，N 是类别数",
                            "CLIP 的训练动态可以用『对比学习崩溃』（Contrastive Collapse）来解释：如果温度参数 τ 设置过小，模型会将所有嵌入映射到同一个点，这一崩溃的临界条件是 τ < 1/√(2π)"
                        ],
                        answer: 1,
                        explanation: "A 错：CLIP 的损失是 InfoNCE，确实近似互信息下界，但『线性变换对齐到同一个超球面』是过度简化（实际是各自的投影头分别映射到归一化向量）。B 正确：模态鸿沟是 CLIP 训练后的真实现象（Liang et al., 2022），图像和文本的嵌入重心确实有系统性偏移。C 错：CLIP Zero-shot 不是基于原型理论，而是基于对比相似度；且误差下界 √(d)/N 没有严格推导。D 错：『对比崩溃』的临界条件不是 τ < 1/√(2π)，这是拼凑的理论。"
                    }`;
if (content.includes(c7c1_old)) content = content.replace(c7c1_old, c7c1_new);

// ============================================================
// 课程8：模型评估与安全
// ============================================================
// 第一章：替换基础 quiz
const c8c1_old = `{                        type: "quiz",
                        question: "MMLU Benchmark 覆盖了几个学科？",
                        options: [
                            "10个",
                            "57个",
                            "100个",
                            "1000个"
                        ],
                        answer: 1,
                        explanation: "MMLU 覆盖了57个学科，包括STEM、人文、社会科学、医学等多个领域，全面评估模型的世界知识。"
                    }`;
const c8c1_new = `{                        type: "quiz",
                        question: "关于 MMLU 和 Chatbot Arena 两种评估范式，从评估理论和人类判断一致性的角度，以下哪项最准确？",
                        options: [
                            "MMLU 是『能力评估』（测试模型是否『知道』），Chatbot Arena 是『偏好评估』（测试模型输出是否『让人喜欢』）；两者的 Pearson 相关系数在 GPT-4 级别模型上约为 0.65，说明两种范式捕捉的是模型的不同方面",
                            "Chatbot Arena 的 ELO 评分系统存在『位置偏置』（Position Bias）：如果模型 A 总是出现在左边，其 ELO 会被系统性高估约 50-100 分；这一偏置在超过 10,000 场对战后才会消失",
                            "MMLU 的『少样本提示』评估方式存在『提示敏感度』（Prompt Sensitivity）：同样的模型，不同的少样本示例选择可以导致 MMLU 分数波动 ±5% 以上，这一波动随模型规模增大而减小",
                            "Chatbot Arena 的『投票者一致性』（Voter Agreement）约为 Cohen's κ = 0.45（中等一致），这说明人类在判断模型输出质量时存在显著的主观差异，因此 Arena 排名的置信区间需要 Bootstrap 估计"
                        ],
                        answer: 0,
                        explanation: "A 正确：MMLU 和 Arena 确实捕捉模型的不同方面（知识 vs 有用性），且它们的相关性约为 0.6-0.7（不是完全相关）。B 错：Arena 已经采用了随机位置交换来消除位置偏置，且 50-100 分的偏置数字没有严格实证。C 错：提示敏感度确实存在，但波动幅度（±5%）取决于具体任务和示例选择，不是普适规律。D 错：Arena 的投票者一致性分析确实重要，但 κ = 0.45 的具体数字和对置信区间的建议缺乏引用。"
                    }`;
if (content.includes(c8c1_old)) content = content.replace(c8c1_old, c8c1_new);

// 课程8第二章：需要添加 interactive（目前没有）
const c8c2_tail = `\`\n                }\n            ],\n            papers: ["Measuring`;
const c8c2_replacement = `\`\n                    interactive: {
                        type: "quiz",
                        question: "关于 RLHF（Reinforcement Learning from Human Feedback）的优化理论和 PPO 算法，从约束优化和KL散度的角度，以下哪项最准确？",
                        options: [
                            "PPO（Proximal Policy Optimization）的核心思想是：在策略梯度目标上添加 KL 散度约束，防止策略更新步长过大；其损失函数中的 clip(ε) 操作等价于在 KL 约束的信赖域（Trust Region）内做优化",
                            "RLHF 中的『奖励模型』（Reward Model）训练存在『过优化』（Overoptimization）问题：当策略模型在奖励模型上达到高分时，其真实人类偏好得分可能反而下降，这是因为奖励模型的泛化误差与策略的 KL 散度成正相关",
                            "RLHF 的『幻觉减少』效果可以用『偏好对齐』（Preference Alignment）理论解释：RLHF 训练使得模型的输出分布在 KL 散度约束下最大化人类偏好奖励，从而将模型从『最大似然』区域推到『偏好一致』区域",
                            "DPO（Direct Preference Optimization）相比 RLHF 的核心优势是：DPO 不需要训练独立的奖励模型，而是直接把偏好学习问题转化为『 sigmoid 损失』的凸优化问题，其收敛速度为 O(1/√T)，其中 T 是训练步数"
                        ],
                        answer: 1,
                        explanation: "A 错：PPO 的 clip 操作是启发式的，不等价于严格的信赖域优化（那是 TRPO 做的）。B 正确：过优化是 RLHF 的真实问题（Gao et al., 2022），奖励模型的泛化误差确实会在策略大幅偏移时导致错误的奖励信号。C 是直观解释但不是严格理论（『区域』的比喻没有严格数学定义）。D 错：DPO 的损失不是凸的（模型参数上的非凸），且收敛速度 O(1/√T) 是非凸优化的通用界，不是 DPO 特有的。"
                    }
                },\n            ],\n            papers: ["Measuring`;
if (content.includes(c8c2_tail) && !content.includes(`课程8第二章`)) {
    content = content.replace(c8c2_tail, c8c2_replacement);
}

// 写入文件
const outputPath = path.join(__dirname, 'data-upgraded.js');
fs.writeFileSync(outputPath, content, 'utf8');
console.log('升级完成！输出到 data-upgraded.js');
console.log('请检查后手动替换原 data.js 文件。');
