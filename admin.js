// Admin Credentials (hardcoded for demo - in production use server-side auth)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

// Initialize localStorage with default data if not exists
function initializeData() {
  if (!localStorage.getItem('portfolioData')) {
    const defaultData = {
      profilePictures: {
        hero: './profile.png',
        about: './rauf.jpg'
      },
      cv: './assests/abdul_rauf.pdf',
      skills: [
        { id: 1, category: 'frontend', name: 'HTML5', proficiency: 95 },
        { id: 2, category: 'frontend', name: 'CSS3', proficiency: 90 },
        { id: 3, category: 'frontend', name: 'JavaScript', proficiency: 85 },
        { id: 4, category: 'frontend', name: 'React', proficiency: 80 },
        { id: 5, category: 'frontend', name: 'Angular', proficiency: 75 },
        { id: 6, category: 'frontend', name: 'Bootstrap', proficiency: 90 },
        { id: 7, category: 'backend', name: 'PHP', proficiency: 85 },
        { id: 8, category: 'backend', name: 'Node.js', proficiency: 75 },
        { id: 9, category: 'backend', name: 'jQuery', proficiency: 80 },
        { id: 10, category: 'database', name: 'MySQL', proficiency: 85 },
        { id: 11, category: 'database', name: 'MongoDB', proficiency: 80 },
        { id: 12, category: 'database', name: 'Adobe Photoshop', proficiency: 85 },
        { id: 13, category: 'database', name: 'Figma', proficiency: 80 },
        { id: 14, category: 'database', name: 'Canva', proficiency: 90 }
      ],
      projects: [
        { id: 1, name: 'E-Commerce Project', link: 'https://abdulrauf242.github.io/E__PROJECT/', screenshot: './Eproject.png' },
        { id: 2, name: 'Todo App', link: 'https://abdulrauf242.github.io/TodoApp/', screenshot: './tudoapp.png' },
        { id: 3, name: 'Courses Website', link: 'https://abdulrauf242.github.io/courses-and-software-website/', screenshot: './1.png' }
      ]
    };
    localStorage.setItem('portfolioData', JSON.stringify(defaultData));
  }
}

// Get data from localStorage
function getData() {
  return JSON.parse(localStorage.getItem('portfolioData'));
}

// Save data to localStorage
function saveData(data) {
  localStorage.setItem('portfolioData', JSON.stringify(data));
}

// Check if user is logged in
function isLoggedIn() {
  return sessionStorage.getItem('adminLoggedIn') === 'true';
}

// Login functionality
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorEl = document.getElementById('loginError');

  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    sessionStorage.setItem('adminLoggedIn', 'true');
    document.getElementById('loginSection').classList.add('d-none');
    document.getElementById('adminDashboard').classList.remove('d-none');
    loadDashboardData();
  } else {
    errorEl.textContent = 'Invalid username or password';
  }
});

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', function() {
  sessionStorage.removeItem('adminLoggedIn');
  document.getElementById('adminDashboard').classList.add('d-none');
  document.getElementById('loginSection').classList.remove('d-none');
  document.getElementById('loginForm').reset();
  document.getElementById('loginError').textContent = '';
});

// Check login status on page load
window.addEventListener('load', function() {
  initializeData();
  if (isLoggedIn()) {
    document.getElementById('loginSection').classList.add('d-none');
    document.getElementById('adminDashboard').classList.remove('d-none');
    loadDashboardData();
  }
});

// Load dashboard data
function loadDashboardData() {
  const data = getData();
  
  // Load profile pictures
  document.getElementById('heroProfilePreview').src = data.profilePictures.hero;
  document.getElementById('heroProfilePreview').classList.add('show');
  document.getElementById('aboutProfilePreview').src = data.profilePictures.about;
  document.getElementById('aboutProfilePreview').classList.add('show');
  
  // Load CV
  if (data.cv) {
    document.getElementById('currentCV').textContent = 'Current CV: ' + (data.cv.length > 50 ? data.cv.substring(0, 50) + '...' : data.cv);
  }
  
  // Load skills
  renderSkillsList(data.skills);
  
  // Load projects
  renderProjectsList(data.projects);
}

// Profile picture preview
document.getElementById('heroProfilePic').addEventListener('change', function(e) {
  previewImage(e.target, 'heroProfilePreview');
});

document.getElementById('aboutProfilePic').addEventListener('change', function(e) {
  previewImage(e.target, 'aboutProfilePreview');
});

function previewImage(input, previewId) {
  const file = input.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const preview = document.getElementById(previewId);
      preview.src = e.target.result;
      preview.classList.add('show');
    };
    reader.readAsDataURL(file);
  }
}

// Save profile pictures
document.getElementById('saveProfilePics').addEventListener('click', function() {
  const data = getData();
  
  const heroPicInput = document.getElementById('heroProfilePic');
  const aboutPicInput = document.getElementById('aboutProfilePic');
  
  if (heroPicInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      data.profilePictures.hero = e.target.result;
      saveData(data);
      alert('Hero profile picture saved!');
    };
    reader.readAsDataURL(heroPicInput.files[0]);
  }
  
  if (aboutPicInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      data.profilePictures.about = e.target.result;
      saveData(data);
      alert('About profile picture saved!');
    };
    reader.readAsDataURL(aboutPicInput.files[0]);
  }
  
  if (!heroPicInput.files[0] && !aboutPicInput.files[0]) {
    alert('Please select at least one image to update.');
  }
});

// Save CV
document.getElementById('saveCV').addEventListener('click', function() {
  const cvInput = document.getElementById('cvFile');
  
  if (!cvInput.files[0]) {
    alert('Please select a PDF file to upload');
    return;
  }
  
  const file = cvInput.files[0];
  if (file.type !== 'application/pdf') {
    alert('Please upload a PDF file only');
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const data = getData();
    data.cv = e.target.result;
    saveData(data);
    document.getElementById('currentCV').textContent = 'Current CV: ' + (file.name.length > 50 ? file.name.substring(0, 50) + '...' : file.name);
    alert('CV/Resume saved successfully!');
  };
  reader.readAsDataURL(file);
});

// Add skill
document.getElementById('addSkill').addEventListener('click', function() {
  const category = document.getElementById('skillCategory').value;
  const name = document.getElementById('skillName').value.trim();
  const proficiency = parseInt(document.getElementById('skillProficiency').value);
  
  if (!name || !proficiency) {
    alert('Please fill in all fields');
    return;
  }
  
  if (proficiency < 0 || proficiency > 100) {
    alert('Proficiency must be between 0 and 100');
    return;
  }
  
  const data = getData();
  const newSkill = {
    id: Date.now(),
    category,
    name,
    proficiency
  };
  
  data.skills.push(newSkill);
  saveData(data);
  
  renderSkillsList(data.skills);
  
  // Clear form
  document.getElementById('skillName').value = '';
  document.getElementById('skillProficiency').value = '';
  
  alert('Skill added successfully!');
});

// Render skills list
function renderSkillsList(skills) {
  const container = document.getElementById('skillsList');
  
  if (skills.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="bi bi-inbox"></i><p>No skills added yet</p></div>';
    return;
  }
  
  container.innerHTML = skills.map(skill => `
    <div class="skill-item">
      <div class="skill-info">
        <div class="skill-name">${skill.name}</div>
        <div class="skill-category">${skill.category.charAt(0).toUpperCase() + skill.category.slice(1)}</div>
      </div>
      <div class="skill-progress">${skill.proficiency}%</div>
      <button class="btn btn-danger btn-sm" onclick="deleteSkill(${skill.id})">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  `).join('');
}

// Delete skill
function deleteSkill(id) {
  if (!confirm('Are you sure you want to delete this skill?')) return;
  
  const data = getData();
  data.skills = data.skills.filter(skill => skill.id !== id);
  saveData(data);
  renderSkillsList(data.skills);
}

// Project screenshot preview
document.getElementById('projectScreenshot').addEventListener('change', function(e) {
  previewImage(e.target, 'projectScreenshotPreview');
});

// Add project
document.getElementById('addProject').addEventListener('click', function() {
  const name = document.getElementById('projectName').value.trim();
  const link = document.getElementById('projectLink').value.trim();
  const screenshotInput = document.getElementById('projectScreenshot');
  
  if (!name || !link) {
    alert('Please fill in project name and link');
    return;
  }
  
  const data = getData();
  const newProject = {
    id: Date.now(),
    name,
    link,
    screenshot: screenshotInput.files[0] ? '' : 'https://via.placeholder.com/350x200?text=No+Image'
  };
  
  if (screenshotInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      newProject.screenshot = e.target.result;
      data.projects.push(newProject);
      saveData(data);
      renderProjectsList(data.projects);
      alert('Project added successfully!');
    };
    reader.readAsDataURL(screenshotInput.files[0]);
  } else {
    data.projects.push(newProject);
    saveData(data);
    renderProjectsList(data.projects);
    alert('Project added successfully!');
  }
  
  // Clear form
  document.getElementById('projectName').value = '';
  document.getElementById('projectLink').value = '';
  document.getElementById('projectScreenshot').value = '';
  document.getElementById('projectScreenshotPreview').classList.remove('show');
});

// Render projects list
function renderProjectsList(projects) {
  const container = document.getElementById('projectsList');
  
  if (projects.length === 0) {
    container.innerHTML = '<div class="empty-state"><i class="bi bi-inbox"></i><p>No projects added yet</p></div>';
    return;
  }
  
  container.innerHTML = projects.map(project => `
    <div class="project-item">
      <img src="${project.screenshot}" alt="${project.name}">
      <div class="project-info">
        <div class="project-name">${project.name}</div>
        <div class="project-link">${project.link}</div>
      </div>
      <button class="btn btn-danger btn-sm" onclick="deleteProject(${project.id})">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  `).join('');
}

// Delete project
function deleteProject(id) {
  if (!confirm('Are you sure you want to delete this project?')) return;
  
  const data = getData();
  data.projects = data.projects.filter(project => project.id !== id);
  saveData(data);
  renderProjectsList(data.projects);
}
