# 🔬 HelminthesLab

**HelminthesLab** is a high-fidelity veterinary research platform dedicated to the identification, diagnosis, and pathological analysis of helminths (parasitic worms) in livestock, specifically focused on sheep populations.

Developed as a PhD-tier academic tool, the platform bridges the gap between field clinical observation and standardized laboratory taxonomy through high-resolution data visualization and diagnostic matrices.

## 🚀 Key Modules

- **Registry Node**: A comprehensive taxonomic index of parasitic species with detailed morphological descriptions.
- **Diagnosis Terminal**: An advanced epidemiology hub for correlating clinical markers with environmental risk factors (Region, Season, Cohort).
- **Research Dashboard**: Real-time epidemiological stream providing visual analytics on species distribution and prevalence trends.
- **Comparison Matrix**: A side-by-side taxonomic evaluator for divergent clinical presentations and drug resistance profiles.

## 🛠 Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (Custom "Scientific Emerald" Design System)
- **Animations**: GSAP (GreenSock Animation Platform) for high-performance cinematic transitions.
- **Icons**: Lucide React
- **Localization**: Custom Context-based I18n (English & French supported)

## 📦 Local Development

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🌐 Deployment to Vercel

To deploy this project to Vercel, follow these steps:

### Option 1: Vercel Dashboard (Recommended)

1. **Push your code to a Git provider** (GitHub, GitLab, or Bitbucket).
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-git-repo-url>
   git push -u origin main
   ```
2. **Login to [Vercel](https://vercel.com/)**.
3. Click **"New Project"**.
4. **Import** your repository.
5. Vercel will automatically detect **Vite** as the framework.
6. Click **"Deploy"**.

### Option 2: Vercel CLI

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Follow the interactive prompts to deploy.

## ⚖️ Academic Attribution

**Author**: Louhani Assia Alaa  
**Project**: HelminthesLab Veterinary Research Platform  
**Status**: Academic Research Prototype v4.0.2

---
*Dedicated to advancing clinical parasitology through high-fidelity datasets.*
