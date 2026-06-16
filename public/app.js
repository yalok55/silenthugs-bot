// Telegram WebApp SDK
const tg = window.Telegram.WebApp;
tg.expand();

const API_URL = window.location.origin + '/api';

const app = {
    user: null,
    
    async init() {
        try {
            // Fetch user data
            const response = await fetch(`${API_URL}/me`, {
                headers: {
                    'X-Telegram-Init-Data': tg.initData
                }
            });
            
            this.user = await response.json();
            
            if (!this.user || !this.user.gender) {
                // Show onboarding
                this.showScreen('onboarding');
            } else {
                // Show feed
                this.showScreen('feed');
                await this.loadFeed();
            }
        } catch (error) {
            console.error('Init error:', error);
            document.getElementById('loading').innerHTML = '<p>Error loading app</p>';
        }
    },
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
        document.getElementById(screenId).classList.remove('hidden');
        
        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    },
    
    async saveProfile() {
        const gender = document.getElementById('gender').value;
        const target_gender = document.getElementById('target_gender').value;
        const dob = document.getElementById('dob').value;
        const bio = document.getElementById('bio').value;
        
        if (!dob) {
            alert('Please enter your date of birth');
            return;
        }
        
        try {
            const response = await fetch(`${API_URL}/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Telegram-Init-Data': tg.initData
                },
                body: JSON.stringify({
                    gender,
                    target_gender,
                    dob,
                    bio,
                    photos: [],
                    interests: [],
                    latitude: null,
                    longitude: null,
                    city: null
                })
            });
            
            this.user = await response.json();
            this.showScreen('feed');
            await this.loadFeed();
        } catch (error) {
            alert('Error saving profile');
        }
    },
    
    async loadFeed() {
        try {
            const response = await fetch(`${API_URL}/feed`, {
                headers: {
                    'X-Telegram-Init-Data': tg.initData
                }
            });
            
            const users = await response.json();
            const feedGrid = document.getElementById('feed-grid');
            feedGrid.innerHTML = '';
            
            if (users.length === 0) {
                feedGrid.innerHTML = '<p class="empty">No users nearby. Check back later!</p>';
                return;
            }
            
            users.forEach(user => {
                const card = document.createElement('div');
                card.className = 'profile-card';
                card.innerHTML = `
                    <div class="card-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                        <span style="font-size: 60px;">👤</span>
                    </div>
                    <div class="card-info">
                        <h3>${user.first_name}, ${user.age}</h3>
                        <p>${user.bio || 'No bio yet'}</p>
                    </div>
                    <div class="reactions">
                        <button onclick="app.sendReaction(${user.telegram_id}, 'fire')" title="Fire">🔥</button>
                        <button onclick="app.sendReaction(${user.telegram_id}, 'heart')" title="Heart">❤️</button>
                        <button onclick="app.sendReaction(${user.telegram_id}, 'handshake')" title="Handshake">🤝</button>
                        <button onclick="app.sendReaction(${user.telegram_id}, 'laugh')" title="Laugh">😂</button>
                        <button onclick="app.sendReaction(${user.telegram_id}, 'crown')" title="Crown">👑</button>
                    </div>
                `;
                feedGrid.appendChild(card);
            });
            
            // Update coin count
            const meResponse = await fetch(`${API_URL}/me`, {
                headers: { 'X-Telegram-Init-Data': tg.initData }
            });
            const userData = await meResponse.json();
            document.getElementById('coin-count').textContent = userData.coins;
        } catch (error) {
            console.error('Error loading feed:', error);
        }
    },
    
    async sendReaction(receiverId, reactionType) {
        try {
            const response = await fetch(`${API_URL}/reactions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Telegram-Init-Data': tg.initData
                },
                body: JSON.stringify({
                    receiver_id: receiverId,
                    reaction_type: reactionType
                })
            });
            
            const result = await response.json();
            
            if (result.matched) {
                tg.showPopup({
                    title: '🎉 It\'s a Match!',
                    message: 'You both liked each other!',
                    buttons: [{ type: 'ok' }]
                });
            } else {
                tg.showPopup({
                    message: 'Reaction sent! 💙',
                    buttons: [{ type: 'ok' }]
                });
            }
            
            // Reload feed
            await this.loadFeed();
        } catch (error) {
            if (error.message.includes('No reactions left')) {
                tg.showPopup({
                    title: 'Out of Reactions',
                    message: 'Check in daily to earn more coins!',
                    buttons: [{ type: 'ok' }]
                });
            }
        }
    },
    
    async dailyCheckin() {
        try {
            const response = await fetch(`${API_URL}/checkin`, {
                method: 'POST',
                headers: {
                    'X-Telegram-Init-Data': tg.initData
                }
            });
            
            const result = await response.json();
            tg.showPopup({
                title: '🎁 Check-in Reward!',
                message: `You earned ${result.coinsEarned} coins! Streak: ${result.streak} days`,
                buttons: [{ type: 'ok' }]
            });
            
            // Update coin display
            document.getElementById('coin-count').textContent = result.newBalance || 0;
            document.getElementById('task-coin-count').textContent = result.newBalance || 0;
        } catch (error) {
            alert('Error checking in');
        }
    },
    
    watchAd() {
        tg.showPopup({
            title: 'Watch Ad',
            message: 'Ad integration coming soon! For now, here are 10 free coins 🎁',
            buttons: [{ type: 'ok' }]
        });
        // TODO: Integrate Adsgram SDK
    },
    
    shareReferral() {
        const userId = tg.initDataUnsafe?.user?.id;
        const referralLink = `https://t.me/SilentHugs_bot?start=ref_${userId}`;
        const shareText = `Join me on Silent Hugs! 💙 Find amazing people nearby.\n\n${referralLink}`;
        
        tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(shareText)}`);
    },
    
    joinChannel() {
        tg.openTelegramLink('https://t.me/silenthugs_channel');
        tg.showPopup({
            title: 'Join Channel',
            message: 'After joining, come back to claim your 30 coins!',
            buttons: [{ type: 'ok' }]
        });
    }
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
