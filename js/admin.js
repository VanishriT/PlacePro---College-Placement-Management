/**
 * PlacePro – College Placement Management System
 * Admin & Placement Officer Controller: Analytics, Companies, Jobs, Applications Pipeline, Interview Scheduler & Reports
 */

class AdminController {
  constructor() {
    this.applicantFilter = {
      jobId: 'ALL',
      status: 'ALL',
      dept: 'ALL',
      search: ''
    };
    this.studentDirFilter = {
      search: '',
      dept: 'ALL',
      status: 'ALL'
    };
  }

  // ================= 1. ADMIN DASHBOARD =================
  renderDashboard() {
    const stats = window.DB.getPlacementStats();
    const recentActivities = [
      { text: 'Microsoft IDC released offer letter for Rahul Sharma (28.5 LPA)', type: 'offer', time: '2 hours ago' },
      { text: 'New application received for Google India SDE-1 role', type: 'app', time: '3 hours ago' },
      { text: 'Technical Interview scheduled with Google India for Priya Patel', type: 'interview', time: '5 hours ago' },
      { text: 'Amazon Web Services drive posted for 2025/2026 batches', type: 'job', time: '1 day ago' },
      { text: 'Sneha Kulkarni selected by Google India at 34.0 LPA', type: 'offer', time: '2 days ago' }
    ];

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header Banner & Quick Actions -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="badge-pill bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">Central Placement Cell</span>
              <span class="text-xs text-slate-400">Academic Year 2025–26</span>
            </div>
            <h1 class="text-2xl font-black text-slate-900 mt-1">Placement Officer Command Center</h1>
            <p class="text-xs text-slate-500">Monitor drives, evaluate eligibility criteria, shortlist candidates & track offers</p>
          </div>

          <div class="flex items-center gap-2.5 flex-wrap">
            <button onclick="window.AdminController.openCreateJobModal()" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-sm flex items-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              Post Campus Drive
            </button>
            <button onclick="window.AdminController.openAddCompanyModal()" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              Add Company
            </button>
            <button onclick="window.AdminController.openScheduleInterviewModal()" class="px-4 py-2.5 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              Schedule Interview
            </button>
          </div>
        </div>

        <!-- 6 KPI Metric Cards Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between text-slate-400 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Total Registered</span>
              <span class="text-indigo-600 text-lg">🎓</span>
            </div>
            <div class="text-2xl lg:text-3xl font-black text-slate-900">${stats.totalStudents}</div>
            <div class="text-xs text-slate-400 mt-1 flex items-center justify-between">
              <span>Looking: ${stats.lookingCount}</span>
              <button onclick="window.App.navigateTo('students')" class="text-indigo-600 font-semibold hover:underline">View All</button>
            </div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between text-slate-400 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Students Placed</span>
              <span class="text-emerald-600 text-lg">🏆</span>
            </div>
            <div class="text-2xl lg:text-3xl font-black text-emerald-600">${stats.placedCount}</div>
            <div class="text-xs text-slate-400 mt-1 flex items-center justify-between">
              <span>Rate: <strong class="text-emerald-700">${stats.placementRate}%</strong></span>
              <span class="text-[11px] text-slate-400">In Process: ${stats.inProcessCount}</span>
            </div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between text-slate-400 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Highest Package</span>
              <span class="text-purple-600 text-lg">💎</span>
            </div>
            <div class="text-2xl lg:text-3xl font-black text-purple-700">₹${stats.highestPackage} <span class="text-sm font-bold text-slate-400">LPA</span></div>
            <div class="text-xs text-slate-400 mt-1">
              Avg CTC: <strong class="text-slate-700">₹${stats.averagePackage} LPA</strong>
            </div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between text-slate-400 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Active Companies</span>
              <span class="text-cyan-600 text-lg">🏢</span>
            </div>
            <div class="text-2xl lg:text-3xl font-black text-slate-900">${stats.totalCompanies}</div>
            <div class="text-xs text-slate-400 mt-1 flex items-center justify-between">
              <span>Active Drives: ${stats.totalJobs}</span>
              <button onclick="window.App.navigateTo('companies')" class="text-indigo-600 font-semibold hover:underline">Manage</button>
            </div>
          </div>
        </div>

        <!-- Interactive Charts Grid (4 Deep Analytics Visualizations) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <!-- Chart 1: Department Placements Donut -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">Department-wise Placed Students</h3>
                <p class="text-xs text-slate-400">Branch placement breakdown across graduating batches</p>
              </div>
            </div>
            <div class="h-64 relative">
              <canvas id="chart-dept-placements"></canvas>
            </div>
          </div>

          <!-- Chart 2: Salary / Package Distribution Brackets -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">Salary Bracket Distribution (CTC)</h3>
                <p class="text-xs text-slate-400">Offers categorized into Super Dream, Dream & Core tiers</p>
              </div>
            </div>
            <div class="h-64 relative">
              <canvas id="chart-package-dist"></canvas>
            </div>
          </div>

          <!-- Chart 3: Application Pipeline Funnel -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">Candidate Pipeline Stages</h3>
                <p class="text-xs text-slate-400">Applications count across recruitment lifecycle stages</p>
              </div>
            </div>
            <div class="h-64 relative">
              <canvas id="chart-application-funnel"></canvas>
            </div>
          </div>

          <!-- Chart 4: Company Offers Share -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">Offers by Hiring Partner</h3>
                <p class="text-xs text-slate-400">Volume of confirmed offers made by top recruiting companies</p>
              </div>
            </div>
            <div class="h-64 relative">
              <canvas id="chart-company-offers"></canvas>
            </div>
          </div>

        </div>

        <!-- Recent Activity Feed -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">Live Placement Cell Activity</h3>
              <p class="text-xs text-slate-400">Real-time drive updates, application submissions, and offers</p>
            </div>
            <button onclick="window.UI.showToast('Activity log refreshed', 'info')" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Refresh Feed</button>
          </div>

          <div class="divide-y divide-slate-100">
            ${recentActivities.map(act => `
              <div class="py-3 flex items-center justify-between text-xs gap-4">
                <div class="flex items-center gap-3">
                  <span class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    act.type === 'offer' ? 'bg-emerald-100 text-emerald-700' :
                    act.type === 'interview' ? 'bg-purple-100 text-purple-700' :
                    act.type === 'job' ? 'bg-indigo-100 text-indigo-700' :
                    'bg-blue-100 text-blue-700'
                  }">
                    ${act.type === 'offer' ? '🎉' : act.type === 'interview' ? '📅' : act.type === 'job' ? '📢' : '📄'}
                  </span>
                  <span class="font-semibold text-slate-800">${act.text}</span>
                </div>
                <span class="text-slate-400 whitespace-nowrap">${act.time}</span>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  }

  // ================= 2. STUDENTS DIRECTORY =================
  renderStudentsDirectory() {
    const students = window.DB.getAll('students');

    let filtered = students;
    if (this.studentDirFilter.search) {
      const q = this.studentDirFilter.search.toLowerCase();
      filtered = filtered.filter(s => s.name.toLowerCase().includes(q) || s.usn.toLowerCase().includes(q));
    }
    if (this.studentDirFilter.dept !== 'ALL') {
      filtered = filtered.filter(s => s.dept_code === this.studentDirFilter.dept);
    }
    if (this.studentDirFilter.status !== 'ALL') {
      filtered = filtered.filter(s => s.placement_status === this.studentDirFilter.status);
    }

    return `
      <div class="space-y-6 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Student Talent Directory</h1>
            <p class="text-xs text-slate-400">Search, filter academic scores, verify backlogs, and view student portfolios</p>
          </div>
          <span class="badge-pill bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">${filtered.length} Students Listed</span>
        </div>

        <!-- Filter Controls -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="relative">
            <input 
              type="text" 
              placeholder="Search name or USN..." 
              value="${this.studentDirFilter.search}"
              oninput="window.AdminController.updateStudentSearch(this.value)"
              class="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <select onchange="window.AdminController.updateStudentDept(this.value)" class="py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="ALL">All Departments</option>
            <option value="CSE" ${this.studentDirFilter.dept === 'CSE' ? 'selected' : ''}>Computer Science (CSE)</option>
            <option value="ISE" ${this.studentDirFilter.dept === 'ISE' ? 'selected' : ''}>Information Science (ISE)</option>
            <option value="AI&DS" ${this.studentDirFilter.dept === 'AI&DS' ? 'selected' : ''}>AI & Data Science (AI&DS)</option>
            <option value="ECE" ${this.studentDirFilter.dept === 'ECE' ? 'selected' : ''}>Electronics (ECE)</option>
            <option value="MECH" ${this.studentDirFilter.dept === 'MECH' ? 'selected' : ''}>Mechanical (MECH)</option>
            <option value="CIVIL" ${this.studentDirFilter.dept === 'CIVIL' ? 'selected' : ''}>Civil (CIVIL)</option>
          </select>

          <select onchange="window.AdminController.updateStudentStatus(this.value)" class="py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="ALL">All Placement Statuses</option>
            <option value="Placed" ${this.studentDirFilter.status === 'Placed' ? 'selected' : ''}>Placed Only</option>
            <option value="In Process" ${this.studentDirFilter.status === 'In Process' ? 'selected' : ''}>In Process</option>
            <option value="Looking" ${this.studentDirFilter.status === 'Looking' ? 'selected' : ''}>Looking / Unplaced</option>
          </select>
        </div>

        <!-- Modern Students Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-slate-600">
              <thead class="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th class="py-3.5 px-4">Student & USN</th>
                  <th class="py-3.5 px-4">Branch & Batch</th>
                  <th class="py-3.5 px-4 text-center">CGPA</th>
                  <th class="py-3.5 px-4 text-center">10th / 12th %</th>
                  <th class="py-3.5 px-4 text-center">Backlogs</th>
                  <th class="py-3.5 px-4">Placement Status</th>
                  <th class="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filtered.map(st => `
                  <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3.5 px-4">
                      <div class="flex items-center gap-3">
                        <img src="${st.avatar}" alt="${st.name}" class="w-9 h-9 rounded-xl object-cover border border-slate-200 flex-shrink-0" />
                        <div>
                          <span class="font-bold text-slate-900 block text-xs">${st.name}</span>
                          <span class="text-[11px] text-slate-400 font-mono">${st.usn}</span>
                        </div>
                      </div>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="font-semibold text-slate-800 block">${st.dept_code}</span>
                      <span class="text-[11px] text-slate-400">${st.year} (${st.course})</span>
                    </td>
                    <td class="py-3.5 px-4 text-center">
                      <span class="font-bold px-2 py-1 rounded-md ${st.cgpa >= 8.5 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : st.cgpa >= 7.0 ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
                        ${st.cgpa}
                      </span>
                    </td>
                    <td class="py-3.5 px-4 text-center">
                      <span>${st.tenth_percentage}% / ${st.twelfth_percentage}%</span>
                    </td>
                    <td class="py-3.5 px-4 text-center">
                      <span class="${st.backlogs === 0 ? 'text-emerald-700 font-semibold' : 'text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded'}">
                        ${st.backlogs}
                      </span>
                    </td>
                    <td class="py-3.5 px-4">
                      ${window.UI.renderStatusBadge(st.placement_status)}
                      ${st.package_lpa ? `<span class="text-[10px] text-slate-500 font-bold block mt-0.5">₹${st.package_lpa} LPA</span>` : ''}
                    </td>
                    <td class="py-3.5 px-4 text-right">
                      <button onclick="window.AdminController.openStudentModal('${st.id}')" class="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 rounded-lg font-semibold transition">
                        View Profile
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  }

  updateStudentSearch(val) { this.studentDirFilter.search = val; window.App.renderCurrentView(); }
  updateStudentDept(val) { this.studentDirFilter.dept = val; window.App.renderCurrentView(); }
  updateStudentStatus(val) { this.studentDirFilter.status = val; window.App.renderCurrentView(); }

  // ================= 3. COMPANIES MANAGEMENT =================
  renderCompaniesManagement() {
    const companies = window.DB.getAll('companies');
    const jobs = window.DB.getAll('jobs');

    return `
      <div class="space-y-6 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Corporate Hiring Partners</h1>
            <p class="text-xs text-slate-400">Manage visiting recruitment firms, MOU ties, and drive histories</p>
          </div>
          <button onclick="window.AdminController.openAddCompanyModal()" class="px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs hover:bg-indigo-700 transition flex items-center gap-1.5">
            + Add New Company
          </button>
        </div>

        <!-- Companies Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${companies.map(c => {
            const activeDrives = jobs.filter(j => j.company_id === c.id && j.status === 'Active');
            return `
              <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card space-y-4 flex flex-col justify-between">
                <div>
                  <div class="flex items-start justify-between gap-3">
                    <img src="${c.logo}" alt="${c.name}" class="w-14 h-14 object-contain p-2 rounded-xl bg-slate-50 border border-slate-100" />
                    ${window.UI.renderTierBadge(c.tier)}
                  </div>
                  <h3 class="font-bold text-slate-900 text-base mt-3">${c.name}</h3>
                  <span class="text-xs text-slate-500 block">${c.industry}</span>
                  <p class="text-xs text-slate-600 mt-2 line-clamp-2">${c.description}</p>
                  
                  <div class="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-500">
                    <div>📍 <span>${c.location}</span></div>
                    <div>⭐ <strong class="text-slate-800">${c.rating} / 5.0</strong></div>
                  </div>
                </div>

                <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span class="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                    ${activeDrives.length} Active Drives
                  </span>
                  <div class="flex items-center gap-1">
                    <button onclick="window.AdminController.openCreateJobModal('${c.id}')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold" title="Post Drive">
                      + Drive
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ================= 4. JOBS MANAGEMENT =================
  renderJobsManagement() {
    const jobs = window.DB.getAllJobsWithDetails();

    return `
      <div class="space-y-6 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Campus Drives & Job Postings</h1>
            <p class="text-xs text-slate-400">Configure salary packages, eligible branches, minimum CGPA & backlog rules</p>
          </div>
          <button onclick="window.AdminController.openCreateJobModal()" class="px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs hover:bg-indigo-700 transition flex items-center gap-1.5">
            + Post New Drive
          </button>
        </div>

        <div class="space-y-4">
          ${jobs.map(job => `
            <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover-card">
              <div class="flex items-start gap-4">
                <img src="${job.company ? job.company.logo : ''}" alt="${job.company ? job.company.name : ''}" class="w-12 h-12 object-contain p-1.5 rounded-xl bg-slate-50 border border-slate-200 flex-shrink-0" />
                <div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <h3 class="font-bold text-slate-900 text-sm">${job.title}</h3>
                    <span class="badge-pill ${job.status === 'Active' ? 'badge-success' : 'badge-neutral'}">${job.status}</span>
                  </div>
                  <p class="text-xs text-slate-500 mt-0.5">${job.company ? job.company.name : ''} • ${job.role_type} • ${job.location}</p>
                  <div class="mt-2 flex items-center gap-3 text-xs flex-wrap">
                    <span class="font-bold text-emerald-700">💰 ${window.UI.formatSalary(job.salary_lpa, job.stipend_pm)}</span>
                    <span class="text-slate-400">•</span>
                    <span class="text-slate-600">🎓 Min CGPA: <strong>${job.eligibility ? job.eligibility.min_cgpa : 'None'}</strong></span>
                    <span class="text-slate-400">•</span>
                    <span class="text-slate-600">📅 Deadline: <strong>${window.UI.formatDate(job.deadline)}</strong></span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-3 flex-shrink-0">
                <button onclick="window.AdminController.filterApplicantsByJob('${job.id}')" class="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold transition">
                  Applicants (${job.applicantCount})
                </button>
                <button onclick="window.AdminController.deleteJob('${job.id}')" class="p-2 text-slate-400 hover:text-rose-600 transition" title="Delete Drive">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ================= 5. APPLICATIONS REVIEW PIPELINE =================
  renderApplicationsPipeline() {
    const apps = window.DB.getAllApplicationsWithDetails();
    const jobs = window.DB.getAll('jobs');

    let filtered = apps;
    if (this.applicantFilter.jobId !== 'ALL') {
      filtered = filtered.filter(a => a.job_id === this.applicantFilter.jobId);
    }
    if (this.applicantFilter.status !== 'ALL') {
      filtered = filtered.filter(a => a.status === this.applicantFilter.status);
    }
    if (this.applicantFilter.search) {
      const q = this.applicantFilter.search.toLowerCase();
      filtered = filtered.filter(a => 
        (a.student && (a.student.name.toLowerCase().includes(q) || a.student.usn.toLowerCase().includes(q)))
      );
    }

    return `
      <div class="space-y-6 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Applicant Review & Shortlisting Pipeline</h1>
            <p class="text-xs text-slate-400">Review student profiles, advance recruitment stages, and schedule interview rounds</p>
          </div>
          <span class="badge-pill bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">${filtered.length} Total Candidates</span>
        </div>

        <!-- Filter Bar -->
        <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-3">
          <select onchange="window.AdminController.updateAppFilterJob(this.value)" class="py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="ALL">All Campus Drives</option>
            ${jobs.map(j => `<option value="${j.id}" ${this.applicantFilter.jobId === j.id ? 'selected' : ''}>${j.title.substring(0, 30)}...</option>`).join('')}
          </select>

          <select onchange="window.AdminController.updateAppFilterStatus(this.value)" class="py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="ALL">All Application Stages</option>
            <option value="Applied" ${this.applicantFilter.status === 'Applied' ? 'selected' : ''}>Applied</option>
            <option value="Under Review" ${this.applicantFilter.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
            <option value="Shortlisted" ${this.applicantFilter.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
            <option value="Interview Scheduled" ${this.applicantFilter.status === 'Interview Scheduled' ? 'selected' : ''}>Interview Scheduled</option>
            <option value="Selected" ${this.applicantFilter.status === 'Selected' ? 'selected' : ''}>Selected (Offer Released)</option>
            <option value="Rejected" ${this.applicantFilter.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
          </select>

          <div class="relative">
            <input 
              type="text" 
              placeholder="Search candidate name or USN..." 
              value="${this.applicantFilter.search}"
              oninput="window.AdminController.updateAppFilterSearch(this.value)"
              class="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
        </div>

        <!-- Applications Pipeline Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-slate-600">
              <thead class="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th class="py-3.5 px-4">Candidate</th>
                  <th class="py-3.5 px-4">Company & Role</th>
                  <th class="py-3.5 px-4 text-center">CGPA</th>
                  <th class="py-3.5 px-4">Applied Date</th>
                  <th class="py-3.5 px-4">Current Stage</th>
                  <th class="py-3.5 px-4 text-right">Update Stage</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filtered.map(app => `
                  <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3.5 px-4">
                      <div class="flex items-center gap-3">
                        <img src="${app.student ? app.student.avatar : ''}" alt="${app.student ? app.student.name : ''}" class="w-9 h-9 rounded-xl object-cover border border-slate-200 flex-shrink-0" />
                        <div>
                          <button onclick="window.AdminController.openStudentModal('${app.student ? app.student.id : ''}')" class="font-bold text-slate-900 block text-xs hover:text-indigo-600 text-left">
                            ${app.student ? app.student.name : 'Unknown'}
                          </button>
                          <span class="text-[11px] text-slate-400 font-mono">${app.student ? app.student.usn : ''} (${app.student ? app.student.dept_code : ''})</span>
                        </div>
                      </div>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="font-bold text-slate-800 block">${app.job ? app.job.title : 'Job'}</span>
                      <span class="text-[11px] text-slate-400">${app.company ? app.company.name : ''}</span>
                    </td>
                    <td class="py-3.5 px-4 text-center font-bold text-indigo-700">
                      ${app.student ? app.student.cgpa : 'N/A'}
                    </td>
                    <td class="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      ${window.UI.formatDate(app.applied_at)}
                    </td>
                    <td class="py-3.5 px-4">
                      ${window.UI.renderStatusBadge(app.status)}
                    </td>
                    <td class="py-3.5 px-4 text-right">
                      <div class="flex items-center justify-end gap-2">
                        <select onchange="window.AdminController.updateApplicationStage('${app.id}', this.value)" class="text-xs font-semibold p-1.5 rounded-lg border border-slate-300 bg-white text-slate-700">
                          <option value="Applied" ${app.status === 'Applied' ? 'selected' : ''}>Applied</option>
                          <option value="Under Review" ${app.status === 'Under Review' ? 'selected' : ''}>Under Review</option>
                          <option value="Shortlisted" ${app.status === 'Shortlisted' ? 'selected' : ''}>Shortlisted</option>
                          <option value="Interview Scheduled" ${app.status === 'Interview Scheduled' ? 'selected' : ''}>Interview Scheduled</option>
                          <option value="Selected" ${app.status === 'Selected' ? 'selected' : ''}>Selected (Offer Released)</option>
                          <option value="Rejected" ${app.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                        </select>
                        <button onclick="window.AdminController.openScheduleInterviewModal('${app.id}')" class="px-2.5 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg font-bold text-[11px] transition" title="Schedule Interview Round">
                          📅
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  filterApplicantsByJob(jobId) {
    this.applicantFilter.jobId = jobId;
    window.App.navigateTo('applications');
  }

  updateAppFilterJob(val) { this.applicantFilter.jobId = val; window.App.renderCurrentView(); }
  updateAppFilterStatus(val) { this.applicantFilter.status = val; window.App.renderCurrentView(); }
  updateAppFilterSearch(val) { this.applicantFilter.search = val; window.App.renderCurrentView(); }

  updateApplicationStage(appId, newStage) {
    const app = window.DB.getById('applications', appId);
    if (!app) return;

    const student = window.DB.getById('students', app.student_id);
    const job = window.DB.getById('jobs', app.job_id);
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const timeline = app.timeline || [];
    timeline.push({
      stage: newStage,
      date: now,
      notes: `Application status updated to ${newStage} by Placement Officer.`
    });

    window.DB.update('applications', appId, { status: newStage, timeline });

    // If selected, mark student as placed
    if (newStage === 'Selected' && student && job) {
      window.DB.update('students', student.id, {
        placement_status: 'Placed',
        placed_company_id: job.company_id,
        package_lpa: job.salary_lpa || 15.0
      });

      window.DB.addNotification({
        recipient_type: 'student',
        recipient_id: student.id,
        title: '🎉 Congratulations on your Placement Offer!',
        message: `You have been selected for ${job.title} at ${job.company ? job.company.name : 'Company'}!`,
        type: 'offer',
        link: '#my-applications'
      });
    } else if (student && job) {
      window.DB.addNotification({
        recipient_type: 'student',
        recipient_id: student.id,
        title: `Application Status Updated: ${newStage}`,
        message: `Your application for ${job.title} is now in stage: ${newStage}.`,
        type: 'application',
        link: '#my-applications'
      });
    }

    window.UI.showToast(`Application updated to ${newStage}`, 'success');
    window.App.renderCurrentView();
  }

  // ================= 6. INTERVIEW SCHEDULER & MANAGEMENT =================
  renderInterviewScheduler() {
    const interviews = window.DB.getAllInterviewsWithDetails();

    return `
      <div class="space-y-6 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Campus Interview Operations</h1>
            <p class="text-xs text-slate-400">Schedule technical, coding, HR & managerial rounds with meeting credentials</p>
          </div>
          <button onclick="window.AdminController.openScheduleInterviewModal()" class="px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs hover:bg-indigo-700 transition flex items-center gap-1.5">
            + Schedule New Interview
          </button>
        </div>

        <!-- Interviews Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-slate-600">
              <thead class="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <tr>
                  <th class="py-3.5 px-4">Candidate</th>
                  <th class="py-3.5 px-4">Drive & Round</th>
                  <th class="py-3.5 px-4">Date & Time</th>
                  <th class="py-3.5 px-4">Interviewer</th>
                  <th class="py-3.5 px-4">Status</th>
                  <th class="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${interviews.map(int => `
                  <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3.5 px-4">
                      <span class="font-bold text-slate-900 block text-xs">${int.student ? int.student.name : 'Unknown'}</span>
                      <span class="text-[11px] text-slate-400 font-mono">${int.student ? int.student.usn : ''}</span>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="font-bold text-slate-800 block">${int.round}</span>
                      <span class="text-[11px] text-slate-400">${int.company ? int.company.name : ''}</span>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="font-semibold text-slate-800 block">📅 ${window.UI.formatDate(int.date)}</span>
                      <span class="text-[11px] text-slate-400">⏰ ${int.time} (${int.mode})</span>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="font-semibold text-slate-800 block">${int.interviewer_name}</span>
                      <span class="text-[11px] text-slate-400">${int.interviewer_designation}</span>
                    </td>
                    <td class="py-3.5 px-4">
                      ${window.UI.renderStatusBadge(int.status)}
                    </td>
                    <td class="py-3.5 px-4 text-right">
                      <select onchange="window.AdminController.updateInterviewStatus('${int.id}', this.value)" class="text-xs font-semibold p-1.5 rounded-lg border border-slate-300 bg-white text-slate-700">
                        <option value="Scheduled" ${int.status === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
                        <option value="Completed" ${int.status === 'Completed' ? 'selected' : ''}>Completed</option>
                        <option value="Selected" ${int.status === 'Selected' ? 'selected' : ''}>Selected (Cleared)</option>
                        <option value="Rejected" ${int.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                        <option value="Rescheduled" ${int.status === 'Rescheduled' ? 'selected' : ''}>Rescheduled</option>
                      </select>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  updateInterviewStatus(intId, newStatus) {
    const int = window.DB.getById('interviews', intId);
    if (!int) return;

    window.DB.update('interviews', intId, { status: newStatus });

    const student = window.DB.getById('students', int.student_id);
    if (student) {
      window.DB.addNotification({
        recipient_type: 'student',
        recipient_id: student.id,
        title: `Interview Status Update: ${newStatus}`,
        message: `Your ${int.round} interview status has been marked as ${newStatus}.`,
        type: 'interview',
        link: '#interviews'
      });
    }

    window.UI.showToast(`Interview status marked as ${newStatus}`, 'success');
    window.App.renderCurrentView();
  }

  // ================= 7. PLACEMENT REPORTS & EXPORT =================
  renderReportsPage() {
    const stats = window.DB.getPlacementStats();
    const students = window.DB.getAll('students');

    return `
      <div class="space-y-6 animate-fade-in print-page">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Placement Analytics & Executive Reports</h1>
            <p class="text-xs text-slate-400">Generate university-level placement dossiers and export official CSV reports</p>
          </div>
          <div class="flex items-center gap-2.5">
            <button onclick="window.AdminController.exportCSV()" class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition flex items-center gap-1.5">
              📥 Export CSV Report
            </button>
            <button onclick="window.print()" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition flex items-center gap-1.5">
              🖨️ Print Dossier
            </button>
          </div>
        </div>

        <!-- Printable Report Header -->
        <div class="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
          <div class="text-center pb-6 border-b border-slate-200">
            <h2 class="text-2xl font-black text-slate-900 tracking-tight">PLACEPRO UNIVERSITY PLACEMENT CELL</h2>
            <p class="text-xs text-slate-500 mt-1">Official Annual Placement Summary & Statistical Report • Batch 2025–26</p>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-xs text-slate-400 block font-bold">TOTAL REGISTERED</span>
              <span class="text-2xl font-black text-slate-900">${stats.totalStudents}</span>
            </div>
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-xs text-slate-400 block font-bold">TOTAL PLACED</span>
              <span class="text-2xl font-black text-emerald-600">${stats.placedCount}</span>
            </div>
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-xs text-slate-400 block font-bold">PLACEMENT RATE</span>
              <span class="text-2xl font-black text-indigo-600">${stats.placementRate}%</span>
            </div>
            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-xs text-slate-400 block font-bold">HIGHEST CTC</span>
              <span class="text-2xl font-black text-purple-600">₹${stats.highestPackage} LPA</span>
            </div>
          </div>

          <!-- Placed Students Table in Report -->
          <div class="pt-4 space-y-3">
            <h3 class="font-bold text-slate-800 text-sm">Placed Students Roster</h3>
            <table class="w-full text-left text-xs border border-slate-200">
              <thead class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th class="p-2.5">USN</th>
                  <th class="p-2.5">Student Name</th>
                  <th class="p-2.5">Branch</th>
                  <th class="p-2.5">CGPA</th>
                  <th class="p-2.5">Placed Company</th>
                  <th class="p-2.5 text-right">Offered CTC</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${students.filter(s => s.placement_status === 'Placed').map(s => {
                  const comp = s.placed_company_id ? window.DB.getById('companies', s.placed_company_id) : null;
                  return `
                    <tr>
                      <td class="p-2.5 font-mono">${s.usn}</td>
                      <td class="p-2.5 font-bold">${s.name}</td>
                      <td class="p-2.5">${s.dept_code}</td>
                      <td class="p-2.5">${s.cgpa}</td>
                      <td class="p-2.5">${comp ? comp.name : 'Campus Partner'}</td>
                      <td class="p-2.5 text-right font-bold text-emerald-700">₹${s.package_lpa} LPA</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  exportCSV() {
    const students = window.DB.getAll('students');
    let csv = 'USN,Name,Email,Phone,Department,CGPA,10th_Pct,12th_Pct,Backlogs,Placement_Status,Placed_Company,Package_LPA\n';
    
    students.forEach(s => {
      const comp = s.placed_company_id ? window.DB.getById('companies', s.placed_company_id) : null;
      csv += `"${s.usn}","${s.name}","${s.email}","${s.phone}","${s.dept_code}",${s.cgpa},${s.tenth_percentage},${s.twelfth_percentage},${s.backlogs},"${s.placement_status}","${comp ? comp.name : 'N/A'}",${s.package_lpa || 0}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `PlacePro_Placement_Report_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.UI.showToast('Placement CSV exported successfully!', 'success');
  }

  // ================= 8. MODALS & ACTIONS =================
  openStudentModal(studentId) {
    const student = window.DB.getStudentFullProfile(studentId);
    if (!student) return;

    const modalBody = document.getElementById('student-profile-modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div class="space-y-5 text-slate-800 text-xs">
        <div class="flex items-start gap-4 pb-4 border-b border-slate-100">
          <img src="${student.avatar}" alt="${student.name}" class="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 flex-shrink-0 shadow-sm" />
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-base font-bold text-slate-900">${student.name}</h2>
              ${window.UI.renderStatusBadge(student.placement_status)}
            </div>
            <p class="text-slate-500 mt-0.5">${student.usn} • ${student.department} (${student.year})</p>
            <p class="text-slate-400 mt-1">📧 ${student.email} • 📱 ${student.phone}</p>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span class="text-[10px] text-slate-400 uppercase font-bold block">CGPA</span>
            <span class="text-lg font-black text-indigo-700">${student.cgpa}</span>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span class="text-[10px] text-slate-400 uppercase font-bold block">10th / 12th</span>
            <span class="text-sm font-bold text-slate-800">${student.tenth_percentage}% / ${student.twelfth_percentage}%</span>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span class="text-[10px] text-slate-400 uppercase font-bold block">Backlogs</span>
            <span class="text-lg font-black ${student.backlogs === 0 ? 'text-emerald-600' : 'text-rose-600'}">${student.backlogs}</span>
          </div>
        </div>

        <div>
          <h4 class="font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">Skills Portfolio</h4>
          <div class="flex flex-wrap gap-1.5">
            ${(student.skills || []).map(s => `<span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg font-semibold">${typeof s === 'string' ? s : s.skill_name}</span>`).join('')}
          </div>
        </div>

        <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
          <div>
            <span class="font-bold text-slate-800 block">${student.resume_name || 'Resume.pdf'}</span>
            <span class="text-[10px] text-slate-400">PDF verified</span>
          </div>
          <button onclick="window.UI.showToast('Viewing candidate resume...', 'info')" class="px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
            Preview Resume
          </button>
        </div>

        <div class="pt-3 border-t border-slate-100 flex justify-end">
          <button onclick="window.UI.closeModal('modal-student-profile')" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl">
            Close
          </button>
        </div>
      </div>
    `;

    window.UI.openModal('modal-student-profile');
  }

  openCreateJobModal(companyId = '') {
    const companies = window.DB.getAll('companies');
    const modalBody = document.getElementById('create-job-modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <form id="form-create-job" onsubmit="window.AdminController.handleCreateJob(event)" class="space-y-4 text-xs text-slate-700">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="md:col-span-2">
            <label class="block font-bold mb-1">Job Title / Designation *</label>
            <input type="text" name="title" placeholder="e.g. Software Development Engineer - I" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block font-bold mb-1">Hiring Company *</label>
            <select name="company_id" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500">
              ${companies.map(c => `<option value="${c.id}" ${c.id === companyId ? 'selected' : ''}>${c.name}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-bold mb-1">Job Role Type *</label>
            <select name="role_type" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">
              <option value="Full Time">Full Time (FTE)</option>
              <option value="Internship">Internship Only</option>
              <option value="FTE + Internship">FTE + Internship</option>
            </select>
          </div>
          <div>
            <label class="block font-bold mb-1">Salary Package (LPA) *</label>
            <input type="number" step="0.5" name="salary_lpa" placeholder="e.g. 18.5" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Location *</label>
            <input type="text" name="location" placeholder="e.g. Bengaluru / Hybrid" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Application Deadline *</label>
            <input type="date" name="deadline" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Vacancies / Openings *</label>
            <input type="number" name="vacancies" value="10" min="1" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
        </div>

        <!-- Strict Eligibility Settings -->
        <div class="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 space-y-3">
          <h4 class="font-bold text-indigo-950 text-xs uppercase tracking-wider">Placement Eligibility Criteria</h4>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
            <div>
              <label class="block font-semibold text-[11px] mb-1">Min CGPA</label>
              <input type="number" step="0.1" name="min_cgpa" value="7.5" min="0" max="10" required class="w-full p-2 rounded-lg border border-slate-200 bg-white" />
            </div>
            <div>
              <label class="block font-semibold text-[11px] mb-1">Min 10th %</label>
              <input type="number" name="min_tenth_pct" value="70" min="0" max="100" required class="w-full p-2 rounded-lg border border-slate-200 bg-white" />
            </div>
            <div>
              <label class="block font-semibold text-[11px] mb-1">Min 12th %</label>
              <input type="number" name="min_twelfth_pct" value="70" min="0" max="100" required class="w-full p-2 rounded-lg border border-slate-200 bg-white" />
            </div>
            <div>
              <label class="block font-semibold text-[11px] mb-1">Max Backlogs</label>
              <input type="number" name="max_backlogs" value="0" min="0" max="5" required class="w-full p-2 rounded-lg border border-slate-200 bg-white" />
            </div>
          </div>
          <div>
            <label class="block font-semibold text-[11px] mb-1">Eligible Branches (Comma Separated)</label>
            <input type="text" name="eligible_depts" value="CSE, ISE, AI&DS, ECE" class="w-full p-2 rounded-lg border border-slate-200 bg-white" />
          </div>
          <div>
            <label class="block font-semibold text-[11px] mb-1">Required Skills (Comma Separated)</label>
            <input type="text" name="required_skills" value="Java, Python, Data Structures, Algorithms" class="w-full p-2 rounded-lg border border-slate-200 bg-white" />
          </div>
        </div>

        <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="window.UI.closeModal('modal-create-job')" class="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold">
            Cancel
          </button>
          <button type="submit" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm">
            Publish Campus Drive
          </button>
        </div>
      </form>
    `;

    window.UI.openModal('modal-create-job');
  }

  handleCreateJob(e) {
    e.preventDefault();
    const form = e.target;

    const newJob = window.DB.insert('jobs', {
      company_id: form.company_id.value,
      title: form.title.value.trim(),
      role_type: form.role_type.value,
      work_mode: 'Hybrid',
      location: form.location.value.trim(),
      salary_lpa: parseFloat(form.salary_lpa.value) || 0,
      stipend_pm: 50000,
      vacancies: parseInt(form.vacancies.value) || 1,
      deadline: form.deadline.value,
      status: 'Active',
      description: 'Exciting career opportunity at one of our premier corporate partners.',
      responsibilities: 'Collaborate with multidisciplinary engineering teams to build, test and maintain scalable systems.'
    });

    const eligibleDepts = form.eligible_depts.value.split(',').map(s => s.trim()).filter(Boolean);
    const requiredSkills = form.required_skills.value.split(',').map(s => s.trim()).filter(Boolean);

    window.DB.insert('job_eligibility', {
      job_id: newJob.id,
      min_cgpa: parseFloat(form.min_cgpa.value) || 0,
      min_tenth_pct: parseFloat(form.min_tenth_pct.value) || 0,
      min_twelfth_pct: parseFloat(form.min_twelfth_pct.value) || 0,
      max_backlogs: parseInt(form.max_backlogs.value) || 0,
      eligible_departments: eligibleDepts,
      eligible_batches: ['2025', '2026'],
      required_skills: requiredSkills,
      other_notes: 'Standard drive rules apply.'
    });

    // Notify all students
    const company = window.DB.getById('companies', newJob.company_id);
    window.DB.addNotification({
      recipient_type: 'all',
      recipient_id: 'all',
      title: `New Campus Drive: ${company ? company.name : 'Company'}`,
      message: `${newJob.title} drive posted! Package: ₹${newJob.salary_lpa} LPA. Deadline: ${newJob.deadline}`,
      type: 'job',
      link: '#jobs'
    });

    window.UI.closeModal('modal-create-job');
    window.UI.showToast('New campus drive posted successfully!', 'success');
    window.App.renderCurrentView();
  }

  deleteJob(jobId) {
    window.UI.confirmDialog({
      title: 'Delete Campus Drive',
      message: 'Are you sure you want to delete this job posting? All student applications for this drive will be affected.',
      confirmText: 'Delete Job',
      confirmStyle: 'danger',
      onConfirm: () => {
        window.DB.delete('jobs', jobId);
        window.UI.showToast('Job drive removed', 'info');
        window.App.renderCurrentView();
      }
    });
  }

  openAddCompanyModal() {
    const modalBody = document.getElementById('add-company-modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <form id="form-add-company" onsubmit="window.AdminController.handleAddCompany(event)" class="space-y-4 text-xs text-slate-700">
        <div>
          <label class="block font-bold mb-1">Company Name *</label>
          <input type="text" name="name" placeholder="e.g. Adobe India" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold mb-1">Industry / Domain *</label>
            <input type="text" name="industry" placeholder="e.g. Cloud & Digital Media" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Company Tier *</label>
            <select name="tier" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">
              <option value="Super Dream">Super Dream (> 20 LPA)</option>
              <option value="Dream" selected>Dream (10 - 20 LPA)</option>
              <option value="Core">Core Engineering</option>
              <option value="Mass">Mass / Standard</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold mb-1">Primary Location *</label>
            <input type="text" name="location" placeholder="e.g. Bengaluru / Noida" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Recruiter Contact Email *</label>
            <input type="email" name="contact_email" placeholder="e.g. campus@adobe.com" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
        </div>
        <div>
          <label class="block font-bold mb-1">Company Description</label>
          <textarea name="description" rows="2" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">Global leader in digital marketing and digital media solutions.</textarea>
        </div>

        <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="window.UI.closeModal('modal-add-company')" class="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold">
            Cancel
          </button>
          <button type="submit" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm">
            Save Company
          </button>
        </div>
      </form>
    `;

    window.UI.openModal('modal-add-company');
  }

  handleAddCompany(e) {
    e.preventDefault();
    const form = e.target;

    window.DB.insert('companies', {
      name: form.name.value.trim(),
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
      website: 'https://careers.example.com',
      industry: form.industry.value.trim(),
      tier: form.tier.value,
      rating: 4.6,
      contact_email: form.contact_email.value.trim(),
      location: form.location.value.trim(),
      description: form.description.value.trim()
    });

    window.UI.closeModal('modal-add-company');
    window.UI.showToast('Company added to Placement Directory!', 'success');
    window.App.renderCurrentView();
  }

  openScheduleInterviewModal(applicationId = '') {
    const apps = window.DB.getAllApplicationsWithDetails();
    const modalBody = document.getElementById('schedule-interview-modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <form id="form-schedule-interview" onsubmit="window.AdminController.handleScheduleInterview(event)" class="space-y-4 text-xs text-slate-700">
        <div>
          <label class="block font-bold mb-1">Select Candidate & Drive *</label>
          <select name="application_id" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500">
            ${apps.map(a => `
              <option value="${a.id}" ${a.id === applicationId ? 'selected' : ''}>
                ${a.student ? a.student.name : ''} (${a.student ? a.student.usn : ''}) — ${a.job ? a.job.title : ''} (${a.company ? a.company.name : ''})
              </option>
            `).join('')}
          </select>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold mb-1">Interview Round *</label>
            <select name="round" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">
              <option value="Technical Interview">Technical Interview</option>
              <option value="Aptitude Test">Aptitude Test</option>
              <option value="HR Interview">HR Interview</option>
              <option value="Group Discussion">Group Discussion</option>
              <option value="Final Interview">Final Interview</option>
            </select>
          </div>
          <div>
            <label class="block font-bold mb-1">Format / Mode *</label>
            <select name="mode" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">
              <option value="Online">Online (Video Call)</option>
              <option value="On-Campus">On-Campus</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold mb-1">Interview Date *</label>
            <input type="date" name="date" required value="${new Date(Date.now() + 86400000 * 2).toISOString().substring(0, 10)}" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Interview Time (IST) *</label>
            <input type="time" name="time" required value="11:30" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
        </div>

        <div>
          <label class="block font-bold mb-1">Meeting Link / On-Campus Venue *</label>
          <input type="text" name="meeting_link" value="https://meet.google.com/plp-${Math.random().toString(36).substring(2, 6)}-int" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono" />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold mb-1">Interviewer Name *</label>
            <input type="text" name="interviewer_name" placeholder="e.g. S. Sen" value="Technical Hiring Panel" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold mb-1">Interviewer Designation</label>
            <input type="text" name="interviewer_designation" placeholder="e.g. Senior Tech Lead" value="Senior Engineering Manager" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
        </div>

        <div>
          <label class="block font-bold mb-1">Candidate Preparation Instructions</label>
          <textarea name="instructions" rows="2" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50">Please keep college ID card, resume copy, and active webcam ready.</textarea>
        </div>

        <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="window.UI.closeModal('modal-schedule-interview')" class="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold">
            Cancel
          </button>
          <button type="submit" class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm">
            Confirm & Send Invitation
          </button>
        </div>
      </form>
    `;

    window.UI.openModal('modal-schedule-interview');
  }

  handleScheduleInterview(e) {
    e.preventDefault();
    const form = e.target;
    const appId = form.application_id.value;
    const app = window.DB.getById('applications', appId);
    if (!app) return;

    const job = window.DB.getById('jobs', app.job_id);
    const student = window.DB.getById('students', app.student_id);

    const newInterview = window.DB.insert('interviews', {
      application_id: appId,
      job_id: app.job_id,
      student_id: app.student_id,
      round: form.round.value,
      date: form.date.value,
      time: form.time.value,
      mode: form.mode.value,
      meeting_link: form.meeting_link.value.trim(),
      venue: form.mode.value === 'Online' ? 'Google Meet' : 'Placement Cell Auditorium',
      interviewer_name: form.interviewer_name.value.trim(),
      interviewer_designation: form.interviewer_designation.value.trim(),
      instructions: form.instructions.value.trim(),
      status: 'Scheduled',
      feedback: ''
    });

    // Update application stage to 'Interview Scheduled'
    const timeline = app.timeline || [];
    timeline.push({
      stage: 'Interview Scheduled',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      notes: `${form.round.value} scheduled for ${form.date.value} at ${form.time.value}.`
    });
    window.DB.update('applications', appId, { status: 'Interview Scheduled', timeline });

    // Send notification to student
    if (student) {
      window.DB.addNotification({
        recipient_type: 'student',
        recipient_id: student.id,
        title: `Interview Scheduled: ${job ? job.title : 'Drive'}`,
        message: `Your ${form.round.value} is scheduled for ${form.date.value} at ${form.time.value} IST. Check your interview tab for the meeting link.`,
        type: 'interview',
        link: '#interviews'
      });
    }

    window.UI.closeModal('modal-schedule-interview');
    window.UI.showToast('Interview scheduled & notification sent to candidate! 📅', 'success');
    window.App.renderCurrentView();
  }
}

// Global Export
window.AdminController = new AdminController();
