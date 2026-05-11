# MemoryOS - Deployment Guide

## 🚀 Quick Deploy to Vercel (5 minutes)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git add .
git commit -m "Complete MemoryOS MVP implementation"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/memoryos.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: .next
5. Add Environment Variables:
   - Key: `OPENAI_API_KEY`
   - Value: Your OpenAI API key from [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
6. Click "Deploy"

### Step 3: Wait for Build (~2 minutes)

Vercel will automatically:
- Install dependencies
- Build the app
- Deploy to a unique URL

### Step 4: Test Your Deployment

1. Click the deployment URL (e.g., `memoryos.vercel.app`)
2. Run through the demo flow:
   - Click "Start Studying"
   - Select "Brain Fog" mood
   - Paste sample content (photosynthesis example)
   - Try TikTokify mode
   - Switch to Panic Mode
   - Open AI Tutor chat

## 🔑 Getting Your OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign in or create an account
3. Navigate to API Keys section
4. Click "Create new secret key"
5. Copy the key (starts with `sk-`)
6. Add $5-10 credit to your account for the hackathon

**Cost Estimate**:
- Each transformation: ~$0.02-0.05
- Chat messages: ~$0.01-0.02
- 100 demo runs: ~$3-5

## 🎯 Demo Preparation

### Before the Pitch:

1. **Test the Live URL**
   ```bash
   # Open in browser and test all features
   open https://your-app.vercel.app
   ```

2. **Prepare Sample Content**
   - Photosynthesis (already in app)
   - Psychology concept (e.g., cognitive dissonance)
   - History event (e.g., French Revolution)

3. **Screenshot Key Screens**
   - Landing page
   - Mood check
   - TikTok cards
   - Panic mode sheet
   - AI chat

4. **Practice Demo Flow** (aim for 2 minutes)
   - Have the URL bookmarked
   - Know which mood to select
   - Have content ready to paste
   - Practice switching modes smoothly

### During the Demo:

**Pro Tips:**
- Use incognito mode (clean session)
- Have backup tab ready (in case of network issues)
- Use "Try with sample content" button if pasting fails
- Show 2-3 transformation modes max (TikTok + Panic is best combo)
- End with AI Tutor to show intelligence

## 🐛 Troubleshooting

### Build Fails on Vercel

**Issue**: "Missing environment variable"
- **Fix**: Add `OPENAI_API_KEY` in Vercel project settings → Environment Variables

**Issue**: "Module not found"
- **Fix**: Clear build cache in Vercel settings → Redeploy

### API Calls Failing

**Issue**: "401 Unauthorized"
- **Fix**: Check OpenAI API key is correct and has credits

**Issue**: "Rate limit exceeded"
- **Fix**: OpenAI free tier has limits. Add credits or wait.

### Slow Transformations

**Issue**: Taking >10 seconds
- **Fix**: This is normal for first request (cold start). Subsequent requests are faster.

### UI Not Loading Properly

**Issue**: Styles missing
- **Fix**: Clear browser cache, hard refresh (Cmd+Shift+R / Ctrl+Shift+F5)

## 📱 Mobile Demo (Backup)

If the judges want to test on mobile:
1. The app is responsive (works on mobile browsers)
2. Portrait mode recommended
3. Text input works better than file upload on mobile
4. All features functional

## 🎤 Demo Script Checklist

- [ ] Landing page loads quickly
- [ ] Mood selection is smooth
- [ ] Sample content button works
- [ ] TikTok cards are swipeable
- [ ] Panic mode is scannable
- [ ] AI chat responds contextually
- [ ] Brain mascot animates
- [ ] Purple gradients look polished

## 🏆 Pitch Deck Integration

### Key URLs to Include:

1. **Live Demo**: `https://your-app.vercel.app`
2. **GitHub Repo**: `https://github.com/YOUR_USERNAME/memoryos`
3. **Demo Video**: (Record 2-min demo as backup)

### Key Metrics to Highlight:

- **Time to Value**: < 30 seconds
- **AI Models**: GPT-4o
- **Lines of Code**: ~3,500
- **Build Time**: 12-16 hours
- **Target Users**: 20M+ US college students with ADHD/anxiety

## 🚨 Emergency Backup Plan

If live demo fails during pitch:

1. **Have screenshots ready** (in pitch deck)
2. **Have demo video recorded** (2 minutes)
3. **Explain the flow verbally** using screenshots
4. **Offer to demo after pitch** for judges

## 📊 Post-Demo Analytics

After deployment, you can track:
- Page views (Vercel Analytics)
- API usage (OpenAI Dashboard)
- Error logs (Vercel Logs)

## 🎯 Optimization (if time permits)

### Quick Wins:
1. Add Vercel Analytics (2 minutes)
2. Set up custom domain (5 minutes)
3. Add social sharing image (10 minutes)
4. Enable Vercel speed insights (2 minutes)

### Commands:
```bash
# Install Vercel Analytics
npm install @vercel/analytics

# Add to app/layout.tsx
import { Analytics } from '@vercel/analytics/react';
<Analytics />
```

## 🎬 Final Pre-Demo Checklist

**30 Minutes Before:**
- [ ] Deployment is live and tested
- [ ] OpenAI API has sufficient credits
- [ ] Demo script is memorized
- [ ] Backup plan is ready
- [ ] Screenshots are in pitch deck
- [ ] Team knows who presents what

**5 Minutes Before:**
- [ ] Open live URL in clean browser tab
- [ ] Test one full flow (30 seconds)
- [ ] Close unnecessary tabs
- [ ] Silence notifications
- [ ] Have demo URL bookmarked

## 🎉 You're Ready!

Your MemoryOS MVP is:
✅ Built and tested
✅ Deployed to Vercel
✅ Demo-ready
✅ Backed up with screenshots

**Now go win that hackathon!** 🚀

---

## Quick Reference

**Local Dev**: `npm run dev` → http://localhost:3000
**Build**: `npm run build`
**Deploy**: Push to GitHub → Auto-deploy via Vercel
**Logs**: Vercel Dashboard → Your Project → Logs

**Questions?** Check IMPLEMENTATION_SUMMARY.md for technical details.

Good luck! 🧠💜
