# Travel Copilot Architecture

---

# High-Level Architecture

```
Customer Inquiry
        │
        ▼
Inquiry Analyzer
        │
        ▼
Structured Customer Data
        │
        ├───────────────┐
        ▼               ▼
Quote Builder      Knowledge Base
        │               │
        │               ├── Hotels
        │               ├── Tours
        │               ├── Activities
        │               ├── Excursions
        │               └── Itineraries
        │
        ▼
Quotation
        │
        ├───────────────┐
        ▼               ▼
Email Generator   WhatsApp Generator
        │
        ▼
Customer
```

---

# Frontend

React

Vite

React Router

Context API

---

# Application Modules

Dashboard

Inquiry

Quote Builder

Knowledge Base

Hotels

Tours

Activities

Excursions

Itinerary Library

Italian Email Generator

WhatsApp Generator

---

# Shared Components

Sidebar

Header

PageLayout

PageToolbar

Summary Cards

Reusable Forms

---

# Future AI Layer

AI Engine

Prompt Manager

Response Parser

Recommendation Engine

Knowledge Search

Conversation Memory

---

# Future Backend

OpenAI API

Authentication

Database

Customer History

Quote Storage

Analytics

Logging

Caching