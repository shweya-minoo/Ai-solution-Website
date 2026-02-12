document.addEventListener('keydown', function (event) {
  // Check for Ctrl + Shift + A
  if (event.altKey && event.key === 'A') {
    window.location.href = 'admin.html'; // Redirect to admin panel
  }
});
// Fetch and Display Registrations
async function fetchRegistrations() {
    try {
        const response = await fetch('/api/registrations');
        const registrations = await response.json();

        const registrationTableBody = document.getElementById('registrationTableBody');
        registrationTableBody.innerHTML = registrations.map(reg => `
            <tr>
                <td>${reg.fullName}</td>
                <td>${reg.email}</td>
                <td>${reg.company || 'N/A'}</td>
                <td>${new Date(reg.createdAt).toLocaleDateString()}</td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error fetching registrations:', error);
    }
}

// Load registrations on page load
fetchRegistrations();
// Sample data for charts
const insightsData = {
  labels: ['January', 'February', 'March', 'April', 'May'],
  datasets: [{
    label: 'Insights',
    data: [65, 59, 80, 81, 56],
    backgroundColor: 'rgba(75, 192, 192, 0.2)',
    borderColor: 'rgba(75, 192, 192, 1)',
    borderWidth: 1
  }]
};

const engagementData = {
  labels: ['January', 'February', 'March', 'April', 'May'],
  datasets: [{
    label: 'Engagement',
    data: [28, 48, 40, 19, 86],
    backgroundColor: 'rgba(153, 102, 255, 0.2)',
    borderColor: 'rgba(153, 102, 255, 1)',
    borderWidth: 1
  }]
};

// Initialize charts
const insightsChart = new Chart(document.getElementById('insightsChart'), {
  type: 'bar',
  data: insightsData,
  options: { scales: { y: { beginAtZero: true } } }
});

const engagementChart = new Chart(document.getElementById('engagementChart'), {
  type: 'line',
  data: engagementData,
  options: { scales: { y: { beginAtZero: true } } }
});

// Show/hide sections
function showSection(sectionId) {
  document.querySelectorAll('.content > div').forEach(div => div.classList.add('hidden'));
  document.getElementById(sectionId).classList.remove('hidden');
}

// Login Functionality
document.getElementById('login').addEventListener('submit', function (e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  if (username === 'admin' && password === 'admin@123') {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
  } else {
    alert('Invalid credentials');
  }
});

// Logout Functionality
function logout() {
  document.getElementById('adminDashboard').style.display = 'none';
  document.getElementById('loginForm').style.display = 'block';
}

// Sample Data (Fallback if backend is unavailable)
// Function to mask email
function maskEmail(email) {
  const [localPart, domain] = email.split('@');
  const maskedLocalPart = localPart.charAt(0) + '*'.repeat(localPart.length - 1);
  return `${maskedLocalPart}@${domain}`;
}
// Function to count Follow Up, In Progress, and Total Actions
function countActions(data) {
  let followUpCount = 0;
  let inProgressCount = 0;

  data.forEach(contact => {
    if (contact.status === "Follow Up") {
      followUpCount++;
    } else if (contact.status === "In Progress") {
      inProgressCount++;
    }
  });

  const totalActionCount = followUpCount + inProgressCount; // Calculate total actions
  return { followUpCount, inProgressCount, totalActionCount };
}
// Fetch and Display Contacts
let contacts = []; // Store fetched contacts globally
async function fetchContacts() {
  try {
      const response = await fetch('http://localhost:5000/api/contacts');
      if (!response.ok) throw new Error('Failed to fetch contacts.');
       contacts = await response.json();
      populateTable(contacts);
  } catch (error) {
      console.error('Failed to fetch contacts:', error);
      // Fallback to sample data if fetching fails
      populateTable(sampleData);
  }
}

// Populate Table with Data and Update Counts
function populateTable(data) {
  const tbody = document.querySelector('#queryTableBody1');
  tbody.innerHTML = '';

  // Count actions
  const { followUpCount, inProgressCount, totalActionCount } = countActions(data);

  // Update the UI with the counts
  document.getElementById('totalActionCount').textContent = totalActionCount; // Update total actions in the header

  data.forEach(contact => {
    const maskedEmail = maskEmail(contact.email);
    const row = document.createElement('tr');
    row.setAttribute('data-id', contact._id); // Add data-id attribute
    row.innerHTML = `
        <td>${contact.name}<br>${maskedEmail}</td>
        <td>${contact.country}</td>
        <td>${new Date(contact.createdAt).toLocaleDateString()}</td>
        <td>${contact.company}</td>
        <td><span class="status-${contact.status.toLowerCase().replace(' ', '-')}">${contact.status}</span></td>
        <td>
            <div class="options-dropdown">
                <img src="img/d.png" alt="Menu Icon" width="20" height="20">
                <div class="options-dropdown-content">
                    <a href="#" onclick="viewDetails(event, '${contact._id}')"><i class="fas fa-eye"></i> View</a>
                    <a href="#" onclick="deleteContact(event, '${contact._id}')"><i class="fas fa-trash"></i> Delete</a>
                </div>
            </div>
        </td>
    `;
    tbody.appendChild(row);
  });
}
const sampleData = [
  {
    _id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "1234567890",
    company: "ABC Corp",
    country: "USA",
    jobTitle: "Software Engineer",
    jobDescription: "Need a CRM solution for our team.",
    timeline: "2023-10-01",
    status: "In Progress",
    createdAt: "2024-12-20T12:00:00Z",
  },
  {
    _id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "0987654321",
    company: "XYZ Inc",
    country: "UK",
    jobTitle: "Project Manager",
    jobDescription: "Looking for a CMS solution.",
    timeline: "2023-10-05",
    status: "Follow Up",
    createdAt: "2024-12-20T12:00:00Z",
  },
];


// View Customer Details
let selectedRow; // Store the selected row globally

// View Customer Details
function viewDetails(event, id) {
    event.preventDefault();
    selectedRow = event.target.closest('tr'); // Store the clicked row
    const contact = contacts.find(c => c._id === id); // Find the contact by ID

    // Populate the floating card with contact details
    document.getElementById('detailName').textContent = contact.name;
    document.getElementById('detailEmail').textContent = contact.email;
    document.getElementById('detailPhone').textContent = contact.phone;
    document.getElementById('detailCompany').textContent = contact.company;
    document.getElementById('detailCountry').textContent = contact.country;
    document.getElementById('detailJobTitle').textContent = contact.jobTitle;
    document.getElementById('detailProject').textContent = contact.jobDescription;

    // Display the floating card
    document.getElementById('detailsCard').style.display = 'block';
}
// Close Details Card
function closeDetails() {
  document.getElementById('detailsCard').style.display = 'none';
}

// Update Contact Status
async function updateStatus(newStatus) {
  const contactId = selectedRow.getAttribute('data-id'); // Get the contact ID from the selected row

  try {
      const response = await fetch(`http://localhost:5000/api/contacts/${contactId}/status`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
          // Update the status in the UI
          const statusCell = selectedRow.querySelector('td:nth-child(5)');
          statusCell.innerHTML = `<span class="status-${newStatus.toLowerCase().replace(' ', '-')}">${newStatus}</span>`;

          // Close the details card
          closeDetails();
      } else {
          const errorData = await response.json();
          alert(`Failed to update status: ${errorData.message}`);
      }
  } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong.');
  }
}
// Show Delete Confirmation Modal
function showDeleteModal(contactId) {
  contactToDelete = contactId;
  document.getElementById('deleteModal').style.display = 'flex'; // Show the modal
}

// Close Delete Confirmation Modal
function closeDeleteModal() {
  document.getElementById('deleteModal').style.display = 'none'; // Hide the modal
}

// Confirm Delete
async function confirmDelete() {
  if (!contactToDelete) return;

  try {
    const response = await fetch(`http://localhost:5000/api/contacts/${contactToDelete}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      // Remove the deleted contact from the global `contacts` array
      const deletedContact = contacts.find(contact => contact._id === contactToDelete);
      contacts = contacts.filter(contact => contact._id !== contactToDelete);

      // Update the action counts
      const { followUpCount, inProgressCount, totalActionCount } = countActions(contacts);
      document.getElementById('totalActionCount').textContent = totalActionCount;

      alert('Contact deleted successfully!');
      fetchContacts(); // Refresh the table
    } else {
      alert('Failed to delete contact.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Something went wrong.');
  } finally {
    closeDeleteModal(); // Close the modal
  }
}

// Delete Contact (Updated)
function deleteContact(event, id) {
  event.preventDefault();
  showDeleteModal(id); // Show the delete confirmation modal
}


// Export Data to CSV
function exportData() {
  const rows = document.querySelectorAll('#queryTableBody1 tr');
  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Name,Email,Country,Date,Company,Status\n"; // Header
  rows.forEach(row => {
      const cells = row.querySelectorAll('td');
      const rowData = Array.from(cells).map(cell => cell.textContent.replace('\n', '')).join(',');
      csvContent += rowData + "\n";
  });
  const encodedUrl = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUrl);
  link.setAttribute('download', 'customer_queries.csv');
  document.body.appendChild(link);
  link.click();
}

// Filter Rows by Status and Update Counts
function filterRows(status) {
  const rows = document.querySelectorAll('#queryTableBody1 tr');
  let filteredData = [];

  rows.forEach(row => {
    const rowStatus = row.querySelector('td:nth-child(5)').textContent.trim();
    if (status === '' || rowStatus === status) {
      row.style.display = '';
      filteredData.push(contacts.find(contact => contact._id === row.getAttribute('data-id')));
    } else {
      row.style.display = 'none';
    }
  });

  // Update counts based on filtered data
  const { followUpCount, inProgressCount, totalActionCount } = countActions(filteredData);
  document.getElementById('totalActionCount').textContent = totalActionCount; // Update total actions
}

// Search Functionality and Update Counts
function searchQueries() {
  const searchTerm = document.getElementById('searchQuery').value.toLowerCase();
  const rows = document.querySelectorAll('#queryTableBody1 tr');
  let filteredData = [];

  rows.forEach(row => {
    const nameEmail = row.querySelector('td:nth-child(1)').textContent.toLowerCase();
    if (nameEmail.includes(searchTerm)) {
      row.style.display = '';
      filteredData.push(contacts.find(contact => contact._id === row.getAttribute('data-id')));
    } else {
      row.style.display = 'none';
    }
  });

  

  // Update counts based on filtered data
  const { followUpCount, inProgressCount, totalActionCount } = countActions(filteredData);
  document.getElementById('totalActionCount').textContent = totalActionCount; // Update total actions
}

// Event Listeners
document.getElementById('filterStatus').addEventListener('change', function () {
  filterRows(this.value);
});

document.getElementById('searchQuery').addEventListener('input', searchQueries);

// Load Contacts on Page Load
document.addEventListener('DOMContentLoaded', fetchContacts);

// Event Listeners
document.getElementById('filterStatus').addEventListener('change', function () {
  filterRows(this.value);
});

document.getElementById('searchQuery').addEventListener('input', searchQueries);

// Load Contacts on Page Load
document.addEventListener('DOMContentLoaded', fetchContacts);

// Update the loadRegistrations function
async function loadRegistrations() {
  try {
    const response = await fetch('/api/registrations');
    const registrations = await response.json();
    const tableBody = document.getElementById('registrationTableBody');
    tableBody.innerHTML = '';

    registrations.forEach(reg => {
      const row = document.createElement('tr');
      const maskedEmail = maskEmail(reg.email);
      
      row.innerHTML = `
        <td>${reg.eventTitle}</td>
        <td>${reg.fullName}</td>
        <td>${maskedEmail}</td>
        <td>${reg.company || '-'}</td>
        <td>${reg.address || '-'}</td>
        <td>${new Date(reg.date).toLocaleString()}</td>
      `;
      
      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error('Error loading registrations:', error);
  }
}

// Add email masking function
function maskEmail(email) {
  if (!email) return '';
  const [name, domain] = email.split('@');
  const maskedName = name.charAt(0) + '*'.repeat(name.length - 1);
  return `${maskedName}@${domain}`;
}
document.addEventListener('DOMContentLoaded', () => {
  loadRegistrations();
});

