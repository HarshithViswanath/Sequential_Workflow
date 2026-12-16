# Content Pipeline: Sequential AI Workflow

A web application that turns raw text into a polished Hinglish video script through a sequential AI workflow. Text passes through three dedicated stages (copy editing, script writing with a hook, and Hinglish localization), where each stage's output becomes the next stage's input.

**Live demo:** https://sequential-workflow.onrender.com/

---

## Table of Contents

- [Overview](#overview)
- [The Problem](#the-problem)
- [Key Features](#key-features)
- [Workflow Stages](#workflow-stages)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [How It Works](#how-it-works)
- [Design Decisions](#design-decisions)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## Overview

Content Pipeline automates a common content-creation routine: clean up rough notes, write a video script with a strong opening, and adapt it for an Indian audience in Hinglish. Instead of asking one prompt to do everything, the workflow breaks the job into three focused steps that run in a fixed order, and the interface shows the result of every stage.

## The Problem

Turning raw text into platform-ready content usually takes several manual passes: edit the text, restructure it as a script, then localize it for the target audience. Each pass takes time, and quality varies from one pass to the next. A single large prompt that tries to do all three at once tends to produce uneven results and is hard to debug when something goes wrong.

## How This Project Addresses It

- **One job per stage:** each step has a narrow, well-defined task, which keeps outputs consistent.
- **Chained outputs:** every stage builds on the previous stage's result, so quality compounds through the pipeline.
- **Visible intermediate results:** the UI shows the output of each stage, making it easy to see where an improvement or problem comes from.
- **Easy to extend:** stages can be modified, reordered, or added without rewriting the rest of the system.

---

## Key Features

- **Sequential workflow:** three stages run in strict order, with each output feeding the next.
- **Copy editing and cleanup:** improves grammar, structure, and clarity of raw text.
- **Script writing with a hook:** converts the cleaned text into a video script with an engaging opening.
- **Hinglish localization:** produces natural Hinglish output for a wider Indian audience.
- **Stage-by-stage output:** the interface displays the result of each stage in its own panel.
- **Lightweight web interface:** built with HTML, CSS, and JavaScript, with no frontend build step.
- **Cloud-ready:** deployed on Render as a Python web service.

---

## Workflow Stages

| Stage | Purpose | Input | Output |
|---|---|---|---|
| 1. Copy Editing and Cleanup | Fixes grammar, structure, and clarity | Raw text | Cleaned, edited text |
| 2. Script Writing and Hook | Converts the text into a video script with a strong opening | Edited text | Video script |
| 3. Hinglish Localization | Adapts the script into natural Hinglish | Video script | Final Hinglish text |

> Stage prompts and logic live in `pipeline.py`. If you add or reorder stages, update this table to match.

---

## Architecture

```mermaid
flowchart TD
    A[Web UI<br/>HTML, CSS, JavaScript] -->|Raw text| B[Server<br/>server.py]
    B --> C[Pipeline orchestrator<br/>pipeline.py]
    C --> D[Stage 1<br/>Copy editing and cleanup]
    D --> E[Stage 2<br/>Script writing and hook]
    E --> F[Stage 3<br/>Hinglish localization]
    D -.-> G[(LLM provider)]
    E -.-> G
    F -.-> G
    F --> H[Stage outputs]
    H --> B
    B --> A
```

Text version:

```
Raw text (Web UI)
        |
        v
  Server (server.py)
        |
        v
  Pipeline (pipeline.py)  runs stages in strict order
        |
        |--> Stage 1: Copy editing and cleanup
        |--> Stage 2: Script writing and hook
        '--> Stage 3: Hinglish localization
        |
        v
  Stage outputs -> shown in the UI
```

### Layers

| Layer | Component | Responsibility |
|---|---|---|
| Client | `static/` | Collects raw text, triggers the run, displays each stage's output |
| Server | `server.py` | Serves the UI, exposes the pipeline endpoint, returns results |
| Orchestration | `pipeline.py` | Runs the stages in order and passes each output to the next |
| AI | LLM provider | Performs the actual editing, scripting, and localization |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Language | Python 3.10+ |
| Backend | [Add your framework, e.g. Flask or FastAPI] |
| AI / LLM | [Add your provider and model, e.g. Groq, OpenAI, or Gemini] |
| Frontend | HTML, CSS, JavaScript |
| Hosting | Render |

---

## Project Structure

```
Sequential_Workflow/
├── server.py           # Web server and API routes
├── pipeline.py         # Sequential workflow and stage logic
├── static/             # Frontend (HTML, CSS, JavaScript, assets)
├── requirements.txt    # Python dependencies
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.10 or higher
- `pip` and `venv`
- An API key for your LLM provider

## Configuration

| Variable | Required | Description |
|---|---|---|
| `[YOUR_API_KEY_NAME]` | Yes | API key for the LLM provider |

`.env` should be listed in `.gitignore` so secrets are not committed. For deployment, set these as environment variables in your hosting dashboard instead of using a file.

---

## API Reference

### `POST /[your-endpoint]`

Runs the sequential workflow on the submitted text.

**Request**

```json
{
  "text": "Your raw text here"
}
```

**Success response** (`200 OK`)

```json
{
  "edited_text": "Output of stage 1",
  "script": "Output of stage 2",
  "hinglish": "Output of stage 3"
}
```

**Example with curl**

```bash
curl -X POST http://127.0.0.1:5000/[your-endpoint] \
  -H "Content-Type: application/json" \
  -d '{"text": "your raw text here"}'
```

> The route name and the request and response field names above are placeholders. Update them to match `server.py`.

---

## How It Works

1. The user pastes raw text into the web interface and clicks Run pipeline.
2. The frontend sends the text to the server.
3. The server hands the text to the pipeline.
4. Stage 1 cleans and edits the text.
5. Stage 2 converts the edited text into a video script with a hook.
6. Stage 3 localizes the script into Hinglish.
7. The server returns the stage outputs, and the UI displays each one in its own panel.

---

## Design Decisions

- **Why a sequential workflow?** Each task depends on the previous one, and splitting them gives more consistent results than a single large prompt.
- **Why show every stage?** Visible intermediate outputs make the workflow transparent and easier to debug or tune.
- **Why a separate pipeline module?** Keeping orchestration in `pipeline.py` separates workflow logic from the web layer, so stages can change without touching the server.
- **Why a plain frontend?** A static HTML, CSS, and JavaScript interface keeps the project lightweight, with no build tooling.

---

## Deployment

The app is deployed on [Render](https://render.com) as a Python web service.

| Setting | Value |
|---|---|
| Build command | `pip install -r requirements.txt` |
| Start command | [Your start command, e.g. `gunicorn server:app` or `uvicorn server:app --host 0.0.0.0 --port $PORT`] |
| Environment variables | Add your API key in the Render dashboard |

On free hosting tiers, the first request after a period of inactivity can be slow while the service wakes up. Because each run makes several sequential model calls, consider a longer request timeout in production.

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Authentication or 401 errors | Missing or invalid API key | Check the key name and value in `.env` or the hosting dashboard |
| Request times out | Three sequential model calls take longer than one | Increase the server timeout |
| Module not found | Dependencies not installed | Activate the virtual environment and run `pip install -r requirements.txt` |
| Slow first load on Render | Free-tier service was asleep | Wait for the service to wake up, then retry |
| Hinglish output reads unnaturally | Prompt needs tuning | Adjust the stage 3 prompt in `pipeline.py` |

---

## Roadmap

- [ ] Streaming each stage's output as it completes
- [ ] Choice of output language and tone
- [ ] Copy-to-clipboard and download options for each output
- [ ] Editable stages and prompts from the UI
- [ ] Save and revisit past runs
- [ ] Automated tests for the pipeline and API

---

## Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

---

## License

This project is licensed under the MIT License.

---

## Author

**Harshith Viswanath**

- GitHub: [@HarshithViswanath](https://github.com/HarshithViswanath)
- LinkedIn: [https://www.linkedin.com/in/harshith-v-2a81032b3](https://www.linkedin.com/in/harshith-v-2a81032b3)