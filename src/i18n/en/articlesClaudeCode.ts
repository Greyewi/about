import type { ArticleId, ArticleText } from '../types'

// Claude Code articles: Windows install errors, pricing and limits, alternatives in Russia.
export const claudeCodeArticles: Partial<Record<ArticleId, ArticleText>> = {
  "claudeCodeWindowsErrors": {
    "title": "Claude Code Install Errors on Windows and How to Fix Them",
    "description": "Claude Code will not install or start on Windows: 'claude is not recognized', irm and && errors, blocked scripts, network and sign-in problems.",
    "h1": "Claude Code Installation Errors on Windows and How to Fix Them",
    "lead": "Almost every failed Claude Code install on Windows comes down to one of four causes: the command was pasted into the wrong shell, the install folder is not in PATH, PowerShell blocks scripts, or the installer cannot download the file because of the network or region. Below, each error comes with its text, its cause and the command that fixes it. Commands were checked against the official docs on December 27, 2026.",
    "sections": [
      {
        "title": "Start here: three checks",
        "blocks": [
          {
            "p": "I teach people to work with Claude Code, and I see the same failures in first sessions. Before looking for your error in the list, open a new PowerShell window and run three commands:"
          },
          {
            "code": "claude --version\nwhere.exe claude\nclaude doctor"
          },
          {
            "list": [
              "`claude --version` prints a version number if the program is installed and visible to the system.",
              "`where.exe claude` shows where the command runs from. Several lines mean several installs, and one of them should go.",
              "`claude doctor` checks the install and settings and reports what is wrong. It changes nothing."
            ]
          },
          {
            "p": "The standard install in PowerShell is `irm https://claude.ai/install.ps1 | iex`. You do not need Administrator rights. The full walkthrough is in [how to install Claude Code](/articles/claude-code-for-beginners)."
          }
        ]
      },
      {
        "title": "Table: error text and what to do",
        "blocks": [
          {
            "table": {
              "head": [
                "What you see",
                "Cause",
                "What to do"
              ],
              "rows": [
                [
                  "'claude' is not recognized as an internal or external command",
                  "The install folder is not in PATH",
                  "Open a new window, then add the folder to PATH"
                ],
                [
                  "'irm' is not recognized",
                  "You are in CMD, and the command is for PowerShell",
                  "Open PowerShell or use the CMD command"
                ],
                [
                  "The token '&&' is not a valid statement separator",
                  "The CMD command was pasted into PowerShell",
                  "Use the PowerShell command"
                ],
                [
                  "running scripts is disabled on this system",
                  "PowerShell execution policy, npm installs only",
                  "Allow scripts for your user"
                ],
                [
                  "Claude Code on Windows requires either Git for Windows (for bash) or PowerShell",
                  "Neither Git Bash nor PowerShell was found",
                  "Install Git for Windows or fix PATH"
                ],
                [
                  "Could not create SSL/TLS secure channel",
                  "Old PowerShell 5.1 without TLS 1.2",
                  "Enable TLS 1.2 and install again"
                ],
                [
                  "App unavailable in region, a 403 error, or HTML instead of the installer",
                  "Region, proxy or a temporary outage",
                  "Check the network, install with WinGet"
                ],
                [
                  "The process cannot access the file because it is being used by another process",
                  "A previous install is still running, or antivirus is scanning the file",
                  "Delete the downloads folder and retry"
                ],
                [
                  "Claude Code does not support 32-bit Windows",
                  "You opened Windows PowerShell (x86)",
                  "Open the regular PowerShell"
                ]
              ]
            }
          }
        ]
      },
      {
        "title": "'claude' is not recognized as an internal or external command",
        "blocks": [
          {
            "p": "In PowerShell the same error reads `The term 'claude' is not recognized as the name of a cmdlet`. The installer puts the program into the `.local\\bin` folder in your profile but does not change PATH itself. First close every terminal window and open a new one: windows opened before the install do not see the new command. If your terminal lives inside a code editor, restart the editor."
          },
          {
            "p": "If that did not help, check that the file exists and that the folder is in PATH:"
          },
          {
            "code": "Test-Path \"$env:USERPROFILE\\.local\\bin\\claude.exe\"\n$env:PATH -split ';' | Select-String '\\.local\\\\bin'"
          },
          {
            "p": "If the first command prints `True` and the second prints nothing, add the folder to PATH and open a new window again:"
          },
          {
            "code": "$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')\n[Environment]::SetEnvironmentVariable('PATH', (\"$currentPath;$env:USERPROFILE\\.local\\bin\" -replace ';+', ';').TrimStart(';'), 'User')"
          },
          {
            "p": "A separate case: the command disappeared right after an update. Then `claude.exe` is missing, but a backup copy sits next to it. Restore it like this:"
          },
          {
            "code": "Get-ChildItem \"$env:USERPROFILE\\.local\\bin\\claude.exe.old.*\" | Sort-Object Name | Select-Object -Last 1 | Rename-Item -NewName claude.exe"
          }
        ]
      },
      {
        "title": "The install command was pasted into the wrong shell",
        "blocks": [
          {
            "p": "Windows has two shells: PowerShell and Command Prompt (CMD). Each has its own install command and does not understand the other's."
          },
          {
            "list": [
              "`'irm' is not recognized` means you are in CMD. Open PowerShell or use the CMD command: `curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd`.",
              "`The token '&&' is not a valid statement separator` means you pasted the CMD command into PowerShell.",
              "`A parameter cannot be found that matches parameter name 'fsSL'` or `'bash' is not recognized` means you pasted the Mac and Linux command.",
              "Script text appeared on screen but nothing was installed: the command was copied without its `| iex` part."
            ]
          },
          {
            "p": "If you are not sure which shell is open, install with WinGet: `winget install Anthropic.ClaudeCode`. It works in both. Note that a WinGet install does not update itself; update it with `winget upgrade Anthropic.ClaudeCode`."
          }
        ]
      },
      {
        "title": "'running scripts is disabled on this system'",
        "blocks": [
          {
            "p": "This error appears only with npm installs: PowerShell refuses to run `npm.ps1` and `claude.ps1`. The standard `irm` installer is not affected. There are three fixes:"
          },
          {
            "list": [
              "Allow scripts for your user: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`.",
              "Call `npm.cmd` and `claude.cmd` instead of `npm` and `claude`.",
              "Install Claude Code with the standard installer, without npm. The docs recommend the same when npm reports permission errors."
            ]
          }
        ]
      },
      {
        "title": "Claude Code cannot find Git Bash or PowerShell",
        "blocks": [
          {
            "p": "The message `Claude Code on Windows requires either Git for Windows (for bash) or PowerShell` means Claude Code found no shell to run commands in. Git for Windows is optional: without it Claude Code works through PowerShell. But PowerShell has to be in PATH."
          },
          {
            "list": [
              "Add `C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\` to PATH, or install Git for Windows.",
              "If Git is installed but not detected, set its path in `settings.json` with the `CLAUDE_CODE_GIT_BASH_PATH` variable. `where.exe git` helps you find Git.",
              "The path must point to `bash.exe` or `sh.exe`. `git-bash.exe` will not work.",
              "On a work computer, company security software may block it. Then an administrator has to allow `claude.exe`, `cmd.exe` and `bash.exe`."
            ]
          },
          {
            "code": "{\n  \"env\": {\n    \"CLAUDE_CODE_GIT_BASH_PATH\": \"C:\\\\Program Files\\\\Git\\\\bin\\\\bash.exe\"\n  }\n}"
          }
        ]
      },
      {
        "title": "Network errors: TLS, proxy and region",
        "blocks": [
          {
            "p": "If the installer says `Failed to get latest version` or `Failed to download binary`, or prints a piece of HTML, it could not download the file. The specific reason follows the colon."
          },
          {
            "list": [
              "`Could not create SSL/TLS secure channel` in old PowerShell 5.1: run `[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12` and install in the same window.",
              "`unable to get local issuer certificate` or `SELF_SIGNED_CERT_IN_CHAIN` on a corporate network: add the company certificate to the Windows certificate store and set `$env:NODE_EXTRA_CA_CERTS` to its path.",
              "Corporate proxy: set `$env:HTTPS_PROXY` and `$env:HTTP_PROXY` to the proxy address before installing.",
              "`App unavailable in region` or a 403 error: the service is not available in your country. Check the [list of supported countries](https://www.anthropic.com/supported-countries)."
            ]
          },
          {
            "p": "You can test the connection to the download server with the command below. A healthy answer starts with a line containing the code 200."
          },
          {
            "code": "curl.exe -sI https://downloads.claude.ai/claude-code-releases/latest"
          }
        ]
      },
      {
        "title": "File in use, antivirus and 32-bit PowerShell",
        "blocks": [
          {
            "list": [
              "`The process cannot access the file because it is being used by another process`: a previous install is still running, or antivirus is scanning the download. Delete the downloads folder with `Remove-Item -Recurse -Force \"$env:USERPROFILE\\.claude\\downloads\"` and install again.",
              "`Claude Code does not support 32-bit Windows`: you opened Windows PowerShell (x86). Open the regular PowerShell. Windows itself must be 64-bit, version 10 (1809) or newer.",
              "The `claude` command opens the Claude Desktop app: an old version of the app registered that name. Update Claude Desktop."
            ]
          },
          {
            "p": "You can check that the file is genuine with `Get-AuthenticodeSignature`: the program is signed by Anthropic, PBC. The docs give no official advice on adding Claude Code to antivirus exclusions."
          }
        ]
      },
      {
        "title": "Sign-in errors",
        "blocks": [
          {
            "list": [
              "The browser did not open: press `c` to copy the sign-in link and open it yourself.",
              "`That doesn't look like the full code`: the code was copied partially. You need all of it, including the part after `#`.",
              "`OAuth error: Invalid code`: the code expired, start the sign-in again.",
              "Sign-in fails or pasting does not work: sign out with `/logout` and restart `claude`, or run `claude auth login`.",
              "`API Error: 403 Request not allowed`: check that your subscription is paid. The free plan does not include Claude Code.",
              "Claude Code keeps asking you to sign in: check the date and time on your computer."
            ]
          }
        ]
      },
      {
        "title": "Errors in WSL",
        "blocks": [
          {
            "p": "Claude Code does not need WSL, but if you work in it, install the Linux version inside WSL with `curl -fsSL https://claude.ai/install.sh | bash`."
          },
          {
            "list": [
              "`exec: node: not found`: WSL picked up Node.js from Windows. `which node` and `which npm` show the path; if it starts with `/mnt/c/`, install Node.js inside Linux.",
              "`cannot execute binary file: Exec format error`: you are on WSL 1. Convert the distribution with `wsl --set-version <DistroName> 2`.",
              "Project search is slow: the project sits on the Windows drive under `/mnt/c`. Move it to your Linux home folder."
            ]
          }
        ]
      },
      {
        "title": "How to uninstall Claude Code and install it again",
        "blocks": [
          {
            "p": "If nothing helped, remove the program and install it again. These two commands remove the program itself; settings and history stay:"
          },
          {
            "code": "Remove-Item -Path \"$env:USERPROFILE\\.local\\bin\\claude.exe\" -Force\nRemove-Item -Path \"$env:USERPROFILE\\.local\\share\\claude\" -Recurse -Force"
          },
          {
            "p": "An old npm install is removed with `npm uninstall -g @anthropic-ai/claude-code`, a WinGet install with `winget uninstall Anthropic.ClaudeCode`. Then open a new PowerShell window and run the install once more. Claude Code updates itself; to update manually, run `claude update`."
          }
        ]
      },
      {
        "title": "Sources",
        "blocks": [
          {
            "p": "Error texts and commands were checked against the official docs on December 27, 2026:"
          },
          {
            "list": [
              "[Troubleshoot installation](https://code.claude.com/docs/en/troubleshoot-install), Anthropic docs.",
              "[Set up Claude Code](https://code.claude.com/docs/en/setup), Anthropic docs.",
              "[Troubleshooting](https://code.claude.com/docs/en/troubleshooting), Anthropic docs."
            ]
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the claude command not found after installing?",
        "a": "The installer does not add the install folder to PATH. Open a new PowerShell window. If that does not help, add the .local\\bin folder from your profile to PATH and open a new window again."
      },
      {
        "q": "Does Claude Code need Git for Windows?",
        "a": "No, it is optional. Without Git for Windows, Claude Code runs commands through PowerShell. Git makes it easier to roll changes back, so I recommend installing it."
      },
      {
        "q": "Do I need Administrator rights?",
        "a": "No. Claude Code installs into your profile folder and does not need Administrator rights."
      },
      {
        "q": "Do I need WSL to run Claude Code on Windows?",
        "a": "No. Claude Code runs on regular Windows 10 version 1809 or newer and on Windows 11. You need WSL only if you already develop in Linux."
      },
      {
        "q": "What does claude doctor do?",
        "a": "It checks the install, the settings and the result of the last update and shows what is wrong. The command itself changes nothing."
      }
    ],
    "ctaTitle": "Still stuck?",
    "ctaText": "Message me: in a session we will install Claude Code together and build your first project."
  },
  "claudeCodePricing": {
    "title": "Claude Code Pricing and Limits: Which Plan to Choose",
    "description": "Claude Code pricing at the end of 2026: Pro at $20, Max at $100, Ultra at $200. How the 5-hour and weekly limits work and which plan to pick.",
    "h1": "Claude Code Pricing and Usage Limits: Which Plan to Choose",
    "lead": "Claude Code is included in paid Claude plans: Pro at $20 a month, Max at $100 and Ultra at $200. The free plan does not include it. Limits are not counted in messages but in the amount of work per five-hour window and per week, and Anthropic does not publish exact numbers. Below: what each plan includes, what to do when you hit a limit, and which plan I recommend to my students. Prices were checked on December 27, 2026.",
    "sections": [
      {
        "title": "Short answer: which plan to choose",
        "blocks": [
          {
            "p": "I work with Claude Code every day and teach others to use it, so this advice comes from practice:"
          },
          {
            "list": [
              "You are learning and building first projects: take Pro at $20. It is enough for learning.",
              "You develop for several hours every day: you need Max at $100 or higher. On Pro you will keep hitting the limit in the middle of a task.",
              "You work on several projects or run agents in parallel: look at Ultra at $200.",
              "You use it occasionally: you can pay as you go through the Claude Console, with no subscription."
            ]
          },
          {
            "p": "There is no reason to start with an expensive plan: you can upgrade at any moment, once the Pro limits get in your way."
          }
        ]
      },
      {
        "title": "Claude Code plans in a table",
        "blocks": [
          {
            "table": {
              "head": [
                "Plan",
                "Price per month",
                "Limits"
              ],
              "rows": [
                [
                  "Free",
                  "$0",
                  "No Claude Code"
                ],
                [
                  "Pro",
                  "$20, or $17 billed annually",
                  "Base limit: a 5-hour window and a weekly limit"
                ],
                [
                  "Max",
                  "$100",
                  "5x Pro usage"
                ],
                [
                  "Ultra",
                  "$200, monthly billing only",
                  "10x Pro usage per week; no 5-hour window for verified accounts"
                ],
                [
                  "Team, standard seat",
                  "$25 per seat, or $20 billed annually",
                  "Claude Code is included in every seat"
                ],
                [
                  "Team, premium seat",
                  "$125 per seat, or $100 billed annually",
                  "5x the usage of a standard seat"
                ]
              ]
            }
          },
          {
            "p": "Prices are in US dollars before tax, from the [Claude pricing page](https://claude.com/pricing). They change, so check the page before you pay. Companies can also get an Enterprise plan billed per seat plus usage; its terms are on the same page."
          }
        ]
      },
      {
        "title": "How Claude Code limits work",
        "blocks": [
          {
            "p": "There are two limits, and both are shared across everything you do in Claude: the chat on the website, the desktop app and Claude Code draw on the same allowance."
          },
          {
            "list": [
              "The 5-hour window. It starts with your first message, and exactly five hours later the limit resets in full.",
              "The weekly limit. It caps the total amount of work per week, even if you stayed inside every window.",
              "A separate weekly limit for the strongest model, Fable, on Max and Ultra. On Pro, Fable is paid for separately."
            ]
          },
          {
            "p": "Anthropic does not say how much that is in messages or hours: the docs give only the multipliers, 5x and 10x relative to Pro. Usage depends on the size of your project, the length of the conversation and the model, so any figure you find online, such as 40 prompts per window, is someone's estimate, not official data."
          },
          {
            "p": "To see what is left, run `/usage` in Claude Code or open Settings, then Usage, on the website."
          }
        ]
      },
      {
        "title": "What to do when you hit the limit",
        "blocks": [
          {
            "list": [
              "Wait. Claude Code shows when the limit resets, and recent versions can continue the task on their own after that.",
              "Turn on pay-as-you-go beyond the limit with `/usage-credits`. Work is then billed at API rates, and you can set a monthly spending cap.",
              "Upgrade to a higher plan.",
              "Switch models. This helps only when you have run out of a limit for one specific model. The 5-hour and weekly limits are shared across all models."
            ]
          },
          {
            "p": "A common misconception is that Max or Ultra comes with API credits you can use to keep working in Claude Code. The monthly API credits included with these plans cannot be spent in Claude Code."
          }
        ]
      },
      {
        "title": "Pay as you go through the Claude Console",
        "blocks": [
          {
            "p": "Instead of a subscription, you can add credit in the Claude Console and pay for tokens, that is, for the amount of text the model reads and writes. The minimum purchase is $5, and there are no free credits."
          },
          {
            "table": {
              "head": [
                "Model",
                "Input, per 1M tokens",
                "Output, per 1M tokens"
              ],
              "rows": [
                [
                  "Claude Fable 5.2",
                  "$8",
                  "$40"
                ],
                [
                  "Claude Opus 5.6",
                  "$4",
                  "$20"
                ],
                [
                  "Claude Sonnet 5.6",
                  "$2",
                  "$10"
                ],
                [
                  "Claude Haiku 5.5",
                  "from $0.10",
                  "from $0.50"
                ]
              ]
            }
          },
          {
            "p": "According to [Anthropic's figures](https://code.claude.com/docs/en/costs), in companies Claude Code costs on average around $13 per developer per active day and $150–250 per month. That gives a simple rule: if you write code every day, a subscription is cheaper than paying as you go. Paying as you go suits people who open Claude Code a few times a month."
          }
        ]
      },
      {
        "title": "How to make your limit last longer",
        "blocks": [
          {
            "p": "These techniques are in the official docs, and I show them to students in the first sessions:"
          },
          {
            "list": [
              "Start a new task with `/clear`. A long conversation is sent to the model in full with every message, and old topics burn the limit for nothing.",
              "Be specific: which file, what the result should be, how to check it. A vague request makes Claude read files it does not need.",
              "For complex tasks, ask for a plan first. Stopping a wrong plan is cheaper than rewriting finished code.",
              "If Claude goes the wrong way, press Esc right away instead of waiting for it to finish.",
              "For simple tasks, pick a lighter model with `/model`: Sonnet instead of Opus.",
              "Keep CLAUDE.md short, under 200 lines: it is read at the start of every session.",
              "Disable MCP servers you do not use: their descriptions also take up space in every request."
            ]
          }
        ]
      },
      {
        "title": "Is there a free option?",
        "blocks": [
          {
            "p": "No free plan includes Claude Code. The only way to run it for free is on a local model through Ollama; I show the setup in the [Claude Code vs Codex comparison](/articles/claude-code-vs-codex). Local models are weaker than Claude models and need a powerful computer."
          }
        ]
      },
      {
        "title": "Sources",
        "blocks": [
          {
            "p": "Prices and rules were checked against official pages on December 27, 2026:"
          },
          {
            "list": [
              "[Claude pricing](https://claude.com/pricing).",
              "[Use Claude Code with your Pro, Max or Ultra plan](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan), Anthropic help center.",
              "[How usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), Anthropic help center.",
              "[Manage costs in Claude Code](https://code.claude.com/docs/en/costs), Anthropic docs.",
              "[API pricing](https://platform.claude.com/docs/en/about-claude/pricing), Anthropic docs."
            ]
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Claude Code included in the free plan?",
        "a": "No. Claude Code is included in paid plans starting with Pro at $20 a month. Without a subscription you can pay as you go through the Claude Console."
      },
      {
        "q": "How many messages does Claude Code Pro give you?",
        "a": "Anthropic does not publish a message count. The limit depends on project size, conversation length and the model. Only the ratios are known: Max has 5x the Pro limit, Ultra has 10x."
      },
      {
        "q": "When does the Claude Code limit reset?",
        "a": "The 5-hour window starts with your first message, and five hours later the limit resets in full. There is also a weekly limit. The /usage command shows what is left."
      },
      {
        "q": "Is the Pro plan enough?",
        "a": "It is enough for learning and first projects. For several hours of development every day, Max at $100 or higher is more comfortable."
      },
      {
        "q": "Which is cheaper: a subscription or the API?",
        "a": "If you code every day, a subscription: by Anthropic's figures, pay-as-you-go in companies averages $150–250 per developer per month. If you use it rarely, paying as you go is cheaper."
      }
    ],
    "ctaTitle": "Want to get good at Claude Code?",
    "ctaText": "Message me: we will look at your task, pick a plan and set up your workflow so the limit lasts."
  }
}
