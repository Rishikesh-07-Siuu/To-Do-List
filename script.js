// Compact To-Do List with Advanced Features
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all';
let categoryFilter = 'all';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('darkMode') === 'true') document.body.classList.add('dark-mode');
    render();
    updateProgress();
});

// Keyboard shortcuts
document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.key === '/') {
        e.preventDefault();
        document.getElementById('taskInput').focus();
    }
});

// Add task
document.getElementById('addBtn').addEventListener('click', () => {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return input.classList.add('shake') || setTimeout(() => input.classList.remove('shake'), 300);
    
    tasks.push({ 
        id: Date.now(), 
        text, 
        completed: false, 
        priority: document.getElementById('prioritySelect').value,
        category: document.getElementById('categorySelect').value,
        dueDate: document.getElementById('dueDateInput').value,
        createdAt: new Date().toISOString()
    });
    input.value = '';
    document.getElementById('prioritySelect').value = 'medium';
    document.getElementById('dueDateInput').value = '';
    save();
});

document.getElementById('taskInput').addEventListener('keypress', e => e.key === 'Enter' && document.getElementById('addBtn').click());

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filter = btn.dataset.filter;
        render();
    });
});

// Category filter
document.getElementById('categoryFilter')?.addEventListener('change', e => {
    categoryFilter = e.target.value;
    render();
});

// Search
document.getElementById('searchInput').addEventListener('input', render);

// Clear completed
document.getElementById('clearCompleted').addEventListener('click', () => {
    const count = tasks.filter(t => t.completed).length;
    if (count && confirm(`Delete ${count} completed task${count > 1 ? 's' : ''}?`)) {
        tasks = tasks.filter(t => !t.completed);
        save();
    }
});

// Mark all as complete
document.getElementById('markAllComplete')?.addEventListener('click', () => {
    tasks.forEach(t => t.completed = true);
    save();
});

// Dark mode
document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
});

// Check if task is overdue
function isOverdue(dueDate) {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date(new Date().setHours(0,0,0,0));
}

function isDueToday(dueDate) {
    if (!dueDate) return false;
    const today = new Date().setHours(0,0,0,0);
    const due = new Date(dueDate).setHours(0,0,0,0);
    return today === due;
}

function getTimeAgo(timestamp) {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

// Main render function
function render() {
    const list = document.getElementById('taskList');
    const search = document.getElementById('searchInput').value.toLowerCase();
    list.innerHTML = '';
    
    const filtered = tasks.filter(t => {
        if (filter === 'active' && t.completed) return false;
        if (filter === 'completed' && !t.completed) return false;
        if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
        if (search && !t.text.toLowerCase().includes(search)) return false;
        return true;
    });

    filtered.forEach(task => {
        const overdue = isOverdue(task.dueDate);
        const dueToday = isDueToday(task.dueDate);
        const li = document.createElement('li');
        li.className = `task-item priority-${task.priority}${task.completed ? ' completed' : ''}${overdue ? ' overdue' : ''}`;
        
        let dueDateHTML = '';
        if (task.dueDate) {
            dueDateHTML = `<span class="due-date ${overdue ? 'overdue' : dueToday ? 'due-today' : ''}">
                ${overdue ? '⚠️ Overdue' : dueToday ? '📅 Due today' : '📅 ' + new Date(task.dueDate).toLocaleDateString()}
            </span>`;
        }
        
        li.innerHTML = `
            <div class="task-checkbox" onclick="toggle(${task.id})"></div>
            <div class="task-content">
                <span class="task-text" ondblclick="edit(this, ${task.id})">${task.text}</span>
                <div class="task-meta">
                    <span class="category-tag ${task.category}">${task.category}</span>
                    <span class="priority-badge ${task.priority}">${task.priority}</span>
                    ${dueDateHTML}
                    <span class="time-ago">⏱️ ${getTimeAgo(task.createdAt)}</span>
                </div>
            </div>
            <button class="delete-btn" onclick="remove(${task.id})">×</button>
        `;
        list.appendChild(li);
    });

    const empty = document.getElementById('emptyState');
    empty.classList.toggle('hidden', filtered.length > 0);
    
    document.getElementById('totalTasks').textContent = `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`;
    document.getElementById('completedTasks').textContent = `${tasks.filter(t => t.completed).length} completed`;
    document.getElementById('clearCompleted').disabled = !tasks.some(t => t.completed);
    
    updateProgress();
}

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percentage = total ? Math.round((completed / total) * 100) : 0;
    
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    
    if (progressBar) progressBar.style.width = percentage + '%';
    if (progressText) progressText.textContent = `${percentage}% Complete`;
}

function toggle(id) { 
    const task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
    save(); 
}

function remove(id) { 
    tasks = tasks.filter(t => t.id !== id); 
    save(); 
}

function save() { 
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
    render(); 
}

function edit(el, id) {
    if (tasks.find(t => t.id === id).completed) return;
    el.contentEditable = true;
    el.classList.add('editing');
    el.focus();
    
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    
    const saveEdit = () => {
        el.contentEditable = false;
        el.classList.remove('editing');
        const text = el.textContent.trim();
        if (text) tasks.find(t => t.id === id).text = text;
        save();
    };
    
    el.addEventListener('blur', saveEdit, { once: true });
    el.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            el.blur();
        }
    }, { once: true });
}
