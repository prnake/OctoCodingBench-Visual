# OctoCodingBench Visual

An interactive web-based visualization interface for the OctoCodingBench dataset - a comprehensive coding benchmark for evaluating AI coding assistants.

## Overview

OctoCodingBench Visual provides an intuitive way to explore and analyze coding benchmark instances, including user queries, system prompts, evaluation criteria, and checklist items for assessing AI assistant performance.

## Features

- **Dashboard Statistics**: View total instances, evaluation checks, and categories at a glance
- **Interactive Filtering**: Search instances by ID or query content, filter by category
- **Detailed Instance View**: Explore complete evaluation criteria for each benchmark instance
- **Checklist Categories**: Browse through structured evaluation categories:
  - **System Prompt (SP)**: Compliance with system-level constraints
  - **System Reminder**: Behavior adjustments based on system reminders
  - **User Query**: Problem understanding and solution implementation
  - **Agents.md**: Project-level coding standards and practices
  - **Tool Schema**: Tool usage and workflow compliance
- **Modern UI**: Dark theme with responsive design for desktop and mobile
- **Real-time Search**: Instant filtering as you type

## Live Demo

Visit the deployed application: [https://octocodingbench-visual-production.up.railway.app](https://octocodingbench-visual-production.up.railway.app)

## Dataset

The visualization is based on the OctoCodingBench dataset containing 72 coding instances across multiple categories, each with detailed evaluation criteria including:

- Instance ID and metadata
- User queries and system prompts
- Scaffold information (version, workspace, image)
- Comprehensive checklist with categorized evaluation items

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Railway

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/prnake/OctoCodingBench-Visual.git
cd OctoCodingBench-Visual
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
visual-app/
├── app/
│   ├── api/
│   │   └── data/
│   │       └── route.ts      # API endpoint serving benchmark data
│   ├── layout.tsx            # Root layout with fonts
│   ├── page.tsx              # Main visualization page
│   └── globals.css           # Global styles
├── public/                   # Static assets
├── OctoCodingBench.jsonl     # Benchmark dataset
└── package.json
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Links

- **GitHub Repository**: [https://github.com/prnake/OctoCodingBench-Visual](https://github.com/prnake/OctoCodingBench-Visual)
- **Live Demo**: [https://octocodingbench-visual-production.up.railway.app](https://octocodingbench-visual-production.up.railway.app)
- **Railway Dashboard**: [https://railway.com/project/cc629c1a-cc9f-411d-9751-531b456e99fd](https://railway.com/project/cc629c1a-cc9f-411d-9751-531b456e99fd)

## Acknowledgments

Built with [Next.js](https://nextjs.org) and deployed on [Railway](https://railway.app).
