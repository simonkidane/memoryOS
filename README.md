# MemoryOS

**Your brain isn't broken. Your study tools are.**

MLT20 Buildathon project by Vivi, Chrislian, Memphis and Simon

AI-powered study tool for Gen Z students struggling with ADHD, brain fog, and information overload. Transform boring study materials into TikTok-style cards, panic mode cram sheets, and AI-powered learning.

## Features

- **Mood Check**: Adapts content to your mental state (Locked In, Brain Fog, ADHD Spiral, Panic Mode)
- **TikTokify**: Transforms dense textbooks into swipeable learning cards with hooks and emoji
- **Panic Mode**: Instant cram sheets with high-yield concepts, likely questions, and mnemonics
- **Simplify**: Breaks down complex material into simple, clear explanations
- **Quiz Me**: Practice questions with instant feedback
- **AI Tutor**: Chat with an AI that knows your notes and adapts to your vibe

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom purple gradient design system
- **AI**: OpenAI GPT-4o
- **TypeScript**: Full type safety
- **State Management**: React Context API

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd memoryOS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.local.example` to `.env.local`
   - Add your OpenAI API key from https://platform.openai.com/api-keys
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local and add your API key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open http://localhost:3000**

## Demo Flow

1. **Landing Page** → Click "Start Studying"
2. **Mood Check** → Select your vibe (e.g., "Brain Fog")
3. **Upload** → Paste notes or upload PDF
4. **Results** → Switch between TikTokify, Panic Mode, Simplify, Quiz
5. **AI Tutor** → Chat for deeper understanding

## Sample Content

Try with this photosynthesis example:

```
Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce oxygen and energy in the form of sugar (glucose). This process occurs primarily in the chloroplasts of plant cells, specifically in the chlorophyll molecules.

The process can be divided into two stages:

1. Light-dependent reactions: These occur in the thylakoid membranes. Sunlight is absorbed by chlorophyll, which splits water molecules (H2O) into hydrogen and oxygen. The oxygen is released as a byproduct, while the hydrogen is used to create ATP and NADPH.

2. Light-independent reactions (Calvin Cycle): These occur in the stroma. The ATP and NADPH from the light-dependent reactions are used to convert carbon dioxide (CO2) into glucose. This process doesn't require light but depends on the products of the light-dependent reactions.
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Add environment variable: `OPENAI_API_KEY`
4. Deploy

## Project Structure

```
app/
├── page.tsx                    # Landing page
├── mood-check/page.tsx        # Mood selection
├── upload/page.tsx            # Upload content
├── results/page.tsx           # Transformations
├── chat/page.tsx              # AI tutor
└── api/
    ├── transform/route.ts     # AI transformation
    ├── process-upload/route.ts # PDF processing
    └── chat/route.ts          # Chat API

components/
├── brain-mascot.tsx           # Animated brain
├── tiktok-card.tsx            # Swipeable cards
├── panic-sheet.tsx            # Cram sheet
└── quiz-interface.tsx         # Quiz UI

lib/
├── openai.ts                  # OpenAI config
├── prompts.ts                 # AI prompts
└── utils.ts                   # Utilities

contexts/
└── study-session-context.tsx  # Global state
```

## License

MIT

## Built For

MLT20 AI Buildathon - Learning, Training & Personalized Coaching Category
