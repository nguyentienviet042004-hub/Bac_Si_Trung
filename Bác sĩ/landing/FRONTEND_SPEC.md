# Landing Page — BS. Đàm Quang Trung

> Tài liệu thiết kế — dành cho frontend developer

---

## 1. TỔNG QUAN

**Đối tượng:** BS. Đàm Quang Trung — Chuyên khoa Điều trị Đau & Gây tê
**Nơi công tác:** Bệnh viện Bưu điện Trung ương
**Phong cách:** Hiện đại, y tế, xanh dương chủ đạo, tươi sáng

**ColorHunt palette:** https://colorhunt.co/palette/1e3a8a2563eb60a5fadbeafe

---

## 2. THÔNG TIN BÁC SĨ

| Field | Value |
|-------|-------|
| Họ tên | BS. Đàm Quang Trung |
| Học vị | MMed (Thạc sĩ Y khoa) |
| Ngày sinh | 12/06/1988 |
| Chuyên khoa | Điều trị Đau & Gây tê |
| Nơi làm việc | Bệnh viện Bưu điện Trung ương |
| Chứng chỉ 1 | Global Online Pain Fellowship — Đại học Minnesota (Hoa Kỳ), 03/2026 |
| Chứng chỉ 2 | Chứng chỉ Đào tạo TMS — Đại học Y Dược TP. HCM (520 tiết), 11/2025 |
| Số năm KN | 5+ |
| Số ca | 1000+ |

---

## 3. DESIGN TOKENS

### 3.1. Color Palette

| Token | HEX | Usage |
|-------|-----|-------|
| `--primary` | `#2563EB` | Primary buttons, links, accent borders, section labels |
| `--primary-light` | `#60A5FA` | Hover states, light gradients, decorative shapes |
| `--primary-lighter` | `#93C5FD` | Text gradient highlight, testimonials author color |
| `--primary-dark` | `#1D4ED8` | Button hover, brand color |
| `--primary-deeper` | `#1E3A8A` | Hero gradient start, footer bg, testimonials section bg |
| `--accent` | `#DBEAFE` | Badge bg, section label bg, service icon bg, contact icon bg |
| `--accent-soft` | `#EFF6FF` | About bg, gallery bg, teaching bg, contact bg |
| `--text` | `#1e293b` | Body text, headings (slate-800) |
| `--text-light` | `#64748b` | Secondary text, descriptions (slate-500) |
| `--white` | `#ffffff` | Card backgrounds, hero text, buttons |

### 3.2. Typography

**Font family:** `'Inter', -apple-system, BlinkMacSystemFont, sans-serif`
**Weights used:** 300, 400, 500, 600, 700, 800, 900

| Element | Font-size | Weight | Color | Letter-spacing |
|---------|-----------|--------|-------|----------------|
| Hero h1 | `3.8rem` | 900 | white | -2px |
| Hero h1 span (gradient) | `3.8rem` | 900 | gradient `#93C5FD → #EFF6FF` | -2px |
| Hero subtitle `.hero-sub` | `1.2rem` | 300 | `rgba(255,255,255,0.85)` | normal |
| Hero highlight | `0.95rem` | 400 | `rgba(255,255,255,0.55)` | normal |
| Hero badge | `0.82rem` | 500 | white | 0.5px |
| Hero stats number | `2rem` | 800 | white | -1px |
| Hero stats label | `0.82rem` | 400 | `rgba(255,255,255,0.6)` | normal |
| Section title | `2.6rem` | 800 | `#1e293b` | -1.5px |
| Section label | `0.82rem` | 600 | `#2563EB` (primary) | 3px (uppercase) |
| Section desc | `1.1rem` | 400 | `#64748b` | normal |
| About h3 | `1.85rem` | 800 | `#1e293b` | -0.5px |
| About p | `1.02rem` | 400 | `#64748b` | normal |
| Service card h4 | `1.15rem` | 700 | `#1e293b` | normal |
| Service card p | `0.95rem` | 400 | `#64748b` | normal |
| Cert card h4 | `1.1rem` | 700 | `#1e293b` | normal |
| Cert card p | `0.9rem` | 400 | `#64748b` | normal |
| Testimonial p | `0.95rem` | 400 italic | `rgba(255,255,255,0.8)` | normal |
| Testimonial author | `0.9rem` | 600 | `#93C5FD` | normal |
| Nav link | `0.88rem` | 500 | `#64748b` | normal |
| Nav brand | `1.15rem` | 800 | `#1D4ED8` | -0.5px |
| Nav btn | `0.85rem` | 600 | white | normal |
| Form label | `0.88rem` | 600 | `#1e293b` | normal |
| Form input | `0.92rem` | 400 | `#1e293b` | normal |
| Footer | `0.85rem` | 400 | `rgba(255,255,255,0.4)` | normal |
| Scroll indicator | `0.65rem` | 400 | `rgba(255,255,255,0.5)` | 1px |
| Gallery overlay | `0.88rem` | 500 | white | normal |
| Breadcrumb cert | `0.85rem` | 500 | `#2563EB` | normal |

### 3.3. Spacing

| Token | Value |
|-------|-------|
| Section padding | `100px 0` (768px: 64px 0) |
| Container max-width | `1200px`, padding `0 24px` |
| Card padding | `36px 32px` (service), `24px 20px` (contact), `32px` (testimonial) |
| Form padding | `36px` (form wrapper), inputs `12px 16px` |
| Gap grid | `24px` (services, teaching, certs, gallery), `20px` (gallery) |
| Hero left content | `120px 56px 120px 48px` (desktop) |
| Nav height | `72px` |
| Border radius | `--radius: 16px`, `--radius-sm: 12px`, inputs `10px`, pills `50px` |

### 3.4. Shadows

| Token | Value |
|-------|-------|
| `--shadow` (default) | `0 4px 24px rgba(37,99,235,0.12)` |
| `--shadow-hover` | `0 12px 48px rgba(37,99,235,0.20)` |
| Nav scrolled | `0 4px 32px rgba(0,0,0,0.06)` |

### 3.5. Transition

`--transition`: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1)`

---

## 4. BỐ CỤC TRANG

### 4.1. Navigation (fixed top)

```
┌──────────────────────────────────────────────────────┐
│ BS. Đàm Quang Trung    [Giới thiệu] [Chuyên môn] ...  [Đặt lịch ngay 🔵] ☰│
└──────────────────────────────────────────────────────┘
```

- **Fixed** trên cùng, z-index 1000
- **Nền:** `rgba(255,255,255,0.92)`, backdrop-filter `blur(24px)`
- **Viền dưới:** `1px solid rgba(0,0,0,0.04)`
- **Khi scroll:** thêm `box-shadow: 0 4px 32px rgba(0,0,0,0.06)`
- **Nav links:** hover → màu `#2563EB`, underline animation từ giữa
- **Nav btn "Đặt lịch ngay":** bg `#2563EB`, hover `#1D4ED8`, pulse animation
- **Mobile (768px):** nav links ẩn, hamburger menu, btn ẩn

### 4.2. Hero (split layout)

```
┌────────────────────┬──────────────────────────────┐
│                    │                              │
│   Gradient xanh    │        Ảnh gallery2.jpg      │
│   (55%)            │        (45%)                 │
│                    │                              │
│  ◉ Chuyên khoa...  │                              │
│  BS. Đàm Quang     │                              │
│  Trung             │                              │
│  Tận tâm trong...  │                              │
│  Hơn 5 năm...      │                              │
│                    │                              │
│  [Đặt lịch hẹn]    │                              │
│  [Tìm hiểu thêm]   │                              │
│                    │                              │
│  5 năm  1000+  10  │                              │
│                    │                              │
│       ↕ CUỘN XUỐNG │                              │
└────────────────────┴──────────────────────────────┘
```

- **Hero left (55%):** gradient `#1E3A8A → #2563EB → #3B82F6`, flex center
- **Hero right (45%):** ảnh `gallery2.jpg` cover, zoom animation 20s infinite, overlay `rgba(0,0,0,0.05)`
- **Hero badge:** pill trắng mờ `rgba(255,255,255,0.12)` + backdrop-filter blur(12px), border `1px solid rgba(255,255,255,0.12)`
- **Hero stats:** flex row, số trắng to + label trắng mờ
- **Scroll indicator:** center-bottom của hero-left (left: 50%, translateX -50%), icon mouse + chữ "CUỘN XUỐNG", bounce animation

**Buttons:**
- **btn-primary:** bg white, text `#1D4ED8`, pulse animation (box-shadow trắng), hover translateY(-3) + shadow
- **btn-outline:** transparent, border `2px solid rgba(255,255,255,0.25)`, hover border-white + bg nhẹ

**Responsive mobile:** xếp chồng dọc, text center, ảnh xuống dưới (320px height)

### 4.3. About (grid 2 cột)

```
┌──────────────┬─────────────────────────────────┐
│  [Ảnh học]   │  ◉ GIỚI THIỆU                  │
│              │  Bác sĩ Đàm Quang Trung         │
│               │  (text nội dung...)              │
│               │                                  │
│               │  [Global Online Pain Fellowship] │
│               │  [Chứng chỉ TMS] ...             │
└──────────────┴─────────────────────────────────┘
```

- **Background:** `#EFF6FF`
- **Ảnh:** border-radius 16px, shadow, pseudo-element gradient viền trong suốt
- **Chứng chỉ pills:** bg white, border `1px solid rgba(21,101,192,0.12)`, text `#2563EB`, hover bg `#DBEAFE`

### 4.4. Services (grid 3 cột)

- 6 cards: TMS, Đau cổ vai gáy, Đau dây thần kinh, Đau xương cụt, Đau sau Zona, Phong bế thần kinh
- **Card:** bg white, border-radius 16px, shadow, padding `36px 32px`
- **Hover:** translateY(-6px), shadow hover, top bar gradient xanh trượt từ trái
- **Icon:** 56x56, bg `#DBEAFE`, border-radius 14px, hover bg chuyển sang `#2563EB` + icon trắng

### 4.5. Gallery (grid 3 cột → 2 → 1)

- 9 items, aspect-ratio `4/3`, border-radius 12px
- **Hover:** scale(1.03), shadow hover, img scale(1.08)
- **Overlay:** gradient từ dưới lên (`rgba(13,71,161,0.75) → transparent`), ẩn → hiện khi hover
- **Lightbox:** click → fullscreen đen 92%, ảnh giữa, nút đóng xoay 90deg khi hover

### 4.6. Certificates (carousel)

- **Carousel** với 6 card ảnh (`.certs-carousel`), scroll bằng JS + arrows + dots
- **Card:** ảnh 300px (`img-wrap`) + body `20px 22px 22px`, cursor pointer → lightbox
- **Card content:** `h4` (tên), `.org` (tổ chức), `.badge` (thời gian/chứng nhận)
- **Hover:** translateY(-6px), shadow hover, img scale(1.06)
- **Arrows:** `.cert-arrow` — tròn 40px, white bg, primary color, hover → primary bg + white icon
- **Dots:** `.cert-dots` — 7px dots, active → 26px pill, điều khiển scroll
- **Responsive:** 3 cards (desktop) → 2 cards (768px) → 1 card (480px)
- **Lightbox:** click card → mở lightbox fullscreen

### 4.7. Teaching (grid 3 cột)

- 3 cards: ảnh 220px + body padding 24px
- **Hover:** translateY(-6), ảnh scale(1.06)

### 4.8. Testimonials

- **Background:** gradient `#1E3A8A → #1D4ED8`
- **Card:** `rgba(255,255,255,0.08)` + backdrop-filter blur(12px), border `1px solid rgba(255,255,255,0.06)`
- **Quote icon:** `2.5rem`, `rgba(255,255,255,0.15)`

### 4.9. Contact (grid 1fr / 1.6fr)

```
┌─────────────────┬──────────────────────────────────────┐
│  📍 Địa chỉ      │  Form:                              │
│  📞 Hotline      │  [Họ tên *] [SĐT *]                 │
│  📧 Email        │  [Email] [Ngày *]                   │
│  🕐 Giờ làm việc  │  [Dịch vụ dropdown]                 │
│                  │  [Ghi chú]                           │
│                  │  [🟦 Gửi yêu cầu đặt lịch]           │
└─────────────────┴──────────────────────────────────────┘
```

- **Contact info:** grid 2x2, cards bg white, icon bg `#DBEAFE` (hover → `#2563EB`)
- **Form:** bg white, padding 36px, border-radius 16px
- **Inputs:** border `1.5px solid #e2e8f0`, border-radius 10px, focus `border-color #2563EB` + `box-shadow 0 0 0 3px rgba(37,99,235,0.1)`
- **Submit btn:** bg `#2563EB`, width 100%, hover `#1D4ED8`, pulse animation

### 4.10. Footer

- **Background:** `#1E3A8A`, text `rgba(255,255,255,0.4)`, padding `28px 24px`

---

## 5. HIỆU ỨNG & ANIMATION

### 5.1. Scroll Reveal
- **Class:** `.reveal` → opacity 0, translateY(40px)
- **Visible:** `.reveal.visible` → opacity 1, translateY(0), transition `0.8s ease`
- **Delay classes:** `.reveal-delay-1` (0.1s) đến `.reveal-delay-5` (0.5s)
- **Threshold:** `0.1`, rootMargin `-40px`

### 5.2. Counter Animation
- **Class:** `.counter` với `data-target="N"`
- Kích hoạt khi vào viewport (threshold 0.5)
- Đếm từ 0 → target, mỗi 25ms, thêm hậu tố `+`

### 5.3. Pulse Button
- **Keyframes:** box-shadow `0 0 0 0 rgba(255,255,255,0.5)` → `0 0 0 12px transparent` → `0 0 0 0 transparent`
- **Duration:** 2s, infinite, dừng khi hover
- **Áp dụng cho:** nav-btn, hero btn-primary, btn-submit

### 5.4. Particles
- 25 chấm tròn `rgba(255,255,255,0.25)`, kích thước 2-7px ngẫu nhiên
- Float từ dưới lên trên, tốc độ 12-32s, delay 0-15s ngẫu nhiên

### 5.5. Hero Zoom
- Ảnh hero right scale từ `1.05` → `1.15`, 20s ease-in-out, alternate infinite

### 5.6. Bounce Scroll
- Scroll indicator: translateY 0 → 6px, 2s infinite

### 5.7. Card Hover
- **Service:** translateY(-6px), shadow hover, top bar trượt ngang
- **Gallery:** scale(1.03), img scale(1.08), overlay hiện dần
- **Others:** translateY(-4px) hoặc (-6px), shadow hover

---

## 6. FORM ĐẶT LỊCH

**Method:** POST (hiện tại JS demo `handleBooking()`)
**Validation:** HTML5 `required` trên họ tên, SĐT, ngày
**Dropdown services:**
- Từ trường xuyên sọ (TMS)
- Đau cổ vai gáy
- Đau dây thần kinh
- Đau xương cụt
- Đau sau Zona thần kinh
- Phong bế thần kinh & Gây tê
- Khác

**Submit states:**
1. Default: "Gửi yêu cầu đặt lịch" (xanh)
2. Đang gửi: "Đang gửi..." (disabled, 1.2s)
3. Thành công: "Gửi thành công! ✅" (xanh lá `#059669`, 3s)
4. Reset về mặc định sau 3s

---

## 7. RESPONSIVE BREAKPOINTS

| Breakpoint | Changes |
|------------|---------|
| **1024px** | Gallery: 3 cols → 2 cols |
| **768px** | Hero: split → stacked (col), nav: desktop → hamburger, About: 2 cols → 1 col, Gallery: 2 cols → 1 col, Certificates: 3 cols → 2 cols, Teaching: 3 cols → 1 col, Testimonials: 3 cols → 1 col, Contact: 2 cols → 1 col, Form rows: 2 cols → 1 col, Section padding: 100px → 64px, Nav btn: ẩn |
| **480px** | Hero h1: `3.8rem → 1.7rem`, Hero right height: 320px → 240px, Buttons full width, Section title `2.6rem → 1.5rem`, Certificates: 2 cols → 1 col, Contact info: 2 cols → 1 col |

---

## 8. ẢNH SỬ DỤNG

| File | Usage | Kích thước gợi ý |
|------|-------|-----------------|
| `gallery2.jpg` | Hero background (right panel) | ≥ 1200×900 |
| `Ảnh học tập tại Mỹ.jpg` | About section avatar | ≥ 600×800 |
| `gallery1.jpg` | Gallery item | ≥ 800×600 |
| `gallery3.jpg` | Gallery item | ≥ 800×600 |
| `nerve-1.jpg` | Gallery item | ≥ 800×600 |
| `coccyx-2.jpg` | Gallery item | ≥ 800×600 |
| `shoulder-1.jpg` | Gallery item | ≥ 800×600 |
| `conf-1.jpg` | Gallery item (hội thảo) | ≥ 800×600 |
| `conf-2.jpg` | Gallery item (hội nghị) | ≥ 800×600 |
| `conf-3.jpg` | Gallery item (hội thảo) | ≥ 800×600 |
| `teaching1.jpg` | Teaching card 1 | ≥ 600×400 |
| `teaching-2.jpg` | Teaching card 2 | ≥ 600×400 |
| `teaching-3.jpg` | Teaching card 3 | ≥ 600×400 |
| `cert-tms.jpg` | Certificate card — TMS | ≥ 600×400 |
| `cert-usa.jpg` | Certificate card — USA | ≥ 600×400 |
| `cert-thailand.jpg` | Certificate card — Thailand | ≥ 600×400 |
| `cert-neuro24.jpg` | Certificate card — PTTK lần 24 | ≥ 600×400 |
| `cert-neuro23.jpg` | Certificate card — PTTK lần 23 | ≥ 600×400 |
| `cert-neuro-young.jpg` | Certificate card — PTTK Trẻ | ≥ 600×400 |
| `treatment.jpg` | Chưa dùng | — |

Tất cả ảnh đều có `loading="lazy"`, ảnh teaching có `onerror="this.style.display='none'"`.

---

## 9. CẤU TRÚC FILE

```
landing/
├── index.html       # Version 1 — carousel cho certs, teaching, testimonials
├── index-v2.html    # Version 2 — carousel cho certs & gallery
├── index-v3.html    # Version 3 — spec-compliant, cert carousel, grid cho teaching & testimonials
├── FRONTEND_SPEC.md # Tài liệu này
├── DESIGN_GUIDE.md  # Tài liệu cho designer
└── images/          # 20+ ảnh (xem danh sách ở mục 8)
```

Hiện tại mỗi file là **single-file** (inline tất cả). Nếu cần tách:
- CSS → `style.css`
- JS → `script.js`
- Ảnh giữ nguyên trong `images/`

---

## 10. GHI CHÚ KỸ THUẬT

- **Backend form:** `handleBooking()` hiện là demo (prevent default + alert + loading giả). Cần thay bằng API call thật.
- **Google Fonts:** Inter weights 300-900. Nếu offline, cần self-host hoặc dùng fallback.
- **Particles:** JS tạo 25 phần tử `div.particle`, nếu không cần có thể bỏ.
- **Lightbox:** JS đơn giản, không thư viện. Click overlay hoặc Escape để đóng.
- **Backdrop-filter:** dùng trong nav, hero badge, testimonial card — kiểm tra support trình duyệt (có fallback mặc định).
- **Scroll-behavior:** `smooth` ở html — fallback tốt trên hầu hết trình duyệt.
