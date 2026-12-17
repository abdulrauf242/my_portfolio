// Loading screen - Force hide with !important
function hideLoadingScreen() {
  const loadingScreen = document.getElementById('loadingScreen');
  if (loadingScreen) {
    loadingScreen.style.setProperty('display', 'none', 'important');
    loadingScreen.style.setProperty('opacity', '0', 'important');
    loadingScreen.style.setProperty('visibility', 'hidden', 'important');
    loadingScreen.remove();
  }
}

window.addEventListener('load', function() {
  setTimeout(hideLoadingScreen, 2500);
});

// Fallback - also hide on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(hideLoadingScreen, 3000);
});

// Ultimate fallback - force hide after 4 seconds
setTimeout(hideLoadingScreen, 4000);

// Load portfolio data from localStorage
function loadPortfolioData() {
  const data = localStorage.getItem('portfolioData');
  
  if (!data) return;
  
  const portfolioData = JSON.parse(data);
  
  // Update profile pictures
  if (portfolioData.profilePictures) {
    const heroImg = document.getElementById('img');
    if (heroImg && portfolioData.profilePictures.hero) {
      heroImg.src = portfolioData.profilePictures.hero;
    }
    
    const aboutImg = document.querySelector('.profile-img-a');
    if (aboutImg && portfolioData.profilePictures.about) {
      aboutImg.src = portfolioData.profilePictures.about;
    }
  }
  
  // Update CV
  if (portfolioData.cv) {
    const cvLink = document.querySelector('a[href="./assests/abdul_rauf.pdf"]');
    if (cvLink) {
      cvLink.href = portfolioData.cv;
    }
  }
  
  // Update skills
  if (portfolioData.skills && portfolioData.skills.length > 0) {
    renderSkills(portfolioData.skills);
  }
  
  // Update projects
  if (portfolioData.projects && portfolioData.projects.length > 0) {
    renderProjects(portfolioData.projects);
  }
}

// Render skills from localStorage data
function renderSkills(skills) {
  const skillsSection = document.getElementById('Skills');
  if (!skillsSection) return;
  
  const frontendSkills = skills.filter(s => s.category === 'frontend');
  const backendSkills = skills.filter(s => s.category === 'backend');
  const databaseSkills = skills.filter(s => s.category === 'database');
  
  let skillsHTML = `
    <div class="row">
      <div class="col-lg-4 mb-4">
        <h4 class="mb-4">Frontend</h4>
        ${frontendSkills.map(skill => createSkillHTML(skill)).join('')}
      </div>
      <div class="col-lg-4 mb-4">
        <h4 class="mb-4">Backend</h4>
        ${backendSkills.map(skill => createSkillHTML(skill)).join('')}
      </div>
      <div class="col-lg-4 mb-4">
        <h4 class="mb-4">Database & Tools</h4>
        ${databaseSkills.map(skill => createSkillHTML(skill)).join('')}
      </div>
    </div>
  `;
  
  const container = skillsSection.querySelector('.container > .row');
  if (container) {
    container.innerHTML = skillsHTML;
  }
}

function createSkillHTML(skill) {
  return `
    <div class="skill-item mb-3">
      <div class="d-flex justify-content-between">
        <span>${skill.name}</span>
        <span>${skill.proficiency}%</span>
      </div>
      <div class="progress">
        <div class="progress-bar" style="width: ${skill.proficiency}%; background-color: #00e0ff;"></div>
      </div>
    </div>
  `;
}

// Render projects from localStorage data
function renderProjects(projects) {
  const projectsRow = document.querySelector('#zoom.row');
  if (!projectsRow) return;
  
  const projectsHTML = projects.map(project => `
    <div class="col-md-4 col-lg-4">
      <div class="card bg-dark border-0">
        <a href="${project.link}" target="_blank">
          <img src="${project.screenshot}" class="card-img-top rounded-3" alt="${project.name}">
        </a>
      </div>
    </div>
  `).join('');
  
  projectsRow.innerHTML = projectsHTML;
}

// Load data when page is ready
document.addEventListener('DOMContentLoaded', loadPortfolioData);

// Form submission handler
const form = document.getElementById('form');
const result = document.getElementById('result');

if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);
    result.innerHTML = "Please wait..."

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: json
    })
    .then(async (response) => {
      let json = await response.json();
      if (response.status == 200) {
        result.innerHTML = "Form submitted successfully";
      } else {
        console.log(response);
        result.innerHTML = json.message;
      }
    })
    .catch(error => {
      console.log(error);
      result.innerHTML = "Something went wrong!";
    })
    .then(function() {
      form.reset();
      setTimeout(() => {
        result.style.display = "none";
      }, 3000);
    });
  });
}