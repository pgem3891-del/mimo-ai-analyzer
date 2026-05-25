# MiMo Code Analyzer

> AI-Powered Code Review & Documentation Tool built with Xiaomi MiMo-V2.5

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/flask-3.0+-green.svg)
![MiMo](https://img.shields.io/badge/MiMo-V2.5--Pro-orange.svg)

## 🌟 Overview

MiMo Code Analyzer is a web-based application that leverages Xiaomi's MiMo-V2.5-Pro AI model to provide intelligent code analysis, review, and documentation. It offers a modern, user-friendly interface for developers to quickly understand, improve, and document their code.

## ✨ Features

- **🔍 Code Review**: Comprehensive analysis for bugs, security vulnerabilities, and performance issues
- **💡 Code Explanation**: Get clear, simple explanations of complex code
- **📚 Auto Documentation**: Generate docstrings, comments, and usage examples
- **🔧 Refactoring Suggestions**: Improve code quality and maintainability
- **⚡ Performance Optimization**: Identify and fix performance bottlenecks
- **🌐 Multi-Language Support**: Python, JavaScript, TypeScript, Java, C++, Go, Rust, and more
- **📊 Token Usage Tracking**: Monitor API consumption in real-time
- **🎨 Modern UI**: Clean, dark-themed interface with responsive design

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- MiMo API Key (get it from [Xiaomi MiMo Platform](https://platform.xiaomimimo.com))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/mimo-code-analyzer.git
cd mimo-code-analyzer
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Configure environment variables**
```bash
# Create .env file
echo "MIMO_API_KEY=your_api_key_here" > .env
echo "PORT=5000" >> .env
```

4. **Run the application**
```bash
python src/app.py
```

5. **Open in browser**
```
http://localhost:5000
```

## 📖 Usage

### Web Interface

1. **Paste your code** in the left panel
2. **Select the programming language** (or use auto-detect)
3. **Choose an analysis type**:
   - Code Review
   - Explain Code
   - Generate Docs
   - Refactor
   - Optimize
4. **Click "Analyze Code"** and wait for results
5. **Copy or export** the results as needed

### API Usage

#### Analyze Code

```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "def hello(): print(\"Hello, World!\")",
    "type": "review",
    "language": "python"
  }'
```

#### Get Supported Languages

```bash
curl http://localhost:5000/api/languages
```

#### Get Analysis Types

```bash
curl http://localhost:5000/api/analysis-types
```

## 🏗️ Project Structure

```
mimo-code-analyzer/
├── src/
│   └── app.py           # Flask application
├── templates/
│   └── index.html       # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css    # Styling
│   └── js/
│       └── app.js       # Frontend logic
├── requirements.txt     # Python dependencies
├── .env                 # Environment variables (not tracked)
└── README.md           # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MIMO_API_KEY` | Your MiMo API key | Required |
| `PORT` | Server port | 5000 |

### Analysis Types

| Type | Description |
|------|-------------|
| `review` | Comprehensive code review |
| `explain` | Code explanation |
| `document` | Generate documentation |
| `refactor` | Refactoring suggestions |
| `optimize` | Performance optimization |

## 🛠️ Technologies Used

- **Backend**: Python, Flask
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **AI Model**: Xiaomi MiMo-V2.5-Pro
- **API**: OpenAI-compatible format

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Xiaomi MiMo](https://platform.xiaomimimo.com/) for providing the AI model API
- [Xiaomi MiMo 100T Token Creator Program](https://100t.xiaomimimo.com/) for the inspiration

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Built with ❤️ using Xiaomi MiMo-V2.5
