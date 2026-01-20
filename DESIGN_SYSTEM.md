# Blood Donation - Design System Documentation

## Color System

This project uses a maximum of **3 primary colors** plus neutral colors for a consistent, professional look.

### Primary Colors

1. **Primary (Purple)**: `#5b21b6` (Purple-800)
   - Used for: Primary buttons, links, main branding
   - CSS Variable: `var(--color-primary)`

2. **Secondary (Rose)**: `#9f1239` (Rose-800)
   - Used for: Secondary actions, accents, gradients
   - CSS Variable: `var(--color-secondary)`

3. **Accent (Emerald)**: `#059669` (Emerald-600)
   - Used for: Success states, positive actions, highlights
   - CSS Variable: `var(--color-accent)`

### Neutral Colors

- **Neutral Gray**: `#6b7280` (Gray-500)
  - Used for: Text, borders, backgrounds
  - CSS Variable: `var(--color-neutral)`

### Theme Support

#### Light Mode
- Background Primary: `#ffffff`
- Background Secondary: `#f9fafb`
- Text Primary: `#111827`
- Text Secondary: `#6b7280`
- Border: `#e5e7eb`

#### Dark Mode
- Background Primary: `#1f2937`
- Background Secondary: `#111827`
- Text Primary: `#f9fafb`
- Text Secondary: `#d1d5db`
- Border: `#374151`

**Contrast Ratio**: All color combinations meet WCAG AA standards for accessibility.

---

## Card System

All cards follow a consistent design pattern:

### Card Classes

- `.card-consistent` - Base card styling
- `.card-consistent-body` - Card content area
- `.card-consistent-image` - Card image (fixed height: 192px)
- `.card-consistent-title` - Card title (2 lines max)
- `.card-consistent-description` - Card description (3 lines max)
- `.card-consistent-meta` - Metadata section
- `.card-consistent-footer` - Card footer with actions

### Card Grid Layout

- **Mobile**: 1 card per row
- **Tablet**: 2 cards per row
- **Desktop**: 3 cards per row
- **Large Desktop**: 4 cards per row

Use `.card-grid` class for automatic responsive grid.

### Card Specifications

- **Border Radius**: 0.5rem (8px)
- **Shadow**: Medium shadow with hover effect
- **Height**: Flexible (all cards in a row have same height)
- **Spacing**: 1.5rem (24px) gap between cards

---

## Form System

### Form Components

1. **FormInput** - Text, email, password, number inputs
2. **FormSelect** - Dropdown selections
3. **FormTextarea** - Multi-line text input

### Form States

- **Default**: Normal input state
- **Focus**: Purple ring on focus
- **Error**: Red border with error message
- **Success**: Green border with success message
- **Disabled**: Grayed out, not interactive

### Validation

All forms include:
- Real-time validation
- Error messages with icons
- Success feedback
- Helper text
- Required field indicators (*)

---

## Loading States

### Skeleton Loaders

Use `<SkeletonCard />` component while data is loading.

### Spinners

- `<LoadingSpinner />` - Default size
- `<LoadingSpinner size="lg" />` - Large size

---

## Spacing & Layout

### Section Container

Use `.section-container` for consistent page sections:
- Max width: 1280px
- Horizontal padding: Responsive
- Vertical padding: 3rem (48px)

### Typography

- **Section Title**: `.section-title` - 3xl/4xl, bold, centered
- **Section Subtitle**: `.section-subtitle` - lg, centered, gray

---

## Responsive Design

All components are fully responsive:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px - 1280px
- **Large Desktop**: > 1280px

---

## Usage Examples

### Card Example
```jsx
<div className="card-consistent">
  <img src="image.jpg" alt="Title" className="card-consistent-image" />
  <div className="card-consistent-body">
    <h3 className="card-consistent-title">Card Title</h3>
    <p className="card-consistent-description">Description text here...</p>
    <div className="card-consistent-meta">
      <span>Meta info</span>
    </div>
    <div className="card-consistent-footer">
      <button className="btn-gradient">Action</button>
    </div>
  </div>
</div>
```

### Form Example
```jsx
<FormInput
  label="Email"
  name="email"
  type="email"
  value={email}
  onChange={handleChange}
  error={errors.email}
  required
/>
```

### Grid Example
```jsx
<div className="card-grid">
  {items.map(item => (
    <CardComponent key={item.id} {...item} />
  ))}
</div>
```
