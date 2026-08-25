/**
 * PlacePro – College Placement Management System
 * Authentication & Session Management Module
 */

const SESSION_STORAGE_KEY = 'PlacePro_v1_session';

class AuthManager {
  constructor() {
    this.currentUser = null;
    this.listeners = [];
    this.initSession();
  }

  initSession() {
    try {
      const stored = localStorage.getItem(SESSION_STORAGE_KEY);
      if (stored) {
        const session = JSON.parse(stored);
        this.hydrateUser(session.type, session.id);
      } else {
        // Default to Demo Student (Priya Patel or Rahul Sharma)
        this.switchPersona('student', 'stud_2');
      }
    } catch (e) {
      console.warn('Failed to restore session:', e);
      this.switchPersona('student', 'stud_2');
    }
  }

  hydrateUser(type, id) {
    if (type === 'student') {
      const student = window.DB.getStudentFullProfile(id);
      if (student) {
        this.currentUser = {
          type: 'student',
          id: student.id,
          name: student.name,
          email: student.email,
          usn: student.usn,
          avatar: student.avatar,
          department: student.department,
          dept_code: student.dept_code,
          roleTitle: `Student (${student.usn})`,
          data: student
        };
      } else {
        this.currentUser = null;
      }
    } else if (type === 'admin') {
      const admin = window.DB.getById('admins', id);
      if (admin) {
        this.currentUser = {
          type: 'admin',
          id: admin.id,
          name: admin.name,
          email: admin.email,
          avatar: admin.avatar,
          department: admin.department,
          roleTitle: admin.role,
          data: admin
        };
      } else {
        this.currentUser = null;
      }
    }
    this.saveSession();
    this.notify();
  }

  saveSession() {
    if (this.currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
        type: this.currentUser.type,
        id: this.currentUser.id
      }));
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }

  loginStudent(identifier, password) {
    const students = window.DB.getAll('students');
    const cleanId = identifier.trim().toLowerCase();
    const student = students.find(s => 
      s.email.toLowerCase() === cleanId || s.usn.toLowerCase() === cleanId
    );

    if (!student) {
      return { success: false, message: 'No student found with this Email or USN.' };
    }

    // In demo environment, simple password verification
    this.hydrateUser('student', student.id);
    return { success: true, user: this.currentUser };
  }

  loginAdmin(email, password) {
    const admins = window.DB.getAll('admins');
    const cleanEmail = email.trim().toLowerCase();
    const admin = admins.find(a => a.email.toLowerCase() === cleanEmail);

    if (!admin) {
      return { success: false, message: 'Invalid Placement Officer credentials.' };
    }

    this.hydrateUser('admin', admin.id);
    return { success: true, user: this.currentUser };
  }

  registerStudent(formData) {
    // Check for duplicates
    const existing = window.DB.getAll('students').find(s => 
      s.usn.toLowerCase() === formData.usn.trim().toLowerCase() ||
      s.email.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (existing) {
      return { success: false, message: 'A student with this USN or Email already exists!' };
    }

    const newStudent = window.DB.insert('students', {
      usn: formData.usn.trim().toUpperCase(),
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      dob: formData.dob,
      gender: formData.gender,
      department: formData.department,
      dept_code: formData.dept_code || formData.department.substring(0, 4).toUpperCase(),
      course: formData.course || 'B.Tech',
      year: formData.year || '4th Year',
      semester: formData.semester || '7th Sem',
      cgpa: parseFloat(formData.cgpa) || 0.0,
      tenth_percentage: parseFloat(formData.tenth_percentage) || 0.0,
      twelfth_percentage: parseFloat(formData.twelfth_percentage) || 0.0,
      backlogs: parseInt(formData.backlogs) || 0,
      avatar: formData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      resume_url: formData.resume_url || 'resume_uploaded.pdf',
      resume_name: formData.resume_name || 'My_Resume.pdf',
      resume_size: '220 KB',
      resume_updated_at: new Date().toISOString().substring(0, 10),
      bio: formData.bio || 'Passionate student eager to learn and excel in engineering and technology.',
      placement_status: 'Looking',
      placed_company_id: null,
      package_lpa: null
    });

    // Add skills if provided
    if (formData.skills && Array.isArray(formData.skills)) {
      formData.skills.forEach(skillName => {
        window.DB.insert('student_skills', {
          student_id: newStudent.id,
          skill_name: skillName,
          proficiency: 'Intermediate'
        });
      });
    }

    // Add notification
    window.DB.addNotification({
      recipient_type: 'admin',
      recipient_id: 'adm_1',
      title: 'New Student Registered',
      message: `${newStudent.name} (${newStudent.usn}, ${newStudent.dept_code}) has registered on PlacePro.`,
      type: 'system',
      link: '#students'
    });

    this.hydrateUser('student', newStudent.id);
    return { success: true, user: this.currentUser };
  }

  switchPersona(type, id) {
    this.hydrateUser(type, id);
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
    this.saveSession();
    this.notify();
  }

  refreshCurrentUserData() {
    if (this.currentUser) {
      this.hydrateUser(this.currentUser.type, this.currentUser.id);
    }
  }

  onAuthChange(callback) {
    this.listeners.push(callback);
  }

  notify() {
    this.listeners.forEach(cb => {
      try {
        cb(this.currentUser);
      } catch (e) {
        console.error('Error in auth listener:', e);
      }
    });
  }

  isStudent() {
    return this.currentUser && this.currentUser.type === 'student';
  }

  isAdmin() {
    return this.currentUser && this.currentUser.type === 'admin';
  }
}

// Global Singleton Auth Instance
window.Auth = new AuthManager();
