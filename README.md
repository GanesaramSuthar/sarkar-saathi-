# Sarkar Saathi AI (सरकार साथी AI)

> **"Har Yojana Ki Sahi Jaankari, Aapki Apni Bhasha Mein."**  
> *"हर योजना की सही जानकारी, आपकी अपनी भाषा में।"*

A trustworthy, accessible, voice-first public service discovery and eligibility platform designed for Indian citizens, rural families, and elderly beneficiaries. Inspired by the authentic Indian government service application UX (Haqdarshak) and elevated into a modern, national-level AI hackathon solution.

---

## 🏛️ Key Design Highlights & User Experience

- **Golden Header & High-Contrast Design System**:
  - Primary: Government-inspired golden yellow (`#F5B91B`)
  - Secondary: Deep navy blue (`#172554`)
  - Background: Off-white (`#FAFAF7`)
  - Typography: Poppins & Inter with Noto Sans Devanagari support
  - Designed for elderly, rural, and low-literacy citizens with large touch targets (≥48px), large font sizes, and high contrast.
- **Bilingual Interface (हिन्दी / English)**:
  - Instant one-click toggle across every screen, button, card, and audio prompt.
  - Multi-level text size adjuster (`A`, `A+`, `A++`) for accessibility.
- **AI Voice Assistant ("बोलता साथी")**:
  - Welcoming voice-first conversational interface with animated soundwaves.
  - Web Speech API integration for direct speech recognition in Hindi (`hi-IN`) and Indian English (`en-IN`).
  - Text-to-Speech audio readout for every scheme, benefit, and AI answer.
  - Natural language intent matching that recommends matching schemes with one-click cards.
- **Algorithmic 3-Category Eligibility Calculator**:
  - Step-by-step wizard (Personal Profile ➔ Occupation & Income ➔ Assets & Statutory Checks).
  - Clear categorization into:
    - 🟢 **GREEN**: Potentially Eligible (संभावित पात्र) with rule rationale.
    - 🟡 **YELLOW**: More Information Required (अतिरिक्त जानकारी चाहिए) specifying missing verifications.
    - 🔴 **RED**: Appears Ineligible Based on Rules (शर्तें पूरी नहीं होतीं) with statutory exclusions.
  - Transparent public disclaimer: Never pretends to grant government approvals.
- **Interactive Scheme Document Checklist**:
  - Scheme-specific paperwork tracker with "Available" vs "Missing" toggles.
  - Live progress bar (e.g. 80% documents ready).
  - Practical guidance on where to obtain missing certificates (DigiLocker, CSC center, Tehsil).
  - Print-friendly layout for rural CSC visits.
- **Authentic Application Guidance**:
  - Zero fake submissions or fraudulent forms.
  - Direct, verified links to official government portals (`pmkisan.gov.in`, `beneficiary.nha.gov.in`, `pmayg.nic.in`, `mudra.org.in`, etc.) and the National CSC Locator.

---

## 📱 Screen-by-Screen Reference Alignment

| Reference Screen | Screen in Sarkar Saathi AI | Key Features |
|---|---|---|
| **Phone 1 (Home)** | `HomePage.jsx` | Golden yellow header, Ashoka motif logo, "Namaste! Welcome", 4 large rectangular action buttons (`Browse Schemes`, `Check Eligibility`, `Ask AI Assistant` with mic, `My Saved Schemes`), 2-column "Explore by Category" grid, national helplines callout. |
| **Phone 2 (Browse)** | `BrowseSchemesPage.jsx` | Back button, search bar with integrated Voice Search mic, category chips, Central/State filters, state dropdown, scheme cards with benefit highlight boxes, popularity stars, and bookmarks. |
| **Phone 3 (Details)** | `SchemeDetailsPage.jsx` | Scheme banner graphic, ministry, verified date, popularity rating, "Show Video" modal, 4 dedicated tabs (`Overview`, `Eligibility`, `Documents`, `Process`), sticky bottom buttons (`Check My Eligibility` & `Start Application Guidance`). |
| **Core Innovation** | `AiVoiceAssistantPage.jsx` | AI avatar, large central mic with pulsating waves, real-time speech transcription, audio speaker playback, quick rural prompt pills, scheme recommendation cards. |
| **Eligibility Wizard**| `EligibilityCheckerPage.jsx` | 3-step wizard with Green/Yellow/Red categorisation and transparent rule rationale. |
| **Locker & Papers** | `DocumentChecklistPage.jsx` | Scheme-specific checklist with progress bar, DigiLocker linkage, and CSC print mode. |
| **Personal Space** | `SavedSchemesPage.jsx` | Bookmarked schemes, past eligibility assessments history, document preparation tracking. |
| **Citizen Profile** | `ProfilePage.jsx` | User preferences, text sizing, language selection, and complete Emergency Helplines Directory (Kisan 1551, Health 14555, Cyber 1930, etc.). |

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS, React Router v6, Lucide React Icons.
- **Backend**: Node.js, Express.js, MongoDB / Mongoose, CORS, Dotenv.
- **Voice & AI Architecture (Wispr × Scaler Hackathon Round 2)**:
  - **Wispr Flow Voice Interface API** (Primary Provider): Native 16kHz mono 16-bit WAV audio streaming to `https://platform-api.wisprflow.ai/api/v1/dash/api`.
  - **Configurable Provider System**: `VOICE_PROVIDER=wispr` | `openai_whisper` | `web_speech`.
  - **Automatic Fallback Chain**: Wispr Flow ➔ OpenAI Whisper ➔ Browser Web Speech API ➔ Manual Text Input.
  - **Voice Interaction Workflow**: Click Mic ➔ Speak (with live animated waveform & timer) ➔ Transcribe ➔ Review & Edit text in editable box ➔ Send ➔ AI Assistant responds with scheme cards and spoken audio.
  - **Multilingual Support**: Hindi (`hi-IN`), Indian English (`en-IN`), and Hinglish preservation.
  - **Web Speech Synthesis**: Audio read-aloud for all citizen queries and scheme benefits.

---

## 🚀 Running the Project

### 1. Run Frontend Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build Production Bundle
```bash
npm run build
```

### 3. Run Node/Express Backend Server
```bash
npm run server
```
The server will start on [http://localhost:5001](http://localhost:5001) with active endpoints:
- `GET /api/voice/status` (Voice provider configuration & health)
- `POST /api/voice/transcribe` (Audio transcription with Wispr Flow / Whisper / Web Speech fallback)
- `GET /api/schemes` (Verified schemes dataset)
- `POST /api/ai/ask` (Conversational citizen query resolver)
- `POST /api/eligibility/check` (Algorithmic 3-category eligibility evaluator)

---

## 🎙️ Wispr Flow Voice Integration (Hackathon Round 2)

### Setup & Credentials
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Configure your Wispr Flow API key in `.env`:
   ```env
   VOICE_PROVIDER=wispr
   WISPR_API_KEY=your_actual_wispr_flow_api_key_here
   WISPR_API_URL=https://platform-api.wisprflow.ai/api/v1/dash/api
   ```
   *(Get your API key at [platform.wisprflow.ai](https://platform.wisprflow.ai).)*

3. If the Wispr API key is pending approval or empty, Sarkar Saathi AI **automatically activates the zero-latency Browser Web Speech API fallback**, ensuring 100% uninterrupted voice interaction for judges and hackathon evaluation.

### Testing the Voice Workflow
1. Navigate to the **AI Assistant** screen (`/assistant`).
2. Verify the Voice Engine badge displays **"Wispr Flow"** (or **"Wispr (Web Speech Fallback)"**).
3. Select your language: **हिन्दी** or **English**.
4. Click the central **Microphone Button** and speak:
   - Example (Hindi): *"Main ek kisaan hoon, mujhe kheti ke liye sarkari yojana chahiye."*
   - Example (English): *"I need health insurance and hospital treatment support."*
5. Notice the **live animated audio waveform bars** and real-time recording timer.
6. Click **Stop** to conclude speech.
7. The transcribed text appears in the **Editable Speech Review Box**.
8. You can:
   - **Edit** any word or phrasing directly in the input box.
   - Click **"दोबारा बोलें / Retry"** to record again.
   - Click **"हटाएं / Clear"** to discard.
   - Click **"प्रश्न पूछें / Send to AI"** to send the verified query to the AI assistant.
9. Sarkar Saathi AI responds with personalized guidance, scheme recommendation cards, and text-to-speech audio readout.

---

## 📋 Verified Schemes Included in Dataset

1. **PM-KISAN** (Pradhan Mantri Kisan Samman Nidhi) - ₹6,000/yr direct income support
2. **Ayushman Bharat PM-JAY** - ₹5 Lakh free cashless hospital treatment (including 70+ Senior Citizens)
3. **Atal Pension Yojana (APY)** - ₹1,000 - ₹5,000 guaranteed lifetime monthly pension
4. **PM Awas Yojana - Gramin (PMAY-G)** - ₹1.20L to ₹1.30L pucca house grant + 90 days MGNREGA wages
5. **PM Vishwakarma Scheme** - ₹15,000 toolkit voucher + ₹500/day training stipend + 5% credit
6. **Sukanya Samriddhi Yojana (SSY)** - 8.2% guaranteed interest rate for girl child savings
7. **PM MUDRA Yojana** - Collateral-free business loans up to ₹10L to ₹20L
8. **PM SVANidhi** - Working capital micro-loans up to ₹50,000 for street vendors with 7% interest subsidy
9. **PM Surya Ghar: Muft Bijli Yojana** - Up to ₹78,000 rooftop solar subsidy + 300 units free power
10. **Post-Matric Scholarship (SC/ST/OBC)** - 100% course tuition reimbursement + maintenance allowance
11. **Mukhyamantri Ladli Behna Yojana (MP)** - ₹1,250/month direct cash assistance for women
