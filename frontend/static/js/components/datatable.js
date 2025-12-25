/**
 * LinkedEye-FinSpot DataTable Component
 * Custom data table with sorting, filtering, and pagination
 */

class DataTable {
    constructor(tableId, options = {}) {
        this.table = document.getElementById(tableId);
        this.options = {
            pageSize: options.pageSize || 20,
            sortable: options.sortable !== false,
            searchable: options.searchable !== false,
            onRowClick: options.onRowClick || null,
            columns: options.columns || [],
            data: options.data || []
        };

        this.currentPage = 1;
        this.sortColumn = null;
        this.sortDirection = 'asc';
        this.searchQuery = '';
        this.filteredData = [...this.options.data];

        this.init();
    }

    init() {
        if (!this.table) return;

        this.createStructure();
        this.bindEvents();
        this.render();
    }

    createStructure() {
        this.table.innerHTML = `
            <div class="datatable-header">
                ${this.options.searchable ? `
                    <div class="datatable-search">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Search..." class="datatable-search-input">
                    </div>
                ` : ''}
                <div class="datatable-actions"></div>
            </div>
            <div class="table-wrapper">
                <table class="data-table">
                    <thead></thead>
                    <tbody></tbody>
                </table>
            </div>
            <div class="datatable-footer">
                <div class="datatable-info"></div>
                <div class="pagination"></div>
            </div>
        `;

        this.thead = this.table.querySelector('thead');
        this.tbody = this.table.querySelector('tbody');
        this.pagination = this.table.querySelector('.pagination');
        this.info = this.table.querySelector('.datatable-info');
        this.searchInput = this.table.querySelector('.datatable-search-input');
    }

    bindEvents() {
        // Search
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase();
                this.currentPage = 1;
                this.filterData();
                this.render();
            });
        }

        // Row click
        this.tbody.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            if (row && this.options.onRowClick) {
                const index = parseInt(row.dataset.index);
                this.options.onRowClick(this.filteredData[index], index);
            }
        });
    }

    filterData() {
        if (!this.searchQuery) {
            this.filteredData = [...this.options.data];
        } else {
            this.filteredData = this.options.data.filter(row => {
                return Object.values(row).some(value =>
                    String(value).toLowerCase().includes(this.searchQuery)
                );
            });
        }

        if (this.sortColumn !== null) {
            this.sortData();
        }
    }

    sortData() {
        const column = this.options.columns[this.sortColumn];
        if (!column) return;

        this.filteredData.sort((a, b) => {
            let aVal = a[column.field];
            let bVal = b[column.field];

            if (column.type === 'number') {
                aVal = parseFloat(aVal) || 0;
                bVal = parseFloat(bVal) || 0;
            } else if (column.type === 'date') {
                aVal = new Date(aVal);
                bVal = new Date(bVal);
            } else {
                aVal = String(aVal).toLowerCase();
                bVal = String(bVal).toLowerCase();
            }

            if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
            if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    }

    render() {
        this.renderHeader();
        this.renderBody();
        this.renderPagination();
        this.renderInfo();
    }

    renderHeader() {
        const headerRow = document.createElement('tr');

        this.options.columns.forEach((column, index) => {
            const th = document.createElement('th');
            th.textContent = column.title;

            if (this.options.sortable && column.sortable !== false) {
                th.classList.add('sortable');
                th.innerHTML += ` <i class="fas fa-sort"></i>`;

                if (this.sortColumn === index) {
                    th.classList.add('sorted');
                    th.querySelector('i').className = `fas fa-sort-${this.sortDirection === 'asc' ? 'up' : 'down'}`;
                }

                th.addEventListener('click', () => {
                    if (this.sortColumn === index) {
                        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
                    } else {
                        this.sortColumn = index;
                        this.sortDirection = 'asc';
                    }
                    this.sortData();
                    this.render();
                });
            }

            headerRow.appendChild(th);
        });

        this.thead.innerHTML = '';
        this.thead.appendChild(headerRow);
    }

    renderBody() {
        const start = (this.currentPage - 1) * this.options.pageSize;
        const end = start + this.options.pageSize;
        const pageData = this.filteredData.slice(start, end);

        this.tbody.innerHTML = '';

        if (pageData.length === 0) {
            const emptyRow = document.createElement('tr');
            emptyRow.innerHTML = `
                <td colspan="${this.options.columns.length}" class="text-center">
                    <div class="empty-state">
                        <i class="fas fa-inbox empty-state-icon"></i>
                        <p>No data available</p>
                    </div>
                </td>
            `;
            this.tbody.appendChild(emptyRow);
            return;
        }

        pageData.forEach((row, index) => {
            const tr = document.createElement('tr');
            tr.dataset.index = start + index;

            this.options.columns.forEach(column => {
                const td = document.createElement('td');
                const value = row[column.field];

                if (column.render) {
                    td.innerHTML = column.render(value, row);
                } else {
                    td.textContent = value;
                }

                tr.appendChild(td);
            });

            this.tbody.appendChild(tr);
        });
    }

    renderPagination() {
        const totalPages = Math.ceil(this.filteredData.length / this.options.pageSize);

        if (totalPages <= 1) {
            this.pagination.innerHTML = '';
            return;
        }

        let html = '';

        // Previous button
        html += `<div class="pagination-item ${this.currentPage === 1 ? 'disabled' : ''}" data-page="${this.currentPage - 1}">
            <i class="fas fa-chevron-left"></i>
        </div>`;

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= this.currentPage - 2 && i <= this.currentPage + 2)) {
                html += `<div class="pagination-item ${i === this.currentPage ? 'active' : ''}" data-page="${i}">${i}</div>`;
            } else if (i === this.currentPage - 3 || i === this.currentPage + 3) {
                html += `<div class="pagination-item disabled">...</div>`;
            }
        }

        // Next button
        html += `<div class="pagination-item ${this.currentPage === totalPages ? 'disabled' : ''}" data-page="${this.currentPage + 1}">
            <i class="fas fa-chevron-right"></i>
        </div>`;

        this.pagination.innerHTML = html;

        // Bind pagination events
        this.pagination.querySelectorAll('.pagination-item:not(.disabled)').forEach(item => {
            item.addEventListener('click', () => {
                const page = parseInt(item.dataset.page);
                if (page >= 1 && page <= totalPages) {
                    this.currentPage = page;
                    this.render();
                }
            });
        });
    }

    renderInfo() {
        const start = (this.currentPage - 1) * this.options.pageSize + 1;
        const end = Math.min(this.currentPage * this.options.pageSize, this.filteredData.length);
        const total = this.filteredData.length;

        this.info.textContent = `Showing ${start} to ${end} of ${total} entries`;
    }

    setData(data) {
        this.options.data = data;
        this.currentPage = 1;
        this.filterData();
        this.render();
    }

    refresh() {
        this.filterData();
        this.render();
    }
}

// Export
window.DataTable = DataTable;
