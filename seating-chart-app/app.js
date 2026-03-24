/**
 * Seating Chart Management Application
 * 
 * Features:
 * - Role-based access (Administrator / Team Lead)
 * - View team seats (Priority 1)
 * - Find and assign open seats (Priority 2)
 * - Move occupants (Priority 3)
 * - Release seats (Priority 4)
 */

// ============================================
// Application State
// ============================================
const AppState = {
    currentUser: null,
    seatingData: [],
    filteredData: [],
    currentPage: 1,
    itemsPerPage: 20,
    sortColumn: 'CubeID',
    sortDirection: 'asc',
    showOnlyOpen: false,
    selectedSeatForMove: null,
    selectedTargetSeat: null
};

// ============================================
// Sample Data (based on actual Excel structure)
// ============================================
const SAMPLE_DATA = [
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2248", Occupant: "", TeamGroup: "Seed & Sample", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2249", Occupant: "", TeamGroup: "Seed & Sample", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2249-A", Occupant: "John Smith", TeamGroup: "Seed & Sample", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2249-B", Occupant: "Jane Doe", TeamGroup: "Seed & Sample", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2249-C", Occupant: "", TeamGroup: "Seed & Sample", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2428-A", Occupant: "", TeamGroup: "Archives", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2428-B", Occupant: "Mike Johnson", TeamGroup: "Archives", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2428-C", Occupant: "", TeamGroup: "Archives", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Office", CubeID: "FF2436", Occupant: "", TeamGroup: "Residue and Soil Sample Processing", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF2", SpaceType: "Cube", CubeID: "FF2435-A", Occupant: "Sarah Wilson", TeamGroup: "Residue and Soil Sample Processing", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Office", CubeID: "FF3015", Occupant: "Fernanda Ferrari", TeamGroup: "TDE", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Office", CubeID: "FF3023", Occupant: "Michelle Glaspie", TeamGroup: "PS", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Office", CubeID: "FF3014", Occupant: "", TeamGroup: "TDE", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3B", SpaceType: "Office", CubeID: "FF3038", Occupant: "Sean McGee", TeamGroup: "RAST", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3B", SpaceType: "Office", CubeID: "FF3039", Occupant: "Aimee Hood", TeamGroup: "RSEO", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3B", SpaceType: "Office", CubeID: "FF3042", Occupant: "Dana Sargent", TeamGroup: "RAST", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3B", SpaceType: "Office", CubeID: "FF3035", Occupant: "", TeamGroup: "RAST", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Office", CubeID: "FF3215", Occupant: "Kelly Clark", TeamGroup: "TDE", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Office", CubeID: "FF3223", Occupant: "Jennifer Urnikis", TeamGroup: "PS", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Office", CubeID: "FF3123", Occupant: "Niki Scanlon", TeamGroup: "PS", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3308-A", Occupant: "Matt McCoole", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3308-B", Occupant: "Mark Christ", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3308-C", Occupant: "Naresh Pai", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3308-D", Occupant: "Ismael Rodea Palomares", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3308-E", Occupant: "Phil Manson", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3309-A", Occupant: "David Saltmiras", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3309-B", Occupant: "Elizabeth Webb", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3309-C", Occupant: "", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3309-D", Occupant: "", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3310-A", Occupant: "Donna Farmer", TeamGroup: "CPSA", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3311-D", Occupant: "Gaganpreet Kaur", TeamGroup: "NAANZ RA HUB", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3312-E", Occupant: "Marta Paciorek", TeamGroup: "NAANZ RA HUB", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" },
    { Floor: "FF3A", SpaceType: "Cube", CubeID: "FF3312-F", Occupant: "", TeamGroup: "NAANZ RA HUB", Status: "", Comment: "", LastUpdated: "2026-02-25 23:05:07" }
];

// ============================================
// DOM Elements
// ============================================
const DOM = {
    // Login
    loginScreen: document.getElementById('login-screen'),
    loginForm: document.getElementById('login-form'),
    userRole: document.getElementById('user-role'),
    teamSelectContainer: document.getElementById('team-select-container'),
    userTeam: document.getElementById('user-team'),
    
    // Main App
    mainApp: document.getElementById('main-app'),
    userInfo: document.getElementById('user-info'),
    logoutBtn: document.getElementById('logout-btn'),
    
    // Stats
    statTotal: document.getElementById('stat-total'),
    statOccupied: document.getElementById('stat-occupied'),
    statAvailable: document.getElementById('stat-available'),
    statTeams: document.getElementById('stat-teams'),
    
    // Filters
    searchInput: document.getElementById('search-input'),
    filterFloor: document.getElementById('filter-floor'),
    filterSpaceType: document.getElementById('filter-space-type'),
    filterTeam: document.getElementById('filter-team'),
    teamFilterContainer: document.getElementById('team-filter-container'),
    btnShowAll: document.getElementById('btn-show-all'),
    btnShowOpen: document.getElementById('btn-show-open'),
    
    // Table
    tableBody: document.getElementById('seating-table-body'),
    resultsCount: document.getElementById('results-count'),
    pagination: document.getElementById('pagination'),
    
    // Modals
    assignModal: new bootstrap.Modal(document.getElementById('assignModal')),
    moveModal: new bootstrap.Modal(document.getElementById('moveModal')),
    editModal: new bootstrap.Modal(document.getElementById('editModal')),
    releaseModal: new bootstrap.Modal(document.getElementById('releaseModal')),
    
    // Assign Modal Elements
    assignCubeId: document.getElementById('assign-cube-id'),
    assignFloor: document.getElementById('assign-floor'),
    assignSpaceType: document.getElementById('assign-space-type'),
    assignTeam: document.getElementById('assign-team'),
    assignOccupant: document.getElementById('assign-occupant'),
    assignComment: document.getElementById('assign-comment'),
    confirmAssign: document.getElementById('confirm-assign'),
    
    // Move Modal Elements
    moveOccupant: document.getElementById('move-occupant'),
    moveFromCube: document.getElementById('move-from-cube'),
    moveFromFloor: document.getElementById('move-from-floor'),
    moveTeam: document.getElementById('move-team'),
    moveFloorFilter: document.getElementById('move-floor-filter'),
    availableSeatsList: document.getElementById('available-seats-list'),
    confirmMove: document.getElementById('confirm-move'),
    
    // Edit Modal Elements
    editCubeId: document.getElementById('edit-cube-id'),
    editFloor: document.getElementById('edit-floor'),
    editSpaceType: document.getElementById('edit-space-type'),
    editOccupant: document.getElementById('edit-occupant'),
    editTeam: document.getElementById('edit-team'),
    editComment: document.getElementById('edit-comment'),
    confirmEdit: document.getElementById('confirm-edit'),
    
    // Release Modal Elements
    releaseCubeId: document.getElementById('release-cube-id'),
    releaseOccupant: document.getElementById('release-occupant'),
    releaseTeam: document.getElementById('release-team'),
    confirmRelease: document.getElementById('confirm-release'),
    
    // Toast
    toast: document.getElementById('notification-toast'),
    toastIcon: document.getElementById('toast-icon'),
    toastTitle: document.getElementById('toast-title'),
    toastBody: document.getElementById('toast-body'),
    
    // File Upload
    fileUpload: document.getElementById('file-upload'),
    loadSampleData: document.getElementById('load-sample-data')
};

// ============================================
// Utility Functions
// ============================================
function showToast(message, type = 'info') {
    const toast = DOM.toast;
    const toastInstance = bootstrap.Toast.getOrCreateInstance(toast);
    
    // Remove previous classes
    toast.classList.remove('toast-success', 'toast-error', 'toast-info');
    toast.classList.add(`toast-${type}`);
    
    // Set icon
    const icons = {
        success: 'bi-check-circle-fill',
        error: 'bi-exclamation-circle-fill',
        info: 'bi-info-circle-fill'
    };
    DOM.toastIcon.className = `bi ${icons[type] || icons.info} me-2`;
    
    // Set content
    DOM.toastTitle.textContent = type.charAt(0).toUpperCase() + type.slice(1);
    DOM.toastBody.textContent = message;
    
    toastInstance.show();
}

function formatDate(date) {
    return new Date(date).toLocaleString();
}

function getCurrentTimestamp() {
    return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function getUniqueValues(data, field) {
    return [...new Set(data.map(item => item[field]).filter(Boolean))].sort();
}

// ============================================
// Data Management
// ============================================
function loadData(data) {
    AppState.seatingData = data;
    populateFilters();
    applyFilters();
    updateStats();
}

function loadFromExcel(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            
            console.log('Workbook sheets:', workbook.SheetNames);
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet);
            
            console.log('Raw data rows from Excel:', jsonData.length);
            console.log('First row sample:', jsonData[0]);
            console.log('Column names found:', jsonData.length > 0 ? Object.keys(jsonData[0]) : 'none');
            
            // Normalize column names and filter out empty rows
            const normalizedData = jsonData.map(row => ({
                Floor: row.Floor || row.floor || '',
                SpaceType: row.SpaceType || row['Space Type'] || row.spacetype || '',
                CubeID: row.CubeID || row['Cube ID'] || row.cubeid || '',
                Occupant: row.Occupant || row.occupant || '',
                TeamGroup: row.TeamGroup || row['Team Group'] || row.teamgroup || '',
                Status: row.Status || row.status || '',
                Comment: row.Comment || row.comment || '',
                LastUpdated: row.LastUpdated || row['Last Updated'] || getCurrentTimestamp()
            })).filter(row => row.CubeID && row.CubeID.trim() !== ''); // Filter out rows without CubeID
            
            console.log('Normalized data rows (after filtering empty):', normalizedData.length);
            
            loadData(normalizedData);
            showToast(`Loaded ${normalizedData.length} records from Excel file`, 'success');
            
            // Close the upload modal
            bootstrap.Modal.getInstance(document.getElementById('uploadModal'))?.hide();
        } catch (error) {
            console.error('Error reading Excel file:', error);
            showToast('Error reading Excel file. Please check the format.', 'error');
        }
    };
    reader.readAsArrayBuffer(file);
}

function exportToExcel() {
    const ws = XLSX.utils.json_to_sheet(AppState.seatingData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Seating Chart');
    XLSX.writeFile(wb, `SeatingChart_Export_${new Date().toISOString().slice(0,10)}.xlsx`);
    showToast('Data exported successfully', 'success');
}

// ============================================
// Filter Functions
// ============================================
function populateFilters() {
    const floors = getUniqueValues(AppState.seatingData, 'Floor');
    const spaceTypes = getUniqueValues(AppState.seatingData, 'SpaceType');
    const teams = getUniqueValues(AppState.seatingData, 'TeamGroup');
    
    // Populate floor filter
    DOM.filterFloor.innerHTML = '<option value="">All Floors</option>' +
        floors.map(f => `<option value="${f}">${f}</option>`).join('');
    
    // Populate space type filter
    DOM.filterSpaceType.innerHTML = '<option value="">All Types</option>' +
        spaceTypes.map(t => `<option value="${t}">${t}</option>`).join('');
    
    // Populate team filter (only for admin)
    DOM.filterTeam.innerHTML = '<option value="">All Teams</option>' +
        teams.map(t => `<option value="${t}">${t}</option>`).join('');
    
    // Populate team select in login
    DOM.userTeam.innerHTML = '<option value="">Choose your team...</option>' +
        teams.map(t => `<option value="${t}">${t}</option>`).join('');
    
    // Populate move floor filter
    DOM.moveFloorFilter.innerHTML = '<option value="">All Floors</option>' +
        floors.map(f => `<option value="${f}">${f}</option>`).join('');
    
    // Populate edit team select
    DOM.editTeam.innerHTML = '<option value="">Select Team...</option>' +
        teams.map(t => `<option value="${t}">${t}</option>`).join('');
}

function applyFilters() {
    let data = [...AppState.seatingData];
    
    // Apply role-based filtering for Team Leads
    if (AppState.currentUser && AppState.currentUser.role === 'teamlead') {
        data = data.filter(item => item.TeamGroup === AppState.currentUser.team);
    }
    
    // Apply search filter
    const searchTerm = DOM.searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        data = data.filter(item => 
            (item.Occupant && item.Occupant.toLowerCase().includes(searchTerm)) ||
            (item.CubeID && item.CubeID.toLowerCase().includes(searchTerm))
        );
    }
    
    // Apply floor filter
    const floorFilter = DOM.filterFloor.value;
    if (floorFilter) {
        data = data.filter(item => item.Floor === floorFilter);
    }
    
    // Apply space type filter
    const spaceTypeFilter = DOM.filterSpaceType.value;
    if (spaceTypeFilter) {
        data = data.filter(item => item.SpaceType === spaceTypeFilter);
    }
    
    // Apply team filter (admin only)
    if (AppState.currentUser && AppState.currentUser.role === 'admin') {
        const teamFilter = DOM.filterTeam.value;
        if (teamFilter) {
            data = data.filter(item => item.TeamGroup === teamFilter);
        }
    }
    
    // Apply open seats filter
    if (AppState.showOnlyOpen) {
        data = data.filter(item => !item.Occupant || item.Occupant.trim() === '');
    }
    
    // Apply sorting
    data.sort((a, b) => {
        const aVal = a[AppState.sortColumn] || '';
        const bVal = b[AppState.sortColumn] || '';
        const comparison = aVal.localeCompare(bVal);
        return AppState.sortDirection === 'asc' ? comparison : -comparison;
    });
    
    AppState.filteredData = data;
    AppState.currentPage = 1;
    renderTable();
    updateStats();
}

// ============================================
// Statistics
// ============================================
function updateStats() {
    // Get the base data set based on user role (not filtered by search/floor/etc)
    let baseData = [...AppState.seatingData];
    
    // Apply role-based filtering for Team Leads (they should only see their team's stats)
    if (AppState.currentUser && AppState.currentUser.role === 'teamlead') {
        baseData = baseData.filter(item => item.TeamGroup === AppState.currentUser.team);
    }
    
    // Calculate stats from the base data (user's full scope)
    const total = baseData.length;
    const occupied = baseData.filter(item => item.Occupant && item.Occupant.trim() !== '').length;
    const available = total - occupied;
    const teams = new Set(baseData.map(item => item.TeamGroup).filter(Boolean)).size;
    
    DOM.statTotal.textContent = total;
    DOM.statOccupied.textContent = occupied;
    DOM.statAvailable.textContent = available;
    DOM.statTeams.textContent = teams;
}

// ============================================
// Table Rendering
// ============================================
function renderTable() {
    const data = AppState.filteredData;
    const start = (AppState.currentPage - 1) * AppState.itemsPerPage;
    const end = start + AppState.itemsPerPage;
    const pageData = data.slice(start, end);
    
    DOM.resultsCount.textContent = `${data.length} results`;
    
    if (pageData.length === 0) {
        DOM.tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <i class="bi bi-inbox"></i>
                    <p>No seats found matching your criteria</p>
                </td>
            </tr>
        `;
        DOM.pagination.innerHTML = '';
        return;
    }
    
    DOM.tableBody.innerHTML = pageData.map(seat => {
        const isOccupied = seat.Occupant && seat.Occupant.trim() !== '';
        const statusBadge = isOccupied 
            ? '<span class="badge badge-occupied">Occupied</span>'
            : '<span class="badge badge-available">Available</span>';
        
        const spaceTypeClass = seat.SpaceType ? `space-type-${seat.SpaceType.toLowerCase()}` : '';
        
        const actions = isOccupied 
            ? `
                <button class="btn btn-sm btn-outline-primary btn-action" onclick="openMoveModal('${seat.CubeID}')" title="Move">
                    <i class="bi bi-arrows-move"></i>
                </button>
                <button class="btn btn-sm btn-outline-warning btn-action" onclick="openEditModal('${seat.CubeID}')" title="Edit">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger btn-action" onclick="openReleaseModal('${seat.CubeID}')" title="Release">
                    <i class="bi bi-person-dash"></i>
                </button>
            `
            : `
                <button class="btn btn-sm btn-success btn-action" onclick="openAssignModal('${seat.CubeID}')" title="Assign">
                    <i class="bi bi-person-plus"></i> Assign
                </button>
            `;
        
        return `
            <tr>
                <td><span class="cube-id">${seat.CubeID || '-'}</span></td>
                <td>${isOccupied 
                    ? `<span class="occupant-name">${seat.Occupant}</span>` 
                    : '<span class="occupant-empty">— Empty —</span>'}</td>
                <td><span class="badge floor-badge">${seat.Floor || '-'}</span></td>
                <td><span class="badge space-type-badge ${spaceTypeClass}">${seat.SpaceType || '-'}</span></td>
                <td><span class="badge bg-secondary team-badge">${seat.TeamGroup || '-'}</span></td>
                <td>${statusBadge}</td>
                <td class="action-buttons">${actions}</td>
            </tr>
        `;
    }).join('');
    
    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(AppState.filteredData.length / AppState.itemsPerPage);
    
    if (totalPages <= 1) {
        DOM.pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <li class="page-item ${AppState.currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${AppState.currentPage - 1}); return false;">
                <i class="bi bi-chevron-left"></i>
            </a>
        </li>
    `;
    
    // Page numbers
    const maxVisiblePages = 5;
    let startPage = Math.max(1, AppState.currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    if (startPage > 1) {
        paginationHTML += `<li class="page-item"><a class="page-link" href="#" onclick="goToPage(1); return false;">1</a></li>`;
        if (startPage > 2) {
            paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <li class="page-item ${i === AppState.currentPage ? 'active' : ''}">
                <a class="page-link" href="#" onclick="goToPage(${i}); return false;">${i}</a>
            </li>
        `;
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
        paginationHTML += `<li class="page-item"><a class="page-link" href="#" onclick="goToPage(${totalPages}); return false;">${totalPages}</a></li>`;
    }
    
    // Next button
    paginationHTML += `
        <li class="page-item ${AppState.currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${AppState.currentPage + 1}); return false;">
                <i class="bi bi-chevron-right"></i>
            </a>
        </li>
    `;
    
    DOM.pagination.innerHTML = paginationHTML;
}

function goToPage(page) {
    const totalPages = Math.ceil(AppState.filteredData.length / AppState.itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        AppState.currentPage = page;
        renderTable();
    }
}

// ============================================
// Sorting
// ============================================
function setupSorting() {
    document.querySelectorAll('.sortable').forEach(th => {
        th.addEventListener('click', () => {
            const column = th.dataset.sort;
            
            if (AppState.sortColumn === column) {
                AppState.sortDirection = AppState.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                AppState.sortColumn = column;
                AppState.sortDirection = 'asc';
            }
            
            // Update visual indicators
            document.querySelectorAll('.sortable').forEach(el => {
                el.classList.remove('sorted-asc', 'sorted-desc');
            });
            th.classList.add(`sorted-${AppState.sortDirection}`);
            
            applyFilters();
        });
    });
}

// ============================================
// Modal Functions
// ============================================
function findSeatByCubeId(cubeId) {
    return AppState.seatingData.find(seat => seat.CubeID === cubeId);
}

function openAssignModal(cubeId) {
    const seat = findSeatByCubeId(cubeId);
    if (!seat) return;
    
    AppState.selectedSeatForMove = seat;
    
    DOM.assignCubeId.textContent = seat.CubeID;
    DOM.assignFloor.textContent = seat.Floor;
    DOM.assignSpaceType.textContent = seat.SpaceType;
    DOM.assignTeam.textContent = seat.TeamGroup;
    DOM.assignOccupant.value = '';
    DOM.assignComment.value = '';
    
    DOM.assignModal.show();
}

function openMoveModal(cubeId) {
    const seat = findSeatByCubeId(cubeId);
    if (!seat) return;
    
    AppState.selectedSeatForMove = seat;
    AppState.selectedTargetSeat = null;
    
    DOM.moveOccupant.textContent = seat.Occupant;
    DOM.moveFromCube.textContent = seat.CubeID;
    DOM.moveFromFloor.textContent = seat.Floor;
    DOM.moveTeam.textContent = seat.TeamGroup;
    DOM.moveFloorFilter.value = '';
    DOM.confirmMove.disabled = true;
    
    updateAvailableSeatsList();
    DOM.moveModal.show();
}

function updateAvailableSeatsList() {
    const seat = AppState.selectedSeatForMove;
    if (!seat) return;
    
    const floorFilter = DOM.moveFloorFilter.value;
    
    // Get available seats for the same team
    let availableSeats = AppState.seatingData.filter(s => 
        s.TeamGroup === seat.TeamGroup &&
        (!s.Occupant || s.Occupant.trim() === '') &&
        s.CubeID !== seat.CubeID
    );
    
    // Apply floor filter if selected
    if (floorFilter) {
        availableSeats = availableSeats.filter(s => s.Floor === floorFilter);
    }
    
    if (availableSeats.length === 0) {
        DOM.availableSeatsList.innerHTML = `
            <div class="list-group-item text-muted text-center">
                No available seats found
            </div>
        `;
        return;
    }
    
    DOM.availableSeatsList.innerHTML = availableSeats.map(s => `
        <button type="button" class="list-group-item list-group-item-action" 
                onclick="selectTargetSeat('${s.CubeID}')" data-cube-id="${s.CubeID}">
            <strong>${s.CubeID}</strong>
            <small class="text-muted d-block">${s.Floor} - ${s.SpaceType}</small>
        </button>
    `).join('');
}

function selectTargetSeat(cubeId) {
    const seat = findSeatByCubeId(cubeId);
    if (!seat) return;
    
    AppState.selectedTargetSeat = seat;
    
    // Update visual selection
    document.querySelectorAll('#available-seats-list .list-group-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.cubeId === cubeId) {
            item.classList.add('active');
        }
    });
    
    DOM.confirmMove.disabled = false;
}

function openEditModal(cubeId) {
    const seat = findSeatByCubeId(cubeId);
    if (!seat) return;
    
    AppState.selectedSeatForMove = seat;
    
    DOM.editCubeId.textContent = seat.CubeID;
    DOM.editFloor.textContent = seat.Floor;
    DOM.editSpaceType.textContent = seat.SpaceType;
    DOM.editOccupant.value = seat.Occupant || '';
    DOM.editTeam.value = seat.TeamGroup || '';
    DOM.editComment.value = seat.Comment || '';
    
    // Disable team editing for team leads
    if (AppState.currentUser.role === 'teamlead') {
        DOM.editTeam.disabled = true;
    } else {
        DOM.editTeam.disabled = false;
    }
    
    DOM.editModal.show();
}

function openReleaseModal(cubeId) {
    const seat = findSeatByCubeId(cubeId);
    if (!seat) return;
    
    AppState.selectedSeatForMove = seat;
    
    DOM.releaseCubeId.textContent = seat.CubeID;
    DOM.releaseOccupant.textContent = seat.Occupant;
    DOM.releaseTeam.textContent = seat.TeamGroup;
    
    DOM.releaseModal.show();
}

// ============================================
// Action Handlers
// ============================================
function confirmAssignSeat() {
    const seat = AppState.selectedSeatForMove;
    if (!seat) return;
    
    const occupantName = DOM.assignOccupant.value.trim();
    if (!occupantName) {
        showToast('Please enter an occupant name', 'error');
        return;
    }
    
    // Update the seat
    const index = AppState.seatingData.findIndex(s => s.CubeID === seat.CubeID);
    if (index !== -1) {
        AppState.seatingData[index].Occupant = occupantName;
        AppState.seatingData[index].Comment = DOM.assignComment.value.trim();
        AppState.seatingData[index].LastUpdated = getCurrentTimestamp();
    }
    
    DOM.assignModal.hide();
    applyFilters();
    showToast(`${occupantName} has been assigned to ${seat.CubeID}`, 'success');
}

function confirmMoveSeat() {
    const fromSeat = AppState.selectedSeatForMove;
    const toSeat = AppState.selectedTargetSeat;
    
    if (!fromSeat || !toSeat) return;
    
    const occupantName = fromSeat.Occupant;
    
    // Update the seats
    const fromIndex = AppState.seatingData.findIndex(s => s.CubeID === fromSeat.CubeID);
    const toIndex = AppState.seatingData.findIndex(s => s.CubeID === toSeat.CubeID);
    
    if (fromIndex !== -1 && toIndex !== -1) {
        // Clear the old seat
        AppState.seatingData[fromIndex].Occupant = '';
        AppState.seatingData[fromIndex].LastUpdated = getCurrentTimestamp();
        
        // Assign to new seat
        AppState.seatingData[toIndex].Occupant = occupantName;
        AppState.seatingData[toIndex].LastUpdated = getCurrentTimestamp();
    }
    
    DOM.moveModal.hide();
    applyFilters();
    showToast(`${occupantName} has been moved from ${fromSeat.CubeID} to ${toSeat.CubeID}`, 'success');
}

function confirmEditSeat() {
    const seat = AppState.selectedSeatForMove;
    if (!seat) return;
    
    const index = AppState.seatingData.findIndex(s => s.CubeID === seat.CubeID);
    if (index !== -1) {
        AppState.seatingData[index].Occupant = DOM.editOccupant.value.trim();
        if (AppState.currentUser.role === 'admin') {
            AppState.seatingData[index].TeamGroup = DOM.editTeam.value;
        }
        AppState.seatingData[index].Comment = DOM.editComment.value.trim();
        AppState.seatingData[index].LastUpdated = getCurrentTimestamp();
    }
    
    DOM.editModal.hide();
    applyFilters();
    showToast(`Seat ${seat.CubeID} has been updated`, 'success');
}

function confirmReleaseSeat() {
    const seat = AppState.selectedSeatForMove;
    if (!seat) return;
    
    const occupantName = seat.Occupant;
    
    const index = AppState.seatingData.findIndex(s => s.CubeID === seat.CubeID);
    if (index !== -1) {
        AppState.seatingData[index].Occupant = '';
        AppState.seatingData[index].LastUpdated = getCurrentTimestamp();
    }
    
    DOM.releaseModal.hide();
    applyFilters();
    showToast(`${occupantName} has been removed from ${seat.CubeID}`, 'success');
}

// ============================================
// Authentication
// ============================================
function login(role, team = null) {
    AppState.currentUser = {
        role: role,
        team: team,
        name: role === 'admin' ? 'Administrator' : `Team Lead (${team})`
    };
    
    // Update UI
    DOM.loginScreen.style.display = 'none';
    DOM.mainApp.style.display = 'block';
    
    // Update user info display
    const roleLabel = role === 'admin' 
        ? '<span class="badge bg-danger">Admin</span>' 
        : `<span class="badge bg-info">Team Lead</span> ${team}`;
    DOM.userInfo.innerHTML = `<i class="bi bi-person-circle"></i> ${roleLabel}`;
    
    // Show/hide team filter based on role
    if (role === 'teamlead') {
        DOM.teamFilterContainer.style.display = 'none';
    } else {
        DOM.teamFilterContainer.style.display = 'block';
    }
    
    applyFilters();
}

function logout() {
    AppState.currentUser = null;
    DOM.mainApp.style.display = 'none';
    DOM.loginScreen.style.display = 'flex';
    DOM.userRole.value = '';
    DOM.userTeam.value = '';
    DOM.teamSelectContainer.style.display = 'none';
}

// ============================================
// Event Listeners
// ============================================
function setupEventListeners() {
    // Login form
    DOM.loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const role = DOM.userRole.value;
        const team = DOM.userTeam.value;
        
        if (role === 'teamlead' && !team) {
            showToast('Please select your team', 'error');
            return;
        }
        
        login(role, team);
    });
    
    // Role selection change
    DOM.userRole.addEventListener('change', () => {
        if (DOM.userRole.value === 'teamlead') {
            DOM.teamSelectContainer.style.display = 'block';
        } else {
            DOM.teamSelectContainer.style.display = 'none';
        }
    });
    
    // Logout
    DOM.logoutBtn.addEventListener('click', logout);
    
    // Search
    DOM.searchInput.addEventListener('input', debounce(applyFilters, 300));
    
    // Filters
    DOM.filterFloor.addEventListener('change', applyFilters);
    DOM.filterSpaceType.addEventListener('change', applyFilters);
    DOM.filterTeam.addEventListener('change', applyFilters);
    
    // Show all / Show open buttons
    DOM.btnShowAll.addEventListener('click', () => {
        AppState.showOnlyOpen = false;
        DOM.btnShowAll.classList.add('active');
        DOM.btnShowOpen.classList.remove('active');
        applyFilters();
    });
    
    DOM.btnShowOpen.addEventListener('click', () => {
        AppState.showOnlyOpen = true;
        DOM.btnShowOpen.classList.add('active');
        DOM.btnShowAll.classList.remove('active');
        applyFilters();
    });
    
    // Modal confirmations
    DOM.confirmAssign.addEventListener('click', confirmAssignSeat);
    DOM.confirmMove.addEventListener('click', confirmMoveSeat);
    DOM.confirmEdit.addEventListener('click', confirmEditSeat);
    DOM.confirmRelease.addEventListener('click', confirmReleaseSeat);
    
    // Move modal floor filter
    DOM.moveFloorFilter.addEventListener('change', updateAvailableSeatsList);
    
    // File upload
    DOM.fileUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            loadFromExcel(file);
        }
    });
    
    // Load sample data
    DOM.loadSampleData.addEventListener('click', () => {
        loadData(SAMPLE_DATA);
        showToast('Sample data loaded successfully', 'success');
        bootstrap.Modal.getInstance(document.getElementById('uploadModal'))?.hide();
    });
    
    // Setup sorting
    setupSorting();
}

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// Configuration
// ============================================
const CONFIG = {
    // Path to the default Excel file to load on startup
    // Change this path to match your deployment location
    defaultDataFile: '../SeatingChart_Tools_App.xlsx',
    
    // Set to true to auto-load the Excel file on startup
    // Set to false to use sample data instead
    autoLoadExcel: true
};

// ============================================
// Auto-load Excel File
// ============================================
async function autoLoadExcelFile() {
    if (!CONFIG.autoLoadExcel) {
        console.log('Auto-load disabled, using sample data');
        loadData(SAMPLE_DATA);
        return;
    }
    
    try {
        console.log('Attempting to load Excel file from:', CONFIG.defaultDataFile);
        const response = await fetch(CONFIG.defaultDataFile);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const arrayBuffer = await response.arrayBuffer();
        const data = new Uint8Array(arrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        console.log('Workbook sheets:', workbook.SheetNames);
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);
        
        console.log('Raw data rows from Excel:', jsonData.length);
        console.log('First row sample:', jsonData[0]);
        console.log('Column names found:', jsonData.length > 0 ? Object.keys(jsonData[0]) : 'none');
        
        // Normalize column names and filter out empty rows
        const normalizedData = jsonData.map(row => ({
            Floor: row.Floor || row.floor || '',
            SpaceType: row.SpaceType || row['Space Type'] || row.spacetype || '',
            CubeID: row.CubeID || row['Cube ID'] || row.cubeid || '',
            Occupant: row.Occupant || row.occupant || '',
            TeamGroup: row.TeamGroup || row['Team Group'] || row.teamgroup || '',
            Status: row.Status || row.status || '',
            Comment: row.Comment || row.comment || '',
            LastUpdated: row.LastUpdated || row['Last Updated'] || getCurrentTimestamp()
        })).filter(row => row.CubeID && row.CubeID.trim() !== ''); // Filter out rows without CubeID
        
        console.log('Normalized data rows (after filtering empty):', normalizedData.length);
        
        loadData(normalizedData);
        console.log(`Successfully loaded ${normalizedData.length} records from Excel file`);
        showToast(`Loaded ${normalizedData.length} records from Excel file`, 'success');
        
    } catch (error) {
        console.warn('Could not auto-load Excel file:', error.message);
        console.log('Falling back to sample data. To load your Excel file:');
        console.log('1. Use the "Load Data" button in the app, or');
        console.log('2. Run the app from a local web server (required for auto-load)');
        
        // Fall back to sample data
        loadData(SAMPLE_DATA);
        showToast('Using sample data. Click "Load Data" to import your Excel file.', 'info');
    }
}

// ============================================
// Initialization
// ============================================
function init() {
    setupEventListeners();
    
    // Auto-load Excel file or fall back to sample data
    autoLoadExcelFile();
}

// Start the application
document.addEventListener('DOMContentLoaded', init);
