/* ==========================================================================
   GLA EDU — Student Portal Demo
   Zero external frameworks | LocalStorage persistence
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'GLA_edu_student_demo_v3';
  const TODAY_ISO = '2026-12-01';

  /* ------------------------------------------------------------------------
     SAMPLE DATA (15 Students, 5 Degree Programmes and Attendance Records)
  ------------------------------------------------------------------------ */
  function createSeedState() {
    const students = [
      { uid: 's1', studentId: 'GLA-2026-101', name: 'Aman Sharma', email: 'aman.sharma@gla.ac.in', department: 'Computer Science', semester: 'Sem 3', gpa: 3.45, attendancePct: 88, status: 'Active' },
      { uid: 's2', studentId: 'GLA-2026-102', name: 'Abhiudai Singh', email: 'abhiudai.singh@gla.ac.in', department: 'Computer Science', semester: 'Sem 3', gpa: 3.62, attendancePct: 92, status: 'Active' },
      { uid: 's3', studentId: 'GLA-2026-103', name: 'Aryan Gupta', email: 'aryan.gupta@gla.ac.in', department: 'Information Technology', semester: 'Sem 4', gpa: 3.28, attendancePct: 85, status: 'Active' },
      { uid: 's4', studentId: 'GLA-2026-104', name: 'Somesh Kumar', email: 'somesh.kumar@gla.ac.in', department: 'Computer Science', semester: 'Sem 3', gpa: 3.51, attendancePct: 90, status: 'Active' },
      { uid: 's5', studentId: 'GLA-2026-105', name: 'Deepanshu Bhati', email: 'deepanshu.bhati@gla.ac.in', department: 'Computer Science', semester: 'Sem 3', gpa: 3.70, attendancePct: 95, status: 'Active' },
      { uid: 's6', studentId: 'GLA-2026-106', name: 'Vansh Kaushik', email: 'vansh.kaushik@gla.ac.in', department: 'Information Technology', semester: 'Sem 4', gpa: 3.38, attendancePct: 87, status: 'Active' },
      { uid: 's7', studentId: 'GLA-2026-107', name: 'Aditya Sirohi', email: 'aditya.sirohi@gla.ac.in', department: 'Computer Science', semester: 'Sem 3', gpa: 3.55, attendancePct: 91, status: 'Active' },
      { uid: 's8', studentId: 'GLA-2026-108', name: 'Harsh Vardhan', email: 'harsh.vardhan@gla.ac.in', department: 'Management', semester: 'Sem 2', gpa: 3.21, attendancePct: 82, status: 'Active' },
      { uid: 's9', studentId: 'GLA-2026-109', name: 'Yash Raj', email: 'yash.raj@gla.ac.in', department: 'Electronics & Communication Engineering', semester: 'Sem 4', gpa: 3.44, attendancePct: 89, status: 'Active' },
      { uid: 's10', studentId: 'GLA-2026-110', name: 'Anshul Verma', email: 'anshul.verma@gla.ac.in', department: 'Computer Science', semester: 'Sem 3', gpa: 3.60, attendancePct: 94, status: 'Active' },
      { uid: 's11', studentId: 'GLA-2026-111', name: 'Rohan Sharma', email: 'rohan.sharma@gla.ac.in', department: 'Management', semester: 'Sem 4', gpa: 3.32, attendancePct: 86, status: 'Active' },
      { uid: 's12', studentId: 'GLA-2026-112', name: 'Pratham Agarwal', email: 'pratham.agarwal@gla.ac.in', department: 'Information Technology', semester: 'Sem 2', gpa: 3.48, attendancePct: 90, status: 'Active' },
      { uid: 's13', studentId: 'GLA-2026-113', name: 'Kartik Chauhan', email: 'kartik.chauhan@gla.ac.in', department: 'Computer Science', semester: 'Sem 3', gpa: 3.57, attendancePct: 93, status: 'Active' },
      { uid: 's14', studentId: 'GLA-2026-114', name: 'Saksham Mishra', email: 'saksham.mishra@gla.ac.in', department: 'Electronics & Communication Engineering', semester: 'Sem 4', gpa: 3.26, attendancePct: 84, status: 'Active' },
      { uid: 's15', studentId: 'GLA-2026-115', name: 'Aarav Singh', email: 'aarav.singh@gla.ac.in', department: 'Computer Science', semester: 'Sem 2', gpa: 3.66, attendancePct: 96, status: 'Active' }
    ];

    const courses = [
      {
        id: 'c1',
        code: 'GLA-BTECH-CSE',
        title: 'B.Tech – Computer Science & Engineering',
        department: 'Computer Science & Engineering',
        instructor: 'Department of Computer Science',
        credits: 4,
        schedule: 'Duration: 4 Years • Semester 3',
        roster: [
          { studentUid: 's1', score: 86 },
          { studentUid: 's2', score: 91 },
          { studentUid: 's4', score: 82 },
          { studentUid: 's5', score: 94 },
          { studentUid: 's7', score: 88 },
          { studentUid: 's10', score: 89 },
          { studentUid: 's13', score: 92 },
          { studentUid: 's15', score: 90 }
        ]
      },
      {
        id: 'c2',
        code: 'GLA-BTECH-IT',
        title: 'B.Tech – Information Technology',
        department: 'Information Technology',
        instructor: 'Department of Information Technology',
        credits: 4,
        schedule: 'Duration: 4 Years • Semester 4',
        roster: [
          { studentUid: 's3', score: 84 },
          { studentUid: 's6', score: 87 },
          { studentUid: 's12', score: 90 }
        ]
      },
      {
        id: 'c3',
        code: 'GLA-BTECH-ECE',
        title: 'B.Tech – Electronics & Communication Engineering',
        department: 'Electronics & Communication Engineering',
        instructor: 'Department of Electronics & Communication',
        credits: 4,
        schedule: 'Duration: 4 Years • Semester 4',
        roster: [
          { studentUid: 's9', score: 85 },
          { studentUid: 's14', score: 88 }
        ]
      },
      {
        id: 'c4',
        code: 'GLA-BBA',
        title: 'BBA – Bachelor of Business Administration',
        department: 'Management',
        instructor: 'Department of Management',
        credits: 3,
        schedule: 'Duration: 3 Years • Semester 2',
        roster: [
          { studentUid: 's8', score: 83 }
        ]
      },
      {
        id: 'c5',
        code: 'GLA-MBA',
        title: 'MBA – Master of Business Administration',
        department: 'Management',
        instructor: 'Department of Management',
        credits: 3,
        schedule: 'Duration: 2 Years • Semester 3',
        roster: [
          { studentUid: 's11', score: 89 }
        ]
      }
    ];

    // Seed 5 recent days of attendance records per enrolled student per course
    const dates = ['2026-11-25', '2026-11-26', '2026-11-27', '2026-11-30', '2026-12-01'];
    const attendanceLogs = {};

    dates.forEach((date, dIdx) => {
      courses.forEach((course) => {
        const key = `${date}__${course.id}`;
        attendanceLogs[key] = {};
        course.roster.forEach((entry, rIdx) => {
          let status = 'Present';
          if (entry.studentUid === 's5' && (dIdx === 1 || dIdx === 3)) status = 'Absent';
          else if (entry.studentUid === 's12' && dIdx === 2) status = 'Absent';
          else if (entry.studentUid === 's12' && dIdx === 4) status = 'Late';
          else if ((dIdx + rIdx) % 9 === 0 && entry.studentUid !== 's7') status = 'Late';
          attendanceLogs[key][entry.studentUid] = status;
        });
      });
    });

    const state = {
      students,
      courses,
      attendanceLogs
    };

    recalculateAllAttendance(state);
    recalculateAllGpasFromCourses(state);
    return state;
  }

  /* ------------------------------------------------------------------------
     GRADE & ATTENDANCE CALCULATION HELPERS
  ------------------------------------------------------------------------ */
  function numericToLetter(score) {
    const n = Number(score);
    if (n >= 93) return 'A';
    if (n >= 90) return 'A-';
    if (n >= 87) return 'B+';
    if (n >= 83) return 'B';
    if (n >= 80) return 'B-';
    if (n >= 77) return 'C+';
    if (n >= 73) return 'C';
    if (n >= 70) return 'C-';
    if (n >= 60) return 'D';
    return 'F';
  }

  function numericToGpaPoints(score) {
    const n = Number(score);
    if (n >= 93) return 4.0;
    if (n >= 90) return 3.7;
    if (n >= 87) return 3.3;
    if (n >= 83) return 3.0;
    if (n >= 80) return 2.7;
    if (n >= 77) return 2.3;
    if (n >= 73) return 2.0;
    if (n >= 70) return 1.7;
    if (n >= 60) return 1.0;
    return 0.0;
  }

  function recalculateStudentGpa(stateObj, studentUid) {
    const student = stateObj.students.find((s) => s.uid === studentUid);
    if (!student) return;

    let weightedSum = 0;
    let totalCredits = 0;

    stateObj.courses.forEach((course) => {
      const entry = course.roster.find((r) => r.studentUid === studentUid);
      if (entry && typeof entry.score === 'number' && !Number.isNaN(entry.score)) {
        weightedSum += numericToGpaPoints(entry.score) * course.credits;
        totalCredits += course.credits;
      }
    });

    if (totalCredits > 0) {
      student.gpa = Number((weightedSum / totalCredits).toFixed(2));
    }
  }

  function recalculateAllGpasFromCourses(stateObj) {
    stateObj.students.forEach((s) => recalculateStudentGpa(stateObj, s.uid));
  }

  function recalculateStudentAttendance(stateObj, studentUid) {
    const student = stateObj.students.find((s) => s.uid === studentUid);
    if (!student) return;

    let points = 0;
    let total = 0;

    Object.values(stateObj.attendanceLogs).forEach((sessionMap) => {
      const status = sessionMap[studentUid];
      if (status) {
        total += 1;
        if (status === 'Present') points += 1;
        else if (status === 'Late') points += 0.75;
      }
    });

    if (total > 0) {
      student.attendancePct = Math.round((points / total) * 100);
    }
  }

  function recalculateAllAttendance(stateObj) {
    stateObj.students.forEach((s) => recalculateStudentAttendance(stateObj, s.uid));
  }

  /* ------------------------------------------------------------------------
     STATE PERSISTENCE
  ------------------------------------------------------------------------ */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        saveState(seed);
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.students) || !Array.isArray(parsed.courses)) {
        const seed = createSeedState();
        saveState(seed);
        return seed;
      }
      return parsed;
    } catch {
      return createSeedState();
    }
  }

  function saveState(nextState) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  let appState = loadState();
  let currentView = 'overview';
  let activeCourseModalId = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     UTILITY HELPERS
  ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name) {
    const parts = String(name).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function showToast(message) {
    const banner = document.getElementById('toastBanner');
    if (!banner) return;
    banner.textContent = message;
    banner.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      banner.hidden = true;
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     SPA NAVIGATION
  ------------------------------------------------------------------------ */
  const VALID_VIEWS = new Set(['overview', 'students', 'courses', 'attendance', 'analytics']);

  function switchView(viewName, updateHash = true) {
    const target = VALID_VIEWS.has(viewName) ? viewName : 'overview';
    currentView = target;

    document.querySelectorAll('.app-view').forEach((section) => {
      const isMatch = section.id === `view-${target}`;
      section.hidden = !isMatch;
      section.classList.toggle('is-active', isMatch);
    });

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.nav === target);
    });

    // Update top-right portal button context
    const portalBtn = document.getElementById('headerPortalBtn');
    if (portalBtn) {
      const labelSpan = portalBtn.querySelector('span');
      if (target === 'overview') {
        labelSpan.textContent = 'Open Portal';
        portalBtn.dataset.nav = 'students';
      } else {
        labelSpan.textContent = 'Back to Overview';
        portalBtn.dataset.nav = 'overview';
      }
    }

    // Close mobile drawer if open
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    }

    if (updateHash) {
      history.replaceState(null, '', `#${target}`);
    }

    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCurrentView() {
    if (currentView === 'students') renderStudentDirectory();
    else if (currentView === 'attendance') renderAttendanceView();
    else if (currentView === 'courses') renderCoursesView();
    else if (currentView === 'analytics') renderAnalyticsView();
  }

  /* ------------------------------------------------------------------------
     VIEW 2: STUDENT DIRECTORY (FULL CRUD)
  ------------------------------------------------------------------------ */
  function renderStudentDirectory() {
    const searchVal = (document.getElementById('studentSearchInput')?.value || '').trim().toLowerCase();
    const deptVal = document.getElementById('deptFilterSelect')?.value || 'All';
    const statusVal = document.getElementById('statusFilterSelect')?.value || 'All';

    const filtered = appState.students.filter((student) => {
      const matchesSearch =
        !searchVal ||
        student.name.toLowerCase().includes(searchVal) ||
        student.studentId.toLowerCase().includes(searchVal) ||
        student.email.toLowerCase().includes(searchVal);
      const matchesDept = deptVal === 'All' || student.department === deptVal;
      const matchesStatus = statusVal === 'All' || student.status === statusVal;
      return matchesSearch && matchesDept && matchesStatus;
    });

    const countPill = document.getElementById('directoryCountPill');
    if (countPill) {
      countPill.textContent = `${filtered.length} ${filtered.length === 1 ? 'Student' : 'Students'}`;
    }

    const tbody = document.getElementById('studentTableBody');
    const emptyState = document.getElementById('studentEmptyState');
    if (!tbody || !emptyState) return;

    if (filtered.length === 0) {
      tbody.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    tbody.innerHTML = filtered
      .map((student) => {
        const statusClass =
          student.status === 'Active'
            ? 'status-active'
            : student.status === 'Probation'
            ? 'status-probation'
            : 'status-graduated';

        return `
          <tr>
            <td>
              <div class="student-cell">
                <div class="avatar-monochrome">${escapeHtml(getInitials(student.name))}</div>
                <div>
                  <div class="student-name">${escapeHtml(student.name)}</div>
                  <div class="student-email">${escapeHtml(student.email)}</div>
                </div>
              </div>
            </td>
            <td class="mono-id">${escapeHtml(student.studentId)}</td>
            <td>${escapeHtml(student.department)}</td>
            <td>${escapeHtml(student.semester)}</td>
            <td><strong>${Number(student.gpa).toFixed(2)}</strong></td>
            <td>
              <div class="attendance-meter">
                <div class="meter-track">
                  <div class="meter-fill" style="width: ${Math.min(100, Math.max(0, student.attendancePct))}%"></div>
                </div>
                <span>${student.attendancePct}%</span>
              </div>
            </td>
            <td><span class="status-pill ${statusClass}">${escapeHtml(student.status)}</span></td>
            <td class="text-right">
              <div class="table-actions">
                <button type="button" class="action-chip" data-student-action="view" data-uid="${escapeHtml(student.uid)}">View</button>
                <button type="button" class="action-chip" data-student-action="edit" data-uid="${escapeHtml(student.uid)}">Edit</button>
                <button type="button" class="action-chip danger" data-student-action="delete" data-uid="${escapeHtml(student.uid)}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  /* Slide-Over Drawer: Add / Edit / View */
  function openStudentDrawer(mode, uid = null) {
    const backdrop = document.getElementById('studentDrawerBackdrop');
    const eyebrow = document.getElementById('drawerEyebrow');
    const title = document.getElementById('drawerTitle');
    const profileView = document.getElementById('studentProfileView');
    const form = document.getElementById('studentForm');

    if (!backdrop || !profileView || !form) return;

    if (mode === 'view' && uid) {
      const student = appState.students.find((s) => s.uid === uid);
      if (!student) return;

      eyebrow.textContent = 'STUDENT DETAILS';
      title.textContent = student.name;
      form.hidden = true;
      profileView.hidden = false;

      const enrolledCourses = appState.courses
        .map((c) => {
          const entry = c.roster.find((r) => r.studentUid === student.uid);
          return entry ? { course: c, score: entry.score } : null;
        })
        .filter(Boolean);

      const courseHtml =
        enrolledCourses.length > 0
          ? enrolledCourses
              .map(
                ({ course, score }) => `
              <div class="profile-course-item">
                <div>
                  <strong>${escapeHtml(course.code)}</strong> — ${escapeHtml(course.title)}
                </div>
                <span class="letter-badge">${score} (${numericToLetter(score)})</span>
              </div>
            `
              )
              .join('')
          : `<p class="empty-desc">No course added for this student yet.</p>`;

      profileView.innerHTML = `
        <div class="profile-hero-box">
          <div class="profile-avatar-lg">${escapeHtml(getInitials(student.name))}</div>
          <div>
            <div class="student-name" style="font-size: 1.05rem;">${escapeHtml(student.name)}</div>
            <div class="student-email">${escapeHtml(student.email)}</div>
            <div class="mono-id" style="margin-top: 4px;">${escapeHtml(student.studentId)} • ${escapeHtml(student.department)}</div>
          </div>
        </div>

        <div class="profile-stat-grid">
          <div class="profile-stat-box">
            <div class="profile-stat-val">${Number(student.gpa).toFixed(2)}</div>
            <div class="profile-stat-lbl">CGPA</div>
          </div>
          <div class="profile-stat-box">
            <div class="profile-stat-val">${student.attendancePct}%</div>
            <div class="profile-stat-lbl">Attendance Rate</div>
          </div>
          <div class="profile-stat-box">
            <div class="profile-stat-val">${escapeHtml(student.semester)}</div>
            <div class="profile-stat-lbl">${escapeHtml(student.status)}</div>
          </div>
        </div>

        <div>
          <span class="eyebrow-label">ENROLLED COURSES &amp; GRADES</span>
          <div class="profile-course-list">${courseHtml}</div>
        </div>

        <div class="drawer-footer">
          <button type="button" class="btn-pill btn-secondary" id="profileCloseBtn">Close</button>
          <button type="button" class="btn-pill btn-primary" id="profileEditTrigger" data-uid="${escapeHtml(student.uid)}">Edit Record</button>
        </div>
      `;

      document.getElementById('profileCloseBtn')?.addEventListener('click', closeStudentDrawer);
      document.getElementById('profileEditTrigger')?.addEventListener('click', () => {
        openStudentDrawer('edit', student.uid);
      });
    } else {
      profileView.hidden = true;
      form.hidden = false;

      if (mode === 'edit' && uid) {
        const student = appState.students.find((s) => s.uid === uid);
        if (!student) return;

        eyebrow.textContent = 'EDIT STUDENT DETAILS';
        title.textContent = student.name;
        document.getElementById('formStudentUid').value = student.uid;
        document.getElementById('formName').value = student.name;
        document.getElementById('formStudentId').value = student.studentId;
        document.getElementById('formEmail').value = student.email;
        document.getElementById('formDepartment').value = student.department;
        document.getElementById('formSemester').value = student.semester;
        document.getElementById('formGpa').value = Number(student.gpa).toFixed(2);
        document.getElementById('formStatus').value = student.status;
      } else {
        eyebrow.textContent = 'ADD STUDENT';
        title.textContent = 'Add New Student';
        form.reset();
        document.getElementById('formStudentUid').value = '';
        const nextNum = 101 + appState.students.length;
        document.getElementById('formStudentId').value = `GLA-2026-${nextNum}`;
        document.getElementById('formGpa').value = '3.60';
        document.getElementById('formStatus').value = 'Active';
      }
    }

    backdrop.hidden = false;
  }

  function closeStudentDrawer() {
    const backdrop = document.getElementById('studentDrawerBackdrop');
    if (backdrop) backdrop.hidden = true;
  }

  function handleStudentFormSubmit(e) {
    e.preventDefault();
    const uid = document.getElementById('formStudentUid').value.trim();
    const name = document.getElementById('formName').value.trim();
    const studentId = document.getElementById('formStudentId').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const department = document.getElementById('formDepartment').value;
    const semester = document.getElementById('formSemester').value;
    const gpaInput = document.getElementById('formGpa').value.trim();
    const gpa = Number(gpaInput);
    const status = document.getElementById('formStatus').value;

    if (!name || !studentId || !email || !gpaInput) {
      alert('Please fill in all the required fields.');
      return;
    }

    if (Number.isNaN(gpa) || gpa < 0 || gpa > 4) {
      alert('GPA must be between 0 and 4.');
      return;
    }

    // Student ID and email should be unique, even when a record is edited.
    const duplicateStudent = appState.students.find((student) =>
      student.uid !== uid &&
      (student.studentId.toLowerCase() === studentId.toLowerCase() ||
       student.email.toLowerCase() === email.toLowerCase())
    );

    if (duplicateStudent) {
      alert('This Student ID or email is already registered. Please use a different one.');
      return;
    }

    if (uid) {
      const existing = appState.students.find((s) => s.uid === uid);
      if (existing) {
        existing.name = name;
        existing.studentId = studentId;
        existing.email = email;
        existing.department = department;
        existing.semester = semester;
        existing.gpa = Number(gpa.toFixed(2));
        existing.status = status;
        showToast(`Updated record for ${name}`);
      }
    } else {
      const newUid = `s${Date.now()}`;
      appState.students.unshift({
        uid: newUid,
        studentId,
        name,
        email,
        department,
        semester,
        gpa: Number(gpa.toFixed(2)),
        attendancePct: 100,
        status
      });
      showToast(`Added ${name} to directory`);
    }

    saveState(appState);
    closeStudentDrawer();
    renderStudentDirectory();
  }

  function deleteStudent(uid) {
    const student = appState.students.find((s) => s.uid === uid);
    if (!student) return;

    const confirmDelete = window.confirm(`Delete ${student.name}'s record? This will also remove their course and attendance entries.`);
    if (!confirmDelete) return;

    appState.students = appState.students.filter((s) => s.uid !== uid);
    appState.courses.forEach((course) => {
      course.roster = course.roster.filter((r) => r.studentUid !== uid);
    });
    Object.values(appState.attendanceLogs).forEach((sessionMap) => {
      delete sessionMap[uid];
    });

    saveState(appState);
    renderStudentDirectory();
    showToast(`Removed ${student.name} from directory`);
  }

  /* ------------------------------------------------------------------------
     VIEW 3: ATTENDANCE TRACKER
  ------------------------------------------------------------------------ */
  function populateAttendanceCourseOptions() {
    const select = document.getElementById('attendanceCourseSelect');
    if (!select) return;
    const current = select.value;
    select.innerHTML = appState.courses
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.code)} — ${escapeHtml(c.title)}</option>`)
      .join('');
    if (current && appState.courses.some((c) => c.id === current)) {
      select.value = current;
    }
  }

  function renderAttendanceView() {
    const dateInput = document.getElementById('attendanceDateInput');
    const courseSelect = document.getElementById('attendanceCourseSelect');
    const tbody = document.getElementById('attendanceTableBody');
    const summaryStrip = document.getElementById('attendanceSummaryStrip');
    if (!dateInput || !courseSelect || !tbody || !summaryStrip) return;

    if (!dateInput.value) dateInput.value = TODAY_ISO;
    populateAttendanceCourseOptions();

    const date = dateInput.value;
    const courseId = courseSelect.value || appState.courses[0]?.id;
    const course = appState.courses.find((c) => c.id === courseId);
    if (!course) {
      tbody.innerHTML = '';
      return;
    }

    const logKey = `${date}__${course.id}`;
    if (!appState.attendanceLogs[logKey]) {
      appState.attendanceLogs[logKey] = {};
    }
    const sessionLog = appState.attendanceLogs[logKey];

    const enrolledStudents = course.roster
      .map((r) => appState.students.find((s) => s.uid === r.studentUid))
      .filter(Boolean);

    let presentCount = 0;
    let lateCount = 0;
    let absentCount = 0;

    tbody.innerHTML = enrolledStudents
      .map((student) => {
        const currentStatus = sessionLog[student.uid] || 'Present';
        if (!sessionLog[student.uid]) {
          sessionLog[student.uid] = currentStatus;
        }
        if (currentStatus === 'Present') presentCount += 1;
        else if (currentStatus === 'Late') lateCount += 1;
        else absentCount += 1;

        return `
          <tr>
            <td>
              <div class="student-cell">
                <div class="avatar-monochrome">${escapeHtml(getInitials(student.name))}</div>
                <div>
                  <div class="student-name">${escapeHtml(student.name)}</div>
                  <div class="student-email">${escapeHtml(student.email)}</div>
                </div>
              </div>
            </td>
            <td class="mono-id">${escapeHtml(student.studentId)}</td>
            <td>${escapeHtml(student.department)}</td>
            <td>
              <div class="attendance-meter">
                <div class="meter-track">
                  <div class="meter-fill" style="width: ${student.attendancePct}%"></div>
                </div>
                <strong>${student.attendancePct}%</strong>
              </div>
            </td>
            <td class="text-right">
              <div class="att-pill-group" role="group" aria-label="Attendance status for ${escapeHtml(student.name)}">
                <button type="button" class="att-toggle-btn is-present ${currentStatus === 'Present' ? 'is-selected' : ''}" data-att-uid="${escapeHtml(student.uid)}" data-att-status="Present">Present</button>
                <button type="button" class="att-toggle-btn is-late ${currentStatus === 'Late' ? 'is-selected' : ''}" data-att-uid="${escapeHtml(student.uid)}" data-att-status="Late">Late</button>
                <button type="button" class="att-toggle-btn is-absent ${currentStatus === 'Absent' ? 'is-selected' : ''}" data-att-uid="${escapeHtml(student.uid)}" data-att-status="Absent">Absent</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    const total = enrolledStudents.length;
    const rate = total > 0 ? Math.round(((presentCount + lateCount * 0.75) / total) * 100) : 0;

    summaryStrip.innerHTML = `
      <div class="att-stat-chip"><span>Present</span>${presentCount}</div>
      <div class="att-stat-chip"><span>Late</span>${lateCount}</div>
      <div class="att-stat-chip"><span>Absent</span>${absentCount}</div>
      <div class="att-stat-chip"><span>Session Rate</span>${rate}%</div>
    `;
  }

  function setStudentAttendance(studentUid, status) {
    const date = document.getElementById('attendanceDateInput')?.value || TODAY_ISO;
    const courseId = document.getElementById('attendanceCourseSelect')?.value || appState.courses[0]?.id;
    if (!courseId) return;

    const logKey = `${date}__${courseId}`;
    if (!appState.attendanceLogs[logKey]) {
      appState.attendanceLogs[logKey] = {};
    }
    appState.attendanceLogs[logKey][studentUid] = status;

    recalculateStudentAttendance(appState, studentUid);
    saveState(appState);
    renderAttendanceView();
  }

  function markAllPresent() {
    const date = document.getElementById('attendanceDateInput')?.value || TODAY_ISO;
    const courseId = document.getElementById('attendanceCourseSelect')?.value || appState.courses[0]?.id;
    const course = appState.courses.find((c) => c.id === courseId);
    if (!course) return;

    const logKey = `${date}__${course.id}`;
    if (!appState.attendanceLogs[logKey]) appState.attendanceLogs[logKey] = {};

    course.roster.forEach((entry) => {
      appState.attendanceLogs[logKey][entry.studentUid] = 'Present';
      recalculateStudentAttendance(appState, entry.studentUid);
    });

    saveState(appState);
    renderAttendanceView();
    showToast(`Marked all ${course.code} students present`);
  }

  /* ------------------------------------------------------------------------
     VIEW 4: COURSE & GRADE MANAGER
  ------------------------------------------------------------------------ */
  function renderCoursesView() {
    const grid = document.getElementById('coursesGrid');
    const countPill = document.getElementById('coursesCountPill');
    if (!grid) return;

    if (countPill) {
      countPill.textContent = `${appState.courses.length} Active Courses`;
    }

    grid.innerHTML = appState.courses
      .map((course) => {
        const avgScore =
          course.roster.length > 0
            ? Math.round(course.roster.reduce((sum, r) => sum + Number(r.score || 0), 0) / course.roster.length)
            : 0;

        return `
          <article class="course-card" data-course-open="${escapeHtml(course.id)}">
            <div>
              <div class="course-card-top">
                <span class="course-code-pill">${escapeHtml(course.code)}</span>
                <span class="course-credits">${course.credits} Credits</span>
              </div>
              <h3 class="course-title">${escapeHtml(course.title)}</h3>
              <p class="course-instructor">${escapeHtml(course.instructor)} • ${escapeHtml(course.department)}</p>
            </div>
            <div class="course-meta-row">
              <div>
                <div class="course-enrolled-count">${course.roster.length} Enrolled • Avg ${avgScore}%</div>
                <div class="course-schedule">${escapeHtml(course.schedule)}</div>
              </div>
              <span class="module-circle-arrow arrow-dark" aria-hidden="true">
                <svg class="arrow-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </span>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openCourseModal(courseId) {
    activeCourseModalId = courseId;
    const backdrop = document.getElementById('courseModalBackdrop');
    if (!backdrop) return;
    renderCourseModalBody();
    backdrop.hidden = false;
  }

  function closeCourseModal() {
    activeCourseModalId = null;
    const backdrop = document.getElementById('courseModalBackdrop');
    if (backdrop) backdrop.hidden = true;
  }

  function renderCourseModalBody() {
    const course = appState.courses.find((c) => c.id === activeCourseModalId);
    if (!course) return;

    document.getElementById('courseModalCode').textContent = `${course.code} • ${course.department}`;
    document.getElementById('courseModalTitle').textContent = course.title;
    document.getElementById('courseModalMeta').textContent = `${course.instructor} • ${course.schedule} • ${course.credits} Credits`;

    // Populate un-enrolled student dropdown
    const enrolledUids = new Set(course.roster.map((r) => r.studentUid));
    const availableStudents = appState.students.filter((s) => !enrolledUids.has(s.uid));
    const enrollSelect = document.getElementById('enrollStudentSelect');
    if (enrollSelect) {
      enrollSelect.innerHTML =
        availableStudents.length > 0
          ? `<option value="">Select a student to enroll...</option>` +
            availableStudents
              .map((s) => `<option value="${escapeHtml(s.uid)}">${escapeHtml(s.name)} (${escapeHtml(s.studentId)})</option>`)
              .join('')
          : `<option value="">All directory students are enrolled</option>`;
    }

    const rosterBody = document.getElementById('courseRosterBody');
    if (!rosterBody) return;

    if (course.roster.length === 0) {
      rosterBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 28px; color: var(--text-secondary);">No students enrolled in this course yet.</td></tr>`;
      return;
    }

    rosterBody.innerHTML = course.roster
      .map((entry) => {
        const student = appState.students.find((s) => s.uid === entry.studentUid);
        if (!student) return '';
        const letter = numericToLetter(entry.score);
        return `
          <tr>
            <td>
              <div class="student-cell">
                <div class="avatar-monochrome">${escapeHtml(getInitials(student.name))}</div>
                <div>
                  <div class="student-name">${escapeHtml(student.name)}</div>
                  <div class="student-email">GPA: ${Number(student.gpa).toFixed(2)}</div>
                </div>
              </div>
            </td>
            <td class="mono-id">${escapeHtml(student.studentId)}</td>
            <td>
              <input
                type="number"
                class="input-control grade-input-inline"
                min="0"
                max="100"
                value="${entry.score}"
                data-grade-uid="${escapeHtml(student.uid)}"
                aria-label="Numeric grade for ${escapeHtml(student.name)}"
              />
            </td>
            <td><span class="letter-badge" id="letter-${escapeHtml(student.uid)}">${letter}</span></td>
            <td class="text-right">
              <button type="button" class="action-chip danger" data-remove-uid="${escapeHtml(student.uid)}">Remove</button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function updateCourseGrade(studentUid, rawScore) {
    const course = appState.courses.find((c) => c.id === activeCourseModalId);
    if (!course) return;
    const score = Math.min(100, Math.max(0, Math.round(Number(rawScore) || 0)));
    const entry = course.roster.find((r) => r.studentUid === studentUid);
    if (!entry) return;

    entry.score = score;
    recalculateStudentGpa(appState, studentUid);
    saveState(appState);

    const badge = document.getElementById(`letter-${studentUid}`);
    if (badge) badge.textContent = numericToLetter(score);

    // Refresh GPA label in modal row without destroying input focus
    const student = appState.students.find((s) => s.uid === studentUid);
    if (student && badge) {
      const row = badge.closest('tr');
      const gpaEl = row?.querySelector('.student-email');
      if (gpaEl) gpaEl.textContent = `GPA: ${Number(student.gpa).toFixed(2)}`;
    }

    renderCoursesView();
  }

  function enrollSelectedStudent() {
    const course = appState.courses.find((c) => c.id === activeCourseModalId);
    const select = document.getElementById('enrollStudentSelect');
    const studentUid = select?.value;
    if (!course || !studentUid) return;

    if (!course.roster.some((r) => r.studentUid === studentUid)) {
      course.roster.push({ studentUid, score: 88 });
      recalculateStudentGpa(appState, studentUid);
      saveState(appState);
      renderCourseModalBody();
      renderCoursesView();
      const student = appState.students.find((s) => s.uid === studentUid);
      showToast(`Enrolled ${student?.name || 'student'} in ${course.code}`);
    }
  }

  function removeStudentFromCourse(studentUid) {
    const course = appState.courses.find((c) => c.id === activeCourseModalId);
    if (!course) return;
    course.roster = course.roster.filter((r) => r.studentUid !== studentUid);
    recalculateStudentGpa(appState, studentUid);
    saveState(appState);
    renderCourseModalBody();
    renderCoursesView();
    showToast(`Removed student from ${course.code}`);
  }

  /* ------------------------------------------------------------------------
     VIEW 5: STUDENT REPORTS
  ------------------------------------------------------------------------ */
  function renderAnalyticsView() {
    const students = appState.students;
    const totalStudents = students.length;
    const avgGpa =
      totalStudents > 0
        ? (students.reduce((sum, s) => sum + Number(s.gpa || 0), 0) / totalStudents).toFixed(2)
        : '0.00';
    const avgAtt =
      totalStudents > 0
        ? Math.round(students.reduce((sum, s) => sum + Number(s.attendancePct || 0), 0) / totalStudents)
        : 0;
    const totalEnrollments = appState.courses.reduce((sum, c) => sum + c.roster.length, 0);

    // Top KPI Grid
    const kpiGrid = document.getElementById('analyticsKpiGrid');
    if (kpiGrid) {
      kpiGrid.innerHTML = `
        <div class="analytics-kpi-card">
          <span class="eyebrow-label">TOTAL COHORT</span>
          <div class="analytics-kpi-value">${totalStudents}</div>
          <div class="analytics-kpi-label">Registered Students</div>
        </div>
        <div class="analytics-kpi-card">
          <span class="eyebrow-label">ACADEMIC INDEX</span>
          <div class="analytics-kpi-value">${avgGpa}</div>
          <div class="analytics-kpi-label">Mean CGPA</div>
        </div>
        <div class="analytics-kpi-card">
          <span class="eyebrow-label">ATTENDANCE AVG</span>
          <div class="analytics-kpi-value">${avgAtt}%</div>
          <div class="analytics-kpi-label">Across All Sessions</div>
        </div>
        <div class="analytics-kpi-card">
          <span class="eyebrow-label">COURSE SEATS</span>
          <div class="analytics-kpi-value">${totalEnrollments}</div>
          <div class="analytics-kpi-label">Active Course Enrollments</div>
        </div>
      `;
    }

    // 1. Department Bar Chart
    const deptCounts = {};
    students.forEach((s) => {
      deptCounts[s.department] = (deptCounts[s.department] || 0) + 1;
    });
    const deptEntries = Object.entries(deptCounts).sort((a, b) => b[1] - a[1]);
    const maxDept = Math.max(1, ...deptEntries.map(([, c]) => c));

    const deptChart = document.getElementById('deptBarChart');
    if (deptChart) {
      deptChart.innerHTML = `
        <div class="hbar-list">
          ${deptEntries
            .map(([dept, count], idx) => {
              const pct = Math.round((count / maxDept) * 100);
              const shade = idx === 0 ? '#111111' : idx === 1 ? '#2F2F33' : idx === 2 ? '#52525B' : idx === 3 ? '#71717A' : '#A1A1AA';
              return `
                <div class="hbar-item">
                  <div class="hbar-label-row">
                    <span>${escapeHtml(dept)}</span>
                    <span class="hbar-count">${count} (${totalStudents ? Math.round((count / totalStudents) * 100) : 0}%)</span>
                  </div>
                  <div class="hbar-track">
                    <div class="hbar-fill" style="width: ${pct}%; background-color: ${shade};"></div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    // 2. Student Status Chart
    const statusOrder = [
      { label: 'Active', color: '#111111' },
      { label: 'Graduated', color: '#71717A' },
      { label: 'Probation', color: '#D4D4D8' }
    ];
    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    let cumulativeOffset = 0;

    const segmentsSvg = statusOrder
      .map((item) => {
        const count = students.filter((s) => s.status === item.label).length;
        const fraction = totalStudents > 0 ? count / totalStudents : 0;
        const dashLength = fraction * circumference;
        const svgCircle = `
          <circle
            cx="90"
            cy="90"
            r="${radius}"
            fill="transparent"
            stroke="${item.color}"
            stroke-width="20"
            stroke-dasharray="${dashLength} ${circumference}"
            stroke-dashoffset="-${cumulativeOffset}"
            transform="rotate(-90 90 90)"
          />
        `;
        cumulativeOffset += dashLength;
        return svgCircle;
      })
      .join('');

    const donutContainer = document.getElementById('statusDonutChart');
    if (donutContainer) {
      donutContainer.innerHTML = `
        <div class="donut-svg-wrap">
          <svg width="180" height="180" viewBox="0 0 180 180" aria-label="Student status distribution chart">
            <circle cx="90" cy="90" r="${radius}" fill="transparent" stroke="#F1F1F1" stroke-width="20" />
            ${segmentsSvg}
          </svg>
          <div class="donut-center-label">
            <div class="donut-center-num">${totalStudents}</div>
            <div class="donut-center-sub">Students</div>
          </div>
        </div>
        <div class="donut-legend">
          ${statusOrder
            .map((item) => {
              const count = students.filter((s) => s.status === item.label).length;
              const pct = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
              return `
                <div class="legend-row">
                  <div class="legend-left">
                    <span class="legend-swatch" style="background-color: ${item.color};"></span>
                    <span>${item.label}</span>
                  </div>
                  <strong>${count} (${pct}%)</strong>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    // 3. GPA Distribution Vertical Bar Chart
    const gpaBands = [
      { label: '3.50–4.00', count: students.filter((s) => s.gpa >= 3.5).length },
      { label: '3.00–3.49', count: students.filter((s) => s.gpa >= 3.0 && s.gpa < 3.5).length },
      { label: '2.50–2.99', count: students.filter((s) => s.gpa >= 2.5 && s.gpa < 3.0).length },
      { label: '< 2.50', count: students.filter((s) => s.gpa < 2.5).length }
    ];
    const maxBand = Math.max(1, ...gpaBands.map((b) => b.count));

    const gpaChart = document.getElementById('gpaBarChart');
    if (gpaChart) {
      gpaChart.innerHTML = `
        <div class="vbar-chart">
          ${gpaBands
            .map((band, idx) => {
              const heightPct = Math.max(8, Math.round((band.count / maxBand) * 100));
              const shade = idx === 0 ? '#111111' : idx === 1 ? '#3F3F46' : idx === 2 ? '#71717A' : '#A1A1AA';
              return `
                <div class="vbar-col">
                  <span class="vbar-val">${band.count}</span>
                  <div class="vbar-rect" style="height: ${heightPct}%; background-color: ${shade};"></div>
                </div>
              `;
            })
            .join('')}
        </div>
        <div class="vbar-labels">
          ${gpaBands.map((b) => `<div class="vbar-label">${b.label}</div>`).join('')}
        </div>
      `;
    }

    // 4. Weekly Attendance Rates (Derived from recorded dates)
    const dateRateMap = {};
    Object.entries(appState.attendanceLogs).forEach(([key, sessionMap]) => {
      const dateStr = key.split('__')[0];
      if (!dateRateMap[dateStr]) dateRateMap[dateStr] = { pts: 0, total: 0 };
      Object.values(sessionMap).forEach((st) => {
        dateRateMap[dateStr].total += 1;
        if (st === 'Present') dateRateMap[dateStr].pts += 1;
        else if (st === 'Late') dateRateMap[dateStr].pts += 0.75;
      });
    });

    const recentDates = Object.keys(dateRateMap).sort().slice(-5);
    const weeklyChart = document.getElementById('weeklyAttendanceChart');
    if (weeklyChart) {
      weeklyChart.innerHTML = `
        <div class="vbar-chart">
          ${recentDates
            .map((d) => {
              const rec = dateRateMap[d];
              const pct = rec.total > 0 ? Math.round((rec.pts / rec.total) * 100) : 0;
              return `
                <div class="vbar-col">
                  <span class="vbar-val">${pct}%</span>
                  <div class="vbar-rect" style="height: ${Math.max(12, pct)}%;"></div>
                </div>
              `;
            })
            .join('')}
        </div>
        <div class="vbar-labels">
          ${recentDates.map((d) => `<div class="vbar-label">${d.slice(5)}</div>`).join('')}
        </div>
      `;
    }
  }

  function exportStudentsCsv() {
    const headers = ['Student ID', 'Name', 'Email', 'Department', 'Semester', 'GPA', 'Attendance %', 'Status'];
    const rows = appState.students.map((s) =>
      [s.studentId, s.name, s.email, s.department, s.semester, s.gpa, `${s.attendancePct}%`, s.status]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `GLA-edu-students-${TODAY_ISO}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported student directory CSV');
  }

  /* ------------------------------------------------------------------------
     EVENT DELEGATION & INITIALIZATION
  ------------------------------------------------------------------------ */
  function bindEvents() {
    // Global [data-nav] click routing
    document.addEventListener('click', (e) => {
      const navEl = e.target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        const tourBackdrop = document.getElementById('tourModalBackdrop');
        if (tourBackdrop && !tourBackdrop.hidden) tourBackdrop.hidden = true;
        switchView(navEl.dataset.nav);
      }
    });

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');
    mobileMenuBtn?.addEventListener('click', () => {
      if (!mobileNavDrawer) return;
      const isOpen = !mobileNavDrawer.hidden;
      mobileNavDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    // Explore Modules scroll on Overview
    document.getElementById('exploreModulesBtn')?.addEventListener('click', () => {
      document.getElementById('coreModulesSection')?.scrollIntoView({ behavior: 'smooth' });
    });

    // System Tour Modal
    const tourBackdrop = document.getElementById('tourModalBackdrop');
    document.getElementById('openTourBtn')?.addEventListener('click', () => {
      if (tourBackdrop) tourBackdrop.hidden = false;
    });
    document.getElementById('closeTourModalBtn')?.addEventListener('click', () => {
      if (tourBackdrop) tourBackdrop.hidden = true;
    });
    tourBackdrop?.addEventListener('click', (e) => {
      if (e.target === tourBackdrop) tourBackdrop.hidden = true;
    });

    // Student Directory Controls
    document.getElementById('studentSearchInput')?.addEventListener('input', renderStudentDirectory);
    document.getElementById('deptFilterSelect')?.addEventListener('change', renderStudentDirectory);
    document.getElementById('statusFilterSelect')?.addEventListener('change', renderStudentDirectory);
    document.getElementById('addStudentBtn')?.addEventListener('click', () => openStudentDrawer('add'));

    document.getElementById('studentTableBody')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-student-action]');
      if (!btn) return;
      const action = btn.dataset.studentAction;
      const uid = btn.dataset.uid;
      if (action === 'view') openStudentDrawer('view', uid);
      else if (action === 'edit') openStudentDrawer('edit', uid);
      else if (action === 'delete') deleteStudent(uid);
    });

    // Student Drawer Events
    document.getElementById('closeStudentDrawerBtn')?.addEventListener('click', closeStudentDrawer);
    document.getElementById('cancelStudentFormBtn')?.addEventListener('click', closeStudentDrawer);
    document.getElementById('studentDrawerBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'studentDrawerBackdrop') closeStudentDrawer();
    });
    document.getElementById('studentForm')?.addEventListener('submit', handleStudentFormSubmit);

    // Attendance Tracker Events
    document.getElementById('attendanceDateInput')?.addEventListener('change', renderAttendanceView);
    document.getElementById('attendanceCourseSelect')?.addEventListener('change', renderAttendanceView);
    document.getElementById('markAllPresentBtn')?.addEventListener('click', markAllPresent);
    document.getElementById('attendanceTableBody')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-att-status]');
      if (!btn) return;
      setStudentAttendance(btn.dataset.attUid, btn.dataset.attStatus);
    });

    // Courses Grid & Modal Events
    document.getElementById('coursesGrid')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-course-open]');
      if (!card) return;
      openCourseModal(card.dataset.courseOpen);
    });
    document.getElementById('closeCourseModalBtn')?.addEventListener('click', closeCourseModal);
    document.getElementById('courseModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'courseModalBackdrop') closeCourseModal();
    });
    document.getElementById('enrollStudentBtn')?.addEventListener('click', enrollSelectedStudent);

    document.getElementById('courseRosterBody')?.addEventListener('input', (e) => {
      const input = e.target.closest('[data-grade-uid]');
      if (!input) return;
      updateCourseGrade(input.dataset.gradeUid, input.value);
    });

    document.getElementById('courseRosterBody')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-uid]');
      if (!btn) return;
      removeStudentFromCourse(btn.dataset.removeUid);
    });

    // Analytics CSV Export
    document.getElementById('exportCsvBtn')?.addEventListener('click', exportStudentsCsv);

    // Reset Demo Data
    document.getElementById('resetDemoBtn')?.addEventListener('click', () => {
      const resetConfirmed = window.confirm('Reset all changes and restore the original demo students and courses?');
      if (!resetConfirmed) return;

      appState = createSeedState();
      saveState(appState);
      renderCurrentView();
      showToast('Demo data reset to initial 15 students & 6 courses');
    });

    // Escape key closes modals/drawers
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeStudentDrawer();
        closeCourseModal();
        if (tourBackdrop) tourBackdrop.hidden = true;
      }
    });
  }

  function init() {
    bindEvents();
    const initialHash = window.location.hash.replace('#', '');
    if (VALID_VIEWS.has(initialHash)) {
      switchView(initialHash, false);
    } else {
      switchView('overview', false);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
