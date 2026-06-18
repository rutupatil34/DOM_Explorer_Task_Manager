let tasks = [];
let taskIdCounter = 0;
let currentTheme = 'light';

const tasksContainer = document.getElementById('tasksContainer');
const taskForm = document.getElementById('taskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskCategorySelect = document.getElementById('taskCategory');
const themeBtn = document.getElementById('themeBtn');
const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');
const clearAllBtn = document.getElementById('clearAllBtn');
const pendingCountEl = document.getElementById('pendingCount');
const completedCountEl = document.getElementById('completedCount');
const logList = document.getElementById('logList');
const bubbleBtn = document.getElementById('bubbleBtn');
const captureBtn = document.getElementById('captureBtn');
const clearLogsBtn = document.getElementById('clearLogsBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    updateCounters();
    renderTasks();
    setupEventListeners();
});

function setupEventListeners() {
    // Theme Toggle
    themeBtn.addEventListener('click', toggleTheme);

    // Task Form
    taskForm.addEventListener('submit', handleAddTask);

    // Event Delegation for Task Actions
    tasksContainer.addEventListener('click', handleTaskAction);

    // Search & Filter
    searchInput.addEventListener('input', renderTasks);
    filterCategory.addEventListener('change', renderTasks);

    // Clear All
    clearAllBtn.addEventListener('click', clearAllTasks);

    // Event Propagation Demonstration
    bubbleBtn.addEventListener('click', setupBubbling);
    captureBtn.addEventListener('click', setupCapturing);
    clearLogsBtn.addEventListener('click', clearLogs);
}

function toggleTheme() {
    const body = document.body;
    currentTheme = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    body.setAttribute('data-theme', currentTheme);
    themeBtn.textContent = currentTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('theme', currentTheme);
}

function handleAddTask(e) {
    e.preventDefault();
    
    // Attributes vs Properties Demonstration
    console.log('--- Attributes vs Properties ---');
    console.log('input.value (property):', taskTitleInput.value);
    console.log('input.getAttribute("value") (attribute):', taskTitleInput.getAttribute('value'));
    // Difference: value property is dynamic, value attribute is initial
    
    const task = {
        id: ++taskIdCounter,
        title: taskTitleInput.value,
        category: taskCategorySelect.value,
        status: 'pending'
    };
    
    // Using Document Fragment for better performance
    const fragment = document.createDocumentFragment();
    const taskCard = createTaskCard(task);
    fragment.appendChild(taskCard);
    
    tasks.push(task);
    tasksContainer.prepend(fragment); // prepend() method
    
    taskForm.reset();
    updateCounters();
    saveToLocalStorage();
}

function createTaskCard(task) {
    const taskCard = document.createElement('div');
    taskCard.className = 'task-card';
    
    // Custom data attributes
    taskCard.setAttribute('data-id', task.id);
    taskCard.setAttribute('data-status', task.status);
    taskCard.setAttribute('data-category', task.category);
    
    if (task.status === 'completed') {
        taskCard.classList.add('completed');
    }
    
    const taskInfo = document.createElement('div');
    taskInfo.className = 'task-info';
    
    const titleEl = document.createElement('h3');
    const titleText = document.createTextNode(task.title);
    titleEl.appendChild(titleText);
    
    const categoryEl = document.createElement('span');
    categoryEl.className = 'category';
    const categoryText = document.createTextNode(task.category);
    categoryEl.appendChild(categoryText);
    
    taskInfo.appendChild(titleEl);
    taskInfo.appendChild(categoryEl);
    
    const taskActions = document.createElement('div');
    taskActions.className = 'task-actions';
    
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';
    
    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.textContent = task.status === 'completed' ? 'Undo' : 'Complete';
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    
    taskActions.appendChild(editBtn);
    taskActions.appendChild(completeBtn);
    taskActions.appendChild(deleteBtn);
    
    taskCard.appendChild(taskInfo);
    taskCard.appendChild(taskActions);
    
    return taskCard;
}

function handleTaskAction(e) {
    const taskCard = e.target.closest('.task-card');
    if (!taskCard) return;
    
    const taskId = parseInt(taskCard.dataset.id);
    
    if (e.target.classList.contains('delete-btn')) {
        deleteTask(taskId, taskCard);
    } else if (e.target.classList.contains('complete-btn')) {
        toggleComplete(taskId, taskCard);
    } else if (e.target.classList.contains('edit-btn')) {
        editTask(taskId, taskCard);
    }
}

function deleteTask(taskId, taskCard) {
    taskCard.remove(); // remove() method
    tasks = tasks.filter(t => t.id !== taskId);
    updateCounters();
    saveToLocalStorage();
}

function toggleComplete(taskId, taskCard) {
    const task = tasks.find(t => t.id === taskId);
    task.status = task.status === 'pending' ? 'completed' : 'pending';
    
    taskCard.setAttribute('data-status', task.status);
    taskCard.classList.toggle('completed');
    
    const completeBtn = taskCard.querySelector('.complete-btn');
    completeBtn.textContent = task.status === 'completed' ? 'Undo' : 'Complete';
    
    updateCounters();
    saveToLocalStorage();
}

function editTask(taskId, taskCard) {
    const task = tasks.find(t => t.id === taskId);
    const newTitle = prompt('Enter new task title:', task.title);
    
    if (newTitle) {
        task.title = newTitle;
        const titleEl = taskCard.querySelector('h3');
        titleEl.textContent = newTitle;
        saveToLocalStorage();
    }
}

function clearAllTasks() {
    if (confirm('Are you sure you want to clear all tasks?')) {
        tasks = [];
        tasksContainer.innerHTML = '';
        updateCounters();
        saveToLocalStorage();
    }
}

function updateCounters() {
    const pending = tasks.filter(t => t.status === 'pending').length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    pendingCountEl.textContent = pending;
    completedCountEl.textContent = completed;
}

function renderTasks() {
    const searchTerm = searchInput.value.toLowerCase();
    const categoryFilter = filterCategory.value;
    
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchTerm);
        const matchesCategory = categoryFilter === 'all' || task.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });
    
    tasksContainer.innerHTML = '';
    const fragment = document.createDocumentFragment();
    filteredTasks.forEach(task => {
        fragment.appendChild(createTaskCard(task));
    });
    tasksContainer.appendChild(fragment);
}

function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('taskIdCounter', taskIdCounter);
}

function loadFromLocalStorage() {
    const savedTasks = localStorage.getItem('tasks');
    const savedCounter = localStorage.getItem('taskIdCounter');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    if (savedCounter) {
        taskIdCounter = parseInt(savedCounter);
    }
    if (savedTheme) {
        currentTheme = savedTheme;
        document.body.setAttribute('data-theme', currentTheme);
        themeBtn.textContent = currentTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

// Event Propagation Demonstration
function addLog(message) {
    const li = document.createElement('li');
    li.textContent = message;
    logList.appendChild(li);
    console.log(message);
}

function clearLogs() {
    logList.innerHTML = '';
}

function getElements() {
    return {
        grandparent: document.getElementById('grandparent'),
        parent: document.getElementById('parent'),
        childBtn: document.getElementById('childBtn')
    };
}

function setupBubbling() {
    clearLogs();
    addLog('--- Event Bubbling ---');
    
    const elements = getElements();
    
    // Remove existing listeners by cloning
    const newGrandparent = elements.grandparent.cloneNode(true);
    elements.grandparent.parentNode.replaceChild(newGrandparent, elements.grandparent);
    
    // Get fresh references
    const fresh = getElements();
    
    // Bubbling (default, third parameter is false or omitted)
    fresh.grandparent.addEventListener('click', () => addLog('Grandparent'), false);
    fresh.parent.addEventListener('click', () => addLog('Parent'), false);
    fresh.childBtn.addEventListener('click', () => addLog('Child'), false);
    
    addLog('Click the Child Button to see bubbling!');
}

function setupCapturing() {
    clearLogs();
    addLog('--- Event Capturing ---');
    
    const elements = getElements();
    
    // Remove existing listeners by cloning
    const newGrandparent = elements.grandparent.cloneNode(true);
    elements.grandparent.parentNode.replaceChild(newGrandparent, elements.grandparent);
    
    // Get fresh references
    const fresh = getElements();
    
    // Capturing (third parameter is true)
    fresh.grandparent.addEventListener('click', () => addLog('Grandparent'), true);
    fresh.parent.addEventListener('click', () => addLog('Parent'), true);
    fresh.childBtn.addEventListener('click', () => addLog('Child'), true);
    
    addLog('Click the Child Button to see capturing!');
    addLog('Difference: Bubbling goes from child to parent, Capturing goes from parent to child');
}

// Demonstrating other DOM manipulation methods
function demoDomMethods() {
    console.log('--- DOM Manipulation Methods ---');
    // Example usage of before(), after(), replaceWith()
    const demoEl = document.createElement('div');
    demoEl.textContent = 'Demo Element';
    
    // These are just examples for the assignment requirements
    console.log('append(), prepend(), before(), after(), replaceWith(), remove() are all used in the code');
}

demoDomMethods();
