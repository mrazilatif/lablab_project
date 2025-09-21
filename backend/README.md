# Lablob Medical Backend

AI-powered medical assistant backend built with FastAPI and Google Gemini.

## Features

- 🤖 AI-powered medical assistance using Google Gemini
- 🚀 Fast and efficient FastAPI backend
- 🔒 Secure API endpoints with proper error handling
- 📊 Health monitoring endpoints
- 🛡️ Input validation and rate limiting
- 📝 Comprehensive logging
- 🔄 CORS support for frontend integration

## Quick Start

### Prerequisites

- Python 3.11 or higher
- UV package manager
- Google Gemini API key

### Installation

1. **Clone the repository and navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   uv sync
   ```

3. **Create environment file:**
   ```bash
   # Create .env file in backend directory
   echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env
   echo "FRONTEND_ORIGIN=http://localhost:3000" >> .env
   ```

4. **Start the server:**
   ```bash
   # Option 1: Using the startup script (recommended)
   uv run python start.py
   
   # Option 2: Direct uvicorn command
   uv run uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### API Endpoints

- `GET /` - Root health check
- `GET /health` - Health status
- `POST /chat` - Chat with medical assistant
- `GET /docs` - Interactive API documentation
- `GET /redoc` - Alternative API documentation

### Example Usage

```bash
# Health check
curl http://localhost:8000/health

# Chat with medical assistant
curl -X POST "http://localhost:8000/chat" \
  -H "Content-Type: application/json" \
  -d '{"message": "What are the symptoms of a cold?"}'
```

## Development

### Running in Development Mode

```bash
uv run uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Code Quality

```bash
# Format code
uv run black .

# Sort imports
uv run isort .

# Lint code
uv run flake8 .
```

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `GEMINI_API_KEY` | Google Gemini API key | Yes | - |
| `FRONTEND_ORIGIN` | Frontend URL for CORS | No | http://localhost:3000 |
| `BACKEND_HOST` | Server host | No | 0.0.0.0 |
| `BACKEND_PORT` | Server port | No | 8000 |

## Troubleshooting

### Common Issues

1. **"GEMINI_API_KEY is not set"**
   - Make sure you have created a `.env` file with your Gemini API key
   - Verify the API key is valid and has proper permissions

2. **"ModuleNotFoundError: No module named 'backend'"**
   - Make sure you're running the command from the correct directory
   - Use `uv run uvicorn main:app --reload` instead of `backend.main:app`

3. **CORS errors in frontend**
   - Check that `FRONTEND_ORIGIN` is set correctly in your `.env` file
   - Verify the frontend is running on the expected port

### Logs

The application provides detailed logging. Check the console output for:
- Server startup messages
- API request/response logs
- Error details and stack traces

## License

MIT License
