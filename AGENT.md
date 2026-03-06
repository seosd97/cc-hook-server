# AGENT.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

cc-hook-server is a Cloudflare Workers application built with Hono web framework. It uses Bun as the package manager and Wrangler for deployment.

## Commands

```bash
# Development server (local)
bun run dev

# Type checking
bun run typecheck

# Deploy to Cloudflare Workers
bun run deploy

# Generate Cloudflare Worker types
bun run cf-typegen
```

## Tech Stack

- **Runtime**: Cloudflare Workers
- **Framework**: Hono
- **Package Manager**: Bun (1.2.0)
- **Language**: TypeScript (ES2022)
- **Deployment**: Wrangler

## Architecture

- Entry point: `src/index.ts`
- Worker config: `wrangler.toml`
- The app exports a default Hono instance which Cloudflare Workers uses as the fetch handler
