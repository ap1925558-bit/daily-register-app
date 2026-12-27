// Data store
let records = JSON.parse(localStorage.getItem('dailyRegister')) || [];

// Page load pe date set + table render
document.addEventListener('DOMContentLoaded', () => {
    // Aaj ki date set kar do
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('regDate').value = today;

    renderTable();
});

// Form submit
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const village = document.getElementById('village').value.trim();
    const personId = document.getElementById('personId').value.trim();
    const regDate = document.getElementById('regDate').value;

    if (!name || !mobile || !village) {
        alert('Name, Mobile aur Village zaroori hain!');
        return;
    }

    if (mobile.length !== 10 || isNaN(mobile)) {
        alert('Mobile number 10 digit ka hona chahiye!');
        return;
    }

    const newRecord = {
        id: Date.now(),
        name,
        mobile,
        village,
        personId: personId || '-',
        date: regDate
    };

    records.push(newRecord);
    saveData();
    renderTable();
    this.reset();
    document.getElementById('regDate').value = new Date().toISOString().split('T')[0];
    
    alert('Successfully Register ho gaya!');
});

// Table dikhao
function renderTable() {
    const tbody = document.getElementById('tableBody');
    const totalCount = document.getElementById('totalCount');
    
    totalCount.textContent = records.length;
    tbody.innerHTML = '';

    if (records.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:20px;">Abhi koi entry nahi hai</td></tr>`;
        return;
    }

    records.forEach((record, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${record.name}</td>
            <td>${record.mobile}</td>
            <td>${record.village}</td>
            <td>${record.personId}</td>
            <td>${record.date}</td>
            <td>
                <button class="btn-delete" onclick="deleteRecord(${record.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Data save
function saveData() {
    localStorage.setItem('dailyRegister', JSON.stringify(records));
}

// Delete one record
function deleteRecord(id) {
    if (confirm('Kya aap is entry ko delete karna chahte ho?')) {
        records = records.filter(r => r.id !== id);
        saveData();
        renderTable();
    }
}

// Clear All
document.getElementById('clearAll').addEventListener('click', () => {
    if (records.length === 0) {
        alert('Koi data nahi hai clear karne ke liye');
        return;
    }
    if (confirm('Saara data permanently delete ho jayega. Pakka?')) {
        records = [];
        saveData();
        renderTable();
        alert('Sab data clear ho gaya');
    }
});

// Excel Download
document.getElementById('downloadExcel').addEventListener('click', () => {
    if (records.length === 0) {
        alert('Pehle kuch data register karo!');
        return;
    }

    // Excel ke liye data prepare
    const excelData = records.map((r, i) => ({
        'S.No': i + 1,
        'Name': r.name,
        'Mobile Number': r.mobile,
        'Village': r.village,
        'ID': r.personId,
        'Date': r.date
    }));

    // Worksheet banao
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Daily Register');

    // File download
    const today = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `Daily_Register_${today}.xlsx`);
});
