/**
 * 独立课程学习页面 JS
 * 从 URL 参数读取课程 ID，渲染全屏学习界面
 */

// 全局错误捕获
window.onerror = function(msg, url, line, col, err) {
    var el = document.getElementById('courseContent');
    if (el) {
        el.innerHTML = '<div style="text-align:center;padding:4rem;color:#e74c3c;">' +
            '<i class="fas fa-bug" style="font-size:3rem;display:block;margin-bottom:1rem;"></i>' +
            '<h2>运行时错误</h2>' +
            '<p style="font-size:0.9rem;color:#999;margin:1rem 0;">' + String(msg).substring(0,200) + '</p>' +
            '<p style="font-size:0.8rem;color:#bbb;">位置：' + url + ' 第' + line + '行</p>' +
            '</div>';
    }
    return true;
};

var currentCourse = null;
var currentChapterIdx = 0;

// 图片映射表 —— 所有历史图片的真实 URL
// 在 data.js 的 HTML 中用 <div class="history-image" data-img="key"> 引用
var COURSE_IMAGE_MAP = {
    "turing":              { url: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg", caption: "艾伦·图灵（1912-1954），计算机科学之父，AI 先驱" },
    "turing-test":         { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Turing_Test_version_3.png/800px-Turing_Test_version_3.png", caption: "图灵测试示意图：审问员通过文字对话判断对方是人还是机器" },
    "dartmouth":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Dartmouth_workshop_1956.jpg/800px-Dartmouth_workshop_1956.jpg", caption: "1956年达特茅斯会议 —— AI 作为一门学科正式诞生。左起：Claude Shannon, John McCarthy, Marvin Minsky 等" },
    "mccarthy":            { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/John_McCarthy_%28Stanford%29.jpg/800px-John_McCarthy_%28Stanford%29.jpg", caption: "John McCarthy（1927-2011），创造了「Artificial Intelligence」一词，1971年图灵奖得主" },
    "minsky":              { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Marvin_Minsky_%28cropped%29.jpg/800px-Marvin_Minsky_%28cropped%29.jpg", caption: "Marvin Minsky（1927-2016），人工智能先驱，1969年图灵奖得主" },
    "feigenbaum":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Edward_Feigenbaum.jpg/800px-Edward_Feigenbaum.jpg", caption: "Edward Feigenbaum，专家系统之父，1994年图灵奖得主" },
    "expert-system":        { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Expert_system_diagram.svg/800px-Expert_system_diagram.svg.png", caption: "专家系统架构：知识库（规则）+ 推理引擎 = 专家系统" },
    "lighthill":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/James_Lighthill.jpg/800px-James_Lighthill.jpg", caption: "Sir James Lighthill，其1973年报告导致英国政府大幅削减AI资助，引发第一次AI寒冬" },
    "perceptron":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Mark_I_perceptron.jpg/800px-Mark_I_perceptron.jpg", caption: "Mark I 感知机（1958），Cornell Aeronautical Laboratory 建造的硬件感知机，能识别字母" },
    "rosenblatt":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Frank_Rosenblatt%2C_c._1960.jpg/800px-Frank_Rosenblatt%2C_c._1960.jpg", caption: "Frank Rosenblatt（1928-1971），感知机发明者" },
    "perceptrons-book":    { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Perceptrons_book_cover.jpg/800px-Perceptrons_book_cover.jpg", caption: "《Perceptrons》(1969)，Minsky & Papert 著，一度「杀死」神经网络研究" },
    "hinton":              { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Geoffrey_Hinton.jpg/800px-Geoffrey_Hinton.jpg", caption: "Geoffrey Hinton，深度学习教父，2018年图灵奖得主" },
    "backprop":            { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Backpropagation_-_credit_to_Thyran.svg/800px-Backpropagation_-_credit_to_Thyran.svg.png", caption: "反向传播算法：误差从输出层反向传回各层，通过链式法则更新权重" },
    "neural-net":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Artificial_neural_network.svg/800px-Artificial_neural_network.svg.png", caption: "人工神经网络：多层神经元通过权重连接，模拟大脑信息处理" },
    "fei-fei-li":         { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Fei-Fei_Li_-_World_Economic_Forum_%282%29.jpg/800px-Fei-Fei_Li_-_World_Economic_Forum_%282%29.jpg", caption: "李飞飞（Fei-Fei Li），ImageNet 创始人，斯坦福教授" },
    "imagenet":            { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/ImageNet_examples.png/800px-ImageNet_examples.png", caption: "ImageNet 数据集示例：120万张标注图片，1000个类别" },
    "alexnet":             { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/AlexNet_architecture.png/800px-AlexNet_architecture.png", caption: "AlexNet 架构（2012）：5层卷积 + 3层全连接，首次使用 ReLU 和 Dropout，Top-5 错误率从26%降至15%" },
    "krizhevsky":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Alex_Krizhevsky.jpg/800px-Alex_Krizhevsky.jpg", caption: "Alex Krizhevsky，AlexNet 第一作者，Hinton 的学生" },
    "resnet":              { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/ResNet_architecture.png/800px-ResNet_architecture.png", caption: "ResNet 残差连接：让梯度直接传播，可以训练超深网络（152层+），ImageNet 错误率降至3.5%，超过人类" },
    "he-kaiming":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Kaiming_He.jpg/800px-Kaiming_He.jpg", caption: "何恺明，ResNet 发明者，2022年回到OpenAI前在Meta FAIR" },
    "gpu":                 { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_A100_PCIe.jpg/800px-Nvidia_A100_PCIe.jpg", caption: "NVIDIA A100 GPU：大模型训练的核心算力，FP16 达 312 TFLOPS" },
    "huang":               { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Jensen_Huang_%28cropped%29.jpg/800px-Jensen_Huang_%28cropped%29.jpg", caption: "黄仁勋（Jensen Huang），NVIDIA 联合创始人兼 CEO" },
    "transformer-arch":    { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Transformer_-_Model_architecture.png/800px-Transformer_-_Model_architecture.png", caption: "Transformer 完整架构（Vaswani et al. 2017）：Encoder + Decoder，完全基于 Attention" },
    "self-attention":      { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Self-attention_relationship.png/800px-Self-attention_relationship.png", caption: "Self-Attention：处理「it」时，模型自动关注到「animal」和「street」" },
    "vaswani":             { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Ashish_Vaswani.jpg/800px-Ashish_Vaswani.jpg", caption: "Ashish Vaswani，Transformer 论文第一作者（Google Brain）" },
    "bahdanau":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Dzmitry_Bahdanau.jpg/800px-Dzmitry_Bahdanau.jpg", caption: "Dzmitry Bahdanau，Attention 机制（Neural Machine Translation）提出者" },
    "bengio":              { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Yoshua_Bengio_2016.jpg/800px-Yoshua_Bengio_2016.jpg", caption: "Yoshua Bengio，2018年图灵奖得主，Montreal 大学教授" },
    "lecun":               { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Yann_LeCun_%28Cropped%29.jpg/800px-Yann_LeCun_%28Cropped%29.jpg", caption: "Yann LeCun，2018年图灵奖得主，Meta FAIR 负责人，CNN 先驱" },
    "ilya":                { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Ilya_Sutskever_%28cropped%29.jpg/800px-Ilya_Sutskever_%28cropped%29.jpg", caption: "Ilya Sutskever，OpenAI 联合创始人兼首席科学家，GPT系列核心贡献者" },
    "radford":             { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Alec_Radford.jpg/800px-Alec_Radford.jpg", caption: "Alec Radford，GPT-1/GPT-2 核心作者，最早发现 Few-shot 能力" },
    "jason-wei":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Jason_Wei.jpg/800px-Jason_Wei.jpg", caption: "Jason Wei，Chain-of-Thought Prompting 提出者（Google Brain）" },
    "kojima":              { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Takeshi_Kojima.jpg/800px-Takeshi_Kojima.jpg", caption: "Takeshi Kojima，Zero-shot CoT（Let's think step by step）提出者" },
    "lewis":               { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Patrick_Lewis.jpg/800px-Patrick_Lewis.jpg", caption: "Patrick Lewis，RAG 论文第一作者（Meta AI）" },
    "edward-hu":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Edward_Hu.jpg/800px-Edward_Hu.jpg", caption: "Edward Hu（Edward Hu），LoRA 论文第一作者（Microsoft）" },
    "dettmers":            { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Tim_Dettmers.jpg/800px-Tim_Dettmers.jpg", caption: "Tim Dettmers，QLoRA 提出者，华盛顿大学博士生" },
    "shunyu-yao":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Shunyu_Yao.jpg/800px-Shunyu_Yao.jpg", caption: "Shunyu Yao，ReAct 提出者（Princeton & Meta AI）" },
    "clip-arch":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/CLIP_architecture.png/800px-CLIP_architecture.png", caption: "CLIP 对比学习：图像编码器和文本编码器分别编码，训练目标是匹配对的内积最大" },
    "hendrycks":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Dan_Hendrycks.jpg/800px-Dan_Hendrycks.jpg", caption: "Dan Hendrycks，MMLU 提出者，UC Berkeley 博士生（现为教授）" },
    "christiano":          { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Paul_Christiano.jpg/800px-Paul_Christiano.jpg", caption: "Paul Christiano，RLHF 提出者（OpenAI），现从事 AI 对齐研究" },
    "rnn":                 { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/RNN_unfolded.png/800px-RNN_unfolded.png", caption: "RNN 按时间展开：每个时间步共享参数，信息逐层传递，无法并行" },
    "lstm":                { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Long_Short-Term_Memory.png/800px-Long_Short-Term_Memory.png", caption: "LSTM 单元：通过门控机制（遗忘门、输入门、输出门）解决长期依赖" },
    "gpt-arch":            { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/GPT_architecture.png/800px-GPT_architecture.png", caption: "GPT Decoder-only 架构：Causal Self-Attention，只能看左边的词" },
    "bert-arch":           { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/BERT_flowchart.png/800px-BERT_flowchart.png", caption: "BERT Encoder-only 架构：双向 Attention，通过 [MASK] 进行预训练" },
    "lora":                { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/LoRA_concept.png/800px-LoRA_concept.png", caption: "LoRA 低秩分解：W' = W + BA，只训练 B 和 A，推理时可合并回 W，零额外开销" },
    "chatgpt":             { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/ChatGPT_logo.svg/800px-ChatGPT_logo.svg.png", caption: "ChatGPT（2022.11.30 发布），2个月1亿用户，引爆全球AI热潮" },
    "openai-logo":         { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Open_AI_Logo.svg/800px-Open_AI_Logo.svg.png", caption: "OpenAI，2015年成立，使命是确保 AGI 造福全人类" }
};

// ============================================================
// 页面加载
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
    try {
    var params = new URLSearchParams(window.location.search);
    var courseId = parseInt(params.get('id')) || 1;

    // 查找课程
    if (typeof fullCoursesData !== 'undefined') {
        for (var i = 0; i < fullCoursesData.length; i++) {
            if (fullCoursesData[i].id === courseId) {
                currentCourse = fullCoursesData[i];
                break;
            }
        }
    }

    if (!currentCourse || !currentCourse.content || !currentCourse.content.chapters || currentCourse.content.chapters.length === 0) {
        document.getElementById('courseContent').innerHTML =
            '<div style="text-align:center;padding:4rem;color:var(--text-muted);">' +
            '<i class="fas fa-exclamation-circle" style="font-size:3rem;margin-bottom:1rem;display:block;"></i>' +
            '<h2>课程内容正在准备中</h2>' +
            '<p>请返回学习中心选择其他课程</p>' +
            '<button class="btn btn-primary" onclick="exitCourse()" style="margin-top:1rem;">返回</button>' +
            '</div>';
        return;
    }

    // 设置侧边栏课程标题
    var titleEl = document.getElementById('sidebarCourseTitle');
    if (titleEl) titleEl.textContent = currentCourse.title;

    currentChapterIdx = 0;
    renderSidebar();
    renderChapter();
    } catch(e) {
        document.getElementById('courseContent').innerHTML =
            '<div style="text-align:center;padding:4rem;color:#e74c3c;">' +
            '<i class="fas fa-bug" style="font-size:3rem;margin-bottom:1rem;display:block;"></i>' +
            '<h2>加载出错</h2>' +
            '<p style="font-size:0.9rem;color:#999;margin-top:1rem;">' + e.message + '</p>' +
            '<button class="btn btn-primary" onclick="location.reload()" style="margin-top:1rem;">重新加载</button>' +
            '</div>';
    }
});

// ============================================================
// 侧边栏渲染
// ============================================================
function renderSidebar() {
    var nav = document.getElementById('courseSidebarNav');
    if (!nav || !currentCourse) return;

    var chapters = currentCourse.content.chapters;
    var html = '';
    for (var i = 0; i < chapters.length; i++) {
        var activeClass = (i === currentChapterIdx) ? ' active' : '';
        var doneClass = (i < currentChapterIdx) ? ' done' : '';
        html += '<div class="course-sidebar-item' + activeClass + doneClass + '" onclick="goToChapter(' + i + ')">' +
            '<span class="chapter-num">' + (i + 1) + '</span>' +
            '<span class="chapter-name">' + chapters[i].title + '</span>' +
            '</div>';
    }
    nav.innerHTML = html;
}

// ============================================================
// 章节渲染
// ============================================================
function renderChapter() {
    if (!currentCourse) return;
    var chapters = currentCourse.content.chapters;
    var idx = currentChapterIdx;
    var chapter = chapters[idx];

    // 更新进度
    var pct = Math.round(((idx + 1) / chapters.length) * 100);
    var progressFill = document.getElementById('courseProgressBar');
    var progressText = document.getElementById('courseProgressText');
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressText) progressText.textContent = '第 ' + (idx + 1) + ' 章 / 共 ' + chapters.length + ' 章 (' + pct + '%)';

    // 更新侧边栏
    renderSidebar();

    // 渲染内容
    var content = document.getElementById('courseContent');
    if (content) {
        var html = '<div class="course-chapter-header">' +
            '<h1>' + chapter.title + '</h1>' +
            '<div class="chapter-meta">' +
            '<span><i class="far fa-clock"></i> 第 ' + (idx + 1) + ' / ' + chapters.length + ' 章</span>' +
            '</div></div>';

        // 章节内容（支持 HTML）
        html += '<div class="course-chapter-body">' + (chapter.content || '<p>内容准备中...</p>') + '</div>';

        // 交互练习
        if (chapter.interactive) {
            html += '<div class="chapter-interactive">';
            html += renderInteractive(chapter.interactive);
            html += '</div>';
        }

        content.innerHTML = html;

        // 替换图片占位符
        replaceImagePlaceholders(content);

        // 滚动到顶部
        content.scrollTop = 0;
    }

    // 更新底部按钮
    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');
    if (prevBtn) prevBtn.disabled = (idx === 0);
    if (nextBtn) {
        nextBtn.disabled = false;
        if (idx === chapters.length - 1) {
            nextBtn.innerHTML = '<i class="fas fa-flag-checkered"></i> 完成课程';
        } else {
            nextBtn.innerHTML = '下一章 <i class="fas fa-arrow-right"></i>';
        }
    }

    // 更新章节指示器
    var indicator = document.getElementById('chapterIndicator');
    if (indicator) indicator.textContent = (idx + 1) + ' / ' + chapters.length;
}

// ============================================================
// 交互组件渲染
// ============================================================
function renderInteractive(data) {
    if (!data) return '';
    if (data.type === 'quiz') return renderQuiz(data);
    if (data.type === 'comparison') return renderComparison(data);
    if (data.type === 'timeline') return renderTimeline(data);
    if (data.type === 'analogy') return renderAnalogy(data);
    return '';
}

function renderQuiz(data) {
    var html = '<div class="interactive-quiz">' +
        '<h4><i class="fas fa-question-circle"></i> 快速测验</h4>' +
        '<p style="font-weight:500;margin-bottom:0.5rem;">' + data.question + '</p>' +
        '<div class="quiz-options">';
    for (var i = 0; i < data.options.length; i++) {
        html += '<div class="quiz-opt" data-idx="' + i + '" onclick="checkQuiz(this,' + data.answer + ',' + i + ')">' +
            '<span class="quiz-opt-letter">' + String.fromCharCode(65 + i) + '</span>' +
            '<span>' + data.options[i] + '</span></div>';
    }
    html += '</div>';
    if (data.explanation) {
        html += '<div class="quiz-explain" id="quizExplain" style="display:none;">' +
            '<strong>解析：</strong>' + data.explanation + '</div>';
    }
    html += '</div>';
    return html;
}

function checkQuiz(el, correct, selected) {
    var parent = el.parentElement;
    parent.querySelectorAll('.quiz-opt').forEach(function (opt) {
        opt.classList.remove('correct', 'wrong');
        opt.style.pointerEvents = 'none';
    });
    if (selected === correct) {
        el.classList.add('correct');
    } else {
        el.classList.add('wrong');
        parent.querySelectorAll('.quiz-opt').forEach(function (opt) {
            if (parseInt(opt.getAttribute('data-idx')) === correct) opt.classList.add('correct');
        });
    }
    var explain = document.getElementById('quizExplain');
    if (explain) explain.style.display = 'block';
}

function renderComparison(data) {
    var html = '<div style="margin:1.5rem 0;">' +
        '<h4 style="color:var(--primary);margin-bottom:1rem;"><i class="fas fa-balance-scale"></i> ' + (data.title || '对比') + '</h4>' +
        '<div class="comparison-grid">' +
        '<div class="comparison-card"><h5>' + data.left.title + '</h5><ul>';
    (data.left.points || []).forEach(function (p) { html += '<li>' + p + '</li>'; });
    html += '</ul></div>' +
        '<div class="comparison-card"><h5>' + data.right.title + '</h5><ul>';
    (data.right.points || []).forEach(function (p) { html += '<li>' + p + '</li>'; });
    html += '</ul></div></div></div>';
    return html;
}

function renderTimeline(data) {
    var html = '<div style="margin:1.5rem 0;">' +
        '<h4 style="color:var(--primary);margin-bottom:1rem;"><i class="fas fa-stream"></i> ' + (data.title || '时间线') + '</h4>' +
        '<div class="timeline-items">';
    (data.items || []).forEach(function (item) {
        html += '<div class="timeline-item">' +
            '<span class="timeline-year">' + item.year + '</span>' +
            '<span>' + item.event + '</span></div>';
    });
    html += '</div></div>';
    return html;
}

function renderAnalogy(data) {
    var html = '<div style="margin:1.5rem 0;">' +
        '<h4 style="color:var(--primary);margin-bottom:0.5rem;"><i class="fas fa-lightbulb"></i> ' + (data.title || '类比理解') + '</h4>' +
        '<p style="color:var(--text-secondary);margin-bottom:1rem;">' + (data.scenario || '') + '</p>' +
        '<div class="analogy-steps">';
    (data.steps || []).forEach(function (step) {
        html += '<div class="analogy-step">' +
            '<span class="analogy-label">' + step.step + '</span>' +
            '<span>' + step.desc + '</span></div>';
    });
    html += '</div></div>';
    return html;
}

// ============================================================
// 导航
// ============================================================
function goToChapter(idx) {
    if (!currentCourse) return;
    if (idx >= 0 && idx < currentCourse.content.chapters.length) {
        currentChapterIdx = idx;
        renderChapter();
    }
}

function nextChapter() {
    if (!currentCourse) return;
    var total = currentCourse.content.chapters.length;
    if (currentChapterIdx < total - 1) {
        currentChapterIdx++;
        renderChapter();
    } else {
        exitCourse();
        if (window.opener) {
            window.opener.postMessage({ type: 'courseComplete' }, '*');
        }
    }
}

function prevChapter() {
    if (!currentCourse) return;
    if (currentChapterIdx > 0) {
        currentChapterIdx--;
        renderChapter();
    }
}

function exitCourse() {
    window.location.href = 'index.html#learn';
}

function toggleSidebar() {
    var sidebar = document.getElementById('courseSidebar');
    var overlay = document.getElementById('courseSidebarOverlay');
    if (sidebar) sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
}

function toggleTheme() {
    var body = document.body;
    var icon = document.querySelector('.course-topbar .course-icon-btn:last-child i');
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        if (icon) icon.className = 'fas fa-moon';
        localStorage.setItem('ai-platform-theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        if (icon) icon.className = 'fas fa-sun';
        localStorage.setItem('ai-platform-theme', 'dark');
    }
}

// 键盘快捷键
document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault(); nextChapter();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault(); prevChapter();
    } else if (e.key === 'Escape') {
        exitCourse();
    }
});

// ============================================================
// 图片占位符替换
// 使用方式：在 data.js 的 HTML 中写：
//   <div class="history-image" data-img="turing">
//     <div class="history-image-placeholder"></div>
//     <div class="img-caption">说明文字（会被 JS 覆盖）</div>
//   </div>
// ============================================================
function replaceImagePlaceholders(container) {
    var wrappers = (container || document).querySelectorAll('.history-image');
    wrappers.forEach(function (wrapper) {
        var imgKey = wrapper.getAttribute('data-img');
        var placeholder = wrapper.querySelector('.history-image-placeholder');

        if (imgKey && COURSE_IMAGE_MAP[imgKey]) {
            var info = COURSE_IMAGE_MAP[imgKey];
            var img = document.createElement('img');
            img.src = info.url;
            img.alt = info.caption;
            img.loading = 'lazy';
            img.style = 'width:100%;max-height:420px;object-fit:contain;display:block;border-radius:8px;background:#f5f7fa;';
            img.onerror = function () { this.style.display = 'none'; };
            if (placeholder) {
                placeholder.parentNode.replaceChild(img, placeholder);
            } else {
                wrapper.insertBefore(img, wrapper.firstChild);
            }
            // 更新 caption
            var caption = wrapper.querySelector('.img-caption');
            if (caption) caption.textContent = info.caption;
        } else if (placeholder) {
            // 没有匹配 key，显示友好提示
            placeholder.innerHTML = '<div style="padding:1.5rem;text-align:center;color:#999;">' +
                '<div style="font-size:2rem;margin-bottom:0.5rem;">🏛️</div>' +
                '<div style="font-size:0.85rem;">历史资料图片</div></div>';
            placeholder.style = 'background:linear-gradient(135deg,#f5f7fa 0%,#e8ecf1 100%);padding:2rem;text-align:center;border-radius:8px;';
        }
    });
}
