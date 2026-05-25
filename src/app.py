"""
MiMo Code Analyzer - AI-Powered Code Review & Documentation Tool
Built for Xiaomi MiMo 100T Token Creator Incentive Program
"""

import os
import json
from datetime import datetime
from flask import Flask, render_template, request, jsonify
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

# Get the directory of the app
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, 'templates'),
    static_folder=os.path.join(BASE_DIR, 'static')
)

# Initialize MiMo client
# Support both standard and token-plan endpoints
MIMO_BASE_URL = os.environ.get("MIMO_BASE_URL", "https://api.xiaomimimo.com/v1")
client = OpenAI(
    api_key=os.environ.get("MIMO_API_KEY"),
    base_url=MIMO_BASE_URL
)

SYSTEM_PROMPT = """You are MiMo Code Analyzer, an AI assistant specialized in code analysis, review, and documentation. You are developed by Xiaomi.

Your capabilities:
1. Code Review: Analyze code for bugs, security issues, performance problems, and best practices
2. Code Explanation: Explain complex code in simple terms
3. Documentation: Generate comprehensive documentation for code
4. Refactoring: Suggest improvements and refactoring opportunities
5. Multi-language Support: Analyze code in Python, JavaScript, TypeScript, Java, C++, Go, Rust, and more

When analyzing code, provide:
- Clear, structured feedback
- Specific line references when applicable
- Severity levels (critical, warning, info)
- Actionable suggestions
- Code examples for improvements when relevant

Always be constructive and educational in your feedback."""

ANALYSIS_TYPES = {
    "review": "Perform a comprehensive code review focusing on bugs, security, performance, and best practices",
    "explain": "Explain what the code does in clear, simple terms",
    "document": "Generate comprehensive documentation including docstrings, comments, and usage examples",
    "refactor": "Suggest refactoring opportunities to improve code quality, readability, and maintainability",
    "optimize": "Analyze for performance optimization opportunities"
}


def analyze_code(code: str, analysis_type: str, language: str = "auto") -> dict:
    """Analyze code using MiMo model"""
    
    if language == "auto":
        lang_instruction = "First, identify the programming language of the code."
    else:
        lang_instruction = f"The code is written in {language}."
    
    user_prompt = f"""{lang_instruction}

Analysis Type: {analysis_type.upper()} - {ANALYSIS_TYPES.get(analysis_type, 'General analysis')}

Code to analyze:
```{language if language != 'auto' else ''}
{code}
```

Please provide a detailed analysis following these guidelines:
1. Start with a brief summary
2. List findings with severity levels (🔴 Critical, 🟡 Warning, 🔵 Info)
3. Provide specific line references when applicable
4. Include code examples for suggested improvements
5. End with overall recommendations

Format your response in markdown for readability."""

    try:
        response = client.chat.completions.create(
            model="mimo-v2.5-pro",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt}
            ],
            max_completion_tokens=4096,
            temperature=0.7,
            top_p=0.95,
            stream=False
        )
        
        # Extract token usage
        usage = {
            "prompt_tokens": response.usage.prompt_tokens if response.usage else 0,
            "completion_tokens": response.usage.completion_tokens if response.usage else 0,
            "total_tokens": response.usage.total_tokens if response.usage else 0
        }
        
        return {
            "success": True,
            "analysis": response.choices[0].message.content,
            "usage": usage,
            "model": response.model,
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        return {
            "success": False,
            "error": str(e),
            "timestamp": datetime.now().isoformat()
        }


@app.route("/")
def index():
    """Render main page"""
    return render_template("index.html")


@app.route("/api/analyze", methods=["POST"])
def api_analyze():
    """API endpoint for code analysis"""
    data = request.json
    
    code = data.get("code", "")
    analysis_type = data.get("type", "review")
    language = data.get("language", "auto")
    
    if not code.strip():
        return jsonify({"success": False, "error": "No code provided"}), 400
    
    if analysis_type not in ANALYSIS_TYPES:
        return jsonify({"success": False, "error": f"Invalid analysis type. Must be one of: {list(ANALYSIS_TYPES.keys())}"}), 400
    
    result = analyze_code(code, analysis_type, language)
    return jsonify(result)


@app.route("/api/languages", methods=["GET"])
def api_languages():
    """Return supported languages"""
    languages = [
        {"id": "auto", "name": "Auto-detect"},
        {"id": "python", "name": "Python"},
        {"id": "javascript", "name": "JavaScript"},
        {"id": "typescript", "name": "TypeScript"},
        {"id": "java", "name": "Java"},
        {"id": "cpp", "name": "C++"},
        {"id": "csharp", "name": "C#"},
        {"id": "go", "name": "Go"},
        {"id": "rust", "name": "Rust"},
        {"id": "ruby", "name": "Ruby"},
        {"id": "php", "name": "PHP"},
        {"id": "swift", "name": "Swift"},
        {"id": "kotlin", "name": "Kotlin"},
        {"id": "sql", "name": "SQL"},
        {"id": "html", "name": "HTML"},
        {"id": "css", "name": "CSS"}
    ]
    return jsonify(languages)


@app.route("/api/analysis-types", methods=["GET"])
def api_analysis_types():
    """Return available analysis types"""
    types = [
        {"id": "review", "name": "Code Review", "icon": "🔍", "desc": "Bugs, security, performance"},
        {"id": "explain", "name": "Explain Code", "icon": "💡", "desc": "Understand what code does"},
        {"id": "document", "name": "Generate Docs", "icon": "📚", "desc": "Create documentation"},
        {"id": "refactor", "name": "Refactor", "icon": "🔧", "desc": "Improve code quality"},
        {"id": "optimize", "name": "Optimize", "icon": "⚡", "desc": "Performance improvements"}
    ]
    return jsonify(types)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
