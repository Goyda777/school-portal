// gradesData is now loaded from settings.js (localStorage with fallback to defaults)
let gradesData = {};

const scheduleData = {
    monday: [
        { time: '08:30–09:10', name: 'Математика', teacher: 'Иванова М.П.', room: '304', type: '' },
        { time: '09:20–10:00', name: 'Русский язык', teacher: 'Петрова А.С.', room: '201', type: '' },
        { time: '10:15–10:55', name: 'Физика', teacher: 'Сидоров А.В.', room: '412', type: 'Лаб' },
        { time: '11:05–11:45', name: 'Английский язык', teacher: 'Смирнова О.Д.', room: '205', type: '' },
        { time: '12:00–12:40', name: 'История', teacher: 'Козлов С.И.', room: '108', type: '' },
        { time: '12:50–13:30', name: 'Обществознание', teacher: 'Волкова Т.Н.', room: '108', type: '' },
    ],
    tuesday: [
        { time: '08:30–09:10', name: 'Химия', teacher: 'Козлова Е.И.', room: '408', type: 'Лаб' },
        { time: '09:20–10:00', name: 'Математика', teacher: 'Иванова М.П.', room: '304', type: '' },
        { time: '10:15–10:55', name: 'Биология', teacher: 'Морозова Н.К.', room: '415', type: '' },
        { time: '11:05–11:45', name: 'География', teacher: 'Соколов Д.М.', room: '112', type: '' },
        { time: '12:00–12:40', name: 'Физкультура', teacher: 'Петров В.С.', room: 'Спортзал', type: '' },
        { time: '12:50–13:30', name: 'Информатика', teacher: 'Новиков А.П.', room: '310', type: 'Практ' },
    ],
    wednesday: [
        { time: '08:30–09:10', name: 'Русский язык', teacher: 'Петрова А.С.', room: '201', type: '' },
        { time: '09:20–10:00', name: 'Литература', teacher: 'Соколова Е.В.', room: '203', type: '' },
        { time: '10:15–10:55', name: 'Математика', teacher: 'Иванова М.П.', room: '304', type: '' },
        { time: '11:05–11:45', name: 'Физика', teacher: 'Сидоров А.В.', room: '412', type: '' },
        { time: '12:00–12:40', name: 'Английский язык', teacher: 'Смирнова О.Д.', room: '205', type: '' },
        { time: '12:50–13:30', name: 'Химия', teacher: 'Козлова Е.И.', room: '408', type: '' },
    ],
    thursday: [
        { time: '08:30–09:10', name: 'История', teacher: 'Козлов С.И.', room: '108', type: '' },
        { time: '09:20–10:00', name: 'Обществознание', teacher: 'Волкова Т.Н.', room: '108', type: '' },
        { time: '10:15–10:55', name: 'Биология', teacher: 'Морозова Н.К.', room: '415', type: 'Лаб' },
        { time: '11:05–11:45', name: 'География', teacher: 'Соколов Д.М.', room: '112', type: '' },
        { time: '12:00–12:40', name: 'Физкультура', teacher: 'Петров В.С.', room: 'Спортзал', type: '' },
        { time: '12:50–13:30', name: 'Информатика', teacher: 'Новиков А.П.', room: '310', type: '' },
    ],
    friday: [
        { time: '08:30–09:10', name: 'Математика', teacher: 'Иванова М.П.', room: '304', type: '' },
        { time: '09:20–10:00', name: 'Русский язык', teacher: 'Петрова А.С.', room: '201', type: '' },
        { time: '10:15–10:55', name: 'Физика', teacher: 'Сидоров А.В.', room: '412', type: '' },
        { time: '11:05–11:45', name: 'Английский язык', teacher: 'Смирнова О.Д.', room: '205', type: '' },
        { time: '12:00–12:40', name: 'Химия', teacher: 'Козлова Е.И.', room: '408', type: '' },
        { time: '12:50–13:30', name: 'Классный час', teacher: 'Иванова М.П.', room: '304', type: '' },
    ],
    saturday: [
        { time: '09:00–09:40', name: 'Электив: Олимп. математика', teacher: 'Иванова М.П.', room: '304', type: 'Электив' },
        { time: '09:50–10:30', name: 'Электив: Практическая физика', teacher: 'Сидоров А.В.', room: '412', type: 'Электив' },
    ]
};

const homeworkData = {
    today: [
        { subject: 'Математика', short: 'Мат', color: 'var(--primary)', title: '§14, упр. 14.2, 14.5 (в тетради)', due: 'Завтра', dueDate: '2026-12-07', status: 'pending' },
        { subject: 'Русский язык', short: 'Рус', color: 'var(--accent-blue)', title: 'Написать сочинение на тему "Зима в моём городе" (150-200 слов)', due: 'Завтра', dueDate: '2026-12-07', status: 'pending' },
        { subject: 'Физика', short: 'Физ', color: 'var(--accent-orange)', title: 'Решить задачи 12-15 из сборника (раздел "Динамика")', due: 'Послезавтра', dueDate: '2026-12-08', status: 'pending' },
    ],
    tomorrow: [
        { subject: 'Английский язык', short: 'Англ', color: 'var(--accent-green)', title: 'Выучить слова Unit 5 (стр. 45-46), упр. 3 в упр. книге', due: 'Через 2 дня', dueDate: '2026-12-08', status: 'pending' },
        { subject: 'Химия', short: 'Хим', color: 'var(--accent-purple)', title: 'Запомнить таблицу растворимости солей, подготовиться к опросу', due: 'Через 2 дня', dueDate: '2026-12-08', status: 'pending' },
        { subject: 'История', short: 'Ист', color: 'var(--accent-pink)', title: '§22, запомнить даты и термины, ответить на вопросы в конце параграфа', due: 'Через 3 дня', dueDate: '2026-12-09', status: 'pending' },
    ],
    week: [
        { subject: 'Биология', short: 'Биол', color: 'var(--success)', title: 'Лабораторная работа: "Изучение строения клетки" (отчёт)', due: 'Пятница', dueDate: '2026-12-11', status: 'pending' },
        { subject: 'География', short: 'Геогр', color: 'var(--accent-orange)', title: 'Карта: обозначить климатические зоны России', due: 'Пятница', dueDate: '2026-12-11', status: 'pending' },
        { subject: 'Информатика', short: 'Инф', color: 'var(--accent-purple)', title: 'Проект: создать презентацию на тему "ИИ в современном мире"', due: 'Суббота', dueDate: '2026-12-12', status: 'pending' },
        { subject: 'Обществознание', short: 'Общ', color: 'var(--accent-pink)', title: 'Подготовить доклад на тему "Права ребёнка в РФ"', due: 'Суббота', dueDate: '2026-12-12', status: 'pending' },
        { subject: 'Литература', short: 'Лит', color: 'var(--accent-blue)', title: 'Прочитать "Мастер и Маргарита" гл. 1-5, вести читательский дневник', due: 'Понедельник', dueDate: '2026-12-14', status: 'pending' },
    ]
};

const notificationsData = [
    { id: 1, type: 'grade', title: 'Новая оценка по Математике', text: 'Получена оценка 5 за контрольную работу "Производные"', time: '10 мин назад', subject: 'Математика', unread: true },
    { id: 2, type: 'homework', title: 'Новое домашнее задание', text: 'По Физике: решить задачи 12-15 из сборника (раздел "Динамика")', time: '1 час назад', subject: 'Физика', unread: true },
    { id: 3, type: 'schedule', title: 'Изменение в расписании', text: 'Урок Информатики перенесён на 14:00 в пятницу (ауд. 310)', time: '3 часа назад', subject: 'Информатика', unread: true },
    { id: 4, type: 'message', title: 'Сообщение от учителя', text: 'Иванова Мария Петровна: "Не забудьте про контрольную в среду"', time: '5 часов назад', subject: 'Математика', unread: false },
    { id: 5, type: 'grade', title: 'Новая оценка по Русскому языку', text: 'Получена оценка 5 за сочинение "Зима в моём городе"', time: 'Вчера', subject: 'Русский язык', unread: false },
    { id: 6, type: 'system', title: 'Окончание четверти', text: '2 четверть заканчивается 25 декабря. Сдайте все долги до 20 декабря.', time: '2 дня назад', subject: 'Система', unread: false },
    { id: 7, type: 'homework', title: 'Напоминание о дедлайне', text: 'Завтра сдаётся проект по Информатике "ИИ в современном мире"', time: '3 дня назад', subject: 'Информатика', unread: false },
    { id: 8, type: 'schedule', title: 'Отмена урока', text: 'Урок Физкультуры в четверг отменён (ученики на соревнованиях)', time: '4 дня назад', subject: 'Физкультура', unread: false },
];

const chatsData = [
    { id: 1, name: 'Иванова Мария Петровна', role: 'Учитель математики', avatar: 'М.П.', lastMessage: 'Не забудьте про контрольную в среду', time: '10:30', unread: 2, online: true, color: 'var(--primary)' },
    { id: 2, name: 'Петрова Анна Сергеевна', role: 'Учитель русского языка', avatar: 'П.А.', lastMessage: 'Сочинения проверены, оценки в журнале', time: '09:15', unread: 0, online: false, color: 'var(--accent-blue)' },
    { id: 3, name: 'Сидоров Алексей Владимирович', role: 'Учитель физики', avatar: 'С.А.', lastMessage: 'Лабораторные работы сдаём до пятницы', time: 'Вчера', unread: 1, online: true, color: 'var(--accent-orange)' },
    { id: 4, name: 'Группа ИВТ-42', role: 'Групповой чат', avatar: 'ИВ', lastMessage: 'Кто идёт на новогоднюю елку?', time: 'Вчера', unread: 5, online: false, color: 'var(--accent-green)' },
    { id: 5, name: 'Родительский комитет', role: 'Родители группы', avatar: 'РК', lastMessage: 'Сбор средств на подарки преподавателям', time: '3 дня назад', unread: 0, online: false, color: 'var(--accent-purple)' },
];

const messagesData = {
    1: [
        { id: 1, text: 'Здравствуйте, Мария Петровна! Могу ли я пересдать контрольную по производным?', sender: 'me', time: '10:25' },
        { id: 2, text: 'Здравствуйте, Иван. Да, конечно. Приходите в среду после уроков в 304 кабинет.', sender: 'other', time: '10:30' },
        { id: 3, text: 'Спасибо большое! Буду.', sender: 'me', time: '10:31' },
    ],
    2: [
        { id: 1, text: 'Анна Сергеевна, когда будут оценки за сочинения?', sender: 'me', time: 'Вчера 15:20' },
        { id: 2, text: 'Уже выставила в журнале. Можете посмотреть.', sender: 'other', time: 'Вчера 15:25' },
    ],
    3: [
        { id: 1, text: 'Алексей Владимирович, можно сдать лабораторную по электронке?', sender: 'me', time: 'Вчера 14:10' },
        { id: 2, text: 'Лучше распечатать и принести на урок в пятницу.', sender: 'other', time: 'Вчера 14:15' },
    ],
    4: [
        { id: 1, text: 'Ребята, кто идёт на новогоднюю елку в ДК?', sender: 'other', time: 'Вчера 18:00' },
        { id: 2, text: 'Я иду!', sender: 'other', time: 'Вчера 18:02' },
        { id: 3, text: 'Я тоже', sender: 'me', time: 'Вчера 18:05' },
    ],
    5: [
        { id: 1, text: 'Уважаемые родители, напоминаем о сборе на подарки преподавателям к Новому году.', sender: 'other', time: '3 дня назад' },
    ]
};

let currentTab = 'grades';
let currentChatId = null;
let currentGradeDetail = null;
let currentWeekOffset = 0;
let currentDayIndex = 0;
let zoomLevel = 50;
let particles = [];

const DAY_NAMES = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const DAY_LABELS = { monday: 'Понедельник', tuesday: 'Вторник', wednesday: 'Среда', thursday: 'Четверг', friday: 'Пятница', saturday: 'Суббота' };

function init() {
    if (typeof getAllGrades === 'function') {
        gradesData = getAllGrades();
    }

    if (typeof applySettings === 'function') {
        const settings = typeof loadSettings === 'function' ? loadSettings() : {};
        applySettings(settings);
    }

    if (typeof setupGradeEditor === 'function') {
        setupGradeEditor();
    }

    renderGrades();
    renderSchedule();
    renderDayCards();
    renderHomework('week');
    renderNotifications();
    renderChats();
    setupEventListeners();
    updateNotificationsBadge();
    changeZoom(0);
    startAnimations();
}

window.reloadGrades = function() {
    if (typeof getAllGrades === 'function') {
        gradesData = getAllGrades();
    }
    renderGrades();
};

function startAnimations() {
    const animatedElements = document.querySelectorAll('.summary-card, .subject-card, .grade-item, .lesson, .homework-item, .notification-item, .chat-item');
    animatedElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 50}ms`;
    });
}

function setupEventListeners() {
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', toggleUserDropdown);
    }

    const notificationsBtn = document.getElementById('notificationsBtn');
    if (notificationsBtn) {
        notificationsBtn.addEventListener('click', () => switchTab('notifications'));
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => showToast('Выход из системы', 'info'));
    }

    const periodSelect = document.getElementById('periodSelect');
    if (periodSelect) {
        periodSelect.addEventListener('change', renderGrades);
    }

    document.querySelectorAll('.rating-tab[data-period]').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.rating-tab[data-period]').forEach(t => {
                t.classList.toggle('active', t === tab);
                t.setAttribute('aria-selected', t === tab);
            });
            if (periodSelect) {
                periodSelect.value = tab.dataset.period;
                renderGrades();
            }
        });
    });

    const subjectFilter = document.getElementById('subjectFilter');
    if (subjectFilter) {
        subjectFilter.addEventListener('change', renderGrades);
    }

    const hwDateSelect = document.getElementById('hwDateSelect');
    if (hwDateSelect) {
        hwDateSelect.addEventListener('change', (e) => renderHomework(e.target.value));
    }

    const weekPrev = document.getElementById('weekPrev');
    const weekNext = document.getElementById('weekNext');
    if (weekPrev) weekPrev.addEventListener('click', () => changeWeek(-1));
    if (weekNext) weekNext.addEventListener('click', () => changeWeek(1));

    const dayPrev = document.getElementById('dayPrev');
    const dayNext = document.getElementById('dayNext');
    if (dayPrev) dayPrev.addEventListener('click', () => scrollDayCards(-1));
    if (dayNext) dayNext.addEventListener('click', () => scrollDayCards(1));

    const gradeModalClose = document.getElementById('gradeModalClose');
    const gradeModal = document.getElementById('gradeModal');
    if (gradeModalClose) gradeModalClose.addEventListener('click', closeGradeModal);
    if (gradeModal) {
        gradeModal.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeGradeModal();
        });
    }

    const sendBtn = document.getElementById('sendBtn');
    const chatInput = document.getElementById('chatInput');
    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (chatInput) {
        chatInput.addEventListener('input', toggleSendBtn);
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    const markAllReadBtn = document.getElementById('markAllReadBtn');
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', markAllNotificationsRead);
    }

    const newChatBtn = document.getElementById('newChatBtn');
    if (newChatBtn) {
        newChatBtn.addEventListener('click', () => showToast('Функция создания чата в разработке', 'info'));
    }

    const zoomIn = document.getElementById('zoomIn');
    const zoomOut = document.getElementById('zoomOut');
    if (zoomIn) zoomIn.addEventListener('click', () => changeZoom(10));
    if (zoomOut) zoomOut.addEventListener('click', () => changeZoom(-10));

    document.addEventListener('click', (e) => {
        const userMenu = document.querySelector('.user-menu');
        if (userMenu && !e.target.closest('.user-menu')) {
            const userDropdown = document.getElementById('userDropdown');
            const userMenuBtn = document.getElementById('userMenuBtn');
            if (userDropdown) userDropdown.classList.remove('open');
            if (userMenuBtn) userMenuBtn.setAttribute('aria-expanded', 'false');
        }
    });

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    document.addEventListener('keydown', handleKeydown);
}

function handleHeaderScroll() {
    const header = document.getElementById('header');
    if (header && window.scrollY > 10) {
        header.classList.add('scrolled');
    } else if (header) {
        header.classList.remove('scrolled');
    }
}

function handleKeydown(e) {
    if (e.key === 'Escape') {
        closeGradeModal();
        const userDropdown = document.getElementById('userDropdown');
        if (userDropdown) userDropdown.classList.remove('open');
    }
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
}

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

function toggleUserDropdown(e) {
    e.stopPropagation();
    const dropdown = document.getElementById('userDropdown');
    const btn = document.getElementById('userMenuBtn');
    if (dropdown && btn) {
        const isOpen = dropdown.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen);
    }
}

function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach(tab => {
        const isActive = tab.dataset.tab === tabName;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive);
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === `${tabName}Panel`);
        panel.hidden = panel.id !== `${tabName}Panel`;
    });
    currentTab = tabName;
    history.replaceState(null, '', tabName === 'grades' ? ' ' : `#${tabName}`);

    if (tabName === 'notifications') {
        const notificationsBadge = document.getElementById('notificationsBadge');
        const navNotifBadge = document.getElementById('navNotifBadge');
        if (notificationsBadge) notificationsBadge.textContent = '';
        if (navNotifBadge) navNotifBadge.textContent = '';
        notificationsData.forEach(n => n.unread = false);
        renderNotifications();
    }
    if (tabName === 'messages') {
        const navMsgBadge = document.getElementById('navMsgBadge');
        if (navMsgBadge) navMsgBadge.textContent = '';
        renderChats();
    }

    requestAnimationFrame(() => {
        const panel = document.getElementById(`${tabName}Panel`);
        if (panel) {
            const animatedElements = panel.querySelectorAll('.summary-card, .subject-card, .grade-item, .lesson, .homework-item, .notification-item, .chat-item');
            animatedElements.forEach((el, index) => {
                el.style.animation = 'none';
                el.offsetHeight;
                el.style.animation = `cardEnter 0.4s ease-out ${index * 30}ms both`;
            });
        }
    });
}

function updateNotificationsBadge() {
    const unreadCount = notificationsData.filter(n => n.unread).length;
    const badge = document.getElementById('notificationsBadge');
    const navBadge = document.getElementById('navNotifBadge');
    if (badge) {
        badge.textContent = unreadCount > 0 ? (unreadCount > 99 ? '99+' : unreadCount) : '';
    }
    if (navBadge) {
        navBadge.textContent = unreadCount > 0 ? (unreadCount > 99 ? '99+' : unreadCount) : '';
    }
}

function renderGrades() {
    const periodSelect = document.getElementById('periodSelect');
    const subjectFilter = document.getElementById('subjectFilter');
    const subjectFilterValue = subjectFilter ? subjectFilter.value : 'all';

    renderSummaryCards();

    const grid = document.getElementById('subjectsGrid');
    const emptyGrades = document.getElementById('emptyGrades');
    if (!grid) return;

    const subjects = Object.keys(gradesData);
    grid.innerHTML = subjects.map((subject, index) => {
        if (subjectFilterValue !== 'all' && subjectFilterValue !== subject) return '';

        const subjectGrades = gradesData[subject];
        if (subjectGrades.length === 0) return '';

        const avgGrade = (subjectGrades.reduce((sum, g) => sum + g.value, 0) / subjectGrades.length).toFixed(1);
        const subjectInfo = getSubjectInfo(subject);

        return `
            <div class="subject-card" style="animation-delay: ${index * 80}ms">
                <div class="subject-header">
                    <div class="subject-info">
                        <h3 class="subject-name">${subjectInfo.name}</h3>
                        <span class="subject-teacher">${subjectInfo.teacher}</span>
                    </div>
                    <div class="subject-avg">
                        <span class="subject-avg-value">${avgGrade}</span>
                        <span class="subject-avg-label">Средний балл</span>
                    </div>
                </div>
                <div class="grades-list" id="${subject}Grades">
                    ${subjectGrades.map((grade, gIndex) => `
                        <div class="grade-item" data-grade-id="${grade.id}" onclick="openGradeModal(${grade.id})" style="animation-delay: ${gIndex * 50}ms">
                            <div class="grade-main">
                                <div class="grade-value grade-${grade.value}">${grade.value}</div>
                                <div class="grade-info">
                                    <div class="grade-type">${grade.type}</div>
                                    <div class="grade-meta">
                                        <span class="grade-date">${formatDate(grade.date)}</span>
                                        <span class="grade-weight">Вес: ${grade.weight}</span>
                                    </div>
                                    ${grade.comment ? `<div class="grade-comment">${grade.comment}</div>` : ''}
                                </div>
                            </div>
                            <div class="grade-actions">
                                <button class="grade-detail-btn" onclick="event.stopPropagation(); openGradeModal(${grade.id})" aria-label="Подробнее об оценке">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');

    const hasGrades = subjects.some(s => {
        const grades = gradesData[s];
        return subjectFilterValue === 'all' || subjectFilterValue === s ? grades.length > 0 : false;
    });

    if (emptyGrades) {
        emptyGrades.style.display = hasGrades ? 'none' : 'flex';
    }

    if (periodSelect) {
        document.querySelectorAll('.rating-tab[data-period]').forEach(t => {
            t.classList.toggle('active', t.dataset.period === periodSelect.value);
        });
    }
}

function getSubjectInfo(subject) {
    const info = {
        math: { name: 'Математика', teacher: 'Иванова Мария Петровна', color: 'var(--primary)' },
        russian: { name: 'Русский язык', teacher: 'Петрова Анна Сергеевна', color: 'var(--accent-blue)' },
        physics: { name: 'Физика', teacher: 'Сидоров Алексей Владимирович', color: 'var(--accent-orange)' },
        chemistry: { name: 'Химия', teacher: 'Козлова Елена Игоревна', color: 'var(--accent-purple)' },
        english: { name: 'Английский язык', teacher: 'Смирнова Ольга Дмитриевна', color: 'var(--accent-green)' },
        history: { name: 'История', teacher: 'Козлов Сергей Игоревич', color: 'var(--accent-pink)' },
        biology: { name: 'Биология', teacher: 'Морозова Наталья Кирилловна', color: 'var(--success)' },
        geography: { name: 'География', teacher: 'Соколов Дмитрий Михайлович', color: 'var(--accent-orange)' },
        informatics: { name: 'Информатика', teacher: 'Новиков Андрей Павлович', color: 'var(--accent-purple)' }
    };
    return info[subject] || { name: subject, teacher: '', color: 'var(--primary)' };
}

function renderSummaryCards() {
    const allGrades = Object.values(gradesData).flat();
    const totalGrades = allGrades.length;
    const avgGrade = totalGrades > 0 ? (allGrades.reduce((sum, g) => sum + g.value, 0) / totalGrades).toFixed(1) : '—';
    const fives = allGrades.filter(g => g.value === 5).length;
    const fours = allGrades.filter(g => g.value === 4).length;
    const threes = allGrades.filter(g => g.value === 3).length;
    const twos = allGrades.filter(g => g.value === 2).length;

    const container = document.getElementById('summaryCards');
    if (!container) return;

    container.innerHTML = `
        <div class="summary-card" style="--card-color: var(--primary)">
            <div class="summary-icon avg">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="20" x2="18" y2="10"/>
                    <line x1="12" y1="20" x2="12" y2="4"/>
                    <line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
            </div>
            <div class="summary-info">
                <span class="summary-value">${avgGrade}</span>
                <span class="summary-label">Средний балл</span>
            </div>
        </div>
        <div class="summary-card" style="--card-color: var(--accent-orange)">
            <div class="summary-icon grades">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                </svg>
            </div>
            <div class="summary-info">
                <span class="summary-value">${totalGrades}</span>
                <span class="summary-label">Оценок за период</span>
            </div>
        </div>
        <div class="summary-card" style="--card-color: var(--success)">
            <div class="summary-icon fives">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
            </div>
            <div class="summary-info">
                <span class="summary-value">${fives}</span>
                <span class="summary-label">Пятёрок</span>
            </div>
        </div>
        <div class="summary-card" style="--card-color: var(--accent-blue)">
            <div class="summary-icon fours">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
            </div>
            <div class="summary-info">
                <span class="summary-value">${fours}</span>
                <span class="summary-label">Четвёрки</span>
            </div>
        </div>
        <div class="summary-card" style="--card-color: var(--warning)">
            <div class="summary-icon threes">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
            </div>
            <div class="summary-info">
                <span class="summary-value">${threes}</span>
                <span class="summary-label">Тройки</span>
            </div>
        </div>
        <div class="summary-card" style="--card-color: var(--danger)">
            <div class="summary-icon twos">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
            </div>
            <div class="summary-info">
                <span class="summary-value">${twos}</span>
                <span class="summary-label">Двойки</span>
            </div>
        </div>
    `;
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function openGradeModal(gradeId) {
    const allGrades = Object.values(gradesData).flat();
    const grade = allGrades.find(g => g.id === gradeId);
    if (!grade) return;

    currentGradeDetail = grade;
    const modal = document.getElementById('gradeModal');
    const body = document.getElementById('gradeModalBody');
    if (!modal || !body) return;

    const gradeColor = getGradeColor(grade.value);

    body.innerHTML = `
        <div class="grade-detail">
            <div class="grade-detail-header" style="--grade-color: ${gradeColor}">
                <div class="grade-detail-value grade-${grade.value}">${grade.value}</div>
                <div class="grade-detail-info">
                    <div class="grade-detail-type">${grade.type}</div>
                    <div class="grade-detail-subject">${grade.subject} • ${grade.teacher}</div>
                </div>
            </div>
            <div class="grade-detail-fields">
                <div class="detail-field">
                    <span class="detail-label">Дата</span>
                    <span class="detail-value">${formatDate(grade.date)}</span>
                </div>
                <div class="detail-field">
                    <span class="detail-label">Вес</span>
                    <span class="detail-value">${grade.weight}</span>
                </div>
                <div class="detail-field full-width">
                    <span class="detail-label">Комментарий учителя</span>
                    <span class="detail-value comment">${grade.comment || 'Комментария нет'}</span>
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('gradeModalClose');
    if (closeBtn) closeBtn.focus();
}

function getGradeColor(value) {
    const colors = { 5: 'var(--success)', 4: 'var(--accent-blue)', 3: 'var(--warning)', 2: 'var(--danger)' };
    return colors[value] || 'var(--primary)';
}

function closeGradeModal() {
    const modal = document.getElementById('gradeModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
    currentGradeDetail = null;
}

function renderSchedule() {
    const tbody = document.getElementById('scheduleBody');
    if (!tbody) return;

    const allTimes = new Set();
    DAY_NAMES.forEach(day => {
        scheduleData[day].forEach(lesson => allTimes.add(lesson.time));
    });
    const sortedTimes = Array.from(allTimes).sort();

    const today = new Date().getDay();
    const todayIndex = today === 0 ? 6 : today - 1;

    tbody.innerHTML = sortedTimes.map((time, timeIndex) => {
        const row = ['<td class="time-col">' + time + '</td>'];
        DAY_NAMES.forEach((day, dayIndex) => {
            const lesson = scheduleData[day].find(l => l.time === time);
            const isToday = dayIndex === todayIndex;
            const tdClass = isToday ? 'today-column' : '';

            if (lesson) {
                row.push(`
                    <td class="${tdClass}">
                        <div class="lesson-cell">
                            <div class="lesson" style="animation-delay: ${timeIndex * 30 + dayIndex * 20}ms">
                                <div class="lesson-name">${lesson.name}</div>
                                <div class="lesson-teacher">${lesson.teacher}</div>
                                <div class="lesson-room">${lesson.room}</div>
                                ${lesson.type ? `<div class="lesson-type">${lesson.type}</div>` : ''}
                            </div>
                        </div>
                    </td>
                `);
            } else {
                row.push('<td class="empty-cell ' + tdClass + '">—</td>');
            }
        });
        return '<tr>' + row.join('') + '</tr>';
    }).join('');
}

function renderDayCards() {
    const container = document.getElementById('dayCards');
    if (!container) return;

    const today = new Date();
    const days = [];

    for (let i = -3; i <= 10; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        days.push({
            date: date,
            isToday: i === 0,
            timestamp: date.getTime()
        });
    }

    container.innerHTML = days.map((day, index) => `
        <button class="day-card ${day.isToday ? 'today' : ''} ${index === 3 ? 'active' : ''}"
                data-day="${day.timestamp}"
                role="tab"
                aria-selected="${index === 3}"
                aria-label="${day.date.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}"
                style="animation-delay: ${index * 40}ms"
                onclick="selectDay(${day.timestamp}, this)">
            <div class="day-card-day">${day.date.toLocaleDateString('ru-RU', { weekday: 'short' })}</div>
            <div class="day-card-date">${day.date.getDate()}</div>
        </button>
    `).join('');

    currentDayIndex = 3;
}

function selectDay(timestamp, element) {
    document.querySelectorAll('.day-card').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });
    element.classList.add('active');
    element.setAttribute('aria-selected', 'true');

    element.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function scrollDayCards(direction) {
    const container = document.getElementById('dayCards');
    if (container) {
        const scrollAmount = 300;
        container.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }
}

function changeWeek(offset) {
    currentWeekOffset += offset;
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - today.getDay() + 1 + currentWeekOffset * 7);
    const saturday = new Date(monday);
    saturday.setDate(monday.getDate() + 5);

    const formatWeek = (date) => date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
    const indicator = document.getElementById('weekIndicator');
    if (indicator) {
        indicator.style.opacity = '0';
        indicator.style.transform = 'translateY(10px)';
        setTimeout(() => {
            indicator.textContent = `${formatWeek(monday)} – ${formatWeek(saturday)}`;
            indicator.style.opacity = '1';
            indicator.style.transform = 'translateY(0)';
        }, 150);
    }
}

function renderHomework(filter) {
    const container = document.getElementById('homeworkList');
    const emptyHomework = document.getElementById('emptyHomework');
    if (!container) return;

    const sections = [];
    if (filter === 'today' || filter === 'week') {
        const todayItems = homeworkData.today || [];
        if (todayItems.length > 0) {
            sections.push({ title: 'Сегодня', date: new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }), items: todayItems, badge: 'Сегодня' });
        }
    }

    if (filter === 'tomorrow' || filter === 'week') {
        const tomorrowItems = homeworkData.tomorrow || [];
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        if (tomorrowItems.length > 0) {
            sections.push({ title: 'Завтра', date: tomorrow.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }), items: tomorrowItems, badge: 'Завтра' });
        }
    }

    if (filter === 'week') {
        const weekItems = homeworkData.week || [];
        const friday = new Date();
        friday.setDate(friday.getDate() + (5 - friday.getDay()));
        if (weekItems.length > 0) {
            sections.push({ title: 'На неделю', date: `До ${friday.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}`, items: weekItems, badge: 'На неделю' });
        }
    }

    container.innerHTML = sections.map((section, sIndex) => `
        <div class="homework-day" style="animation-delay: ${sIndex * 100}ms">
            <div class="homework-day-header">
                <div>
                    <div class="homework-day-title">${section.title}</div>
                    <div class="homework-day-date">${section.date}</div>
                </div>
                <span class="homework-day-badge">${section.badge}</span>
            </div>
            <div class="homework-items">
                ${section.items.map((hw, hIndex) => `
                    <div class="homework-item" style="--subject-color: ${hw.color}; animation-delay: ${hIndex * 50}ms">
                        <div class="homework-subject" style="background: ${hw.color}1a; color: ${hw.color}; border-color: ${hw.color};">
                            ${hw.short}
                        </div>
                        <div class="homework-content">
                            <div class="homework-title">${hw.title}</div>
                            <div class="homework-meta">
                                <span class="homework-due">Сдать к ${hw.due}</span>
                                <span class="homework-status ${hw.status}">${hw.status === 'done' ? 'Выполнено' : hw.status === 'overdue' ? 'Просрочено' : 'В процессе'}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    if (emptyHomework) {
        emptyHomework.style.display = sections.length === 0 ? 'flex' : 'none';
    }
}

function renderNotifications() {
    const container = document.getElementById('notificationsList');
    const emptyNotifications = document.getElementById('emptyNotifications');
    if (!container) return;

    container.innerHTML = notificationsData.map((n, index) => `
        <div class="notification-item ${n.unread ? 'unread' : ''}" onclick="markNotificationRead(${n.id})" style="animation-delay: ${index * 60}ms">
            <div class="notification-icon ${n.type}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    ${getNotificationIcon(n.type)}
                </svg>
            </div>
            <div class="notification-content">
                <div class="notification-header">
                    <div class="notification-title">${n.title}</div>
                    <div class="notification-time">${n.time}</div>
                </div>
                <div class="notification-text">${n.text}</div>
                <div class="notification-footer">
                    <span class="notification-subject">${n.subject}</span>
                    <div class="notification-actions">
                        ${!n.unread ? '<button class="notification-action-btn" onclick="event.stopPropagation(); markNotificationUnread(' + n.id + ')">Непрочитано</button>' : ''}
                        <button class="notification-action-btn" onclick="event.stopPropagation(); deleteNotification(${n.id})">Удалить</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    if (emptyNotifications) {
        emptyNotifications.style.display = notificationsData.length === 0 ? 'flex' : 'none';
    }
}

function getNotificationIcon(type) {
    const icons = {
        grade: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
        homework: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
        schedule: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
        message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        system: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
    };
    return icons[type] || icons.system;
}

function markNotificationRead(id) {
    const notif = notificationsData.find(n => n.id === id);
    if (notif && notif.unread) {
        notif.unread = false;
        updateNotificationsBadge();
        renderNotifications();
        showToast('Уведомление отмечено как прочитанное', 'success');
    }
}

function markNotificationUnread(id) {
    const notif = notificationsData.find(n => n.id === id);
    if (notif && !notif.unread) {
        notif.unread = true;
        updateNotificationsBadge();
        renderNotifications();
    }
}

function deleteNotification(id) {
    const index = notificationsData.findIndex(n => n.id === id);
    if (index !== -1) {
        notificationsData.splice(index, 1);
        updateNotificationsBadge();
        renderNotifications();
        showToast('Уведомление удалено', 'info');
    }
}

function markAllNotificationsRead() {
    notificationsData.forEach(n => n.unread = false);
    updateNotificationsBadge();
    renderNotifications();
    showToast('Все уведомления отмечены как прочитанные', 'success');
}

function renderChats() {
    const container = document.getElementById('chatList');
    if (!container) return;

    container.innerHTML = chatsData.map((chat, index) => `
        <div class="chat-item ${currentChatId === chat.id ? 'active' : ''} ${chat.unread > 0 ? 'unread' : ''}"
             onclick="openChat(${chat.id})"
             role="option"
             aria-selected="${currentChatId === chat.id}"
             style="animation-delay: ${index * 50}ms">
            <div class="chat-avatar ${chat.online ? 'online' : ''}" style="background: ${chat.color}1a; color: ${chat.color}; border-color: ${chat.color};">
                ${chat.avatar}
            </div>
            <div class="chat-info">
                <div class="chat-header-row">
                    <span class="chat-name">${chat.name}</span>
                    <span class="chat-time">${chat.time}</span>
                </div>
                <div class="chat-last-message">
                    <span>${chat.lastMessage}</span>
                    ${chat.unread > 0 ? `<span class="chat-unread">${chat.unread}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function openChat(chatId) {
    currentChatId = chatId;
    const chat = chatsData.find(c => c.id === chatId);
    if (!chat) return;

    const chatPlaceholder = document.getElementById('chatPlaceholder');
    const chatActive = document.getElementById('chatActive');
    if (chatPlaceholder) chatPlaceholder.style.display = 'none';
    if (chatActive) chatActive.style.display = 'flex';

    const chatUserName = document.getElementById('chatUserName');
    const chatUserStatus = document.getElementById('chatUserStatus');
    const chatUserAvatar = document.getElementById('chatUserAvatar');
    const chatUserRole = document.getElementById('chatUserRole');

    if (chatUserName) chatUserName.textContent = chat.name;
    if (chatUserRole) chatUserRole.textContent = chat.role;
    if (chatUserStatus) {
        chatUserStatus.innerHTML = `<span class="status-dot ${chat.online ? 'online' : ''}" id="chatStatusDot"></span> ${chat.online ? 'В сети' : 'Не в сети'}`;
    }
    if (chatUserAvatar) {
        chatUserAvatar.innerHTML = `<span class="avatar-text">${chat.avatar}</span>`;
        chatUserAvatar.style.background = `${chat.color}1a`;
        chatUserAvatar.style.color = chat.color;
        chatUserAvatar.style.borderColor = chat.color;
    }

    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        const messages = messagesData[chatId] || [];
        chatMessages.innerHTML = messages.map((msg, index) => `
            <div class="message ${msg.sender === 'me' ? 'own' : ''}" style="animation-delay: ${index * 40}ms">
                <div class="message-avatar">${msg.sender === 'me' ? 'Я' : chat.avatar}</div>
                <div class="message-content">
                    <div class="message-text">${msg.text}</div>
                    <div class="message-time">${msg.time}</div>
                </div>
            </div>
        `).join('');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chat.unread = 0;
    const navMsgBadge = document.getElementById('navMsgBadge');
    if (navMsgBadge) {
        const total = chatsData.reduce((sum, c) => sum + c.unread, 0);
        navMsgBadge.textContent = total || '';
    }
    renderChats();
}

function toggleSendBtn() {
    const input = document.getElementById('chatInput');
    const btn = document.getElementById('sendBtn');
    if (input && btn) {
        btn.disabled = !input.value.trim();
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    if (!input || !currentChatId) return;

    const text = input.value.trim();
    if (!text) return;

    if (!messagesData[currentChatId]) messagesData[currentChatId] = [];
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

    messagesData[currentChatId].push({ id: Date.now(), text, sender: 'me', time: timeStr });
    input.value = '';
    toggleSendBtn();

    openChat(currentChatId);
    showToast('Сообщение отправлено', 'success');
}

function changeZoom(delta) {
    zoomLevel = Math.max(25, Math.min(200, zoomLevel + delta));
    const zoomValue = document.getElementById('zoomValue');
    if (zoomValue) zoomValue.textContent = `${zoomLevel}%`;
    document.body.style.zoom = `${zoomLevel}%`;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            ${getToastIcon(type)}
        </svg>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
        </button>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastEnter 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function getToastIcon(type) {
    const icons = {
        success: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
        error: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
        warning: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
        info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
    };
    return icons[type] || icons.info;
}

document.addEventListener('DOMContentLoaded', init);
