/**
 * 最小测试版本 - 只保留课程1和必要的变量定义
 */
const fullCoursesData = [
    {
        id: 1,
        title: "AI 大模型基础入门",
        description: "测试课程",
        category: "basic",
        icon: "fa-seedling",
        duration: "4小时",
        lessons: 8,
        level: "basic",
        content: {
            overview: "测试",
            chapters: [
                {
                    title: "测试章节",
                    content: "<p>测试内容</p>",
                    interactive: {"type":"quiz","question":"测试？","options":["是","否"],"answer":0,"explanation":"测试"}
                }
            ],
            papers: [],
            exercises: []
        }
    }
];

const papersData = {};
const glossaryData = [];
const modelsData = [];

console.log('Minimal data loaded');
