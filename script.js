let attendanceData = JSON.parse(localStorage.getItem('attendanceData')) || [
  { id: 1, name: "Aarav Sharma", rollNo: "CS001", status: "present", lastSeen: "10:32 AM" },
  { id: 2, name: "Priya Patel", rollNo: "CS002", status: "present", lastSeen: "10:28 AM" },
  { id: 3, name: "Rahul Kumar", rollNo: "CS003", status: "absent", lastSeen: "Dec 14" },
  { id: 4, name: "Sneha Gupta", rollNo: "CS004", status: "present", lastSeen: "10:35 AM" },
  { id: 5, name: "Vikram Singh", rollNo: "CS005", status: "absent", lastSeen: "Dec 12" },
  { id: 6, name: "Anjali Desai", rollNo: "CS006", status: "present", lastSeen: "10:29 AM" },
  { id: 7, name: "Karan Mehta", rollNo: "CS007", status: "present", lastSeen: "10:33 AM" },
  { id: 8, name: "Neha Joshi", rollNo: "CS008", status: "absent", lastSeen: "Yesterday" }
];

let editingStudentId = null;

// Initialize app
function init() {
  updateStats();
  renderTable();

  document.getElementById('todayDate').textContent =
    new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

  // Animate cards
  setTimeout(() => {
    document.querySelectorAll('.stat-card').forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1}s`;
    });
  }, 100);
}

// Update statistics
function updateStats() {
  const total = attendanceData.length;
  const present = attendanceData.filter(s => s.status === 'present').length;
  const rate = total ? Math.round((present / total) * 100) : 0;

  document.getElementById('totalStudents').textContent = total;
  document.getElementById('presentCount').textContent = present;
  document.getElementById('attendanceRate').textContent = rate + '%';
}

// Render table
function renderTable() {
  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = '';

  attendanceData.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.rollNo}</td>
      <td class="status-${student.status}">
        ${student.status.toUpperCase()}
      </td>
      <td>${student.lastSeen}</td>
      <td>
        <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Edit student
function editStudent(id) {
  const student = attendanceData.find(s => s.id === id);
  if (!student) return;

  editingStudentId = id;
  document.getElementById('modalTitle').textContent = 'Edit Student';
  document.getElementById('editName').value = student.name;
  document.getElementById('editRollNo').value = student.rollNo;
  document.getElementById('editStatus').value = student.status;
  document.getElementById('editModal').style.display = 'block';
}

// Save student
function saveStudent() {
  if (!editingStudentId) return;

  const index = attendanceData.findIndex(s => s.id === editingStudentId);
  if (index === -1) return;

  attendanceData[index] = {
    ...attendanceData[index],
    name: document.getElementById('editName').value,
    rollNo: document.getElementById('editRollNo').value,
    status: document.getElementById('editStatus').value,
    lastSeen: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    })
  };

  saveData();
  updateStats();
  renderTable();
  closeEditModal();
  showSuccess('Student updated successfully!');
}

// Add new student
function addNewStudent() {
  const name = document.getElementById('addName').value.trim();
  const rollNo = document.getElementById('addRollNo').value.trim();
  const status = document.getElementById('addStatus').value;

  if (!name || !rollNo) return;

  attendanceData.push({
    id: Math.max(0, ...attendanceData.map(s => s.id)) + 1,
    name,
    rollNo,
    status,
    lastSeen: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    })
  });

  saveData();
  updateStats();
  renderTable();
  closeAddModal();
  showSuccess('New student added successfully!');

  document.getElementById('addName').value = '';
  document.getElementById('addRollNo').value = '';
}

// Delete student
function deleteStudent(id) {
  if (!confirm('Are you sure you want to delete this student?')) return;

  attendanceData = attendanceData.filter(s => s.id !== id);
  saveData();
  updateStats();
  renderTable();
  showSuccess('Student deleted successfully!');
}

// Bulk actions
function markAllPresent() {
  const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  attendanceData.forEach(s => { s.status = 'present'; s.lastSeen = now; });
  saveData(); updateStats(); renderTable();
}

function markAllAbsent() {
  const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  attendanceData.forEach(s => { s.status = 'absent'; s.lastSeen = now; });
  saveData(); updateStats(); renderTable();
}

// Modals
function showAddStudentModal() {
  document.getElementById('addModal').style.display = 'block';
}
function closeEditModal() {
  document.getElementById('editModal').style.display = 'none';
  editingStudentId = null;
}
function closeAddModal() {
  document.getElementById('addModal').style.display = 'none';
}
function closeSuccessModal() {
  document.getElementById('successModal').style.display = 'none';
}
function showSuccess(msg) {
  document.getElementById('successMessage').textContent = msg;
  document.getElementById('successModal').style.display = 'block';
}

// Storage
function saveData() {
  localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
}

// Events
window.addEventListener('load', init);

window.onclick = function (e) {
  if (e.target === editModal) closeEditModal();
  if (e.target === addModal) closeAddModal();
  if (e.target === successModal) closeSuccessModal();
};

setInterval(saveData, 30000);
