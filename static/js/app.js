/**
 * MiMo Code Analyzer - Frontend Application
 * Handles UI interactions and API calls to the backend
 */

// State Management
const state = {
    selectedAnalysisType: 'review',
    isLoading: false,
    currentResult: null
};

// DOM Elements
const elements = {
    codeInput: document.getElementById('code-input'),
    languageSelect: document.getElementById('language-select'),
    analysisTypes: document.getElementById('analysis-types'),
    analyzeBtn: document.getElementById('analyze-btn'),
    clearBtn: document.getElementById('clear-btn'),
    sampleBtn: document.getElementById('sample-btn'),
    copyBtn: document.getElementById('copy-btn'),
    exportBtn: document.getElementById('export-btn'),
    statsCard: document.getElementById('stats-card'),
    promptTokens: document.getElementById('prompt-tokens'),
    completionTokens: document.getElementById('completion-tokens'),
    totalTokens: document.getElementById('total-tokens'),
    modelName: document.getElementById('model-name'),
    resultsPlaceholder: document.getElementById('results-placeholder'),
    resultsLoading: document.getElementById('results-loading'),
    resultsContent: document.getElementById('results-content'),
    resultsError: document.getElementById('results-error')
};

// Sample code snippets for demonstration
const sampleCodes = {
    python: `def fibonacci(n):
    if n <= 1:
        return n
    else:
        return fibonacci(n-1) + fibonacci(n-2)

# Calculate first 10 Fibonacci numbers
for i in range(10):
    print(f"F({i}) = {fibonacci(i)}")

class DataProcessor:
    def __init__(self, data):
        self.data = data
    
    def process(self):
        result = []
        for item in self.data:
            if item > 0:
                result.append(item * 2)
        return result`,
    
    javascript: `// User authentication function
async function authenticateUser(username, password) {
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        if (!response.ok) {
            throw new Error('Authentication failed');
        }
        
        const data = await response.json();
        localStorage.setItem('token', data.token);
        return true;
    } catch (error) {
        console.error('Login error:', error);
        return false;
    }
}

// Event listener
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    await authenticateUser(username, password);
});`
};

// Initialize the application
function init() {
    loadAnalysisTypes();
    loadLanguages();
    setupEventListeners();
    selectAnalysisType('review');
}

// Load analysis types from API
async function loadAnalysisTypes() {
    try {
        const response = await fetch('/api/analysis-types');
        const types = await response.json();
        renderAnalysisTypes(types);
    } catch (error) {
        console.error('Failed to load analysis types:', error);
        // Use default types
        renderAnalysisTypes([
            { id: 'review', name: 'Code Review', icon: '🔍', desc: 'Bugs, security, performance' },
            { id: 'explain', name: 'Explain Code', icon: '💡', desc: 'Understand what code does' },
            { id: 'document', name: 'Generate Docs', icon: '📚', desc: 'Create documentation' },
            { id: 'refactor', name: 'Refactor', icon: '🔧', desc: 'Improve code quality' },
            { id: 'optimize', name: 'Optimize', icon: '⚡', desc: 'Performance improvements' }
        ]);
    }
}

// Render analysis type buttons
function renderAnalysisTypes(types) {
    elements.analysisTypes.innerHTML = types.map(type => `
        <button class="analysis-type-btn" data-type="${type.id}">
            <span class="type-icon">${type.icon}</span>
            <div class="type-info">
                <div class="type-name">${type.name}</div>
                <div class="type-desc">${type.desc}</div>
            </div>
        </button>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.analysis-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectAnalysisType(btn.dataset.type);
        });
    });
}

// Load supported languages
async function loadLanguages() {
    try {
        const response = await fetch('/api/languages');
        const languages = await response.json();
        renderLanguages(languages);
    } catch (error) {
        console.error('Failed to load languages:', error);
    }
}

// Render language options
function renderLanguages(languages) {
    elements.languageSelect.innerHTML = languages.map(lang => 
        `<option value="${lang.id}">${lang.name}</option>`
    ).join('');
}

// Select an analysis type
function selectAnalysisType(type) {
    state.selectedAnalysisType = type;
    
    // Update UI
    document.querySelectorAll('.analysis-type-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.type === type);
    });
}

// Setup event listeners
function setupEventListeners() {
    elements.analyzeBtn.addEventListener('click', analyzeCode);
    elements.clearBtn.addEventListener('click', clearCode);
    elements.sampleBtn.addEventListener('click', loadSampleCode);
    elements.copyBtn.addEventListener('click', copyResults);
    elements.exportBtn.addEventListener('click', exportResults);
    
    // Keyboard shortcut
    elements.codeInput.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            analyzeCode();
        }
    });
}

// Analyze code
async function analyzeCode() {
    const code = elements.codeInput.value.trim();
    
    if (!code) {
        showError('Please enter some code to analyze.');
        return;
    }
    
    if (state.isLoading) return;
    
    state.isLoading = true;
    showLoading();
    
    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                code: code,
                type: state.selectedAnalysisType,
                language: elements.languageSelect.value
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            state.currentResult = result;
            showResults(result);
            updateStats(result.usage, result.model);
        } else {
            showError(result.error || 'Analysis failed. Please try again.');
        }
    } catch (error) {
        console.error('Analysis error:', error);
        showError('Failed to connect to the server. Please check your connection.');
    } finally {
        state.isLoading = false;
    }
}

// Clear code input
function clearCode() {
    elements.codeInput.value = '';
    hideResults();
}

// Load sample code
function loadSampleCode() {
    const language = elements.languageSelect.value;
    const sample = sampleCodes[language] || sampleCodes.python;
    elements.codeInput.value = sample;
    if (language === 'auto') {
        elements.languageSelect.value = 'python';
    }
}

// Show loading state
function showLoading() {
    elements.resultsPlaceholder.style.display = 'none';
    elements.resultsContent.style.display = 'none';
    elements.resultsError.style.display = 'none';
    elements.resultsLoading.style.display = 'flex';
}

// Show results
function showResults(result) {
    elements.resultsPlaceholder.style.display = 'none';
    elements.resultsLoading.style.display = 'none';
    elements.resultsError.style.display = 'none';
    elements.resultsContent.style.display = 'block';
    
    // Convert markdown to HTML (simple implementation)
    elements.resultsContent.innerHTML = parseMarkdown(result.analysis);
}

// Show error
function showError(message) {
    elements.resultsPlaceholder.style.display = 'none';
    elements.resultsLoading.style.display = 'none';
    elements.resultsContent.style.display = 'none';
    elements.resultsError.style.display = 'block';
    elements.resultsError.textContent = message;
}

// Hide results
function hideResults() {
    elements.resultsPlaceholder.style.display = 'flex';
    elements.resultsLoading.style.display = 'none';
    elements.resultsContent.style.display = 'none';
    elements.resultsError.style.display = 'none';
    elements.statsCard.style.display = 'none';
}

// Update stats display
function updateStats(usage, model) {
    if (!usage) return;
    
    elements.statsCard.style.display = 'block';
    elements.promptTokens.textContent = usage.prompt_tokens?.toLocaleString() || '0';
    elements.completionTokens.textContent = usage.completion_tokens?.toLocaleString() || '0';
    elements.totalTokens.textContent = usage.total_tokens?.toLocaleString() || '0';
    elements.modelName.textContent = `Model: ${model || 'mimo-v2.5-pro'}`;
}

// Simple markdown parser
function parseMarkdown(text) {
    if (!text) return '';
    
    // Escape HTML
    let html = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    
    // Code blocks
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>');
    
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Headers
    html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    
    // Bold and italic
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    
    // Lists
    html = html.replace(/^\* (.+)$/gm, '<li>$1</li>');
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
    
    // Paragraphs
    html = html.replace(/\n\n/g, '</p><p>');
    html = '<p>' + html + '</p>';
    
    // Clean up empty paragraphs
    html = html.replace(/<p><\/p>/g, '');
    html = html.replace(/<p>(<h[1-6]>)/g, '$1');
    html = html.replace(/(<\/h[1-6]>)<\/p>/g, '$1');
    html = html.replace(/<p>(<ul>)/g, '$1');
    html = html.replace(/(<\/ul>)<\/p>/g, '$1');
    html = html.replace(/<p>(<pre>)/g, '$1');
    html = html.replace(/(<\/pre>)<\/p>/g, '$1');
    
    return html;
}

// Copy results to clipboard
async function copyResults() {
    if (!state.currentResult?.analysis) {
        alert('No results to copy.');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(state.currentResult.analysis);
        const originalText = elements.copyBtn.textContent;
        elements.copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            elements.copyBtn.textContent = originalText;
        }, 2000);
    } catch (error) {
        console.error('Failed to copy:', error);
        alert('Failed to copy to clipboard.');
    }
}

// Export results as JSON
function exportResults() {
    if (!state.currentResult) {
        alert('No results to export.');
        return;
    }
    
    const dataStr = JSON.stringify(state.currentResult, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `mimo-analysis-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', init);
