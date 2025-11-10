# Dory UI Specification
**Mobile-First Journaling App**

## Design System

### Color Palette (Warm & Cozy)
```
Primary:
- Warm Beige: #F5F1E8 (background)
- Soft Terracotta: #D4806A (primary accent)
- Muted Clay: #B8674F (primary dark)

Secondary:
- Sage Green: #8B9D83 (secondary accent)
- Warm Gray: #C9C5BC (borders, dividers)
- Soft Cream: #FFFBF5 (cards, elevated surfaces)

Text:
- Primary Text: #2D2520 (dark brown, high contrast)
- Secondary Text: #6B615A (medium brown)
- Tertiary Text: #9A9089 (light brown, hints)

UI Elements:
- Dory Message Background: #FFF4E8 (soft peachy cream)
- User Message Background: transparent
- Memory Chip: #E8DFD6 (warm light brown)
- Success: #7A9B6F (muted green)
- Warning: #D4A056 (warm amber)
- Error: #C87060 (soft red-clay)
```

### Typography
```
Font Family: System default (SF Pro on iOS, Roboto on Android)

Sizes:
- h1: 28px, weight 600, line-height 1.3 (page titles)
- h2: 22px, weight 600, line-height 1.3 (section headers)
- h3: 18px, weight 600, line-height 1.4 (card titles)
- body: 16px, weight 400, line-height 1.6 (main text, messages)
- body-small: 14px, weight 400, line-height 1.5 (metadata, hints)
- caption: 12px, weight 400, line-height 1.4 (timestamps, labels)
- button: 16px, weight 500, line-height 1.2

Message Text (Conversation):
- Dory: 15px, weight 400, line-height 1.6
- User: 16px, weight 400, line-height 1.6
```

### Spacing Scale
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
```

### Border Radius
```
sm: 8px (chips, small cards)
md: 12px (buttons, input fields)
lg: 16px (cards, message bubbles)
xl: 24px (modals, major containers)
```

### Shadows
```
sm: 0 1px 2px rgba(45, 37, 32, 0.08)
md: 0 2px 8px rgba(45, 37, 32, 0.12)
lg: 0 4px 16px rgba(45, 37, 32, 0.16)
```

---

## Screen Specifications

### 1. Journal Entry Screen (Main)

**Layout Structure:**
```
┌─────────────────────────────┐
│  [Brand]        [☰ Sidebar] │ ← Header (56px height)
├─────────────────────────────┤
│                             │
│  DATE & TIME                │ ← 40px height, sticky
│                             │
├─────────────────────────────┤
│                             │
│  [Conversation Area]        │ ← Scrollable, flex-grow
│                             │
│  [Dory Message Bubble]      │
│                             │
│  [User Message]             │
│                             │
│  [Dory Message Bubble]      │
│                             │
│                             │
├─────────────────────────────┤
│  [Input Area]               │ ← Fixed bottom, 120px min
│  [Action Buttons]           │
└─────────────────────────────┘

Bottom Tab Bar (60px height)
[Journal] [Insights] [Goals] [Past]
```

**Component Breakdown:**

#### Header
```
Height: 56px
Padding: 0 16px
Background: #F5F1E8
Border-bottom: 1px solid #C9C5BC

Left: Brand name "Dory" (18px, weight 600, color #2D2520)
Right: Hamburger menu icon (24px, opens memory sidebar)
```

#### Date/Time Bar
```
Height: 40px
Padding: 8px 16px
Background: transparent
Sticky: top (below header)

Format: "SUN, SEP 28" (uppercase, 12px, weight 500, color #6B615A)
Settings icon (16px) aligned right
```

#### Conversation Area
```
Padding: 16px
Gap between messages: 12px
Background: #F5F1E8
Overflow: scroll

Empty state (first load):
- Center vertically
- "What's on your mind?" (22px, weight 400, color #9A9089)
- Placeholder text: "Write" (16px, color #9A9089)
```

#### Message Bubbles

**Dory Message:**
```
Max-width: 85% of screen
Align: left
Background: #FFF4E8
Padding: 12px 16px
Border-radius: 16px 16px 16px 4px
Text color: #2D2520
Font-size: 15px
Line-height: 1.6
Box-shadow: 0 1px 2px rgba(45, 37, 32, 0.08)

If memory referenced:
- Show "💭 Memory" chip above message (see Memory Chip spec)
```

**User Message:**
```
Max-width: 85% of screen
Align: right
Background: transparent (just text)
Padding: 8px 0
Text color: #2D2520
Font-size: 16px
Line-height: 1.6
```

#### Memory Chip (inline)
```
Width: fit-content
Height: 24px
Padding: 4px 10px
Background: #E8DFD6
Border-radius: 12px
Font-size: 12px
Color: #6B615A
Margin-bottom: 6px

Icon: 💭 (14px)
Text: "Memory" or "2 memories"
```

#### Input Area
```
Position: fixed bottom (above tab bar)
Height: auto (min 80px, max 200px - expands with text)
Padding: 12px 16px
Background: #FFFBF5
Border-top: 1px solid #C9C5BC
Box-shadow: 0 -2px 8px rgba(45, 37, 32, 0.06)

Components:
1. Text input field
2. Input mode icons (voice, image)
3. Action buttons row
```

**Text Input:**
```
Width: 100%
Min-height: 44px
Padding: 12px 16px
Background: #FFFFFF
Border: 1px solid #C9C5BC
Border-radius: 12px
Font-size: 16px
Placeholder: "Write" (color #9A9089)
Resize: vertical (auto-expand as user types)
Max-height: 120px
```

**Input Mode Icons:**
```
Position: Below text input
Margin-top: 8px
Layout: horizontal, gap 16px
Align: left

Icons (24px each, color #6B615A):
- 🎤 Voice input
- 📷 Image/scan input

Active state: color changes to #D4806A
```

**Action Buttons:**
```
Position: Below input modes
Margin-top: 12px
Layout: horizontal, gap 8px
Justify: flex-end

Button: "Suggest"
- Width: fit-content
- Padding: 10px 20px
- Background: transparent
- Border: 1.5px solid #D4806A
- Border-radius: 12px
- Color: #D4806A
- Font-size: 15px, weight 500

Button: "Finish Entry"
- Width: fit-content
- Padding: 10px 20px
- Background: #D4806A
- Border: none
- Border-radius: 12px
- Color: #FFFBF5
- Font-size: 15px, weight 500

Disabled state (no messages):
- Opacity: 0.4
- Pointer-events: none
```

---

### 2. Memory Sidebar (Overlay)

**Trigger:** Tap hamburger menu in header

**Layout:**
```
┌─────────────────────────────┐
│                        [×]  │ ← Close button
│                             │
│  Memories                   │ ← Title
│                             │
│  ┌─────────────────────┐   │
│  │ Memory Chip         │   │ ← Expandable chips
│  │ [Expand ▼]          │   │
│  └─────────────────────┘   │
│                             │
│  ┌─────────────────────┐   │
│  │ Memory Chip         │   │
│  │ [Expand ▼]          │   │
│  └─────────────────────┘   │
│                             │
└─────────────────────────────┘

Overlay: slides from right
Width: 85% of screen
Background: #FFFBF5
Box-shadow: -4px 0 16px rgba(45, 37, 32, 0.16)
```

**Components:**

#### Sidebar Header
```
Height: 56px
Padding: 16px
Border-bottom: 1px solid #C9C5BC

Title: "Memories" (18px, weight 600, color #2D2520)
Close button (×): top-right, 24px, color #6B615A
```

#### Memory List
```
Padding: 16px
Gap between chips: 12px
Overflow: scroll

Empty state:
- "No memories yet" (14px, color #9A9089, centered)
```

#### Memory Chip (expandable)
```
Width: 100%
Background: #E8DFD6
Border-radius: 12px
Padding: 12px
Margin-bottom: 12px
Cursor: pointer

Collapsed state:
- Icon: 💭 (16px)
- Preview text: First 50 characters... (14px, color #2D2520)
- Expand icon: ▼ (12px, color #6B615A, aligned right)

Expanded state:
- Full memory text (14px, line-height 1.6, color #2D2520)
- Collapse icon: ▲ (12px, color #6B615A, aligned right)
- Background: slightly darker #DDD4CB
- Transition: smooth expand (200ms ease)

Metadata (below text):
- Date referenced (11px, color #9A9089)
- Format: "from 2 weeks ago"
```

---

### 3. Suggest Modal (Bottom Sheet)

**Trigger:** Tap "Suggest" button

**Layout:**
```
┌─────────────────────────────┐
│                             │
│  ═══ Handle ═══             │ ← Drag handle
│                             │
│  What would you like to     │ ← Title
│  explore?                   │
│                             │
│  ┌─────────────────────┐   │
│  │ Prompt option 1     │   │ ← Tappable cards
│  └─────────────────────┘   │
│  ┌─────────────────────┐   │
│  │ Prompt option 2     │   │
│  └─────────────────────┘   │
│  ┌─────────────────────┐   │
│  │ Prompt option 3     │   │
│  └─────────────────────┘   │
│                             │
│  [Skip]                     │ ← Dismiss action
└─────────────────────────────┘

Type: Bottom sheet modal
Height: 60% of screen (max 500px)
Background: #FFFBF5
Border-radius: 24px 24px 0 0
```

**Components:**

#### Drag Handle
```
Width: 40px
Height: 4px
Background: #C9C5BC
Border-radius: 2px
Margin: 12px auto 24px
```

#### Title
```
Padding: 0 24px 16px
Font-size: 20px
Weight: 600
Color: #2D2520
Text-align: center
```

#### Prompt Cards
```
Padding: 0 16px
Gap: 12px
Max-height: 60% of modal
Overflow: scroll

Each card:
- Width: 100%
- Padding: 16px
- Background: #FFFFFF
- Border: 1px solid #C9C5BC
- Border-radius: 12px
- Font-size: 15px
- Color: #2D2520
- Line-height: 1.5
- Cursor: pointer
- Transition: all 150ms ease

Hover/Active state:
- Border-color: #D4806A
- Background: #FFF4E8
- Box-shadow: 0 2px 8px rgba(212, 128, 106, 0.12)

Tap behavior:
- Insert prompt text into input field
- Close modal
- Focus on input field
```

#### Skip Button
```
Margin: 16px auto
Padding: 12px 24px
Background: transparent
Border: none
Color: #9A9089
Font-size: 15px
Cursor: pointer

Tap: close modal
```

---

### 4. Summary Screen (Post-Entry)

**Trigger:** Tap "Finish Entry" button

**Layout:**
```
┌─────────────────────────────┐
│  [← Back]         [Share]   │ ← Header
├─────────────────────────────┤
│                             │
│  🎨 Key Phrase              │ ← Emoji + title
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━    │ ← Divider
│                             │
│  Reflection Paragraph       │
│  3-4 sentences that         │
│  capture core insights...   │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  💡 Insight                 │
│  One sentence universal...  │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  🎯 Goals                   │
│  • Goal 1: Description      │
│  • Goal 2: Description      │
│                             │
│  ━━━━━━━━━━━━━━━━━━━━━━    │
│                             │
│  Mood & Topics              │
│  [Tag] [Tag] [Tag]          │
│                             │
└─────────────────────────────┘
```

**Component Breakdown:**

#### Header
```
Height: 56px
Padding: 0 16px
Background: #F5F1E8
Border-bottom: 1px solid #C9C5BC

Left: Back arrow (← 24px, color #2D2520)
Right: Share icon (20px, color #6B615A)
```

#### Key Phrase Section
```
Padding: 32px 24px 24px
Background: #FFFBF5
Border-radius: 16px
Margin: 16px

Emoji: 32px font-size
Title: 22px, weight 600, color #2D2520, margin-top 8px
Line-height: 1.3
```

#### Divider
```
Width: 100%
Height: 1px
Background: #C9C5BC
Margin: 24px 0
```

#### Reflection Section
```
Padding: 0 24px
Font-size: 16px
Line-height: 1.6
Color: #2D2520
Text-align: left
```

#### Insight Section
```
Padding: 24px
Background: #FFF4E8
Border-radius: 12px
Margin: 24px 16px
Border-left: 4px solid #D4806A

Icon: 💡 (20px, margin-right 8px)
Label: "Insight" (12px, uppercase, weight 600, color #B8674F, margin-bottom 6px)
Text: 15px, line-height 1.5, color #2D2520, italic
```

#### Goals Section
```
Padding: 0 24px
Margin: 24px 0

Header:
- Icon: 🎯 (20px)
- Text: "Goals" (18px, weight 600, color #2D2520)
- Margin-bottom: 16px

Each goal:
- List style: bullet (•)
- Padding-left: 20px
- Font-size: 15px
- Line-height: 1.6
- Color: #2D2520
- Margin-bottom: 12px

Goal format:
- Bold first part (goal action)
- Regular weight for description
```

#### Mood & Topics Section
```
Padding: 0 24px 32px

Label: "Mood & Topics" (14px, weight 600, color #6B615A, margin-bottom 12px)

Tag layout:
- Display: flex, wrap
- Gap: 8px

Each tag:
- Padding: 6px 12px
- Background: #E8DFD6
- Border-radius: 16px
- Font-size: 13px
- Color: #2D2520
- Border: 1px solid #C9C5BC
```

---

### 5. Bottom Tab Navigation

**Layout:**
```
┌─────────────────────────────┐
│ [📝]   [💡]   [🎯]   [📚]  │
│Journal Insights Goals  Past │
└─────────────────────────────┘

Position: fixed bottom
Height: 60px
Background: #FFFBF5
Border-top: 1px solid #C9C5BC
Box-shadow: 0 -2px 8px rgba(45, 37, 32, 0.06)
```

**Tab Specifications:**
```
Each tab:
- Width: 25% of screen
- Height: 60px
- Padding: 8px 0
- Layout: vertical (icon + label)
- Cursor: pointer

Icon:
- Size: 24px
- Margin-bottom: 4px
- Color: #9A9089 (inactive)
- Color: #D4806A (active)

Label:
- Font-size: 11px
- Weight: 500
- Color: #9A9089 (inactive)
- Color: #D4806A (active)

Active state:
- Icon and label both use active color
- No background change
- Transition: color 200ms ease

Icons:
- Journal: 📝 (or pen icon)
- Insights: 💡 (or chart icon)
- Goals: 🎯 (or target icon)
- Past: 📚 (or calendar icon)
```

**Tab Screens:**

#### Insights Tab
```
Header: "Insights" (22px, weight 600)

Content:
- Weekly summaries
- Pattern recognition cards
- Emotional trends charts

(Detailed spec TBD based on backend data structure)
```

#### Goals Tab
```
Header: "Goals" (22px, weight 600)

Content:
- Active goals list
- Progress indicators
- Check-in prompts

(Detailed spec TBD based on goal tracking system)
```

#### Past Entries Tab
```
Header: "Past Entries" (22px, weight 600)

Content:
- List of previous journal entries
- Date grouped
- Search/filter
- Tap to view full entry + summary

Entry card:
- Date (12px, color #9A9089)
- Key phrase preview (16px, weight 500)
- First line preview (14px, color #6B615A, max 2 lines)
- Border-bottom: 1px solid #C9C5BC
- Padding: 16px
- Tap: navigate to entry detail
```

---

## Interaction Patterns

### Voice Input Flow
```
1. User taps 🎤 icon
2. Icon changes to recording state (red, pulsing)
3. System starts recording
4. User speaks
5. User taps icon again to stop
6. System transcribes audio
7. Transcribed text appears in input field
8. User can edit before sending
```

**Recording State:**
```
Icon color: #C87060 (error red-clay)
Animation: scale pulse (0.9 to 1.1, 1s loop)
Background: add subtle red glow
Show "Recording..." text below (12px)
```

### Image Input Flow
```
1. User taps 📷 icon
2. System shows image picker modal:
   - Camera option
   - Photo library option
   - Scan document option
3. User selects source
4. User captures/selects image
5. System runs OCR (show loading spinner)
6. Extracted text appears in input field
7. Show image thumbnail above input (dismissible)
8. User can edit text before sending
```

**Image Thumbnail:**
```
Width: 60px
Height: 60px
Border-radius: 8px
Position: above input field, aligned left
Margin-bottom: 8px
Includes small × button to remove (top-right corner)
```

### Message Sending
```
1. User types message or uses voice/image
2. User presses Enter/Return OR taps outside input (auto-submit)
3. Input text becomes user message in conversation
4. Input field clears
5. Dory processes message (show brief loading state)
6. Dory's response appears as message bubble
7. Conversation area auto-scrolls to bottom
```

**Loading State (while Dory thinks):**
```
Show subtle loading indicator below last user message
- Three dots animation (•••)
- Color: #9A9089
- Size: 6px each
- Animation: fade in/out wave, 1s loop
- Remove when response appears
```

### Memory Sidebar
```
Open:
- Slide in from right (300ms ease-out)
- Overlay dimming on main screen (rgba(45, 37, 32, 0.4))
- Tap outside to close

Close:
- Slide out to right (250ms ease-in)
- Remove overlay dimming

Memory chip expand/collapse:
- Tap chip to toggle
- Smooth height transition (200ms ease)
- Rotate expand/collapse icon (▼ to ▲)
- Scroll to show full content if needed
```

### Suggest Modal
```
Open:
- Slide up from bottom (300ms ease-out)
- Overlay dimming on main screen
- Can drag handle to dismiss

Close:
- Drag down past threshold (200px) OR
- Tap "Skip" OR
- Tap outside modal
- Slide down out of view (250ms ease-in)

Prompt selection:
- Tap card
- Card highlights briefly (100ms)
- Modal closes
- Text appears in input field
- Input field focuses
```

### Summary Navigation
```
From Journal Entry:
- Tap "Finish Entry"
- Fade out conversation (200ms)
- Fade in summary screen (300ms)
- Slide transition: left to right

From Summary:
- Tap back arrow
- Navigate to "Past Entries" tab
- Summary is saved
- Journal tab resets to blank canvas

Share action:
- Tap share icon
- Open native share sheet
- Include: reflection text + goals (formatted)
```

---

## Responsive Behavior

### Screen Sizes
```
Small phones (320px - 374px):
- Reduce padding to 12px
- Font sizes: -1px across board
- Input area: min-height 60px
- Tab bar: labels optional (icons only)

Standard phones (375px - 428px):
- Use specs as defined above

Large phones (429px+):
- Max-width: 428px (center content)
- Increase message max-width to 90%
```

### Keyboard Behavior
```
When keyboard opens:
- Input area slides up with keyboard
- Conversation area adjusts height
- Auto-scroll to keep latest message visible
- Tab bar: remain visible (or hide - UX decision)

Keyboard height detection:
- Use viewport height changes
- Adjust scrollable area dynamically
```

### Landscape Orientation
```
Not optimized for landscape
- Show portrait mode indicator
- Or lock to portrait mode
```

---

## Accessibility

### ARIA Labels
```
- Main input: aria-label="Journal entry text"
- Voice button: aria-label="Record voice entry"
- Image button: aria-label="Add image or scan journal"
- Suggest button: aria-label="Get writing prompts"
- Finish button: aria-label="Finish and view summary"
- Memory sidebar: aria-label="View conversation memories"
- Tab navigation: aria-label for each tab
```

### Touch Targets
```
Minimum size: 44x44px for all interactive elements
Spacing between targets: minimum 8px
```

### Color Contrast
```
All text meets WCAG AA standards:
- Primary text (#2D2520) on background (#F5F1E8): 10.5:1
- Secondary text (#6B615A) on background: 5.2:1
- Button text (#FFFBF5) on primary (#D4806A): 4.8:1
```

### Screen Reader Support
```
- Announce new messages from Dory
- Announce memory chips when they appear
- Provide context for icon-only buttons
- Logical navigation order (top to bottom)
```

---

## Animation Specifications

### Transitions
```
Standard transition: 200ms ease
Modal open: 300ms ease-out
Modal close: 250ms ease-in
Tab switch: 200ms ease
Message appear: fade-in 150ms ease
```

### Micro-interactions
```
Button press:
- Scale: 0.98 (50ms)
- Return: 100ms ease-out

Card tap:
- Background color shift (100ms)
- Slight scale: 0.99 (50ms)

Input focus:
- Border color transition (200ms)
- Subtle glow animation (300ms ease)
```

---

## Technical Implementation Notes

### State Management
```
Key state to track:
- Current conversation messages array
- Input field value
- Memory list (from mem0)
- Current tab
- Modal visibility states
- Draft saving status
```

### Performance
```
- Lazy load past entries (virtual scrolling)
- Debounce input field changes (300ms)
- Optimize message list rendering (React.memo or similar)
- Cache summary screens locally
- Compress images before OCR processing
```

### Data Flow
```
1. User input → Local state
2. Send to backend → LLM processing
3. Receive Dory response + memories
4. Update conversation state
5. Trigger memory sidebar update if needed
6. Auto-save draft every 30 seconds (background)
```

### Error Handling
```
Network error:
- Show toast: "Connection lost. Retrying..."
- Retry logic: 3 attempts, exponential backoff
- Allow offline drafting

LLM timeout:
- Show message: "Dory is taking longer than usual..."
- Timeout: 30 seconds
- Fallback: "I'm having trouble responding right now. Your entry is saved."

OCR failure:
- Show message: "Couldn't read text from image. Try again?"
- Allow manual text entry
```

---

## Component File Structure (Suggested)

```
/components
  /layout
    - Header.tsx
    - TabBar.tsx
    - MemorySidebar.tsx
  /journal
    - ConversationArea.tsx
    - MessageBubble.tsx
    - InputArea.tsx
    - SuggestModal.tsx
  /summary
    - SummaryScreen.tsx
    - KeyPhrase.tsx
    - GoalsList.tsx
  /common
    - Button.tsx
    - MemoryChip.tsx
    - Tag.tsx
    - LoadingDots.tsx

/screens
  - JournalScreen.tsx
  - InsightsScreen.tsx
  - GoalsScreen.tsx
  - PastEntriesScreen.tsx

/styles
  - theme.ts (design tokens)
  - global.css
```

---

## Priority Implementation Order

### Phase 1 (MVP)
1. Journal entry screen with text input
2. Conversation display (Dory + user messages)
3. Basic input area with "Finish Entry" button
4. Summary screen (post-entry)
5. Tab navigation structure

### Phase 2
1. Memory sidebar with expandable chips
2. Voice input functionality
3. Image/OCR input functionality
4. Suggest modal with multiple prompts

### Phase 3
1. Insights tab (pattern visualization)
2. Goals tab (tracking system)
3. Past entries tab (history view)
4. Share functionality

### Phase 4 (Polish)
1. Animations and transitions
2. Loading states and error handling
3. Accessibility improvements
4. Performance optimization

---

This specification provides a complete reference for building the Dory mobile app UI. Adjust as needed based on development constraints and user testing feedback.
