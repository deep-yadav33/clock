function updateClock() {
    const now = new Date();
    
    // Time
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    // AM/PM
    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // Convert to 12-hour format
    
    // Add leading zeros
    const displayHours = String(hours).padStart(2, '0');
    const displayMinutes = String(minutes).padStart(2, '0');
    const displaySeconds = String(seconds).padStart(2, '0');
    
    // Update time
    document.getElementById('time').textContent = 
        `${displayHours}:${displayMinutes}:${displaySeconds}`;
    document.getElementById('period').textContent = period;
    
    // Date
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();
    
    // Update date displays
    document.getElementById('date').textContent = 
        `${monthName} ${date}, ${year}`;
    document.getElementById('day').textContent = dayName;
    document.getElementById('month').textContent = monthName;
}

// Update every second
setInterval(updateClock, 1000);
updateClock(); // Initial call
