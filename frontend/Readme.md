import pypandoc, os
content = r'''# ClipForge AI — AI Video Clipping SaaS

> Turn long videos into short, ready-to-publish clips with AI.

ClipForge AI is a SaaS web application that helps creators, podcasters, educators, and marketing teams repurpose long videos into short-form content for YouTube Shorts, Instagram Reels, and TikTok.

The goal is to upload a video, let AI identify engaging moments, automatically create vertical clips with captions, review the results, and download finished MP4s.

---

## Product vision

**Long video in. Short clips out.**

ClipForge should make video repurposing simple:

1. Upload a video or provide an authorized video source.
2. Transcribe speech and identify interesting moments.
3. Select clip candidates with useful context and strong hooks.
4. Cut clips and convert them to a vertical 9:16 format.
5. Generate synchronized captions and apply a caption style.
6. Preview, edit, and export clips.

Only process content that the user owns, has permission to use, or is otherwise authorized to process. Do not build features designed to bypass platform restrictions or download copyrighted videos without authorization.

---

## Initial target users

Focus on one group first:

- Podcasters
- YouTube creators who publish long-form videos
- Coaches and educators
- Social media marketing agencies

The initial product should be easy for an individual creator to use. Agency/team features can come later.

---

## MVP scope

Build the product in small, testable phases. Do not attempt to implement every feature at once.

### Phase 1 — Frontend foundation

- Responsive marketing/landing page
- Navigation and footer
- Sign up and sign in screens
- Dashboard layout
- Projects and processing status
- Upload screen with drag-and-drop UI
- Clips results page
- Clip preview/editor UI
- Billing/usage page (UI initially)

### Phase 2 — Authentication and project data

- User registration and login
- Secure session/JWT handling
- PostgreSQL schema and migrations
- User-owned projects
- Project status and job status
- API validation and error handling

### Phase 3 — Upload and storage

- Upload videos securely
- File type and size validation
- Upload progress and retry UI
- Object storage (S3-compatible)
- Store source file metadata
- Never expose private storage credentials in frontend code

### Phase 4 — AI clip selection

- Transcribe audio (Whisper or a compatible transcription service)
- Preserve timestamps
- Analyze transcript segments using an LLM
- Identify clips with strong hooks, complete context, useful insights, emotion, humor, or storytelling
- Return structured clip candidates with start/end timestamps, title, explanation, and a score
- Validate timestamps server-side and avoid cutting sentences unnaturally

### Phase 5 — Video rendering

- Use FFmpeg to extract selected ranges
- Convert to 9:16 vertical video
- Implement a safe default crop and later add speaker/face tracking
- Generate synchronized subtitles
- Support caption presets
- Render downloadable MP4s
- Track render progress and failures

### Phase 6 — Editing and exports

- Preview clips in the browser
- Edit start/end times
- Edit clip title and caption text
- Select subtitle style
- Regenerate or re-render clips
- Download individual clips

### Phase 7 — Billing, limits, and launch

- Credit-based usage system
- Monthly plans and usage limits
- Payment provider integration (choose one available in the launch market)
- Usage/cost tracking
- Terms, privacy policy, copyright policy, support contact
- Production logging, monitoring, rate limiting, and backups

---

## Suggested technology stack

Use this stack unless a technical decision is made to change it:

### Frontend

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Hook Form + Zod (where useful)

### Backend API

- Go
- REST API
- PostgreSQL
- Redis for queues and job coordination

### Video / AI worker

- Python
- FFmpeg
- Whisper / faster-whisper for transcription
- OpenCV or an appropriate speaker/face tracking tool for later reframing
- LLM API for transcript analysis and clip selection

### Infrastructure

- Docker and Docker Compose for local development
- S3-compatible object storage for videos and exports
- Background workers (video processing must not run inside a normal HTTP request)
- Cloud deployment after the local MVP is reliable

### Payments

- Add a payment provider after usage limits and pricing are implemented. Keep payment provider secrets server-side.

---

## Architecture overview

```text
Browser (Next.js)
       |
       v
Go API (authentication, projects, upload metadata, clip jobs, billing)
       |
       +------> PostgreSQL (users, projects, clips, jobs, usage)
       |
       +------> Object storage (source videos and rendered clips)
       |
       +------> Redis (background job queue)
                         |
                         v
                 Python processing worker
                         |
          +--------------+----------------+
          |              |               |
          v              v               v
      Transcribe    LLM analysis      FFmpeg render
          |              |               |
          +--------------+---------------+
                         |
                         v
              Finished clips in storage
                         |
                         v
                Browser preview/download
```

**Important:** Video processing is asynchronous. The API should create a job and return a job ID; a worker processes the video and updates the job status. The frontend polls or subscribes to status updates.

---

## Suggested repository structure

Start with a monorepo:

```text
clipforge-ai/
├── apps/
│   └── web/                   # Next.js frontend
├── services/
│   ├── api/                   # Go API
│   └── worker/                 # Python AI/video worker
├── packages/                    # Shared frontend types/utilities if needed
├── infra/
│   ├── docker/
│   └── deployment/
├── docs/
│   ├── architecture.md
│   └── api.md
├── docker-compose.yml
├── .env.example
└── README.md
```

Keep the structure simple early on. Do not create empty services or abstractions just to match this tree—introduce them when their phase begins.

---

## Getting started

### Prerequisites

Install:

- Git
- Node.js LTS (use a version compatible with the current Next.js release)
- npm
- VS Code
- GitHub Copilot Chat/Agent (optional, recommended)
- Docker Desktop (needed when we add database/Redis/worker services)
- Go (needed when the Go API phase starts)
- Python (needed when the worker phase starts)
- FFmpeg (needed for local video processing)

Verify tools in the VS Code terminal:

```bash
git --version
node --version
npm --version
```

### Start the frontend

From the frontend folder (once it exists):

```bash
cd apps/web
npm install
npm run dev
```

Open `http://localhost:3000`.

If the existing frontend starter has a different folder layout, inspect `package.json` and run the scripts defined there. Do not assume commands or folders exist until checked.

---

## How to build this project with GitHub Copilot in VS Code

Use Copilot Agent mode to implement one phase or one task at a time. Copilot should inspect the existing code before changing it, preserve working functionality, and run checks after changes.

### Working rules for Copilot

Paste this into Copilot Chat at the start of a work session:

```text
You are my senior full-stack engineer helping build ClipForge AI.

Read README.md first and follow the project vision, architecture, current phase,
and coding conventions.

Rules:
- Inspect the existing repository before making changes.
- Do not replace the project with a new scaffold or rewrite working code unless I ask.
- Implement only the task I specify; do not jump ahead to later phases.
- Prefer maintainable, production-minded code over unnecessary abstractions.
- Explain which files you will change and the plan before large changes.
- Ask me before adding new dependencies, changing the stack, or introducing paid services.
- Never put API keys, secrets, or credentials in frontend code or commit them.
- Use environment variables and update .env.example when needed.
- Handle loading, empty, success, and error states.
- Make the UI responsive and accessible.
- After implementation, run the relevant lint, typecheck, tests, or build commands.
- Fix errors caused by your changes and summarize files changed, commands run,
  remaining issues, and how I can test the feature.
- If a requirement is unclear, ask a focused question instead of guessing.
```

### Prompt format for every task

Give Copilot a specific task. Avoid prompts such as “build the entire SaaS.”

Use:

```text
Read README.md and inspect the current codebase.

We are working on Phase 1: [phase/task].

Goal:
[one clear feature]

Requirements:
- [requirement 1]
- [requirement 2]
- [requirement 3]

Acceptance criteria:
- [how I can verify it works]

Do not implement unrelated features or move to the next phase.
After implementation, run checks and tell me how to test it locally.
```

---

## Build plan and task prompts

### Task 0 — Inspect the starter

```text
Read README.md. Inspect the entire existing frontend starter, including package.json,
routes, components, styling, and assets.

Do not modify files yet.

Report:
1. Existing framework and versions
2. Folder structure
3. What is already implemented
4. Missing features for the ClipForge frontend
5. A proposed sequence of small implementation tasks

Do not assume the starter is empty.
```

### Task 1 — Establish design system and layout

```text
Read README.md and inspect the project.

Create a consistent ClipForge AI design system using the existing stack.
Define typography, colors, spacing, buttons, cards, form fields, badges, and
responsive behavior. Keep the visual style modern, premium, creator-focused,
and easy to use. Use the existing project conventions.

Do not build unrelated pages. Ensure the app runs and report changed files.
```

### Task 2 — Landing page

```text
Implement the ClipForge AI marketing landing page.

Include:
- Header/nav and mobile navigation
- Hero headline: "Turn long videos into viral-ready clips"
- Supporting copy explaining the workflow
- Primary CTA to start creating
- Product preview area (use a polished mock UI, not fake functionality)
- How it works section
- Features section
- Pricing section with clearly labeled illustrative plans
- FAQ
- Footer

Use responsive layouts and consistent design components. Do not claim AI processing
works until the backend is connected. CTAs should navigate to real frontend routes
or clearly indicate a demo state. Run lint/typecheck/build.
```

### Task 3 — Authentication UI

```text
Build responsive sign-up and sign-in pages for ClipForge.

Include email and password fields, validation, password visibility toggle, loading
and error states, links between auth pages, and a polished layout.

This task is UI only unless an auth provider already exists. Do not invent a
working authentication backend. Clearly isolate mock behavior. Run checks.
```

### Task 4 — Dashboard

```text
Build the signed-in ClipForge dashboard UI.

Include:
- Sidebar and responsive mobile navigation
- Overview of usage/credits (clearly mock data for now)
- Create new project action
- Recent projects list with statuses
- Empty state for new users
- Processing/loading/error status visuals

Use reusable components. Do not connect to an API yet. Make buttons and navigation
functional where possible within the frontend. Run checks.
```

### Task 5 — Video upload page

```text
Build the video upload experience.

Include drag-and-drop and browse-to-upload, file validation, accepted file
formats, file size display, progress UI, upload cancel/retry UI, and a clear
step-by-step processing explanation.

If upload is not connected to backend/storage, use a clearly marked local demo
state. Do not pretend the file was uploaded or processed. Keep components ready
for a future upload API. Run checks.
```

### Task 6 — Clip results page

```text
Build the generated clip results page using mock data initially.

Each clip card should show a video preview placeholder, title, duration, AI
reason/score, status, and actions for preview/edit/download. Add sorting or
filtering if it is useful but keep the UI focused.

Clearly mark mock results. Do not generate fake downloadable videos. Run checks.
```

### Task 7 — Clip editor UI

```text
Build the ClipForge clip editor UI.

Include:
- Video preview area
- Start/end time controls
- Aspect ratio selector (9:16, 16:9, 1:1)
- Caption style presets
- Editable caption text
- Clip title field
- Render/export action with loading and error states

UI only unless a real video/rendering API exists. Do not simulate a completed
render or provide fake download files. Run checks.
```

### Task 8 — Connect frontend API layer

```text
Read README.md and inspect the frontend.

Create a clean API client layer for the upcoming Go backend. Use environment-based
configuration (for example NEXT_PUBLIC_API_BASE_URL only for the public API base
URL; never place secrets in NEXT_PUBLIC variables).

Define typed request/response models, handle errors consistently, and keep
network calls out of UI components where practical. Add .env.example and
document required variables. Do not invent endpoints—propose an endpoint contract
and ask before implementing calls if the backend is not defined yet. Run checks.
```

### Task 9 — Review and harden frontend

```text
Review the current frontend as a senior engineer.

Check:
- TypeScript errors
- Lint errors
- Responsive behavior
- Keyboard accessibility
- Loading/empty/error states
- Form validation
- Navigation
- Inconsistent design
- Unused code
- Security issues (especially accidental secret exposure)

Fix only confirmed issues. Run lint, typecheck, and production build. Summarize
what was fixed and any remaining limitations.
```

---

## Frontend acceptance checklist

Before calling the frontend MVP ready:

- [ ] Landing page works on mobile and desktop
- [ ] Navigation works
- [ ] Sign-up/sign-in forms validate input
- [ ] Dashboard has empty and populated states
- [ ] Upload UI validates files
- [ ] Upload progress/error/cancel states are designed
- [ ] Clip results page is usable
- [ ] Editor UI is responsive
- [ ] No buttons misleadingly claim to process real videos
- [ ] API calls use a dedicated client layer
- [ ] No secrets in client code
- [ ] Lint/typecheck/build pass
- [ ] README setup instructions match the actual repository

---

## Environment variables

Create `.env.local` for local secrets/configuration and keep it out of Git. Commit `.env.example` with placeholder names only.

Example (update when services are actually implemented):

```dotenv
# Frontend
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

# Server-only credentials: never use NEXT_PUBLIC_ for these
# Add only when required by the relevant implementation phase
# DATABASE_URL=
# REDIS_URL=
# S3_BUCKET=
# AWS_REGION=
# LLM_API_KEY=
```

Never commit real credentials. If a key is accidentally committed, revoke/rotate it.

---

## Development workflow

For every task:

1. Pull or save the latest working code.
2. Create a feature branch if using Git.
3. Ask Copilot to inspect before editing.
4. Implement one task only.
5. Review the diff yourself.
6. Run lint/typecheck/tests/build.
7. Test the feature in the browser.
8. Commit a working checkpoint.

Suggested branch names:

```text
feat/landing-page
feat/auth-ui
feat/dashboard
feat/video-upload-ui
feat/clip-results
feat/clip-editor
feat/api-client
```

Suggested commit messages:

```text
feat: build landing page
feat: add authentication screens
feat: create dashboard layout
feat: add video upload UI
feat: add clip results view
fix: improve mobile navigation
```

---

## Definition of done

A task is complete only when:

- It meets its acceptance criteria.
- The app still runs.
- Relevant checks pass.
- No unrelated functionality was broken.
- Any mock data or unfinished integration is clearly identified.
- You understand how to test the change.

---

## Product principles

1. **Simple beats cluttered:** creators should understand the product quickly.
2. **Fast feedback:** show progress during uploads and processing.
3. **Honest states:** never show a clip as completed if it has not actually rendered.
4. **Quality over quantity:** clips should preserve context and have a strong hook.
5. **Cost-aware processing:** measure video minutes and AI usage from the start.
6. **Permission-first:** process content users are authorized to use.
7. **Ship incrementally:** finish a small feature, test it, then move forward.

---

## Current status

Update this section as development progresses.

- [ ] Starter inspected
- [ ] Frontend design system
- [ ] Landing page
- [ ] Authentication UI
- [ ] Dashboard
- [ ] Upload UI
- [ ] Clip results
- [ ] Clip editor
- [ ] API client
- [ ] Backend
- [ ] AI processing pipeline
- [ ] Video rendering
- [ ] Billing
- [ ] Production deployment

---

## License

Choose and add a license before making the repository public. Until then, treat the code as proprietary and do not assume others have permission to reuse it.
'''
out='/mnt/data/README.md'
pypandoc.convert_text(content, 'md', format='md', outputfile=out, extra_args=['--standalone'])
os.path.exists(out), os.path.getsize(out)
