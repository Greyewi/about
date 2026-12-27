import type { ArticleId, ArticleText } from '../types'
import { claudeCodeArticles } from './articlesClaudeCode'

export const articles: Partial<Record<ArticleId, ArticleText>> = {
  ...claudeCodeArticles,
  claudeCodeBeginners: {
    title: 'How to Install Claude Code on Windows and Mac: Step by Step',
    description: 'How to install Claude Code on Windows and Mac with one command, sign in and build a first project in an hour. Plan mode, CLAUDE.md, common install errors.',
    h1: 'How to Install Claude Code on Windows and Mac and Build a First Project',
    lead: 'Claude Code installs with one terminal command and does not need Node.js. You need a paid Claude plan, starting with Pro, or a Claude Console account with prepaid credits. Below are the steps: installing on Mac and Windows, the first sign-in, and a small project that shows how to work with the tool.',
    sections: [
      {
        title: 'What Claude Code is and what you need to install it',
        blocks: [
          { p: 'Claude Code is an AI agent from Anthropic that works inside your project folder: it reads files, writes and edits code, and runs commands. Unlike a chat, the result lands on your disk as files, so there is nothing to copy out of a conversation window. This way of working, where you describe the task in words and the agent writes the code, is often called vibe coding.' },
          { p: 'I write production code with it every day and teach others to do the same. If you are still choosing a tool, see my [comparison of Claude Code and Codex](/articles/claude-code-vs-codex). An ordinary computer is enough to start:' },
          { list: [
            'macOS 13 or later, Windows 10 (version 1809 or later) or Windows 11, or Linux.',
            '4 GB of RAM or more and an internet connection.',
            'A paid Claude account: Pro, Max, Ultra or a team plan. The free claude.ai plan does not include Claude Code.',
            'Git is optional, but I recommend it because it makes undoing changes easier. On Windows, Git for Windows also gives you Git Bash, which Claude Code can use.',
          ] },
          { p: 'As of December 27, 2026, Pro costs $20 a month when billed monthly. For how the limits work and which plan to pick, see [Claude Code pricing and limits](/articles/claude-code-pricing-limits). Anthropic does not serve every country: check the [list of supported countries](https://www.anthropic.com/supported-countries) before you pay.' },
        ],
      },
      {
        title: 'How to install Claude Code on Mac',
        blocks: [
          { steps: [
            'Open the Terminal app: press Cmd + Space, type "Terminal" and press Enter.',
            'Paste the command `curl -fsSL https://claude.ai/install.sh | bash` and press Enter.',
            'When it finishes, close the terminal window and open a new one.',
            'Check the install: `claude --version` should print a version number.',
          ] },
          { p: 'If you use Homebrew, you can install Claude Code with `brew install --cask claude-code` instead. The difference is updates: the standard install updates itself, while with Homebrew you run `brew upgrade claude-code` from time to time.' },
        ],
      },
      {
        title: 'How to install Claude Code on Windows',
        blocks: [
          { p: 'You do not need WSL. Claude Code runs on regular Windows.' },
          { steps: [
            'Open PowerShell: press the Windows key, type "PowerShell" and press Enter. You do not need administrator rights.',
            'Paste the command `irm https://claude.ai/install.ps1 | iex` and press Enter.',
            'Close the window and open a new one, otherwise Windows will not see the new command.',
            'Check the install with `claude --version`.',
          ] },
          { p: "The `irm` install command only works in PowerShell. In the classic Command Prompt (CMD) you will get \"'irm' is not recognized\": switch to PowerShell, or install Claude Code with WinGet using `winget install Anthropic.ClaudeCode`." },
        ],
      },
      {
        title: 'First run of Claude Code and sign-in',
        blocks: [
          { p: 'Claude Code works in the folder you start it from and only sees that folder. Create a separate folder for each project.' },
          { code: 'mkdir my-first-project\ncd my-first-project\nclaude' },
          { p: 'On the first run a browser opens with the sign-in page. Sign in to your Claude account, go back to the terminal, and you can start typing. If sign-in does not start by itself, type `/login`.' },
        ],
      },
      {
        title: 'Your first Claude Code project in an hour',
        blocks: [
          { p: 'For a first project, pick something you can see in a browser that needs no server and no database. A habit tracker works well: a list of habits, a checkbox per day, data stored in the browser itself.' },
          { steps: [
            'Turn on plan mode: press Shift + Tab until you see `plan mode on` at the bottom. In this mode Claude describes what it is going to do and changes nothing on disk.',
            'Describe the task in plain words: what is on the page, what happens on click, where the data lives. The more specific you are, the less rework you get.',
            'Read the plan. If something is unclear, ask right there: "why do we need localStorage here?". This is the most useful habit a beginner can build.',
            'Approve the plan. Claude creates the files and asks permission before changing things and running commands. Read what you are agreeing to.',
            'Open the resulting `index.html` in a browser and test it by hand: add a habit, tick a day, reload the page.',
            'Ask for a change: "add a streak counter". This shows you how Claude edits code that already exists.',
            'Type `/init`. Claude studies the project and creates a `CLAUDE.md` file that describes it: what the project is, how to run it, what conventions it follows. Claude reads this file at the start of every session.',
          ] },
          { p: 'All of this takes about an hour, and most of that time goes into reading the plan and checking the result. Do not skip those parts: if you do not understand what Claude did, by the second or third project you will no longer know what to change in the code or where.' },
        ],
      },
      {
        title: 'Claude Code commands and keys for day one',
        blocks: [
          { table: {
            head: ['What to type', 'What it does'],
            rows: [
              ['`Shift + Tab`', 'Switches modes: normal, auto-accept edits, plan mode.'],
              ['`@file-name`', 'Points Claude at a specific file.'],
              ['`/init`', 'Creates `CLAUDE.md` with a description of the project.'],
              ['`/clear`', 'Starts a new conversation. Use it when you move to a different task.'],
              ['`Esc` twice', 'Opens the menu for rewinding to an earlier state. `/rewind` does the same.'],
              ['`/model`', 'Picks the model.'],
              ['`/help`', 'Lists all commands.'],
            ],
          } },
        ],
      },
      {
        title: 'Common Claude Code install errors',
        blocks: [
          { p: 'Almost all of them are covered in the [official install troubleshooting guide](https://code.claude.com/docs/en/troubleshoot-install). The most common one: the terminal says `command not found: claude` or "\'claude\' is not recognized". That means the program folder is not on your PATH, the list of places where the system looks for commands.' },
          { p: 'First, close the terminal and open a new one: windows that were open before the install do not see the new command. If that does not help, on Mac run:' },
          { code: 'echo \'export PATH="$HOME/.local/bin:$PATH"\' >> ~/.zshrc\nsource ~/.zshrc' },
          { p: 'On Windows, in PowerShell:' },
          { code: '$currentPath = [Environment]::GetEnvironmentVariable(\'PATH\', \'User\')\n[Environment]::SetEnvironmentVariable(\'PATH\', "$currentPath;$env:USERPROFILE\\.local\\bin", \'User\')' },
          { p: 'Then open a new terminal window again. Two more tips:' },
          { list: [
            'An error about `&&` in PowerShell means you pasted the CMD command. Use the PowerShell command from the Windows install section.',
            'If the cause is unclear, run `claude doctor`: it checks the Claude Code install and tells you what is wrong.',
          ] },
          { p: 'The rest of the Windows errors, from blocked scripts to network and sign-in problems, are in a separate article: [Claude Code install errors on Windows](/articles/claude-code-windows-install-errors).' },
        ],
      },
      {
        title: 'Claude Code without a terminal: desktop app, browser and VS Code',
        blocks: [
          { p: 'The terminal is optional. Claude Code also comes as a desktop app that shows changes visually and needs no separate install, as a browser version at claude.ai/code, and as a VS Code extension. They all need the same subscription.' },
          { p: 'I still suggest going through the terminal route at least once. Every guide you will read uses terminal commands, and the fear of the black window is gone after one evening.' },
        ],
      },
      {
        title: 'Sources',
        blocks: [
          { p: 'Commands and system requirements were checked against the official documentation on December 27, 2026:' },
          { list: [
            '[Set up Claude Code](https://code.claude.com/docs/en/setup), Anthropic documentation.',
            '[Troubleshoot installation](https://code.claude.com/docs/en/troubleshoot-install), Anthropic documentation.',
            '[Claude pricing](https://claude.com/pricing).',
          ] },
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need to know how to code to start with Claude Code?',
        a: 'No, you can build a first project with no experience. But to get something into a working state you will need to learn to read code and understand what Claude does. That is worth your time from day one.',
      },
      {
        q: 'Do I need Node.js to install Claude Code?',
        a: 'No. The official installer sets up a ready-to-run program. Node.js 22 or later is only needed if you install through npm.',
      },
      {
        q: 'How is Claude Code different from the Claude chat?',
        a: 'The chat answers with text and you move the code yourself. Claude Code works in your project folder: it creates and edits files and runs commands and tests, asking permission as it goes.',
      },
      {
        q: 'How is Claude Code different from Cursor?',
        a: 'Claude Code is an agent you hand a whole task to, and its main interface is the terminal. Cursor (now Grok Build) is a code editor with a built-in agent, where every edit is visible in the file. By default Claude Code runs on Claude models, while Cursor lets you pick models.',
      },
      {
        q: 'What is CLAUDE.md?',
        a: 'A file in the project root with instructions for Claude: how to run the project and what rules and conventions it follows. Claude reads it at the start of every session. You create it with /init, and it is best kept short, under 200 lines.',
      },
      {
        q: 'Is it safe to give Claude Code access to my computer?',
        a: 'By default it asks permission before changing files and running commands, and it works only in the folder where you started it. Do not turn on the modes that skip confirmations until you understand what they do, and set up git so any change can be undone.',
      },
    ],
    ctaTitle: 'Want to get there faster?',
    ctaText: "Message me: we'll install Claude Code together and start your project in the first session.",
  },
  claudeCodeVsCodex: {
    title: "Claude Code vs Codex: Which to Choose in 2027",
    description: 'Claude Code vs Codex at the end of 2026: differences, models and prices, who should pick which, and how to run both on local models with Ollama.',
    h1: "Claude Code vs Codex: Which to Choose in 2027",
    lead: "Claude Code and Codex are the most popular AI coding agents: they read your project, write code and run commands. Claude Code is Anthropic's agent on Claude models, and it started in the terminal. Codex is OpenAI's agent inside ChatGPT, with a terminal version and cloud tasks. Below: how they differ and how to run them on your own models with Ollama. The facts were checked on December 27, 2026.",
    sections: [
      {
        title: "The short answer: which to choose",
        blocks: [
          {
            list: [
              "You already pay for ChatGPT: start with Codex, it is included in your plan.",
              "You want the agent to carry a task from plan to verification and are fine paying from $20 a month: pick Claude Code.",
              "You have never coded and want to build your own app: try Codex for free in the ChatGPT desktop app, or use Claude Code in its desktop app.",
              "You work in VS Code and want to see every edit: both have VS Code extensions.",
              "You do not want your code to leave your machine, or you do not want a subscription: run Claude Code or Codex on a local model with Ollama, if your computer is powerful enough.",
            ],
          },
          {
            p: "Why Cursor is not here: by the end of 2026 it is used much less. A [count of public pull requests carrying agent signals](https://amplifying.ai/research/coding-agents-2026) for 2026 gives about 1.9M for Claude Code, about 290K for Codex and about 110K for Cursor. On top of that, Cursor was renamed Grok Build on November 30. I cover what happened to it in a [separate article on Cursor and Grok Build](/articles/cursor-grok-build).",
          },
          {
            p: "Claude Code is my main working tool, so keep that in mind when you read my opinions. The facts were checked on December 27, 2026, links to the official pricing pages are at the end, and the conclusions are mine.",
          },
        ],
      },
      {
        title: "Claude Code vs Codex comparison table",
        blocks: [
          {
            table: {
              head: ["Criterion", "Claude Code", "Codex"],
              rows: [
                ["Made by", "Anthropic", "OpenAI"],
                [
                  "Main form",
                  "An agent in the terminal. Also a desktop app, a browser version, and VS Code and JetBrains extensions",
                  "Part of ChatGPT: desktop app, web, terminal version, editor extension, cloud tasks",
                ],
                ["Models", "Claude", "OpenAI GPT-6 family models"],
                ["Free plan", "No", "Yes, in the desktop app only. OpenAI does not publish the exact limit"],
                [
                  "Paid plans",
                  "Pro $20 a month, Max $100 (5x the usage), Ultra $200 (10x)",
                  "Go $8, desktop app only. Plus $20: web, terminal, editor, cloud tasks. Pro from $100",
                ],
                ["Project instructions file", "`CLAUDE.md`", "`AGENTS.md`"],
                ["Windows, macOS, Linux", "Yes, no WSL needed on Windows", "Yes, no WSL needed on Windows"],
                ["Open source", "No", "The Codex CLI terminal version"],
              ],
            },
          },
          {
            p: "Prices are as of December 27, 2026, for individuals on monthly billing. They change several times a year, so check the official pages before you buy; the links are at the end of the article.",
          },
        ],
      },
      {
        title: "Claude Code: an agent you hand a whole task to",
        blocks: [
          {
            p: "Claude Code is built as an agent you hand a whole task to. You describe what you need, it writes a plan, changes files, runs tests and shows you the result. The main interface is the terminal, but the same agent is available in a desktop app and in the browser, so the black window is optional.",
          },
          {
            list: [
              "Claude Code's strength: long multi-step tasks and work in a large project. Plan mode, rewinding changes, subtasks handed to separate agents.",
              "It adapts closely to a project: `CLAUDE.md`, skills, hooks, and external services connected through MCP.",
              "Limitation: with Anthropic models there is no free plan; you need Pro or higher. You can run it for free on a local model with Ollama, see below.",
              "Reading the changes takes discipline here: the agent does a lot in one pass, and a beginner can easily approve without looking.",
            ],
          },
          {
            p: "I describe how to set it up and what to do in the first hour in a separate guide: [how to install Claude Code on Windows and Mac](/articles/claude-code-for-beginners).",
          },
        ],
      },
      {
        title: "Codex: OpenAI's agent inside ChatGPT",
        blocks: [
          {
            p: "Codex is OpenAI's agent. It is now part of ChatGPT: you can give it tasks in the app, in the browser, from the terminal and from your editor. Its distinctive feature is cloud tasks: the agent works in an isolated environment on OpenAI's servers, you can run several tasks in parallel and get the result as a pull request on GitHub.",
          },
          {
            list: [
              "Codex's strength: it comes with a ChatGPT plan many people already have, and you can try it on the free plan in the desktop app.",
              "On Free and Go, Codex works in the desktop app only. The terminal, web, editor and cloud tasks start with Plus.",
              "The terminal version, Codex CLI, is open source. Its instructions file, `AGENTS.md`, is read by many other agents too.",
              "Limitation: it runs on OpenAI models. Limits are published as estimated message ranges, so it is hard to predict your usage in advance.",
            ],
          },
        ],
      },
      {
        title: "Claude Code and Codex on local models with Ollama",
        blocks: [
          {
            p: "Ollama runs open models on your own computer. Claude Code and Codex can use them instead of Anthropic's and OpenAI's cloud models: your code stays on your machine, and you do not need a Claude or ChatGPT subscription.",
          },
          {
            steps: [
              "Install Ollama: on Mac and Linux with `curl -fsSL https://ollama.com/install.sh | sh`, on Windows in PowerShell with `irm https://ollama.com/install.ps1 | iex`.",
              "Install the agent itself: Claude Code with the [beginner guide](/articles/claude-code-for-beginners), Codex with `npm install -g @openai/codex`.",
              "Start the agent through Ollama: `ollama launch claude` or `ollama launch codex`. Ollama asks you to pick a model and sets up the connection.",
            ],
          },
          {
            p: "To set up Claude Code by hand, three environment variables and a model name are enough:",
          },
          {
            code: "export ANTHROPIC_AUTH_TOKEN=ollama\nexport ANTHROPIC_API_KEY=\"\"\nexport ANTHROPIC_BASE_URL=http://localhost:11434\nclaude --model qwen3.5",
          },
          {
            p: "Codex has a built-in mode for this: `codex --oss -m gpt-oss:120b`. What to know before you start:",
          },
          {
            list: [
              "Agents need a long context: Ollama recommends at least 64k tokens. With less than 24 GB of VRAM the default is only 4k; raise it, for example, with `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`.",
              "So you need a powerful machine: a GPU with plenty of memory or a Mac with 32 GB or more. On an ordinary laptop the agent will be slow, and local models are noticeably weaker than Claude and GPT in the cloud.",
              "Ollama also has cloud models with a `:cloud` suffix: they run without powerful hardware, but need an Ollama account and a paid plan or credits.",
            ],
          },
          {
            p: "Docs: [Claude Code with Ollama](https://docs.ollama.com/integrations/claude-code) and [Codex with Ollama](https://docs.ollama.com/integrations/codex). If you want help picking a model for your computer and setting it all up, see [local LLM setup](/services/ai/local-llm).",
          },
        ],
      },
      {
        title: "What to choose in your situation",
        blocks: [
          {
            table: {
              head: ["Situation", "Where to start"],
              rows: [
                [
                  "You have never coded and want to build your own app",
                  "Codex in the ChatGPT desktop app, or Claude Code in its desktop app. Both let you start without a code editor.",
                ],
                [
                  "You are learning to code and want to understand the code",
                  "The Claude Code or Codex extension for VS Code: edits are visible right in the file.",
                ],
                ["You have many tasks that can run in parallel", "Codex cloud tasks."],
                [
                  "You need to automate project routine: checks, releases, reviews",
                  "Claude Code: hooks, skills and running without an interface.",
                ],
                ["Your code must not leave your machine", "Claude Code or Codex on a local model with Ollama."],
              ],
            },
          },
        ],
      },
      {
        title: "What matters more than the tool",
        blocks: [
          {
            p: "The skills carry over between Claude Code, Codex and similar agents. Once you have learned one, you pick up the next in a couple of days. These are worth learning in any of them:",
          },
          {
            list: [
              "Stating a task: what the result should be, what the constraints are, how to check it.",
              "Reading changes before you accept them.",
              "Keeping a project instructions file and updating it when the agent repeats the same mistake.",
              "Using git so any bad edit can be undone.",
              "Splitting a big task into steps and starting a new conversation for a new task.",
            ],
          },
          {
            p: "You can combine them: for example, Claude Code for big tasks in a project and Codex cloud tasks for small parallel ones. For a beginner, though, I suggest staying in one tool for the first month: you learn faster what an agent can and cannot do. I teach these skills in my [AI coding mentoring](/services/ai).",
          },
        ],
      },
      {
        title: "Where to check current prices",
        blocks: [
          {
            p: "Plans change several times a year. The official pages:",
          },
          {
            list: [
              "[Claude pricing](https://claude.com/pricing): Claude Code is included in Pro, Max and Ultra.",
              "[ChatGPT pricing](https://chatgpt.com/pricing): Codex is included in ChatGPT plans.",
              "[Ollama pricing](https://ollama.com/pricing): only needed for cloud models; local models are free.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Which is best for a beginner: Claude Code or Codex?",
        a: "If you already have ChatGPT, start with Codex: you can try it for free in the desktop app. If you are fine paying from $20 a month and want an agent that carries a whole task, pick Claude Code. The skills carry over between them in a couple of days.",
      },
      {
        q: "Which is cheaper: Claude Code or Codex?",
        a: "Codex: it has a free plan and Go at $8 a month, but on both it works in the desktop app only. Full Codex on ChatGPT Plus and Claude Code on Pro are $20 a month each. Both can run for free on a local model with Ollama if your computer is powerful enough.",
      },
      {
        q: "Can I use Claude Code for free?",
        a: "Not with Anthropic models: you need Pro or higher. But you can connect Claude Code to a local model through Ollama with the command ollama launch claude. That needs a powerful computer, and local models are weaker than Claude in the cloud.",
      },
      {
        q: "What is the difference between CLAUDE.md and AGENTS.md?",
        a: "They serve the same purpose: a file with instructions for the agent about the project. CLAUDE.md is read by Claude Code; AGENTS.md is read by Codex and most other agents.",
      },
      {
        q: "What happened to Cursor?",
        a: "On November 30, 2026, SpaceX renamed Cursor to Grok Build. I cover what changed and whether to switch in a separate article on Cursor and Grok Build.",
      },
      {
        q: "Do I need to know how to code to use Claude Code or Codex?",
        a: "Not to build a first prototype. To get a project into a working state and maintain it, you need to understand what the agent wrote, at least well enough to read the code.",
      },
    ],
    ctaTitle: "Can't decide?",
    ctaText: "Tell me what you want to build. I'll suggest which tool to start with and help you get comfortable in it.",
  },
  cursorGrokBuild: {
    title: 'Cursor Is Now Grok Build: Pricing and What to Use Instead',
    description: 'Cursor is now called Grok Build: what changed after the SpaceX acquisition, the new plans, what happened to Claude and GPT models, and what to use instead.',
    h1: "What Happened to Cursor: It Is Now Grok Build",
    lead: "On November 30, 2026, SpaceX renamed Cursor to Grok Build. The editor works as before, but the plans were replaced with a Grok subscription, and other companies' models are now billed separately. Below: what changed, what it costs, and when it makes sense to switch to Claude Code or Codex. The facts were checked on December 27, 2026.",
    sections: [
      {
        title: "What happened to Cursor",
        blocks: [
          {
            list: [
              "In the summer of 2026, SpaceX bought the company behind Cursor and merged it with the team that builds Grok.",
              "Cursor's plans were replaced with a shared Grok subscription that covers Grok chat, Grok Build and API access.",
              "On November 30, 2026, Cursor was renamed Grok Build. cursor.com now says \"Cursor is now Grok Build\", and the pricing page redirects to grok.com.",
              "The terminal version runs with the `grok` command. In Slack and GitHub you now mention the agent as @Build instead of @Cursor.",
            ],
          },
          {
            p: "More on the rename in [Engadget's report](https://www.engadget.com/2331630/cursor-has-been-officially-grok-ified/).",
          },
        ],
      },
      {
        title: "Grok Build plans at the end of 2026",
        blocks: [
          {
            table: {
              head: ["Plan", "Price per month", "What you get"],
              rows: [
                ["Free", "$0", "A limited number of chat and agent requests"],
                ["Plus", "$8", "Grok chat, Grok Build, API access. No cloud agents"],
                ["Premium", "$30", "4x the usage of Plus, cloud agents, code review"],
                ["Super", "$100", "15x the usage of Plus"],
                ["Ultra", "$200", "50x the usage of Plus"],
              ],
            },
          },
          {
            p: "Prices exclude taxes, as of December 27, 2026. The old Cursor plans remain for people who signed up earlier. Current prices are on the [Grok pricing page](https://grok.com/pricing).",
          },
        ],
      },
      {
        title: "What happened to Claude and GPT models",
        blocks: [
          {
            p: "Grok Build's main models are Grok's own. Other companies' models are available, but they are billed separately and not covered by the subscription.",
          },
          {
            p: "OpenAI models are uncertain: according to [Engadget](https://www.engadget.com/2331630/cursor-has-been-officially-grok-ified/), OpenAI planned to cut off Cursor's access on November 12 but temporarily extended it without saying until when. If you used Cursor for GPT, plan for that.",
          },
        ],
      },
      {
        title: "What stayed the same",
        blocks: [
          {
            list: [
              "The editor itself, based on VS Code: files, code, chat and every agent edit highlighted.",
              "Project rules in `.cursor/rules` (`.mdc` files) and `AGENTS.md` still work. The terminal version also reads `.grok/rules`.",
              "Cloud agents and pull request review, but only on Premium and above.",
            ],
          },
        ],
      },
      {
        title: "Should you stay on Grok Build",
        blocks: [
          {
            list: [
              "Stay if you like working in the editor and Grok models suit you.",
              "Switch if you used Cursor for Claude or GPT models: they are now billed separately, and Claude Code or Codex itself is better value.",
              "Switch if you want predictability: in 2026 Cursor changed its owner, its plans and its name.",
            ],
          },
          {
            p: "The most popular replacements are Claude Code and Codex. Both have VS Code extensions, so you can keep a familiar editor. I compare them in [Claude Code vs Codex](/articles/claude-code-vs-codex), including how to run them on local models with Ollama.",
          },
        ],
      },
      {
        title: "How to move your settings from Cursor",
        blocks: [
          {
            list: [
              "Move your rules from `.cursor/rules` into `AGENTS.md` at the project root: Codex and many other agents read it.",
              "For Claude Code, create `CLAUDE.md`: the easiest way is to run `/init` in the project and then add your rules.",
              "MCP servers are set up separately in each agent, so list your connected services in advance.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Was Cursor shut down?",
        a: "No. On November 30, 2026, it was renamed Grok Build. You can still download the editor from cursor.com.",
      },
      {
        q: "How much does Grok Build cost?",
        a: "There is a free plan. Paid plans: Plus at $8, Premium at $30, Super at $100 and Ultra at $200 a month. Cloud agents start with Premium.",
      },
      {
        q: "Can I use Claude models in Grok Build?",
        a: "Yes, but other companies' models, including Claude, are billed separately and are not covered by the subscription.",
      },
      {
        q: "What should I use instead of Cursor?",
        a: "Most often Claude Code or Codex; both have VS Code extensions.",
      },
    ],
    ctaTitle: "I can help you switch",
    ctaText: "Message me: we'll go over your project and set up Claude Code or Codex so the move takes one evening.",
  },
}
