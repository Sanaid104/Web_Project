// Career data with roadmaps, resources, and quizzes
const careerData = {
    'web-development': {
        title: 'Web Development',
        roadmap: [
            { name: 'HTML Basics', completed: false, docs: 'https://developer.mozilla.org/en-US/docs/Web/HTML', videos: ['dQw4w9WgXcQ', 'UB1O30fR-EE'], courses: ['https://www.udemy.com/course/html-tutorial/', 'https://www.coursera.org/learn/html'] },
            { name: 'CSS Styling', completed: false, docs: 'https://developer.mozilla.org/en-US/docs/Web/CSS', videos: ['1Rs2ND1ryYc', 'yfoY53OXIgo'], courses: ['https://www.udemy.com/course/css-the-complete-guide/', 'https://www.coursera.org/learn/css'] },
            { name: 'JavaScript Fundamentals', completed: false, docs: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', videos: ['W6NZfCO5SIk', 'hdI2bqOjy3c'], courses: ['https://www.udemy.com/course/javascript-the-complete-guide/', 'https://www.coursera.org/learn/javascript'] },
            { name: 'React Framework', completed: false, docs: 'https://react.dev/', videos: ['DLX62G4lc44', 'bMknfKXIFA8'], courses: ['https://www.udemy.com/course/react-the-complete-guide/', 'https://www.coursera.org/learn/react'] },
            { name: 'Node.js Backend', completed: false, docs: 'https://nodejs.org/docs', videos: ['TlB_eW5MtYY', 'fBNz5xFKGxE'], courses: ['https://www.udemy.com/course/nodejs-the-complete-guide/', 'https://www.coursera.org/learn/server-side-nodejs'] }
        ],
        quizzes: {
            'HTML Basics': [
                { q: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Markup Language'], correct: 0 },
                { q: 'Which tag is used for the largest heading?', options: ['<h6>', '<heading>', '<h1>', '<head>'], correct: 2 },
                { q: 'What is the correct HTML for creating a hyperlink?', options: ['<a url="http://www.example.com">Example</a>', '<a href="http://www.example.com">Example</a>', '<a>http://www.example.com</a>', '<link>http://www.example.com</link>'], correct: 1 },
                { q: 'Which HTML attribute is used to define inline styles?', options: ['styles', 'style', 'class', 'font'], correct: 1 },
                { q: 'What is the correct HTML element for inserting a line break?', options: ['<break>', '<br>', '<lb>', '<line>'], correct: 1 },
                { q: 'Which HTML element defines the title of a document?', options: ['<meta>', '<title>', '<head>', '<header>'], correct: 1 },
                { q: 'What is the correct HTML element for playing video files?', options: ['<movie>', '<media>', '<video>', '<film>'], correct: 2 },
                { q: 'Which HTML element is used to specify a footer for a document?', options: ['<bottom>', '<footer>', '<foot>', '<end>'], correct: 1 },
                { q: 'What is the correct HTML for making a checkbox?', options: ['<input type="check">', '<checkbox>', '<input type="checkbox">', '<check>'], correct: 2 },
                { q: 'Which HTML element is used to define important text?', options: ['<important>', '<b>', '<strong>', '<i>'], correct: 2 }
            ],
            'CSS Styling': [
                { q: 'What does CSS stand for?', options: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style Sheets', 'Colorful Style Sheets'], correct: 1 },
                { q: 'Which property is used to change the background color?', options: ['color', 'bgcolor', 'background-color', 'background'], correct: 2 },
                { q: 'How do you add a comment in CSS?', options: ['// this is a comment', '/* this is a comment */', '<!-- this is a comment -->', 'this is a comment'], correct: 1 },
                { q: 'Which property is used to change the font of an element?', options: ['font-style', 'font-weight', 'font-family', 'font-size'], correct: 2 },
                { q: 'How do you make each word in a text start with a capital letter?', options: ['text-transform: capitalize', 'text-transform: uppercase', 'text-transform: lowercase', 'text-transform: none'], correct: 0 },
                { q: 'Which property is used to change the left margin of an element?', options: ['margin-left', 'padding-left', 'indent', 'left-margin'], correct: 0 },
                { q: 'How do you make a list that lists its items with squares?', options: ['list-style-type: square', 'list: square', 'list-type: square', 'list-style: square'], correct: 0 },
                { q: 'Which property is used to change the text color?', options: ['text-color', 'color', 'font-color', 'text-style'], correct: 1 },
                { q: 'How do you select an element with id "demo"?', options: ['#demo', '.demo', 'demo', '*demo'], correct: 0 },
                { q: 'Which property is used to set the spacing between lines?', options: ['line-height', 'spacing', 'line-spacing', 'text-spacing'], correct: 0 }
            ]
        }
    },
    'data-science': {
        title: 'Data Science',
        roadmap: [
            { name: 'Python Basics', completed: false, docs: 'https://docs.python.org/3/', videos: ['rfscVS0vtbw', 'kqtD5dpn9C8'], courses: ['https://www.udemy.com/course/python-for-data-science/', 'https://www.coursera.org/learn/python'] },
            { name: 'Pandas & NumPy', completed: false, docs: 'https://pandas.pydata.org/docs/', videos: ['vmEHCJofslg', 'QUT1VVRlwyk'], courses: ['https://www.udemy.com/course/data-analysis-with-pandas/', 'https://www.coursera.org/learn/data-analysis-python'] },
            { name: 'Data Visualization', completed: false, docs: 'https://matplotlib.org/', videos: ['3Xc3CA655Y4', 'DAQNHzOcO5A'], courses: ['https://www.udemy.com/course/python-for-data-visualization/', 'https://www.coursera.org/learn/python-plotting'] },
            { name: 'Machine Learning Basics', completed: false, docs: 'https://scikit-learn.org/', videos: ['aircAruvnKk', 'JcI5V1wxaAc'], courses: ['https://www.udemy.com/course/machinelearning/', 'https://www.coursera.org/learn/machine-learning'] },
            { name: 'Advanced ML & Deep Learning', completed: false, docs: 'https://www.tensorflow.org/', videos: ['tPYj3fFJGjk', 'aircAruvnKk'], courses: ['https://www.udemy.com/course/deeplearning/', 'https://www.coursera.org/specializations/deep-learning'] }
        ],
        quizzes: {
            'Python Basics': [
                { q: 'What is the correct way to create a function in Python?', options: ['function myfunction():', 'def myfunction():', 'create myfunction():', 'function = myfunction():'], correct: 1 },
                { q: 'Which method can be used to return a string in upper case letters?', options: ['upper()', 'uppercase()', 'upperCase()', 'toUpperCase()'], correct: 0 },
                { q: 'What is the correct syntax to output "Hello World" in Python?', options: ['print("Hello World")', 'echo("Hello World")', 'p("Hello World")', 'printf("Hello World")'], correct: 0 },
                { q: 'How do you insert COMMENTS in Python code?', options: ['//This is a comment', '#This is a comment', '/*This is a comment*/', '<!--This is a comment-->'], correct: 1 },
                { q: 'Which collection is ordered, changeable, and allows duplicate members?', options: ['LIST', 'TUPLE', 'SET', 'DICTIONARY'], correct: 0 },
                { q: 'What is the correct file extension for Python files?', options: ['.pyth', '.py', '.pt', '.python'], correct: 1 },
                { q: 'Which operator is used to multiply numbers?', options: ['*', 'x', '#', '%'], correct: 0 },
                { q: 'Which method can be used to find the length of a list?', options: ['len()', 'length()', 'size()', 'count()'], correct: 0 },
                { q: 'What is the correct way to create a variable in Python?', options: ['x = 5', 'var x = 5', 'int x = 5', 'x := 5'], correct: 0 },
                { q: 'Which statement is used to stop a loop?', options: ['stop', 'break', 'exit', 'return'], correct: 1 }
            ]
        }
    },
    'mobile-development': {
        title: 'Mobile Development',
        roadmap: [
            { name: 'React Native Basics', completed: false, docs: 'https://reactnative.dev/docs/getting-started', videos: ['0-S5a0eXPoc', 'VozPNrt-LfE'], courses: ['https://www.udemy.com/course/react-native/', 'https://www.coursera.org/learn/react-native'] },
            { name: 'Flutter Development', completed: false, docs: 'https://flutter.dev/docs', videos: ['1gDhl4leEzA', 'x0uinJxNQmg'], courses: ['https://www.udemy.com/course/flutter-bootcamp/', 'https://www.coursera.org/learn/flutter'] },
            { name: 'iOS Development', completed: false, docs: 'https://developer.apple.com/documentation/', videos: ['yuo6-TJR4Gg', 'CwA1VWPv6gw'], courses: ['https://www.udemy.com/course/ios-13-app-development/', 'https://www.coursera.org/learn/ios-app-development'] },
            { name: 'Android Development', completed: false, docs: 'https://developer.android.com/docs', videos: ['fis26HvvrII', 'eIrMbAQSU34'], courses: ['https://www.udemy.com/course/android-development/', 'https://www.coursera.org/learn/android-app-development'] }
        ],
        quizzes: {}
    },
    'cybersecurity': {
        title: 'Cybersecurity',
        roadmap: [
            { name: 'Network Security Basics', completed: false, docs: 'https://owasp.org/', videos: ['inNaDv9J3fM', '3b0e5lO9R5g'], courses: ['https://www.udemy.com/course/network-security/', 'https://www.coursera.org/learn/network-security'] },
            { name: 'Ethical Hacking', completed: false, docs: 'https://www.owasp.org/index.php/Main_Page', videos: ['3Kq1MIfTWCE', '2VSNFy8wZqM'], courses: ['https://www.udemy.com/course/ethical-hacking/', 'https://www.coursera.org/learn/ethical-hacking'] },
            { name: 'Penetration Testing', completed: false, docs: 'https://www.owasp.org/', videos: ['3Kq1MIfTWCE', '2VSNFy8wZqM'], courses: ['https://www.udemy.com/course/penetration-testing/', 'https://www.coursera.org/learn/penetration-testing'] }
        ],
        quizzes: {}
    },
    'cloud-computing': {
        title: 'Cloud Computing',
        roadmap: [
            { name: 'AWS Fundamentals', completed: false, docs: 'https://docs.aws.amazon.com/', videos: ['ulprqHHWlng', 'Ia-UEYYR44s'], courses: ['https://www.udemy.com/course/aws-certified-solutions-architect-associate/', 'https://www.coursera.org/learn/aws-cloud-technologies'] },
            { name: 'Azure Basics', completed: false, docs: 'https://docs.microsoft.com/azure/', videos: ['3hHmUx2z3XU', 'NPeUen0Z0ps'], courses: ['https://www.udemy.com/course/azure-fundamentals/', 'https://www.coursera.org/learn/azure-fundamentals'] },
            { name: 'DevOps Practices', completed: false, docs: 'https://www.docker.com/', videos: ['fqMOX6JJhGo', '0qCR2g8Q4Y8'], courses: ['https://www.udemy.com/course/devops-docker/', 'https://www.coursera.org/learn/devops'] }
        ],
        quizzes: {}
    },
    'ai-ml': {
        title: 'AI & Machine Learning',
        roadmap: [
            { name: 'Machine Learning Fundamentals', completed: false, docs: 'https://scikit-learn.org/', videos: ['aircAruvnKk', 'JcI5V1wxaAc'], courses: ['https://www.udemy.com/course/machinelearning/', 'https://www.coursera.org/learn/machine-learning'] },
            { name: 'Deep Learning with TensorFlow', completed: false, docs: 'https://www.tensorflow.org/', videos: ['tPYj3fFJGjk', 'aircAruvnKk'], courses: ['https://www.udemy.com/course/deeplearning/', 'https://www.coursera.org/specializations/deep-learning'] },
            { name: 'Neural Networks', completed: false, docs: 'https://www.tensorflow.org/', videos: ['aircAruvnKk', 'tPYj3fFJGjk'], courses: ['https://www.udemy.com/course/neural-networks/', 'https://www.coursera.org/learn/neural-networks'] }
        ],
        quizzes: {}
    }
};

let currentCareer = null;
let currentTopicIndex = 0;
let streakCount = 0;
let userProgress = {};
let currentUser = null;

// Initialize
function init() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showApp();
    } else {
        showLogin();
        initializeGoogleSignIn();
    }
}

// Show login page
function showLogin() {
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('mainHeader').style.display = 'none';
    document.querySelectorAll('.page').forEach(page => {
        if (page.id !== 'loginPage') {
            page.classList.remove('active');
        }
    });
}

// Show app (main content)
function showApp() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('mainHeader').style.display = 'flex';
    document.getElementById('userInfo').style.display = 'block';
    document.getElementById('userName').textContent = currentUser.name || currentUser.username;
    
    loadProgress();
    updateStreak();
    checkStreak();
    
    // Show career selection if no page is active
    if (!document.querySelector('.page.active')) {
        showPage('careerSelection');
    }
}

// Current auth mode (login or signup)
let authMode = 'login';

// Switch between login and signup tabs
function switchTab(mode) {
    authMode = mode;
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const confirmPasswordInput = document.getElementById('confirmPasswordInput');
    const authButton = document.getElementById('authButton');
    const loginTitle = document.getElementById('loginTitle');
    
    // Update tab styles
    if (mode === 'login') {
        loginTab.classList.add('active');
        loginTab.style.borderBottomColor = '#667eea';
        loginTab.style.color = '#667eea';
        signupTab.classList.remove('active');
        signupTab.style.borderBottomColor = 'transparent';
        signupTab.style.color = '#718096';
        
        // Hide signup fields
        nameInput.style.display = 'none';
        emailInput.style.display = 'none';
        confirmPasswordInput.style.display = 'none';
        nameInput.removeAttribute('required');
        emailInput.removeAttribute('required');
        confirmPasswordInput.removeAttribute('required');
        
        authButton.textContent = 'Login →';
        loginTitle.textContent = 'Sign in to CareerPath';
    } else {
        signupTab.classList.add('active');
        signupTab.style.borderBottomColor = '#667eea';
        signupTab.style.color = '#667eea';
        loginTab.classList.remove('active');
        loginTab.style.borderBottomColor = 'transparent';
        loginTab.style.color = '#718096';
        
        // Show signup fields
        nameInput.style.display = 'block';
        emailInput.style.display = 'block';
        confirmPasswordInput.style.display = 'block';
        nameInput.setAttribute('required', 'required');
        emailInput.setAttribute('required', 'required');
        confirmPasswordInput.setAttribute('required', 'required');
        
        authButton.textContent = 'Sign Up →';
        loginTitle.textContent = 'Create Your Account';
    }
    
    // Clear form and error
    document.getElementById('usernameInput').value = '';
    document.getElementById('nameInput').value = '';
    document.getElementById('emailInput').value = '';
    document.getElementById('passwordInput').value = '';
    document.getElementById('confirmPasswordInput').value = '';
    hideError();
}

// Handle authentication (login or signup)
function handleAuth() {
    const username = document.getElementById('usernameInput').value.trim();
    const password = document.getElementById('passwordInput').value;
    
    if (!username || !password) {
        showError('Please fill in all required fields');
        return;
    }
    
    if (authMode === 'signup') {
        // Signup logic
        const name = document.getElementById('nameInput').value.trim();
        const email = document.getElementById('emailInput').value.trim();
        const confirmPassword = document.getElementById('confirmPasswordInput').value;
        
        if (!name || !email) {
            showError('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('Please enter a valid email address');
            return;
        }
        
        // Password validation
        if (password.length < 6) {
            showError('Password must be at least 6 characters long');
            return;
        }
        
        if (password !== confirmPassword) {
            showError('Passwords do not match');
            return;
        }
        
        // Check if username already exists
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        if (users[username]) {
            showError('Username already exists. Please choose another one.');
            return;
        }
        
        // Store user data (in a real app, password should be hashed)
        users[username] = {
            name: name,
            email: email,
            password: password, // In production, this should be hashed
            createdAt: new Date().toISOString()
        };
        
        localStorage.setItem('users', JSON.stringify(users));
        
        // Set current user
        currentUser = {
            username: username,
            name: name,
            email: email
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        hideError();
        showApp();
        
    } else {
        // Login logic
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        const user = users[username];
        
        if (!user) {
            showError('Invalid username or password');
            return;
        }
        
        if (user.password !== password) {
            showError('Invalid username or password');
            return;
        }
        
        // Set current user
        currentUser = {
            username: username,
            name: user.name,
            email: user.email
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        hideError();
        showApp();
    }
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Hide error message
function hideError() {
    document.getElementById('errorMessage').style.display = 'none';
}

// Initialize Google Sign-In
function initializeGoogleSignIn() {
    // Wait for Google script to load
    const checkGoogle = setInterval(() => {
        if (typeof google !== 'undefined' && google.accounts) {
            clearInterval(checkGoogle);
            
            const clientId = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
            
            if (clientId !== 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com') {
                try {
                    google.accounts.id.initialize({
                        client_id: clientId,
                        callback: handleCredentialResponse,
                        auto_select: false,
                        cancel_on_tap_outside: true
                    });
                    
                    google.accounts.id.renderButton(
                        document.getElementById('googleSignInButton'),
                        {
                            theme: 'outline',
                            size: 'large',
                            width: 300,
                            text: 'signin_with',
                            shape: 'pill',
                            logo_alignment: 'left'
                        }
                    );
                } catch (error) {
                    console.error('Google Sign-In error:', error);
                    document.getElementById('googleSignInButton').style.display = 'none';
                }
            } else {
                // Hide Google Sign-In if not configured
                document.getElementById('googleSignInButton').style.display = 'none';
            }
        }
    }, 100);
    
    // Timeout after 5 seconds
    setTimeout(() => {
        clearInterval(checkGoogle);
        if (typeof google === 'undefined' || !google.accounts) {
            document.getElementById('googleSignInButton').style.display = 'none';
        }
    }, 5000);
}

// Handle Google Sign-In response
function handleCredentialResponse(response) {
    // Decode the JWT token to get user info
    const base64Url = response.credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    
    const userData = JSON.parse(jsonPayload);
    
    // Generate username from email
    const username = userData.email.split('@')[0] + '_google';
    
    // Store user data
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (!users[username]) {
        users[username] = {
            name: userData.name,
            email: userData.email,
            password: null, // Google users don't have password
            createdAt: new Date().toISOString(),
            isGoogleUser: true
        };
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // Set current user
    currentUser = {
        username: username,
        name: userData.name,
        email: userData.email
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    hideError();
    showApp();
}


// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        showLogin();
        // Reset login form
        document.getElementById('usernameInput').value = '';
        document.getElementById('nameInput').value = '';
        document.getElementById('emailInput').value = '';
        document.getElementById('passwordInput').value = '';
        document.getElementById('confirmPasswordInput').value = '';
        hideError();
        switchTab('login');
        initializeGoogleSignIn();
    }
}

// Load user progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('careerProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
    }
    const savedStreak = localStorage.getItem('streakCount');
    if (savedStreak) {
        streakCount = parseInt(savedStreak);
    }
    const lastDate = localStorage.getItem('lastStudyDate');
    if (lastDate) {
        const today = new Date().toDateString();
        if (lastDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            if (lastDate !== yesterday.toDateString()) {
                streakCount = 0;
            }
        }
    }
}

// Save progress
function saveProgress() {
    localStorage.setItem('careerProgress', JSON.stringify(userProgress));
    localStorage.setItem('streakCount', streakCount.toString());
    localStorage.setItem('lastStudyDate', new Date().toDateString());
}

// Update streak display
function updateStreak() {
    document.getElementById('streakCount').textContent = streakCount;
}

// Check and update streak
function checkStreak() {
    const lastDate = localStorage.getItem('lastStudyDate');
    const today = new Date().toDateString();
    
    if (!lastDate || lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastDate === yesterday.toDateString()) {
            streakCount++;
        } else if (lastDate !== today) {
            streakCount = 1;
        }
        saveProgress();
        updateStreak();
    }
}

// Select career
function selectCareer(career) {
    currentCareer = career;
    showRoadmap();
}

// Show roadmap
function showRoadmap() {
    const career = careerData[currentCareer];
    document.getElementById('roadmapTitle').textContent = career.title + ' Roadmap';
    
    const roadmapContent = document.getElementById('roadmapContent');
    roadmapContent.innerHTML = '';
    
    const progress = userProgress[currentCareer] || {};
    let completedCount = 0;
    
    career.roadmap.forEach((topic, index) => {
        const isCompleted = progress[topic.name] || false;
        if (isCompleted) completedCount++;
        
        const item = document.createElement('div');
        item.className = `roadmap-item ${isCompleted ? 'completed' : ''}`;
        item.innerHTML = `
            <div>
                <h3>${index + 1}. ${topic.name}</h3>
                ${isCompleted ? '<span class="completion-badge">✓ Completed</span>' : ''}
            </div>
            <button class="btn" onclick="startTopic(${index})">${isCompleted ? 'Review' : 'Start'}</button>
        `;
        roadmapContent.appendChild(item);
    });
    
    const progressPercent = (completedCount / career.roadmap.length) * 100;
    document.getElementById('progressBar').style.width = progressPercent + '%';
    document.getElementById('progressBar').textContent = Math.round(progressPercent) + '%';
    
    if (completedCount === career.roadmap.length) {
        const jobBtn = document.createElement('button');
        jobBtn.className = 'btn btn-success';
        jobBtn.textContent = '🎯 Start Job Hunting';
        jobBtn.onclick = () => showPage('jobHuntingPage');
        jobBtn.style.marginTop = '20px';
        roadmapContent.appendChild(jobBtn);
    }
    
    showPage('roadmapPage');
}

// Start learning
function startLearning() {
    if (currentTopicIndex < careerData[currentCareer].roadmap.length) {
        startTopic(currentTopicIndex);
    }
}

// Start topic
function startTopic(index) {
    currentTopicIndex = index;
    const career = careerData[currentCareer];
    const topic = career.roadmap[index];
    
    document.getElementById('learningTitle').textContent = `Learning: ${topic.name}`;
    document.getElementById('topicName').textContent = topic.name;
    
    // Load YouTube videos
    const videosList = document.getElementById('youtubeVideos');
    videosList.innerHTML = '';
    topic.videos.forEach(videoId => {
        const li = document.createElement('li');
        li.innerHTML = `📺 <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank">Watch on YouTube</a>`;
        videosList.appendChild(li);
    });
    
    // Load paid courses
    const coursesList = document.getElementById('paidCourses');
    coursesList.innerHTML = '';
    topic.courses.forEach(courseUrl => {
        const li = document.createElement('li');
        li.innerHTML = `💼 <a href="${courseUrl}" target="_blank">${courseUrl.includes('udemy') ? 'Udemy Course' : 'Coursera Course'}</a>`;
        coursesList.appendChild(li);
    });
    
    // Load documentation
    const docsDiv = document.getElementById('docsLinks');
    docsDiv.innerHTML = `<a href="${topic.docs}" target="_blank" class="docs-link">📚 Read Official Documentation</a>`;
    
    // Load notes
    const notesKey = `${currentCareer}_${topic.name}_notes`;
    const savedNotes = localStorage.getItem(notesKey);
    if (savedNotes) {
        document.getElementById('notesText').value = savedNotes;
    } else {
        document.getElementById('notesText').value = '';
    }
    
    showPage('learningPage');
}

// Save notes
function saveNotes() {
    const topic = careerData[currentCareer].roadmap[currentTopicIndex];
    const notesKey = `${currentCareer}_${topic.name}_notes`;
    localStorage.setItem(notesKey, document.getElementById('notesText').value);
    alert('Notes saved successfully!');
}

// Ask ChatGPT (simulated)
function askChatGPT() {
    const question = document.getElementById('chatInput').value;
    if (!question) {
        alert('Please enter a question');
        return;
    }
    
    const responseDiv = document.getElementById('chatResponse');
    responseDiv.style.display = 'block';
    responseDiv.innerHTML = '<p><strong>ChatGPT:</strong> I understand you\'re asking about "' + question + '". For detailed answers, you can visit <a href="https://chat.openai.com" target="_blank" style="color: #667eea; text-decoration: none; font-weight: 500;">chat.openai.com</a> or use the ChatGPT API. Here\'s a helpful tip: Make sure to practice the concepts you learn and build projects to reinforce your understanding!</p>';
    
    // In a real implementation, you would call ChatGPT API here
    // For now, we provide a link to ChatGPT
}

// Complete topic
function completeTopic() {
    const topic = careerData[currentCareer].roadmap[currentTopicIndex];
    if (!userProgress[currentCareer]) {
        userProgress[currentCareer] = {};
    }
    userProgress[currentCareer][topic.name] = true;
    saveProgress();
    checkStreak();
    alert('Topic marked as complete! Great job! 🎉');
    showRoadmap();
}

// Take quiz
function takeQuiz() {
    const topic = careerData[currentCareer].roadmap[currentTopicIndex];
    const quizData = careerData[currentCareer].quizzes && careerData[currentCareer].quizzes[topic.name];
    
    if (!quizData || quizData.length === 0) {
        alert('Quiz not available for this topic yet. We\'re working on adding more quizzes!');
        return;
    }
    
    document.getElementById('quizTopicName').textContent = topic.name;
    const quizContent = document.getElementById('quizContent');
    quizContent.innerHTML = '';
    document.getElementById('quizResults').style.display = 'none';
    
    let userAnswers = {};
    
    quizData.forEach((question, qIndex) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.innerHTML = `<h3>Question ${qIndex + 1}: ${question.q}</h3>`;
        
        const optionsList = document.createElement('ul');
        optionsList.className = 'quiz-options';
        
        question.options.forEach((option, oIndex) => {
            const li = document.createElement('li');
            li.textContent = option;
            li.onclick = function() {
                userAnswers[qIndex] = oIndex;
                // Remove selected class from siblings
                Array.from(this.parentElement.children).forEach(child => {
                    child.classList.remove('selected');
                });
                this.classList.add('selected');
            };
            optionsList.appendChild(li);
        });
        
        questionDiv.appendChild(optionsList);
        quizContent.appendChild(questionDiv);
    });
    
    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-success';
    submitBtn.textContent = 'Submit Quiz';
    submitBtn.onclick = function() {
        if (Object.keys(userAnswers).length < quizData.length) {
            alert('Please answer all questions');
            return;
        }
        showQuizResults(quizData, userAnswers);
    };
    quizContent.appendChild(submitBtn);
    
    showPage('quizPage');
}

// Show quiz results
function showQuizResults(quizData, userAnswers) {
    let correct = 0;
    const questions = document.querySelectorAll('.quiz-question');
    
    quizData.forEach((question, qIndex) => {
        const options = questions[qIndex].querySelectorAll('.quiz-options li');
        const userAnswer = userAnswers[qIndex];
        const correctAnswer = question.correct;
        
        options[correctAnswer].classList.add('correct');
        if (userAnswer !== correctAnswer) {
            options[userAnswer].classList.add('wrong');
        } else {
            correct++;
        }
    });
    
    const score = (correct / quizData.length) * 100;
    document.getElementById('quizScore').textContent = `You scored ${correct}/${quizData.length} (${Math.round(score)}%)`;
    document.getElementById('quizResults').style.display = 'block';
    
    if (score >= 70) {
        checkStreak();
    }
}

// Save project
function saveProject() {
    const name = document.getElementById('projectName').value;
    const link = document.getElementById('projectLink').value;
    const description = document.getElementById('projectDescription').value;
    
    if (!name || !link) {
        alert('Please fill in project name and link');
        return;
    }
    
    let projects = JSON.parse(localStorage.getItem('projects') || '[]');
    projects.push({ name, link, description, date: new Date().toLocaleDateString() });
    localStorage.setItem('projects', JSON.stringify(projects));
    
    document.getElementById('projectName').value = '';
    document.getElementById('projectLink').value = '';
    document.getElementById('projectDescription').value = '';
    
    loadProjects();
    alert('Project saved!');
}

// Load projects
function loadProjects() {
    const projects = JSON.parse(localStorage.getItem('projects') || '[]');
    const projectsList = document.getElementById('projectsList');
    projectsList.innerHTML = '<h2>Saved Projects</h2>';
    
    if (projects.length === 0) {
        projectsList.innerHTML += '<p>No projects saved yet.</p>';
        return;
    }
    
    projects.forEach((project, index) => {
        const projectDiv = document.createElement('div');
        projectDiv.style.cssText = 'background: #f7fafc; border: 1px solid #e2e8f0; padding: 20px; margin: 15px 0; border-radius: 10px; border-left: 4px solid #667eea; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);';
        projectDiv.innerHTML = `
            <h3 style="color: #1a202c; margin-bottom: 10px; font-weight: 600;">${project.name}</h3>
            <p><a href="${project.link}" target="_blank" style="color: #667eea; text-decoration: none; font-weight: 500;">${project.link}</a></p>
            <p style="margin: 10px 0;">${project.description}</p>
            <small style="color: #999;">Saved on: ${project.date}</small>
        `;
        projectsList.appendChild(projectDiv);
    });
}

// Show page
function showPage(pageId) {
    // Check if user is logged in
    if (!currentUser && pageId !== 'loginPage') {
        showLogin();
        return;
    }
    
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    
    if (pageId === 'projectsPage') {
        loadProjects();
    }
}

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

