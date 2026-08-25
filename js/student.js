/**
 * PlacePro – College Placement Management System
 * Student Portal Controller: Dashboard, Profile, Job Finder, Eligibility Simulator & Interviews
 */

class StudentController {
  constructor() {
    this.currentFilter = {
      search: '',
      dept: 'ALL',
      minSalary: 0,
      jobType: 'ALL',
      onlyEligible: false,
      sortBy: 'deadline'
    };
    this.selectedJobForChecker = null;
    this.calendarMonth = new Date().getMonth();
    this.calendarYear = new Date().getFullYear();
  }

  // ================= 1. STUDENT DASHBOARD =================
  renderDashboard() {
    const user = window.Auth.currentUser;
    if (!user || user.type !== 'student') return '';

    const student = window.DB.getStudentFullProfile(user.id);
    const completion = window.EligibilityEngine.calculateProfileCompletion(student);
    const allJobs = window.DB.getAllJobsWithDetails();

    // Evaluate eligibility for all jobs
    const evaluatedJobs = allJobs.map(job => ({
      ...job,
      eligibilityResult: window.EligibilityEngine.check(student, job.eligibility)
    }));

    const eligibleJobs = evaluatedJobs.filter(j => j.eligibilityResult.isEligible);
    const myApplications = student.applications || [];
    const myInterviews = (student.interviews || []).filter(i => i.status === 'Scheduled');
    
    // Find next upcoming interview
    const nextInterview = myInterviews.sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))[0];

    // Find most recent active application for tracker
    const activeApp = myApplications.find(a => a.status !== 'Rejected') || myApplications[0];

    // Greeting time
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Top Hero Greeting Card -->
        <div class="glass-card-dark text-white rounded-3xl p-6 lg:p-8 shadow-xl relative overflow-hidden">
          <div class="absolute -right-12 -top-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div class="absolute right-32 -bottom-16 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-start gap-4">
              <img src="${student.avatar}" alt="${student.name}" class="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-400/50 shadow-md flex-shrink-0" />
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <h1 class="text-2xl lg:text-3xl font-extrabold tracking-tight">${greeting}, ${student.name.split(' ')[0]} 👋</h1>
                  ${window.UI.renderStatusBadge(student.placement_status)}
                </div>
                <p class="text-indigo-200 text-sm mt-1 flex items-center gap-2 flex-wrap">
                  <span>${student.usn}</span>
                  <span>•</span>
                  <span>${student.department} (${student.year})</span>
                  <span>•</span>
                  <span class="text-emerald-400 font-semibold">CGPA: ${student.cgpa}</span>
                </p>
              </div>
            </div>

            <!-- Profile Completion & Readiness Ring -->
            <div class="flex items-center gap-4 bg-slate-800/80 border border-slate-700/80 px-5 py-3.5 rounded-2xl backdrop-blur-md">
              <div class="text-right">
                <span class="text-xs text-slate-400 font-medium block">Placement Readiness</span>
                <span class="text-lg font-bold text-white">${completion.readyForPlacement ? 'Job Ready 🚀' : 'Action Needed ⚠️'}</span>
                <span class="text-[11px] text-indigo-300 block mt-0.5">${completion.percentage}% Profile Complete</span>
              </div>
              <div class="w-14 h-14">
                ${window.UI.renderCircularProgress(completion.percentage, 56, 5, 'dash-ring')}
              </div>
            </div>
          </div>
        </div>

        <!-- Metric Stat Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Eligible Jobs</span>
              <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
            </div>
            <div class="flex items-baseline justify-between">
              <span class="text-3xl font-black text-slate-800">${eligibleJobs.length}</span>
              <button onclick="window.App.navigateTo('jobs', { onlyEligible: true })" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Browse &rarr;</button>
            </div>
            <span class="text-xs text-slate-400 mt-1 block">Out of ${allJobs.length} active campus drives</span>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">My Applications</span>
              <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              </div>
            </div>
            <div class="flex items-baseline justify-between">
              <span class="text-3xl font-black text-slate-800">${myApplications.length}</span>
              <button onclick="window.App.navigateTo('my-applications')" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View All &rarr;</button>
            </div>
            <span class="text-xs text-slate-400 mt-1 block">Active applications in review</span>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Interviews</span>
              <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              </div>
            </div>
            <div class="flex items-baseline justify-between">
              <span class="text-3xl font-black text-slate-800">${myInterviews.length}</span>
              <button onclick="window.App.navigateTo('interviews')" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Schedule &rarr;</button>
            </div>
            <span class="text-xs text-slate-400 mt-1 block">Upcoming scheduled rounds</span>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover-card">
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Placement Status</span>
              <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
              </div>
            </div>
            <div class="flex items-baseline justify-between">
              <span class="text-xl font-extrabold ${student.placement_status === 'Placed' ? 'text-emerald-600' : 'text-slate-800'}">
                ${student.placement_status === 'Placed' ? `Placed (${student.package_lpa} LPA)` : student.placement_status}
              </span>
            </div>
            <span class="text-xs text-slate-400 mt-1 block">${student.placedCompany ? student.placedCompany.name : 'In campus hiring pool'}</span>
          </div>
        </div>

        <!-- Next Upcoming Interview Alert Banner -->
        ${nextInterview ? `
          <div class="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-2xl p-5 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 border border-indigo-700/50">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl flex-shrink-0">
                🎯
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="bg-indigo-500/40 text-indigo-200 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-indigo-400/30">Next Interview</span>
                  <h3 class="font-bold text-base text-white">${nextInterview.round} • ${nextInterview.company ? nextInterview.company.name : 'Company'}</h3>
                </div>
                <p class="text-indigo-200 text-xs mt-1">
                  📅 ${window.UI.formatDate(nextInterview.date)} at ${nextInterview.time} IST • Interviewer: ${nextInterview.interviewer_name} (${nextInterview.interviewer_designation})
                </p>
              </div>
            </div>

            <div class="flex items-center gap-3 flex-wrap md:flex-nowrap">
              <div id="countdown-dash-next"></div>
              <a href="${nextInterview.meeting_link}" target="_blank" class="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-1.5 flex-shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                Join Meeting
              </a>
            </div>
          </div>
        ` : ''}

        <!-- Active Application Tracker & Skills Showcase -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- Application Tracker Widget -->
          <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 class="font-bold text-slate-800 text-base">Application Tracker</h3>
                <p class="text-xs text-slate-400">Live progress of your ongoing campus recruitment drives</p>
              </div>
              <button onclick="window.App.navigateTo('my-applications')" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View All (${myApplications.length})</button>
            </div>

            ${activeApp ? this.renderTimelineWidget(activeApp) : `
              <div class="py-8 text-center text-slate-400">
                <p class="text-sm">You haven't applied to any jobs yet.</p>
                <button onclick="window.App.navigateTo('jobs')" class="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition">Explore Eligible Jobs</button>
              </div>
            `}
          </div>

          <!-- Skills & Certifications Badge Widget -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 class="font-bold text-slate-800 text-base">My Skill Portfolio</h3>
                <p class="text-xs text-slate-400">Skills matched with recruiter requirements</p>
              </div>
              <button onclick="window.App.navigateTo('profile', { tab: 'skills' })" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Edit</button>
            </div>

            <div class="flex flex-wrap gap-2">
              ${(student.skills || []).map(s => `
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-xl text-xs font-semibold">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  ${typeof s === 'string' ? s : s.skill_name}
                </span>
              `).join('')}
              ${(!student.skills || student.skills.length === 0) ? `<p class="text-xs text-slate-400">No skills added yet. Add skills to boost eligibility!</p>` : ''}
            </div>

            <!-- Certifications Summary -->
            <div class="pt-2 border-t border-slate-100 space-y-2">
              <h4 class="text-xs font-bold text-slate-600 uppercase tracking-wider">Top Certifications</h4>
              ${(student.certifications || []).slice(0, 2).map(c => `
                <div class="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div class="truncate mr-2">
                    <span class="font-semibold text-slate-800 block truncate">${c.title}</span>
                    <span class="text-slate-400">${c.issuer}</span>
                  </div>
                  <span class="text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md font-semibold">Verified</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Recommended Jobs Grid -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-lg font-bold text-slate-900">Recommended Jobs For You</h2>
              <p class="text-xs text-slate-400">Personalized based on your CGPA (${student.cgpa}) and ${student.dept_code} branch</p>
            </div>
            <button onclick="window.App.navigateTo('jobs')" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">View All Jobs &rarr;</button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            ${evaluatedJobs.slice(0, 3).map(job => this.renderJobCard(job, student)).join('')}
          </div>
        </div>

      </div>
    `;
  }

  // ================= 2. TIMELINE WIDGET =================
  renderTimelineWidget(app) {
    const job = app.job || window.DB.getById('jobs', app.job_id);
    const company = app.company || (job ? window.DB.getById('companies', job.company_id) : null);
    const stages = ['Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Selected'];
    const currentIdx = stages.indexOf(app.status);

    return `
      <div class="space-y-4">
        <div class="flex items-center justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-100">
          <div class="flex items-center gap-3">
            <img src="${company ? company.logo : ''}" alt="${company ? company.name : ''}" class="w-10 h-10 object-contain p-1 rounded-lg bg-white border border-slate-200" />
            <div>
              <h4 class="font-bold text-sm text-slate-800">${job ? job.title : 'Job Role'}</h4>
              <span class="text-xs text-slate-500">${company ? company.name : ''} • ${job ? window.UI.formatSalary(job.salary_lpa, job.stipend_pm) : ''}</span>
            </div>
          </div>
          ${window.UI.renderStatusBadge(app.status)}
        </div>

        <!-- 5 Stage Interactive Visual Timeline -->
        <div class="py-3 px-2">
          <div class="grid grid-cols-5 gap-2 relative">
            ${stages.map((st, idx) => {
              const isCompleted = currentIdx > idx || (currentIdx === idx && app.status === 'Selected');
              const isActive = currentIdx === idx;
              return `
                <div class="timeline-step text-center ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}">
                  <div class="w-9 h-9 mx-auto rounded-full flex items-center justify-center text-xs font-bold z-10 relative transition-all duration-300 ${
                    isCompleted ? 'bg-indigo-600 text-white shadow-md' :
                    isActive ? 'bg-indigo-50 border-2 border-indigo-600 text-indigo-700 animate-pulse' :
                    'bg-slate-100 text-slate-400 border border-slate-200'
                  }">
                    ${isCompleted ? '✓' : idx + 1}
                  </div>
                  <span class="text-[11px] font-semibold mt-2 block ${isActive ? 'text-indigo-600 font-bold' : isCompleted ? 'text-slate-700' : 'text-slate-400'}">
                    ${st}
                  </span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Timeline Remarks -->
        <div class="bg-indigo-50/60 rounded-xl p-3 border border-indigo-100 text-xs text-slate-600 flex items-start gap-2">
          <span class="text-indigo-600 font-bold">Latest Note:</span>
          <span>${app.notes || 'Your application is progressing through standard recruitment rounds.'}</span>
        </div>
      </div>
    `;
  }

  // ================= 3. JOB CARD RENDERER =================
  renderJobCard(job, student) {
    const company = job.company || window.DB.getById('companies', job.company_id);
    const eligibility = job.eligibilityResult || window.EligibilityEngine.check(student, job.eligibility);
    const hasApplied = (student.applications || []).some(a => a.job_id === job.id);

    return `
      <div class="bg-white rounded-2xl border ${hasApplied ? 'border-indigo-200 ring-1 ring-indigo-100' : 'border-slate-200/80'} p-5 shadow-sm hover-card flex flex-col justify-between space-y-4">
        <div>
          <!-- Company & Role Header -->
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <img src="${company ? company.logo : ''}" alt="${company ? company.name : ''}" class="w-12 h-12 object-contain p-1.5 rounded-xl bg-slate-50 border border-slate-100" />
              <div>
                <span class="text-xs font-semibold text-slate-500">${company ? company.name : ''}</span>
                <h3 class="font-bold text-slate-900 text-sm line-clamp-1">${job.title}</h3>
              </div>
            </div>
            ${window.UI.renderTierBadge(company ? company.tier : 'Standard')}
          </div>

          <!-- Key Job Meta Specs -->
          <div class="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50/80 p-3 rounded-xl border border-slate-100">
            <div class="flex items-center gap-1.5 font-semibold text-emerald-700">
              <span>💰</span> ${window.UI.formatSalary(job.salary_lpa, job.stipend_pm)}
            </div>
            <div class="flex items-center gap-1.5 truncate">
              <span>📍</span> <span class="truncate">${job.location}</span>
            </div>
            <div class="flex items-center gap-1.5 text-slate-500">
              <span>🎓</span> Min CGPA: <strong class="text-slate-800">${job.eligibility ? job.eligibility.min_cgpa : 'N/A'}</strong>
            </div>
            <div class="flex items-center gap-1.5 text-slate-500">
              <span>👥</span> Vacancies: <strong class="text-slate-800">${job.vacancies}</strong>
            </div>
          </div>

          <!-- Required Skills Tags -->
          <div class="mt-3 flex flex-wrap gap-1.5">
            ${(job.eligibility ? job.eligibility.required_skills : []).slice(0, 3).map(skill => `
              <span class="text-[11px] px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-md font-medium">${skill}</span>
            `).join('')}
            ${(job.eligibility && job.eligibility.required_skills.length > 3) ? `<span class="text-[11px] text-slate-400 font-semibold">+${job.eligibility.required_skills.length - 3} more</span>` : ''}
          </div>
        </div>

        <!-- Footer Eligibility & Apply Button -->
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            ${hasApplied ? `
              <span class="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200">
                ✓ Applied
              </span>
            ` : eligibility.isEligible ? `
              <span class="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                ✓ Eligible (${eligibility.score}%)
              </span>
            ` : `
              <span class="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200" title="${eligibility.criteriaResults.filter(r => !r.passed).map(r => r.message).join(' | ')}">
                ✕ Not Eligible
              </span>
            `}
          </div>

          <div class="flex items-center gap-2">
            <button onclick="window.StudentController.openJobDetailsModal('${job.id}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition">
              Details
            </button>
            ${hasApplied ? `
              <button onclick="window.App.navigateTo('my-applications')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition">
                Track
              </button>
            ` : `
              <button 
                onclick="window.StudentController.handleApply('${job.id}')" 
                ${!eligibility.isEligible ? 'disabled' : ''}
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white transition ${
                  eligibility.isEligible ? 'bg-indigo-600 hover:bg-indigo-700 shadow-sm' : 'bg-slate-300 cursor-not-allowed opacity-70'
                }"
                title="${!eligibility.isEligible ? 'You do not meet the minimum eligibility requirements' : 'Apply for this job'}">
                Apply
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // ================= 4. STUDENT JOB BROWSER VIEW =================
  renderJobsPage() {
    const user = window.Auth.currentUser;
    const student = user ? window.DB.getStudentFullProfile(user.id) : null;
    if (!student) return '';

    const allJobs = window.DB.getAllJobsWithDetails();

    // Filter and Search logic
    let filtered = allJobs.map(job => ({
      ...job,
      eligibilityResult: window.EligibilityEngine.check(student, job.eligibility)
    }));

    if (this.currentFilter.search) {
      const q = this.currentFilter.search.toLowerCase();
      filtered = filtered.filter(j => 
        j.title.toLowerCase().includes(q) || 
        (j.company && j.company.name.toLowerCase().includes(q)) ||
        (j.eligibility && j.eligibility.required_skills.some(s => s.toLowerCase().includes(q)))
      );
    }

    if (this.currentFilter.dept !== 'ALL') {
      filtered = filtered.filter(j => 
        j.eligibility && (j.eligibility.eligible_departments.length === 0 || j.eligibility.eligible_departments.includes(this.currentFilter.dept))
      );
    }

    if (this.currentFilter.jobType !== 'ALL') {
      filtered = filtered.filter(j => j.role_type === this.currentFilter.jobType);
    }

    if (this.currentFilter.onlyEligible) {
      filtered = filtered.filter(j => j.eligibilityResult.isEligible);
    }

    // Sort
    if (this.currentFilter.sortBy === 'salary') {
      filtered.sort((a, b) => (b.salary_lpa || 0) - (a.salary_lpa || 0));
    } else if (this.currentFilter.sortBy === 'deadline') {
      filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    }

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header & Filters Bar -->
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 class="text-xl font-bold text-slate-900">Campus Placement Drives</h1>
              <p class="text-xs text-slate-400">Discover and apply to top hiring companies visiting campus</p>
            </div>
            
            <div class="flex items-center gap-3">
              <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 cursor-pointer">
                <input type="checkbox" id="filter-only-eligible" ${this.currentFilter.onlyEligible ? 'checked' : ''} onchange="window.StudentController.toggleEligibleFilter(this.checked)" class="w-4 h-4 text-indigo-600 rounded">
                <span>Eligible Only</span>
              </label>

              <select onchange="window.StudentController.updateSort(this.value)" class="text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="deadline" ${this.currentFilter.sortBy === 'deadline' ? 'selected' : ''}>Sort by Deadline</option>
                <option value="salary" ${this.currentFilter.sortBy === 'salary' ? 'selected' : ''}>Sort by Highest CTC</option>
              </select>
            </div>
          </div>

          <!-- Search & Filter Controls -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="relative">
              <input 
                type="text" 
                placeholder="Search job title, company, skills..." 
                value="${this.currentFilter.search}" 
                oninput="window.StudentController.updateSearch(this.value)"
                class="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>

            <div>
              <select onchange="window.StudentController.updateDeptFilter(this.value)" class="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="ALL">All Departments</option>
                <option value="CSE" ${this.currentFilter.dept === 'CSE' ? 'selected' : ''}>Computer Science (CSE)</option>
                <option value="ISE" ${this.currentFilter.dept === 'ISE' ? 'selected' : ''}>Information Science (ISE)</option>
                <option value="AI&DS" ${this.currentFilter.dept === 'AI&DS' ? 'selected' : ''}>AI & Data Science (AI&DS)</option>
                <option value="ECE" ${this.currentFilter.dept === 'ECE' ? 'selected' : ''}>Electronics (ECE)</option>
                <option value="MECH" ${this.currentFilter.dept === 'MECH' ? 'selected' : ''}>Mechanical (MECH)</option>
                <option value="CIVIL" ${this.currentFilter.dept === 'CIVIL' ? 'selected' : ''}>Civil (CIVIL)</option>
              </select>
            </div>

            <div>
              <select onchange="window.StudentController.updateJobTypeFilter(this.value)" class="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="ALL">All Job Types</option>
                <option value="Full Time" ${this.currentFilter.jobType === 'Full Time' ? 'selected' : ''}>Full Time (FTE)</option>
                <option value="Internship" ${this.currentFilter.jobType === 'Internship' ? 'selected' : ''}>Internship Only</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Jobs Grid -->
        ${filtered.length > 0 ? `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            ${filtered.map(job => this.renderJobCard(job, student)).join('')}
          </div>
        ` : `
          <div class="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 space-y-3">
            <svg class="w-16 h-16 mx-auto text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h3 class="font-bold text-base text-slate-700">No matching jobs found</h3>
            <p class="text-xs">Try clearing filters or search term to see more opportunities.</p>
            <button onclick="window.StudentController.resetFilters()" class="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-semibold hover:bg-indigo-100 transition">Reset Filters</button>
          </div>
        `}

      </div>
    `;
  }

  // Filter modifiers
  updateSearch(val) { this.currentFilter.search = val; window.App.renderCurrentView(); }
  updateDeptFilter(val) { this.currentFilter.dept = val; window.App.renderCurrentView(); }
  updateJobTypeFilter(val) { this.currentFilter.jobType = val; window.App.renderCurrentView(); }
  toggleEligibleFilter(checked) { this.currentFilter.onlyEligible = checked; window.App.renderCurrentView(); }
  updateSort(val) { this.currentFilter.sortBy = val; window.App.renderCurrentView(); }
  resetFilters() {
    this.currentFilter = { search: '', dept: 'ALL', minSalary: 0, jobType: 'ALL', onlyEligible: false, sortBy: 'deadline' };
    window.App.renderCurrentView();
  }

  // ================= 5. STANDALONE ELIGIBILITY CHECKER PAGE =================
  renderEligibilityCheckerPage() {
    const user = window.Auth.currentUser;
    const student = user ? window.DB.getStudentFullProfile(user.id) : null;
    if (!student) return '';

    const allJobs = window.DB.getAllJobsWithDetails();
    if (!this.selectedJobForChecker && allJobs.length > 0) {
      this.selectedJobForChecker = allJobs[0].id;
    }

    const selectedJob = allJobs.find(j => j.id === this.selectedJobForChecker) || allJobs[0];
    const eligibilityResult = selectedJob ? window.EligibilityEngine.check(student, selectedJob.eligibility) : null;

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Intelligent Eligibility Checker</h1>
            <p class="text-xs text-slate-400">Audit your candidate profile against strict company hiring standards in real time</p>
          </div>
          <div class="w-full md:w-72">
            <select onchange="window.StudentController.selectJobForChecker(this.value)" class="w-full py-2.5 px-3 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              ${allJobs.map(j => `
                <option value="${j.id}" ${j.id === selectedJob.id ? 'selected' : ''}>
                  ${j.company ? j.company.name : ''} - ${j.title.substring(0, 24)}...
                </option>
              `).join('')}
            </select>
          </div>
        </div>

        ${selectedJob && eligibilityResult ? `
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <!-- Left 2 Cols: Eligibility Score & Detailed Itemized Checklist -->
            <div class="lg:col-span-2 space-y-6">
              
              <!-- Verdict Banner -->
              <div class="p-6 rounded-2xl border shadow-sm ${
                eligibilityResult.isEligible ? 'bg-emerald-50/80 border-emerald-200' : 'bg-rose-50/80 border-rose-200'
              }">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div class="flex items-center gap-4">
                    <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl font-black ${
                      eligibilityResult.isEligible ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                    }">
                      ${eligibilityResult.isEligible ? '✓' : '✕'}
                    </div>
                    <div>
                      <span class="text-xs font-bold uppercase tracking-wider ${eligibilityResult.isEligible ? 'text-emerald-700' : 'text-rose-700'}">
                        System Verdict
                      </span>
                      <h2 class="text-2xl font-black ${eligibilityResult.isEligible ? 'text-emerald-950' : 'text-rose-950'}">
                        ${eligibilityResult.isEligible ? 'YOU ARE ELIGIBLE TO APPLY' : 'CURRENTLY NOT ELIGIBLE'}
                      </h2>
                      <p class="text-xs ${eligibilityResult.isEligible ? 'text-emerald-800' : 'text-rose-800'} mt-1">
                        ${eligibilityResult.passedCount} of ${eligibilityResult.totalCount} criteria satisfied
                      </p>
                    </div>
                  </div>

                  <!-- Score Pill -->
                  <div class="text-right bg-white/90 px-4 py-3 rounded-2xl border border-slate-200/80">
                    <span class="text-xs font-semibold text-slate-500 block">Eligibility Match Score</span>
                    <span class="text-2xl font-black text-indigo-600">${eligibilityResult.score}%</span>
                  </div>
                </div>

                <div class="mt-4 pt-4 border-t ${eligibilityResult.isEligible ? 'border-emerald-200' : 'border-rose-200'} text-xs font-medium leading-relaxed ${eligibilityResult.isEligible ? 'text-emerald-900' : 'text-rose-900'}">
                  ${eligibilityResult.recommendation}
                </div>
              </div>

              <!-- Itemized Criteria Breakdown Table / Cards -->
              <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                <h3 class="font-bold text-slate-900 text-base">Detailed Criteria Evaluation</h3>
                <div class="space-y-3">
                  ${eligibilityResult.criteriaResults.map(item => `
                    <div class="p-4 rounded-xl border transition ${
                      item.passed ? 'bg-emerald-50/40 border-emerald-100 text-slate-800' : 'bg-rose-50/40 border-rose-100 text-slate-800'
                    } flex items-start gap-3.5">
                      <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        item.passed ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                      }">
                        ${item.passed ? '✓' : '✕'}
                      </div>
                      <div class="flex-1 min-w-0">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                          <h4 class="text-sm font-bold text-slate-900">${item.label}</h4>
                          <span class="text-xs font-semibold ${item.passed ? 'text-emerald-700' : 'text-rose-700'}">
                            ${item.passed ? 'Satisfied' : 'Not Satisfied'}
                          </span>
                        </div>
                        <p class="text-xs text-slate-600 mb-2">${item.message}</p>
                        <div class="flex items-center gap-4 text-[11px] text-slate-500 font-mono">
                          <span>Required: <strong class="text-slate-700">${item.required}</strong></span>
                          <span>•</span>
                          <span>Your Profile: <strong class="text-indigo-700">${item.actual}</strong></span>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

            </div>

            <!-- Right Col: Job Overview & Action -->
            <div class="space-y-6">
              <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <img src="${selectedJob.company ? selectedJob.company.logo : ''}" alt="${selectedJob.company ? selectedJob.company.name : ''}" class="w-12 h-12 object-contain p-1 rounded-xl bg-slate-50 border border-slate-200" />
                  <div>
                    <h3 class="font-bold text-slate-900 text-sm">${selectedJob.title}</h3>
                    <span class="text-xs text-slate-500">${selectedJob.company ? selectedJob.company.name : ''}</span>
                  </div>
                </div>

                <div class="space-y-2 text-xs text-slate-600">
                  <div class="flex justify-between py-1 border-b border-slate-50">
                    <span class="text-slate-400">Package:</span>
                    <span class="font-bold text-emerald-700">${window.UI.formatSalary(selectedJob.salary_lpa, selectedJob.stipend_pm)}</span>
                  </div>
                  <div class="flex justify-between py-1 border-b border-slate-50">
                    <span class="text-slate-400">Work Mode:</span>
                    <span class="font-semibold text-slate-800">${selectedJob.work_mode} (${selectedJob.location})</span>
                  </div>
                  <div class="flex justify-between py-1 border-b border-slate-50">
                    <span class="text-slate-400">Application Deadline:</span>
                    <span class="font-semibold text-slate-800">${window.UI.formatDate(selectedJob.deadline)}</span>
                  </div>
                </div>

                <div class="pt-2">
                  ${(student.applications || []).some(a => a.job_id === selectedJob.id) ? `
                    <button onclick="window.App.navigateTo('my-applications')" class="w-full py-3 bg-indigo-50 text-indigo-700 font-bold rounded-xl text-xs hover:bg-indigo-100 transition">
                      View Submitted Application
                    </button>
                  ` : `
                    <button 
                      onclick="window.StudentController.handleApply('${selectedJob.id}')"
                      ${!eligibilityResult.isEligible ? 'disabled' : ''}
                      class="w-full py-3 font-bold rounded-xl text-xs text-white transition ${
                        eligibilityResult.isEligible ? 'bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20' : 'bg-slate-300 cursor-not-allowed opacity-70'
                      }">
                      ${eligibilityResult.isEligible ? 'Apply For This Position' : 'Cannot Apply (Ineligible)'}
                    </button>
                  `}
                </div>
              </div>

              <!-- Interactive What-If Simulator Card -->
              <div class="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-2xl shadow-md space-y-4">
                <div class="flex items-center gap-2">
                  <span class="text-xl">🔮</span>
                  <h3 class="font-bold text-sm">Eligibility Simulator</h3>
                </div>
                <p class="text-xs text-indigo-200">Simulate what happens if you increase your CGPA or clear backlogs.</p>
                
                <div class="space-y-3 text-xs">
                  <div>
                    <label class="flex justify-between text-indigo-200 mb-1">
                      <span>Simulated CGPA</span>
                      <span id="sim-cgpa-val" class="font-bold text-white">${student.cgpa}</span>
                    </label>
                    <input type="range" min="5.0" max="10.0" step="0.1" value="${student.cgpa}" oninput="window.StudentController.simulateChange('cgpa', this.value)" class="w-full accent-indigo-400" />
                  </div>

                  <div>
                    <label class="flex justify-between text-indigo-200 mb-1">
                      <span>Active Backlogs</span>
                      <span id="sim-backlog-val" class="font-bold text-white">${student.backlogs}</span>
                    </label>
                    <input type="range" min="0" max="5" step="1" value="${student.backlogs}" oninput="window.StudentController.simulateChange('backlogs', this.value)" class="w-full accent-indigo-400" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        ` : ''}

      </div>
    `;
  }

  selectJobForChecker(jobId) {
    this.selectedJobForChecker = jobId;
    window.App.renderCurrentView();
  }

  simulateChange(field, value) {
    if (field === 'cgpa') document.getElementById('sim-cgpa-val').textContent = parseFloat(value).toFixed(1);
    if (field === 'backlogs') document.getElementById('sim-backlog-val').textContent = value;
  }

  // ================= 6. MY APPLICATIONS VIEW =================
  renderMyApplicationsPage() {
    const user = window.Auth.currentUser;
    const student = user ? window.DB.getStudentFullProfile(user.id) : null;
    if (!student) return '';

    const apps = student.applications || [];

    return `
      <div class="space-y-6 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-slate-900">My Job Applications</h1>
            <p class="text-xs text-slate-400">Track and monitor all your submitted campus drive applications</p>
          </div>
          <span class="badge-pill bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">${apps.length} Total Submissions</span>
        </div>

        ${apps.length > 0 ? `
          <div class="space-y-5">
            ${apps.map(app => `
              <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                ${this.renderTimelineWidget(app)}
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400 space-y-3">
            <svg class="w-16 h-16 mx-auto text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            <h3 class="font-bold text-base text-slate-700">No applications yet</h3>
            <p class="text-xs">Browse eligible jobs and apply with 1-click using your PlacePro profile.</p>
            <button onclick="window.App.navigateTo('jobs')" class="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition">Browse Jobs</button>
          </div>
        `}
      </div>
    `;
  }

  // ================= 7. UPCOMING INTERVIEWS & CALENDAR VIEW =================
  renderInterviewsPage() {
    const user = window.Auth.currentUser;
    const student = user ? window.DB.getStudentFullProfile(user.id) : null;
    if (!student) return '';

    const interviews = student.interviews || [];

    return `
      <div class="space-y-6 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">Upcoming Interviews & Schedule</h1>
            <p class="text-xs text-slate-400">Prepare for scheduled coding assessments, technical interviews, and HR rounds</p>
          </div>
          <div class="flex items-center gap-2">
            <span class="badge-pill bg-purple-50 text-purple-700 border border-purple-200 font-bold">${interviews.length} Total Rounds</span>
          </div>
        </div>

        <!-- Interviews Cards List -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          ${interviews.map(int => `
            <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4 hover-card">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3">
                  <img src="${int.company ? int.company.logo : ''}" alt="${int.company ? int.company.name : ''}" class="w-12 h-12 object-contain p-1 rounded-xl bg-slate-50 border border-slate-200" />
                  <div>
                    <span class="text-xs font-semibold text-slate-500">${int.company ? int.company.name : ''}</span>
                    <h3 class="font-bold text-slate-900 text-sm">${int.round}</h3>
                  </div>
                </div>
                ${window.UI.renderStatusBadge(int.status)}
              </div>

              <!-- Date & Venue -->
              <div class="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div>
                  <span class="text-slate-400 block text-[10px] uppercase font-bold">Date & Time</span>
                  <span class="font-semibold text-slate-800">📅 ${window.UI.formatDate(int.date)} at ${int.time}</span>
                </div>
                <div>
                  <span class="text-slate-400 block text-[10px] uppercase font-bold">Format / Venue</span>
                  <span class="font-semibold text-slate-800">🌐 ${int.mode} (${int.venue || 'Online'})</span>
                </div>
              </div>

              <!-- Interviewer & Instructions -->
              <div class="text-xs text-slate-600 space-y-1">
                <p><strong>Interviewer:</strong> ${int.interviewer_name} (${int.interviewer_designation})</p>
                ${int.instructions ? `<p class="text-slate-500 bg-amber-50/50 p-2.5 rounded-lg border border-amber-100">💡 <strong>Instructions:</strong> ${int.instructions}</p>` : ''}
              </div>

              <!-- Action Link -->
              <div class="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span class="text-xs text-slate-400 font-mono">${int.created_at}</span>
                <a href="${int.meeting_link}" target="_blank" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                  Join Meeting Room
                </a>
              </div>
            </div>
          `).join('')}
        </div>

        ${interviews.length === 0 ? `
          <div class="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-400">
            <p class="text-sm">No interviews scheduled yet.</p>
          </div>
        ` : ''}

      </div>
    `;
  }

  // ================= 8. STUDENT PROFILE EDITOR =================
  renderProfilePage(activeTab = 'personal') {
    const user = window.Auth.currentUser;
    const student = user ? window.DB.getStudentFullProfile(user.id) : null;
    if (!student) return '';

    const completion = window.EligibilityEngine.calculateProfileCompletion(student);

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Profile Header -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="flex items-center gap-4">
            <img src="${student.avatar}" alt="${student.name}" class="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm" />
            <div>
              <h1 class="text-xl font-bold text-slate-900">${student.name}</h1>
              <p class="text-xs text-slate-500">${student.usn} • ${student.department} (${student.course})</p>
              <div class="mt-2 flex items-center gap-2">
                ${window.UI.renderStatusBadge(student.placement_status)}
                <span class="text-xs text-slate-400">Joined ${student.created_at}</span>
              </div>
            </div>
          </div>

          <!-- Progress Ring in Profile -->
          <div class="flex items-center gap-4 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-100">
            <div>
              <span class="text-xs font-bold text-slate-700 block">Profile Score</span>
              <span class="text-[11px] text-slate-400 block">${completion.missingFields.length === 0 ? 'All fields completed!' : `${completion.missingFields.length} suggestions remaining`}</span>
            </div>
            ${window.UI.renderCircularProgress(completion.percentage, 54, 5, 'profile-ring')}
          </div>
        </div>

        <!-- Tab Navigation -->
        <div class="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-2">
          <button onclick="window.StudentController.switchProfileTab('personal')" class="px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'personal' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Personal Details
          </button>
          <button onclick="window.StudentController.switchProfileTab('academics')" class="px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'academics' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Academics & CGPA
          </button>
          <button onclick="window.StudentController.switchProfileTab('skills')" class="px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'skills' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Skills & Badges
          </button>
          <button onclick="window.StudentController.switchProfileTab('projects')" class="px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'projects' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Projects & Certifications
          </button>
          <button onclick="window.StudentController.switchProfileTab('resume')" class="px-4 py-2 text-xs font-bold rounded-xl transition ${activeTab === 'resume' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}">
            Resume & Documents
          </button>
        </div>

        <!-- Active Tab Content -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          ${activeTab === 'personal' ? this.renderPersonalTab(student) :
            activeTab === 'academics' ? this.renderAcademicsTab(student) :
            activeTab === 'skills' ? this.renderSkillsTab(student) :
            activeTab === 'projects' ? this.renderProjectsTab(student) :
            this.renderResumeTab(student)}
        </div>

      </div>
    `;
  }

  switchProfileTab(tab) {
    const el = document.getElementById('main-content');
    if (el) el.innerHTML = this.renderProfilePage(tab);
  }

  renderPersonalTab(student) {
    return `
      <form id="form-edit-personal" onsubmit="window.StudentController.savePersonalDetails(event)" class="space-y-5">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label class="block font-bold text-slate-700 mb-1">Full Name *</label>
            <input type="text" name="name" value="${student.name}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Student ID / USN *</label>
            <input type="text" name="usn" value="${student.usn}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 font-mono" readonly />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Email Address *</label>
            <input type="email" name="email" value="${student.email}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Phone Number *</label>
            <input type="tel" name="phone" value="${student.phone}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Date of Birth *</label>
            <input type="date" name="dob" value="${student.dob}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Gender *</label>
            <select name="gender" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500">
              <option value="Male" ${student.gender === 'Male' ? 'selected' : ''}>Male</option>
              <option value="Female" ${student.gender === 'Female' ? 'selected' : ''}>Female</option>
              <option value="Other" ${student.gender === 'Other' ? 'selected' : ''}>Other</option>
            </select>
          </div>
          <div class="md:col-span-2">
            <label class="block font-bold text-slate-700 mb-1">Professional Bio / Elevator Pitch</label>
            <textarea name="bio" rows="3" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500">${student.bio || ''}</textarea>
          </div>
        </div>
        <div class="flex justify-end pt-4 border-t border-slate-100">
          <button type="submit" class="px-6 py-2.5 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition shadow-sm">
            Save Personal Changes
          </button>
        </div>
      </form>
    `;
  }

  renderAcademicsTab(student) {
    return `
      <form id="form-edit-academics" onsubmit="window.StudentController.saveAcademicDetails(event)" class="space-y-5">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label class="block font-bold text-slate-700 mb-1">Department / Branch *</label>
            <select name="department" class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500">
              <option value="Computer Science & Engineering" ${student.department.includes('Computer Science') ? 'selected' : ''}>Computer Science & Engineering (CSE)</option>
              <option value="Information Science & Engineering" ${student.department.includes('Information Science') ? 'selected' : ''}>Information Science & Engineering (ISE)</option>
              <option value="Artificial Intelligence & Data Science" ${student.department.includes('Artificial') ? 'selected' : ''}>Artificial Intelligence & Data Science (AI&DS)</option>
              <option value="Electronics & Communication" ${student.department.includes('Electronics') ? 'selected' : ''}>Electronics & Communication (ECE)</option>
              <option value="Mechanical Engineering" ${student.department.includes('Mechanical') ? 'selected' : ''}>Mechanical Engineering (MECH)</option>
              <option value="Civil Engineering" ${student.department.includes('Civil') ? 'selected' : ''}>Civil Engineering (CIVIL)</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Course & Degree *</label>
            <input type="text" name="course" value="${student.course || 'B.Tech'}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Year / Semester *</label>
            <input type="text" name="semester" value="${student.semester || '7th Sem'}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Cumulative CGPA (0.00 - 10.00) *</label>
            <input type="number" step="0.01" min="0" max="10" name="cgpa" value="${student.cgpa}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-indigo-700" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">10th Standard Percentage (%) *</label>
            <input type="number" step="0.1" min="0" max="100" name="tenth_percentage" value="${student.tenth_percentage}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">12th / Diploma Percentage (%) *</label>
            <input type="number" step="0.1" min="0" max="100" name="twelfth_percentage" value="${student.twelfth_percentage}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Active Backlogs Count *</label>
            <input type="number" min="0" max="10" name="backlogs" value="${student.backlogs}" required class="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50" />
          </div>
        </div>
        <div class="flex justify-end pt-4 border-t border-slate-100">
          <button type="submit" class="px-6 py-2.5 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition shadow-sm">
            Save Academic Records
          </button>
        </div>
      </form>
    `;
  }

  renderSkillsTab(student) {
    const studentSkills = window.DB.getAll('student_skills').filter(s => s.student_id === student.id);

    return `
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold text-slate-800 text-sm">Skills & Proficiencies</h3>
            <p class="text-xs text-slate-400">Add technical and soft skills verified for your profile</p>
          </div>
        </div>

        <!-- Add Skill Form -->
        <form onsubmit="window.StudentController.addSkill(event)" class="flex gap-2 text-xs">
          <input type="text" id="new-skill-name" placeholder="Enter skill (e.g. React, Python, Docker)" required class="flex-1 p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500" />
          <select id="new-skill-prof" class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
            <option value="Advanced">Advanced</option>
            <option value="Intermediate" selected>Intermediate</option>
            <option value="Beginner">Beginner</option>
          </select>
          <button type="submit" class="px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">Add Skill</button>
        </form>

        <!-- Current Skills Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
          ${studentSkills.map(s => `
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs">
              <div>
                <span class="font-bold text-slate-800 block">${s.skill_name}</span>
                <span class="text-[10px] text-indigo-600 font-semibold">${s.proficiency}</span>
              </div>
              <button onclick="window.StudentController.deleteSkill('${s.id}')" class="text-slate-400 hover:text-rose-600 transition" title="Delete skill">
                ✕
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderProjectsTab(student) {
    const certs = window.DB.getAll('certifications').filter(c => c.student_id === student.id);
    const projs = window.DB.getAll('projects').filter(p => p.student_id === student.id);

    return `
      <div class="space-y-6">
        <!-- Projects Section -->
        <div class="space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 class="font-bold text-slate-900 text-sm">Key Portfolio Projects (${projs.length})</h3>
          </div>

          <div class="space-y-3">
            ${projs.map(p => `
              <div class="p-4 rounded-xl border border-slate-200/80 bg-slate-50 space-y-2 text-xs">
                <div class="flex items-center justify-between">
                  <h4 class="font-bold text-slate-800 text-sm">${p.title}</h4>
                  <div class="flex items-center gap-2">
                    ${p.github_url ? `<a href="${p.github_url}" target="_blank" class="text-indigo-600 hover:underline">GitHub</a>` : ''}
                    ${p.live_url ? `<a href="${p.live_url}" target="_blank" class="text-indigo-600 hover:underline">Live Demo</a>` : ''}
                  </div>
                </div>
                <p class="text-slate-600 leading-relaxed">${p.description}</p>
                <div class="flex flex-wrap gap-1.5 pt-1">
                  ${(p.tech_stack || []).map(t => `<span class="px-2 py-0.5 bg-white text-slate-700 rounded border border-slate-200 text-[10px] font-semibold">${t}</span>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Certifications Section -->
        <div class="space-y-4 pt-4 border-t border-slate-100">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 class="font-bold text-slate-900 text-sm">Verified Certifications (${certs.length})</h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${certs.map(c => `
              <div class="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50 space-y-1 text-xs">
                <h4 class="font-bold text-slate-800">${c.title}</h4>
                <p class="text-slate-500">Issuer: <strong>${c.issuer}</strong> • ID: ${c.credential_id}</p>
                <span class="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 inline-block mt-1">Verified Credential</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  renderResumeTab(student) {
    return `
      <div class="space-y-6">
        <div>
          <h3 class="font-bold text-slate-800 text-sm">Resume & Documentation</h3>
          <p class="text-xs text-slate-400">Upload your latest PDF resume to share with recruiting companies</p>
        </div>

        <div class="p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 text-center space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto text-2xl">
            📄
          </div>
          <div>
            <h4 class="font-bold text-slate-800 text-sm">${student.resume_name || 'My_Resume.pdf'}</h4>
            <p class="text-xs text-slate-400">PDF format • ${student.resume_size || '250 KB'} • Last updated ${student.resume_updated_at || 'Recently'}</p>
          </div>
          <div class="flex items-center justify-center gap-3">
            <button onclick="window.UI.showToast('Resume downloaded successfully', 'info')" class="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-100 transition">
              Download Resume
            </button>
            <label class="px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl hover:bg-indigo-700 transition cursor-pointer">
              Upload New PDF
              <input type="file" accept=".pdf,.docx" class="hidden" onchange="window.StudentController.handleResumeUpload(event)" />
            </label>
          </div>
        </div>
      </div>
    `;
  }

  // Profile Save Actions
  savePersonalDetails(e) {
    e.preventDefault();
    const form = e.target;
    const user = window.Auth.currentUser;
    if (!user) return;

    window.DB.update('students', user.id, {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      dob: form.dob.value,
      gender: form.gender.value,
      bio: form.bio.value.trim()
    });

    window.Auth.refreshCurrentUserData();
    window.UI.showToast('Personal details updated successfully!', 'success');
    window.App.renderCurrentView();
  }

  saveAcademicDetails(e) {
    e.preventDefault();
    const form = e.target;
    const user = window.Auth.currentUser;
    if (!user) return;

    const dept = form.department.value;
    let deptCode = 'CSE';
    if (dept.includes('Information')) deptCode = 'ISE';
    else if (dept.includes('Artificial')) deptCode = 'AI&DS';
    else if (dept.includes('Electronics')) deptCode = 'ECE';
    else if (dept.includes('Mechanical')) deptCode = 'MECH';
    else if (dept.includes('Civil')) deptCode = 'CIVIL';

    window.DB.update('students', user.id, {
      department: dept,
      dept_code: deptCode,
      course: form.course.value.trim(),
      semester: form.semester.value.trim(),
      cgpa: parseFloat(form.cgpa.value) || 0,
      tenth_percentage: parseFloat(form.tenth_percentage.value) || 0,
      twelfth_percentage: parseFloat(form.twelfth_percentage.value) || 0,
      backlogs: parseInt(form.backlogs.value) || 0
    });

    window.Auth.refreshCurrentUserData();
    window.UI.showToast('Academic records updated successfully!', 'success');
    window.App.renderCurrentView();
  }

  addSkill(e) {
    e.preventDefault();
    const input = document.getElementById('new-skill-name');
    const prof = document.getElementById('new-skill-prof');
    const user = window.Auth.currentUser;
    if (!input || !input.value.trim() || !user) return;

    window.DB.insert('student_skills', {
      student_id: user.id,
      skill_name: input.value.trim(),
      proficiency: prof ? prof.value : 'Intermediate'
    });

    window.Auth.refreshCurrentUserData();
    window.UI.showToast(`Skill '${input.value.trim()}' added!`, 'success');
    this.switchProfileTab('skills');
  }

  deleteSkill(skillId) {
    window.DB.delete('student_skills', skillId);
    window.Auth.refreshCurrentUserData();
    window.UI.showToast('Skill removed', 'info');
    this.switchProfileTab('skills');
  }

  handleResumeUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const user = window.Auth.currentUser;
    window.DB.update('students', user.id, {
      resume_name: file.name,
      resume_size: `${(file.size / 1024).toFixed(1)} KB`,
      resume_updated_at: new Date().toISOString().substring(0, 10)
    });

    window.Auth.refreshCurrentUserData();
    window.UI.showToast('Resume uploaded and verified!', 'success');
    this.switchProfileTab('resume');
  }

  // ================= 9. APPLY TO JOB WORKFLOW =================
  handleApply(jobId) {
    const user = window.Auth.currentUser;
    if (!user || user.type !== 'student') {
      window.UI.showToast('Please log in as a student to apply.', 'error');
      return;
    }

    const student = window.DB.getStudentFullProfile(user.id);
    const job = window.DB.getJobFullDetails(jobId);

    if (!job) return;

    // Check if already applied
    const existing = (student.applications || []).find(a => a.job_id === jobId);
    if (existing) {
      window.UI.showToast('You have already applied to this position.', 'warning');
      return;
    }

    // Check strict eligibility
    const evalResult = window.EligibilityEngine.check(student, job.eligibility);
    if (!evalResult.isEligible) {
      window.UI.showToast('You do not meet the mandatory criteria for this drive.', 'error');
      return;
    }

    // Submit application
    window.UI.confirmDialog({
      title: `Confirm Application: ${job.company ? job.company.name : ''}`,
      message: `Are you sure you want to apply for "${job.title}" with your verified CGPA (${student.cgpa}) and resume?`,
      confirmText: 'Submit Application',
      confirmStyle: 'primary',
      onConfirm: () => {
        const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
        const app = window.DB.insert('applications', {
          job_id: jobId,
          student_id: student.id,
          applied_at: now,
          status: 'Applied',
          timeline: [
            { stage: 'Applied', date: now.substring(0, 16), notes: 'Application submitted successfully via PlacePro.' }
          ],
          notes: 'Candidate meets all mandatory eligibility criteria.'
        });

        // Add Notification for Admin
        window.DB.addNotification({
          recipient_type: 'admin',
          recipient_id: 'adm_1',
          title: 'New Job Application',
          message: `${student.name} (${student.usn}) applied for ${job.title} at ${job.company ? job.company.name : 'Company'}.`,
          type: 'application',
          link: '#applications'
        });

        // Add Notification for Student
        window.DB.addNotification({
          recipient_type: 'student',
          recipient_id: student.id,
          title: 'Application Submitted',
          message: `Your application for ${job.title} has been forwarded to ${job.company ? job.company.name : 'recruiter'}.`,
          type: 'application',
          link: '#my-applications'
        });

        window.Auth.refreshCurrentUserData();
        window.UI.showToast('Application submitted successfully! 🎉', 'success');
        window.App.renderCurrentView();
      }
    });
  }

  // ================= 10. MODAL: JOB DETAILS & ELIGIBILITY BREAKDOWN =================
  openJobDetailsModal(jobId) {
    const job = window.DB.getJobFullDetails(jobId);
    const user = window.Auth.currentUser;
    const student = user && user.type === 'student' ? window.DB.getStudentFullProfile(user.id) : null;
    if (!job) return;

    const eligibility = student ? window.EligibilityEngine.check(student, job.eligibility) : null;
    const hasApplied = student ? (student.applications || []).some(a => a.job_id === job.id) : false;

    const modalBody = document.getElementById('job-detail-modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div class="space-y-5 text-slate-800">
        <!-- Header -->
        <div class="flex items-start gap-4 pb-4 border-b border-slate-100">
          <img src="${job.company ? job.company.logo : ''}" alt="${job.company ? job.company.name : ''}" class="w-16 h-16 object-contain p-2 rounded-2xl bg-slate-50 border border-slate-200 flex-shrink-0" />
          <div class="flex-1 min-w-0">
            <span class="text-xs font-semibold text-slate-500">${job.company ? job.company.name : ''} • ${job.company ? job.company.industry : ''}</span>
            <h2 class="text-lg font-bold text-slate-900 leading-tight">${job.title}</h2>
            <div class="mt-2 flex items-center gap-2 flex-wrap">
              <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                💰 ${window.UI.formatSalary(job.salary_lpa, job.stipend_pm)}
              </span>
              <span class="text-xs text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-lg font-medium">📍 ${job.location}</span>
              <span class="text-xs text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-lg font-medium">👥 ${job.vacancies} Openings</span>
            </div>
          </div>
        </div>

        <!-- Role Overview & Responsibilities -->
        <div class="space-y-2 text-xs leading-relaxed text-slate-600">
          <h4 class="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Job Description</h4>
          <p>${job.description}</p>
          <h4 class="font-bold text-slate-800 uppercase tracking-wider text-[11px] pt-2">Key Responsibilities</h4>
          <p>${job.responsibilities}</p>
        </div>

        <!-- Eligibility Criteria & Match Status -->
        ${eligibility ? `
          <div class="p-4 rounded-xl border ${eligibility.isEligible ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'} space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold ${eligibility.isEligible ? 'text-emerald-800' : 'text-rose-800'}">
                ${eligibility.isEligible ? '✓ You Meet All Eligibility Criteria' : '✕ You Do Not Meet Criteria'}
              </span>
              <span class="text-xs font-black ${eligibility.isEligible ? 'text-emerald-700' : 'text-rose-700'}">
                Match: ${eligibility.score}%
              </span>
            </div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              ${eligibility.criteriaResults.map(cr => `
                <div class="flex items-center gap-2 p-2 rounded-lg bg-white/80 border ${cr.passed ? 'border-emerald-100 text-slate-700' : 'border-rose-100 text-rose-700'}">
                  <span class="font-bold ${cr.passed ? 'text-emerald-600' : 'text-rose-600'}">${cr.passed ? '✓' : '✕'}</span>
                  <span class="truncate">${cr.label}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Modal Action Footer -->
        <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button onclick="window.UI.closeModal('modal-job-details')" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition">
            Close
          </button>
          ${student ? (hasApplied ? `
            <button onclick="window.UI.closeModal('modal-job-details'); window.App.navigateTo('my-applications');" class="px-5 py-2.5 bg-indigo-50 text-indigo-700 font-bold rounded-xl text-xs hover:bg-indigo-100 transition">
              View Application Progress
            </button>
          ` : `
            <button 
              onclick="window.UI.closeModal('modal-job-details'); window.StudentController.handleApply('${job.id}');"
              ${eligibility && !eligibility.isEligible ? 'disabled' : ''}
              class="px-5 py-2.5 rounded-xl text-xs font-bold text-white transition ${
                eligibility && eligibility.isEligible ? 'bg-indigo-600 hover:bg-indigo-700 shadow-md' : 'bg-slate-300 cursor-not-allowed opacity-70'
              }">
              ${eligibility && eligibility.isEligible ? 'Apply For This Position' : 'Ineligible to Apply'}
            </button>
          `) : ''}
        </div>
      </div>
    `;

    window.UI.openModal('modal-job-details');
  }
}

// Global Export
window.StudentController = new StudentController();
