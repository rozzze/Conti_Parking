document.addEventListener('DOMContentLoaded', () => {
    const TOTAL_SPOTS = 40;
    const grid = document.getElementById('parking-grid');
    const totalCountEl = document.getElementById('total-count');
    const availableCountEl = document.getElementById('available-count');
    const occupiedCountEl = document.getElementById('occupied-count');
    
    let spots = [];
    const cars = ['🚗', '🚙', '🚘']; // Simpler car emojis for minimalist style

    // Initialize parking lot
    if (!grid) return; // Prevent error on pages without the grid

    function initParkingLot() {
        totalCountEl.textContent = TOTAL_SPOTS;
        
        for (let i = 1; i <= TOTAL_SPOTS; i++) {
            const spot = document.createElement('div');
            const isOccupied = Math.random() > 0.4;
            spot.className = `spot ${isOccupied ? 'occupied' : 'free'}`;
            spot.id = `spot-${i}`;
            
            const randomCar = cars[Math.floor(Math.random() * cars.length)];
            
            spot.innerHTML = `
                <span class="spot-number">${i}</span>
                <span class="car-icon">${randomCar}</span>
            `;
            
            grid.appendChild(spot);
            spots.push({
                element: spot,
                isOccupied: isOccupied,
                id: i
            });
        }
        
        updateStats();
    }

    function updateStats() {
        const occupied = spots.filter(s => s.isOccupied).length;
        const available = TOTAL_SPOTS - occupied;
        
        availableCountEl.textContent = available;
        occupiedCountEl.textContent = occupied;
    }

    function simulateActivity() {
        // Change fewer spots and remove pulse animation for a calmer UI
        const numChanges = Math.floor(Math.random() * 2) + 1;
        
        for (let i = 0; i < numChanges; i++) {
            const randomIndex = Math.floor(Math.random() * TOTAL_SPOTS);
            const spotData = spots[randomIndex];
            
            // Toggle state
            spotData.isOccupied = !spotData.isOccupied;
            
            const el = spotData.element;
            el.className = `spot ${spotData.isOccupied ? 'occupied' : 'free'}`;
            
            if (spotData.isOccupied) {
                const randomCar = cars[Math.floor(Math.random() * cars.length)];
                el.querySelector('.car-icon').textContent = randomCar;
            }
        }
        
        updateStats();
    }

    initParkingLot();
    
    // Simulate activity every 4 seconds
    setInterval(() => {
        simulateActivity();
    }, 4000);
});
