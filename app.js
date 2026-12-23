// PAGE NAVIGATION

function showPage(pageId) {

    const page = document.getElementById(pageId);

    if (!page) return;

    if (pageId === 'dashboard' && !getCurrentUser()) {
        showPage('login');
        return;
    }

    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });

    page.classList.add('active');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


// USER DATA

function getUsers() {
    return JSON.parse(localStorage.getItem('ccUsers') || '[]');
}

function getCurrentUser() {
    return JSON.parse(sessionStorage.getItem('ccCurrentUser') || 'null');
}


// REGISTER

document.getElementById('registerForm').addEventListener('submit', function(e) {

    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;

    const users = getUsers();

    const message = document.getElementById('registerMessage');

    if (password.length < 6) {
        message.style.color = 'red';
        message.textContent = 'Password must contain at least 6 characters.';
        return;
    }

    if (users.some(user => user.email === email)) {
        message.style.color = 'red';
        message.textContent = 'Email already registered. Please login.';
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem('ccUsers', JSON.stringify(users));

    message.style.color = 'green';
    message.textContent = 'Registration successful! Please login.';

    this.reset();
});


// LOGIN

document.getElementById('loginForm').addEventListener('submit', function(e) {

    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();

    const user = users.find(u =>
        u.email === email && u.password === password
    );

    const message = document.getElementById('loginMessage');

    if (!user) {
        message.style.color = 'red';
        message.textContent = 'Invalid email or password. Please check your details.';
        return;
    }

    sessionStorage.setItem('ccCurrentUser', JSON.stringify({
        name: user.name,
        email: user.email
    }));

    this.reset();

    updateNavigation();
    loadDashboard();

    showPage('dashboard');
});


// PASSWORD SHOW / HIDE

function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (input.type === 'password') {
        input.type = 'text';
        button.textContent = '🙈';
    } else {
        input.type = 'password';
        button.textContent = '👁';
    }
}


// NAVIGATION UPDATE

function updateNavigation() {

    const user = getCurrentUser();

    document.getElementById('guestButtons').hidden = !!user;

    document.getElementById('userButtons').hidden = !user;

    document.getElementById('dashboardLink').hidden = !user;
}


// DASHBOARD

function openDashboard() {

    if (getCurrentUser()) {
        loadDashboard();
        showPage('dashboard');
    } else {
        showPage('login');
    }
}


function loadDashboard() {

    const user = getCurrentUser();

    if (!user) return;

    document.getElementById('welcomeTitle').textContent =
        'Welcome, ' + user.name + '!';

    const courses = JSON.parse(
        localStorage.getItem('ccCourses_' + user.email) || '[]'
    );

    document.getElementById('courseCount').textContent = courses.length;

    const container = document.getElementById('myCourses');

    if (courses.length === 0) {

        container.innerHTML =
            '<p>No courses enrolled yet. Explore our courses to get started!</p>';

        return;
    }

    container.innerHTML = '';

    courses.forEach(course => {

        const item = document.createElement('div');

        item.className = 'enrolled-item';

        const title = document.createElement('span');
        title.textContent = '📘 ' + course;

        const status = document.createElement('span');
        status.textContent = 'Enrolled';
        status.style.color = '#1688e8';

        item.appendChild(title);
        item.appendChild(status);

        container.appendChild(item);
    });
}


// COURSE ENROLLMENT

function startLearning(courseName) {

    const user = getCurrentUser();

    if (!user) {
        alert('Please login to enroll in a course.');
        showPage('login');
        return;
    }

    const key = 'ccCourses_' + user.email;

    const courses = JSON.parse(localStorage.getItem(key) || '[]');

    if (courses.includes(courseName)) {
        alert('You have already enrolled in this course.');
        return;
    }

    courses.push(courseName);

    localStorage.setItem(key, JSON.stringify(courses));

    alert('Successfully enrolled in ' + courseName + '!');

    loadDashboard();
}


// LOGOUT

function logout() {

    sessionStorage.removeItem('ccCurrentUser');

    updateNavigation();

    showPage('home');
}


// INITIAL PAGE SETUP

updateNavigation();