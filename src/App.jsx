import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Brain, Activity, Zap, MessageSquare, Settings, BarChart3, Users, Globe,
  Cpu, Target, TrendingUp, Clock, CheckCircle2, AlertCircle, Play, Pause,
  RefreshCw, Sparkles, Command, Send, Mic, MicOff, Volume2, VolumeX,
  ChevronRight, Bot, Wifi, Battery, Thermometer, Cpu as CpuIcon, Crown,
  Wand2, Lightbulb, Calendar, FileText, Code, Search, Hash, X, Menu,
  Plus, Filter, MoreHorizontal, ArrowUpRight, TrendingUp as TrendIcon
} from 'lucide-react';
import './App.css';

// Pete Brain - Enhanced AI
class PeteBrain {
  constructor() {
    this.memory = [];
    this.context = { lastTopic: null, conversationCount: 0 };
    this.responses = {
      greetings: [
        "Yo! Pete here. What's the move?",
        "Sup boss! Ready to get things done.",
        "Hey! Jalapeño Pete at your service.",
        "What's good? I'm vibing and ready to help."
      ],
      commands: {
        analyze: ["Firing up the Data Analyst!", "Data Analyst on it!", "Let me crunch those numbers."],
        write: ["Content Writer spinning up!", "Let's cook up some content.", "Writer ready to work."],
        code: ["Code Assistant locked in!", "Time to review some code.", "Code mode activated."],
        research: ["Research Bot going deep!", "Hunting for intel.", "Research mode engaged."]
      },
      questions: {
        who: "I'm Jalapeño Pete - thought slinger, real guy, never had a real job but always get the job done.",
        what: "I can deploy agents, manage tasks, analyze data, write content, review code, do research - whatever you need.",
        how: "Simple - tell me what you need, I figure out the best agent, and they get it done."
      },
      status: "All systems smooth. Agents are vibing, tasks are flowing, we're eating!",
      default: ["I feel you.", "Got it.", "Say less.", "I'm tracking."]
    };
  }

  detectIntent(msg) {
    const lower = msg.toLowerCase();
    if (/\b(hello|hi|hey|yo|sup)\b/.test(lower)) return 'greeting';
    if (/\b(analyze|data|chart|report)\b/.test(lower)) return 'analyze';
    if (/\b(write|content|blog|post)\b/.test(lower)) return 'write';
    if (/\b(code|review|debug|fix)\b/.test(lower)) return 'code';
    if (/\b(research|find|search|look up)\b/.test(lower)) return 'research';
    if (/\b(status|how are|what's up)\b/.test(lower)) return 'status';
    if (/\b(who are|what are you)\b/.test(lower)) return 'who';
    if (/\b(what can|what do)\b/.test(lower)) return 'what';
    return 'default';
  }

  respond(msg) {
    const intent = this.detectIntent(msg);
    let response = '';

    switch(intent) {
      case 'greeting':
        response = this.random(this.responses.greetings);
        break;
      case 'analyze':
      case 'write':
      case 'code':
      case 'research':
        response = this.random(this.responses.commands[intent]);
        break;
      case 'who':
        response = this.responses.questions.who;
        break;
      case 'what':
        response = this.responses.questions.what;
        break;
      case 'status':
        response = this.responses.status;
        break;
      default:
        response = this.random(this.responses.default) + " What do you need?";
    }

    this.memory.push({ msg, response, intent });
    return { response, intent };
  }

  random(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
}

const peteBrain = new PeteBrain();

// Voice Hook
const useVoice = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (e) => {
        const transcript = Array.from(e.results)
          .map(r => r[0].transcript)
          .join('');
        setTranscript(transcript);
      };

      recognitionRef.current.onerror = (e) => {
        console.error('Speech error:', e);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        if (isListening) recognitionRef.current.start();
      };
    }
  }, []);

  const startListening = useCallback(() => {
    if (recognitionRef.current) {
      setTranscript('');
      setIsListening(true);
      recognitionRef.current.start();
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      setIsListening(false);
      recognitionRef.current.stop();
    }
  }, []);

  const speak = useCallback((text) => {
    if (synthRef.current) {
      synthRef.current.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.1;
      utterance.pitch = 0.9;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      synthRef.current.speak(utterance);
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  }, []);

  return { isListening, isSpeaking, transcript, startListening, stopListening, speak, stopSpeaking };
};

// Components
const PeteAvatar = ({ mood, isSpeaking, isListening, onClick }) => (
  <div className={`pete-avatar-container ${isSpeaking ? 'speaking' : ''} ${isListening ? 'listening' : ''}`} onClick={onClick}>
    <div className="pete-glow"></div>
    <div className="pete-ring"></div>
    <div className="pete-avatar">
      <div className="swan-head">
        <div className="swan-neck"></div>
        <div className="swan-face">
          <div className="pete-cap"><span>SOUL</span></div>
          <div className="swan-eyes">
            <span className={`eye ${mood === 'chill' ? 'chill' : ''}`}></span>
            <span className={`eye ${mood === 'chill' ? 'chill' : ''}`}></span>
          </div>
          <div className="swan-beak"></div>
          <div className="cigarette">
            <div className="smoke"></div>
            <div className="smoke delay-1"></div>
            <div className="smoke delay-2"></div>
          </div>
        </div>
      </div>
      <div className="pete-hoodie">
        <div className="hoodie-strings"></div>
      </div>
    </div>
    {isSpeaking && (
      <div className="voice-waves">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="v-wave" style={{ animationDelay: `${i * 0.1}s` }}></span>
        ))}
      </div>
    )}
  </div>
);

const ChatMessage = ({ text, isUser, isTyping }) => (
  <div className={`chat-message ${isUser ? 'user' : 'pete'}`}>
    {!isUser && (
      <div className="message-avatar">
        <Crown size={14} />
      </div>
    )}
    <div className="message-bubble">
      {isTyping ? (
        <div className="typing">
          <span></span><span></span><span></span>
        </div>
      ) : (
        <p>{text}</p>
      )}
    </div>
  </div>
);

const MetricCard = ({ title, value, change, icon: Icon, trend, onClick }) => (
  <div className="metric-card" onClick={onClick}>
    <div className="metric-bg"></div>
    <div className="metric-header">
      <div className="metric-icon"><Icon size={20} /></div>
      <span className={`trend ${trend}`}>{trend === 'up' ? '+' : ''}{change}</span>
    </div>
    <div className="metric-value">{value}</div>
    <div className="metric-title">{title}</div>
    <div className="metric-chart">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="chart-bar" style={{ height: `${25 + Math.random() * 50}%` }}></div>
      ))}
    </div>
  </div>
);

const AgentCard = ({ name, status, type, tasks, icon: Icon, onClick, isSelected }) => (
  <div className={`agent-card ${status} ${isSelected ? 'selected' : ''}`} onClick={onClick}>
    <div className="agent-shine"></div>
    <div className="agent-header">
      <div className="agent-icon">
        <Icon size={20} />
        {status === 'active' && <span className="pulse-dot"></span>}
      </div>
      <div className="agent-status-badge">{status}</div>
    </div>
    <div className="agent-name">{name}</div>
    <div className="agent-type">{type}</div>
    <div className="agent-footer">
      <span className="task-count">{tasks} tasks</span>
      <div className="mini-progress">
        <div className="mini-fill" style={{ width: `${Math.min(tasks * 12, 100)}%` }}></div>
      </div>
    </div>
  </div>
);

const TaskItem = ({ task, agent, status, time, priority, onClick }) => (
  <div className={`task-item ${status} p-${priority}`} onClick={onClick}>
    <div className="task-indicator"></div>
    <div className="task-icon">
      {status === 'completed' ? <CheckCircle2 size={16} /> : 
       status === 'running' ? <RefreshCw size={16} className="spin" /> : <Clock size={16} />}
    </div>
    <div className="task-content">
      <div className="task-title">{task}</div>
      <div className="task-meta">
        <span className="agent">{agent}</span>
        <span>•</span>
        <span>{time}</span>
      </div>
    </div>
    <div className={`task-badge ${status}`}>{status}</div>
  </div>
);

const VoiceButton = ({ isListening, isSpeaking, onClick }) => (
  <button className={`voice-button ${isListening ? 'listening' : ''} ${isSpeaking ? 'speaking' : ''}`} onClick={onClick}>
    <div className="voice-ring"></div>
    <div className="voice-icon">
      {isListening ? <Mic size={24} /> : isSpeaking ? <Volume2 size={24} /> : <Mic size={24} />}
    </div>
    <div className="voice-pulse"></div>
  </button>
);

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState([
    { text: "Yo, I'm Pete. Thought slinger, real guy. Talk to me - I got you.", isUser: false }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const chatScrollRef = useRef(null);
  
  const { isListening, isSpeaking, transcript, startListening, stopListening, speak, stopSpeaking } = useVoice();

  const [agents] = useState([
    { name: 'Data Analyst', status: 'active', type: 'Analytics', tasks: 3, icon: BarChart3 },
    { name: 'Content Writer', status: 'active', type: 'Creative', tasks: 5, icon: FileText },
    { name: 'Code Assistant', status: 'idle', type: 'Development', tasks: 0, icon: Code },
    { name: 'Research Bot', status: 'active', type: 'Research', tasks: 2, icon: Search },
    { name: 'Task Manager', status: 'active', type: 'Operations', tasks: 8, icon: Target },
    { name: 'Social Agent', status: 'paused', type: 'Social', tasks: 1, icon: Users },
  ]);

  const [tasks] = useState([
    { id: 1, task: 'Analyze market trends Q1 2026', agent: 'Data Analyst', status: 'running', time: '2m ago', priority: 'high' },
    { id: 2, task: 'Generate weekly report', agent: 'Content Writer', status: 'completed', time: '5m ago', priority: 'normal' },
    { id: 3, task: 'Review code PR #234', agent: 'Code Assistant', status: 'pending', time: '10m ago', priority: 'high' },
    { id: 4, task: 'Research competitor analysis', agent: 'Research Bot', status: 'running', time: '15m ago', priority: 'normal' },
  ]);

  const metrics = [
    { title: 'Tasks', value: '1,247', change: '12%', icon: Activity, trend: 'up' },
    { title: 'Agents', value: '6', change: '2', icon: Brain, trend: 'up' },
    { title: 'Success', value: '94%', change: '3%', icon: TrendingUp, trend: 'up' },
    { title: 'Speed', value: '1.2s', change: '0.3', icon: Zap, trend: 'up' },
  ];

  // Auto-scroll chat
  useEffect(() => {
    chatScrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Handle voice transcript
  useEffect(() => {
    if (transcript && !isListening) {
      handleSend(transcript);
    }
  }, [isListening, transcript]);

  const handleSend = async (text) => {
    if (!text.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { text, isUser: true }]);
    setInputText('');
    setIsTyping(true);

    // Get Pete's response
    const { response } = peteBrain.respond(text);

    // Simulate typing delay
    await new Promise(r => setTimeout(r, 500 + Math.random() * 1000));
    
    setIsTyping(false);
    setMessages(prev => [...prev, { text: response, isUser: false }]);
    
    // Speak the response
    speak(response);
  };

  const toggleVoice = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      startListening();
    }
  };

  const handleQuickAction = (action) => {
    const messages = {
      analyze: 'analyze my latest data',
      write: 'write some content for me',
      code: 'review my code',
      research: 'research competitors'
    };
    handleSend(messages[action]);
  };

  return (
    <div className="kai-os">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <Crown size={24} />
            </div>
            <div className="logo-text">
              <span className="logo-title">Kai OS</span>
              <span className="logo-version">v3.0</span>
            </div>
          </div>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={20} />
          </button>
        </div>

        {/* Pete Section */}
        <div className="pete-section">
          <PeteAvatar 
            mood="chill" 
            isSpeaking={isSpeaking} 
            isListening={isListening}
            onClick={toggleVoice}
          />
          <div className="pete-info">
            <span className="pete-name">Jalapeño Pete</span>
            <span className="pete-status">
              {isListening ? 'Listening...' : isSpeaking ? 'Speaking...' : 'Online'}
            </span>
          </div>
          <VoiceButton isListening={isListening} isSpeaking={isSpeaking} onClick={toggleVoice} />
        </div>

        {/* Chat */}
        <div className="chat-section">
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <ChatMessage key={i} {...msg} />
            ))}
            {isTyping && <ChatMessage isTyping />}
            <div ref={chatScrollRef} />
          </div>
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); handleSend(inputText); }}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isListening ? 'Listening...' : 'Type or speak...'}
              disabled={isListening}
            />
            <button type="button" className={`mic-btn ${isListening ? 'active' : ''}`} onClick={toggleVoice}>
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
            <button type="submit" className="send-btn" disabled={!inputText.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>

        {/* Navigation */}
        <nav className="nav">
          {[
            { id: 'dashboard', icon: Sparkles, label: 'Dashboard' },
            { id: 'agents', icon: Bot, label: 'Agents', badge: 6 },
            { id: 'tasks', icon: Target, label: 'Tasks', badge: 4, active: true },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map(item => (
            <button 
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.badge && (
                <span className={`nav-badge ${item.active ? 'active' : ''}`}>{item.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="system-stats">
            <span><CpuIcon size={12} /> 42%</span>
            <span><Thermometer size={12} /> 45°</span>
            <span><Battery size={12} /> 98%</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p>Welcome back, Boss</p>
          </div>
          <div className="header-actions">
            <button className="btn-icon">
              <RefreshCw size={18} />
            </button>
            <button className="btn-primary" onClick={() => setShowTaskModal(true)}>
              <Plus size={18} />
              <span>New Task</span>
            </button>
          </div>
        </header>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="dashboard">
            {/* Metrics */}
            <section className="metrics-section">
              <div className="section-header">
                <h2>Overview</h2>
                <span className="live-badge">
                  <span className="pulse"></span>
                  Live
                </span>
              </div>
              <div className="metrics-grid">
                {metrics.map((m, i) => (
                  <MetricCard key={i} {...m} />
                ))}
              </div>
            </section>

            {/* Quick Actions */}
            <section className="quick-actions">
              <h3>Quick Moves</h3>
              <div className="actions-row">
                {[
                  { icon: BarChart3, label: 'Analyze', action: 'analyze' },
                  { icon: FileText, label: 'Write', action: 'write' },
                  { icon: Code, label: 'Code', action: 'code' },
                  { icon: Search, label: 'Research', action: 'research' },
                ].map((action, i) => (
                  <button key={i} className="action-pill" onClick={() => handleQuickAction(action.action)}>
                    <action.icon size={16} />
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Agents */}
            <section className="agents-section">
              <div className="section-header">
                <h2>Active Agents</h2>
                <button className="link-btn" onClick={() => setActiveTab('agents')}>
                  View All <ChevronRight size={14} />
                </button>
              </div>
              <div className="agents-row">
                {agents.slice(0, 4).map((agent, i) => (
                  <AgentCard 
                    key={i} 
                    {...agent} 
                    isSelected={selectedAgent === agent.name}
                    onClick={() => setSelectedAgent(agent.name === selectedAgent ? null : agent.name)}
                  />
                ))}
              </div>
            </section>

            {/* Tasks & Logs */}
            <div className="split-section">
              <section className="tasks-section">
                <div className="section-header">
                  <h2>Recent Tasks</h2>
                  <div className="filter-tabs">
                    <button className="active">All</button>
                    <button>Running</button>
                    <button>Done</button>
                  </div>
                </div>
                <div className="tasks-list">
                  {tasks.map(task => (
                    <TaskItem key={task.id} {...task} />
                  ))}
                </div>
              </section>

              <section className="logs-section">
                <div className="section-header">
                  <h2>Activity</h2>
                </div>
                <div className="logs-list">
                  {[
                    { type: 'success', msg: 'Task completed', time: '2m ago' },
                    { type: 'info', msg: 'Agent deployed', time: '5m ago' },
                    { type: 'warning', msg: 'High CPU usage', time: '12m ago' },
                  ].map((log, i) => (
                    <div key={i} className={`log-item ${log.type}`}>
                      <span className="log-dot"></span>
                      <span className="log-msg">{log.msg}</span>
                      <span className="log-time">{log.time}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* Agents Tab */}
        {activeTab === 'agents' && (
          <div className="agents-page">
            <div className="page-stats">
              <div className="stat-box">
                <span className="stat-num">{agents.length}</span>
                <span className="stat-label">Total</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">{agents.filter(a => a.status === 'active').length}</span>
                <span className="stat-label">Active</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">19</span>
                <span className="stat-label">Tasks</span>
              </div>
            </div>
            <div className="agents-grid">
              {agents.map((agent, i) => (
                <AgentCard 
                  key={i} 
                  {...agent} 
                  isSelected={selectedAgent === agent.name}
                  onClick={() => setSelectedAgent(agent.name === selectedAgent ? null : agent.name)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="tasks-page">
            <div className="page-stats">
              <div className="stat-box">
                <span className="stat-num">{tasks.filter(t => t.status === 'pending').length}</span>
                <span className="stat-label">Pending</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">{tasks.filter(t => t.status === 'running').length}</span>
                <span className="stat-label">Running</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">{tasks.filter(t => t.status === 'completed').length}</span>
                <span className="stat-label">Done</span>
              </div>
            </div>
            <div className="tasks-list full">
              {tasks.map(task => (
                <TaskItem key={task.id} {...task} />
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="analytics-page">
            <div className="coming-soon">
              <div className="cs-icon">
                <BarChart3 size={48} />
              </div>
              <h2>Analytics Coming Soon</h2>
              <p>Deep insights and visualizations in the next drop</p>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="settings-page">
            <div className="settings-grid">
              <div className="setting-card">
                <h3>General</h3>
                {['Auto-start Agents', 'Voice Responses', 'Notifications'].map((label, i) => (
                  <label key={i} className="toggle-row">
                    <span>{label}</span>
                    <input type="checkbox" defaultChecked />
                  </label>
                ))}
              </div>
              <div className="setting-card">
                <h3>Voice</h3>
                <div className="voice-settings">
                  <div className="slider-row">
                    <span>Speed</span>
                    <input type="range" min="0.5" max="2" step="0.1" defaultValue="1.1" />
                  </div>
                  <div className="slider-row">
                    <span>Pitch</span>
                    <input type="range" min="0.5" max="2" step="0.1" defaultValue="0.9" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Task Modal */}
      {showTaskModal && (
        <div className="modal-overlay" onClick={() => setShowTaskModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create New Task</h3>
              <button className="close-btn" onClick={() => setShowTaskModal(false)}>
                <X size={20} />
              </button>
            </div>
            <input type="text" placeholder="What needs to be done?" />
            <select>
              <option>Select agent...</option>
              {agents.map(a => <option key={a.name}>{a.name}</option>)}
            </select>
            <div className="priority-pills">
              <button>Low</button>
              <button className="active">Normal</button>
              <button>High</button>
            </div>
            <button className="btn-primary full">Create Task</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
