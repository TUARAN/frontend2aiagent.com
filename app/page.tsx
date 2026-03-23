import Image from "next/image";

const graphColumns = [
  {
    title: "全栈工程化",
    description: "从前端边界走向业务闭环，补齐服务端、数据层、部署与可观测性。",
    items: [
      "TypeScript 深水区与复杂类型建模",
      "Node.js / API 设计 / BFF",
      "数据库建模、SQL、向量数据库基础",
      "鉴权、缓存、消息队列、任务系统",
      "Docker、CI/CD、日志、Tracing、监控",
    ],
  },
  {
    title: "大模型能力栈",
    description: "理解模型、提示、上下文与评测，建立可落地的 AI 产品工程能力。",
    items: [
      "Prompt 设计与结构化输出",
      "上下文工程与 RAG 基础",
      "Function Calling / Tool Use",
      "模型评测、成本、延迟与安全",
      "多模态输入输出与工作流接入",
    ],
  },
  {
    title: "智能体编排",
    description: "从单轮问答走向可执行系统，掌握任务拆解、状态管理与多 Agent 协作。",
    items: [
      "Agent Loop 与任务规划",
      "Memory、状态机与会话设计",
      "工作流编排与人工介入节点",
      "工具协议、权限边界与审计",
      "多 Agent 分工、验证与回退",
    ],
  },
];

const roadmap = [
  {
    step: "01",
    title: "前端能力重估",
    detail: "把组件化、状态管理、交互设计，映射为 AI 产品里的流程设计、上下文组织与人机协同能力。",
  },
  {
    step: "02",
    title: "补齐后端与数据",
    detail: "不再只做页面，而是直接能交付 API、任务流、存储、鉴权和部署链路。",
  },
  {
    step: "03",
    title: "接入模型与工具",
    detail: "把 LLM、检索、工具调用、外部系统集成进一条真实可运行的业务工作流。",
  },
  {
    step: "04",
    title: "从 Demo 到生产",
    detail: "关注评测、回退、监控、权限和成本，让 Agent 系统在真实环境里可控可维护。",
  },
];

const interviewTracks = [
  "前端工程师转 AI Agent 的能力迁移题",
  "全栈系统设计题：API、数据库、任务流、部署",
  "LLM 基础题：Prompt、Context、RAG、评测",
  "Agent 编排题：计划、执行、Memory、回退",
  "场景实战题：客服、销售、运营、研发协同 Agent",
  "行为面试题：如何证明你能把 AI 真正落地",
];

export default function Home() {
  return (
    <main className="page-shell snap-shell">
      <section className="screen hero" id="top">
        <div className="hero-shell">
          <div className="hero-copy">
            <p className="eyebrow">FRONTEND TO AI AGENT ENGINEER</p>
            <h1>前端人，永不为奴！</h1>
            <p className="hero-lead">
              <span>在大模型时代，我们同时理解代码、交互与产品落地。</span>
              <span>前端工程师不是被替代的人，而是最有机会把 AI 真正做成可用系统的人。</span>
            </p>
            <div className="hero-actions">
              <a href="#graph">查看技能图谱</a>
              <a href="#interview" className="secondary">
                面试真题
              </a>
            </div>
          </div>

          <div className="hero-portrait">
            <div className="hero-portrait-frame">
              <Image
                src="https://images.unsplash.com/photo-1723538201695-2427f49cdcde?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1hbGUlMjBoZWFkc2hvdHxlbnwwfHwwfHx8MA%3D%3D&ixlib=rb-4.1.0&q=80&w=1600"
                alt="Male frontend engineer style portrait from Unsplash"
                fill
                priority
                sizes="(max-width: 980px) 100vw, 42vw"
              />
            </div>
            <p className="hero-credit">
              Photo by{" "}
              <a
                href="https://unsplash.com/s/photos/male-headshot"
                target="_blank"
                rel="noreferrer"
              >
                Paolo Resteghini / Unsplash
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="screen" id="graph">
        <div className="section-frame">
          <div className="section-header">
            <p className="eyebrow">KNOWLEDGE GRAPH</p>
            <h2>转型技能知识图谱</h2>
            <p>
              不是简单学几个 Prompt，而是建立完整的工程能力面。以全栈能力为底座，
              以大模型与智能体编排为突破口，最终走向可上线、可维护、可评测的 AI 系统开发。
            </p>
          </div>
          <div className="graph-grid">
            {graphColumns.map((column) => (
              <article className="graph-card" key={column.title}>
                <h3>{column.title}</h3>
                <p>{column.description}</p>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="screen">
        <div className="section-frame">
          <div className="section-header">
            <p className="eyebrow">ROADMAP</p>
            <h2>从前端工程师到 AI Agent 工程师的四步拆分</h2>
          </div>
          <div className="roadmap-grid">
            {roadmap.map((item) => (
              <article className="roadmap-card" key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="screen" id="interview">
        <div className="section-frame interview-section">
          <div className="section-header compact">
            <p className="eyebrow">SIMULATED INTERVIEW</p>
            <h2>仿真面试题模块</h2>
            <p>
              先放一版结构，后续可逐步扩展到 100+ 题，覆盖知识点问答、系统设计、场景实战与行为面试。
            </p>
          </div>
          <div className="interview-list">
            {interviewTracks.map((item) => (
              <div className="interview-item" key={item}>
                <span />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="screen">
        <div className="closing-banner closing-screen">
          <p>会写界面只是起点，能把模型、工具、流程和业务结果连起来，才是下一阶段的核心竞争力。</p>
        </div>
      </section>
    </main>
  );
}
