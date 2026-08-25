/**
 * PlacePro – College Placement Management System
 * App Controller, Dynamic Router, Navigation Shell & Event Orchestrator
 */

class AppController {
  constructor() {
    this.currentRoute = 'dashboard';
    this.routeParams = {};
  }

  init() {
    // Listen for hash changes
    window.addEventListener('hashchange', () => this.handleHashChange());

    // Listen for auth state changes
    window.Auth.onAuthChange(() => {
      this.renderNavigation();
      this.renderPersonaBar();
      this.renderCurrentView();
    });

    // Initial render
    this.renderNavigation();
    this.renderPersonaBar();
    this.handleHashChange();
  }

  handleHashChange() {
    const rawHash = window.location.hash.replace('#', '') || 'dashboard';
    const parts = rawHash.split('?');
    this.currentRoute = parts[0] || 'dashboard';
    
    // Parse query params if any
    this.routeParams = {};
    if (parts[1]) {
      const sp = new URLSearchParams(parts[1]);
      sp.forEach((val, key) => { this.routeParams[key] = val; });
    }

    this.renderNavigation();
    this.renderCurrentView();
  }

  navigateTo(route, params = {}) {
    let hash = `#${route}`;
    const keys = Object.keys(params);
    if (keys.length > 0) {
      const sp = new URLSearchParams();
      keys.forEach(k => sp.set(k, params[k]));
      hash += `?${sp.toString()}`;
    }
    window.location.hash = hash;
  }

  renderNavigation() {
    const user = window.Auth.currentUser;
    const navContainer = document.getElementById('sidebar-nav-links');
    const mobileNavContainer = document.getElementById('mobile-drawer-links');
    const userProfileSnippet = document.getElementById('sidebar-user-snippet');

    if (!user) {
      if (navContainer) navContainer.innerHTML = '';
      return;
    }

    const isStudent = user.type === 'student';
    
    // Student Links
    const studentLinks = [
      { route: 'dashboard', label: 'Dashboard', icon: '📊' },
      { route: 'profile', label: 'My Profile', icon: '👤' },
      { route: 'jobs', label: 'Job Portal', icon: '💼' },
      { route: 'eligibility', label: 'Eligibility Checker', icon: '⚡' },
      { route: 'my-applications', label: 'My Applications', icon: '📄' },
      { route: 'interviews', label: 'Interviews', icon: '📅' }
    ];

    // Admin Links
    const adminLinks = [
      { route: 'dashboard', label: 'Command Center', icon: '📊' },
      { route: 'students', label: 'Student Directory', icon: '🎓' },
      { route: 'companies', label: 'Companies', icon: '🏢' },
      { route: 'jobs', label: 'Job Drives', icon: '💼' },
      { route: 'applications', label: 'Applicant Pipeline', icon: '📑' },
      { route: 'interviews', label: 'Interview Desk', icon: '📅' },
      { route: 'reports', label: 'Placement Reports', icon: '📈' }
    ];

    const links = isStudent ? studentLinks : adminLinks;

    const navHtml = links.map(link => {
      const isActive = this.currentRoute === link.route;
      return `
        <a href="#${link.route}" class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
          isActive 
            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
            : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
        }">
          <span class="text-base">${link.icon}</span>
          <span class="truncate">${link.label}</span>
        </a>
      `;
    }).join('');

    if (navContainer) navContainer.innerHTML = navHtml;
    if (mobileNavContainer) mobileNavContainer.innerHTML = navHtml;

    if (userProfileSnippet) {
      userProfileSnippet.innerHTML = `
        <div class="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100">
          <img src="${user.avatar}" alt="${user.name}" class="w-9 h-9 rounded-xl object-cover border border-slate-200" />
          <div class="flex-1 min-w-0">
            <span class="font-bold text-xs text-slate-900 block truncate">${user.name}</span>
            <span class="text-[10px] text-slate-400 block truncate">${user.roleTitle}</span>
          </div>
          <button onclick="window.Auth.logout()" class="p-1.5 text-slate-400 hover:text-rose-600 transition" title="Logout">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
        </div>
      `;
    }

    // Refresh notifications badge
    window.UI.renderNotificationsList();
  }

  renderPersonaBar() {
    const bar = document.getElementById('persona-switcher-bar');
    if (!bar) return;

    const user = window.Auth.currentUser;
    const currentId = user ? user.id : '';

    bar.innerHTML = `
      <div class="flex items-center gap-2 overflow-x-auto py-1 px-2 text-xs no-print">
        <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex-shrink-0 flex items-center gap-1">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Quick Demo Persona:
        </span>
        
        <button onclick="window.Auth.switchPersona('admin', 'adm_1')" class="px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition flex-shrink-0 ${
          currentId === 'adm_1' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }">
          👨‍💼 TPO Head (Admin)
        </button>

        <button onclick="window.Auth.switchPersona('student', 'stud_2')" class="px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition flex-shrink-0 ${
          currentId === 'stud_2' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }">
          👩‍🎓 Priya Patel (9.32 CGPA • In Process)
        </button>

        <button onclick="window.Auth.switchPersona('student', 'stud_1')" class="px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition flex-shrink-0 ${
          currentId === 'stud_1' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }">
          👨‍🎓 Rahul Sharma (Placed • 28.5 LPA)
        </button>

        <button onclick="window.Auth.switchPersona('student', 'stud_5')" class="px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition flex-shrink-0 ${
          currentId === 'stud_5' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
        }">
          👨‍🎓 Karthik (1 Backlog • Looking)
        </button>

        <button onclick="window.App.resetDemoData()" class="ml-auto px-2 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-[11px] font-bold hover:bg-rose-100 transition flex items-center gap-1 flex-shrink-0" title="Reset all data to default">
          🔄 Reset DB
        </button>
      </div>
    `;
  }

  renderCurrentView() {
    window.UI.clearAllCountdowns();
    const user = window.Auth.currentUser;
    const mainEl = document.getElementById('main-content');
    if (!mainEl) return;

    if (!user) {
      mainEl.innerHTML = this.renderAuthPage();
      return;
    }

    const isStudent = user.type === 'student';

    if (isStudent) {
      switch (this.currentRoute) {
        case 'dashboard':
          mainEl.innerHTML = window.StudentController.renderDashboard();
          // Start countdown on dashboard if upcoming interview exists
          const nextInt = (user.data.interviews || []).find(i => i.status === 'Scheduled');
          if (nextInt) {
            window.UI.startCountdown(`${nextInt.date}T${nextInt.time}:00`, 'countdown-dash-next');
          }
          break;
        case 'profile':
          mainEl.innerHTML = window.StudentController.renderProfilePage(this.routeParams.tab || 'personal');
          break;
        case 'jobs':
          mainEl.innerHTML = window.StudentController.renderJobsPage();
          break;
        case 'eligibility':
          mainEl.innerHTML = window.StudentController.renderEligibilityCheckerPage();
          break;
        case 'my-applications':
          mainEl.innerHTML = window.StudentController.renderMyApplicationsPage();
          break;
        case 'interviews':
          mainEl.innerHTML = window.StudentController.renderInterviewsPage();
          break;
        default:
          mainEl.innerHTML = window.StudentController.renderDashboard();
      }
    } else {
      // Admin Views
      switch (this.currentRoute) {
        case 'dashboard':
          mainEl.innerHTML = window.AdminController.renderDashboard();
          setTimeout(() => window.UI.renderAdminCharts(), 50);
          break;
        case 'students':
          mainEl.innerHTML = window.AdminController.renderStudentsDirectory();
          break;
        case 'companies':
          mainEl.innerHTML = window.AdminController.renderCompaniesManagement();
          break;
        case 'jobs':
          mainEl.innerHTML = window.AdminController.renderJobsManagement();
          break;
        case 'applications':
          mainEl.innerHTML = window.AdminController.renderApplicationsPipeline();
          break;
        case 'interviews':
          mainEl.innerHTML = window.AdminController.renderInterviewScheduler();
          break;
        case 'reports':
          mainEl.innerHTML = window.AdminController.renderReportsPage();
          break;
        default:
          mainEl.innerHTML = window.AdminController.renderDashboard();
          setTimeout(() => window.UI.renderAdminCharts(), 50);
      }
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderAuthPage() {
    return `
      <div class="min-h-[80vh] flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-8 max-w-md w-full space-y-6">
          <div class="text-center space-y-2">
            <div class="w-14 h-14 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto text-2xl text-white shadow-lg shadow-indigo-600/30">
              🎓
            </div>
            <h1 class="text-2xl font-black text-slate-900 tracking-tight">Welcome to PlacePro</h1>
            <p class="text-xs text-slate-500">College Placement Management & Drive Intelligence</p>
          </div>

          <div class="space-y-3">
            <button onclick="window.Auth.switchPersona('student', 'stud_2')" class="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center justify-center gap-2">
              <span>👩‍🎓</span> Log In as Student (Priya Patel)
            </button>
            <button onclick="window.Auth.switchPersona('admin', 'adm_1')" class="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center justify-center gap-2">
              <span>👨‍💼</span> Log In as Placement Officer (TPO Head)
            </button>
          </div>

          <div class="pt-4 border-t border-slate-100 text-center">
            <button onclick="window.App.openRegisterModal()" class="text-xs font-bold text-indigo-600 hover:underline">
              New Student? Register Profile &rarr;
            </button>
          </div>
        </div>
      </div>
    `;
  }

  openRegisterModal() {
    const modalBody = document.getElementById('register-student-modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <form id="form-register-student" onsubmit="window.App.handleRegisterStudent(event)" class="space-y-4 text-xs text-slate-700">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold mb-1">Full Name *</label>
            <input type="text" name="name" placeholder="e.g. Neha Sharma" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Student ID / USN *</label>
            <input type="text" name="usn" placeholder="e.g. 1RV21CS099" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 uppercase font-mono" />
          </div>
          <div>
            <label class="block font-bold mb-1">College Email *</label>
            <input type="email" name="email" placeholder="e.g. neha.cs21@placepro.edu" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Phone Number *</label>
            <input type="tel" name="phone" placeholder="e.g. +91 98765 43210" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Department / Branch *</label>
            <select name="department" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">
              <option value="Computer Science & Engineering">Computer Science (CSE)</option>
              <option value="Information Science & Engineering">Information Science (ISE)</option>
              <option value="Artificial Intelligence & Data Science">AI & Data Science (AI&DS)</option>
              <option value="Electronics & Communication">Electronics (ECE)</option>
              <option value="Mechanical Engineering">Mechanical (MECH)</option>
              <option value="Civil Engineering">Civil (CIVIL)</option>
            </select>
          </div>
          <div>
            <label class="block font-bold mb-1">Date of Birth *</label>
            <input type="date" name="dob" value="2003-06-15" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Gender *</label>
            <select name="gender" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label class="block font-bold mb-1">Cumulative CGPA (0 - 10) *</label>
            <input type="number" step="0.01" min="0" max="10" name="cgpa" placeholder="e.g. 8.75" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-indigo-700" />
          </div>
          <div>
            <label class="block font-bold mb-1">10th Percentage (%) *</label>
            <input type="number" step="0.1" min="0" max="100" name="tenth_percentage" placeholder="e.g. 92.5" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">12th / Diploma (%) *</label>
            <input type="number" step="0.1" min="0" max="100" name="twelfth_percentage" placeholder="e.g. 89.0" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Active Backlogs *</label>
            <input type="number" min="0" max="10" name="backlogs" value="0" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Key Skills (Comma Separated)</label>
            <input type="text" name="skills" placeholder="e.g. Python, SQL, React" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
        </div>

        <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="window.UI.closeModal('modal-register-student')" class="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold">
            Cancel
          </button>
          <button type="submit" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm">
            Complete Registration
          </button>
        </div>
      </form>
    `;

    window.UI.openModal('modal-register-student');
  }

  handleRegisterStudent(e) {
    e.preventDefault();
    const form = e.target;

    const dept = form.department.value;
    let deptCode = 'CSE';
    if (dept.includes('Information')) deptCode = 'ISE';
    else if (dept.includes('Artificial')) deptCode = 'AI&DS';
    else if (dept.includes('Electronics')) deptCode = 'ECE';
    else if (dept.includes('Mechanical')) deptCode = 'MECH';
    else if (dept.includes('Civil')) deptCode = 'CIVIL';

    const skillsArray = form.skills.value.split(',').map(s => s.trim()).filter(Boolean);

    const res = window.Auth.registerStudent({
      name: form.name.value.trim(),
      usn: form.usn.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      dob: form.dob.value,
      gender: form.gender.value,
      department: dept,
      dept_code: deptCode,
      course: 'B.Tech',
      year: '4th Year',
      semester: '7th Sem',
      cgpa: parseFloat(form.cgpa.value) || 0,
      tenth_percentage: parseFloat(form.tenth_percentage.value) || 0,
      twelfth_percentage: parseFloat(form.twelfth_percentage.value) || 0,
      backlogs: parseInt(form.backlogs.value) || 0,
      skills: skillsArray
    });

    if (res.success) {
      window.UI.closeModal('modal-register-student');
      window.UI.showToast('Registration complete! Welcome to PlacePro 🎉', 'success');
      this.navigateTo('dashboard');
    } else {
      window.UI.showToast(res.message, 'error');
    }
  }

  resetDemoData() {
    window.UI.confirmDialog({
      title: 'Reset All Demo Data',
      message: 'This will reset all students, jobs, applications, and interviews back to initial default seed state. Continue?',
      confirmText: 'Reset Database',
      confirmStyle: 'danger',
      onConfirm: () => {
        window.DB.reset();
        window.Auth.switchPersona('student', 'stud_2');
        window.UI.showToast('Database reset to pristine demo state!', 'success');
      }
    });
  }

  toggleMobileMenu() {
    const drawer = document.getElementById('mobile-drawer');
    if (!drawer) return;
    drawer.classList.toggle('hidden');
  }

  toggleNotificationDrawer() {
    const drawer = document.getElementById('notification-drawer');
    if (!drawer) return;
    drawer.classList.toggle('hidden');
    if (!drawer.classList.contains('hidden')) {
      window.UI.renderNotificationsList();
    }
  }
}

// Global Export
window.App = new AppController();

// DOM Bootstrap
document.addEventListener('DOMContentLoaded', () => {
  window.App.init();
});
