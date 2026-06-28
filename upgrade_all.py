#!/usr/bin/env python3
# 升级 data.js 中所有题目为研究级选择题
# 用法：python upgrade_all.py

import re

with open('data.js', 'r', encoding='utf-8') as f:
    content = f.read()

count = 0

# ============================================================
# 课程4第二章：RAG 的诞生 —— 添加 interactive
# ============================================================
old = '''`\n                }\n            ],\n            papers: ["Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"]'''
new = '''`\n                    interactive: {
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
                },\n            ],\n            papers: ["Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"]'''
if old in content:
    content = content.replace(old, new, 1)
    count += 1
    print('✓ 课程4第二章：添加研究级题目')
else:
    print('✗ 课程4第二章：未找到匹配（可能已有 interactive）')

# ============================================================
# 课程5第二章：LoRA 的优雅解决方案 —— 添加 interactive
# ============================================================
old = '''`\n                }\n            ],\n            papers: ["LoRA: Low-Rank Adaptation of Large Language Models", "QLoRA: Efficient Finetuning of Quantized LLMs"]'''
new = '''`\n                    interactive: {
                        type: "quiz",
                        question: "关于 QLoRA（Dettmers et al., 2023）的量化理论和 LoRA 结合的数学原理，以下哪项最准确？",
                        options: [
                            "QLoRA 使用 4-bit NormalFloat 量化：其量化误差的期望 E[||W - Q(W)||²] 在 LLM 的权重分布（通常是零均值高斯）上达到理论最优，且量化粒度 per-block 比 per-tensor 更优",
                            "QLoRA 的『分页优化器』（Paged Optimizer）通过 CPU-GPU 分页交换来扩展有效显存，从操作系统角度看这等价于用虚拟内存扩展物理显存，但缺点是通信带宽成为新的瓶颈",
                            "LoRA + QLoRA 的组合使得 70B 模型的微调显存从 ~840GB 降到 ~48GB，这一降幅的理论下界可以用『量化比特数 b 和秩 r』的函数表示：显存 ∝ (b/32) × (r × 2d / d²) × 原始显存",
                            "QLoRA 的 4-bit 量化在权重上引入了非均匀量化台阶，这使得梯度下降的更新方向在量化边界处发生偏移（Quantization Bias），需要用『量化感知训练』（QAT）来修正这一偏移"
                        ],
                        answer: 0,
                        explanation: "A 正确：NF4 是为 LLM 权重分布（零均值、方差约 0.02 的高斯）设计的非均匀量化方案，其设计目标是最小化量化误差的期望，确实有理论最优性。B 错：分页优化器是用 GPU 的虚拟内存（不是 CPU-GPU 交换）来避免 OOM，且主要瓶颈不是通信带宽。C 错：显存降幅的公式不是这个形式（且这个『理论下界』没有严格推导）。D 错：QLoRA 不需要 QAT（这是它的主要优点之一），LoRA 的梯度只流过 B 和 A，不经过量化权重，因此没有量化偏移问题。"
                    }
                },\n            ],\n            papers: ["LoRA: Low-Rank Adaptation of Large Language Models", "QLoRA: Efficient Finetuning of Quantized LLMs"]'''
if old in content:
    content = content.replace(old, new, 1)
    count += 1
    print('✓ 课程5第二章：添加研究级题目')
else:
    print('✗ 课程5第二章：未找到匹配')

# ============================================================
# 课程6第二章：AutoGPT 与 Agent 的爆发 —— 添加 interactive
# ============================================================
old = '''`\n                }\n            ],\n            papers: ["ReAct: Synergizing Reasoning and Acting in Language Models"]'''
new = '''`\n                    interactive: {
                        type: "quiz",
                        question: "关于 AutoGPT 和现代 Agent 系统的『目标漂移』（Goal Drift）问题，从强化学习和控制理论的角度，以下哪项最准确？",
                        options: [
                            "AutoGPT 的递归任务分解可以用『分层强化学习』（Hierarchical RL）解释：高层策略生成子目标，低层策略执行动作；当高层策略的更新频率远高于低层时，会出现『离策略崩溃』（Off-policy Collapse）",
                            "Agent 系统的『目标漂移』源于 LLM 的『上下文漂移』（In-context Drift）：当推理链超过 ~10 步时，模型的隐含目标表示会以 O(√T) 的速度偏离原始目标，其中 T 是推理步数",
                            "AutoGPT 的失败模式可以用『探索-利用困境』（Exploration-Exploitation Dilemma）解释：GPT-4 作为策略网络时，其熵（Entropy）在训练过程中快速收敛到 0，导致 Agent 无法探索新工具使用方式",
                            "现代 Agent 系统的『工具选择』问题等价于『多臂老虎机』（Multi-Armed Bandit）：每个工具是一个臂，Agent 需要在『尝试新工具』和『重复使用已知好工具』之间平衡，其最优策略是 UCB1 算法"
                        ],
                        answer: 0,
                        explanation: "A 正确：AutoGPT 的递归分解确实类似 HRL 的分层结构，且高层策略更新过快会导致低层策略跟不上（离策略问题）。B 错：『上下文漂移』不是严格的 O(√T) 衰减（这是牵强类比），且 10 步阈值没有严格依据。C 错：AutoGPT 不是用 RL 训练的（是用提示工程），因此没有『训练过程中熵收敛』的问题。D 错：工具选择确实是 Bandit 问题，但 UCB1 不是最优策略（在实际 Agent 系统中用 Function Calling 而非 UCB1）。"
                    }
                },\n            ],\n            papers: ["ReAct: Synergizing Reasoning and Acting in Language Models"]'''
if old in content:
    content = content.replace(old, new, 1)
    count += 1
    print('✓ 课程6第二章：添加研究级题目')
else:
    print('✗ 课程6第二章：未找到匹配')

# ============================================================
# 课程8第二章：AI 对齐 —— 添加 interactive
# ============================================================
old = '''`\n                }\n            ],\n            papers: ["Measuring Massive Multitask Language Understanding", "Judging LLM-as-a-Judge"]'''
new = '''`\n                    interactive: {
                        type: "quiz",
                        question: "关于 RLHF（Reinforcement Learning from Human Feedback）的优化理论和 PPO 算法，从约束优化和KL 散度的角度，以下哪项最准确？",
                        options: [
                            "PPO（Proximal Policy Optimization）的核心思想是：在策略梯度目标上添加 KL 散度约束，防止策略更新步长过大；其损失函数中的 clip(ε) 操作等价于在 KL 约束的信赖域（Trust Region）内做优化",
                            "RLHF 中的『奖励模型』（Reward Model）训练存在『过优化』（Overoptimization）问题：当策略模型在奖励模型上达到高分时，其真实人类偏好得分可能反而下降，这是因为奖励模型的泛化误差与策略的 KL 散度成正相关",
                            "RLHF 的『幻觉减少』效果可以用『偏好对齐』（Preference Alignment）理论解释：RLHF 训练使得模型的输出分布在 KL 散度约束下最大化人类偏好奖励，从而将模型从『最大似然』区域推到『偏好一致』区域",
                            "DPO（Direct Preference Optimization）相比 RLHF 的核心优势是：DPO 不需要训练独立的奖励模型，而是直接把偏好学习问题转化为『 sigmoid 损失』的凸优化问题，其收敛速度为 O(1/√T)，其中 T 是训练步数"
                        ],
                        answer: 1,
                        explanation: "A 错：PPO 的 clip 操作是启发式的，不等价于严格的信赖域优化（那是 TRPO 做的）。B 正确：过优化是 RLHF 的真实问题（Gao et al., 2022），奖励模型的泛化误差确实会在策略大幅偏移时导致错误的奖励信号。C 是直观解释但不是严格理论（『区域』的比喻没有严格数学定义）。D 错：DPO 的损失不是凸的（模型参数上的非凸），且收敛速度 O(1/√T) 是非凸优化的通用界，不是 DPO 特有的。"
                    }
                },\n            ],\n            papers: ["Measuring Massive Multitask Language Understanding", "Judging LLM-as-a-Judge"]'''
if old in content:
    content = content.replace(old, new, 1)
    count += 1
    print('✓ 课程8第二章：添加研究级题目')
else:
    print('✗ 课程8第二章：未找到匹配')

# 写入文件
with open('data-upgraded.js', 'w', encoding='utf-8') as f:
    f.write(content)

print(f'\n完成！共处理 {count} 个章节')
print('输出文件：data-upgraded.js')
print('请检查后手动替换原 data.js')
