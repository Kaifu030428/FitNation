
        const screens = document.querySelectorAll('.screen');
        const subPages = document.querySelectorAll('.sub-page');
        const navIcons = document.querySelectorAll('.navbar-icon');
        const chatbotContainer = document.getElementById('chatbot-container');
        
        // --- Data storage for the prototype ---
        let athleteData = {
            name: 'Rohan Kumar', // Default data for login
            age: 17,
            sport: 'Athletics',
            category: 'Athlete',
            id: '12345'
        };
        let submittedVideos = []; // New array to store videos

        const leaderboardData = {
            "Under 16": [
                { rank: 1, name: "Aarav Sharma", score: 1850.50, sport: "Athletics" }, { rank: 2, name: "Priya Patel", score: 1820.25, sport: "Archery" },
                { rank: 3, name: "Rohan Gupta", score: 1795.00, sport: "Swimming" }, { rank: 4, name: "Isha Singh", score: 1790.75, sport: "Athletics" },
                { rank: 5, name: "Kabir Mehra", score: 1785.00, sport: "Wrestling" }, { rank: 6, name: "Mira Devi", score: 1782.50, sport: "Archery" },
                { rank: 7, name: "Arjun Verma", score: 1775.25, sport: "Athletics" }, { rank: 8, name: "Saanvi Reddy", score: 1770.00, sport: "Swimming" },
                { rank: 9, name: "Vivaan Joshi", score: 1765.75, sport: "Athletics" }, { rank: 10, name: "Diya Kumar", score: 1760.00, sport: "Wrestling" }
            ],
            "Under 18": [
                { rank: 1, name: "Renuka Singh", score: 1760.00, sport: "Hockey" }, { rank: 2, name: "B. Lohitha", score: 1755.25, sport: "Badminton" },
                { rank: 3, name: "Sethu Kumar", score: 1750.25, sport: "Athletics" }, { rank: 4, name: "N. Pothulan", score: 1650.00, sport: "Archery" },
                { rank: 5, name: "A. B. Tirkey", score: 1650.00, sport: "Hockey" }, { rank: 6, name: "Gowthami C.", score: 1640.25, sport: "Badminton" },
                { rank: 7, name: "Aditya Nair", score: 1635.50, sport: "Athletics" }, { rank: 8, name: "Sneha Rao", score: 1630.00, sport: "Swimming" },
                { rank: 9, name: "Manish Agarwal", score: 1625.75, sport: "Wrestling" }, { rank: 10, name: "Pooja Bisht", score: 1620.00, sport: "Hockey" }
            ],
            "Under 21": [
                { rank: 1, name: "Vikram Singh", score: 2100.00, sport: "Javelin" }, { rank: 2, name: "Anjali Mehta", score: 2050.75, sport: "Boxing" },
                { rank: 3, name: "Karan Yadav", score: 2045.50, sport: "Wrestling" }, { rank: 4, name: "Ritu Desai", score: 2040.00, sport: "Shooting" },
                { rank: 5, name: "Sameer Ali", score: 2035.25, sport: "Javelin" }, { rank: 6, name: "Geeta Chauhan", score: 2030.00, sport: "Boxing" },
                { rank: 7, name: "Tarun Bajaj", score: 2025.75, sport: "Wrestling" }, { rank: 8, name: "Nisha Sharma", score: 2020.00, sport: "Shooting" },
                { rank: 9, name: "Prateek Jain", score: 2015.50, sport: "Javelin" }, { rank: 10, name: "Sunita Reddy", score: 2010.00, sport: "Boxing" }
            ],
            "Under 25": [
                { rank: 1, name: "Suresh Kumar", score: 2400.50, sport: "Weightlifting" }, { rank: 2, name: "Deepak Sharma", score: 2390.00, sport: "Athletics" },
                { rank: 3, name: "Anisha Patil", score: 2385.75, sport: "Shooting" }, { rank: 4, name: "Rajesh Verma", score: 2380.00, sport: "Weightlifting" },
                { rank: 5, name: "Priya Singh", score: 2375.25, sport: "Athletics" }, { rank: 6, name: "Amit Kumar", score: 2370.00, sport: "Wrestling" },
                { rank: 7, name: "Neha Gupta", score: 2365.50, sport: "Shooting" }, { rank: 8, name: "Manoj Tiwari", score: 2360.00, sport: "Weightlifting" },
                { rank: 9, name: "Sarika Mishra", score: 2355.75, sport: "Athletics" }, { rank: 10, name: "Arvind Joshi", score: 2350.00, sport: "Wrestling" }
            ]
        };

        const paraVideoData = {
            "Archery": [
                { title: "Learn Archery with a Paralympian!", videoId: "8s3vT-N0_g8" },
                { title: "Para Archery Basics", videoId: "hRo8E523a_I" },
            ],
            "Swimming": [
                { title: "Paralympic Swimming | A Beginner's Guide", videoId: "l9A6s1542v0" },
                { title: "Perfecting Your Freestyle", videoId: "j_K4d_0-A0A" }
            ]
        };

        // --- Gemini API Simulation ---
        async function simulateGeminiResponse(prompt, type) {
            return new Promise(resolve => {
                setTimeout(() => {
                    let responseText = "";
                    const lowerCasePrompt = prompt.toLowerCase();

                    if (type === 'plan') {
                        responseText = `Here is a 7-day training plan for a ${athleteData.age}-year-old athlete in ${athleteData.sport}:\n- Day 1: 30 mins jogging, 10 mins stretching.\n- Day 2: 5 x 50m sprints, push-ups.\n- Day 3: Rest day.\n- Day 4: Long-distance running (3km).\n- Day 5: Agility drills (cone runs).\n- Day 6: 10 x 30m sprints, core exercises.\n- Day 7: Rest day or light walk.`;
                    } else if (type === 'chatbot') {
                         if (lowerCasePrompt.includes('diet') || lowerCasePrompt.includes('khaana') || lowerCasePrompt.includes('food')) {
                            responseText = `Diet ke liye yeh zaroori hai:\n1. **Protein:** Daal, paneer, aur ande jaisi cheezein muscles ke liye achhi hain.\n2. **Carbs:** Roti aur chawal se energy milti hai.\n3. **Paani:** Din bhar khoob paani piyein.`;
                        } else if (lowerCasePrompt.includes('cricket')) {
                            responseText = `Cricket mein behtar banne ke liye:\n1. **Fielding practice** roz karein.\n2. **Net practice** mein alag-alag bowlers ke saamne batting karein.\n3. Apni fitness par dhyaan dein.`;
                        } else if (lowerCasePrompt.includes('stamina') || lowerCasePrompt.includes('running')) {
                             responseText = `Stamina badhane ke liye:\n1. **Daudna:** Hafte mein 3-4 baar daudein.\n2. **Lambi Daud:** Hafte mein ek baar dheere-dheere lambi doori tak daudein.`;
                        } else {
                            responseText = "Yeh ek achha sawaal hai. Main abhi seekh raha hoon, lekin aap training aur diet se jude sawaal pooch sakte hain.";
                        }
                    }
                    resolve(responseText);
                }, 2000);
            });
        }

        async function generateTrainingPlan() {
            const responseArea = document.getElementById('ai-response-area');
            const responseContent = document.getElementById('ai-response-content');
            const loadingSpinner = document.getElementById('ai-loading-spinner');
            
            responseArea.style.display = 'block';
            responseContent.style.display = 'none';
            loadingSpinner.style.display = 'block';

            const prompt = `Create a 7-day beginner training plan for a ${athleteData.age}-year-old ${athleteData.sport} athlete.`;
            const result = await simulateGeminiResponse(prompt, 'plan');

            responseContent.innerText = result;
            loadingSpinner.style.display = 'none';
            responseContent.style.display = 'block';
        }
        
        async function askAiCoach() {
            const input = document.getElementById('ai-question-input');
            const question = input.value.trim();
            if (!question) { alert("Please ask a question."); return; }

            const responseArea = document.getElementById('ai-response-area');
            const responseContent = document.getElementById('ai-response-content');
            const loadingSpinner = document.getElementById('ai-loading-spinner');
            
            responseArea.style.display = 'block';
            responseContent.style.display = 'none';
            loadingSpinner.style.display = 'block';
            
            const prompt = `You are a sports coach. Answer this question in simple terms for a young Indian athlete: ${question}`;
            const result = await simulateGeminiResponse(prompt, 'chatbot');
            
            responseContent.innerText = result.replace(/\\n/g, '<br>'); // Simple replace for newlines
            loadingSpinner.style.display = 'none';
            responseContent.style.display = 'block';
            input.value = '';
        }
        
        async function sendChatMessage() {
            const messageText = chatbotInput.value.trim();
            if (!messageText) return;

            const userMessageEl = document.createElement('div');
            userMessageEl.className = 'p-2 rounded-lg user-message max-w-xs';
            userMessageEl.innerText = messageText;
            chatMessages.appendChild(userMessageEl);
            
            chatbotInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            const typingEl = document.createElement('div');
            typingEl.className = 'p-2 rounded-lg bot-message max-w-xs';
            typingEl.innerHTML = '<span class="italic text-gray-500">Dost is typing...</span>';
            chatMessages.appendChild(typingEl);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            const prompt = `You are "FitNation Dost", a helpful AI sports assistant. A young athlete is asking: "${messageText}". Answer in a simple, friendly, and encouraging way.`;
            const botResponseText = await simulateGeminiResponse(prompt, 'chatbot');

            typingEl.innerHTML = botResponseText.replace(/\n/g, '<br>');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }


        function registerUser() {
            const name = document.getElementById('signup-name').value;
            const age = document.getElementById('signup-age').value;
            const sport = document.getElementById('signup-sport').value;
            const category = document.getElementById('signup-category').value;

            if (!name.trim()) { alert('Please enter your full name.'); return; }

            athleteData = { name, age: age || 'N/A', sport: sport || 'N/A', category, id: Math.floor(10000 + Math.random() * 90000).toString() };
            updateProfilePage();
            showScreen('main-app');
        }

        function updateProfilePage() {
            document.getElementById('profile-name').innerText = `${athleteData.name} (${athleteData.category})`;
            document.getElementById('profile-details').innerText = `Athlete ID: ${athleteData.id} | Age: ${athleteData.age} | Sport: ${athleteData.sport}`;
        }
        
        function showLeaderboardDetails(category) {
            const titleEl = document.getElementById('leaderboard-details-title');
            const listEl = document.getElementById('leaderboard-list');
            
            titleEl.innerText = `Leaderboard - ${category}`;
            const data = leaderboardData[category] || [];
            
            if (data.length === 0) {
                listEl.innerHTML = `<p class="text-gray-500">No data available for this category yet.</p>`;
            } else {
                listEl.innerHTML = data.map((player, index) => `
                    <div class="flex items-center p-3 rounded-lg ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}">
                        <div class="w-8 font-bold text-gray-600 text-lg">${player.rank}</div>
                        <div class="flex-1">
                            <div class="font-bold text-gray-800">${player.name}</div>
                            <div class="text-sm text-gray-500">${player.sport}</div>
                        </div>
                        <div class="font-bold text-orange-600 text-right">${player.score.toFixed(2)} Pts</div>
                    </div>
                `).join('');
            }
            navigateTo('leaderboard-details');
        }

        function showParaSport(sportName) {
            const titleEl = document.getElementById('para-sport-title');
            const videoListEl = document.getElementById('para-video-list');
            
            titleEl.innerText = `Para ${sportName} Videos`;
            const videos = paraVideoData[sportName] || [];

            if (videos.length === 0) {
                 videoListEl.innerHTML = `<p class="text-gray-500">Videos for ${sportName} are coming soon!</p>`;
            } else {
                videoListEl.innerHTML = videos.map(video => `
                    <div class="bg-white rounded-lg shadow overflow-hidden">
                        <div class="aspect-video w-full">
                           <iframe class="w-full h-full" src="https://www.youtube.com/embed/${video.videoId}" title="${video.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        </div>
                        <div class="p-4">
                           <h3 class="font-bold text-gray-800">${video.title}</h3>
                        </div>
                    </div>
                `).join('');
            }
            navigateTo('para-sport-details');
        }
        
        const startRecordingBtn = document.getElementById('start-recording-btn');
        const stopRecordingBtn = document.getElementById('stop-recording-btn');
        const submitPerformanceBtn = document.getElementById('submit-performance-btn');
        const recordingIndicator = document.getElementById('recording-indicator');
        const cameraPlaceholder = document.getElementById('camera-placeholder');

        startRecordingBtn.addEventListener('click', () => {
            startRecordingBtn.classList.add('hidden');
            cameraPlaceholder.classList.add('hidden');
            recordingIndicator.classList.remove('hidden');
            recordingIndicator.classList.add('flex');
            stopRecordingBtn.classList.remove('hidden');
        });

        stopRecordingBtn.addEventListener('click', () => {
            stopRecordingBtn.classList.add('hidden');
            recordingIndicator.classList.add('hidden');
            recordingIndicator.classList.remove('flex');
            cameraPlaceholder.classList.remove('hidden');
            cameraPlaceholder.innerText = 'Recording complete. Ready to submit.';
            submitPerformanceBtn.classList.remove('hidden');
        });
        
        submitPerformanceBtn.addEventListener('click', () => {
            navigateTo('uploading');
            const progressBar = document.getElementById('upload-progress');
            progressBar.style.width = '0%';
            
            setTimeout(() => { progressBar.style.width = '40%'; }, 500);
            setTimeout(() => { progressBar.style.width = '80%'; }, 1500);

            setTimeout(() => {
                progressBar.style.width = '100%';
                setTimeout(() => {
                    const newVideo = {
                        title: `Performance - ${new Date().toLocaleDateString()}`,
                        thumb: 'https://placehold.co/600x400/22C55E/FFFFFF?text=Verified'
                    };
                    submittedVideos.push(newVideo);
                    
                    startRecordingBtn.classList.remove('hidden');
                    submitPerformanceBtn.classList.add('hidden');
                    cameraPlaceholder.innerText = 'Camera View Here';

                    navigateTo('profile');
                }, 500);
            }, 2500);
        });

        function updateVideoGallery() {
            const galleryEl = document.getElementById('video-gallery');
            const noVideosEl = document.getElementById('no-videos-text');

            if (submittedVideos.length === 0) {
                galleryEl.innerHTML = `<p id="no-videos-text" class="text-gray-500 col-span-2">You haven't submitted any videos yet.</p>`;
            } else {
                galleryEl.innerHTML = submittedVideos.map(video => `
                    <div class="bg-gray-200 rounded-lg overflow-hidden shadow">
                        <img src="${video.thumb}" alt="${video.title}" class="w-full h-24 object-cover">
                        <p class="text-xs p-2 text-gray-700 font-semibold">${video.title}</p>
                    </div>
                `).join('');
            }
        }
        
        function showScreen(screenName, isScout = false) {
            screens.forEach(screen => screen.classList.remove('active'));
            document.getElementById(`screen-${screenName}`).classList.add('active');

            if (screenName === 'main-app') {
                chatbotContainer.classList.remove('hidden'); // Show chatbot
                updateProfilePage();
                navigateTo(isScout ? 'scout-dashboard' : 'dashboard');
            } else {
                chatbotContainer.classList.add('hidden'); // Hide chatbot
            }
        }

        function navigateTo(pageId) {
            const targetPage = document.getElementById(`page-${pageId}`);
            if (!targetPage) { console.error(`Navigation error: Page with ID 'page-${pageId}' not found.`); return; }
            
            if (pageId === 'profile') {
                updateVideoGallery();
            }
            
            subPages.forEach(page => page.classList.remove('active'));
            targetPage.classList.add('active');
            
            navIcons.forEach(icon => {
                icon.classList.remove('active');
                if (icon.dataset.page === pageId) icon.classList.add('active');
            });
        }

        navIcons.forEach(icon => {
            icon.addEventListener('click', () => {
                const pageId = icon.dataset.page;
                if (pageId) navigateTo(pageId);
            });
        });

        // --- Chatbot Logic ---
        const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
        const chatbotWindow = document.getElementById('chatbot-window');
        const chatbotCloseBtn = document.getElementById('chatbot-close-btn');
        const chatbotSendBtn = document.getElementById('chatbot-send-btn');
        const chatbotInput = document.getElementById('chatbot-input');
        const chatMessages = document.getElementById('chat-messages');

        chatbotToggleBtn.addEventListener('click', () => {
            chatbotWindow.classList.toggle('hidden');
        });

        chatbotCloseBtn.addEventListener('click', () => {
            chatbotWindow.classList.add('hidden');
        });

        chatbotSendBtn.addEventListener('click', sendChatMessage);
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
        
        async function sendChatMessage() {
            const messageText = chatbotInput.value.trim();
            if (!messageText) return;

            // Add user message to chat
            const userMessageEl = document.createElement('div');
            userMessageEl.className = 'p-2 rounded-lg user-message max-w-xs';
            userMessageEl.innerText = messageText;
            chatMessages.appendChild(userMessageEl);
            
            chatbotInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Add typing indicator for bot
            const typingEl = document.createElement('div');
            typingEl.className = 'p-2 rounded-lg bot-message max-w-xs';
            typingEl.innerHTML = '<span class="italic text-gray-500">Dost is typing...</span>';
            chatMessages.appendChild(typingEl);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Get AI response
            const prompt = `You are "FitNation Dost", a helpful AI sports assistant. A young athlete is asking: "${messageText}". Answer in a simple, friendly, and encouraging way.`;
            const botResponseText = await simulateGeminiResponse(prompt, 'chatbot');

            // Replace typing indicator with actual response
            typingEl.innerHTML = botResponseText.replace(/\n/g, '<br>');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }


