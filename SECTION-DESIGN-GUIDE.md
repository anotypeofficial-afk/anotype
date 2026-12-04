# ANOTYPE — Section Design & Layout Blueprint Guide

Is file mein aapki website ke **har section ka map** aur **text/ASCII drawings** hain, taaki aap dekh kar select kar sakein ki kis section ka design kaisa change karna hai.

---

## 1. Site Sections Map (Top → Bottom)

| # | Section Name | File |
|---|---|---|
| 0 | **Header / Navbar** | `src/components/layout/SiteHeader.tsx` |
| 1 | **Hero (`#nv-hero`)** | `src/components/sections/HeroSection.tsx` |
| 2 | **Explore (`#nv-explore`)** | `src/components/sections/ExploreSection.tsx` |
| 3 | **Templates Catalog (`#nv-coll`)** | `src/components/sections/ThemeCatalogSection.tsx` |
| 4 | **Try It Interactive (`#nv-try`)** | `src/components/sections/TryItSection.tsx` |
| 5 | **Family Link Orbit (`#nv-family`)** | `src/components/sections/FamilyOrbitSection.tsx` |
| 6 | **How It Works (`#nv-evening`)** | `src/components/sections/EveningTimelineSection.tsx` |
| 7 | **Stories / Showcase (`#nv-love`)** | `src/components/sections/ReviewsSection.tsx` |
| 8 | **Pricing Plans (`#nv-plans`)** | `src/components/sections/PlansSection.tsx` |
| 9 | **Wedding Planner (`#wedding-planner`)** | `src/components/sections/WeddingPlannerSection.tsx` |
| 10 | **Save The Date (`#nv-std`)** | `src/components/sections/SaveTheDateSection.tsx` |
| 11 | **Digital & Video Cards (`#nv-canva`)** | `src/components/sections/CanvaVideosSection.tsx` |
| 12 | **Custom Studio (`#nv-studio`)** | `src/components/sections/StudioSection.tsx` |
| 13 | **FAQ (`#nv-ask`)** | `src/components/sections/AskVibeySection.tsx` |
| 14 | **Closing Envelope (`#nv-end`) + Footer** | `ClosingCtaSection.tsx` + `SiteFooter.tsx` |

---

## 2. Hero Section Layouts (`HeroSection.tsx`)

### Option H1 (Current — Centered Product Fan)
```text
+----------------------------------------------------------+
| [Anotype]     Designs  Plans  Custom     [WhatsApp] CTA  |
+----------------------------------------------------------+
|                 Digital invitations                      |
|            It all begins the moment                      |
|                  they open it.                           |
|             (Subtext + 2 Pill Buttons)                   |
|                                                          |
|   [Glass Card]      +-----------+      [Glass Card]      |
|                 +---|  MAIN     |---+                    |
|             +---|   |  CARD     |   |---+                |
|             |   |   |  (Navy)   |   |   |                |
|  Free..     +---+---+-----------+---+---+   Pay only..   |
+----------------------------------------------------------+
```

### Option H2 (Split Editorial — Text Left + Live Phone Right)
```text
+----------------------------------------------------------+
|  Digital invitations · Every celebration      +-------+  |
|                                               |       |  |
|  It all begins the moment                     | PHONE |  |
|  they open it.                                | DEMO  |  |
|                                               |  [♡]  |  |
|  Subtext goes here cleanly...                 |       |  |
|  [ Try it → ]  [ See how it works ]           +-------+  |
+----------------------------------------------------------+
```

### Option H3 (Minimal Typographic + Horizontal Card Strip)
```text
+----------------------------------------------------------+
|              IT ALL BEGINS THE MOMENT                    |
|                    they open it.                         |
|            [ Try it with your names → ]                  |
|                                                          |
|  [ Card 1 ]   [ Card 2 ]   [ Card 3 ]   [ Card 4 ]  →    |
+----------------------------------------------------------+
```

---

## 3. Card Showcase Layouts (`#nv-explore`, `#nv-coll`, `#nv-std`, `#nv-canva`)

### Option C1 (Current — Clean 3 or 5 Column Grid)
```text
+--------------+   +--------------+   +--------------+
|   [ Image ]  |   |   [ Image ]  |   |   [ Image ]  |
|   Title      |   |   Title      |   |   Title      |
|   Desc       |   |   Desc       |   |   Desc       |
|   Explore →  |   |   Soon →     |   |   Soon →     |
+--------------+   +--------------+   +--------------+
```

### Option C2 (Bento Grid — 1 Big Featured + 2 Stacked)
```text
+-------------------------+   +------------------------+
|                         |   |  Card 2 (Horizontal)   |
|   FEATURED CARD         |   |  Title + Preview →     |
|   Big Image + Badge     |   +------------------------+
|   Explore →             |   |  Card 3 (Horizontal)   |
|                         |   |  Title + Preview →     |
+-------------------------+   +------------------------+
```

### Option C3 (Staggered Masonry / Editorial Alternating)
```text
+--------------+                    +--------------+
|   Card 1     |   +--------------+ |   Card 3     |
|  (Higher)    |   |   Card 2     | |  (Higher)    |
+--------------+   |  (Lower)     | +--------------+
                   +--------------+
```

### Option C4 (Horizontal Swipe Carousel with Peek Next Card)
```text
+---------------+  +---------------+  +---------------+  +--
|    Card 1     |  |    Card 2     |  |    Card 3     |  | C
|               |  |               |  |               |  |
+---------------+  +---------------+  +---------------+  +--
                   <  (o) ( ) ( )  >
```

---

## 4. Interactive / Feature Sections (`#nv-try`, `#nv-family`, `#nv-evening`, `#nv-studio`)

### Option F1 (Current Split + Sticky Visual Stage)
```text
+-----------------------+   +--------------------------+
|  [03] How it works    |   |                          |
|  Step 1 ............  |   |                          |
|  Step 2 ............  |   |    STICKY VISUAL /       |
|  Step 3 ............  |   |    PHONE MOCKUP /        |
|  Step 4 ............  |   |    INTERACTIVE STAGE     |
|  Step 5 ............  |   |                          |
+-----------------------+   +--------------------------+
```

### Option F2 (Reversed Split — Visual Left + Text Right)
```text
+--------------------------+   +-----------------------+
|    INTERACTIVE VISUAL    |   |  [02] Headline        |
|    OR MOCKUP STAGE       |   |  Short description... |
|                          |   |  [ Stat 1 ] [ Stat 2 ]|
+--------------------------+   +-----------------------+
```

### Option F3 (Top Tabs + Full-Width Center Stage)
```text
        [ Step 1 ]   [ Step 2 ]   [ Step 3 ]   [ Step 4 ]
+----------------------------------------------------------+
|                                                          |
|          Wide Centered Visual Card + Quick Copy          |
|                                                          |
+----------------------------------------------------------+
```

### Option F4 (Compact 4-Card Process Row — Mobile & Fast)
```text
+------------+  +------------+  +------------+  +------------+
| 01 Pick    |  | 02 Details |  | 03 Craft   |  | 04 Publish |
| Tiny icon  |  | WhatsApp   |  | 2 days max |  | One link   |
+------------+  +------------+  +------------+  +------------+
```

---

## 5. Pricing Section Layouts (`#nv-plans`)

### Option P1 (Current — Toggle + Single Interactive Boarding Pass + Table)
```text
          [ Classic ]  [ Premium ]  [ Custom ]
       [ Single Website ]  [ + Second Family Copy ₹299 ]
+----------------------------------------------------------+
|  ₹799 + 1 Year Hosting   |   Inside Your Plan Checklist  |
|  [ Order on WhatsApp → ] |   ✓ ...  ✓ ...  ✓ ...         |
+----------------------------------------------------------+
|  Comparison Table (Classic vs Premium vs Custom)         |
+----------------------------------------------------------+
```

### Option P2 (3 Side-by-Side Pricing Cards)
```text
+-----------------+   +===================+   +-----------------+
| CLASSIC         |   | ★ POPULAR PREMIUM |   | CUSTOM STUDIO   |
| ₹599            |   | ₹799              |   | ₹1,999          |
| - 1 Revision    |   | - 2 Revisions     |   | - 3 Revisions   |
| - 1 Yr Hosting  |   | - 1 Yr Hosting    |   | - Bespoke Art   |
| [ Choose ]      |   | [ Order WhatsApp ]|   | [ Book Call ]   |
+-----------------+   +===================+   +-----------------+
```

---

## 6. Stories / FAQ / Closing Layouts (`#nv-love`, `#nv-ask`, `#nv-end`)

### Stories (`#nv-love`) — Minimal Quote Strip vs Polaroid
```text
Current:  [ Tilted Polaroid ]   [ Lined Paper Quote Card ]
Alt S2:   [ Quote Card 1 ]  [ Quote Card 2 ]  [ Quote Card 3 ]
Alt S3:   Centered Big Serif Quote + Couple Chip below
```

### FAQ (`#nv-ask`) — 2 Styles
```text
Current:  [ Mascot + Bubble ]   [ Question List → ]
Alt Q2:   Centered Narrow Column (Clean Dropdown Accordion)
Alt Q3:   Left Sticky Heading   |  Right Open Question Cards
```

---

## 7. Quick Visual Style Tokens You Can Mix

- **Card Shapes**: Soft Rounded (`24px`), Sharp Editorial (`4px` + `1px` border), Pill Glass (`backdrop-blur`), Stamp Edge (`scalloped`).
- **Spacing**: Compact (`40px` vertical) vs Airy (`72px` vertical).
- **Animation**: Subtle Fade Up (`opacity + translateY`), Hover Lift (`-4px`), Scroll Scrub (`GSAP`), Minimal / Static (fastest on slow phones).

---

### Change Kaise Mangna Hai? (Example Prompts)
Bas mujhe aise likh dena:
- `"Explore section (#nv-explore) ko Option C2 (Bento Grid) bana do"`
- `"Plans (#nv-plans) ko Option P2 (3 side-by-side cards) mein change karo"`
- `"How it works (#nv-evening) ko Option F4 (compact 4 cards) kar do"`
