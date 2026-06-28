// AI Learning Platform - Main Application
// Features: Navigation, Theme, Courses, Papers, Glossary, Quiz, Model Compare

// ============================================
// Initialize
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    console.log('AI Learning Platform initializing...');
    
    setTimeout(function() {
        var loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');
            var app = document.getElementById('app');
            if (app) {
                app.style.display = 'block';
                requestAnimationFrame(function() {
                    app.style.opacity = '1';
                });
            }
        }
    }, 1500);
    
    initParticles();
    initCountUp();
    initNavigation();
    initTheme();
    
    if (typeof fullCoursesData !== 'undefined') {
        renderCourses('all');
    }
    if (typeof papersData !== 'undefined') {
        renderPapers('all');
        renderGlossary();
        renderResources();
    }
    renderModels('all');
    
    initSliders();
    initLearnTabs();
    initFeatureTabs();
    initCompareCheckboxes();
    
    console.log('App initialized successfully!');
}

// ============================================
// Particles
// ============================================
function initParticles() {
    var container = document.getElementById('particles');
    if (!container) return;
    
    for (var i = 0; i < 25; i++) {
        var p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 15 + 's';
        container.appendChild(p);
    }
}

// ============================================
// Count Up Animation
// ============================================
function initCountUp() {
    if (!('IntersectionObserver' in window)) return;
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var target = parseInt(el.getAttribute('data-target')) || 0;
                animateNumber(el, 0, target, 2000);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-number').forEach(function(el) {
        observer.observe(el);
    });
}

function animateNumber(el, start, end, duration) {
    var range = end - start;
    var startTime = performance.now();
    
    function update(currentTime) {
        var elapsed = currentTime - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(start + range * eased);
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    requestAnimationFrame(update);
}

// ============================================
// Navigation
// ============================================
function initNavigation() {
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var section = link.getAttribute('data-section');
            if (section) navigateTo(section);
        });
    });
}

function navigateTo(sectionId) {
    document.querySelectorAll('.section').forEach(function(s) {
        s.classList.remove('active');
    });
    
    var target = document.getElementById(sectionId);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    document.querySelectorAll('.nav-link').forEach(function(l) {
        l.classList.remove('active');
    });
    document.querySelectorAll('.nav-link').forEach(function(l) {
        if (l.getAttribute('data-section') === sectionId) {
            l.classList.add('active');
        }
    });
}

// ============================================
// Theme Toggle
// ============================================
function initTheme() {
    var saved = localStorage.getItem('ai-platform-theme');
    if (saved === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        var icon = document.querySelector('.btn-theme i');
        if (icon) icon.className = 'fas fa-sun';
    }
}

function toggleTheme() {
    var body = document.body;
    var icon = document.querySelector('.btn-theme i');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        if (icon) icon.className = 'fas fa-moon';
        localStorage.setItem('ai-platform-theme', 'light');
        showToast('Switched to light theme', 'info');
    } else {
        body.setAttribute('data-theme', 'dark');
        if (icon) icon.className = 'fas fa-sun';
        localStorage.setItem('ai-platform-theme', 'dark');
        showToast('Switched to dark theme', 'info');
    }
}

// ============================================
// Learn Tabs
// ============================================
function initLearnTabs() {
    document.querySelectorAll('.learn-tab').forEach(function(tab) {
        tab.addEventListener('click', function() {
            var tabId = tab.getAttribute('data-tab');
            
            document.querySelectorAll('.learn-tab').forEach(function(t) {
                t.classList.remove('active');
            });
            tab.classList.add('active');
            
            document.querySelectorAll('.learn-panel').forEach(function(p) {
                p.classList.remove('active');
            });
            var panel = document.getElementById(tabId);
            if (panel) panel.classList.add('active');
        });
    });
}

// ============================================
// Render Courses
// ============================================
function renderCourses(filter) {
    var grid = document.getElementById('coursesGrid');
    if (!grid || typeof fullCoursesData === 'undefined') { return; }
    
    grid.innerHTML = '';
    var filtered = filter === 'all' ? fullCoursesData : fullCoursesData.filter(function(c) {
        if (filter === 'basic') return c.level === 'beginner' || c.category === 'basic';
        if (filter === 'intermediate') return c.level === 'intermediate' || c.category === 'intermediate';
        if (filter === 'advanced') return c.level === 'advanced' || c.category === 'agent';
        return c.category === filter;
    });
    
    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem;">No courses in this category yet.</p>';
        return;
    }
    
    filtered.forEach(function(course) {
        var card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = '<div class="course-thumb" style="background:var(--gradient-primary);">' +
            '<i class="fas ' + (course.icon || 'fa-book') + '"></i>' +
            '<span class="course-badge">' + getLevelText(course.level || 'intermediate') + '</span>' +
            '</div>' +
            '<div class="course-content">' +
            '<h3>' + course.title + '</h3>' +
            '<p>' + (course.description || '') + '</p>' +
            '<div class="course-meta">' +
            '<span><i class="far fa-clock"></i> ' + (course.duration || '2h') + '</span>' +
            '<span><i class="far fa-file-alt"></i> ' + (course.lessons || 10) + ' lessons</span>' +
            '</div></div>';
        card.onclick = function() { openCourseDetail(course); };
        grid.appendChild(card);
    });
    
    bindFilterButtons('.course-filters', function(f) { renderCourses(f); });
}

function getLevelText(level) {
    var map = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
    return map[level] || level;
}

function bindFilterButtons(containerSelector, callback) {
    var container = document.querySelector(containerSelector);
    if (!container) return;
    container.querySelectorAll('.filter-btn').forEach(function(btn) {
        btn.onclick = function() {
            container.querySelectorAll('.filter-btn').forEach(function(b) {
                b.classList.remove('active');
            });
            btn.classList.add('active');
            callback(btn.getAttribute('data-filter'));
        };
    });
}

// ============================================
// Course Detail
// ============================================
function openCourseDetail(course) {
    var modal = document.getElementById('courseModal');
    var title = document.getElementById('courseModalTitle');
    var body = document.getElementById('courseModalBody');
    
    if (!modal || !title || !body) return;
    
    title.textContent = course.title;
    
    var html = '<div style="text-align:center;margin-bottom:2rem;">' +
        '<i class="fas ' + (course.icon || 'fa-book') + '" style="font-size:3rem;color:var(--primary);display:block;margin-bottom:1rem;"></i>' +
        '<h3 style="margin-bottom:0.5rem;">' + course.title + '</h3>' +
        '<div style="display:flex;gap:2rem;justify-content:center;color:var(--text-muted);flex-wrap:wrap;">' +
        '<span><i class="far fa-clock"></i> ' + (course.duration || '2h') + '</span>' +
        '<span><i class="far fa-file-alt"></i> ' + (course.lessons || 10) + ' lessons</span>' +
        '<span><i class="fas fa-signal"></i> ' + getLevelText(course.level || 'intermediate') + '</span>' +
        '</div></div>' +
        '<p style="line-height:1.9;margin-bottom:2rem;color:var(--text-secondary);">' + (course.description || '') + '</p>';
    
    if (course.content && course.content.chapters) {
        course.content.chapters.forEach(function(ch, idx) {
            html += '<div class="course-chapter"><h4><i class="fas fa-chalkboard-teacher"></i> ' + ch.title + '</h4>' +
                '<div class="chapter-content">' + (ch.content || '<p>Content being prepared...</p>') + '</div></div>';
        });
    } else {
        html += '<div class="course-chapter"><p>Full course content is being prepared. Please check back later.</p></div>';
    }
    
    if (course.content && course.content.papers && course.content.papers.length > 0) {
        html += '<div class="course-chapter"><h4><i class="fas fa-file-alt"></i> Related Papers</h4><ul>';
        course.content.papers.forEach(function(p) {
            html += '<li style="margin-bottom:0.5rem;"><strong>' + p + '</strong> - Recommended reading</li>';
        });
        html += '</ul></div>';
    }
    
    if (course.content && course.content.exercises && course.content.exercises.length > 0) {
        html += '<div class="course-chapter"><h4><i class="fas fa-pencil-alt"></i> Exercises</h4><div class="exercise-box"><ul>';
        course.content.exercises.forEach(function(ex) {
            html += '<li style="margin-bottom:0.5rem;">' + ex + '</li>';
        });
        html += '</ul></div></div>';
    }
    
        // "Start Learning" button: open the standalone course.html page
        html += '<div style="display:flex;gap:1rem;margin-top:2rem;flex-wrap:wrap;">' +
            '<button class="btn btn-primary" style="flex:1;justify-content:center;" onclick="openCoursePage(' + course.id + ')">' +
            '<i class="fas fa-play-circle"></i> 开始学习</button>' +
            '<button class="btn btn-outline" style="flex:1;justify-content:center;" onclick="navigateTo(\'quiz\')">' +
            '<i class="fas fa-question-circle"></i> 知识测验</button></div>';
    
    body.innerHTML = html;
    openModal('courseModal');
}

// ============================================
// Learning Interface - redirect to course.html
// ============================================
function openCoursePage(courseId) {
    // Close the modal first
    closeAllModals();
    // Open the standalone course page (same tab to avoid popup blocker)
    var url = 'course.html?id=' + courseId;
    console.log('Opening course page:', url);
    window.location.href = url;
}

// Keep these for backward compatibility (in case learningInterface is still in DOM)
var currentLearningCourse = null;
var currentChapterIndex = 0;

function startLearning(courseId) {
    openCoursePage(courseId);
}

function renderLearningContent() {
    if (!currentLearningCourse) return;

    var course = currentLearningCourse;
    var chapters = course.content.chapters;
    var totalChapters = chapters.length;
    var idx = currentChapterIndex;

    // Update progress bar
    var progressBar = document.getElementById('learningProgressBar');
    var progressText = document.getElementById('learningProgressText');
    if (progressBar) {
        var pct = Math.round(((idx + 1) / totalChapters) * 100);
        progressBar.style.width = pct + '%';
        if (progressText) progressText.textContent = 'Chapter ' + (idx + 1) + ' / ' + totalChapters + ' (' + pct + '%)';
    }

    // Update chapter title
    var chapterTitle = document.getElementById('learningChapterTitle');
    if (chapterTitle) chapterTitle.innerHTML = chapters[idx].title;

    // Update chapter content
    var chapterContent = document.getElementById('learningChapterContent');
    if (chapterContent) {
        chapterContent.innerHTML = chapters[idx].content || '<p>Content being prepared...</p>';
    }

    // Update sidebar navigation
    var sidebar = document.getElementById('learningSidebar');
    if (sidebar) {
        var sidebarHtml = '<div class="learning-sidebar-header"><i class="fas ' + (course.icon || 'fa-book') + '"></i> ' + course.title + '</div>';
        sidebarHtml += '<div class="learning-sidebar-chapters">';
        for (var i = 0; i < totalChapters; i++) {
            var activeClass = (i === idx) ? ' active' : '';
            var doneClass = (i < idx) ? ' done' : '';
            sidebarHtml += '<div class="learning-sidebar-chapter' + activeClass + doneClass + '" onclick="goToChapter(' + i + ')">' +
                '<span class="chapter-num">' + (i + 1) + '</span>' +
                '<span class="chapter-name">' + chapters[i].title.replace(/^第[一二三四五六七八九十]+章：/, '').replace(/^Chapter \d+:/, '') + '</span>' +
                '</div>';
        }
        sidebarHtml += '</div>';
        sidebar.innerHTML = sidebarHtml;
    }

    // Update prev/next buttons
    var prevBtn = document.getElementById('learningPrevBtn');
    var nextBtn = document.getElementById('learningNextBtn');
    if (prevBtn) prevBtn.disabled = (idx === 0);
    if (nextBtn) {
        nextBtn.disabled = (idx === totalChapters - 1);
        nextBtn.innerHTML = (idx === totalChapters - 1) ? '<i class="fas fa-flag-checkered"></i> Finish' : 'Next <i class="fas fa-arrow-right"></i>';
    }

    // Render interactive element if present
    renderInteractive(chapters[idx].interactive);
}

function goToChapter(idx) {
    if (!currentLearningCourse) return;
    var total = currentLearningCourse.content.chapters.length;
    if (idx >= 0 && idx < total) {
        currentChapterIndex = idx;
        renderLearningContent();
        // Scroll to top
        var contentArea = document.getElementById('learningContentArea');
        if (contentArea) contentArea.scrollTop = 0;
    }
}

function nextChapter() {
    if (!currentLearningCourse) return;
    var total = currentLearningCourse.content.chapters.length;
    if (currentChapterIndex < total - 1) {
        currentChapterIndex++;
        renderLearningContent();
        var contentArea = document.getElementById('learningContentArea');
        if (contentArea) contentArea.scrollTop = 0;
    } else {
        // Finished!
        exitLearning();
        showToast('Congratulations on completing the course! 🎉', 'success');
    }
}

function prevChapter() {
    if (!currentLearningCourse) return;
    if (currentChapterIndex > 0) {
        currentChapterIndex--;
        renderLearningContent();
        var contentArea = document.getElementById('learningContentArea');
        if (contentArea) contentArea.scrollTop = 0;
    }
}

function exitLearning() {
    var learningInterface = document.getElementById('learningInterface');
    if (learningInterface) {
        learningInterface.classList.remove('active');
    }
    var app = document.getElementById('app');
    if (app) app.style.display = '';
    currentLearningCourse = null;
}

function toggleLearningSidebar() {
    var sidebar = document.getElementById('learningSidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

function renderInteractive(interactive) {
    var container = document.getElementById('learningInteractive');
    if (!container) return;

    if (!interactive) {
        container.innerHTML = '';
        container.style.display = 'none';
        return;
    }

    container.style.display = 'block';

    if (interactive.type === 'quiz') {
        renderQuiz(interactive, container);
    } else if (interactive.type === 'comparison') {
        renderComparison(interactive, container);
    } else if (interactive.type === 'timeline') {
        renderTimelineInteractive(interactive, container);
    } else if (interactive.type === 'analogy') {
        renderAnalogy(interactive, container);
    } else {
        container.innerHTML = '';
        container.style.display = 'none';
    }
}

function renderQuiz(quizData, container) {
    var html = '<div class="interactive-quiz">' +
        '<h4><i class="fas fa-question-circle"></i> Quick Check</h4>' +
        '<p class="quiz-question">' + quizData.question + '</p>' +
        '<div class="quiz-options">';
    for (var i = 0; i < quizData.options.length; i++) {
        html += '<div class="quiz-option" data-index="' + i + '" onclick="checkQuizAnswer(this, ' + quizData.answer + ', ' + i + ')">' +
            '<span class="quiz-option-letter">' + String.fromCharCode(65 + i) + '</span>' +
            '<span>' + quizData.options[i] + '</span></div>';
    }
    html += '</div>';
    if (quizData.explanation) {
        html += '<div class="quiz-explanation" id="quizExplanation" style="display:none;">' +
            '<strong>Explanation:</strong> ' + quizData.explanation + '</div>';
    }
    html += '</div>';
    container.innerHTML = html;
}

function checkQuizAnswer(el, correctAnswer, selectedIndex) {
    var parent = el.parentElement;
    // Remove previous states
    parent.querySelectorAll('.quiz-option').forEach(function(opt) {
        opt.classList.remove('correct', 'wrong');
    });
    if (selectedIndex === correctAnswer) {
        el.classList.add('correct');
    } else {
        el.classList.add('wrong');
        // Show correct answer
        parent.querySelectorAll('.quiz-option').forEach(function(opt) {
            if (parseInt(opt.getAttribute('data-index')) === correctAnswer) {
                opt.classList.add('correct');
            }
        });
    }
    // Show explanation
    var exp = document.getElementById('quizExplanation');
    if (exp) exp.style.display = 'block';
}

function renderComparison(data, container) {
    var html = '<div class="interactive-comparison">' +
        '<h4><i class="fas fa-balance-scale"></i> ' + (data.title || 'Comparison') + '</h4>' +
        '<div class="comparison-grid">' +
        '<div class="comparison-card">' +
        '<h5>' + data.left.title + '</h5>' +
        '<ul>';
    data.left.points.forEach(function(p) { html += '<li>' + p + '</li>'; });
    html += '</ul></div>' +
        '<div class="comparison-card">' +
        '<h5>' + data.right.title + '</h5>' +
        '<ul>';
    data.right.points.forEach(function(p) { html += '<li>' + p + '</li>'; });
    html += '</ul></div>' +
        '</div></div>';
    container.innerHTML = html;
}

function renderTimelineInteractive(data, container) {
    var html = '<div class="interactive-timeline">' +
        '<h4><i class="fas fa-stream"></i> ' + (data.title || 'Timeline') + '</h4>' +
        '<div class="timeline-interactive-items">';
    data.items.forEach(function(item) {
        html += '<div class="timeline-interactive-item">' +
            '<span class="timeline-year-badge">' + item.year + '</span>' +
            '<span>' + item.event + '</span></div>';
    });
    html += '</div></div>';
    container.innerHTML = html;
}

function renderAnalogy(data, container) {
    var html = '<div class="interactive-analogy">' +
        '<h4><i class="fas fa-lightbulb"></i> ' + (data.title || 'Analogy') + '</h4>' +
        '<p>' + (data.scenario || '') + '</p>' +
        '<div class="analogy-steps">';
    if (data.steps) {
        data.steps.forEach(function(step) {
            html += '<div class="analogy-step">' +
                '<span class="analogy-step-label">' + step.step + '</span>' +
                '<span>' + step.desc + '</span></div>';
        });
    }
    html += '</div></div>';
    container.innerHTML = html;
}

// ============================================
// Render Papers
// ============================================
function renderPapers(filter) {
    var grid = document.getElementById('papersGrid');
    if (!grid || typeof papersData === 'undefined') return;
    
    grid.innerHTML = '';
    
    var papers = [];
    if (filter === 'all') {
        Object.values(papersData).forEach(function(arr) { papers = papers.concat(arr); });
    } else {
        // data.js 中的键名是：foundation, prompt, rag, finetuning, multimodal, agent, evaluation
        var keyMap = {
            'foundation': 'foundation',
            'prompt': 'prompt',
            'rag': 'rag',
            'finetuning': 'finetuning',
            'fineTuning': 'finetuning',
            'multimodal': 'multimodal',
            'agent': 'agent',
            'evaluation': 'evaluation'
        };
        var key = keyMap[filter] || filter;
        papers = papersData[key] || [];
    }
    
    if (papers.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem;">No papers in this category yet.</p>';
        return;
    }
    
    papers.forEach(function(paper) {
        var card = document.createElement('div');
        card.className = 'paper-card';
        var contributions = (paper.keyContribution || '').split('、').slice(0, 2);
        card.innerHTML = '<div class="paper-card-header">' +
            '<div class="paper-title">' + (paper.title || 'Unknown Title') + '</div>' +
            '<span class="paper-year">' + (paper.year || '?') + '</span></div>' +
            '<div class="paper-authors">' + (paper.authors || 'Unknown Authors') + '</div>' +
            '<div class="paper-summary">' + (paper.summary || 'No summary available') + '</div>' +
            '<div class="paper-footer"><div class="paper-tags">' +
            contributions.map(function(t) { return '<span class="paper-tag">' + t + '</span>'; }).join('') +
            '</div>' + (paper.mustRead ? '<span class="paper-must-read"><i class="fas fa-star"></i> Must Read</span>' : '') +
            '</div>';
        card.onclick = function() { openPaperDetail(paper); };
        grid.appendChild(card);
    });
    
    bindFilterButtons('.paper-filters', function(f) { renderPapers(f); });
}

function openPaperDetail(paper) {
    var modal = document.getElementById('paperModal');
    var title = document.getElementById('paperModalTitle');
    var body = document.getElementById('paperModalBody');
    
    if (!modal || !title || !body) return;
    
    title.textContent = paper.title || 'Paper Detail';
    
    body.innerHTML = '<div class="paper-detail-meta">' +
        '<span><i class="fas fa-users"></i> ' + (paper.authors || 'Unknown') + '</span>' +
        '<span><i class="fas fa-calendar"></i> ' + (paper.year || '?') + '</span>' +
        '<span><i class="fas fa-university"></i> ' + (paper.venue || '?') + '</span>' +
        '<span><i class="fas fa-quote-right"></i> Citations: ' + (paper.citation ? paper.citation.toLocaleString() : '?') + '</span>' +
        '<span><i class="fas fa-signal"></i> ' + (paper.difficulty || 'Intermediate') + '</span></div>' +
        '<h4 style="margin:1.5rem 0 0.8rem;"><i class="fas fa-align-left"></i> Abstract</h4>' +
        '<div class="paper-abstract">' + (paper.summary || 'No abstract available') + '</div>' +
        '<h4 style="margin:1.5rem 0 0.8rem;"><i class="fas fa-star"></i> Key Contributions</h4>' +
        '<div class="paper-key-contribution">' + (paper.keyContribution || 'None').replace(/、/g, '、') + '</div>' +
        (paper.url ? '<a href="' + paper.url + '" target="_blank" class="btn-paper-link"><i class="fas fa-external-link-alt"></i> View Original Paper (arXiv)</a>' : '') +
        '<div style="margin-top:2rem;display:flex;gap:1rem;flex-wrap:wrap;">' +
        '<button class="btn btn-outline" onclick="showToast(\'Notes feature in development\', \'info\')" style="flex:1;">' +
        '<i class="fas fa-sticky-note"></i> Take Notes</button>' +
        '<button class="btn btn-primary" onclick="showToast(\'Bookmark feature in development\', \'info\')" style="flex:1;">' +
        '<i class="fas fa-bookmark"></i> Bookmark</button></div>';
    
    openModal('paperModal');
}

// ============================================
// Glossary (按年份 + 对比功能)
// ============================================
var glossaryFilterYear = 'all';

function renderGlossary() {
    var grid = document.getElementById('glossaryGrid');
    if (!grid || typeof glossaryData === 'undefined') return;

    grid.innerHTML = '';

    // 按年份筛选
    var filtered = glossaryData;
    if (glossaryFilterYear !== 'all') {
        filtered = glossaryData.filter(function(item) { return item.year === glossaryFilterYear; });
    }

    // 搜索关键词
    var searchInput = document.getElementById('glossarySearch');
    var keyword = searchInput ? searchInput.value.toLowerCase().trim() : '';

    filtered.forEach(function(item, idx) {
        // 搜索过滤
        if (keyword) {
            var termLower = item.term.toLowerCase();
            var defLower = (item.definition || '').toLowerCase();
            if (termLower.indexOf(keyword) === -1 && defLower.indexOf(keyword) === -1) return;
        }

        var card = document.createElement('div');
        card.className = 'glossary-card';
        card.setAttribute('data-term', item.term.toLowerCase());
        card.setAttribute('data-year', item.year || 0);

        var yearBadge = item.year ? '<span class="glossary-year-badge">' + item.year + '</span>' : '';
        var categoryBadge = item.category ? '<span class="glossary-cat-badge">' + item.category + '</span>' : '';
        var compareBtn = item.compareWith ? '<button class="glossary-compare-btn" onclick="showTermCompare(\'' + item.term + '\', \'' + item.compareWith + '\')" title="对比 ' + item.compareWith + '"><i class="fas fa-balance-scale"></i> 对比</button>' : '';
        var relatedHtml = '';
        if (item.relatedTerms && item.relatedTerms.length > 0) {
            relatedHtml = '<div class="glossary-related">相关：' + item.relatedTerms.map(function(t) { return '<span class="glossary-related-tag">' + t + '</span>'; }).join('') + '</div>';
        }
        var backgroundHtml = item.background ? '<div class="glossary-background"><strong>📖 背景：</strong>' + item.background + '</div>' : '';
        var paperHtml = item.paper ? '<div class="glossary-paper"><strong>📄 论文：</strong>' + item.paper + (item.author ? '（' + item.author + '）' : '') + '</div>' : '';

        card.innerHTML = '<div class="glossary-term">' + yearBadge + '<i class="fas fa-book-open"></i> ' + item.term + '</div>' +
            '<div class="glossary-meta">' + categoryBadge + '</div>' +
            '<div class="glossary-definition">' + (item.definition || 'No definition') + '</div>' +
            backgroundHtml + paperHtml + relatedHtml +
            '<div class="glossary-actions">' + compareBtn + '</div>';

        // 点击查看详情
        card.onclick = function(e) {
            if (e.target.closest('.glossary-compare-btn')) return;
            showTermDetail(item);
        };
        grid.appendChild(card);
    });
}

function filterGlossary(keyword) {
    renderGlossary();
}

function setGlossaryYear(year) {
    glossaryFilterYear = year;
    // 更新按钮状态
    document.querySelectorAll('.glossary-year-btn').forEach(function(btn) {
        btn.classList.toggle('active', btn.getAttribute('data-year') == year);
    });
    renderGlossary();
}

function showTermDetail(item) {
    var html = '<div style="margin-bottom:1.5rem;">' +
        '<h3 style="color:var(--primary);margin-bottom:0.5rem;">' + item.term + '</h3>' +
        '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1rem;">' +
        (item.year ? '<span class="paper-year" style="font-size:0.85rem;">' + item.year + '</span>' : '') +
        (item.category ? '<span class="paper-tag">' + item.category + '</span>' : '') +
        '</div></div>' +
        '<div style="margin-bottom:1.5rem;">' +
        '<h4 style="margin-bottom:0.5rem;color:var(--text-primary);">定义</h4>' +
        '<p style="line-height:1.8;color:var(--text-secondary);">' + item.definition + '</p></div>';

    if (item.background) {
        html += '<div style="margin-bottom:1.5rem;">' +
            '<h4 style="margin-bottom:0.5rem;color:var(--text-primary);">📖 历史背景</h4>' +
            '<p style="line-height:1.8;color:var(--text-secondary);">' + item.background + '</p></div>';
    }
    if (item.paper) {
        html += '<div style="margin-bottom:1.5rem;">' +
            '<h4 style="margin-bottom:0.5rem;color:var(--text-primary);">📄 关键论文</h4>' +
            '<p style="color:var(--text-secondary);">' + item.paper + (item.author ? '<br><span style="color:var(--text-muted);font-size:0.9rem;">' + item.author + '</span>' : '') + '</p></div>';
    }
    if (item.relatedTerms) {
        html += '<div style="margin-bottom:1.5rem;">' +
            '<h4 style="margin-bottom:0.5rem;color:var(--text-primary);">🔗 相关术语</h4>' +
            '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;">' + item.relatedTerms.map(function(t) {
                return '<span class="paper-tag" style="cursor:pointer;" onclick="event.stopPropagation();findTerm(\'' + t + '\');">' + t + '</span>';
            }).join('') + '</div></div>';
    }
    if (item.compareWith) {
        html += '<div style="margin-top:1rem;">' +
            '<button class="btn btn-outline" style="width:100%;" onclick="event.stopPropagation();showTermCompare(\'' + item.term + '\', \'' + item.compareWith + '\');">' +
            '<i class="fas fa-balance-scale"></i> 与 ' + item.compareWith + ' 对比</button></div>';
    }

    var modal = document.getElementById('paperModal'); // 复用论文模态框
    var title = document.getElementById('paperModalTitle');
    var body = document.getElementById('paperModalBody');
    if (modal && title && body) {
        title.textContent = item.term + ' - 详细解释';
        body.innerHTML = html;
        openModal('paperModal');
    }
}

function showTermCompare(term1, term2) {
    var t1 = null, t2 = null;
    if (typeof glossaryData !== 'undefined') {
        glossaryData.forEach(function(item) {
            if (item.term === term1) t1 = item;
            if (item.term === term2) t2 = item;
        });
    }
    if (!t1 && typeof glossaryData !== 'undefined') {
        glossaryData.forEach(function(item) {
            if (item.term.indexOf(term1) !== -1) t1 = item;
        });
    }
    if (!t2 && typeof glossaryData !== 'undefined') {
        glossaryData.forEach(function(item) {
            if (item.term.indexOf(term2) !== -1) t2 = item;
        });
    }
    if (!t1 || !t2) {
        showToast('找不到对比的术语', 'error');
        return;
    }

    var html = '<div class="glossary-compare">' +
        '<h3 style="text-align:center;margin-bottom:1.5rem;"><i class="fas fa-balance-scale"></i> ' + t1.term + ' <span style="color:var(--text-muted);font-size:0.9rem;">vs</span> ' + t2.term + '</h3>' +
        '<div class="comparison-grid" style="grid-template-columns:1fr 1fr;">' +
        '<div class="comparison-card"><h5>' + t1.term + (t1.year ? ' (' + t1.year + ')' : '') + '</h5>' +
        '<p style="margin:0.5rem 0;line-height:1.8;">' + t1.definition + '</p>' +
        (t1.background ? '<p style="font-size:0.88rem;color:var(--text-muted);margin-top:0.5rem;"><strong>背景：</strong>' + t1.background + '</p>' : '') +
        '</div>' +
        '<div class="comparison-card"><h5>' + t2.term + (t2.year ? ' (' + t2.year + ')' : '') + '</h5>' +
        '<p style="margin:0.5rem 0;line-height:1.8;">' + t2.definition + '</p>' +
        (t2.background ? '<p style="font-size:0.88rem;color:var(--text-muted);margin-top:0.5rem;"><strong>背景：</strong>' + t2.background + '</p>' : '') +
        '</div></div>' +
        '<div style="margin-top:1.5rem;padding:1rem;background:var(--bg-secondary);border-radius:8px;">' +
        '<h4 style="margin-bottom:0.5rem;color:var(--primary);">💡 核心区别</h4>' +
        '<p style="line-height:1.8;color:var(--text-secondary);">' + (t1.term + ' 和 ' + t2.term + ' 的根本区别在于：' + t1.term + ' 关注『' + (t1.category || '领域A') + '』，而 ' + t2.term + ' 关注『' + (t2.category || '领域B') + '』。') + '</p>' +
        '</div></div>';

    var modal = document.getElementById('paperModal');
    var title = document.getElementById('paperModalTitle');
    var body = document.getElementById('paperModalBody');
    if (modal && title && body) {
        title.textContent = '术语对比：' + t1.term + ' vs ' + t2.term;
        body.innerHTML = html;
        openModal('paperModal');
    }
}

function findTerm(termName) {
    closeAllModals();
    // 切换到术语面板
    navigateTo('learn');
    setTimeout(function() {
        var tab = document.querySelector('.learn-tab[data-tab="glossary-panel"]');
        if (tab) tab.click();
        var search = document.getElementById('glossarySearch');
        if (search) {
            search.value = termName;
            filterGlossary(termName);
        }
    }, 300);
}

// ============================================
// Resources
// ============================================
function renderResources() {
    var container = document.getElementById('resourcesContainer');
    if (!container || typeof learningResources === 'undefined') return;
    
    var html = '';
    
    if (learningResources.courses) {
        html += '<div class="resource-section"><h3><i class="fas fa-graduation-cap"></i> Recommended Courses</h3><div class="resource-cards">';
        learningResources.courses.forEach(function(r) {
            html += '<div class="resource-card"><h4>' + r.name + '</h4>' +
                '<p>' + (r.free ? 'Free Course' : 'Paid Course') + '</p>' +
                '<a href="' + r.url + '" target="_blank"><i class="fas fa-external-link-alt"></i> Visit Course</a></div>';
        });
        html += '</div></div>';
    }
    
    if (learningResources.tools) {
        html += '<div class="resource-section" style="margin-top:2rem;"><h3><i class="fas fa-tools"></i> Development Tools</h3><div class="resource-cards">';
        learningResources.tools.forEach(function(r) {
            html += '<div class="resource-card"><h4>' + r.name + '</h4>' +
                '<a href="' + r.url + '" target="_blank"><i class="fas fa-external-link-alt"></i> Visit GitHub</a></div>';
        });
        html += '</div></div>';
    }
    
    container.innerHTML = html;
}

// ============================================
// Models
// ============================================
function renderModels(filter) {
    var grid = document.getElementById('modelsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    var filtered = filter === 'all' ? modelsData : modelsData.filter(function(m) { return m.category === filter; });
    
    filtered.forEach(function(model) {
        var card = document.createElement('div');
        card.className = 'model-card';
        var tagsHtml = (model.tags || []).map(function(t) { return '<span class="tag">' + t + '</span>'; }).join('');
        card.innerHTML = '<div class="model-header">' +
            '<div class="model-logo" style="background:' + (model.color || 'var(--primary)') + ';">' +
            '<i class="fas fa-robot"></i></div>' +
            '<div class="model-info"><h3>' + (model.name || 'Unknown') + '</h3>' +
            '<span>' + (model.developer || '?') + ' · ' + (model.release || '?') + '</span></div></div>' +
            '<p class="model-desc">' + (model.description || 'No description') + '</p>' +
            '<div class="model-tags">' + tagsHtml + '</div>' +
            '<div class="model-stats">' +
            '<div class="model-stat"><span class="model-stat-label">Params</span>' +
            '<span class="model-stat-value">' + (model.params || '?') + '</span></div>' +
            '<div class="model-stat"><span class="model-stat-label">Context</span>' +
            '<span class="model-stat-value">' + (model.context || '?') + '</span></div></div>';
        card.onclick = function() { openModelDetail(model); };
        grid.appendChild(card);
    });
    
    bindFilterButtons('.model-filters', function(f) { renderModels(f); });
}

function openModelDetail(model) {
    showToast('Viewing details for ' + model.name, 'info');
}

// ============================================
// AI Chat
// ============================================
function initSliders() {
    var temp = document.getElementById('temperature');
    var tempVal = document.getElementById('tempValue');
    if (temp && tempVal) {
        temp.oninput = function() { tempVal.textContent = temp.value; };
    }
    
    var tokens = document.getElementById('maxTokens');
    var tokenVal = document.getElementById('tokenValue');
    if (tokens && tokenVal) {
        tokens.oninput = function() { tokenVal.textContent = tokens.value; };
    }
}

function sendMessage() {
    var input = document.getElementById('userInput');
    if (!input) return;
    var text = input.value.trim();
    if (!text) return;
    
    addMessage('user', text);
    input.value = '';
    input.style.height = 'auto';
    
    var typing = document.createElement('div');
    typing.className = 'message assistant-message';
    typing.innerHTML = '<div class="message-avatar"><i class="fas fa-robot"></i></div>' +
        '<div class="message-content"><p><i class="fas fa-ellipsis-h"></i> AI is thinking...</p></div>';
    var chatMsgs = document.getElementById('chatMessages');
    if (chatMsgs) chatMsgs.appendChild(typing);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
    
    setTimeout(function() {
        typing.remove();
        var model = document.getElementById('modelSelect')?.value || 'gpt-4';
        var response = getMockResponse(model, text);
        addMessage('assistant', response);
    }, 800 + Math.random() * 1200);
}

function addMessage(role, content) {
    var container = document.getElementById('chatMessages');
    if (!container) return;
    
    var msg = document.createElement('div');
    msg.className = 'message ' + role + '-message';
    
    var icon = role === 'user' ? 'fa-user' : 'fa-robot';
    var avatarBg = role === 'user' ? 'var(--gradient-primary)' : 'var(--bg-tertiary)';
    var iconColor = role === 'user' ? 'white' : 'var(--primary)';
    
    var html = content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>');
    
    msg.innerHTML = '<div class="message-avatar" style="background:' + avatarBg + ';color:' + iconColor + ';">' +
        '<i class="fas ' + icon + '"></i></div>' +
        '<div class="message-content">' + html + '</div>';
    
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

function getMockResponse(model, userMsg) {
    var msg = userMsg.toLowerCase();
    
    if (msg.indexOf('transformer') !== -1 || msg.indexOf('attention') !== -1) {
        return '<strong>About Transformer:</strong><br><br>' +
            'Transformer is a model architecture proposed by Google in 2017. Its core innovation is the <strong>Self-Attention</strong> mechanism.<br><br>' +
            '<strong>Key Formula:</strong><br>Attention(Q,K,V) = softmax(QK<sup>T</sup>/√d<sub>k</sub>)V<br><br>' +
            '<strong>Main Advantages:</strong><br>' +
            '1. Parallel training (unlike RNN)<br>' +
            '2. Strong long-range dependency modeling<br>' +
            '3. Foundation for GPT, BERT, LLaMA, etc.<br><br>' +
            'Recommended paper: <em>Attention Is All You Need</em>';
    }
    
    if (msg.indexOf('prompt') !== -1 || msg.indexOf('提示') !== -1) {
        return '<strong>About Prompt Engineering:</strong><br><br>' +
            'Prompt engineering is the technique of designing inputs to guide AI to produce desired outputs.<br><br>' +
            '<strong>Core Techniques:</strong><br>' +
            '1. <strong>Zero-shot</strong>: Ask directly<br>' +
            '2. <strong>Few-shot</strong>: Provide examples<br>' +
            '3. <strong>Chain-of-Thought</strong>: Let the model show reasoning steps<br>' +
            '4. <strong>Role Prompting</strong>: Make the model play a specific role<br><br>' +
            '<em>Tip: Check the "Prompt Template Library" tab in the AI Lab!</em>';
    }
    
    var responses = [
        'This is a great question! Thank you for asking.<br><br>' +
        'The AI field is developing rapidly. I recommend starting with the basics and systematically studying.<br>' +
        'You can:<br>1. View complete courses in "Learning Center"<br>2. Read classic papers in "Paper Reading"<br>3. Test your knowledge with "Knowledge Quiz"<br><br>' +
        'What specific concept would you like me to explain?',
        
        'Thank you for your question!<br><br>' +
        'The AI field includes many areas:<br>' +
        '• <strong>Large Language Models</strong> (LLM): GPT, Claude, LLaMA, etc.<br>' +
        '• <strong>Multimodal Models</strong>: CLIP, DALL-E, LLaVA, etc.<br>' +
        '• <strong>AI Agents</strong>: Autonomous planning and execution<br><br>' +
        'I recommend mastering Transformer architecture first, then learning prompt engineering and RAG.<br><br>' +
        'Which concept would you like me to explain in detail?'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function clearChat() {
    var container = document.getElementById('chatMessages');
    if (!container) return;
    
    container.innerHTML = '<div class="message system-message">' +
        '<div class="message-avatar"><i class="fas fa-info-circle"></i></div>' +
        '<div class="message-content"><p><strong>Chat cleared.</strong></p>' +
        '<p>You can ask any questions about AI and LLMs here!</p></div></div>';
    showToast('Chat cleared', 'success');
}

// Input handler
document.addEventListener('DOMContentLoaded', function() {
    var input = document.getElementById('userInput');
    if (input) {
        input.addEventListener('input', function() {
            input.style.height = 'auto';
            input.style.height = Math.min(input.scrollHeight, 120) + 'px';
        });
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
});

// ============================================
// Prompt Templates
// ============================================
function usePrompt(element) {
    var text = element.querySelector('p')?.textContent || element.textContent;
    var input = document.getElementById('userInput');
    if (input) {
        input.value = text;
        input.focus();
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 120) + 'px';
        navigateTo('playground');
        showToast('Prompt template loaded into input', 'success');
    }
}

// ============================================
// Code Generation
// ============================================
function generateCode() {
    var desc = document.getElementById('codeDescription')?.value?.trim();
    var lang = document.getElementById('codeLanguage')?.value || 'python';
    
    if (!desc) {
        showToast('Please describe the functionality you need', 'error');
        return;
    }
    
    var output = document.getElementById('codeOutput');
    if (!output) return;
    
    var code = getCodeTemplate(lang, desc);
    
    output.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">' +
        '<span style="color:#94a3b8;font-size:0.88rem;"><i class="fas fa-code"></i> ' + lang.toUpperCase() + '</span>' +
        '<button class="btn btn-outline" style="font-size:0.8rem;padding:0.3rem 0.8rem;" onclick="copyCode()">' +
        '<i class="fas fa-copy"></i> Copy Code</button></div>' +
        '<pre><code>' + escapeHtml(code) + '</code></pre>' +
        '<div style="margin-top:1rem;padding:1rem;background:rgba(99,102,241,0.08);border-radius:8px;font-size:0.88rem;">' +
        '<strong><i class="fas fa-lightbulb"></i> Note:</strong> This is sample code generated based on your description. ' +
        'Please adjust parameters and error handling according to your specific needs in production.</div>';
    
    showToast('Code generated! (Demo mode)', 'success');
}

function getCodeTemplate(lang, desc) {
    var templates = {
        'python': '# ' + desc + '\nimport os\nimport json\nfrom typing import List, Dict, Optional\n\n\ndef main():\n    """\n    Main function: ' + desc + '\n    """\n    print("=" * 50)\n    print(f"Running task: ' + desc + '")\n    print("=" * 50)\n    \n    try:\n        # TODO: Implement logic\n        data = load_data()\n        result = process_data(data)\n        save_result(result)\n        print("✅ Done!")\n        \n    except Exception as e:\n        print(f"❌ Error: {e}")\n        raise\n\ndef load_data() -> List[Dict]:\n    """Load data"""\n    print("📂 Loading data...")\n    return []\n\ndef process_data(data: List[Dict]) -> Dict:\n    """Process data"""\n    print("⚙️ Processing data...")\n    return {"status": "success"}\n\ndef save_result(result: Dict) -> None:\n    """Save result"""\n    print("💾 Saving result...")\n\nif __name__ == "__main__":\n    main()\n',
        'javascript': '// ' + desc + '\nconst fs = require("fs");\n\nasync function main() {\n    console.log("=".repeat(50));\n    console.log("Running task: ' + desc + '");\n    console.log("=".repeat(50));\n    \n    try {\n        const data = await loadData();\n        const result = await processData(data);\n        await saveResult(result);\n        console.log("✅ Done!");\n    } catch (error) {\n        console.error("❌ Error:", error.message);\n    }\n}\n\nmain().catch(console.error);\n'
    };
    
    return templates[lang] || templates['python'];
}

function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function copyCode() {
    var code = document.querySelector('#codeOutput code');
    if (code) {
        navigator.clipboard.writeText(code.textContent).then(function() {
            showToast('Code copied to clipboard', 'success');
        }).catch(function() {
            showToast('Copy failed, please select and copy manually', 'error');
        });
    }
}

// ============================================
// Quiz
// ============================================
var quizState = {
    category: 'foundation',
    difficulty: 'easy',
    total: 10,
    current: 0,
    questions: [],
    answers: [],
    correct: 0,
    startTime: null,
    timer: null
};

function startQuiz() {
    var cat = document.getElementById('quizCategory')?.value || 'foundation';
    var diff = document.querySelector('.diff-btn.active')?.getAttribute('data-diff') || 'easy';
    var total = parseInt(document.querySelector('.count-btn.active')?.getAttribute('data-count')) || 10;
    
    var allQ = getAllQuestions(cat);
    if (allQ.length === 0) {
        showToast('No questions in this category, please select another', 'error');
        return;
    }
    
    var questions = shuffleArray(allQ.slice(0)).slice(0, Math.min(total, allQ.length));
    
    quizState = {
        category: cat,
        difficulty: diff,
        total: questions.length,
        current: 0,
        questions: questions,
        answers: new Array(questions.length).fill(null),
        correct: 0,
        startTime: new Date(),
        timer: null
    };
    
    document.getElementById('quizWelcome').style.display = 'none';
    document.getElementById('quizActive').style.display = 'block';
    document.getElementById('quizResult').style.display = 'none';
    
    startTimer();
    showQuestion();
    showToast('Quiz started! Good luck!', 'info');
}

function getAllQuestions(category) {
    var foundationQ = [
        { q: "When was the Transformer model proposed?", options: ["2015", "2017", "2019", "2021"], answer: 1, explanation: "Transformer was proposed in 2017." },
        { q: "Which is NOT a common activation function?", options: ["ReLU", "Sigmoid", "Softmax", "Linear"], answer: 3, explanation: "Linear is not an activation function." },
        { q: "Which part of Transformer does BERT use?", options: ["Encoder", "Decoder", "Encoder-Decoder", "None"], answer: 0, explanation: "BERT uses only the Encoder part." },
        { q: "Which part does GPT use?", options: ["Encoder", "Decoder", "Encoder-Decoder", "None"], answer: 1, explanation: "GPT uses the Decoder part (Causal Decoder)." },
        { q: "What is a Token in LLMs?", options: ["Full sentence", "Basic unit of text", "Whole document", "Model parameter"], answer: 1, explanation: "Token is the basic unit after text is tokenized." },
        { q: "What does Temperature control?", options: ["Speed", "Randomness", "Length", "Language"], answer: 1, explanation: "Higher temperature = more random outputs." },
        { q: "Which model is open-source?", options: ["GPT-4", "Claude", "LLaMA", "All above"], answer: 2, explanation: "LLaMA is open-source from Meta." },
        { q: "What does Self-Attention do?", options: ["Reduce params", "Capture dependencies", "Speed up training", "Reduce memory"], answer: 1, explanation: "Self-Attention captures dependencies between positions." },
        { q: "What is LoRA's core idea?", options: ["Full fine-tuning", "Low-rank adaptation", "Quantization", "Knowledge distillation"], answer: 1, explanation: "LoRA uses low-rank matrices for efficient fine-tuning." },
        { q: "What does RAG stand for?", options: ["Retrieval-Augmented Generation", "Recursive Attention Graph", "Reinforced Agent Generator", "None"], answer: 0, explanation: "RAG = Retrieval-Augmented Generation." }
    ];
    
    var mapping = {
        'foundation': foundationQ,
        'architecture': foundationQ.slice(0, 6),
        'prompt': [
            { q: "What is Chain-of-Thought for?", options: ["Fewer tokens", "Better reasoning", "Faster speed", "Lower cost"], answer: 1, explanation: "CoT improves reasoning by showing steps." },
            { q: "What is Few-shot Prompting?", options: ["Provide examples", "Use few tokens", "Train on small data", "Call few APIs"], answer: 0, explanation: "Few-shot provides input-output examples." }
        ],
        'rag': [
            { q: "What is RAG's main benefit?", options: ["Faster inference", "Reduce hallucinations", "Smaller model", "Higher throughput"], answer: 1, explanation: "RAG reduces hallucinations by retrieving facts." }
        ],
        'finetuning': [
            { q: "What is QLoRA's innovation?", options: ["Full fine-tuning", "4-bit + LoRA", "Knowledge distillation", "Pruning"], answer: 1, explanation: "QLoRA combines 4-bit quantization with LoRA." }
        ],
        'agent': [
            { q: "What defines an AI Agent?", options: ["Large params", "Autonomous action", "Multimodal", "Real-time"], answer: 1, explanation: "Agents can perceive, decide, and act autonomously." }
        ]
    };
    
    return mapping[category] || foundationQ;
}

function showQuestion() {
    var questions = quizState.questions;
    var current = quizState.current;
    var total = quizState.total;
    var q = questions[current];
    
    document.getElementById('currentQuestion').textContent = current + 1;
    document.getElementById('totalQuestions').textContent = total;
    document.getElementById('quizProgressBar').style.width = ((current + 1) / total * 100) + '%';
    
    document.getElementById('quizQuestion').innerHTML = '<h3>' + q.q + '</h3>';
    
    var optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';
    
    q.options.forEach(function(opt, i) {
        var el = document.createElement('div');
        el.className = 'quiz-option';
        if (quizState.answers[current] === i) el.classList.add('selected');
        el.innerHTML = '<div class="option-label">' + String.fromCharCode(65 + i) + '</div><span>' + opt + '</span>';
        el.onclick = function() { selectAnswer(i); };
        optionsContainer.appendChild(el);
    });
    
    document.getElementById('prevBtn').disabled = current === 0;
    
    var isLast = current === total - 1;
    document.getElementById('nextBtn').innerHTML = isLast ?
        '<i class="fas fa-check"></i> Submit Quiz' :
        'Next <i class="fas fa-arrow-right"></i>';
}

function selectAnswer(index) {
    quizState.answers[quizState.current] = index;
    document.querySelectorAll('.quiz-option').forEach(function(opt, i) {
        opt.classList.remove('selected');
        if (i === index) opt.classList.add('selected');
    });
}

function nextQuestion() {
    var current = quizState.current;
    var total = quizState.total;
    var answers = quizState.answers;
    
    if (answers[current] === null) {
        showToast('Please select an answer first', 'error');
        return;
    }
    
    if (current === total - 1) {
        submitQuiz();
    } else {
        quizState.current++;
        showQuestion();
    }
}

function prevQuestion() {
    if (quizState.current > 0) {
        quizState.current--;
        showQuestion();
    }
}

function submitQuiz() {
    clearInterval(quizState.timer);
    
    var questions = quizState.questions;
    var answers = quizState.answers;
    var correct = 0;
    questions.forEach(function(q, i) {
        if (answers[i] === q.answer) correct++;
    });
    
    var score = Math.round(correct / questions.length * 100);
    var timeElapsed = Math.round((new Date() - quizState.startTime) / 1000);
    
    showQuizResult(score, correct, questions.length, timeElapsed);
}

function showQuizResult(score, correct, total, time) {
    document.getElementById('quizActive').style.display = 'none';
    document.getElementById('quizWelcome').style.display = 'none';
    
    var result = document.getElementById('quizResult');
    result.style.display = 'block';
    
    var mins = Math.floor(time / 60);
    var secs = time % 60;
    
    var emoji = '📚';
    var message = 'Please start learning from the basics!';
    if (score >= 90) { emoji = '🎉'; message = 'Excellent! You have deep understanding of AI!'; }
    else if (score >= 70) { emoji = '👍'; message = 'Good job! Keep learning to master more!'; }
    else if (score >= 50) { emoji = '💪'; message = 'Keep going! Review the course materials!'; }
    
    result.innerHTML = '<div style="font-size:4rem;margin-bottom:1rem;">' + emoji + '</div>' +
        '<h3 style="font-size:2rem;margin-bottom:0.5rem;">Quiz Complete!</h3>' +
        '<p style="color:var(--text-secondary);margin-bottom:2rem;">' + message + '</p>' +
        '<div class="result-circle" style="background:conic-gradient(var(--primary) ' + (score * 3.6) + 'deg, var(--bg-tertiary) 0deg);">' +
        '<div style="position:absolute;width:144px;height:144px;background:var(--bg-card);border-radius:50%;"></div>' +
        '<div class="result-score">' + score + '</div></div>' +
        '<div class="result-details">' +
        '<div class="result-detail"><div class="result-detail-value">' + correct + '/' + total + '</div>' +
        '<div class="result-detail-label">Correct</div></div>' +
        '<div class="result-detail"><div class="result-detail-value">' + mins + ':' + secs.toString().padStart(2, '0') + '</div>' +
        '<div class="result-detail-label">Time</div></div></div>' +
        '<div style="display:flex;gap:1rem;justify-content:center;margin-top:2rem;flex-wrap:wrap;">' +
        '<button class="btn btn-outline" onclick="resetQuiz()"><i class="fas fa-redo"></i> Retry</button>' +
        '<button class="btn btn-primary" onclick="navigateTo(\'learn\')"><i class="fas fa-book"></i> Continue Learning</button></div>';
}

function resetQuiz() {
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('quizWelcome').style.display = 'block';
}

function startTimer() {
    var el = document.getElementById('quizTimer');
    quizState.startTime = new Date();
    quizState.timer = setInterval(function() {
        var elapsed = Math.round((new Date() - quizState.startTime) / 1000);
        var m = Math.floor(elapsed / 60);
        var s = elapsed % 60;
        el.textContent = m.toString().padStart(2, '0') + ':' + s.toString().padStart(2, '0');
    }, 1000);
}

// Difficulty and count buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.diff-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.diff-btn').forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
        });
    });
    document.querySelectorAll('.count-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.count-btn').forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
        });
    });
});

// ============================================
// Model Compare
// ============================================
function initCompareCheckboxes() {
    var checkboxes = document.querySelectorAll('.model-checkbox input');
    [0, 1, 2].forEach(function(i) { if (checkboxes[i]) checkboxes[i].checked = true; });
    updateCompare();
}

function updateCompare() {
    var selected = [];
    document.querySelectorAll('.model-checkbox input:checked').forEach(function(cb) {
        selected.push(cb.value);
    });
    
    if (selected.length < 2) {
        document.getElementById('compareResult').innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:2rem;">Please select at least 2 models</p>';
        document.getElementById('radarContainer').style.display = 'none';
        return;
    }
    
    renderCompareTable(selected);
    renderRadarChart(selected);
}

function renderCompareTable(selectedIds) {
    var selectedModels = modelsData.filter(function(m) { return selectedIds.indexOf(m.id) !== -1; });
    var container = document.getElementById('compareResult');
    
    var html = '<table class="compare-table"><thead><tr><th>Item</th>';
    selectedModels.forEach(function(m) {
        html += '<th style="color:' + (m.color || 'var(--primary)') + ';">' + m.name + '</th>';
    });
    html += '</tr></thead><tbody>';
    
    var rows = [
        { label: 'Developer', key: 'developer' },
        { label: 'Release', key: 'release' },
        { label: 'Parameters', key: 'params' },
        { label: 'Context', key: 'context' },
        { label: 'Type', key: 'category', format: function(v) {
            var map = { llm:'LLM', image:'Image', audio:'Audio', video:'Video', code:'Code', multimodal:'Multimodal' };
            return map[v] || v;
        }}
    ];
    
    rows.forEach(function(row) {
        html += '<tr><td style="font-weight:600;">' + row.label + '</td>';
        selectedModels.forEach(function(m) {
            var val = m[row.key] || '?';
            if (row.format) val = row.format(val);
            html += '<td>' + val + '</td>';
        });
        html += '</tr>';
    });
    
    html += '<tr><td style="font-weight:600;">Features</td>';
    selectedModels.forEach(function(m) {
        html += '<td>' + (m.tags || []).join(', ') + '</td>';
    });
    html += '</tr>';
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function renderRadarChart(selectedIds) {
    var container = document.getElementById('radarContainer');
    var canvas = document.getElementById('radarChart');
    if (!canvas) return;
    
    var ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 400;
    ctx.clearRect(0, 0, 600, 400);
    
    var selectedModels = modelsData.filter(function(m) { return selectedIds.indexOf(m.id) !== -1; });
    var centerX = 300, centerY = 200, radius = 140;
    var dims = ['Reasoning', 'Creativity', 'Coding', 'Multilingual', 'Knowledge', 'Understanding'];
    var numD = dims.length;
    
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (var r = 1; r <= 5; r++) {
        ctx.beginPath();
        for (var i = 0; i <= numD; i++) {
            var angle = (Math.PI * 2 * i) / numD - Math.PI / 2;
            var x = centerX + (radius * r / 5) * Math.cos(angle);
            var y = centerY + (radius * r / 5) * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
    
    ctx.fillStyle = '#475569';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    for (var i = 0; i < numD; i++) {
        var angle = (Math.PI * 2 * i) / numD - Math.PI / 2;
        var x = centerX + (radius + 25) * Math.cos(angle);
        var y = centerY + (radius + 25) * Math.sin(angle);
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
        ctx.stroke();
        ctx.fillText(dims[i], x, y + 4);
    }
    
    var colors = ['#6366f1', '#06b6d4', '#f59e0b', '#ef4444', '#10b981', '#8b5cf6'];
    var mockData = {
        'gpt4': [95, 90, 92, 88, 94, 90],
        'claude': [92, 85, 80, 85, 88, 95],
        'gemini': [88, 92, 85, 90, 90, 88],
        'llama': [82, 75, 80, 78, 85, 75],
        'qwen': [85, 78, 82, 95, 80, 82],
        'ernie': [84, 76, 78, 92, 82, 86]
    };
    
    selectedModels.forEach(function(model, idx) {
        var data = mockData[model.id] || [80, 80, 80, 80, 80, 80];
        ctx.fillStyle = colors[idx % colors.length] + '30';
        ctx.strokeStyle = colors[idx % colors.length];
        ctx.lineWidth = 2;
        
        ctx.beginPath();
        data.forEach(function(val, i) {
            var angle = (Math.PI * 2 * i) / numD - Math.PI / 2;
            var r = radius * val / 100;
            var x = centerX + r * Math.cos(angle);
            var y = centerY + r * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    });
    
    ctx.textAlign = 'left';
    selectedModels.forEach(function(model, idx) {
        var y = 20 + idx * 22;
        ctx.fillStyle = colors[idx % colors.length];
        ctx.fillRect(20, y - 8, 14, 14);
        ctx.fillStyle = '#475569';
        ctx.font = '13px sans-serif';
        ctx.fillText(model.name, 40, y + 4);
    });
    
    container.style.display = 'block';
}

// ============================================
// Modals
// ============================================
function openModal(modalId) {
    var modal = document.getElementById(modalId);
    var overlay = document.getElementById('modalOverlay');
    if (modal) modal.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    var overlay = document.getElementById('modalOverlay');
    if (modal) modal.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(function(m) { m.classList.remove('active'); });
    var overlay = document.getElementById('modalOverlay');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', function() {
    var overlay = document.getElementById('modalOverlay');
    if (overlay) overlay.addEventListener('click', closeAllModals);
});

// ============================================
// Feature Tabs
// ============================================
function initFeatureTabs() {
    document.querySelectorAll('.feature-tab').forEach(function(tab) {
        tab.addEventListener('click', function() {
            var tabId = tab.getAttribute('data-tab');
            document.querySelectorAll('.feature-tab').forEach(function(t) { t.classList.remove('active'); });
            tab.classList.add('active');
            document.querySelectorAll('.feature-panel').forEach(function(p) { p.classList.remove('active'); });
            var panel = document.getElementById(tabId);
            if (panel) panel.classList.add('active');
        });
    });
}

// ============================================
// Toast
// ============================================
function showToast(message, type) {
    type = type || 'info';
    var container = document.getElementById('toastContainer');
    if (!container) return;
    
    var toast = document.createElement('div');
    toast.className = 'toast ' + type;
    
    var icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    toast.innerHTML = '<i class="fas ' + (icons[type] || icons.info) + '"></i><span>' + message + '</span>';
    
    container.appendChild(toast);
    setTimeout(function() {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(80px)';
        setTimeout(function() { toast.remove(); }, 300);
    }, 3000);
}

// ============================================
// Utilities
// ============================================
function shuffleArray(arr) {
    var a = arr.slice(0);
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }
    return a;
}

console.log('AI Learning Platform loaded successfully!');
console.log('Modules: Courses | Papers | Glossary | AI Lab | Quiz | Model Compare');
