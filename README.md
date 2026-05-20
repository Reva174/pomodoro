# Aesthetic Pomodoro ✨

> **Focus Without Pressure. Productivity With Style.**

A **minimal, moody Pomodoro timer** designed for calm focus sessions. Inspired by vintage, gothic, and Gen-Z aesthetics, this app prioritizes **atmosphere over pressure**. No streaks, no noise, just a quiet timer with beautiful visuals.

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![No Stress](https://img.shields.io/badge/Vibes-Calming-purple?style=flat-square)

---

## 🌙 Why Aesthetic Pomodoro?

Traditional productivity apps are:
- ⚡ **Too intense** - Aggressive notifications and streaks
- 📊 **Too data-heavy** - Complicated dashboards
- 🎯 **Too stressful** - Gamification creates pressure
- 🔔 **Too loud** - Annoying sounds and alerts

**Aesthetic Pomodoro** reimagines productivity:
- 🎨 **Beautiful design** - Enjoy the interface
- 😌 **Calm vibes** - Reduce stress, not add it
- 🌙 **Dark aesthetic** - Easy on the eyes
- ✨ **Vintage-gothic feel** - Timeless elegance
- 🤐 **No notifications** - Just subtle indicators
- 📚 **For studying** - Perfect for reading, coding, creative work

---

## ✨ Features

### 🎨 Beautiful Aesthetics
- **Dark Theme** - Carefully crafted dark palette
- **Vintage Vibes** - Classic aesthetic with modern polish
- **Gothic Accents** - Elegant, moody design elements
- **Gen-Z Appeal** - Contemporary yet timeless
- **Smooth Animations** - Delightful micro-interactions
- **Minimal Interface** - Only what you need

### ⏱️ Pomodoro Functionality
- **Customizable Timers**
  - Default 25-min focus sessions
  - Default 5-min short breaks
  - 15-min long breaks
  - Adjust any time duration
  - Custom timer presets

- **Session Tracking**
  - Current session number
  - Sessions completed today
  - Total focus time
  - Break time taken

- **Timer Controls**
  - Start/Pause/Resume
  - Reset/Clear timer
  - Quick skip option
  - Manual time adjustment

### 🎯 Focus Features
- **Fullscreen Mode** - Distraction-free focus
- **Do Not Disturb** - Browser notifications muted
- **Focus Counter** - Track completed pomodoros
- **Session History** - See today's progress
- **Audio Toggle** - Optional sound effects
- **Light Notifications** - Gentle indicators

### 💾 Data Persistence
- **Local Storage** - Data saved to your browser
- **Session Stats** - Track daily productivity
- **History** - See focus patterns
- **No Cloud Needed** - Your data stays local

### 🎨 Customization
- **Color Themes**
  - Dark (default)
  - Darker
  - Midnight black
  - Custom colors

- **Font Selection**
  - Modern sans-serif (default)
  - Elegant serif
  - Monospace coding
  - Custom fonts

- **Timer Presets**
  - Save your favorite durations
  - Quick access buttons
  - Personalized workflow

---

## 🛠️ Tech Stack

### Frontend
- **React.js** - Component-based UI
- **React Hooks** - State management (useState, useEffect, useContext)
- **CSS3** - Custom styling with variables
- **CSS Animations** - Smooth transitions

### Build & Tooling
- **Vite** - Lightning-fast dev server
- **npm** - Package management

### Storage
- **Browser LocalStorage** - Persistent data storage
- **No Backend** - Runs entirely in your browser

### Styling Approach
- **CSS Modules** - Scoped styling
- **CSS Variables** - Theme customization
- **Responsive Design** - Mobile-friendly

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Modern web browser

### Installation

```bash
# Clone the repository
git clone https://github.com/Reva174/pomodoro.git
cd pomodoro

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Quick Start

```bash
# Start dev server (opens at http://localhost:5173)
npm run dev

# Visit in your browser and start focusing!
```

---

## 📖 How to Use

### Getting Started

1. **Open the App**
   - Launch in browser
   - App loads with default Pomodoro timer (25 min)

2. **Set Your Times** (Optional)
   - Click settings icon
   - Adjust focus time (default: 25 min)
   - Adjust break time (default: 5 min)
   - Save preferences

3. **Start Session**
   - Click "Start" or press spacebar
   - Focus on your work
   - Timer counts down silently

4. **Break Time**
   - Timer ends, break begins
   - Take a short break
   - Return when timer ends

### Timer Controls

```
┌─────────────────────────┐
│     24:53                │  ← Time remaining
│                         │
│  [Start] [Reset]       │  ← Controls
│                         │
│  Focus Session #3      │  ← Current session
└─────────────────────────┘
```

**Keyboard Shortcuts**
- `Space` - Start/Pause
- `R` - Reset
- `S` - Settings
- `F` - Fullscreen
- `+` - Add 1 minute
- `-` - Remove 1 minute

### Daily Workflow

```
Morning Session
  Focus (25 min) → Break (5 min)
  Focus (25 min) → Break (5 min)
  Focus (25 min) → Long Break (15 min)

Afternoon Session
  Focus (25 min) → Break (5 min)
  ...

Evening Session
  Flexible sessions as needed
```

---

## 🎨 Design Philosophy

### Why Aesthetics Matter
- **Beautiful UI enhances focus** - You enjoy using it
- **Minimal design reduces distractions** - Only essentials
- **Calming colors reduce stress** - Productivity without pressure
- **Smooth animations feel good** - Delightful interactions
- **Dark theme reduces eye strain** - Comfortable for long sessions

### Design Principles
1. **Minimalism** - Remove unnecessary elements
2. **Consistency** - Cohesive visual language
3. **Accessibility** - Works for everyone
4. **Performance** - Fast and smooth
5. **Delight** - Small joys matter

---

## 🎯 Color Palette

### Dark Theme (Default)
```
Background:    #0f0f0f (Deep Black)
Text:          #e8e8e8 (Off-white)
Accent:        #7c3aed (Purple)
Focus Bar:     #a78bfa (Light Purple)
Break Bar:     #60a5fa (Blue)
Long Break:    #34d399 (Teal)
```

### Gothic Accents
```
Primary:       #2d1b4e (Dark Purple)
Secondary:     #1a1a2e (Dark Blue)
Highlight:     #c084fc (Vibrant Purple)
Subtle:        #404040 (Dark Gray)
```

---

## 📂 Project Structure

```
pomodoro/
├── src/
│   ├── components/
│   │   ├── Timer.jsx
│   │   ├── Controls.jsx
│   │   ├── Settings.jsx
│   │   ├── Stats.jsx
│   │   ├── History.jsx
│   │   └── ThemeSelector.jsx
│   ├── hooks/
│   │   ├── useTimer.js
│   │   ├── useLocalStorage.js
│   │   └── useSettings.js
│   ├── styles/
│   │   ├── main.css
│   │   ├── timer.css
│   │   ├── animations.css
│   │   ├── theme.css
│   │   └── responsive.css
│   ├── utils/
│   │   ├── storage.js
│   │   └── helpers.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## ⏰ Pomodoro Technique Explained

### What is Pomodoro?
The Pomodoro Technique is a time management method using a timer to break work into focused intervals:

1. **Choose Task** (planning)
2. **Set Timer** (25 minutes)
3. **Focus** (no distractions)
4. **Break** (5 minutes)
5. **Repeat** (4 times per cycle)
6. **Long Break** (15 minutes after 4 cycles)

### Benefits
- ✅ Improved focus and concentration
- ✅ Reduced procrastination
- ✅ Better time awareness
- ✅ Regular breaks improve productivity
- ✅ Less burnout from overwork
- ✅ Works for any task type

### Cycle Example
```
Session 1: Focus (25min) → Break (5min)  ✓
Session 2: Focus (25min) → Break (5min)  ✓
Session 3: Focus (25min) → Break (5min)  ✓
Session 4: Focus (25min) → Long Break (15min)  ✓

Total: 100 minutes work, 30 minutes break
```

---

## 📊 Session Statistics

### Daily Stats
- Total sessions completed
- Total focus time
- Total break time
- Average session length
- Sessions today

### Weekly Stats
- Total productive hours
- Days you used the app
- Consistency score
- Peak productivity time

### Insights
- Your most productive time
- Average sessions per day
- Total focus time
- Longest focus streak

---

## 🔌 Local Storage Schema

### Stored Data
```javascript
{
  settings: {
    focusTime: 25,
    breakTime: 5,
    longBreakTime: 15,
    autoStart: false,
    soundEnabled: true,
    theme: 'dark'
  },
  sessions: [
    {
      date: "2026-05-20",
      sessions: 4,
      totalFocusTime: 100,
      totalBreakTime: 30,
      completedAt: "2026-05-20T18:30:00Z"
    }
  ],
  history: [
    {
      date: "2026-05-20",
      focusMinutes: 25,
      breakMinutes: 5,
      timestamp: "2026-05-20T09:30:00Z"
    }
  ]
}
```

---

## 🎯 Use Cases

### 📚 For Students
- Study in focused 25-min blocks
- Brief breaks between subjects
- Track study sessions
- Better exam preparation

### 💻 For Programmers
- Deep work on code
- Reduced context switching
- Regular eye breaks
- Prevents burnout

### ✍️ For Writers
- Focused writing sessions
- Combat writer's block
- Regular thinking breaks
- Maintain momentum

### 🎨 For Creatives
- Uninterrupted creative flow
- Regular inspiration breaks
- Track creative output
- Maintain consistency

### 📞 For Remote Workers
- Structure your day
- Visible break times
- Respect boundaries
- Avoid overwork

---

## 🔮 Roadmap

### Planned Features
- [ ] **Notifications**
  - Desktop notifications (optional)
  - Sound alerts (customizable)
  - Vibration alerts (mobile)

- [ ] **Analytics**
  - Weekly statistics
  - Monthly statistics
  - Productivity charts
  - Best time of day analysis

- [ ] **Tasks Integration**
  - Add tasks to sessions
  - Task completion tracking
  - Task history
  - Task statistics

- [ ] **Social Features**
  - Share stats (no data collected)
  - Motivation quotes
  - Community challenges
  - Leaderboard (local)

- [ ] **Advanced Features**
  - Custom session types
  - Different focus/break ratios
  - Task categories
  - Export statistics
  - Cloud sync (optional)

- [ ] **Mobile App**
  - React Native app
  - Offline support
  - Lock screen widget
  - Quick launch

---

## 💡 Tips for Best Results

### 🎯 Pomodoro Best Practices
1. **Remove Distractions** - Phone on silent, close tabs
2. **Set Clear Goal** - Know what to work on
3. **Actually Take Breaks** - Step away from screen
4. **Hydrate** - Drink water during breaks
5. **No Multitasking** - Full focus during pomodoro
6. **Track Sessions** - Monitor your progress
7. **Adjust Timing** - 25 min not working? Try 30.

### 🚫 What NOT to Do
- Don't skip breaks
- Don't check phone during sessions
- Don't do multiple tasks
- Don't ignore the timer
- Don't work too many sessions (take long break)

### 📈 Optimization Tips
- Start with default 25/5 (classic)
- If too short, try 30/5 (for deep work)
- If too long, try 20/5 (for ADHD)
- Track what works best for you
- Adjust based on task difficulty

---

## 🎨 Customization Guide

### Theme Settings

**Dark Mode (Default)**
```css
--bg-primary: #0f0f0f;
--text-primary: #e8e8e8;
--accent: #7c3aed;
```

**Custom Theme**
```css
--bg-primary: your-color;
--text-primary: your-color;
--accent: your-color;
```

### Timer Customization

**Aggressive Focus**
- Focus: 45 min
- Break: 5 min
- Long break: 20 min

**Flexible Work**
- Focus: 20 min
- Break: 5 min
- Long break: 10 min

**Deep Work**
- Focus: 50 min
- Break: 10 min
- Long break: 30 min

---

## 🤝 Contributing

Want to improve the app?

```bash
# Fork and clone
git clone https://github.com/YOUR_USERNAME/pomodoro.git

# Create feature branch
git checkout -b feature/your-feature

# Make changes
git commit -m "Add feature"

# Push and open PR
git push origin feature/your-feature
```

---

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## ⚙️ Performance

- **Load Time** - < 1 second
- **Timer Accuracy** - ±1 second
- **Memory Usage** - < 20MB
- **No Server** - Runs entirely client-side
- **Offline Ready** - Works without internet

---

## 🐛 Troubleshooting

### Timer isn't working
- Refresh the page
- Clear browser cache
- Check browser console for errors

### Data not saving
- Check if LocalStorage is enabled
- Try a different browser
- Check storage quota

### Audio not playing
- Unmute browser
- Check audio permissions
- Refresh page

---

## 📝 License

This project is open source under the MIT License.

---

## 💝 Thank You!

Thanks for using Aesthetic Pomodoro! Your feedback helps improve the app.

---

<div align="center">

**Focus Without Pressure. Productivity With Style.**

[View Project](https://github.com/Reva174/pomodoro) | [Report Issue](https://github.com/Reva174/pomodoro/issues)

*Time to focus. No pressure. No stress. Just vibes.* 🌙✨

</div>
