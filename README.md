# 📝 Modern To-Do List Application

A clean, modern, and interactive To-Do List application built with vanilla HTML, CSS, and JavaScript. Features smooth animations, responsive design, and persistent data storage using localStorage.

## ✨ Features

- ✅ **Add Tasks** - Quickly add new tasks with Enter key or button click
- ✓ **Mark Complete** - Toggle tasks between completed and incomplete states
- 🗑️ **Delete Tasks** - Remove tasks with smooth animations
- 💾 **Data Persistence** - Tasks are saved to browser localStorage
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Gradient backgrounds, smooth transitions, and hover effects
- 📊 **Task Statistics** - Real-time count of total and completed tasks

## 🗂️ Project Structure

```
todo-list/
│
├── index.html      # Main HTML structure
├── style.css       # All styling and animations
├── script.js       # Application logic and localStorage handling
└── README.md       # Documentation
```

## 🧠 Logic Explanation

### Data Structure
Each task is stored as an object with the following properties:
```javascript
{
    id: 1234567890,           // Unique timestamp-based ID
    text: "Buy groceries",    // Task description
    completed: false,         // Completion status
    createdAt: "2026-01-07"  // Creation timestamp
}
```

### Key Functions

1. **`addTask()`** - Validates input, creates task object, saves to localStorage
2. **`renderTasks()`** - Displays all tasks in the UI and updates statistics
3. **`toggleTask(id)`** - Marks task as complete/incomplete
4. **`deleteTask(id)`** - Removes task from array and localStorage
5. **`saveTasks()`** - Saves current tasks array to localStorage
6. **`loadTasks()`** - Retrieves tasks from localStorage on page load

### localStorage Implementation
- **Save**: `localStorage.setItem('todoTasks', JSON.stringify(tasks))`
- **Load**: `JSON.parse(localStorage.getItem('todoTasks'))`
- Data persists even after browser closure or page refresh

## 🚀 How to Use

### Local Development
1. Download all files to a folder
2. Open `index.html` in any modern web browser
3. Start adding tasks!

### GitHub Pages Deployment

Follow these steps to deploy your To-Do List to GitHub Pages:

#### Step 1: Create a GitHub Repository
1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Name your repository (e.g., `todo-list-app`)
4. Choose **Public**
5. Click **"Create repository"**

#### Step 2: Upload Your Files
**Option A: Using Git (Command Line)**
```bash
# Initialize git in your project folder
cd c:\Users\acer\Desktop\1
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Modern To-Do List App"

# Add remote repository (replace with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/todo-list-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Option B: Using GitHub Web Interface**
1. On your repository page, click **"uploading an existing file"**
2. Drag and drop `index.html`, `style.css`, and `script.js`
3. Click **"Commit changes"**

#### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, select **"main"** branch
5. Click **"Save"**
6. Wait 1-2 minutes for deployment

#### Step 4: Access Your Live App
Your app will be available at:
```
https://YOUR-USERNAME.github.io/todo-list-app/
```

## 🎨 Customization

### Change Color Scheme
Edit `style.css` and modify the gradient values:
```css
/* Background gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Button gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modify Animations
Adjust animation duration in `style.css`:
```css
transition: all 0.3s ease;  /* Change duration here */
```

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)
- ⚠️ Internet Explorer (not supported)

## 📝 Notes

- Tasks are stored in browser localStorage (per domain)
- Clearing browser data will delete all tasks
- No server or database required
- Works completely offline after initial load

## 🤝 Contributing

Feel free to fork this project and add your own features! Some ideas:
- Task categories/tags
- Due dates
- Task priority levels
- Edit task functionality
- Dark mode toggle
- Export/import tasks

## 📄 License

This project is free to use for personal and commercial projects.

---

**Built with ❤️ using HTML, CSS, and JavaScript**
