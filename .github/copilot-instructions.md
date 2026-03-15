# GitHub Copilot Instructions

## Project Overview

This is **Career Path Explorer** — a React + Vite web app helping Indian students navigate career choices after Class 10 (CBSE).

## Tech Stack

- **React 18** with functional components and hooks
- **Vite 6** as the build tool
- **Tailwind CSS v4** for styling
- No Redux, no React Router (v1), no external UI framework

## Project Structure

- `src/data/` — All career/exam data lives here (`streams.js`, `domains.js`, `exams.js`)
- `src/components/` — UI components split by concern (`career/`, `colleges/`, `tabs/`, `shared/`)
- `src/App.jsx` — 3-tab shell using `React.lazy` for code splitting

## Code Style

- Prefer functional components with hooks
- Use `React.memo` on accordion/list components to avoid unnecessary re-renders
- Use `useMemo`/`useCallback` for expensive computations and stable callback references
- Tailwind utility classes for all styling — avoid inline styles

## AI Model

This workspace is configured to use **Claude 3.5 Sonnet** as the default GitHub Copilot Chat model (see `.vscode/settings.json`).

To use Claude in Copilot Chat:
1. Open the Copilot Chat panel (`Ctrl+Alt+I` / `Cmd+Alt+I`)
2. The model picker at the top of the chat shows the active model
3. If Claude is not shown, click the model picker and select **Claude 3.5 Sonnet**
4. Make sure you have a **GitHub Copilot** subscription that includes access to Claude models
