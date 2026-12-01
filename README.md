# RoleRadar (API-free)

RoleRadar helps candidates research companies and roles using free/public sources and curated preparation questions.

## Features
- Company search and custom company entry
- Role selection and optional job description
- Reviews and ratings: links to external review platforms
- Latest News: Google News RSS feed, no paid API
- Company Profile: Wikipedia summary (if available) plus source-search links to official and supplementary information
- Interview questions: curated question bank with simple role/JD keyword tailoring
- Article actions: simple RSS-summary handling and rule-based role lens / questions

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run build`.
4. Run `npm start`.
5. Open http://localhost:5174

No API key is required.

## Deploy to Render
1. Upload the contents of this folder to a GitHub repository.
2. On Render choose **New → Blueprint** and connect the repository containing `render.yaml`.
3. Deploy the service. It requires no secret keys.

Note: RSS and Wikipedia are public services and can occasionally be unavailable. Company information should be checked against official sources. The questions are preparation prompts, not verified interview questions.
