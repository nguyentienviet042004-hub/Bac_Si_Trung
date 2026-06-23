# Design Guide — BS. Đàm Quang Trung

> Tài liệu thiết kế — dành cho designer

---

## 1. TỔNG QUAN THƯƠNG HIỆU

| Mục | Mô tả |
|-----|-------|
| Đối tượng | BS. Đàm Quang Trung — Chuyên khoa Điều trị Đau & Gây tê |
| Nơi công tác | Bệnh viện Bưu điện Trung ương |
| Tông màu | Xanh dương (cool tone) — cảm giác tin cậy, chuyên nghiệp, y tế |
| Phong cách | Modern, clean, minimal, tươi sáng |
| Cảm xúc muốn truyền tải | Tin tưởng, an tâm, chuyên môn cao, tận tâm |
| ColorHunt palette | https://colorhunt.co/palette/1e3a8a2563eb60a5fadbeafe |

---

## 2. COLOR PALETTE

### 2.1. Brand Colors

```
#1E3A8A  ───────────────────── #2563EB ───────────────────── #60A5FA
Deep Navy (hero bg, footer)    Primary Blue (buttons, link)   Light Blue (hover, shape)

#DBEAFE ───────────────────── #EFF6FF ─────────────────── white
Accent (badge, icon bg)        Soft (section bg)             Cards, text on hero
```

### 2.2. Chi tiết

| Token | HEX | Vai trò | Cảm xúc | Dùng cho |
|-------|-----|---------|---------|----------|
| `--primary` | `#2563EB` | Chủ đạo | Tin cậy, chuyên nghiệp | Button, link, section label, focus ring |
| `--primary-light` | `#60A5FA` | Nhấn nhẹ | Tươi mát, hiện đại | Hover state, decoration shapes |
| `--primary-lighter` | `#93C5FD` | Mờ hơn | Nhẹ nhàng | Text gradient highlight, testimonial author |
| `--primary-dark` | `#1D4ED8` | Đậm hơn | Mạnh mẽ | Button hover, brand text |
| `--primary-deeper` | `#1E3A8A` | Tối nhất | Uy tín, vững chắc | Hero gradient gốc, footer bg, testimonials section |
| `--accent` | `#DBEAFE` | Nền nhấn | Dịu nhẹ | Badge bg, label bg, service icon bg |
| `--accent-soft` | `#EFF6FF` | Nền phụ | Thoáng, sạch | About bg, gallery bg, teaching bg, contact bg |
| `--text` | `#1e293b` | Chữ chính | Rõ ràng | Heading, body text |
| `--text-light` | `#64748b` | Chữ phụ | Nhẹ hơn | Description, secondary text |
| `--white` | `#ffffff` | Trắng | Tinh khiết | Nền card, chữ trên hero, button |

### 2.3. Gradient System

**Hero left panel:**
```
linear-gradient(160deg, #1E3A8A 0%, #2563EB 60%, #3B82F6 100%)
```

**Hero right overlay:**
```
rgba(0,0,0,0.05)
```

**Gallery overlay:**
```
linear-gradient(to top, rgba(13,71,161,0.75), transparent 50%)
```

**Service card top bar:**
```
linear-gradient(90deg, var(--primary-light), var(--primary))
```

**Testimonial section bg:**
```
linear-gradient(160deg, #1E3A8A 0%, #1D4ED8 100%)
```

**Nav shadow on scroll:**
```
0 4px 32px rgba(0,0,0,0.06)
```

---

## 3. TYPOGRAPHY

### 3.1. Font Family

**Primary:** `Inter` (Google Font)
**Fallback:** `-apple-system, BlinkMacSystemFont, sans-serif`
**Weights available:** 300 · 400 · 500 · 600 · 700 · 800 · 900

### 3.2. Type Scale

```
3.8rem ─── Hero Name (h1)
2.6rem ─── Section Title (h2)
2.0rem ─── Section Title mobile
1.85rem ── About Heading (h3)
1.2rem ─── Hero Subtitle
1.15rem ── Nav brand · Service card h4 · About h3
1.1rem ─── Section desc · Cert card h4
1.02rem ── About body text
0.95rem ── Hero highlight · Service card p · Testimonial p · Cert card p
0.92rem ── Form input text
0.88rem ── Nav link · Gallery overlay · Form label · Teaching card p
0.85rem ── Nav btn · Contact card p · About cert pill · Footer
0.82rem ── Hero badge · Section label · Hero stats label
0.65rem ── Scroll indicator
```

### 3.3. Text Styling Rules

- **Hero h1:** weight 900, letter-spacing -2px, `white-space: nowrap`
- **Hero h1 span "Trung":** gradient `#93C5FD → #EFF6FF`, `-webkit-text-fill-color: transparent`
- **Section label:** weight 600, uppercase, letter-spacing 3px, bg `#DBEAFE`, pill shape
- **Section title:** weight 800, letter-spacing -1.5px
- **Section desc:** weight 400, `#64748b`, max-width 600px
- **Nav link:** weight 500, hover → `#2563EB`, underline animation từ giữa
- **Button text:** weight 600, `0.95rem`

---

## 4. SPACING & LAYOUT

### 4.1. Grid System

```
Container max-width:  1200px
Container padding:    0 24px
Section padding:      100px 0 (↓ 64px @768px)
```

### 4.2. Spacing Tokens

| Usage | Desktop | Mobile |
|-------|---------|--------|
| Section padding Y | 100px | 64px |
| Hero left content | `120px 56px 120px 48px` | `120px 24px 60px` |
| Card padding | `36px 32px` | — |
| Form padding | `36px` | `24px` |
| Input padding | `12px 16px` | — |
| Grid gap (services) | 24px | — |
| Grid gap (gallery) | 20px | — |

### 4.3. Layout Flows

**Hero:** Split 55/45 (desktop) → Stack vertical (mobile)
**About:** 2 columns (desktop) → 1 column (mobile)
**Services:** 3 cols auto-fit (minmax 300px)
**Gallery:** 3 cols → 2 cols @1024 → 1 col @768
**Certs:** Carousel 6 card (ảnh 300px + body), arrows, dots → responsive 3→2→1
**Teaching:** 3 cols auto-fit (minmax 300px)
**Testimonials:** 3 cols auto-fit (minmax 300px)
**Contact:** `1fr / 1.6fr` → `1fr` @768

---

## 5. BORDER RADIUS

| Cấp | Value | Dùng cho |
|-----|-------|----------|
| Pill | `50px` | Button, badge, section label, cert pill, nav-btn |
| Card | `16px` | Service card, cert card, contact card, form, about ảnh |
| Card sm | `12px` | Gallery item, contact card, teaching card |
| Input | `10px` | Form input, select, textarea |
| Icon | `14px` | Service icon background |

---

## 6. SHADOW & ELEVATION

| Cấp | CSS | Dùng cho |
|-----|-----|----------|
| Default | `0 4px 24px rgba(37,99,235,0.12)` | Card, form, about ảnh |
| Hover | `0 12px 48px rgba(37,99,235,0.20)` | Card hover (service, cert, teaching, contact, gallery) |
| Nav scroll | `0 4px 32px rgba(0,0,0,0.06)` | Navigation khi scroll |
| Button hover | `0 8px 24px rgba(37,99,235,0.3)` | Submit button |
| Nav-btn hover | `0 6px 20px rgba(37,99,235,0.3)` | Navigation button |
| Hero btn hover | `0 12px 32px rgba(0,0,0,0.2)` | Hero primary button |

---

## 7. COMPONENT SPECIFICATIONS

### 7.1. Navigation

```
┌─────────────────────────────────────────────────────────┐
│ Logo (800)   link (500)  link (500)  ...  [Đặt lịch] 🔵 │
└─────────────────────────────────────────────────────────┘
  ↑ 72px height, fixed, z-index 1000
  ↑ backdrop-filter: blur(24px), bg rgba(255,255,255,0.92)
```

- **Logo:** `1.15rem` / 800 / `#1D4ED8`, span `#60A5FA`
- **Nav link:** `0.88rem` / 500 / `#64748b` → hover `#2563EB`
- **Link underline:** hover → `::after` width 0→100%, center origin
- **Nav-btn:** bg `#2563EB`, white text, pill shape, pulse animation, `::after: none`

### 7.2. Hero

```
┌───────────────────┬──────────────────────────────┐
│ Gradient xanh 55% │       Image gallery2 45%     │
│ text left-aligned  │       zoom animation         │
│                    │       overlay 0.05%          │
│  ◉ Chuyên khoa...  │                              │
│  BS. Đàm Quang     │                              │
│  Trung (900)       │                              │
│  Subtitle (300)    │                              │
│  Highlight (400)   │                              │
│                    │                              │
│  [Đặt lịch][Tìm]  │                              │
│  5 năm 1000+ 10    │                              │
│       ↕ CUỘN XUỐNG │                              │
└───────────────────┴──────────────────────────────┘
     ↑ content max-width 560px, centered
```

- **Badge:** pill, `rgba(255,255,255,0.12)` + backdrop-filter blur(12px)
- **Stats:** flex row, gap 40px, số `2rem` 800, label `0.82rem` 0.6 opacity
- **Scroll indicator:** center-bottom, mouse icon + text, bounce animation

### 7.3. Button System

| Property | Default | Hover | Pulse |
|----------|---------|-------|-------|
| **Primary** | bg white, text `#1D4ED8` | translateY(-3), `0 12px 32px` | box-shadow trắng pulse |
| **Outline** | transparent, border `2px solid rgba(255,255,255,0.25)` | border-white, bg nhẹ | — |
| **Submit** | bg `#2563EB`, white text | bg `#1D4ED8`, translateY(-2) | pulse xanh |
| **Nav-btn** | bg `#2563EB`, white text | bg `#1D4ED8`, translateY(-2) | pulse xanh |

Tất cả button: `pill shape`, padding `14px 34px` (nav: `10px 22px`), transition `0.4s`

### 7.4. Form Elements

```
┌────────────────────────────────────────────────────┐
│  Họ và tên *         │  Số điện thoại *          │
│  ┌──────────────────┐│  ┌──────────────────────┐ │
│  │ Nhập họ tên...   ││  │ Nhập số điện thoại  │ │
│  └──────────────────┘│  └──────────────────────┘ │
├──────────────────────┼────────────────────────────┤
│  Email               │  Ngày mong muốn *          │
│  ┌──────────────────┐│  ┌──────────────────────┐ │
│  │ Nhập email...    ││  │ [date picker]        │ │
│  └──────────────────┘│  └──────────────────────┘ │
├──────────────────────┴────────────────────────────┤
│  Dịch vụ quan tâm                                  │
│  ┌──────────────────────────────────────────────┐ │
│  │ [Chọn dịch vụ...  ▼]                         │ │
│  └──────────────────────────────────────────────┘ │
├───────────────────────────────────────────────────┤
│  Ghi chú                                          │
│  ┌──────────────────────────────────────────────┐ │
│  │ Mô tả triệu chứng hoặc yêu cầu thêm...       │ │
│  └──────────────────────────────────────────────┘ │
├───────────────────────────────────────────────────┤
│  [🟦 Gửi yêu cầu đặt lịch]                        │
└────────────────────────────────────────────────────┘
```

- **Input:** height auto, padding `12px 16px`, border `1.5px solid #e2e8f0`, radius `10px`
- **Focus:** border `#2563EB` + box-shadow `0 0 0 3px rgba(37,99,235,0.1)`
- **Label:** `0.88rem` / 600 / `#1e293b`, margin-bottom `6px`
- **Placeholder:** `#94a3b8`

### 7.5. Cards

| Loại | Padding | Radius | Shadow | Hover |
|------|---------|--------|--------|-------|
| Service | `36px 32px` | 16px | default | translateY(-6), shadow-hover, top bar gradient |
| Cert (carousel) | img 300px + body `20px 22px 22px` | 16px | default | translateY(-6), shadow-hover, img scale(1.06) |
| Contact | `24px 20px` | 12px | default | translateY(-4), shadow-hover, icon bg → primary |
| Teaching | img 220px + body `24px` | 16px | default | translateY(-6), shadow-hover, img scale(1.06) |
| Testimonial | `32px` | 16px | — | translateY(-4), bg sáng hơn |

### 7.6. Gallery Grid

- **Aspect ratio:** 4/3
- **Radius:** 12px
- **Hover:** card scale(1.03), img scale(1.08), overlay hiện dần
- **Overlay:** `linear-gradient(to top, rgba(13,71,161,0.75), transparent 50%)`
- **Lightbox:** fullscreen `rgba(0,0,0,0.92)`, close btn xoay 90deg hover

---

## 8. MOTION DESIGN

### 8.1. Timing & Easing

**Global transition:** `0.4s cubic-bezier(0.4, 0, 0.2, 1)`

### 8.2. Animation List

| Animation | Duration | Easing | Trigger | Mô tả |
|-----------|----------|--------|---------|-------|
| Scroll reveal | 0.8s | ease | IntersectionObserver | opacity 0→1, translateY 40→0 |
| Counter | 25ms interval | linear | IntersectionObserver 0.5 | đếm 0→target, thêm "+" |
| Pulse btn | 2s | ease-in-out | infinite | box-shadow 0→12px→0 |
| Hero zoom | 20s | ease-in-out | infinite alternate | scale 1.05→1.15 |
| Bounce scroll | 2s | ease-in-out | infinite | translateY 0→6px |
| Scroll wheel | 2s | ease-in-out | infinite | mouse wheel đi xuống |
| Card hover | 0.4s | cubic-bezier | :hover | translateY(-6), shadow, bar trượt |
| Gallery hover | 0.6s | ease | :hover | img scale(1.08) |
| Particles | 12-32s | linear | infinite | float up, 25 particles |
| Nav underline | 0.4s | cubic-bezier | :hover | width 0→100% center |

### 8.3. Pulse Keyframes

```css
@keyframes pulseBtn {
  0%   { box-shadow: 0 0 0 0 rgba(255,255,255,0.5); }
  50%  { box-shadow: 0 0 0 12px rgba(255,255,255,0); }
  100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); }
}
@pulseBtnNav:  rgba(37,99,235,0.4)  →  transparent
```

---

## 9. GLASSMORPHISM

| Element | bg | backdrop-filter | border |
|---------|----|-----------------|--------|
| Navigation | `rgba(255,255,255,0.92)` | `blur(24px)` | bottom `1px solid rgba(0,0,0,0.04)` |
| Hero badge | `rgba(255,255,255,0.12)` | `blur(12px)` | `1px solid rgba(255,255,255,0.12)` |
| Testimonial card | `rgba(255,255,255,0.08)` | `blur(12px)` | `1px solid rgba(255,255,255,0.06)` |

---

## 10. ICON & IMAGE GUIDELINES

### 10.1. Icon Style

- **Service icon:** 56×56, bg `#DBEAFE`, radius `14px`, font-size `1.5rem`
- **Hover:** bg → `#2563EB`, icon → white
- **Contact icon:** 52×52, bg `#DBEAFE`, radius `50%`, font-size `1.4rem`
- **Hover:** bg → `#2563EB`

### 10.2. Image Requirements

| Vị trí | Aspect | Min width | Ghi chú |
|--------|--------|-----------|---------|
| Hero right panel | — | 1200px | gallery2.jpg, zoom animation |
| About | — | 600px | Ảnh học tập tại Mỹ.jpg, chân dung |
| Gallery | 4:3 | 800px | 9 ảnh, loading lazy |
| Teaching | 16:9 or 4:3 | 600px | 3 ảnh, onerror fallback |
| Certificates | 4:3 or 16:9 | 600px | 6 ảnh, onerror fallback, lightbox |

---

## 11. RESPONSIVE BREAKPOINTS

| Breakpoint | Structural changes |
|------------|-------------------|
| **≥ 1200px** | Container max-width = 1200px |
| **≤ 1024px** | Gallery: 3 cols → 2 cols |
| **≤ 768px** | Hero stacked, nav hamburger, about 1 col, gallery 1 col, contact 1 col, form rows 1 col, section padding 64px, nav-btn ẩn |
| **≤ 480px** | Hero h1 `3.8→1.7rem`, btn full-width, section title `2.6→1.5rem`, contact info stacked |

---

## 12. FILE STRUCTURE

```
landing/
├── index.html          # Version 1 — carousel cho certs, teaching, testimonials
├── index-v2.html       # Version 2 — carousel cho certs & gallery
├── index-v3.html       # Version 3 — spec-compliant, cert carousel, grid cho teaching & testimonials
├── FRONTEND_SPEC.md    # Tài liệu cho frontend developer
├── DESIGN_GUIDE.md     # Tài liệu này — dành cho designer
└── images/             # 20+ ảnh
```

---

## 13. GHI CHÚ

- **Google Fonts:** Cần load Inter weights 300-900 từ Google Fonts API
- **Backdrop-filter:** Check browser support trên trình duyệt cũ, có fallback
- **Form backend:** Hiện tại chưa có — cần thiết kế API call cho form submit
- **Animation accessibility:** User prefers-reduced-motion nên tắt animation
