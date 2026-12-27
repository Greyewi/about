import type { CvText } from '../types'
import { numberOfYears } from '../structure'

export const cv: CvText = {
  about: `Web developer with over ${numberOfYears('2015')} years of experience: ${numberOfYears('2016')} in frontend and ${numberOfYears('2019')} in full-stack.
            I have built CRMs, user accounts, admin panels, integrations, chats, decentralized apps and AI projects.
            I work comfortably in Agile teams using Scrum or Kanban.
            I like to automate anything repetitive and enjoy challenging work.`,
  education: {
    name: 'Perm State Pedagogical University',
    description: "2010 - 2016 Master's degree, Information Science Education",
    gradeLevel: 'Diploma with honours',
  },
  skills: {
    'js':             { name: 'JS',              description: 'ES++' },
    'react':          { name: 'React',           description: 'Hooks, SSR, Concurrent mode+' },
    'state-managers': { name: 'State managers',  description: 'Redux & toolkit, Context, React/query' },
    'styles':         { name: 'Styles',          description: 'CSS-modules, MUI, Open-Props, SASS, Emotion' },
    'typescript':     { name: 'TypeScript',      description: 'V5' },
    'nodejs':         { name: 'Node JS',         description: 'Express, Nest.js, PrismaORM' },
    'system-design':  { name: 'System Design',   description: 'SOLID, YAGNI, Patterns (OOP and FP)' },
    'qa':             { name: 'Q/A engineering', description: 'Jest, RTL, Playwright, Vitest' },
    'databases':      { name: 'Databases',       description: 'SQL, Posgress, MongoDB, Redis, *MQ' },
    'architecture':   { name: 'Architecture',    description: 'Workspaces, Monorepo, NX, Lerna' },
    'devops':         { name: 'DevOps',          description: 'Nginx, Docker, Bash, CI/CD' },
    'english':        { name: 'English',         description: 'B2+' },
  },
  experience: {
    'tonstakers': {
      jobName: 'TS/JS Web3 Fullstack Engineer ',
      companyName: 'Tonstakers',
      description: <ul>
        <li>Contributed to the company&apos;s core projects, in particular optimizing performance and refactoring the codebase.</li>
        <li>Delivered with AI a pixel-perfect landing page matching the provided design specifications.</li>
        <li>Implemented integrations with third-party Web3 services to extend product functionality.</li>
      </ul>,
    },
    'play-to-earn': {
      jobName: 'Lead Full Stack Web3 Engineer',
      companyName: 'Play to Earn LTD',
      description: <ul>
        <li>Led the development cycle by planning scrum sprints, coordinating task execution, supporting the team throughout delivery, and facilitating releases.</li>
        <li>Configured and managed GitLab Continuous Integration (CI) to ensure seamless code deployment and testing.</li>
        <li>Developed a trading bot system on the Solana blockchain.</li>
        <li>Successfully refactored the existing legacy codebase, enhancing efficiency and maintainability.</li>
        <li>Implemented Walletconnect v2 authentication and developed a parser for Ethereum blocks using web3 and web sockets, improving overall connectivity and data handling.</li>
        <li>Conducted a comprehensive system audit and integrated the findings with Telegram for streamlined reporting.</li>
        <li>Designed and developed an internal NFT marketplace, statistics page, and crafting system, providing valuable tools for user engagement.</li>
      </ul>,
    },
    'mentor': {
      jobName: 'IT Mentor',
      companyName: 'Self-employed',
      description: <ul>
        <li>Teach web development from scratch and prepare developers of any level for technical interviews.</li>
        <li>My students work at Yandex, Sber, T-Bank, Ozon, Wildberries, Uber, and Disney.</li>
        <li>Consult teams: project audits, code reviews, and architecture improvements.</li>
        <li>Run QA sessions on web UI testing and test automation.</li>
        <li>Teach Web3: wallets, transactions, and smart contracts on ETH and Solana.</li>
        <li>Help adopt AI: AI agents, prompting, vibe coding, and local models.</li>
      </ul>,
    },
    'merlion': {
      jobName: 'JS, PHP Full-Stack Developer',
      companyName: 'Merlion',
      description: <ul>
        <li>Developed the frontend components of a big-data service tailored for federal wholesale and B2B stores, enhancing user experience and functionality.</li>
        <li>Modernized numerous legacy React class components by updating them to hook components, improving performance and maintainability.</li>
        <li>Authored automated UI, end-to-end, and regression tests, ensuring quality control and stability of the application.</li>
        <li>Actively participated in Scrum activities, contributing to agile development and collaboration within the team.</li>
      </ul>,
    },
    'codabra': {
      jobName: 'JS, React and Node.js developer',
      companyName: 'Codabra',
      description: <ul>
        <li>
          Built an internal admin platform that ran the teaching process:
          CRUD over large data sets, a Google Calendar-style schedule and a salary calculator.
        </li>
        <li>
          Built a student account with course information, a workflow, a kanban board and a group chat.
        </li>
        <li>Built an interactive course showcase: https://codabra.org/schedule/msk</li>
        <li>Built a system that integrates site forms with amoCRM.</li>
        <li>Built a module that sends user and lead activity to Slack.</li>
      </ul>,
    },
    'initgroup': {
      jobName: 'JS, React developer',
      companyName: 'InitGroup (point-of-sale solutions)',
      description: <ul>
        <li>Developed an internal CRM system.</li>
        <li>Developed point-of-sale software across two iterations.</li>
      </ul>,
    },
    'ckdigital': {
      jobName: 'JS, Yii, PHP, React developer',
      companyName: 'CkDigital',
      description: <ul>
        <li>Built websites and web services for clients.</li>
        <li>Delivered many mid-sized outsourcing projects, such as a secure file-sharing service and a couple of online stores.</li>
        <li>Built a large Asana add-on that calculates employee KPIs.</li>
      </ul>,
    },
    'pspu': {
      jobName: 'Engineering Technician',
      companyName: 'Perm State Pedagogical University',
      description: <ul>
        <li>Administered internal services and supported the computer classrooms.</li>
        <li>Used the spare time in this job to freelance in IT.</li>
        <li>Did web layout and built small applications in PHP and Yii2.</li>
      </ul>,
    },
  },
}
