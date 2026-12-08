const PROFILE_KEY = 'schoolPortalProfile';

const defaultProfile = {
    name: 'Иванов Иван Иванович',
    role: 'Студент',
    school: 'МГУ имени М.В. Ломоносова, г. Москва',
    className: 'ИВТ-42',
    birthDate: '15.05.2004',
    gender: 'Мужской',
    snils: '123-456-789 00',
    classTeacher: 'Профессор Петров Петр Петрович',
    enrollmentYear: '2022',
    educationForm: 'Очная',
    language: 'Русский',
    email: 'ivanov.i@msu.ru',
    phone: '+7 (999) 123-45-67',
    parentEmail: 'ivanov.parent@mail.ru',
    parentPhone: '+7 (999) 765-43-21',
    lastLogin: '06.12.2026, 14:32',
    ip: '192.168.1.45',
    device: 'Android / Chrome Mobile',
    twoFactor: true,
    gosuslugi: true,
    parents: [
        { name: 'Иванов Иван Петрович', role: 'Отец', avatar: 'И.П.', online: true },
        { name: 'Иванова Мария Ивановна', role: 'Мать', avatar: 'М.И.', online: false }
    ],
    achievements: [
        { name: 'Диплом олимпиады', desc: 'Математика, районный этап', icon: 'diamond' },
        { name: 'Активный участник', desc: 'Университетская конференция', icon: 'user-check' },
        { name: 'Волонтёр года', desc: 'Областной этап', icon: 'award' },
        { name: 'Отличник семестра', desc: '2 семестр 2026/2027', icon: 'check-circle' }
    ]
};

function loadProfile() {
    try {
        const stored = localStorage.getItem(PROFILE_KEY);
        return stored ? { ...defaultProfile, ...JSON.parse(stored) } : { ...defaultProfile };
    } catch {
        return { ...defaultProfile };
    }
}

function saveProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function applyProfile(profile) {
    document.getElementById('profileName').textContent = profile.name;
    document.getElementById('profileRole').textContent = profile.role;
    document.getElementById('profileSchool').textContent = profile.school;
    document.getElementById('profileClass').textContent = profile.className;

    const avatarText = profile.name.split(' ').map(n => n[0]).join('.') + '.';
    document.querySelectorAll('.avatar-text').forEach(el => el.textContent = avatarText);
    document.querySelector('.profile-name').textContent = profile.name;
    document.querySelector('.profile-role').textContent = profile.role;
    document.querySelector('.profile-school').textContent = profile.school;

    const infoLabels = {
        'ФИО': profile.name,
        'Дата рождения': profile.birthDate,
        'Пол': profile.gender,
        'СНИЛС': profile.snils,
        'Школа': profile.school.split(',')[0],
        'Класс': profile.className,
        'Классный руководитель': profile.classTeacher,
        'Год поступления': profile.enrollmentYear,
        'Форма обучения': profile.educationForm,
        'Язык обучения': profile.language,
        'Email (ученик)': profile.email,
        'Телефон (ученик)': profile.phone,
        'Email (родитель 1)': profile.parentEmail,
        'Телефон (родитель 1)': profile.parentPhone
    };

    document.querySelectorAll('.info-row').forEach(row => {
        const label = row.querySelector('.info-label');
        const value = row.querySelector('.info-value');
        if (label && infoLabels[label.textContent.trim()]) {
            value.textContent = infoLabels[label.textContent.trim()];
        }
    });

    const parentContainer = document.querySelector('.card-body:has(.parent-card)');
    if (parentContainer) {
        parentContainer.innerHTML = profile.parents.map(p => `
            <div class="parent-card">
                <div class="parent-avatar">
                    <span>${p.avatar}</span>
                </div>
                <div class="parent-info">
                    <span class="parent-name">${p.name}</span>
                    <span class="parent-role">${p.role}</span>
                </div>
                <div class="parent-status">
                    <span class="status-dot ${p.online ? 'online' : ''}"></span>
                    <span>${p.online ? 'В сети' : 'Не в сети'}</span>
                </div>
            </div>
        `).join('');
    }

    const achievementsContainer = document.querySelector('.achievements-grid');
    if (achievementsContainer) {
        achievementsContainer.innerHTML = profile.achievements.map(a => `
            <div class="achievement-item">
                <div class="achievement-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        ${getAchievementIcon(a.icon)}
                    </svg>
                </div>
                <span class="achievement-name">${a.name}</span>
                <span class="achievement-desc">${a.desc}</span>
            </div>
        `).join('');
    }

    const userDropdownName = document.getElementById('dropdownUserName');
    if (userDropdownName) userDropdownName.textContent = profile.name;
    const userDropdownRole = document.querySelector('.user-role');
    if (userDropdownRole) userDropdownRole.textContent = profile.role;
    const userDropdownSchool = document.querySelector('.user-school');
    if (userDropdownSchool) userDropdownSchool.textContent = profile.school;
}

function getAchievementIcon(type) {
    const icons = {
        diamond: '<path d="M12 2L2 7l10 5 10-5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
        'user-check': '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
        award: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
        'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'
    };
    return icons[type] || icons.diamond;
}

function initProfile() {
    const profile = loadProfile();
    applyProfile(profile);
    renderUsers();

    const addUserBtn = document.getElementById('addUserBtn');
    if (addUserBtn) addUserBtn.addEventListener('click', addUser);

    const editBtn = document.getElementById('editProfileBtn');
    const editSection = document.getElementById('profileEditSection');
    const closeBtn = document.getElementById('profileEditClose');
    const cancelBtn = document.getElementById('profileEditCancel');
    const form = document.getElementById('profileEditForm');

    // User menu dropdown toggle
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('open');
        });
        document.addEventListener('click', (e) => {
            if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove('open');
            }
        });
    }

    // Quick edit: name and role right in the dropdown
    const quickEditBtn = document.getElementById('quickEditBtn');
    const quickEditPanel = document.getElementById('quickEditPanel');
    const quickEditSave = document.getElementById('quickEditSave');
    const quickEditCancel = document.getElementById('quickEditCancel');
    if (quickEditBtn && quickEditPanel) {
        quickEditBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const p = loadProfile();
            document.getElementById('quickEditName').value = p.name;
            setSelectValue('quickEditRole', p.role, 'Студент');
            quickEditPanel.hidden = false;
        });
        quickEditPanel.addEventListener('click', (e) => e.stopPropagation());
        if (quickEditCancel) {
            quickEditCancel.addEventListener('click', () => {
                quickEditPanel.hidden = true;
            });
        }
        if (quickEditSave) {
            quickEditSave.addEventListener('click', () => {
                const p = loadProfile();
                p.name = document.getElementById('quickEditName').value.trim() || p.name;
                p.role = document.getElementById('quickEditRole').value;
                saveProfile(p);
                applyProfile(p);
                quickEditPanel.hidden = true;
                showToast('Имя и роль обновлены', 'success');
            });
        }
    }

    if (editBtn && editSection) {
        editBtn.addEventListener('click', () => {
            editSection.style.display = 'block';
            const p = loadProfile();
            populateEditForm(p);
            editSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    function closeEdit() {
        editSection.style.display = 'none';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeEdit);
    if (cancelBtn) cancelBtn.addEventListener('click', closeEdit);

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const profile = collectFormData();
            saveProfile(profile);
            applyProfile(profile);
            closeEdit();
            showToast('Профиль обновлён', 'success');
        });
    }
}

function setSelectValue(selectId, value, fallback) {
    const select = document.getElementById(selectId);
    if (!select) return;
    const v = value || fallback;
    if (v && !Array.from(select.options).some(o => o.value === v)) {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = v;
        select.appendChild(opt);
    }
    select.value = v || '';
}

function populateEditForm(p) {
    document.getElementById('profileName').value = p.name || '';
    setSelectValue('profileRole', p.role, 'Студент');
    document.getElementById('profileBirthDate').value = formatDateForInput(p.birthDate) || '';
    document.getElementById('profileGender').value = p.gender || 'Мужской';
    document.getElementById('profileSNILS').value = p.snils || '';
    document.getElementById('profileSchool').value = p.school || '';
    document.getElementById('profileClass').value = p.className || '';
    document.getElementById('profileClassTeacher').value = p.classTeacher || '';
    document.getElementById('profileEnrollmentYear').value = p.enrollmentYear || '';
    document.getElementById('profileEducationForm').value = p.educationForm || 'Очная';
    document.getElementById('profileLanguage').value = p.language || 'Русский';
    document.getElementById('profileEmail').value = p.email || '';
    document.getElementById('profilePhone').value = p.phone || '';
    document.getElementById('profileParentEmail').value = p.parentEmail || '';
    document.getElementById('profileParentPhone').value = p.parentPhone || '';

    // Parents
    if (p.parents && p.parents.length >= 1) {
        document.getElementById('profileParent1Name').value = p.parents[0].name || '';
        document.getElementById('profileParent1Role').value = p.parents[0].role || 'Отец';
    }
    if (p.parents && p.parents.length >= 2) {
        document.getElementById('profileParent2Name').value = p.parents[1].name || '';
        document.getElementById('profileParent2Role').value = p.parents[1].role || 'Мать';
    }
}

function collectFormData() {
    const profile = { ...loadProfile() };

    profile.name = document.getElementById('profileName').value;
    profile.role = document.getElementById('profileRole').value;
    profile.birthDate = formatDateForDisplay(document.getElementById('profileBirthDate').value);
    profile.gender = document.getElementById('profileGender').value;
    profile.snils = document.getElementById('profileSNILS').value;
    profile.school = document.getElementById('profileSchool').value;
    profile.className = document.getElementById('profileClass').value;
    profile.classTeacher = document.getElementById('profileClassTeacher').value;
    profile.enrollmentYear = document.getElementById('profileEnrollmentYear').value;
    profile.educationForm = document.getElementById('profileEducationForm').value;
    profile.language = document.getElementById('profileLanguage').value;
    profile.email = document.getElementById('profileEmail').value;
    profile.phone = document.getElementById('profilePhone').value;
    profile.parentEmail = document.getElementById('profileParentEmail').value;
    profile.parentPhone = document.getElementById('profileParentPhone').value;

    // Parents
    const parent1Name = document.getElementById('profileParent1Name').value;
    const parent1Role = document.getElementById('profileParent1Role').value;
    const parent2Name = document.getElementById('profileParent2Name').value;
    const parent2Role = document.getElementById('profileParent2Role').value;

    profile.parents = [];
    if (parent1Name) {
        profile.parents.push({
            name: parent1Name,
            role: parent1Role,
            avatar: getInitials(parent1Name),
            online: true
        });
    }
    if (parent2Name) {
        profile.parents.push({
            name: parent2Name,
            role: parent2Role,
            avatar: getInitials(parent2Name),
            online: false
        });
    }
    if (profile.parents.length === 0) {
        profile.parents = [
            { name: 'Иванов Иван Петрович', role: 'Отец', avatar: 'И.П.', online: true },
            { name: 'Иванова Мария Ивановна', role: 'Мать', avatar: 'М.И.', online: false }
        ];
    }

    return profile;
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('.') + '.';
}

const USERS_KEY = 'schoolPortalUsers';

function loadUsers() {
    try {
        const stored = localStorage.getItem(USERS_KEY);
        if (stored) return JSON.parse(stored);
    } catch { /* fall through to default */ }
    const p = loadProfile();
    return [{ id: 1, name: p.name, role: p.role, active: true }];
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function renderUsers() {
    const list = document.getElementById('usersList');
    if (!list) return;
    const users = loadUsers();
    list.innerHTML = users.map(u => `
        <div class="user-row ${u.active ? 'active' : ''}">
            <div class="user-row-avatar">${getInitials(u.name)}</div>
            <div class="user-row-info">
                <span class="user-row-name">${u.name}</span>
                <span class="user-row-role">${u.role}</span>
            </div>
            ${u.active
                ? '<span class="badge badge-success">Текущий</span>'
                : `<button type="button" class="btn btn-secondary btn-sm" data-switch-user="${u.id}">Войти</button>`}
            ${users.length > 1 ? `<button type="button" class="btn-icon user-row-delete" data-delete-user="${u.id}" aria-label="Удалить пользователя">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>` : ''}
        </div>
    `).join('');

    list.querySelectorAll('[data-switch-user]').forEach(btn => {
        btn.addEventListener('click', () => switchUser(Number(btn.dataset.switchUser)));
    });
    list.querySelectorAll('[data-delete-user]').forEach(btn => {
        btn.addEventListener('click', () => deleteUser(Number(btn.dataset.deleteUser)));
    });
}

function switchUser(id) {
    const users = loadUsers();
    const target = users.find(u => u.id === id);
    if (!target) return;
    users.forEach(u => u.active = u.id === id);
    saveUsers(users);
    const profile = loadProfile();
    profile.name = target.name;
    profile.role = target.role;
    saveProfile(profile);
    applyProfile(profile);
    renderUsers();
    showToast(`Вы вошли как ${target.name}`, 'success');
}

function deleteUser(id) {
    let users = loadUsers();
    if (users.length <= 1) return;
    const wasActive = users.find(u => u.id === id)?.active;
    users = users.filter(u => u.id !== id);
    if (wasActive && users.length) {
        users[0].active = true;
        const profile = loadProfile();
        profile.name = users[0].name;
        profile.role = users[0].role;
        saveProfile(profile);
        applyProfile(profile);
    }
    saveUsers(users);
    renderUsers();
    showToast('Пользователь удалён', 'info');
}

function addUser() {
    const nameInput = document.getElementById('newUserName');
    const roleInput = document.getElementById('newUserRole');
    if (!nameInput || !roleInput) return;
    const name = nameInput.value.trim();
    if (!name) {
        showToast('Введите ФИО пользователя', 'error');
        return;
    }
    const users = loadUsers();
    const nextId = users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
    users.push({ id: nextId, name, role: roleInput.value, active: false });
    saveUsers(users);
    nameInput.value = '';
    renderUsers();
    showToast(`Пользователь «${name}» добавлен`, 'success');
}

function formatDateForInput(dateStr) {
    // Convert from DD.MM.YYYY to YYYY-MM-DD for input[type=date]
    if (!dateStr) return '';
    const parts = dateStr.split('.');
    if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return '';
}

function formatDateForDisplay(dateStr) {
    // Convert from YYYY-MM-DD to DD.MM.YYYY for display
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}.${parts[1]}.${parts[0]}`;
    }
    return dateStr;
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

document.addEventListener('DOMContentLoaded', initProfile);

window.loadProfile = loadProfile;
window.saveProfile = saveProfile;
window.applyProfile = applyProfile;