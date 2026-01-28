/**
 * 简历生成器 - 核心交互逻辑
 * 包含表单管理、预览更新和PDF导出功能
 */

// ===================================
// 数据管理
// ===================================

/**
 * 全局数据结构，存储用户输入的所有简历信息
 */
const resumeData = {
    personal: {
        name: '',
        title: '',
        email: '',
        phone: '',
        address: '',
        summary: ''
    },
    education: [],
    experience: [],
    skills: []
};

// 用于生成唯一ID
let itemIdCounter = 0;

// ===================================
// 表单初始化
// ===================================

/**
 * 页面加载完成后初始化应用
 *  - 添加初始示例数据帮助用户理解
 */
document.addEventListener('DOMContentLoaded', function() {
    // 添加一条示例教育经历
    addEducation();
    // 添加一条示例工作经验
    addExperience();
    // 添加几个示例技能
    addSkill();
    addSkill();
    
    // 初始更新预览
    updatePreview();
});

// ===================================
// 教育经历管理
// ===================================

/**
 * 添加一条教育经历
 * 创建表单元素并添加到列表中
 */
function addEducation() {
    const id = ++itemIdCounter;
    const container = document.getElementById('education-list');
    
    // 存储数据
    resumeData.education.push({
        id: id,
        school: '',
        degree: '',
        major: '',
        startDate: '',
        endDate: ''
    });
    
    // 创建表单元素
    const itemHtml = `
        <div class="dynamic-item" id="education-${id}">
            <div class="item-header">
                <span class="item-title">教育经历 #${resumeData.education.length}</span>
                <button type="button" class="remove-btn" onclick="removeEducation(${id})">删除</button>
            </div>
            <div class="item-grid">
                <div class="input-group">
                    <label>学校名称</label>
                    <input type="text" placeholder="如：北京大学" 
                           onchange="updateEducationData(${id}, 'school', this.value)"
                           oninput="updateEducationData(${id}, 'school', this.value)">
                </div>
                <div class="input-group">
                    <label>学位</label>
                    <input type="text" placeholder="如：本科 / 硕士" 
                           onchange="updateEducationData(${id}, 'degree', this.value)"
                           oninput="updateEducationData(${id}, 'degree', this.value)">
                </div>
                <div class="input-group">
                    <label>专业</label>
                    <input type="text" placeholder="如：计算机科学" 
                           onchange="updateEducationData(${id}, 'major', this.value)"
                           oninput="updateEducationData(${id}, 'major', this.value)">
                </div>
                <div class="input-group">
                    <label>时间</label>
                    <input type="text" placeholder="如：2018.09 - 2022.06" 
                           onchange="updateEducationData(${id}, 'date', this.value)"
                           oninput="updateEducationData(${id}, 'date', this.value)">
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', itemHtml);
    updatePreview();
}

/**
 * 更新教育经历数据
 * @param {number} id - 条目ID
 * @param {string} field - 字段名
 * @param {string} value - 新值
 */
function updateEducationData(id, field, value) {
    const item = resumeData.education.find(e => e.id === id);
    if (item) {
        item[field] = value;
        updatePreview();
    }
}

/**
 * 删除教育经历
 * @param {number} id - 条目ID
 */
function removeEducation(id) {
    resumeData.education = resumeData.education.filter(e => e.id !== id);
    const element = document.getElementById(`education-${id}`);
    if (element) {
        element.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => element.remove(), 300);
    }
    updatePreview();
}

// ===================================
// 工作经验管理
// ===================================

/**
 * 添加一条工作经验
 */
function addExperience() {
    const id = ++itemIdCounter;
    const container = document.getElementById('experience-list');
    
    resumeData.experience.push({
        id: id,
        company: '',
        position: '',
        date: '',
        description: ''
    });
    
    const itemHtml = `
        <div class="dynamic-item" id="experience-${id}">
            <div class="item-header">
                <span class="item-title">工作经验 #${resumeData.experience.length}</span>
                <button type="button" class="remove-btn" onclick="removeExperience(${id})">删除</button>
            </div>
            <div class="item-grid">
                <div class="input-group">
                    <label>公司名称</label>
                    <input type="text" placeholder="如：阿里巴巴" 
                           onchange="updateExperienceData(${id}, 'company', this.value)"
                           oninput="updateExperienceData(${id}, 'company', this.value)">
                </div>
                <div class="input-group">
                    <label>职位</label>
                    <input type="text" placeholder="如：高级前端工程师" 
                           onchange="updateExperienceData(${id}, 'position', this.value)"
                           oninput="updateExperienceData(${id}, 'position', this.value)">
                </div>
                <div class="input-group">
                    <label>时间</label>
                    <input type="text" placeholder="如：2022.07 - 至今" 
                           onchange="updateExperienceData(${id}, 'date', this.value)"
                           oninput="updateExperienceData(${id}, 'date', this.value)">
                </div>
                <div class="input-group full-width">
                    <label>工作描述</label>
                    <textarea rows="3" placeholder="描述您的主要职责和成就..."
                              onchange="updateExperienceData(${id}, 'description', this.value)"
                              oninput="updateExperienceData(${id}, 'description', this.value)"></textarea>
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', itemHtml);
    updatePreview();
}

/**
 * 更新工作经验数据
 */
function updateExperienceData(id, field, value) {
    const item = resumeData.experience.find(e => e.id === id);
    if (item) {
        item[field] = value;
        updatePreview();
    }
}

/**
 * 删除工作经验
 */
function removeExperience(id) {
    resumeData.experience = resumeData.experience.filter(e => e.id !== id);
    const element = document.getElementById(`experience-${id}`);
    if (element) {
        element.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => element.remove(), 300);
    }
    updatePreview();
}

// ===================================
// 技能特长管理
// ===================================

/**
 * 添加一项技能
 */
function addSkill() {
    const id = ++itemIdCounter;
    const container = document.getElementById('skills-list');
    
    resumeData.skills.push({
        id: id,
        name: '',
        level: 3
    });
    
    const itemHtml = `
        <div class="dynamic-item skill-item" id="skill-${id}">
            <input type="text" placeholder="技能名称" 
                   onchange="updateSkillData(${id}, 'name', this.value)"
                   oninput="updateSkillData(${id}, 'name', this.value)">
            <select onchange="updateSkillData(${id}, 'level', parseInt(this.value))">
                <option value="1">入门</option>
                <option value="2">初级</option>
                <option value="3" selected>中级</option>
                <option value="4">高级</option>
                <option value="5">精通</option>
            </select>
            <button type="button" class="remove-btn" onclick="removeSkill(${id})">×</button>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', itemHtml);
    updatePreview();
}

/**
 * 更新技能数据
 */
function updateSkillData(id, field, value) {
    const item = resumeData.skills.find(s => s.id === id);
    if (item) {
        item[field] = value;
        updatePreview();
    }
}

/**
 * 删除技能
 */
function removeSkill(id) {
    resumeData.skills = resumeData.skills.filter(s => s.id !== id);
    const element = document.getElementById(`skill-${id}`);
    if (element) {
        element.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => element.remove(), 300);
    }
    updatePreview();
}

// ===================================
// 预览更新
// ===================================

/**
 * 更新简历预览
 * 将表单数据实时渲染到预览区域
 */
function updatePreview() {
    // 更新个人信息
    const name = document.getElementById('name').value || '您的姓名';
    const title = document.getElementById('title').value || '您的职位';
    const email = document.getElementById('email').value || 'email@example.com';
    const phone = document.getElementById('phone').value || '138-xxxx-xxxx';
    const address = document.getElementById('address').value || '所在城市';
    const summary = document.getElementById('summary').value || '在这里添加您的个人简介，包括您的专业背景、核心能力和职业目标。';
    
    document.getElementById('preview-name').textContent = name;
    document.getElementById('preview-title').textContent = title;
    document.getElementById('preview-email').innerHTML = `<i>📧</i> ${email}`;
    document.getElementById('preview-phone').innerHTML = `<i>📱</i> ${phone}`;
    document.getElementById('preview-address').innerHTML = `<i>📍</i> ${address}`;
    document.getElementById('preview-summary').textContent = summary;
    
    // 更新教育经历
    updateEducationPreview();
    
    // 更新工作经验
    updateExperiencePreview();
    
    // 更新技能
    updateSkillsPreview();
}

/**
 * 更新教育经历预览
 */
function updateEducationPreview() {
    const container = document.getElementById('preview-education');
    const validEducation = resumeData.education.filter(e => e.school || e.degree || e.major);
    
    if (validEducation.length === 0) {
        container.innerHTML = `
            <div class="resume-item placeholder-item">
                <p class="placeholder-text">点击左侧"添加"按钮添加教育经历</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = validEducation.map(edu => `
        <div class="resume-item">
            <div class="resume-item-header">
                <div>
                    <div class="resume-item-title">${edu.school || '学校名称'}</div>
                    <div class="resume-item-subtitle">${edu.degree || '学位'}${edu.major ? ' · ' + edu.major : ''}</div>
                </div>
                <span class="resume-item-date">${edu.date || ''}</span>
            </div>
        </div>
    `).join('');
}

/**
 * 更新工作经验预览
 */
function updateExperiencePreview() {
    const container = document.getElementById('preview-experience');
    const validExperience = resumeData.experience.filter(e => e.company || e.position);
    
    if (validExperience.length === 0) {
        container.innerHTML = `
            <div class="resume-item placeholder-item">
                <p class="placeholder-text">点击左侧"添加"按钮添加工作经验</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = validExperience.map(exp => `
        <div class="resume-item">
            <div class="resume-item-header">
                <div>
                    <div class="resume-item-title">${exp.company || '公司名称'}</div>
                    <div class="resume-item-subtitle">${exp.position || '职位'}</div>
                </div>
                <span class="resume-item-date">${exp.date || ''}</span>
            </div>
            ${exp.description ? `<p class="resume-item-description">${exp.description}</p>` : ''}
        </div>
    `).join('');
}

/**
 * 更新技能预览
 */
function updateSkillsPreview() {
    const container = document.getElementById('preview-skills');
    const validSkills = resumeData.skills.filter(s => s.name);
    
    if (validSkills.length === 0) {
        container.innerHTML = `
            <div class="placeholder-item">
                <p class="placeholder-text">点击左侧"添加"按钮添加技能特长</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = validSkills.map(skill => {
        // 生成技能等级点
        const dots = Array(5).fill(0).map((_, i) => 
            `<span class="skill-dot ${i < skill.level ? 'filled' : ''}"></span>`
        ).join('');
        
        return `
            <span class="skill-tag">
                ${skill.name}
                <span class="skill-level">${dots}</span>
            </span>
        `;
    }).join('');
}

// ===================================
// PDF 导出
// ===================================

/**
 * 下载简历为 PDF 文件
 * 使用 html2canvas 将预览区域转换为图片，再用 jsPDF 生成PDF
 */
async function downloadPDF() {
    const loadingOverlay = document.getElementById('loading-overlay');
    const resumeElement = document.getElementById('resume-preview');
    
    // 显示加载动画
    loadingOverlay.classList.remove('hidden');
    
    try {
        // 等待一帧确保UI更新
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // 使用 html2canvas 将简历预览转换为 canvas
        const canvas = await html2canvas(resumeElement, {
            scale: 2, // 提高分辨率
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });
        
        // 获取图片尺寸
        const imgWidth = 210; // A4 宽度 (mm)
        const pageHeight = 297; // A4 高度 (mm)
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        // 创建 PDF 文档
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        // 处理多页情况
        let heightLeft = imgHeight;
        let position = 0;
        
        // 将 canvas 转换为图片数据
        const imgData = canvas.toDataURL('image/png');
        
        // 添加第一页
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        // 如果内容超过一页，添加更多页
        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        // 生成文件名
        const userName = document.getElementById('name').value || '简历';
        const fileName = `${userName}_简历_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.pdf`;
        
        // 下载 PDF
        pdf.save(fileName);
        
    } catch (error) {
        console.error('PDF 导出失败:', error);
        alert('PDF 导出失败，请重试。\n错误信息: ' + error.message);
    } finally {
        // 隐藏加载动画
        loadingOverlay.classList.add('hidden');
    }
}

// ===================================
// 动画样式
// ===================================

// 添加滑出动画
const slideOutStyle = document.createElement('style');
slideOutStyle.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-20px);
        }
    }
`;
document.head.appendChild(slideOutStyle);
