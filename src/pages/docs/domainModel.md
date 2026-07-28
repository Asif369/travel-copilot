# TravelOS Domain Model v1.0

## Vision

TravelOS is a commercial ERP platform for Destination Management Companies (DMCs).

The platform is designed to manage the complete travel business lifecycle:

Lead
↓

Quotation
↓

Reservation

↓

Operations

↓

Accounting

↓

Reporting

The architecture is designed so that business data is independent of the user interface.

---

# Domain Layers

TravelOS is divided into six layers.

Reference Data

↓

Master Data

↓

Catalog Layer

↓

Business Documents

↓

Business Engines

↓

Presentation Layer

---

# 1. Reference Data

Reference data changes very rarely.

Examples:

Countries

Currencies

Languages

Meal Plans

Room Types

Hotel Categories

Activity Categories

Vehicle Categories

Seasons

Board Basis

Cancellation Policies

Reference data is used throughout the system.

---

# 2. Master Data

Master data represents business entities.

Examples:

Hotels

Vehicles

Destinations

Activities

Suppliers

Transport Services

Restaurants

Guides

Airports

Visa Types

Insurance Providers

Master data is the single source of truth.

---

# 3. Catalog Layer

Catalogs describe everything the company can sell.

Examples:

Hotel Catalog

Transport Catalog

Activity Catalog

Restaurant Catalog

Guide Catalog

Visa Catalog

Insurance Catalog

Every sellable service originates here.

---

# 4. Business Documents

Business documents are created during daily operations.

Examples:

Lead

Quotation

Package

Reservation

Voucher

Invoice

Payment

Receipt

Unlike master data, these records change constantly.

---

# 5. Business Engines

Business engines contain business logic.

Examples:

Pricing Engine

Availability Engine

Recommendation Engine

Reservation Engine

Quotation Engine

Invoice Engine

Itinerary Engine

Notification Engine

No business rules should be placed inside React components.

---

# 6. Presentation Layer

The presentation layer contains:

React

Pages

Components

Forms

Tables

Charts

Dashboards

The UI never owns business logic.

It simply displays information from the business layer.

---

# Design Principles

TravelOS follows these principles:

Single Source of Truth

Single Responsibility

Composition over Duplication

Business First

UI Second

Every entity has a unique ID.

Every relationship uses IDs.

Business logic lives inside engines.

Master data never contains transaction data.

Reference data never contains business logic.

Presentation never contains calculations.

---

# Goal

TravelOS should be capable of serving any Destination Management Company by replacing master data and contracts without rewriting the software.