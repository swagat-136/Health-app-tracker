/* ============================================
   healthbot. — Main Application Controller
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const App = {

        // ─── State ──────────────────────────────────────────────
        state: {
            messages: [],
            chatHistory: [],
            currentChatId: null,
            selectedSymptoms: [],
            selectedSeverity: '',
            sidebarOpen: window.innerWidth > 768,
            isDarkTheme: true
        },

        // ─── DOM Elements ───────────────────────────────────────
        els: {},

        // ─── Initialize ─────────────────────────────────────────
        init() {
            this.cacheElements();
            this.bindEvents();
            this.loadState();
            this.renderSymptomCategories();
            this.updateHealthTip();
            this.startTipRotation();
            console.log('🏥 healthbot. initialized');
        },

        // ─── Cache DOM elements ─────────────────────────────────
        cacheElements() {
            this.els = {
                sidebar: document.getElementById('sidebar'),
                sidebarClose: document.getElementById('sidebarClose'),
                menuBtn: document.getElementById('menuBtn'),
                newChatBtn: document.getElementById('newChatBtn'),
                chatArea: document.getElementById('chatArea'),
                welcomeScreen: document.getElementById('welcomeScreen'),
                messagesContainer: document.getElementById('messagesContainer'),
                messageInput: document.getElementById('messageInput'),
                sendBtn: document.getElementById('sendBtn'),
                charCount: document.getElementById('charCount'),
                chatHistory: document.getElementById('chatHistory'),
                themeToggle: document.getElementById('themeToggle'),
                clearChat: document.getElementById('clearChat'),
                healthTip: document.getElementById('healthTip'),

                // Modals
                symptomModal: document.getElementById('symptomModal'),
                symptomModalClose: document.getElementById('symptomModalClose'),
                symptomCancelBtn: document.getElementById('symptomCancelBtn'),
                symptomSearch: document.getElementById('symptomSearch'),
                symptomCategories: document.getElementById('symptomCategories'),
                symptomTags: document.getElementById('symptomTags'),
                symptomCount: document.getElementById('symptomCount'),
                symptomDuration: document.getElementById('symptomDuration'),
                analyzeSymptoms: document.getElementById('analyzeSymptoms'),

                bmiModal: document.getElementById('bmiModal'),
                bmiModalClose: document.getElementById('bmiModalClose'),
                bmiCancelBtn: document.getElementById('bmiCancelBtn'),
                bmiWeight: document.getElementById('bmiWeight'),
                bmiHeight: document.getElementById('bmiHeight'),
                calculateBmi: document.getElementById('calculateBmi'),
                bmiResult: document.getElementById('bmiResult'),
                bmiValue: document.getElementById('bmiValue'),
                bmiCategory: document.getElementById('bmiCategory'),
                bmiBarFill: document.getElementById('bmiBarFill'),
                bmiMarker: document.getElementById('bmiMarker'),

                toastContainer: document.getElementById('toastContainer'),

                // Tool buttons
                symptomCheckerBtn: document.getElementById('symptomCheckerBtn'),
                bmiCalcBtn: document.getElementById('bmiCalcBtn'),
                nutritionBtn: document.getElementById('nutritionBtn'),
                emergencyBtn: document.getElementById('emergencyBtn'),
            };
        },

        // ─── Bind Events ────────────────────────────────────────
        bindEvents() {
            // Sidebar
            this.els.menuBtn.addEventListener('click', () => this.toggleSidebar());
            this.els.sidebarClose.addEventListener('click', () => this.toggleSidebar());

            // Chat
            this.els.sendBtn.addEventListener('click', () => this.sendMessage());
            this.els.messageInput.addEventListener('input', () => this.onInputChange());
            this.els.messageInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
            this.els.newChatBtn.addEventListener('click', () => this.newChat());
            this.els.clearChat.addEventListener('click', () => this.clearCurrentChat());

            // Quick actions
            document.querySelectorAll('.quick-action-card').forEach(card => {
                card.addEventListener('click', () => {
                    const query = card.dataset.query;
                    if (query) {
                        this.els.messageInput.value = query;
                        this.onInputChange();
                        this.sendMessage();
                    }
                });
            });

            // Theme toggle
            this.els.themeToggle.addEventListener('click', () => this.toggleTheme());

            // Tool buttons
            this.els.symptomCheckerBtn.addEventListener('click', () => this.openModal('symptomModal'));
            this.els.bmiCalcBtn.addEventListener('click', () => this.openModal('bmiModal'));
            this.els.nutritionBtn.addEventListener('click', () => {
                this.els.messageInput.value = 'What are the best foods for a healthy diet?';
                this.onInputChange();
                this.sendMessage();
            });
            this.els.emergencyBtn.addEventListener('click', () => {
                this.els.messageInput.value = 'Show me emergency health information';
                this.onInputChange();
                this.sendMessage();
            });

            // Symptom Modal
            this.els.symptomModalClose.addEventListener('click', () => this.closeModal('symptomModal'));
            this.els.symptomCancelBtn.addEventListener('click', () => this.closeModal('symptomModal'));
            this.els.symptomSearch.addEventListener('input', (e) => this.filterSymptoms(e.target.value));
            this.els.analyzeSymptoms.addEventListener('click', () => this.runSymptomAnalysis());

            // Severity buttons
            document.querySelectorAll('.severity-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    this.state.selectedSeverity = btn.dataset.severity;
                });
            });

            // BMI Modal
            this.els.bmiModalClose.addEventListener('click', () => this.closeModal('bmiModal'));
            this.els.bmiCancelBtn.addEventListener('click', () => this.closeModal('bmiModal'));
            this.els.calculateBmi.addEventListener('click', () => this.calculateBMI());

            // Close modals on overlay click
            document.querySelectorAll('.modal-overlay').forEach(overlay => {
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) {
                        overlay.classList.remove('active');
                    }
                });
            });

            // Window resize
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768) {
                    this.els.sidebar.classList.remove('open');
                }
            });
        },

        // ─── Sidebar ────────────────────────────────────────────
        toggleSidebar() {
            if (window.innerWidth <= 768) {
                this.els.sidebar.classList.toggle('open');
            }
        },

        // ─── Theme ──────────────────────────────────────────────
        toggleTheme() {
            this.state.isDarkTheme = !this.state.isDarkTheme;
            document.documentElement.setAttribute('data-theme', this.state.isDarkTheme ? 'dark' : 'light');

            const sunIcon = this.els.themeToggle.querySelector('.sun-icon');
            const moonIcon = this.els.themeToggle.querySelector('.moon-icon');

            if (this.state.isDarkTheme) {
                sunIcon.style.display = 'block';
                moonIcon.style.display = 'none';
            } else {
                sunIcon.style.display = 'none';
                moonIcon.style.display = 'block';
            }

            this.saveState();
            this.showToast('info', `Switched to ${this.state.isDarkTheme ? 'dark' : 'light'} mode`);
        },

        // ─── Input handling ─────────────────────────────────────
        onInputChange() {
            const input = this.els.messageInput;
            const length = input.value.length;

            // Auto-resize
            input.style.height = 'auto';
            input.style.height = Math.min(input.scrollHeight, 150) + 'px';

            // Character count
            this.els.charCount.textContent = `${length}/2000`;
            this.els.charCount.style.color = length > 1800 ? 'var(--accent-danger)' : 'var(--text-muted)';

            // Enable/disable send
            this.els.sendBtn.disabled = length === 0 || length > 2000;
        },

        // ─── Send Message ───────────────────────────────────────
        async sendMessage() {
            const text = this.els.messageInput.value.trim();
            if (!text || text.length > 2000) return;

            // Hide welcome screen, show messages
            this.els.welcomeScreen.style.display = 'none';
            this.els.messagesContainer.classList.add('active');

            // Create chat if none exists
            if (!this.state.currentChatId) {
                this.state.currentChatId = this.generateId();
                const chatTitle = text.length > 40 ? text.substring(0, 40) + '...' : text;
                this.state.chatHistory.unshift({
                    id: this.state.currentChatId,
                    title: chatTitle,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    messages: []
                });
                this.renderChatHistory();
            }

            // Add user message
            this.addMessage('user', text);

            // Clear input
            this.els.messageInput.value = '';
            this.els.messageInput.style.height = 'auto';
            this.onInputChange();

            // Show typing indicator
            this.showTypingIndicator();

            // Generate response with realistic delay
            const responseDelay = 800 + Math.random() * 1200;
            await this.sleep(responseDelay);

            // Remove typing indicator
            this.removeTypingIndicator();

            // Generate and add bot response
            const response = ResponseEngine.processMessage(text);
            this.addMessage('bot', response);

            this.saveState();
        },

        // ─── Add Message to Chat ────────────────────────────────
        addMessage(type, content) {
            const message = {
                id: this.generateId(),
                type,
                content,
                timestamp: new Date()
            };

            this.state.messages.push(message);

            // Save to current chat history
            const chat = this.state.chatHistory.find(c => c.id === this.state.currentChatId);
            if (chat) {
                chat.messages.push(message);
            }

            this.renderMessage(message);
            this.scrollToBottom();
        },

        // ─── Render Message ─────────────────────────────────────
        renderMessage(message) {
            const messageEl = document.createElement('div');
            messageEl.className = `message ${message.type}`;
            messageEl.id = `msg-${message.id}`;

            const avatarText = message.type === 'bot' ? '⚕️' : '👤';
            const senderName = message.type === 'bot' ? 'healthbot.' : 'You';
            const timeStr = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const formattedContent = this.formatMarkdown(message.content);

            messageEl.innerHTML = `
                <div class="message-avatar">${avatarText}</div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">${senderName}</span>
                        <span class="message-time">${timeStr}</span>
                    </div>
                    <div class="message-bubble">${formattedContent}</div>
                </div>
            `;

            this.els.messagesContainer.appendChild(messageEl);
        },

        // ─── Markdown-lite formatter ────────────────────────────
        formatMarkdown(text) {
            return text
                // Preserve HTML blocks (warning-box, info-box)
                .replace(/(<div class="(?:warning|info)-box">[\s\S]*?<\/div>)/g, '___HTML_BLOCK_$1___HTML_BLOCK_END___')
                // Headers
                .replace(/### (.*?)$/gm, '<h3>$1</h3>')
                // Bold
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                // Italic
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                // Code blocks
                .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
                // Inline code
                .replace(/`(.*?)`/g, '<code>$1</code>')
                // Unordered lists
                .replace(/^- (.*?)$/gm, '<li>$1</li>')
                // Ordered lists
                .replace(/^\d+\. (.*?)$/gm, '<li>$1</li>')
                // Blockquotes
                .replace(/^> (.*?)$/gm, '<blockquote>$1</blockquote>')
                // Horizontal rules
                .replace(/^---$/gm, '<hr>')
                // Line breaks & paragraphs
                .replace(/\n\n/g, '</p><p>')
                .replace(/\n/g, '<br>')
                // Wrap in paragraph
                .replace(/^(.+)/, '<p>$1')
                .replace(/(.+)$/, '$1</p>')
                // Wrap consecutive li in ul
                .replace(/(<li>.*?<\/li>)(\s*<br>\s*<li>)/g, '$1$2')
                // Restore HTML blocks
                .replace(/___HTML_BLOCK_([\s\S]*?)___HTML_BLOCK_END___/g, '$1');
        },

        // ─── Typing Indicator ───────────────────────────────────
        showTypingIndicator() {
            const typingEl = document.createElement('div');
            typingEl.className = 'message bot';
            typingEl.id = 'typingIndicator';
            typingEl.innerHTML = `
                <div class="message-avatar">⚕️</div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">healthbot.</span>
                        <span class="message-time">typing...</span>
                    </div>
                    <div class="message-bubble">
                        <div class="typing-indicator">
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                        </div>
                    </div>
                </div>
            `;
            this.els.messagesContainer.appendChild(typingEl);
            this.scrollToBottom();
        },

        removeTypingIndicator() {
            const typing = document.getElementById('typingIndicator');
            if (typing) typing.remove();
        },

        // ─── Chat History ───────────────────────────────────────
        renderChatHistory() {
            this.els.chatHistory.innerHTML = '';

            if (this.state.chatHistory.length === 0) {
                this.els.chatHistory.innerHTML = `
                    <div style="text-align: center; padding: 20px; color: var(--text-muted); font-size: 0.75rem;">
                        No conversations yet
                    </div>
                `;
                return;
            }

            this.state.chatHistory.forEach(chat => {
                const item = document.createElement('div');
                item.className = `chat-history-item ${chat.id === this.state.currentChatId ? 'active' : ''}`;
                item.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                    </svg>
                    <span class="chat-title">${this.escapeHtml(chat.title)}</span>
                    <span class="chat-time">${chat.time}</span>
                `;
                item.addEventListener('click', () => this.loadChat(chat.id));
                this.els.chatHistory.appendChild(item);
            });
        },

        loadChat(chatId) {
            const chat = this.state.chatHistory.find(c => c.id === chatId);
            if (!chat) return;

            this.state.currentChatId = chatId;
            this.state.messages = [...chat.messages];

            // Clear and re-render
            this.els.messagesContainer.innerHTML = '';
            this.els.welcomeScreen.style.display = 'none';
            this.els.messagesContainer.classList.add('active');

            chat.messages.forEach(msg => this.renderMessage(msg));
            this.renderChatHistory();
            this.scrollToBottom();

            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                this.els.sidebar.classList.remove('open');
            }
        },

        newChat() {
            this.state.currentChatId = null;
            this.state.messages = [];
            this.els.messagesContainer.innerHTML = '';
            this.els.messagesContainer.classList.remove('active');
            this.els.welcomeScreen.style.display = 'flex';
            this.renderChatHistory();

            if (window.innerWidth <= 768) {
                this.els.sidebar.classList.remove('open');
            }

            this.showToast('info', 'New conversation started');
        },

        clearCurrentChat() {
            if (this.state.messages.length === 0) return;

            this.state.messages = [];
            this.els.messagesContainer.innerHTML = '';
            this.els.messagesContainer.classList.remove('active');
            this.els.welcomeScreen.style.display = 'flex';

            // Remove from history
            if (this.state.currentChatId) {
                this.state.chatHistory = this.state.chatHistory.filter(c => c.id !== this.state.currentChatId);
                this.state.currentChatId = null;
                this.renderChatHistory();
            }

            this.saveState();
            this.showToast('success', 'Chat cleared');
        },

        // ─── Symptom Checker Modal ──────────────────────────────
        renderSymptomCategories() {
            this.els.symptomCategories.innerHTML = '';

            for (const [name, category] of Object.entries(HealthKnowledgeBase.symptomCategories)) {
                const categoryEl = document.createElement('div');
                categoryEl.className = 'symptom-category';
                categoryEl.innerHTML = `
                    <div class="category-header" data-category="${name}">
                        <h4>${category.icon} ${name}</h4>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="6 9 12 15 18 9"/>
                        </svg>
                    </div>
                    <div class="category-symptoms" data-category="${name}">
                        ${category.symptoms.map(s =>
                    `<button class="symptom-chip" data-symptom="${s}">${s}</button>`
                ).join('')}
                    </div>
                `;
                this.els.symptomCategories.appendChild(categoryEl);
            }

            // Category toggle
            document.querySelectorAll('.category-header').forEach(header => {
                header.addEventListener('click', () => {
                    header.classList.toggle('open');
                    const symptoms = header.nextElementSibling;
                    symptoms.classList.toggle('open');
                });
            });

            // Symptom chip toggle
            document.querySelectorAll('.symptom-chip').forEach(chip => {
                chip.addEventListener('click', () => {
                    const symptom = chip.dataset.symptom;
                    this.toggleSymptom(symptom, chip);
                });
            });
        },

        toggleSymptom(symptom, chipEl) {
            const index = this.state.selectedSymptoms.indexOf(symptom);
            if (index > -1) {
                this.state.selectedSymptoms.splice(index, 1);
                chipEl.classList.remove('selected');
            } else {
                this.state.selectedSymptoms.push(symptom);
                chipEl.classList.add('selected');
            }

            this.updateSymptomDisplay();
        },

        updateSymptomDisplay() {
            this.els.symptomCount.textContent = this.state.selectedSymptoms.length;
            this.els.symptomTags.innerHTML = '';

            this.state.selectedSymptoms.forEach(symptom => {
                const tag = document.createElement('span');
                tag.className = 'symptom-tag';
                tag.innerHTML = `${symptom}<button onclick="document.querySelector('[data-symptom=\\'${symptom}\\']').click()">✕</button>`;
                this.els.symptomTags.appendChild(tag);
            });

            this.els.analyzeSymptoms.disabled = this.state.selectedSymptoms.length === 0;
        },

        filterSymptoms(query) {
            const lower = query.toLowerCase();
            document.querySelectorAll('.symptom-chip').forEach(chip => {
                const symptom = chip.dataset.symptom.toLowerCase();
                chip.style.display = symptom.includes(lower) ? '' : 'none';
            });

            // Auto-expand categories with matches
            if (query) {
                document.querySelectorAll('.category-symptoms').forEach(section => {
                    const hasVisible = [...section.querySelectorAll('.symptom-chip')].some(c => c.style.display !== 'none');
                    if (hasVisible) {
                        section.classList.add('open');
                        section.previousElementSibling.classList.add('open');
                    } else {
                        section.classList.remove('open');
                        section.previousElementSibling.classList.remove('open');
                    }
                });
            }
        },

        runSymptomAnalysis() {
            if (this.state.selectedSymptoms.length === 0) return;

            const duration = this.els.symptomDuration.value;
            const severity = this.state.selectedSeverity;

            // Generate symptom query message
            const queryText = `I'm experiencing: ${this.state.selectedSymptoms.join(', ')}${duration ? ` for ${SymptomChecker.formatDuration(duration)}` : ''}${severity ? ` (${severity} severity)` : ''}.`;

            // Close modal
            this.closeModal('symptomModal');

            // Send as chat message
            this.els.messageInput.value = queryText;
            this.onInputChange();

            // Process
            this.els.welcomeScreen.style.display = 'none';
            this.els.messagesContainer.classList.add('active');

            if (!this.state.currentChatId) {
                this.state.currentChatId = this.generateId();
                this.state.chatHistory.unshift({
                    id: this.state.currentChatId,
                    title: '🩺 Symptom Analysis',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    messages: []
                });
                this.renderChatHistory();
            }

            this.addMessage('user', queryText);
            this.els.messageInput.value = '';
            this.onInputChange();

            this.showTypingIndicator();

            setTimeout(() => {
                this.removeTypingIndicator();
                const response = SymptomChecker.analyze(this.state.selectedSymptoms, duration, severity);
                this.addMessage('bot', response);
                this.saveState();
            }, 1500);

            // Reset selection
            this.state.selectedSymptoms = [];
            this.state.selectedSeverity = '';
            document.querySelectorAll('.symptom-chip').forEach(c => c.classList.remove('selected'));
            document.querySelectorAll('.severity-btn').forEach(b => b.classList.remove('active'));
            this.updateSymptomDisplay();
        },

        // ─── BMI Calculator ─────────────────────────────────────
        calculateBMI() {
            const weight = parseFloat(this.els.bmiWeight.value);
            const height = parseFloat(this.els.bmiHeight.value);

            if (!weight || !height || weight <= 0 || height <= 0) {
                this.showToast('error', 'Please enter valid weight and height values');
                return;
            }

            const heightM = height / 100;
            const bmi = weight / (heightM * heightM);
            const bmiRounded = bmi.toFixed(1);

            let category, color;
            if (bmi < 18.5) {
                category = 'Underweight';
                color = 'var(--accent-info)';
            } else if (bmi < 25) {
                category = 'Normal Weight ✓';
                color = 'var(--accent-success)';
            } else if (bmi < 30) {
                category = 'Overweight';
                color = 'var(--accent-warning)';
            } else {
                category = 'Obese';
                color = 'var(--accent-danger)';
            }

            this.els.bmiValue.textContent = bmiRounded;
            this.els.bmiCategory.textContent = category;
            this.els.bmiCategory.style.color = color;

            // Position marker (BMI 15-40 range mapped to 0-100%)
            const markerPos = Math.max(0, Math.min(100, ((bmi - 15) / 25) * 100));
            this.els.bmiMarker.style.left = `${markerPos}%`;

            this.els.bmiResult.style.display = 'block';

            this.showToast('success', `Your BMI is ${bmiRounded} — ${category.replace(' ✓', '')}`);
        },

        // ─── Modals ─────────────────────────────────────────────
        openModal(modalId) {
            document.getElementById(modalId).classList.add('active');

            if (window.innerWidth <= 768) {
                this.els.sidebar.classList.remove('open');
            }
        },

        closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
        },

        // ─── Toast Notifications ────────────────────────────────
        showToast(type, message) {
            const icons = { success: '✅', error: '❌', info: 'ℹ️' };
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.innerHTML = `
                <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
                <span class="toast-text">${message}</span>
            `;
            this.els.toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.style.animation = 'toastOut 0.3s ease-out forwards';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        },

        // ─── Health Tips Rotation ───────────────────────────────
        updateHealthTip() {
            const tip = HealthKnowledgeBase.getRandomTip();
            const tipText = this.els.healthTip.querySelector('.tip-text');
            if (tipText) {
                tipText.textContent = tip;
            }
        },

        startTipRotation() {
            setInterval(() => this.updateHealthTip(), 30000);
        },

        // ─── Scroll ─────────────────────────────────────────────
        scrollToBottom() {
            requestAnimationFrame(() => {
                this.els.chatArea.scrollTop = this.els.chatArea.scrollHeight;
            });
        },

        // ─── Persistence ────────────────────────────────────────
        saveState() {
            try {
                localStorage.setItem('healthbot_theme', this.state.isDarkTheme ? 'dark' : 'light');
                localStorage.setItem('healthbot_history', JSON.stringify(
                    this.state.chatHistory.map(chat => ({
                        ...chat,
                        messages: chat.messages.slice(-50) // Keep last 50 messages per chat
                    }))
                ));
            } catch (e) {
                // Storage quota exceeded or unavailable
            }
        },

        loadState() {
            try {
                const theme = localStorage.getItem('healthbot_theme');
                if (theme === 'light') {
                    this.state.isDarkTheme = false;
                    document.documentElement.setAttribute('data-theme', 'light');
                    this.els.themeToggle.querySelector('.sun-icon').style.display = 'none';
                    this.els.themeToggle.querySelector('.moon-icon').style.display = 'block';
                }

                const history = localStorage.getItem('healthbot_history');
                if (history) {
                    this.state.chatHistory = JSON.parse(history).map(chat => ({
                        ...chat,
                        messages: chat.messages.map(m => ({
                            ...m,
                            timestamp: new Date(m.timestamp)
                        }))
                    }));
                    this.renderChatHistory();
                }
            } catch (e) {
                // Corrupted storage, start fresh
            }
        },

        // ─── Utilities ──────────────────────────────────────────
        generateId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
        },

        escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        },

        sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
    };

    // Boot the application
    App.init();
});
