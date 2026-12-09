const SETTINGS_KEY = 'schoolPortalSettings';
const GRADES_KEY = 'schoolPortalGrades';

const defaultSettings = {
    theme: 'auto',
    accent: 'default',
    animationsEnabled: true,
    reducedMotion: true,
    uiScale: 100,
    pushEnabled: false,
    notificationTypes: {
        grade: true,
        homework: true,
        schedule: true,
        message: true,
        system: true
    },
    quietHours: { start: '22:00', end: '07:00' },
    gradeMode: 'student',
    teacherSettings: {
        showAllStudents: false,
        allowEditGrades: false,
        quickGradeMode: true
    },
    showWeight: true,
    showComments: true,
    colorizeGrades: true,
    eduOrg: 'mosreg'
};

function loadSettings() {
    try {
        const stored = localStorage.getItem(SETTINGS_KEY);
        return stored ? { ...defaultSettings, ...JSON.parse(stored) } : { ...defaultSettings };
    } catch {
        return { ...defaultSettings };
    }
}

function saveSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    applySettings(settings);
}

function applySettings(settings) {
    document.documentElement.style.setProperty('--ui-scale', `${settings.uiScale}%`);
    document.body.style.zoom = `${settings.uiScale}%`;
    const zoomValue = document.getElementById('zoomValue');
    if (zoomValue) zoomValue.textContent = `${settings.uiScale}%`;

    if (settings.reducedMotion && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition', '0.01ms');
        document.documentElement.style.setProperty('--transition-fast', '0.01ms');
        document.documentElement.style.setProperty('--transition-slow', '0.01ms');
    } else if (settings.animationsEnabled) {
        document.documentElement.style.setProperty('--transition', '200ms cubic-bezier(0.4, 0, 0.2, 1)');
        document.documentElement.style.setProperty('--transition-fast', '120ms cubic-bezier(0.4, 0, 0.2, 1)');
        document.documentElement.style.setProperty('--transition-slow', '300ms cubic-bezier(0.4, 0, 0.2, 1)');
    } else {
        document.documentElement.style.setProperty('--transition', '0.01ms');
        document.documentElement.style.setProperty('--transition-fast', '0.01ms');
        document.documentElement.style.setProperty('--transition-slow', '0.01ms');
    }

    document.body.classList.toggle('theme-dark', settings.theme === 'dark');
    document.body.classList.toggle('theme-light', settings.theme === 'light');
    if (settings.theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.body.classList.toggle('theme-dark', prefersDark);
        document.body.classList.toggle('theme-light', !prefersDark);
    }

    const accentColors = {
        default: { primary: '#0F3159', light: '#1E4D8C', bg: '#E8F0FA', border: '#B8CCE4' },
        green: { primary: '#2E7D32', light: '#4CAF50', bg: '#E8F5E9', border: '#C8E6C9' },
        purple: { primary: '#6A1B9A', light: '#8E24AA', bg: '#F3E5F5', border: '#E1BEE7' },
        orange: { primary: '#E65100', light: '#F57C00', bg: '#FFF3E0', border: '#FFE0B2' },
        pink: { primary: '#C2185B', light: '#EC407A', bg: '#FCE4EC', border: '#F8BBD0' }
    };
    const accent = accentColors[settings.accent] || accentColors.default;
    document.documentElement.style.setProperty('--primary', accent.primary);
    document.documentElement.style.setProperty('--primary-light', accent.light);
    document.documentElement.style.setProperty('--primary-bg', accent.bg);
    document.documentElement.style.setProperty('--primary-border', accent.border);

    document.body.classList.toggle('grade-mode-teacher', settings.gradeMode === 'teacher');
    document.body.classList.toggle('grade-mode-student', settings.gradeMode === 'student');
}

function loadCustomGrades() {
    try {
        const stored = localStorage.getItem(GRADES_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
}

function saveCustomGrades(grades) {
    localStorage.setItem(GRADES_KEY, JSON.stringify(grades));
}

function getAllGrades() {
    const custom = loadCustomGrades();
    return custom || {};
}

let currentSettings = loadSettings();
let nextGradeId = 40;

function initSettings() {
    applySettings(currentSettings);
    // Форма настроек есть только на settings.html
    if (document.getElementById('uiScale') || document.querySelector('input[name="theme"]')) {
        populateSettingsForm();
        updateDataStats();
        setupSettingsListeners();
    }
    setupGradeEditor();
}

// Export functions globally for use in app.js and other pages
window.loadSettings = loadSettings;
window.applySettings = applySettings;
window.setupGradeEditor = setupGradeEditor;
window.getAllGrades = getAllGrades;
window.saveCustomGrades = saveCustomGrades;

function populateSettingsForm() {
    document.querySelector(`input[name="theme"][value="${currentSettings.theme}"]`).checked = true;
    document.querySelector(`input[name="accent"][value="${currentSettings.accent}"]`).checked = true;
    document.getElementById('animationsEnabled').checked = currentSettings.animationsEnabled;
    document.getElementById('reducedMotion').checked = currentSettings.reducedMotion;
    document.getElementById('uiScale').value = currentSettings.uiScale;
    document.getElementById('uiScaleValue').textContent = `${currentSettings.uiScale}%`;
    document.getElementById('pushEnabled').checked = currentSettings.pushEnabled;
    Object.keys(currentSettings.notificationTypes).forEach(key => {
        const checkbox = document.querySelector(`.notification-type input[value="${key}"]`);
        if (checkbox) checkbox.checked = currentSettings.notificationTypes[key];
    });
    document.getElementById('quietStart').value = currentSettings.quietHours.start;
    document.getElementById('quietEnd').value = currentSettings.quietHours.end;
    document.querySelector(`input[name="gradeMode"][value="${currentSettings.gradeMode}"]`).checked = true;
    toggleTeacherSettings(currentSettings.gradeMode === 'teacher');
    document.getElementById('showAllStudents').checked = currentSettings.teacherSettings.showAllStudents;
    document.getElementById('allowEditGrades').checked = currentSettings.teacherSettings.allowEditGrades;
    document.getElementById('quickGradeMode').checked = currentSettings.teacherSettings.quickGradeMode;
    document.getElementById('showWeight').checked = currentSettings.showWeight;
    document.getElementById('showComments').checked = currentSettings.showComments;
    document.getElementById('colorizeGrades').checked = currentSettings.colorizeGrades;
    document.getElementById('eduOrg').value = currentSettings.eduOrg;
}

function setupSettingsListeners() {
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.addEventListener('click', () => switchSettingsTab(tab.dataset.settingsTab));
    });

    document.querySelectorAll('input[name="theme"]').forEach(input => {
        input.addEventListener('change', () => updateSetting('theme', input.value));
    });

    document.querySelectorAll('input[name="accent"]').forEach(input => {
        input.addEventListener('change', () => updateSetting('accent', input.value));
    });

    document.getElementById('animationsEnabled').addEventListener('change', (e) => updateSetting('animationsEnabled', e.target.checked));
    document.getElementById('reducedMotion').addEventListener('change', (e) => updateSetting('reducedMotion', e.target.checked));

    document.getElementById('uiScale').addEventListener('input', (e) => {
        document.getElementById('uiScaleValue').textContent = `${e.target.value}%`;
    });
    document.getElementById('uiScale').addEventListener('change', (e) => updateSetting('uiScale', parseInt(e.target.value)));

    document.getElementById('pushEnabled').addEventListener('change', (e) => updateSetting('pushEnabled', e.target.checked));

    document.querySelectorAll('.notification-type input').forEach(input => {
        input.addEventListener('change', () => {
            const type = input.closest('.notification-type').querySelector('.notification-type-name').textContent.toLowerCase();
            const key = type.includes('оценк') ? 'grade' : type.includes('домашн') ? 'homework' : type.includes('распис') ? 'schedule' : type.includes('сообщ') ? 'message' : 'system';
            currentSettings.notificationTypes[key] = input.checked;
            saveSettings(currentSettings);
        });
    });

    document.getElementById('quietStart').addEventListener('change', () => updateQuietHours());
    document.getElementById('quietEnd').addEventListener('change', () => updateQuietHours());

    document.querySelectorAll('input[name="gradeMode"]').forEach(input => {
        input.addEventListener('change', () => {
            updateSetting('gradeMode', input.value);
            toggleTeacherSettings(input.value === 'teacher');
            if (input.value === 'teacher') {
                setupGradeEditor();
            }
        });
    });

    document.getElementById('showAllStudents').addEventListener('change', (e) => updateTeacherSetting('showAllStudents', e.target.checked));
    document.getElementById('allowEditGrades').addEventListener('change', (e) => updateTeacherSetting('allowEditGrades', e.target.checked));
    document.getElementById('quickGradeMode').addEventListener('change', (e) => updateTeacherSetting('quickGradeMode', e.target.checked));

    document.getElementById('showWeight').addEventListener('change', (e) => updateSetting('showWeight', e.target.checked));
    document.getElementById('showComments').addEventListener('change', (e) => updateSetting('showComments', e.target.checked));
    document.getElementById('colorizeGrades').addEventListener('change', (e) => updateSetting('colorizeGrades', e.target.checked));

    document.getElementById('eduOrg').addEventListener('change', (e) => updateSetting('eduOrg', e.target.value));

    document.getElementById('exportDataBtn').addEventListener('click', exportData);
    document.getElementById('importDataBtn').addEventListener('click', () => document.getElementById('importFile').click());
    document.getElementById('importFile').addEventListener('change', importData);
    document.getElementById('clearDataBtn').addEventListener('click', clearAllData);
}

function updateSetting(key, value) {
    currentSettings[key] = value;
    saveSettings(currentSettings);
    showToast(`Настройка "${key}" обновлена`, 'success');
}

function updateTeacherSetting(key, value) {
    currentSettings.teacherSettings[key] = value;
    saveSettings(currentSettings);
}

function updateQuietHours() {
    currentSettings.quietHours = {
        start: document.getElementById('quietStart').value,
        end: document.getElementById('quietEnd').value
    };
    saveSettings(currentSettings);
}

function toggleTeacherSettings(show) {
    document.getElementById('teacherSettings').style.display = show ? 'block' : 'none';
}

function switchSettingsTab(tabName) {
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.settingsTab === tabName);
        tab.setAttribute('aria-selected', tab.dataset.settingsTab === tabName);
    });
    document.querySelectorAll('.settings-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === `${tabName}Panel`);
    });
}

function updateDataStats() {
    const grades = getAllGrades();
    const allGrades = Object.values(grades).flat();
    const subjectsCount = Object.keys(grades).length;
    const size = new Blob([JSON.stringify({ grades, settings: currentSettings })]).size;

    document.getElementById('statGrades').textContent = allGrades.length;
    document.getElementById('statSubjects').textContent = subjectsCount;
    document.getElementById('statSize').textContent = `${(size / 1024).toFixed(1)} KB`;
}

function exportData() {
    const grades = getAllGrades();
    const data = {
        grades,
        settings: currentSettings,
        exportedAt: new Date().toISOString(),
        version: '1.0'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `school-portal-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Данные экспортированы', 'success');
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if (data.grades) {
                saveCustomGrades(data.grades);
                showToast('Оценки импортированы', 'success');
            }
            if (data.settings) {
                currentSettings = { ...defaultSettings, ...data.settings };
                saveSettings(currentSettings);
                populateSettingsForm();
                showToast('Настройки импортированы', 'success');
            }
            updateDataStats();
            if (window.reloadGrades) window.reloadGrades();
        } catch (err) {
            showToast('Ошибка импорта: неверный формат файла', 'error');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

function clearAllData() {
    if (confirm('Вы уверены? Это необратимо удалит все оценки, настройки и историю.')) {
        localStorage.removeItem(GRADES_KEY);
        localStorage.removeItem(SETTINGS_KEY);
        currentSettings = { ...defaultSettings };
        saveSettings(currentSettings);
        populateSettingsForm();
        updateDataStats();
        if (window.reloadGrades) window.reloadGrades();
        showToast('Все данные очищены', 'success');
    }
}

function setupGradeEditor() {
    if (currentSettings.gradeMode !== 'teacher') return;

    document.addEventListener('click', (e) => {
        const gradeItem = e.target.closest('.grade-item');
        if (!gradeItem) return;

        const gradeId = parseInt(gradeItem.dataset.gradeId);
        if (isNaN(gradeId)) return;

        if (currentSettings.teacherSettings.quickGradeMode) {
            if (e.button === 0) {
                if (e.detail === 2) {
                    changeGrade(gradeId, 4);
                } else if (e.detail === 1) {
                    changeGrade(gradeId, 5);
                }
            } else if (e.button === 2) {
                e.preventDefault();
                openGradeEditor(gradeId);
            }
        } else {
            openGradeEditor(gradeId);
        }
    });

    document.addEventListener('contextmenu', (e) => {
        if (currentSettings.teacherSettings.quickGradeMode) {
            const gradeItem = e.target.closest('.grade-item');
            if (gradeItem) e.preventDefault();
        }
    });
}

function changeGrade(gradeId, value) {
    const grades = getAllGrades();
    let found = false;
    Object.keys(grades).forEach(subject => {
        const grade = grades[subject].find(g => g.id === gradeId);
        if (grade) {
            grade.value = value;
            found = true;
        }
    });
    if (found) {
        saveCustomGrades(grades);
        showToast(`Оценка изменена на ${value}`, 'success');
        if (window.reloadGrades) window.reloadGrades();
    }
}

function openGradeEditor(gradeId) {
    const grades = getAllGrades();
    let targetGrade = null;
    let targetSubject = null;
    Object.keys(grades).forEach(subject => {
        const grade = grades[subject].find(g => g.id === gradeId);
        if (grade) {
            targetGrade = grade;
            targetSubject = subject;
        }
    });
    if (!targetGrade) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2 class="modal-title">Редактировать оценку</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <form id="gradeEditForm">
                    <div class="form-group">
                        <label>Предмет</label>
                        <select name="subject" required>
                            ${Object.keys(grades).map(s => `<option value="${s}" ${s === targetSubject ? 'selected' : ''}>${getSubjectName(s)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Тип работы</label>
                        <input type="text" name="type" value="${targetGrade.type}" required>
                    </div>
                    <div class="form-group">
                        <label>Оценка</label>
                        <select name="value" required>
                            <option value="5" ${targetGrade.value === 5 ? 'selected' : ''}>5</option>
                            <option value="4" ${targetGrade.value === 4 ? 'selected' : ''}>4</option>
                            <option value="3" ${targetGrade.value === 3 ? 'selected' : ''}>3</option>
                            <option value="2" ${targetGrade.value === 2 ? 'selected' : ''}>2</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Дата</label>
                        <input type="date" name="date" value="${targetGrade.date}" required>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" id="deleteGradeBtn">Удалить</button>
                        <button type="submit" class="btn btn-primary">Сохранить</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';

    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });

    modal.querySelector('#gradeEditForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const updatedGrade = {
            ...targetGrade,
            subject: formData.get('subject'),
            type: formData.get('type'),
            value: parseInt(formData.get('value')),
            date: formData.get('date')
        };

        const allGrades = getAllGrades();
        if (targetSubject !== updatedGrade.subject) {
            allGrades[targetSubject] = allGrades[targetSubject].filter(g => g.id !== gradeId);
            if (!allGrades[updatedGrade.subject]) allGrades[updatedGrade.subject] = [];
            allGrades[updatedGrade.subject].push(updatedGrade);
        } else {
            const idx = allGrades[targetSubject].findIndex(g => g.id === gradeId);
            if (idx !== -1) allGrades[targetSubject][idx] = updatedGrade;
        }

        saveCustomGrades(allGrades);
        modal.remove();
        showToast('Оценка сохранена', 'success');
        if (window.reloadGrades) window.reloadGrades();
    });

    modal.querySelector('#deleteGradeBtn').addEventListener('click', () => {
        if (confirm('Удалить эту оценку?')) {
            const allGrades = getAllGrades();
            allGrades[targetSubject] = allGrades[targetSubject].filter(g => g.id !== gradeId);
            saveCustomGrades(allGrades);
            modal.remove();
            showToast('Оценка удалена', 'success');
            if (window.reloadGrades) window.reloadGrades();
        }
    });
}

function getSubjectName(key) {
    const names = {
        math: 'Математика',
        russian: 'Русский язык',
        physics: 'Физика',
        chemistry: 'Химия',
        english: 'Английский язык',
        history: 'История',
        biology: 'Биология',
        geography: 'География',
        informatics: 'Информатика'
    };
    return names[key] || key;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-message">${message}</span>
        <button class="toast-close">&times;</button>
    `;
    container.appendChild(toast);
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    setTimeout(() => { toast.style.animation = 'toastEnter 0.3s ease-out reverse'; setTimeout(() => toast.remove(), 300); }, 4000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'true');
    document.body.appendChild(container);
    return container;
}

document.addEventListener('DOMContentLoaded', initSettings);