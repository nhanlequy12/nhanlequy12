<!-- Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1b1917,50:8f3f22,100:d97757&height=220&section=header&text=L%C3%AA%20Qu%C3%BD%20Nh%C3%A2n&fontSize=52&fontColor=faf8f3&fontAlignY=36&desc=AI%20Engineer%20%C2%B7%20Ho%20Chi%20Minh%20City&descSize=18&descAlignY=58&animation=fadeIn" width="100%" alt="Lê Quý Nhân — AI Engineer" />

<div align="center">

<a href="https://nhanlequy12.github.io/Portfolio/">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&pause=1200&color=D97757&center=true&vCenter=true&width=640&lines=I+turn+research+papers+into+products.;Diffusion+models+%C2%B7+RAG+%C2%B7+LLM+agents;MLOps+that+keeps+them+running.;CS+%40+UIT+%E2%80%93+VNUHCM" alt="Typing intro" />
</a>

<br/><br/>

[![Portfolio](https://img.shields.io/badge/Portfolio-nhanlequy12.github.io-ad4e2c?style=for-the-badge&logo=githubpages&logoColor=white)](https://nhanlequy12.github.io/Portfolio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-nhanlequy-8f3f22?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nhanlequy/)
[![Email](https://img.shields.io/badge/Email-nhan.lequy12%40gmail.com-1b1917?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nhan.lequy12@gmail.com)

![Open to work](https://img.shields.io/badge/status-open%20to%20work-ad4e2c?style=flat-square&labelColor=1b1917)
![Location](https://img.shields.io/badge/based%20in-HCMC%2C%20Vietnam-26231f?style=flat-square&labelColor=1b1917)
![TOEIC](https://img.shields.io/badge/TOEIC-820-26231f?style=flat-square&labelColor=1b1917)

</div>

---

## 👋 About me

```python
class Nhan:
    role      = "AI Engineer"
    school    = "University of Information Technology (UIT), VNUHCM · B.Sc. Computer Science"
    focus     = ["Diffusion models", "RAG pipelines", "LLM agents & MCP", "MLOps"]
    building  = "An AI executive assistant inside Microsoft Teams (Azure Bot Service → MCP → Claude Code)"
    previously = "Software Engineering Intern @ Bosch Global Software Technologies (AOSP / VHAL)"
    motto     = "Research in, product out."
```

I like the part of AI engineering where a paper stops being a paper: refactoring research code into pipelines that run end to end, wrapping them in clean APIs, and keeping them observable once they ship. Outside work I build things I actually use, from language-learning sites to a cat game my friends play.

---

## 🧠 Featured AI work

<table>
<tr>
<td width="50%" valign="top">

### 👕 [Virtual Try-On with Diffusion](https://github.com/nhanlequy12/Virtual-try-on-clothes)
Turned the StableVITON research setup into a **load-once, run-many FastAPI service**. SegFormer parsing, Grounding DINO + SAM object masks and DensePose run as staged preprocessing, with progress streamed to a React panel over SSE.

**Beat the StableVITON baseline:** FID −47.27 · LPIPS −0.026 · KID −0.020

![PyTorch](https://img.shields.io/badge/PyTorch-26231f?style=flat-square&labelColor=1b1917&logo=pytorch&logoColor=e08a6c)
![FastAPI](https://img.shields.io/badge/FastAPI-26231f?style=flat-square&labelColor=1b1917&logo=fastapi&logoColor=e08a6c)
![SAM](https://img.shields.io/badge/SAM-+DINO-26231f?style=flat-square&labelColor=1b1917)
![Diffusion](https://img.shields.io/badge/Latent-Diffusion-26231f?style=flat-square&labelColor=1b1917)

</td>
<td width="50%" valign="top">

### 🧾 [AI Smart Invoice Platform](https://github.com/nhanlequy12/InvoicesExtraction)
Document AI + accounting automation for **Vietnamese e-invoices** (Decree 123/2020, Circular 78/2021). XML invoices get signature verification; PDFs and scans go through OCR, layout/table detection and field extraction, then a rules + anomaly + confidence engine decides *approve* or *review*.

![FastAPI](https://img.shields.io/badge/FastAPI-26231f?style=flat-square&labelColor=1b1917&logo=fastapi&logoColor=e08a6c)
![Celery](https://img.shields.io/badge/Celery-26231f?style=flat-square&labelColor=1b1917&logo=celery&logoColor=e08a6c)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-26231f?style=flat-square&labelColor=1b1917&logo=postgresql&logoColor=e08a6c)
![Redis](https://img.shields.io/badge/Redis-26231f?style=flat-square&labelColor=1b1917&logo=redis&logoColor=e08a6c)
![PaddleOCR](https://img.shields.io/badge/PaddleOCR-LayoutLM-26231f?style=flat-square&labelColor=1b1917)

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🏢 [Agent Office](https://github.com/nhanlequy12/AgeCo)
A **pixel-art office that visualizes every AI coding agent running on your machine**. Each Claude Code session, subagent and Codex CLI session is an employee at a desk: hover to see what it's editing, watch subagents hand in work, get pinged when one needs approval. Async hooks, secret redaction, Gantt view, cost meter, replay. Holds ~95–100 FPS with 50 agents.

![Node.js](https://img.shields.io/badge/Node.js-26231f?style=flat-square&labelColor=1b1917&logo=nodedotjs&logoColor=e08a6c)
![WebSocket](https://img.shields.io/badge/WebSocket-26231f?style=flat-square&labelColor=1b1917)
![Canvas](https://img.shields.io/badge/Canvas-pixel%20art-26231f?style=flat-square&labelColor=1b1917)
![Playwright](https://img.shields.io/badge/Playwright-tests-26231f?style=flat-square&labelColor=1b1917&logo=playwright&logoColor=e08a6c)

</td>
<td width="50%" valign="top">

### 🤖 AI Executive Assistant on Microsoft Teams
*Internal company project · ongoing*

One natural-language message in Teams sends Outlook emails, assigns tasks, schedules meetings and drafts plans from SharePoint. Pipeline: **Teams → Azure Bot Service → MCP server → Claude Code**, with Entra ID auth and human-in-the-loop confirmation for sensitive actions.

**~40% less time drafting plans**

![Azure](https://img.shields.io/badge/Azure%20Bot%20Service-26231f?style=flat-square&labelColor=1b1917&logo=microsoftazure&logoColor=e08a6c)
![MCP](https://img.shields.io/badge/MCP-server-26231f?style=flat-square&labelColor=1b1917)
![Claude](https://img.shields.io/badge/Claude%20Code-26231f?style=flat-square&labelColor=1b1917&logo=claude&logoColor=e08a6c)
![M365](https://img.shields.io/badge/Microsoft%20365-Graph%20API-26231f?style=flat-square&labelColor=1b1917)

</td>
</tr>
</table>

<details>
<summary><b>📦 More AI / MLOps projects (on my previous account)</b></summary>
<br/>

| Project | What it does | Stack |
|---|---|---|
| [**Infobot**](https://github.com/NahwngLe/Infobot) | Chat with PDFs through a RAG pipeline, then auto-generate context-aware quizzes | FastAPI · Pinecone · LangChain · OCR · React |
| [**Network Anomaly Detection**](https://github.com/NahwngLe/mlflow-network-anomaly-cicids2017) | End-to-end ML pipeline on CICIDS2017 with tracked experiments and a containerized API | Scikit-learn · MLflow · Docker · FastAPI |

</details>

---

## 🛠️ Things I built for fun (and use every day)

<table>
<tr>
<td width="33%" valign="top">

#### 🌐 [CCNA Bits](https://github.com/nhanlequy12/CCNA_Web)
Self-study site for Cisco CCNA 200-301 v2.0: 35 lessons, 18 drag-and-wire labs, 241 exam questions, SM-2 flashcards. Offline-first PWA.

[**▶ Live**](https://nhanlequy12.github.io/CCNA_Web/) · Astro · React · TS

</td>
<td width="33%" valign="top">

#### 🇨🇳 [Nǐ hǎo](https://github.com/nhanlequy12/NihaoStudy)
Learn Chinese from zero to HSK 6: 5,000 words in 279 lessons, spaced repetition, stroke-order practice and speech-based shadowing.

[**▶ Live**](https://nhanlequy12.github.io/NihaoStudy/) · Vanilla JS

</td>
<td width="33%" valign="top">

#### 🇯🇵 [NihonStudy](https://github.com/nhanlequy12/NihonStudy)
JLPT N2 vocabulary by topic (~1,700 words): flashcards, listening, shadowing, reading, Anki export, Firebase sync.

[**▶ Live**](https://nhanlequy12.github.io/NihonStudy/) · React · Firebase

</td>
</tr>
<tr>
<td width="33%" valign="top">

#### 🐾 [Mèo Xu](https://github.com/nhanlequy12/meowmeow)
A cozy cat-raising game: 80+ real breeds, 17 rooms to decorate, a 36-chapter story, 8 minigames and LAN multiplayer. Ships as a Windows app.

[**⬇ Download**](https://github.com/nhanlequy12/meowmeow/releases) · JS · Tauri

</td>
<td width="33%" valign="top">

#### 🎄 [3D Christmas Tree](https://github.com/nhanlequy12/christmas_tree_apply_CV)
150,000-particle tree and photo gallery you control with **hand gestures** through the webcam. Extended from an open-source base.

[**▶ Live**](https://nhanlequy12.github.io/christmas_tree_apply_CV/) · R3F · MediaPipe

</td>
<td width="33%" valign="top">

#### 👻 [Quá Nửa Đêm](https://github.com/nhanlequy12/quanuadem)
Scripts, storyboards and a Python render pipeline for my paper-cut horror animation channel on YouTube.

Python · FFmpeg

</td>
</tr>
</table>

---

## 🧰 Tech stack

<p align="center"><b>AI / ML</b></p>
<p align="center">
  <img src="https://skillicons.dev/icons?i=python,pytorch,sklearn,opencv&theme=dark" alt="AI ML" />
  <br/>
  <img src="https://img.shields.io/badge/LangChain-26231f?style=flat-square&labelColor=1b1917&logo=langchain&logoColor=e08a6c" />
  <img src="https://img.shields.io/badge/LangGraph-26231f?style=flat-square&labelColor=1b1917&logo=langgraph&logoColor=e08a6c" />
  <img src="https://img.shields.io/badge/Hugging%20Face-26231f?style=flat-square&labelColor=1b1917&logo=huggingface&logoColor=e08a6c" />
  <img src="https://img.shields.io/badge/Pinecone-26231f?style=flat-square&labelColor=1b1917" />
  <img src="https://img.shields.io/badge/MCP-26231f?style=flat-square&labelColor=1b1917" />
  <img src="https://img.shields.io/badge/Claude%20Code-26231f?style=flat-square&labelColor=1b1917&logo=claude&logoColor=e08a6c" />
</p>

<p align="center"><b>Backend · MLOps · Data</b></p>
<p align="center">
  <img src="https://skillicons.dev/icons?i=fastapi,nodejs,docker,postgres,mongodb,redis,firebase,prometheus,grafana&theme=dark" alt="Backend MLOps" />
  <br/>
  <img src="https://img.shields.io/badge/MLflow-26231f?style=flat-square&labelColor=1b1917&logo=mlflow&logoColor=e08a6c" />
  <img src="https://img.shields.io/badge/DVC-26231f?style=flat-square&labelColor=1b1917&logo=dvc&logoColor=e08a6c" />
  <img src="https://img.shields.io/badge/Celery-26231f?style=flat-square&labelColor=1b1917&logo=celery&logoColor=e08a6c" />
  <img src="https://img.shields.io/badge/Loki-26231f?style=flat-square&labelColor=1b1917&logo=grafana&logoColor=e08a6c" />
</p>

<p align="center"><b>Frontend · Cloud · Tools</b></p>
<p align="center">
  <img src="https://skillicons.dev/icons?i=react,ts,js,vite,tailwind,astro,threejs,tauri,azure,linux,git,githubactions&theme=dark" alt="Frontend Cloud Tools" />
</p>

---

## 💼 Experience

**Software Engineering Intern** · Bosch Global Software Technologies · *08/2025 – 02/2026*
Integrated a custom Vehicle HAL (VHAL) service into the Android Open Source Project build system; Linux, Git review workflow, Agile/Kanban.

🏅 **NVIDIA** — *Applications of AI for Anomaly Detection* (2025)

---


<div align="center">

<br/>

<i>Thanks for stopping by. If something here is useful, a ⭐ is always appreciated.</i>

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:d97757,50:8f3f22,100:1b1917&height=120&section=footer" width="100%" alt="" />
