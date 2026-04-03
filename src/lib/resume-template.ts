export const BASE_LATEX_RESUME = String.raw`%-------------------------
% Resume in LaTeX - Shivang Gupta
% Overleaf Compatible
%-------------------------

\documentclass[letterpaper,11pt]{article}

\usepackage[empty]{fullpage}
\usepackage{titlesec}
\usepackage[usenames,dvipsnames]{color}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{fancyhdr}
\usepackage[english]{babel}
\usepackage{tabularx}
\usepackage{fontawesome5}
\usepackage{multicol}
\setlength{\multicolsep}{-3.0pt}
\setlength{\columnsep}{-1pt}

\pagestyle{fancy}
\fancyhf{}
\fancyfoot{}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}

\addtolength{\oddsidemargin}{-0.6in}
\addtolength{\evensidemargin}{-0.5in}
\addtolength{\textwidth}{1.19in}
\addtolength{\topmargin}{-.7in}
\addtolength{\textheight}{1.4in}

\urlstyle{same}
\raggedbottom
\raggedright
\setlength{\tabcolsep}{0in}

\titleformat{\section}{
  \vspace{-4pt}\scshape\raggedright\large\bfseries
}{}{0em}{}[\color{black}\titlerule \vspace{-5pt}]

%---Custom commands---
\newcommand{\resumeItem}[1]{
  \item\small{#1 \vspace{-2pt}}
}

\newcommand{\resumeSubheading}[4]{
  \vspace{-2pt}\item
    \begin{tabular*}{1.0\textwidth}[t]{l@{\extracolsep{\fill}}r}
      \textbf{#1} & \textbf{\small #2} \\
      \textit{\small#3} & \textit{\small #4} \\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeProjectHeading}[2]{
    \item
    \begin{tabular*}{1.0\textwidth}{l@{\extracolsep{\fill}}r}
      \small#1 & \textbf{\small #2}\\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=0.0in, label={}]}
\newcommand{\resumeSubHeadingListEnd}{\end{itemize}}
\newcommand{\resumeItemListStart}{\begin{itemize}}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{-5pt}}

%---RESUME STARTS HERE---
\begin{document}

%----------HEADING----------
\begin{center}
    {\Huge \scshape Shivang Gupta} \\ \vspace{1pt}
    \small
    \raisebox{-0.1\height}\faPhone\ +91-XXXXXXXXXX ~
    \href{mailto:shivang@example.com}{\raisebox{-0.2\height}\faEnvelope\ shivang@example.com} ~
    \href{https://linkedin.com/in/shivanggupta}{\raisebox{-0.2\height}\faLinkedin\ linkedin.com/in/shivanggupta} ~
    \href{https://github.com/shivanggupta}{\raisebox{-0.2\height}\faGithub\ github.com/shivanggupta}
    \vspace{-8pt}
\end{center}

%----------SUMMARY----------
\section{Summary}
\small{Product Manager with 6+ years of experience building fintech products across payments, lending, and digital banking in India, KSA, and global markets. Deep expertise in payment systems, UPI, card networks, and cross-border transactions. AI-first operator who leverages LLMs, copilots, and automation tools to accelerate product discovery, prototyping, and delivery. Track record of shipping 0-to-1 products and scaling them to millions of transactions.}

%-----------EXPERIENCE-----------
\section{Experience}
  \resumeSubHeadingListStart

    \resumeSubheading
      {Senior Product Manager}{Jan 2024 -- Present}
      {[Current Company -- Global Fintech]}{Bengaluru, India}
      \resumeItemListStart
        \resumeItem{Leading the payments platform serving 15+ global markets, defining strategy for cross-border payment rails, settlement optimization, and merchant payouts.}
        \resumeItem{Shipped an AI-powered transaction monitoring system using LLM-based anomaly detection, reducing false positives by 40\% and saving \$2M annually in ops costs.}
        \resumeItem{Built and launched a self-serve merchant onboarding flow using AI document verification, cutting onboarding time from 7 days to under 4 hours.}
        \resumeItem{Drove adoption of AI tools (Cursor, Copilot, internal GPT wrappers) across the product org, improving spec-writing speed by 3x and reducing PRD review cycles.}
        \resumeItem{Orchestrated migration from legacy payment gateway to a modular microservices architecture, improving uptime from 99.5\% to 99.99\%.}
      \resumeItemListEnd

    \resumeSubheading
      {Product Manager}{Mar 2022 -- Dec 2023}
      {[Company -- Fintech / Payments]}{Riyadh, KSA}
      \resumeItemListStart
        \resumeItem{Owned the digital payments product for the KSA market, integrating SADAD, mada, and Apple Pay, processing 500K+ monthly transactions within 8 months of launch.}
        \resumeItem{Designed and shipped a BNPL (Buy Now Pay Later) product compliant with SAMA regulations, achieving 30\% attach rate on checkout within first quarter.}
        \resumeItem{Led cross-functional team of 12 engineers, 3 designers across 2 time zones; introduced AI-assisted sprint planning and backlog prioritization using custom GPT tools.}
        \resumeItem{Built real-time fraud detection pipeline with ML models, reducing chargebacks by 55\% while maintaining sub-200ms latency on transaction scoring.}
        \resumeItem{Negotiated and integrated 3 new payment partners (Tabby, Tamara, HyperPay), expanding payment options and increasing conversion by 18\%.}
      \resumeItemListEnd

    \resumeSubheading
      {Associate Product Manager}{Jun 2019 -- Feb 2022}
      {[Company -- Product-based Fintech]}{Mumbai, India}
      \resumeItemListStart
        \resumeItem{Launched UPI autopay for recurring payments, growing subscription-based transaction volume by 200\% in 6 months.}
        \resumeItem{Owned the merchant settlement platform processing INR 500Cr+ monthly, reducing settlement failures by 70\% through automated reconciliation.}
        \resumeItem{Designed a smart routing engine that dynamically selected optimal payment gateways based on success rates, cost, and latency --- improving overall payment success rate from 88\% to 94\%.}
        \resumeItem{Conducted 100+ user interviews and prototype tests using AI-transcription tools, synthesizing insights 5x faster than manual analysis.}
        \resumeItem{Shipped KYC digitization flow using OCR and liveness detection, reducing drop-offs by 45\% and enabling fully digital onboarding.}
      \resumeItemListEnd

  \resumeSubHeadingListEnd

%-----------PROJECTS / AI INITIATIVES-----------
\section{AI-First Product Initiatives}
    \resumeSubHeadingListStart
      \resumeProjectHeading
          {\textbf{AI Resume Tailor} $|$ \emph{Next.js, OpenAI API, LaTeX}}{2024}
          \resumeItemListStart
            \resumeItem{Built a resume customization tool that uses GPT-4 to analyze job descriptions and tailor resume content, tone, and keywords for maximum ATS compatibility.}
          \resumeItemListEnd
      \resumeProjectHeading
          {\textbf{Product Spec Generator} $|$ \emph{GPT-4, Notion API, Figma Plugin}}{2024}
          \resumeItemListStart
            \resumeItem{Created an internal tool that generates structured PRDs from rough product briefs using LLMs, integrated with Notion for automatic formatting and Figma for wireframe suggestions.}
          \resumeItemListEnd
      \resumeProjectHeading
          {\textbf{Payment Analytics Copilot} $|$ \emph{Python, LangChain, Metabase}}{2023}
          \resumeItemListStart
            \resumeItem{Developed a natural language query interface for payment analytics --- PMs could ask questions in plain English and get charts/dashboards, reducing dependency on data team by 60\%.}
          \resumeItemListEnd
    \resumeSubHeadingListEnd

%-----------EDUCATION-----------
\section{Education}
  \resumeSubHeadingListStart
    \resumeSubheading
      {[Your University]}{Graduation Year}
      {B.Tech / MBA --- [Your Degree and Major]}{City, India}
  \resumeSubHeadingListEnd

%-----------SKILLS-----------
\section{Technical Skills \& Tools}
 \begin{itemize}[leftmargin=0.15in, label={}]
    \small{\item{
     \textbf{Product}{: Product Strategy, Roadmapping, PRDs, User Research, A/B Testing, OKRs, Sprint Planning, Stakeholder Management} \\
     \textbf{Payments \& Fintech}{: UPI, IMPS, NEFT, Card Networks (Visa/Mastercard), SADAD, mada, Apple Pay, BNPL, PCI-DSS, Payment Gateway Integration, Cross-border Payments, Settlement \& Reconciliation} \\
     \textbf{AI \& Tools}{: ChatGPT/GPT-4, Claude, Cursor AI, GitHub Copilot, LangChain, Prompt Engineering, AI-assisted PRDs, LLM Prototyping, Midjourney} \\
     \textbf{Technical}{: SQL, Python (intermediate), REST APIs, Microservices, Kafka, Redis, PostgreSQL, AWS (basics), Jira, Confluence, Figma, Amplitude, Mixpanel, Metabase} \\
    }}
 \end{itemize}

%-----------CERTIFICATIONS-----------
\section{Certifications}
 \begin{itemize}[leftmargin=0.15in, label={}]
    \small{\item{
     \textbf{[Add your certifications here]}{: e.g., Google PM Certificate, AI/ML courses, Fintech-specific certifications} \\
    }}
 \end{itemize}

\end{document}
`;
