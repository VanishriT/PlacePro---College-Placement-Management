/**
 * PlacePro – College Placement Management System
 * UI Utilities, Modals, Toasts, Charts, and Component Renderers
 */

class UIManager {
  constructor() {
    this.activeCharts = {};
    this.countdownIntervals = [];
  }

  // ================= TOAST NOTIFICATIONS =================
  showToast(message, type = 'info', title = '') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `flex items-start gap-3 p-4 rounded-xl shadow-lg border text-sm transition-all duration-300 transform translate-y-2 opacity-0 max-w-sm pointer-events-auto ${
      type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
      type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-900' :
      type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900' :
      'bg-indigo-50 border-indigo-200 text-indigo-900'
    }`;

    const iconSvg = 
      type === 'success' ? `<svg class="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>` :
      type === 'error' ? `<svg class="w-5 h-5 text-rose-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>` :
      type === 'warning' ? `<svg class="w-5 h-5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>` :
      `<svg class="w-5 h-5 text-indigo-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;

    toast.innerHTML = `
      ${iconSvg}
      <div class="flex-1">
        ${title ? `<h4 class="font-bold text-xs uppercase tracking-wider mb-0.5 opacity-90">${title}</h4>` : ''}
        <p class="font-medium">${message}</p>
      </div>
      <button class="text-slate-400 hover:text-slate-700 transition" onclick="this.parentElement.remove()">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    `;

    container.appendChild(toast);

    // Animate In
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    // Auto remove
    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-2', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  // ================= MODAL MANAGER =================
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  confirmDialog({ title, message, confirmText = 'Confirm', confirmStyle = 'danger', onConfirm }) {
    const modal = document.getElementById('modal-confirm');
    if (!modal) return;

    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    
    const confirmBtn = document.getElementById('confirm-action-btn');
    confirmBtn.textContent = confirmText;
    confirmBtn.className = `px-5 py-2.5 rounded-xl font-medium text-white shadow-sm transition ${
      confirmStyle === 'danger' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'
    }`;

    // Remove old listeners
    const newBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newBtn, confirmBtn);

    newBtn.addEventListener('click', () => {
      this.closeModal('modal-confirm');
      if (typeof onConfirm === 'function') onConfirm();
    });

    this.openModal('modal-confirm');
  }

  // ================= STATUS BADGES =================
  renderStatusBadge(status) {
    switch (status) {
      case 'Placed':
      case 'Selected':
        return `<span class="badge-pill badge-success"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>${status}</span>`;
      case 'In Process':
      case 'Interview Scheduled':
      case 'Shortlisted':
        return `<span class="badge-pill badge-purple"><span class="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></span>${status}</span>`;
      case 'Under Review':
      case 'Applied':
        return `<span class="badge-pill badge-info"><span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>${status}</span>`;
      case 'Looking':
        return `<span class="badge-pill badge-warning"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>${status}</span>`;
      case 'Rejected':
      case 'Cancelled':
        return `<span class="badge-pill badge-danger"><span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>${status}</span>`;
      default:
        return `<span class="badge-pill badge-neutral">${status || 'Pending'}</span>`;
    }
  }

  renderTierBadge(tier) {
    switch (tier) {
      case 'Super Dream':
        return `<span class="badge-pill bg-purple-100 text-purple-800 border border-purple-200">💎 Super Dream (> 20 LPA)</span>`;
      case 'Dream':
        return `<span class="badge-pill bg-blue-100 text-blue-800 border border-blue-200">🚀 Dream (10-20 LPA)</span>`;
      case 'Core':
        return `<span class="badge-pill bg-emerald-100 text-emerald-800 border border-emerald-200">⚙️ Core Engineering</span>`;
      default:
        return `<span class="badge-pill bg-slate-100 text-slate-700 border border-slate-200">🏢 Standard</span>`;
    }
  }

  // ================= CIRCULAR PROGRESS INDICATOR =================
  renderCircularProgress(percentage, size = 110, strokeWidth = 8, id = 'progress-circle') {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return `
      <div class="relative inline-flex items-center justify-center" style="width: ${size}px; height: ${size}px;">
        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 ${size} ${size}">
          <circle
            cx="${size / 2}"
            cy="${size / 2}"
            r="${radius}"
            stroke="#e2e8f0"
            stroke-width="${strokeWidth}"
            fill="transparent"
          />
          <circle
            id="${id}"
            class="progress-ring-circle"
            cx="${size / 2}"
            cy="${size / 2}"
            r="${radius}"
            stroke="url(#progress-gradient)"
            stroke-width="${strokeWidth}"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${strokeDashoffset}"
            stroke-linecap="round"
            fill="transparent"
          />
          <defs>
            <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#4f46e5" />
              <stop offset="100%" stop-color="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
        <div class="absolute flex flex-col items-center justify-center text-center">
          <span class="text-2xl font-black text-slate-800 tracking-tight">${percentage}%</span>
          <span class="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Ready</span>
        </div>
      </div>
    `;
  }

  // ================= COUNTDOWN TIMER =================
  startCountdown(targetDateTime, elementId) {
    const target = new Date(targetDateTime).getTime();

    const updateTimer = () => {
      const el = document.getElementById(elementId);
      if (!el) return;

      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        el.innerHTML = `<span class="text-rose-600 font-bold animate-pulse">Happening Now / Expired</span>`;
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      el.innerHTML = `
        <div class="flex items-center gap-1 font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100">
          <svg class="w-3.5 h-3.5 text-indigo-600 animate-spin" style="animation-duration: 4s;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          ${days > 0 ? `<span>${days}d</span>:` : ''}
          <span>${String(hours).padStart(2, '0')}h</span>:
          <span>${String(minutes).padStart(2, '0')}m</span>:
          <span class="text-indigo-900">${String(seconds).padStart(2, '0')}s</span>
        </div>
      `;
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    this.countdownIntervals.push(interval);
    return interval;
  }

  clearAllCountdowns() {
    this.countdownIntervals.forEach(clearInterval);
    this.countdownIntervals = [];
  }

  // ================= CURRENCY & DATE FORMATTERS =================
  formatSalary(lpa, stipend) {
    if (lpa && lpa > 0) {
      return `₹${lpa.toFixed(1)} LPA`;
    } else if (stipend && stipend > 0) {
      return `₹${(stipend).toLocaleString('en-IN')}/month`;
    }
    return 'Best in Industry';
  }

  formatDate(dateString) {
    if (!dateString) return 'TBA';
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  formatDateTime(dateTimeString) {
    if (!dateTimeString) return 'TBA';
    const d = new Date(dateTimeString);
    if (isNaN(d.getTime())) return dateTimeString;
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  // ================= NOTIFICATION DRAWER =================
  renderNotificationsList() {
    const listEl = document.getElementById('notifications-list');
    const badgeEl = document.getElementById('navbar-notif-badge');
    if (!listEl) return;

    const notifs = window.DB.getAll('notifications');
    const user = window.Auth.currentUser;

    const relevantNotifs = notifs.filter(n => 
      n.recipient_type === 'all' || 
      (user && n.recipient_type === user.type && (n.recipient_id === 'all' || n.recipient_id === user.id))
    );

    const unreadCount = relevantNotifs.filter(n => !n.is_read).length;
    if (badgeEl) {
      if (unreadCount > 0) {
        badgeEl.textContent = unreadCount > 9 ? '9+' : unreadCount;
        badgeEl.classList.remove('hidden');
      } else {
        badgeEl.classList.add('hidden');
      }
    }

    if (relevantNotifs.length === 0) {
      listEl.innerHTML = `
        <div class="py-12 text-center text-slate-400">
          <svg class="w-12 h-12 mx-auto mb-3 opacity-40 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
          <p class="font-medium text-sm text-slate-600">No notifications right now</p>
          <p class="text-xs text-slate-400 mt-1">You're all caught up with drives and alerts!</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = relevantNotifs.map(n => `
      <div class="p-4 rounded-xl transition border ${n.is_read ? 'bg-white border-slate-100 text-slate-600' : 'bg-indigo-50/50 border-indigo-100 text-slate-900'} hover:bg-slate-50 flex items-start gap-3">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
          n.type === 'offer' ? 'bg-emerald-100 text-emerald-700' :
          n.type === 'interview' ? 'bg-purple-100 text-purple-700' :
          n.type === 'application' ? 'bg-blue-100 text-blue-700' :
          'bg-indigo-100 text-indigo-700'
        }">
          ${
            n.type === 'offer' ? '🎉' :
            n.type === 'interview' ? '📅' :
            n.type === 'application' ? '📄' : '📢'
          }
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2 mb-1">
            <h4 class="text-sm font-semibold truncate ${n.is_read ? 'text-slate-700' : 'text-indigo-950'}">${n.title}</h4>
            <span class="text-[11px] text-slate-400 whitespace-nowrap">${n.created_at.substring(0, 16)}</span>
          </div>
          <p class="text-xs text-slate-500 leading-relaxed">${n.message}</p>
        </div>
      </div>
    `).join('');
  }

  markAllNotificationsRead() {
    const notifs = window.DB.getAll('notifications');
    notifs.forEach(n => {
      window.DB.update('notifications', n.id, { is_read: true });
    });
    this.renderNotificationsList();
    this.showToast('All notifications marked as read', 'success');
  }

  // ================= CHART.JS ANALYTICS ENGINE =================
  renderAdminCharts() {
    if (typeof Chart === 'undefined') {
      console.warn('Chart.js not loaded yet');
      return;
    }

    const stats = window.DB.getPlacementStats();

    // Destroy existing instances if any
    Object.keys(this.activeCharts).forEach(key => {
      if (this.activeCharts[key]) {
        this.activeCharts[key].destroy();
        delete this.activeCharts[key];
      }
    });

    // 1. Department Placement Donut Chart
    const deptCanvas = document.getElementById('chart-dept-placements');
    if (deptCanvas) {
      const labels = Object.keys(stats.deptPlacements);
      const placedData = labels.map(l => stats.deptPlacements[l].placed);
      const totalData = labels.map(l => stats.deptPlacements[l].total);

      this.activeCharts.dept = new Chart(deptCanvas, {
        type: 'doughnut',
        data: {
          labels: labels,
          datasets: [{
            data: placedData,
            backgroundColor: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { family: 'Plus Jakarta Sans', size: 11 } } },
            tooltip: {
              callbacks: {
                label: (ctx) => ` Placed: ${ctx.raw} / ${totalData[ctx.dataIndex]} students`
              }
            }
          },
          cutout: '68%'
        }
      });
    }

    // 2. Package Distribution Bar Chart
    const pkgCanvas = document.getElementById('chart-package-dist');
    if (pkgCanvas) {
      const labels = Object.keys(stats.packageDistribution);
      const data = Object.values(stats.packageDistribution);

      this.activeCharts.pkg = new Chart(pkgCanvas, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Students Placed',
            data: data,
            backgroundColor: ['#8b5cf6', '#4f46e5', '#06b6d4', '#94a3b8'],
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    // 3. Application Pipeline Breakdown
    const funnelCanvas = document.getElementById('chart-application-funnel');
    if (funnelCanvas) {
      const labels = Object.keys(stats.applicationStatusCounts);
      const data = Object.values(stats.applicationStatusCounts);

      this.activeCharts.funnel = new Chart(funnelCanvas, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: ['#64748b', '#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#f43f5e'],
            borderRadius: 6
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { beginAtZero: true, ticks: { stepSize: 1 } },
            y: { grid: { display: false } }
          }
        }
      });
    }

    // 4. Company Offers Breakdown
    const compCanvas = document.getElementById('chart-company-offers');
    if (compCanvas) {
      const labels = Object.keys(stats.companyOffers).length > 0 ? Object.keys(stats.companyOffers) : ['Google India', 'Microsoft IDC', 'Morgan Stanley'];
      const data = Object.keys(stats.companyOffers).length > 0 ? Object.values(stats.companyOffers) : [1, 1, 1];

      this.activeCharts.comp = new Chart(compCanvas, {
        type: 'polarArea',
        data: {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: ['rgba(79, 70, 229, 0.7)', 'rgba(6, 182, 212, 0.7)', 'rgba(16, 185, 129, 0.7)', 'rgba(245, 158, 11, 0.7)']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } }
          }
        }
      });
    }
  }
}

// Global Export
window.UI = new UIManager();
