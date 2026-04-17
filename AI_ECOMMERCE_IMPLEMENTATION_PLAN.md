# AI + E-Commerce Implementation Plan (NovaCart)

## 1. Goal
Build an AI-native e-commerce platform on top of the existing NovaCart MERN codebase with:
- A modern AI interface (assistant, smart search, recommendations, guided checkout)
- A strong backend architecture (modular services, queue-based async jobs, observability, security, scale)

## 2. Current Baseline (What Already Exists)
- Frontend: React + Vite + Tailwind + Framer Motion (`frontend/`)
- Backend: Express + MongoDB + Mongoose (`novacart-backend/`)
- Core commerce: auth, products, categories, orders, admin pages

This plan keeps the existing stack and incrementally introduces AI and architecture upgrades.

## 3. Target System Architecture

### 3.1 Frontend (AI-First UX)
- Keep React app, add an AI experience layer:
  - `src/features/ai-chat/` for assistant panel and chat state
  - `src/features/ai-search/` for semantic search and intent filters
  - `src/features/recommendations/` for personalized carousels
- UI architecture:
  - Global shell with floating AI assistant entry point
  - Product pages enriched with "Ask AI about this product"
  - Checkout assistant for shipping/payment/help
- Performance:
  - Code-split AI-heavy routes
  - Streaming responses UI for chat
  - Skeletons for recommendations/search results

### 3.2 Backend (Strong, Modular, Scalable)
Refactor `novacart-backend` into layers:
- `api/`: HTTP routes/controllers (thin)
- `services/`: business logic (order, pricing, inventory, recommendation)
- `repositories/`: DB access wrappers per model
- `ai/`: provider adapters, prompt templates, safety policies
- `workers/`: queue consumers for async jobs (indexing, recommendation refresh)
- `events/`: domain events and handlers (order_created, product_viewed)

Core backend components:
- API Gateway (Express app with versioned routes `/api/v1/...`)
- Redis for cache + rate-limit + queue backing
- Queue (BullMQ) for async tasks
- Vector store for embeddings (MongoDB Atlas Vector Search or pgvector)
- AI provider abstraction (OpenAI/Anthropic swappable)
- Observability stack (structured logs, metrics, tracing)

## 4. AI Product Features (Execution Order)

### Phase A: AI Assistant (MVP)
- Conversational assistant for:
  - Product discovery
  - FAQ (shipping, returns, order status)
  - Basic cart help
- Context injection:
  - Catalog snippets
  - Policy/FAQ documents
  - User cart/session state
- Guardrails:
  - Response policy for unavailable/unsafe requests
  - No direct payment action execution from LLM response

### Phase B: AI Search + Recommendations
- Semantic search over catalog + metadata
- Hybrid retrieval (keyword + vector)
- Personalized recommendations using:
  - recent views
  - cart contents
  - purchase history

### Phase C: AI Merchandising + Ops
- AI generated product descriptions/drafts for admins
- Demand trend summaries for dashboard
- Smart re-order/low-stock insights

## 5. Data & API Design

### 5.1 New Data Models
- `Conversation`: userId, sessionId, messages, tokensUsed, safetyFlags
- `EmbeddingDocument`: sourceType, sourceId, vector, metadata
- `UserEvent`: userId, eventType, payload, timestamp
- `RecommendationSnapshot`: userId, productIds, strategy, generatedAt

### 5.2 New API Endpoints (`/api/v1`)
- `POST /ai/chat` -> stream assistant response
- `POST /ai/search` -> semantic + keyword results
- `GET /ai/recommendations` -> personalized products
- `POST /events/track` -> client behavior ingestion
- `POST /admin/ai/generate-product-copy` -> admin tool

### 5.3 Event Taxonomy
Start with these events:
- `product_viewed`
- `product_added_to_cart`
- `checkout_started`
- `order_created`
- `search_executed`

## 6. Backend Hardening Requirements
- Security:
  - JWT rotation and refresh flow
  - rate limiting by IP + user
  - request validation (Zod/Joi)
  - strict CORS per environment
  - secret manager for API keys
- Reliability:
  - idempotency keys for order creation
  - retry policies for AI/queue jobs
  - dead-letter queue for failed jobs
- Performance:
  - Redis cache for catalog and recommendation responses
  - DB indexes for filters/sort/search fields
  - pagination everywhere (avoid full scans)
- Observability:
  - request IDs and structured logs
  - endpoint latency and error metrics
  - alerts for queue backlog and AI error rates

## 7. Modern AI Interface Spec
- UX principles:
  - Assistant is visible but non-blocking
  - Actionable replies ("Show similar", "Add to cart", "Compare")
  - Explainability snippets (why this recommendation)
- Key components to build:
  - `AIChatWidget.jsx`
  - `AIResultCard.jsx`
  - `SmartSearchBar.jsx`
  - `RecommendationRail.jsx`
- Interaction patterns:
  - Streaming text + quick actions
  - Persistent conversation per user session
  - Optional voice input later phase

## 8. Delivery Roadmap (12 Weeks)

### Sprint 1-2: Foundation + Architecture
- Introduce modular backend folders (api/services/repositories/ai/workers)
- Add API versioning and request validation
- Add Redis and queue infrastructure
- Add logging and request correlation

### Sprint 3-4: AI Assistant MVP
- Build `/ai/chat` endpoint with provider abstraction
- Build chat widget in frontend with streaming UI
- Connect policy/FAQ docs through retrieval layer
- Add safety middleware and basic eval tests

### Sprint 5-6: Search + Retrieval
- Build embedding ingestion pipeline for products/content
- Implement hybrid search API and frontend smart search UI
- Add analytics events for search quality

### Sprint 7-8: Recommendations
- Build event ingestion + recommendation service
- Add recommendation rails on home/product/cart pages
- Add A/B flags for strategy testing

### Sprint 9-10: Admin AI + Ops Intelligence
- Generate product copy for admins
- Add low-stock and demand insight widgets
- Add queue monitoring dashboard

### Sprint 11-12: Hardening + Launch Prep
- Load testing and performance tuning
- Security review and penetration checklist
- SLO definition and production runbooks
- Release candidate and staged rollout

## 9. Suggested Folder Changes

### Frontend
- `frontend/src/features/ai-chat/`
- `frontend/src/features/ai-search/`
- `frontend/src/features/recommendations/`
- `frontend/src/services/aiService.js`
- `frontend/src/lib/streaming.js`

### Backend
- `novacart-backend/src/api/v1/`
- `novacart-backend/src/services/`
- `novacart-backend/src/repositories/`
- `novacart-backend/src/ai/`
- `novacart-backend/src/workers/`
- `novacart-backend/src/events/`
- `novacart-backend/src/config/observability.js`

## 10. Non-Functional Targets (Initial)
- P95 API latency: < 250ms (non-AI endpoints)
- AI response first token: < 2.5s
- Search click-through improvement: +15%
- Checkout conversion uplift from AI assist: +5%
- Availability target: 99.9%

## 11. Team Execution Model
- Track workstreams in parallel:
  - Frontend AI UX
  - Backend platform
  - AI quality/evals
  - DevOps and reliability
- Definition of done for each feature:
  - test coverage
  - observability hooks
  - security checks
  - rollback plan

## 12. Immediate Next Actions (This Repo)
1. Create `src` structure in backend and migrate existing routes/controllers into layered modules.
2. Add Redis + BullMQ dependencies and bootstrap queue worker.
3. Add AI adapter interface with one provider implementation.
4. Build `POST /api/v1/ai/chat` with streaming response.
5. Add frontend floating AI chat widget and connect it to backend.
6. Add event tracking endpoint and emit product/cart events from UI.
7. Add semantic search endpoint and smart search 
component.

---

This plan is designed to be executed incrementally without rewriting the existing NovaCart application.
