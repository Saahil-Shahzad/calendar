let currentDate = new Date();
let viewMode = 'month';
let events = {};
let selectedDate = null;

function init() {
    renderCalendar();
}

function renderCalendar() {
    if (viewMode === 'month') {
        renderMonthView();
    } else {
        renderWeekView();
    }
}

function renderMonthView() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    document.getElementById('calendarTitle').textContent =
        `${currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const grid = document.getElementById('calendarGrid');
    grid.className = 'calendar-grid month-view';
    grid.innerHTML = '';

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    dayNames.forEach(day => {
        const header = document.createElement('div');
        header.className = 'day-header';
        header.textContent = day;
        grid.appendChild(header);
    });

    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
        const cell = createDayCell(new Date(year, month - 1, prevMonthDays - i), true);
        grid.appendChild(cell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const cell = createDayCell(new Date(year, month, day), false);
        grid.appendChild(cell);
    }

    const remainingCells = 42 - (firstDayOfWeek + daysInMonth);
    for (let day = 1; day <= remainingCells; day++) {
        const cell = createDayCell(new Date(year, month + 1, day), true);
        grid.appendChild(cell);
    }
}

function renderWeekView() {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

    document.getElementById('calendarTitle').textContent =
        `Week of ${startOfWeek.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;

    const grid = document.getElementById('calendarGrid');
    grid.className = 'calendar-grid week-view';
    grid.innerHTML = '';

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    dayNames.forEach(day => {
        const header = document.createElement('div');
        header.className = 'day-header';
        header.textContent = day;
        grid.appendChild(header);
    });

    for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);
        const cell = createDayCell(date, false);
        grid.appendChild(cell);
    }
}

function createDayCell(date, isOtherMonth) {
    const cell = document.createElement('div');
    cell.className = 'day-cell' + (isOtherMonth ? ' other-month' : '');

    const dayNumber = document.createElement('div');
    dayNumber.className = 'day-number';
    dayNumber.textContent = date.getDate();
    cell.appendChild(dayNumber);

    const dateKey = getDateKey(date);
    if (events[dateKey]) {
        events[dateKey].forEach(eventName => {
            const eventDiv = document.createElement('div');
            eventDiv.className = 'event';
            eventDiv.textContent = eventName;
            cell.appendChild(eventDiv);
        });
    }

    cell.onclick = () => openModal(date);

    return cell;
}

function getDateKey(date) {
    return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function openModal(date) {
    selectedDate = date;
    document.getElementById('eventModal').style.display = 'block';
    document.getElementById('eventName').value = '';
    document.getElementById('eventName').focus();
}

function closeModal() {
    document.getElementById('eventModal').style.display = 'none';
    selectedDate = null;
}

function saveEvent() {
    const eventName = document.getElementById('eventName').value.trim();
    if (eventName && selectedDate) {
        const dateKey = getDateKey(selectedDate);
        if (!events[dateKey]) {
            events[dateKey] = [];
        }
        events[dateKey].push(eventName);
        closeModal();
        renderCalendar();
    }
}

function toggleView() {
    viewMode = viewMode === 'month' ? 'week' : 'month';
    document.querySelector('.view-toggle').textContent =
        viewMode === 'month' ? 'Switch to Week View' : 'Switch to Month View';
    renderCalendar();
}

function prevPeriod() {
    if (viewMode === 'month') {
        currentDate.setMonth(currentDate.getMonth() - 1);
    } else {
        currentDate.setDate(currentDate.getDate() - 7);
    }
    renderCalendar();
}

function nextPeriod() {
    if (viewMode === 'month') {
        currentDate.setMonth(currentDate.getMonth() + 1);
    } else {
        currentDate.setDate(currentDate.getDate() + 7);
    }
    renderCalendar();
}

function today() {
    currentDate = new Date();
    renderCalendar();
}

document.getElementById('eventName').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveEvent();
    }
});

init();