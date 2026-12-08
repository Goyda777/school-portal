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
    if (custom) return custom;
    return getDefaultGrades();
}

function getDefaultGrades() {
    return {
        math: [
            { id: 1, value: 5, type: 'Контрольная работа', subject: 'Математика', date: '2026-12-01', weight: '1.0', comment: 'Отлично справился с квадратными уравнениями', teacher: 'Иванова М.П.' },
            { id: 2, value: 4, type: 'Самостоятельная работа', subject: 'Математика', date: '2026-11-28', weight: '0.5', comment: 'Небольшие ошибки в вычислениях', teacher: 'Иванова М.П.' },
            { id: 3, value: 5, type: 'Ответ на уроке', subject: 'Математика', date: '2026-11-25', weight: '0.3', comment: 'Хорошее знание теоремы Виета', teacher: 'Иванова М.П.' },
            { id: 4, value: 5, type: 'Домашнее задание', subject: 'Математика', date: '2026-11-22', weight: '0.2', comment: '', teacher: 'Иванова М.П.' },
            { id: 5, value: 4, type: 'Тест', subject: 'Математика', date: '2026-11-18', weight: '0.5', comment: 'Одна ошибка в последнем задании', teacher: 'Иванова М.П.' },
            { id: 6, value: 5, type: 'Контрольная работа', subject: 'Математика', date: '2026-11-15', weight: '1.0', comment: 'Идеальное решение задачи на производные', teacher: 'Иванова М.П.' },
            { id: 7, value: 5, type: 'Ответ на уроке', subject: 'Математика', date: '2026-11-11', weight: '0.3', comment: '', teacher: 'Иванова М.П.' },
            { id: 8, value: 4, type: 'Самостоятельная работа', subject: 'Математика', date: '2026-11-08', weight: '0.5', comment: 'Неточность в построении графика', teacher: 'Иванова М.П.' },
        ],
        russian: [
            { id: 9, value: 5, type: 'Сочинение', subject: 'Русский язык', date: '2026-11-30', weight: '1.0', comment: 'Глубокое раскрытие темы, красивый язык', teacher: 'Петрова А.С.' },
            { id: 10, value: 5, type: 'Диктант', subject: 'Русский язык', date: '2026-11-27', weight: '0.5', comment: 'Без ошибок', teacher: 'Петрова А.С.' },
            { id: 11, value: 4, type: 'Тест по орфографии', subject: 'Русский язык', date: '2026-11-24', weight: '0.5', comment: 'Одна ошибка в приставке', teacher: 'Петрова А.С.' },
            { id: 12, value: 5, type: 'Ответ на уроке', subject: 'Русский язык', date: '2026-11-20', weight: '0.3', comment: 'Хорошее знание синтаксиса', teacher: 'Петрова А.С.' },
            { id: 13, value: 5, type: 'Домашнее задание', subject: 'Русский язык', date: '2026-11-17', weight: '0.2', comment: '', teacher: 'Петрова А.С.' },
            { id: 14, value: 4, type: 'Контрольная работа', subject: 'Русский язык', date: '2026-11-13', weight: '1.0', comment: 'Недостаточно развёрнутый ответ на 3-й вопрос', teacher: 'Петрова А.С.' },
        ],
        physics: [
            { id: 15, value: 4, type: 'Лабораторная работа', subject: 'Физика', date: '2026-11-29', weight: '1.0', comment: 'Хорошие замеры, небольшая погрешность', teacher: 'Сидоров А.В.' },
            { id: 16, value: 5, type: 'Контрольная работа', subject: 'Физика', date: '2026-11-26', weight: '1.0', comment: 'Отличное решение задачи на динамику', teacher: 'Сидоров А.В.' },
            { id: 17, value: 3, type: 'Тест', subject: 'Физика', date: '2026-11-22', weight: '0.5', comment: 'Путаница в формулах электричества', teacher: 'Сидоров А.В.' },
            { id: 18, value: 4, type: 'Ответ на уроке', subject: 'Физика', date: '2026-11-19', weight: '0.3', comment: '', teacher: 'Сидоров А.В.' },
            { id: 19, value: 4, type: 'Домашнее задание', subject: 'Физика', date: '2026-11-15', weight: '0.2', comment: '', teacher: 'Сидоров А.В.' },
            { id: 20, value: 5, type: 'Самостоятельная работа', subject: 'Физика', date: '2026-11-12', weight: '0.5', comment: 'Все задачи решены верно', teacher: 'Сидоров А.В.' },
        ],
        chemistry: [
            { id: 21, value: 5, type: 'Практическая работа', subject: 'Химия', date: '2026-11-28', weight: '1.0', comment: 'Качественно выполнен опыт', teacher: 'Козлова Е.И.' },
            { id: 22, value: 4, type: 'Контрольная работа', subject: 'Химия', date: '2026-11-25', weight: '1.0', comment: 'Одна неточность в уравнении реакции', teacher: 'Козлова Е.И.' },
            { id: 23, value: 5, type: 'Тест', subject: 'Химия', date: '2026-11-21', weight: '0.5', comment: '', teacher: 'Козлова Е.И.' },
            { id: 24, value: 4, type: 'Ответ на уроке', subject: 'Химия', date: '2026-11-18', weight: '0.3', comment: 'Хорошее знание свойств кислот', teacher: 'Козлова Е.И.' },
            { id: 25, value: 5, type: 'Домашнее задание', subject: 'Химия', date: '2026-11-14', weight: '0.2', comment: '', teacher: 'Козлова Е.И.' },
        ],
        english: [
            { id: 26, value: 5, type: 'Устный опрос', subject: 'Английский язык', date: '2026-11-29', weight: '1.0', comment: 'Свободное владение лексикой темы', teacher: 'Смирнова О.Д.' },
            { id: 27, value: 5, type: 'Тест на грамматику', subject: 'Английский язык', date: '2026-11-26', weight: '0.5', comment: 'Идеальный результат', teacher: 'Смирнова О.Д.' },
            { id: 28, value: 4, type: 'Чтение', subject: 'Английский язык', date: '2026-11-22', weight: '0.5', comment: 'Небольшие неточности в переводе', teacher: 'Смирнова О.Д.' },
            { id: 29, value: 5, type: 'Домашнее задание', subject: 'Английский язык', date: '2026-11-19', weight: '0.2', comment: '', teacher: 'Смирнова О.Д.' },
            { id: 30, value: 4, type: 'Письмо', subject: 'Английский язык', date: '2026-11-15', weight: '0.5', comment: 'Хорошая структура, есть грамматические ошибки', teacher: 'Смирнова О.Д.' },
        ],
        history: [
            { id: 31, value: 4, type: 'Контрольная работа', subject: 'История', date: '2026-11-28', weight: '1.0', comment: 'Хорошее знание дат', teacher: 'Козлов С.И.' },
            { id: 32, value: 5, type: 'Ответ на уроке', subject: 'История', date: '2026-11-25', weight: '0.3', comment: '', teacher: 'Козлов С.И.' },
            { id: 33, value: 4, type: 'Домашнее задание', subject: 'История', date: '2026-11-20', weight: '0.2', comment: '', teacher: 'Козлов С.И.' },
        ],
        biology: [
            { id: 34, value: 5, type: 'Лабораторная работа', subject: 'Биология', date: '2026-11-27', weight: '1.0', comment: 'Отличный отчёт по микроскопии', teacher: 'Морозова Н.К.' },
            { id: 35, value: 4, type: 'Тест', subject: 'Биология', date: '2026-11-23', weight: '0.5', comment: '', teacher: 'Морозова Н.К.' },
        ],
        geography: [
            { id: 36, value: 4, type: 'Практическая работа', subject: 'География', date: '2026-11-26', weight: '1.0', comment: 'Карта заполнена верно', teacher: 'Соколов Д.М.' },
            { id: 37, value: 5, type: 'Ответ на уроке', subject: 'География', date: '2026-11-22', weight: '0.3', comment: '', teacher: 'Соколов Д.М.' },
        ],
        informatics: [
            { id: 38, value: 5, type: 'Проект', subject: 'Информатика', date: '2026-11-29', weight: '1.0', comment: 'Интересная реализация на Python', teacher: 'Новиков А.П.' },
            { id: 39, value: 4, type: 'Тест', subject: 'Информатика', date: '2026-11-25', weight: '0.5', comment: '', teacher: 'Новиков А.П.' },
        ]
    };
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
                        <label>Вес</label>
                        <input type="number" name="weight" value="${targetGrade.weight}" step="0.1" min="0.1" max="2" required>
                    </div>
                    <div class="form-group">
                        <label>Дата</label>
                        <input type="date" name="date" value="${targetGrade.date}" required>
                    </div>
                    <div class="form-group">
                        <label>Комментарий</label>
                        <textarea name="comment" rows="3">${targetGrade.comment || ''}</textarea>
                    </div>
                    <div class="form-group">
                        <label>Учитель</label>
                        <input type="text" name="teacher" value="${targetGrade.teacher}" required>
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
            weight: formData.get('weight'),
            date: formData.get('date'),
            comment: formData.get('comment'),
            teacher: formData.get('teacher')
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