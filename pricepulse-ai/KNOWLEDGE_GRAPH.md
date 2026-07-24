# PricePulse AI - Knowledge Graph & System Architecture Map

## 📊 Executive Overview

**PricePulse AI** is Bangladesh's first intelligent price comparison and deal discovery platform, monitoring 40+ major e-commerce websites across multiple sectors including electronics, fashion, groceries, food delivery, restaurants, pharmacy, and travel.

---

## 🏗️ System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           PRICEPULSE AI ECOSYSTEM                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐                  │
│  │   Next.js    │    │   NestJS     │    │   FastAPI    │                  │
│  │   Frontend   │◄──►│   Backend    │◄──►│   AI Service │                  │
│  │   (Port 3001)│    │   (Port 3000)│    │   (Port 8000)│                  │
│  └──────────────┘    └──────────────┘    └──────────────┘                  │
│         │                   │                    │                          │
│         │                   ▼                    │                          │
│         │          ┌──────────────┐             │                          │
│         │          │   PostgreSQL │             │                          │
│         │          │   Database   │◄────────────┘                          │
│         │          └──────────────┘                                        │
│         │                   │                                               │
│         │                   ▼                                               │
│         │          ┌──────────────┐                                         │
│         └─────────►│    Redis     │                                         │
│                    │   (Cache)    │                                         │
│                    └──────────────┘                                         │
│                           │                                                  │
│                           ▼                                                  │
│                    ┌──────────────┐                                          │
│                    │   BullMQ     │                                          │
│                    │   Queue      │                                          │
│                    └──────────────┘                                          │
│                           │                                                  │
│                           ▼                                                  │
│                    ┌──────────────┐                                          │
│                    │   Playwright │                                          │
│                    │   Scraper    │                                          │
│                    └──────────────┘                                          │
│                           │                                                  │
│                           ▼                                                  │
│         ┌──────────────────────────────────────────────┐                     │
│         │          TARGET WEBSITES (40+)               │                     │
│         │  Daraz, Star Tech, Aarong, Chaldal, etc.     │                     │
│         └──────────────────────────────────────────────┘                     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
pricepulse-ai/
├── apps/
│   ├── api/                    # NestJS Backend (TypeScript)
│   │   ├── src/
│   │   │   ├── common/         # Shared utilities, guards, filters
│   │   │   ├── config/         # Configuration modules
│   │   │   ├── decorators/     # Custom decorators
│   │   │   ├── modules/        # Feature modules
│   │   │   │   ├── auth/       # Authentication & Authorization
│   │   │   │   ├── user/       # User management
│   │   │   │   ├── product/    # Product CRUD & search
│   │   │   │   ├── store/      # Store management
│   │   │   │   ├── category/   # Category hierarchy
│   │   │   │   ├── brand/      # Brand management
│   │   │   │   ├── watchlist/  # User watchlists
│   │   │   │   ├── deal/       # Deal detection
│   │   │   │   ├── coupon/     # Coupon aggregation
│   │   │   │   ├── notification/ # Multi-channel notifications
│   │   │   │   ├── subscription/ # Subscription plans
│   │   │   │   ├── analytics/  # Business analytics
│   │   │   │   ├── ai/         # AI integration
│   │   │   │   └── scraper/    # Scraper queue management
│   │   │   └── main.ts         # Application entry point
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── web/                    # Next.js Frontend (TypeScript)
│   │   ├── src/
│   │   │   ├── app/            # App router pages
│   │   │   │   ├── page.tsx    # Homepage
│   │   │   │   ├── layout.tsx  # Root layout
│   │   │   │   └── globals.css # Global styles
│   │   │   ├── components/     # React components
│   │   │   │   ├── ui/         # Shadcn UI components
│   │   │   │   ├── header.tsx  # Navigation header
│   │   │   │   └── providers.tsx # Context providers
│   │   │   └── lib/            # Utilities & API clients
│   │   │       ├── api.ts      # API client wrappers
│   │   │       ├── hooks.ts    # React Query hooks
│   │   │       └── utils.ts    # Utility functions
│   │   ├── package.json
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   └── Dockerfile
│   │
│   └── scraper/                # Playwright Scraper (TypeScript)
│       ├── src/
│       │   ├── spiders/        # Website-specific scrapers
│       │   │   ├── daraz.spider.ts
│       │   │   ├── startech.spider.ts
│       │   │   ├── aarong.spider.ts
│       │   │   └── ... (40+ spiders)
│       │   ├── services/       # Scraper services
│       │   │   ├── browser.service.ts
│       │   │   ├── proxy.service.ts
│       │   │   └── queue.service.ts
│       │   ├── models/         # Data models
│       │   └── config/         # Scraper configuration
│       ├── package.json
│       └── Dockerfile
│
├── packages/
│   ├── database/               # Prisma ORM & Database
│   │   ├── prisma/
│   │   │   ├── schema.prisma   # Database schema
│   │   │   └── seed.ts         # Seed data
│   │   └── src/
│   │       └── index.ts        # Prisma client export
│   │
│   ├── ui/                     # Shared UI components
│   │   └── src/
│   │       └── components/     # Reusable components
│   │
│   └── config/                 # Shared configurations
│       └── eslint/             # ESLint configs
│
├── docker/
│   ├── nginx/                  # Nginx configuration
│   └── prometheus/             # Monitoring setup
│
├── docker-compose.yml          # Docker orchestration
├── package.json                # Root package.json
└── .env.example                # Environment variables template
```

---

## 🗄️ Database Schema (PostgreSQL + Prisma)

### Core Entities & Relationships

```mermaid
erDiagram
    USER ||--o{ SUBSCRIPTION : has
    USER ||--o{ WATCHLIST : owns
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ SESSION : creates
    
    STORE ||--o{ PRODUCT : contains
    STORE ||--o{ DEAL : offers
    STORE ||--o{ COUPON : provides
    
    CATEGORY ||--o{ PRODUCT : categorizes
    CATEGORY ||--o{ CATEGORY : "parent/child"
    
    BRAND ||--o{ PRODUCT : manufactures
    
    PRODUCT ||--o{ PRODUCT_VARIANT : has_variants
    PRODUCT ||--o{ PRICE_HISTORY : tracks
    PRODUCT ||--o{ WATCHLIST_ITEM : tracked_by
    PRODUCT ||--o{ PRODUCT_MATCH : matches
    
    WATCHLIST ||--o{ WATCHLIST_ITEM : contains
    
    DEAL ||--o{ ANALYTICS : tracked_in
    COUPON ||--o{ ANALYTICS : tracked_in
    
    SCRAPER_JOB ||--o{ SCRAPER_LOG : generates
```

### Key Tables

#### Users & Authentication
- **User**: id, email, password, name, avatar, role, googleId, emailVerified
- **Session**: id, userId, refreshToken, expiresAt, userAgent, ipAddress
- **Subscription**: id, userId, plan (FREE/PRO/BUSINESS), status, trackedProducts, maxProducts

#### Product Catalog
- **Product**: id, name, slug, description, sku, mpn, gtin, price, oldPrice, discount, currency, availability, rating, reviewCount, imageUrl, images, specifications, embedding (vector), tags, summary
- **ProductVariant**: id, productId, name, sku, price, attributes, availability
- **PriceHistory**: id, productId, price, oldPrice, discount, recordedAt

#### Stores & Categories
- **Store**: id, name, slug, url, logo, categories[], isActive, scraperConfig
- **Category**: id, name, slug, parentId, level, icon
- **Brand**: id, name, slug, logo, description

#### Deals & Coupons
- **Deal**: id, storeId, title, type (FLASH_SALE/PERCENTAGE_OFF/etc.), discountPercent, startDate, endDate, isFlashSale, couponCode
- **Coupon**: id, storeId, code, title, type (PERCENTAGE/FIXED/FREE_SHIPPING), value, usageLimit, isActive, verified

#### User Features
- **Watchlist**: id, userId, name, isPublic
- **WatchlistItem**: id, watchlistId, productId, targetPrice, notifyOnDrop
- **Notification**: id, userId, type, title, message, channels[], isRead

#### AI & Matching
- **ProductMatch**: id, sourceProductId, matchedProductId, confidenceScore, algorithm, status (PENDING/APPROVED/REJECTED)

#### Scraper Operations
- **ScraperJob**: id, storeId, type (FULL_CRAWL/PRODUCT_UPDATE/etc.), status, priority, attempts, error, result
- **ScraperLog**: id, jobId, storeId, level (DEBUG/INFO/WARN/ERROR), message, screenshotUrl

#### Analytics
- **Analytics**: id, event, entityType, entityId, userId, metadata, value

---

## 🕷️ Scraper Architecture

### Supported Websites (40+)

#### General Marketplace
- Daraz, AjkerDeal, Othoba, PriyoShop, Dorkar

#### Electronics
- Star Tech, Ryans, Pickaboo, Gadget & Gear, TechLand, Computer Mania

#### Fashion
- Aarong, Yellow, Le Reve, Cats Eye, Easy Fashion, Apex, Bata

#### Books
- Rokomari

#### Groceries
- Chaldal, Shwapno, Meena Click, Khaas Food, Agora, Unimart

#### Food Delivery
- Foodpanda, Pathao Food, HungryNaki

#### Restaurant Chains
- KFC, Pizza Hut, Burger King, Domino's, BFC, Madchef, Chillox, Sultan's Dine

#### Beauty
- Shajgoj

#### Pharmacy
- Arogga, ePharma

#### Travel
- ShareTrip, Shohoz, GoZayaan

### Scraper Features

```typescript
interface ScraperCapabilities {
  javascriptRendering: true;      // Playwright for dynamic content
  headlessMode: true;              // Run without GUI
  proxySupport: true;              // Rotate proxies to avoid blocking
  retrySupport: true;              // Automatic retry on failure
  rateLimiting: true;              // Respect website rate limits
  captchaDetection: true;          // Detect and handle CAPTCHAs
  cloudflareDetection: true;       // Bypass Cloudflare protection
  screenshotOnFailure: true;       // Capture debug screenshots
  errorLogging: true;              // Detailed error tracking
  queueSupport: true;              // BullMQ job queues
  parallelCrawling: true;          // Concurrent scraping
  
  // Data Extraction
  productExtraction: true;
  categoryExtraction: true;
  brandExtraction: true;
  priceExtraction: true;
  oldPriceExtraction: true;
  discountExtraction: true;
  availabilityExtraction: true;
  ratingExtraction: true;
  reviewCountExtraction: true;
  imageUrlExtraction: true;
  descriptionExtraction: true;
  specificationExtraction: true;
}
```

### Scraper Workflow

```
┌─────────────────┐
│  Scheduler      │── Daily/Hourly triggers
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  BullMQ Queue   │── Priority-based job scheduling
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Worker Pool    │── Parallel processing (configurable concurrency)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Playwright     │── Browser automation
│  Browser        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Spider         │── Website-specific logic
│  (e.g., Daraz)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Data Parser    │── Extract structured data
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Validation     │── Data quality checks
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Database       │── Store/update products
│  (PostgreSQL)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Price History  │── Record price changes
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Notification   │── Trigger alerts if needed
│  Engine         │
└─────────────────┘
```

---

## 🤖 AI Features

### Product Matching Engine

Uses OpenAI embeddings (text-embedding-3-small) to identify identical products across different stores.

**Example Matches:**
- "Apple AirPods Pro USB C" ↔ "AirPods Pro 2nd Generation USB-C" ↔ "Apple AirPods Pro Gen2"

**Matching Process:**
1. Generate embeddings for product names/descriptions
2. Calculate cosine similarity between vectors
3. Apply threshold filtering (>0.85 confidence)
4. Human review for borderline cases
5. Store approved matches in ProductMatch table

### AI Capabilities

| Feature | Description | Technology |
|---------|-------------|------------|
| **Duplicate Removal** | Identify and merge duplicate products | Embeddings + Clustering |
| **Auto Tagging** | Generate relevant product tags | GPT-4o-mini |
| **Summary Generation** | Create concise product summaries | GPT-4o-mini |
| **Category Classification** | Auto-categorize products | Embeddings + Classifier |
| **Brand Detection** | Identify product brands | NER + Rules |
| **Price Prediction** | Forecast future prices | Time Series ML |
| **Deal Score** | Calculate deal quality (0-100) | ML Model |
| **Fake Discount Detection** | Identify inflated original prices | Anomaly Detection |
| **Alternative Recommendations** | Suggest better alternatives | Collaborative Filtering |
| **Semantic Search** | Understand search intent | Vector Search |

### Price Engine Calculations

```typescript
interface PriceMetrics {
  currentPrice: number;
  lowestPrice: number;
  highestPrice: number;
  averagePrice: number;
  lowestPrice30Days: number | null;
  lowestPrice90Days: number | null;
  lowestPrice365Days: number | null;
  priceChangePercentage: number;
  isHistoricalLow: boolean;
  predictedPrice7Days: number | null;
  predictedPrice30Days: number | null;
  dealScore: number; // 0-100
}
```

### Deal Detection Types

- FLASH_SALE - Limited time high discount
- PERCENTAGE_OFF - Percentage-based discount
- FIXED_AMOUNT_OFF - Fixed amount reduction
- BUY_ONE_GET_ONE - BOGO offers
- BUNDLE_OFFER - Product bundles
- FREE_SHIPPING - Free delivery
- CASHBACK - Cashback offers
- BANK_OFFER - Bank card discounts
- STUDENT_DISCOUNT - Student pricing
- LIMITED_TIME - Time-limited offers

---

## 🔔 Notification Engine

### Channels
- **Email** - SMTP with beautiful HTML templates
- **Push** - Web push notifications
- **Telegram** - Telegram bot integration
- **Discord** - Discord webhook
- **Slack** - Slack integration

### Notification Triggers

| Type | Trigger Condition | Example Message |
|------|------------------|-----------------|
| PRICE_DROP | Price decreases by X% | "Price dropped 18% on iPhone 15!" |
| PRICE_INCREASE | Price increases | "Price increased by ৳2,000" |
| HISTORICAL_LOW | Reaches all-time low | "Historical lowest price! Buy now!" |
| FLASH_SALE | Flash sale starts | "Flash Sale started at Star Tech!" |
| COUPON_AVAILABLE | New coupon detected | "New 20% off coupon for Daraz" |
| BACK_IN_STOCK | Out-of-stock item available | "PlayStation 5 back in stock!" |
| DEAL_ALERT | High deal score detected | "95/100 deal score on MacBook Air" |
| WEEKLY_REPORT | Weekly summary | "Your weekly price tracker report" |
| MONTHLY_REPORT | Monthly summary | "Monthly savings: ৳15,000" |

### User Preferences

Users can configure:
- Which notification types to receive
- Preferred channels (email/push/telegram)
- Minimum discount threshold
- Specific products/categories to monitor
- Quiet hours (no notifications during sleep)

---

## 👤 User Features

### Authentication
- Email/Password login
- Google OAuth
- JWT access tokens (15min)
- Refresh tokens (7 days)
- Role-based access control (USER, ADMIN, SUPER_ADMIN)

### Dashboard Components
- **Watchlist** - Track up to 20 products (Free tier)
- **Wishlist** - Save favorite products
- **Favorite Stores** - Quick access to preferred retailers
- **Favorite Brands** - Brand-specific alerts
- **Favorite Categories** - Category-wise deals
- **Search** - Full-text + semantic + AI search
- **Filters** - Price range, availability, rating, store
- **Price History Graph** - Interactive charts
- **Compare Prices** - Side-by-side comparison
- **Product Details** - Comprehensive product info
- **Deal Feed** - Personalized deal stream
- **Coupons** - Available discount codes
- **Alerts Management** - Configure notifications
- **Dark Mode** - Theme toggle
- **Multi-language** - English & Bangla

### Subscription Plans

| Feature | FREE | PRO | BUSINESS |
|---------|------|-----|----------|
| Tracked Products | 20 | Unlimited | Unlimited |
| Update Frequency | Daily | Real-time | Real-time |
| Alerts | Standard | Instant | Instant |
| Analytics | Basic | Advanced | Full |
| API Access | ❌ | ❌ | ✅ |
| Bulk Exports | ❌ | ❌ | ✅ |
| Competitor Tracking | ❌ | ❌ | ✅ |
| Priority Support | ❌ | ✅ | ✅ |
| Custom Integrations | ❌ | ❌ | ✅ |

---

## 🛡️ Security Implementation

### Authentication & Authorization
- **JWT Tokens** - Short-lived access tokens
- **Refresh Tokens** - Long-lived refresh tokens
- **RBAC** - Role-Based Access Control
- **Google OAuth 2.0** - Social login

### Protection Mechanisms
- **Rate Limiting** - Prevent abuse (configurable TTL/max requests)
- **Helmet** - HTTP security headers
- **Input Validation** - Class-validator DTOs
- **SQL Injection Protection** - Prisma parameterized queries
- **XSS Protection** - Content sanitization
- **CSRF Protection** - Token validation
- **CORS** - Configured origins
- **Bcrypt** - Password hashing (10 rounds)

### Security Headers

```typescript
{
  'X-DNS-Prefetch-Control': 'on',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-XSS-Protection': '1; mode=block',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}
```

---

## 📧 Email Templates

Beautiful HTML email templates for:

1. **Welcome Email** - Onboarding & getting started guide
2. **Price Drop Alert** - Product image, old/new price, discount %, CTA
3. **Flash Sale Notification** - Urgency indicators, countdown timer
4. **Coupon Available** - Coupon code, terms, expiry date
5. **Weekly Report** - Summary of tracked products, biggest drops
6. **Monthly Report** - Savings summary, trending products, recommendations

All templates are:
- Responsive (mobile-friendly)
- Dark mode compatible
- Include unsubscribe links
- Track open/click rates

---

## 🤖 AI Chatbot

Users can ask natural language questions:

```
"Where is the cheapest iPhone 15 in Bangladesh?"
"Show me laptops under 80,000 BDT"
"What's the best gaming monitor under 30k?"
"Compare Samsung TVs across all stores"
"Recommend today's best deals on electronics"
"Has the PS5 price dropped this week?"
"Find me headphones with ANC under 10,000"
```

**Technology Stack:**
- Intent Recognition: Fine-tuned transformer model
- Entity Extraction: NER for products, prices, brands
- Response Generation: RAG (Retrieval-Augmented Generation)
- Vector Database: pgvector for semantic search

---

## 🔍 Search Engine

### Search Types

1. **Full-Text Search** - PostgreSQL tsvector/tsquery
2. **Semantic Search** - Vector similarity search
3. **AI Search** - Natural language understanding
4. **Autocomplete** - Real-time suggestions
5. **Voice Search** - Speech-to-text integration

### Search Features
- Fuzzy matching
- Synonym support
- Spelling correction
- Boost by relevance/popularity
- Filter by category, brand, store, price range
- Sort by price, rating, discount, newest

---

## 📊 Analytics Dashboard

### Metrics Tracked

- **Most Viewed Products** - Top 100 by views
- **Trending Products** - Velocity-based ranking
- **Top Stores** - By product count, deals, popularity
- **Top Brands** - By product count, avg rating
- **Most Discounted** - Highest discount percentages
- **Average Discount** - By category/store
- **Category Analytics** - Product distribution, price ranges
- **Revenue Analytics** - Subscription MRR, churn rate
- **Subscriber Analytics** - Growth, engagement, retention
- **Scraper Performance** - Success rates, errors, timing

### Admin Panel Features

- Dashboard overview
- Website management (add/edit stores)
- Scraper status monitoring
- Failed jobs review
- Queue monitoring
- User management
- Subscription management
- Payment tracking
- Product matching review (approve/reject AI matches)
- Coupon verification
- Deal curation
- System logs
- Health checks

---

## 🚀 Deployment Architecture

### Docker Services

```yaml
services:
  postgres:     # PostgreSQL 16
  redis:        # Redis 7 (caching + sessions)
  minio:        # S3-compatible object storage
  api:          # NestJS backend
  scraper:      # Playwright scraper workers
  web:          # Next.js frontend
  nginx:        # Reverse proxy & SSL termination
  prometheus:   # Metrics collection
  grafana:      # Visualization dashboards
```

### Infrastructure Requirements

- **Server**: Ubuntu 22.04 LTS
- **CPU**: 8+ cores (for parallel scraping)
- **RAM**: 16GB+ (PostgreSQL + Redis + Workers)
- **Storage**: 100GB+ SSD (database + screenshots)
- **Network**: 1Gbps+ (for concurrent requests)

### CI/CD Pipeline (GitHub Actions)

```yaml
workflow:
  - Lint & Type Check
  - Unit Tests
  - Integration Tests
  - Build Docker Images
  - Push to Registry
  - Deploy to Server
  - Run Database Migrations
  - Health Checks
```

---

## 📱 Mobile App (Future - Phase 4)

**Flutter** - Cross-platform (Android & iOS)

### Features
- Push notifications
- Offline cache
- Barcode scanning
- Price comparison camera
- Deal alerts widget
- Biometric authentication

---

## 🔌 Browser Extensions (Future)

**Chrome / Firefox / Edge Extensions**

### Features
- One-click price tracking
- Price history overlay
- Automatic coupon application
- Deal notifications
- Compare prices while browsing

---

## 📈 Development Roadmap

### Phase 1 (Current) ✅
- [x] Authentication system
- [x] Database schema
- [x] Basic dashboard
- [x] Scraper framework
- [x] Product pages
- [x] Price history tracking

### Phase 2 (In Progress) 🚧
- [ ] Notifications (email, push, telegram)
- [ ] Watchlist functionality
- [ ] Coupon system
- [ ] Deal detection
- [ ] Email templates

### Phase 3 (Planned) 📋
- [ ] AI product matching
- [ ] Recommendation engine
- [ ] Price prediction
- [ ] AI chatbot
- [ ] Semantic search

### Phase 4 (Future) 🔮
- [ ] Business dashboard
- [ ] Public API
- [ ] Mobile app (Flutter)
- [ ] Browser extensions
- [ ] Advanced analytics

---

## 🔧 Technology Stack Summary

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: Shadcn UI (Radix primitives)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **Framework**: NestJS
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **Queue**: BullMQ
- **Auth**: Passport.js (JWT, Google OAuth)
- **Validation**: Class Validator
- **Documentation**: Swagger/OpenAPI

### AI Services
- **Framework**: FastAPI
- **Language**: Python
- **Embeddings**: OpenAI text-embedding-3-small
- **LLM**: GPT-4o-mini
- **Vector DB**: pgvector (PostgreSQL extension)

### Scraping
- **Automation**: Playwright
- **Language**: TypeScript
- **Browser**: Chromium (headless)
- **Proxy**: Rotating proxy support

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Web Server**: Nginx
- **Object Storage**: MinIO (S3-compatible)
- **Monitoring**: Prometheus + Grafana
- **CI/CD**: GitHub Actions
- **OS**: Ubuntu Server 22.04

---

## 🎯 Key Performance Indicators (KPIs)

### Technical Metrics
- Page Load Time: < 2s
- API Response Time: < 200ms (p95)
- Scraper Success Rate: > 95%
- Uptime: 99.9%
- Database Query Time: < 50ms (p95)

### Business Metrics
- Monthly Active Users (MAU)
- Tracked Products Count
- Conversion Rate (free → pro)
- Customer Lifetime Value (CLV)
- Churn Rate
- Average Savings per User

---

## 📝 Environment Variables

See `.env.example` for complete list:

```bash
# Database
DATABASE_URL="postgresql://..."

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your-secret-key
REFRESH_TOKEN_SECRET=your-refresh-secret

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
EMBEDDINGS_MODEL=text-embedding-3-small

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Telegram
TELEGRAM_BOT_TOKEN=bot-token

# Storage (MinIO/S3)
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=minioadmin
S3_BUCKET=pricepulse

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

---

## 🧪 Testing Strategy

### Unit Tests
- Services
- Repositories
- Utilities
- Guards/Interceptors

### Integration Tests
- API endpoints
- Database operations
- Queue processing
- External APIs

### E2E Tests
- User flows
- Scraper workflows
- Notification delivery

### Test Tools
- Jest (unit/integration)
- Supertest (API testing)
- Playwright (E2E)

---

## 📚 Code Quality Standards

### Principles
- **Clean Architecture** - Separation of concerns
- **SOLID** - Object-oriented design principles
- **Repository Pattern** - Data access abstraction
- **Feature-based Structure** - Modular organization
- **Fully Typed** - TypeScript strict mode
- **Well Documented** - JSDoc comments
- **Production Ready** - Error handling, logging, monitoring

### Best Practices
- No hardcoded values (use environment variables)
- Everything configurable
- Aggressive caching (Redis)
- Comprehensive logging (structured logs)
- Health check endpoints
- Graceful error handling
- Retry mechanisms with exponential backoff
- Circuit breakers for external services

---

## 🔗 API Endpoints (Sample)

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
POST   /api/auth/google
```

### Products
```
GET    /api/products              # Search & filter
GET    /api/products/:id          # Get details
GET    /api/products/:id/price-history
GET    /api/products/:id/similar
POST   /api/products              # Create (admin)
PUT    /api/products/:id          # Update (admin)
DELETE /api/products/:id          # Delete (admin)
```

### Watchlist
```
GET    /api/watchlist             # Get user's watchlists
POST   /api/watchlist             # Create watchlist
POST   /api/watchlist/:id/items   # Add product
DELETE /api/watchlist/:id/items/:itemId
```

### Deals
```
GET    /api/deals                 # All deals
GET    /api/deals/flash-sales     # Flash sales only
GET    /api/deals/:id             # Single deal
```

### Coupons
```
GET    /api/coupons               # All coupons
GET    /api/coupons/store/:storeId
```

### User
```
GET    /api/user/profile
PATCH  /api/user/profile
GET    /api/user/subscription
POST   /api/user/subscription/upgrade
```

### Analytics
```
GET    /api/analytics/dashboard
GET    /api/analytics/trending
GET    /api/analytics/top-stores
```

---

## 🎨 Design System

### Colors (Shadcn Theme)
- Primary: Blue (#3b82f6)
- Secondary: Gray
- Destructive: Red
- Muted: Light gray
- Accent: Subtle highlights

### Typography
- Font Family: Inter
- Headings: Bold, tight tracking
- Body: Regular weight

### Components
- Buttons (variants: default, outline, ghost, link)
- Cards
- Dialogs/Modals
- Dropdowns
- Forms (inputs, selects, checkboxes)
- Tables
- Tabs
- Toasts/Notifications
- Tooltips

---

## 📞 Support & Contact

- **Email**: support@pricepulse.ai
- **Telegram**: @PricePulseAI_Bot
- **Documentation**: docs.pricepulse.ai
- **Status Page**: status.pricepulse.ai

---

## 📄 License

Proprietary - All rights reserved

---

*Last Updated: January 2025*
*Version: 1.0.0*
