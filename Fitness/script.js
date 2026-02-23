// // --- STATE MANAGEMENT ---
// let currentUser = null;
// let userData = {};
// let isLoginMode = true;

// // --- 1. AUTHENTICATION MODULE ---
// function toggleAuthMode() {
//     isLoginMode = !isLoginMode;
//     document.getElementById('auth-name').style.display = isLoginMode ? 'none' : 'block';
//     document.getElementById('auth-btn').innerText = isLoginMode ? 'Login' : 'Register';
//     document.getElementById('auth-toggle-text').innerText = isLoginMode ? "Don't have an account? Register" : "Already have an account? Login";
// }

// function handleAuth() {
//     const email = document.getElementById('auth-email').value;
//     const pass = document.getElementById('auth-pass').value;
//     const name = document.getElementById('auth-name').value;

//     if (!email || !pass || (!isLoginMode && !name)) return alert("Fill all fields");

//     if (isLoginMode) {
//         const stored = JSON.parse(localStorage.getItem(`user_${email}`));
//         if (stored && stored.pass === pass) {
//             currentUser = email;
//             userData = stored;
//             loginSuccess();
//         } else alert("Invalid credentials");
//     } else {
//         if (localStorage.getItem(`user_${email}`)) return alert("User exists!");
//         userData = { email, pass, name, steps: 0, water: 0, caloriesEaten: 0, weightHistory: [], profile: { age: 25, height: 170, weight: 70, goal: 'maintain' } };
//         localStorage.setItem(`user_${email}`, JSON.stringify(userData));
//         currentUser = email;
//         loginSuccess();
//     }
// }

// function loginSuccess() {
//     localStorage.setItem('activeUser', currentUser);
//     document.getElementById('auth-overlay').style.display = 'none';
//     refreshUI();
// }

// function logout() {
//     localStorage.removeItem('activeUser');
//     location.reload();
// }

// // Check session on load
// window.onload = () => {
//     const active = localStorage.getItem('activeUser');
//     if (active) {
//         currentUser = active;
//         userData = JSON.parse(localStorage.getItem(`user_${active}`));
//         document.getElementById('auth-overlay').style.display = 'none';
//         refreshUI();
//     }
// };

// function saveData() {
//     localStorage.setItem(`user_${currentUser}`, JSON.stringify(userData));
//     refreshUI();
// }

// // --- NAVIGATION ---
// function switchTab(tabId, element) {
//     document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
//     element.classList.add('active');
//     document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));
//     document.getElementById(tabId).classList.add('active');

//     const titles = { 'dashboard': 'Dashboard', 'workouts': 'Workouts', 'diet': 'Diet Planner', 'progress': 'Progress', 'profile': 'Profile' };
//     document.getElementById('header-title').innerText = titles[tabId];
    
//     if(tabId === 'progress') renderChart(); // Render chart when tab opens
//     if(tabId === 'workouts') loadWorkouts();
// }

// // --- 2. DASHBOARD MODULE ---
// function addSteps() {
//     const steps = parseInt(document.getElementById('manual-steps').value) || 0;
//     userData.steps += steps;
//     document.getElementById('manual-steps').value = '';
//     saveData();
// }

// function updateWater(amount) {
//     userData.water = Math.max(0, Math.min(15, userData.water + amount));
//     saveData();
// }

// function calculateBMI() {
//     const { weight, height } = userData.profile;
//     const hMeters = height / 100;
//     const bmi = (weight / (hMeters * hMeters)).toFixed(1);
//     let category = bmi < 18.5 ? "Underweight" : bmi < 24.9 ? "Normal" : bmi < 29.9 ? "Overweight" : "Obese";
//     document.getElementById('bmi-result').innerText = `BMI: ${bmi} (${category})`;
// }

// // --- 3. WORKOUT MODULE ---
// const workoutData = {
//     beginner: [{n: "Jumping Jacks", r: "3x15"}, {n: "Knee Pushups", r: "3x10"}, {n: "Squats", r: "3x12"}],
//     intermediate: [{n: "Burpees", r: "3x15"}, {n: "Standard Pushups", r: "3x15"}, {n: "Lunges", r: "3x20"}],
//     advanced: [{n: "Jump Squats", r: "4x20"}, {n: "Diamond Pushups", r: "4x15"}, {n: "Plank", r: "3x 1 min"}]
// };

// function loadWorkouts() {
//     const level = document.getElementById('workout-level').value;
//     const list = document.getElementById('workout-list');
//     list.innerHTML = workoutData[level].map(w => `
//         <div class="workout-item">
//             <div class="workout-img"><i class="fas fa-dumbbell"></i></div>
//             <div><h4>${w.n}</h4><p class="text-sm text-light">${w.r}</p></div>
//         </div>
//     `).join('');
// }

// let timerInt, timeLeft = 300, isTimerRunning = false;
// function toggleTimer() {
//     const btn = document.getElementById('timer-btn');
//     const display = document.getElementById('timer-display');
    
//     if (!isTimerRunning) {
//         isTimerRunning = true;
//         btn.innerText = "Stop Workout";
//         btn.classList.add('btn-danger');
//         display.style.display = 'block';
        
//         timerInt = setInterval(() => {
//             timeLeft--;
//             const m = String(Math.floor(timeLeft/60)).padStart(2,'0');
//             const s = String(timeLeft%60).padStart(2,'0');
//             display.innerText = `${m}:${s}`;
//             if(timeLeft <= 0) { toggleTimer(); alert("Workout Complete!"); timeLeft = 300; }
//         }, 1000);
//     } else {
//         isTimerRunning = false;
//         clearInterval(timerInt);
//         btn.innerText = "Start 5 Min Workout";
//         btn.classList.remove('btn-danger');
//         display.style.display = 'none';
//         timeLeft = 300; // Reset
//     }
// }

// // --- 4. DIET PLANNER MODULE ---
// function updateDietCalc() {
//     // Basic BMR calculation (Mifflin-St Jeor approx)
//     const { weight, height, age, goal } = userData.profile;
//     let bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5; 
//     let tdee = bmr * 1.2; // Sedentary multiplier
    
//     if(goal === 'lose') tdee -= 500;
//     if(goal === 'gain') tdee += 500;
    
//     document.getElementById('calorie-target').innerText = `${Math.round(tdee)} kcal`;
//     loadMealPlan();
// }

// function logFood() {
//     const cal = parseInt(document.getElementById('calories-eaten').value) || 0;
//     userData.caloriesEaten += cal;
//     document.getElementById('calories-eaten').value = '';
//     saveData();
// }

// function loadMealPlan() {
//     const pref = document.getElementById('diet-pref').value;
//     const meals = pref === 'veg' 
//         ? ['Oatmeal & Almonds', 'Quinoa Salad & Paneer', 'Lentil Soup'] 
//         : ['Eggs & Toast', 'Chicken Breast & Rice', 'Grilled Fish & Veggies'];
    
//     document.getElementById('meal-list').innerHTML = `
//         <li><strong>Breakfast:</strong> ${meals[0]}</li>
//         <li><strong>Lunch:</strong> ${meals[1]}</li>
//         <li><strong>Dinner:</strong> ${meals[2]}</li>
//     `;
// }

// // --- 5. PROGRESS TRACKER MODULE ---
// let chartInstance = null;
// function logWeight() {
//     const w = parseFloat(document.getElementById('new-weight').value);
//     if(w) {
//         const date = new Date().toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
//         userData.weightHistory.push({ date, weight: w });
//         userData.profile.weight = w; // Update current weight
//         document.getElementById('new-weight').value = '';
//         saveData();
//         renderChart();
//     }
// }

// function renderChart() {
//     const ctx = document.getElementById('weightChart').getContext('2d');
//     if(chartInstance) chartInstance.destroy();
    
//     // Get last 7 entries
//     const history = userData.weightHistory.slice(-7);
//     const labels = history.length ? history.map(h => h.date) : ['No Data'];
//     const data = history.length ? history.map(h => h.weight) : [userData.profile.weight];

//     chartInstance = new Chart(ctx, {
//         type: 'line',
//         data: {
//             labels: labels,
//             datasets: [{
//                 label: 'Weight (kg)',
//                 data: data,
//                 borderColor: '#10b981',
//                 backgroundColor: 'rgba(16, 185, 129, 0.2)',
//                 borderWidth: 2, fill: true, tension: 0.3
//             }]
//         },
//         options: { scales: { y: { beginAtZero: false } } }
//     });
// }

// // --- 6. PROFILE MODULE ---
// function saveProfile() {
//     userData.profile.age = parseInt(document.getElementById('prof-age').value);
//     userData.profile.height = parseInt(document.getElementById('prof-height').value);
//     userData.profile.weight = parseFloat(document.getElementById('prof-weight').value);
//     userData.profile.goal = document.getElementById('prof-goal').value;
//     saveData();
//     alert("Profile Updated!");
// }

// // --- UI REFRESH ---
// function refreshUI() {
//     if(!userData) return;
    
//     // Dashboard updates
//     document.getElementById('step-display').innerText = userData.steps;
//     document.getElementById('cal-burned-display').innerText = Math.round(userData.steps * 0.04); // ~0.04 kcal per step
//     document.getElementById('water-count').innerText = userData.water;
    
//     // Diet updates
//     document.getElementById('eaten-display').innerText = userData.caloriesEaten;
//     updateDietCalc();

//     // Profile updates
//     document.getElementById('profile-name').innerText = userData.name;
//     document.getElementById('profile-email').innerText = userData.email;
//     document.getElementById('prof-age').value = userData.profile.age;
//     document.getElementById('prof-height').value = userData.profile.height;
//     document.getElementById('prof-weight').value = userData.profile.weight;
//     document.getElementById('prof-goal').value = userData.profile.goal;
//     // --- 7. RESET DAILY STATS ---
// function resetDailyStats() {
//     // Ask the user for confirmation before resetting
//     const isConfirmed = confirm("Are you sure you want to reset your steps, water, and calories for today? Your weight history will not be affected.");
    
//     if (isConfirmed) {
//         // Reset the daily values to zero
//         userData.steps = 0;
//         userData.water = 0;
//         userData.caloriesEaten = 0;
        
//         // Save to LocalStorage and update the screen
//         saveData(); 
//         alert("Daily stats have been reset to zero.");
//     }
// }
// }