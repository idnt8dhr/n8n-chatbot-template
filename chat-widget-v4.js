// Modern Chat Widget Script (v4)
(function () {
    if (window.N8NChatWidgetV4Initialized) return;
    window.N8NChatWidgetV4Initialized = true;

    // Inject Sora font
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap';
    document.head.appendChild(fontLink);

    const styles = `
        .n8n-chat-widget {
            --chat--color-primary: #ff6bcb;
            --chat--color-secondary: #7367f0;
            --chat--color-surface: rgba(255,255,255,0.7);
            --chat--color-surface-strong: rgba(255,255,255,0.9);
            --chat--color-font: #232946;
            --chat--color-border: rgba(255,255,255,0.35);
            --chat--color-shadow: rgba(115, 103, 240, 0.25);
            --chat--color-user-text: #ffffff;
            --chat--color-typing-dot: rgba(115, 103, 240, 0.85);
            font-family: 'Sora', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        }
        .n8n-chat-widget .chat-toggle {
            position: fixed;
            bottom: 32px;
            right: 32px;
            width: 72px;
            height: 72px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--chat--color-primary) 0%, var(--chat--color-secondary) 100%);
            color: white;
            border: none;
            cursor: pointer;
            box-shadow: 0 12px 32px var(--chat--color-shadow);
            z-index: 999;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s cubic-bezier(.68,-0.55,.27,1.55);
            outline: none;
        }
        .n8n-chat-widget .chat-toggle:active {
            transform: scale(0.95);
        }
        .n8n-chat-widget .chat-toggle svg {
            width: 32px;
            height: 32px;
            fill: currentColor;
        }
        .n8n-chat-widget .chat-container {
            position: fixed;
            bottom: 120px;
            right: 32px;
            width: 420px;
            max-width: calc(100vw - 40px);
            height: 620px;
            max-height: calc(100vh - 160px);
            border-radius: 32px;
            background: var(--chat--color-surface);
            backdrop-filter: blur(18px);
            box-shadow: 0 20px 60px rgba(17, 24, 39, 0.18);
            border: 2px solid var(--chat--color-border);
            overflow: hidden;
            display: none;
            flex-direction: column;
            z-index: 1000;
            animation: popIn 0.45s cubic-bezier(.68,-0.55,.27,1.55);
        }
        .n8n-chat-widget .chat-container.open {
            display: flex;
        }
        @keyframes popIn {
            0% { transform: scale(0.85) translateY(40px); opacity: 0; }
            100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        .n8n-chat-widget .brand-header {
            padding: 22px 26px 16px 26px;
            display: flex;
            align-items: center;
            gap: 16px;
            position: relative;
        }
        .n8n-chat-widget .mascot {
            width: 54px;
            height: 54px;
            border-radius: 50%;
            background: linear-gradient(135deg, #ffb86b 0%, #ff6bcb 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 30px;
            box-shadow: 0 8px 18px rgba(255,107,203,0.22);
            margin-right: 8px;
        }
        .n8n-chat-widget .brand-header span {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        .n8n-chat-widget .brand-title {
            font-size: 22px;
            font-weight: 700;
            color: var(--chat--color-font);
            letter-spacing: -0.5px;
        }
        .n8n-chat-widget .brand-tagline {
            font-size: 14px;
            font-weight: 500;
            color: rgba(35, 41, 70, 0.65);
        }
        .n8n-chat-widget .close-button {
            position: absolute;
            right: 24px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            color: rgba(35, 41, 70, 0.55);
            cursor: pointer;
            font-size: 28px;
            transition: opacity 0.2s;
        }
        .n8n-chat-widget .close-button:hover {
            opacity: 1;
            color: var(--chat--color-font);
        }
        .n8n-chat-widget .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 28px 24px 18px 24px;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        .n8n-chat-widget .chat-messages::-webkit-scrollbar {
            width: 6px;
        }
        .n8n-chat-widget .chat-messages::-webkit-scrollbar-thumb {
            background: rgba(115, 103, 240, 0.28);
            border-radius: 999px;
        }
        .n8n-chat-widget .chat-message {
            max-width: 78%;
            padding: 16px 22px;
            border-radius: 24px;
            font-size: 15px;
            line-height: 1.6;
            word-break: break-word;
            box-shadow: 0 12px 32px rgba(17, 24, 39, 0.08);
            animation: bubbleIn 0.38s cubic-bezier(.68,-0.55,.27,1.55);
            background: var(--chat--color-surface-strong);
            color: var(--chat--color-font);
        }
        .n8n-chat-widget .chat-message.user {
            background: linear-gradient(135deg, var(--chat--color-primary) 0%, var(--chat--color-secondary) 100%);
            color: var(--chat--color-user-text);
            align-self: flex-end;
        }
        .n8n-chat-widget .chat-message.bot {
            border: 1.5px solid rgba(255, 182, 182, 0.5);
            align-self: flex-start;
        }
        @keyframes bubbleIn {
            0% { transform: translateY(18px) scale(0.92); opacity: 0; }
            100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        .n8n-chat-widget .conversation-starters {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 8px;
        }
        .n8n-chat-widget .conversation-starter {
            padding: 10px 16px;
            border-radius: 999px;
            border: 1px solid rgba(115, 103, 240, 0.25);
            background: rgba(255,255,255,0.65);
            color: var(--chat--color-primary);
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s, background 0.2s, color 0.2s, box-shadow 0.2s;
        }
        .n8n-chat-widget .conversation-starter:hover {
            transform: translateY(-2px);
            background: linear-gradient(135deg, rgba(255,107,203,0.18) 0%, rgba(115,103,240,0.2) 100%);
            box-shadow: 0 10px 25px rgba(115,103,240,0.18);
        }
        .n8n-chat-widget .chat-input {
            padding: 18px 24px 20px 24px;
            display: flex;
            gap: 12px;
            align-items: flex-end;
            background: rgba(255,255,255,0.72);
            border-top: 1.5px solid rgba(255,255,255,0.45);
        }
        .n8n-chat-widget .chat-input textarea {
            flex: 1;
            min-height: 52px;
            max-height: 120px;
            padding: 14px 16px;
            border: 1.5px solid rgba(115, 103, 240, 0.25);
            border-radius: 18px;
            background: rgba(255,255,255,0.85);
            color: var(--chat--color-font);
            resize: none;
            font-family: inherit;
            font-size: 15px;
            outline: none;
            transition: border 0.2s, box-shadow 0.2s;
        }
        .n8n-chat-widget .chat-input textarea:focus {
            border-color: rgba(115, 103, 240, 0.55);
            box-shadow: 0 8px 22px rgba(115, 103, 240, 0.15);
        }
        .n8n-chat-widget .chat-input button {
            background: linear-gradient(135deg, var(--chat--color-primary) 0%, var(--chat--color-secondary) 100%);
            color: white;
            border: none;
            border-radius: 20px;
            padding: 0 24px;
            height: 52px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        .n8n-chat-widget .chat-input button:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 28px rgba(115, 103, 240, 0.25);
        }
        .n8n-chat-widget .chat-input button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
        .n8n-chat-widget .typing-indicator {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 14px 20px;
        }
        .n8n-chat-widget .typing-indicator span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--chat--color-typing-dot);
            opacity: 0.4;
            animation: typingBounce 1s infinite;
        }
        .n8n-chat-widget .typing-indicator span:nth-child(2) {
            animation-delay: 0.15s;
        }
        .n8n-chat-widget .typing-indicator span:nth-child(3) {
            animation-delay: 0.3s;
        }
        @keyframes typingBounce {
            0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
            40% { transform: translateY(-4px); opacity: 1; }
        }
        .n8n-chat-widget .status-pill {
            font-size: 12px;
            padding: 6px 14px;
            border-radius: 999px;
            background: rgba(115, 103, 240, 0.16);
            color: var(--chat--color-secondary);
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-weight: 600;
        }
        .n8n-chat-widget .status-pill::before {
            content: '';
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #34d399;
            box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.15);
        }
        @media (max-width: 600px) {
            .n8n-chat-widget .chat-container {
                width: 100%;
                max-width: none;
                height: 100vh;
                max-height: none;
                bottom: 0;
                right: 0;
                border-radius: 0;
                border-left: none;
                border-right: none;
                border-bottom: none;
            }
            .n8n-chat-widget .chat-toggle {
                right: 20px;
                bottom: 20px;
            }
        }
    `;

    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);

    const defaultConfig = {
        webhook: {
            url: '',
            route: ''
        },
        branding: {
            mascot: '🤖',
            name: 'Aura Assistant',
            tagline: 'Always here to help',
            initialMessage: 'Hey there! ✨\nI\'m here to help you explore our services.',
            offlineMessage: 'It looks like the chat backend is not connected yet. Update `window.ChatWidgetConfig.webhook.url` to start chatting.'
        },
        style: {
            primaryColor: '#ff6bcb',
            secondaryColor: '#7367f0',
            position: 'right'
        },
        conversationStarters: [
            'What can you help me with?',
            'Show me a quick tour',
            'How can I talk to a human?'
        ]
    };

    const userConfig = window.ChatWidgetConfig || {};
    const config = {
        webhook: { ...defaultConfig.webhook, ...(userConfig.webhook || {}) },
        branding: { ...defaultConfig.branding, ...(userConfig.branding || {}) },
        style: { ...defaultConfig.style, ...(userConfig.style || {}) },
        conversationStarters: Array.isArray(userConfig.conversationStarters) && userConfig.conversationStarters.length
            ? userConfig.conversationStarters
            : defaultConfig.conversationStarters
    };

    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'n8n-chat-widget';
    widgetContainer.style.setProperty('--chat--color-primary', config.style.primaryColor);
    widgetContainer.style.setProperty('--chat--color-secondary', config.style.secondaryColor);

    const toggleButton = document.createElement('button');
    toggleButton.className = 'chat-toggle';
    toggleButton.type = 'button';
    toggleButton.setAttribute('aria-label', 'Open chat');
    toggleButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
            <path d="M24 4C12.954 4 4 12.954 4 24c0 3.706 0.98 7.188 2.695 10.191L4 44l9.943-2.742A19.938 19.938 0 0 0 24 44c11.046 0 20-8.954 20-20S35.046 4 24 4Z" fill="currentColor" fill-opacity="0.12"/>
            <path d="M17 20h14a2 2 0 1 0 0-4H17a2 2 0 1 0 0 4Zm14 4H17a2 2 0 1 0 0 4h14a2 2 0 1 0 0-4Z" fill="#fff"/>
        </svg>
    `;

    const chatContainer = document.createElement('div');
    chatContainer.className = 'chat-container';

    const brandHeader = document.createElement('div');
    brandHeader.className = 'brand-header';
    brandHeader.innerHTML = `
        <div class="mascot" title="Mascot">${config.branding.mascot}</div>
        <span>
            <div class="brand-title">${config.branding.name}</div>
            <div class="brand-tagline">${config.branding.tagline}</div>
        </span>
        <div class="status-pill">Online</div>
        <button class="close-button" type="button" aria-label="Close chat">×</button>
    `;

    const messagesContainer = document.createElement('div');
    messagesContainer.className = 'chat-messages';

    const chatInput = document.createElement('div');
    chatInput.className = 'chat-input';
    chatInput.innerHTML = `
        <textarea placeholder="Type your message..." rows="1"></textarea>
        <button type="submit">
            Send
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 20.5L21 12L4.5 3.5L4.5 10.5L15 12L4.5 13.5L4.5 20.5Z" fill="currentColor"/>
            </svg>
        </button>
    `;

    chatContainer.appendChild(brandHeader);
    chatContainer.appendChild(messagesContainer);
    chatContainer.appendChild(chatInput);

    widgetContainer.appendChild(chatContainer);
    widgetContainer.appendChild(toggleButton);
    document.body.appendChild(widgetContainer);

    const textarea = chatInput.querySelector('textarea');
    const sendButton = chatInput.querySelector('button[type="submit"]');
    const closeButton = brandHeader.querySelector('.close-button');

    if (config.style.position === 'left') {
        chatContainer.style.right = 'auto';
        chatContainer.style.left = '32px';
        toggleButton.style.right = 'auto';
        toggleButton.style.left = '32px';
    }

    let currentSessionId = '';
    let sessionInitialized = false;
    let initializePromise = null;
    let isProcessing = false;
    let conversationStartersElement = null;

    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message bot typing-indicator';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';

    const scrollToBottom = () => {
        requestAnimationFrame(() => {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        });
    };

    const adjustTextareaHeight = () => {
        textarea.style.height = 'auto';
        textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    };

    const createMessageElement = (type, text) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}`;
        if (typeof text === 'string') {
            text.split('\n').forEach((line, index) => {
                if (index > 0) messageDiv.appendChild(document.createElement('br'));
                messageDiv.appendChild(document.createTextNode(line));
            });
        } else if (text instanceof Node) {
            messageDiv.appendChild(text);
        }
        return messageDiv;
    };

    const addBotMessage = (text) => {
        if (!text) return;
        const botMessageDiv = createMessageElement('bot', text);
        messagesContainer.appendChild(botMessageDiv);
        scrollToBottom();
    };

    const addUserMessage = (text) => {
        const userMessageDiv = createMessageElement('user', text);
        messagesContainer.appendChild(userMessageDiv);
        scrollToBottom();
    };

    const showTypingIndicator = () => {
        if (!typingIndicator.parentElement) {
            messagesContainer.appendChild(typingIndicator);
            scrollToBottom();
        }
    };

    const hideTypingIndicator = () => {
        if (typingIndicator.parentElement) {
            typingIndicator.parentElement.removeChild(typingIndicator);
        }
    };

    const hideConversationStarters = () => {
        if (conversationStartersElement && conversationStartersElement.parentElement) {
            conversationStartersElement.parentElement.removeChild(conversationStartersElement);
        }
        conversationStartersElement = null;
    };

    const renderConversationStarters = () => {
        hideConversationStarters();
        if (!config.conversationStarters || !config.conversationStarters.length) return;
        const container = document.createElement('div');
        container.className = 'conversation-starters';
        config.conversationStarters.forEach((starter) => {
            const starterConfig = typeof starter === 'string' ? { label: starter, message: starter } : starter;
            if (!starterConfig || (!starterConfig.label && !starterConfig.message)) return;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'conversation-starter';
            button.textContent = starterConfig.label || starterConfig.message;
            button.addEventListener('click', () => {
                const value = starterConfig.message || starterConfig.label;
                textarea.value = value;
                adjustTextareaHeight();
                sendCurrentMessage();
            });
            container.appendChild(button);
        });
        if (container.children.length) {
            conversationStartersElement = container;
            messagesContainer.appendChild(container);
            scrollToBottom();
        }
    };

    const parseBotResponse = (data) => {
        if (!data) return [];
        if (Array.isArray(data)) {
            return data
                .map((item) => (typeof item === 'string' ? item : item && item.output))
                .filter(Boolean);
        }
        if (typeof data === 'string') return [data];
        if (typeof data === 'object' && data.output) return [data.output];
        return [];
    };

    const handleBotResponse = (responseData) => {
        const messages = parseBotResponse(responseData);
        if (!messages.length) return;
        hideConversationStarters();
        messages.forEach((message) => addBotMessage(message));
    };

    const initializeSession = async () => {
        if (sessionInitialized) return;
        if (initializePromise) return initializePromise;
        initializePromise = (async () => {
            currentSessionId = crypto.randomUUID();
            if (config.branding.initialMessage) {
                addBotMessage(config.branding.initialMessage);
            }
            renderConversationStarters();
            if (!config.webhook.url) {
                sessionInitialized = true;
                return;
            }
            showTypingIndicator();
            try {
                const payload = [{
                    action: 'loadPreviousSession',
                    sessionId: currentSessionId,
                    route: config.webhook.route || '',
                    metadata: { userId: '' }
                }];
                const response = await fetch(config.webhook.url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const data = await response.json().catch(() => null);
                hideTypingIndicator();
                if (data) {
                    handleBotResponse(data);
                }
            } catch (error) {
                console.error('loadPreviousSession error:', error);
                hideTypingIndicator();
                addBotMessage('Hmm, I\'m having trouble connecting right now. Please try again in a moment.');
            } finally {
                sessionInitialized = true;
            }
        })();
        return initializePromise;
    };

    const sendCurrentMessage = async () => {
        const message = textarea.value.trim();
        if (!message || isProcessing) return;
        await initializeSession();
        hideConversationStarters();
        addUserMessage(message);
        textarea.value = '';
        adjustTextareaHeight();

        if (!config.webhook.url) {
            addBotMessage(config.branding.offlineMessage);
            return;
        }

        isProcessing = true;
        sendButton.disabled = true;
        showTypingIndicator();
        try {
            const payload = [{
                action: 'sendMessage',
                sessionId: currentSessionId,
                route: config.webhook.route || '',
                chatInput: message,
                metadata: { userId: '' }
            }];
            const response = await fetch(config.webhook.url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await response.json().catch(() => null);
            hideTypingIndicator();
            if (data) {
                handleBotResponse(data);
            } else {
                addBotMessage('I didn\'t catch that response. Mind asking again?');
            }
        } catch (error) {
            console.error('sendMessage error:', error);
            hideTypingIndicator();
            addBotMessage('Something went wrong while reaching our team. Please try again soon.');
        } finally {
            isProcessing = false;
            sendButton.disabled = false;
        }
    };

    toggleButton.addEventListener('click', async () => {
        const isOpen = chatContainer.classList.toggle('open');
        toggleButton.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
            await initializeSession();
            textarea.focus();
        }
    });

    closeButton.addEventListener('click', () => {
        chatContainer.classList.remove('open');
        toggleButton.setAttribute('aria-expanded', 'false');
    });

    sendButton.addEventListener('click', sendCurrentMessage);

    textarea.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            sendCurrentMessage();
        }
    });

    textarea.addEventListener('input', adjustTextareaHeight);

    // Auto open widget if configured
    if (userConfig?.behavior?.autoOpen) {
        setTimeout(() => {
            if (!chatContainer.classList.contains('open')) {
                toggleButton.click();
            }
        }, userConfig.behavior.autoOpenDelay || 500);
    }
})();
