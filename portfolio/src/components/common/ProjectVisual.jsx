const backgrounds = {
  events: "linear-gradient(145deg, #0b1a33 0%, #050d1d 100%)",
  health: "linear-gradient(145deg, #07212c 0%, #06121f 100%)",
  career: "linear-gradient(145deg, #0a1b38 0%, #060f21 100%)",
  admin: "linear-gradient(145deg, #141737 0%, #080d20 100%)",
  blockchain: "linear-gradient(145deg, #111637 0%, #060b1d 100%)",
};

function EventsMock() {
  return (
    <>
      <div className="mock-top">
        <div>
          <div className="mock-title">Fusion 2K26</div>
          <div className="mock-sub">Event operations</div>
        </div>
        <span className="mock-pill">live</span>
      </div>
      <div className="mock-stats">
        <div className="mock-stat">
          <b>3,000+</b>
          <span>Users</span>
        </div>
        <div className="mock-stat">
          <b>35</b>
          <span>Days</span>
        </div>
        <div className="mock-stat">
          <b>06</b>
          <span>Modules</span>
        </div>
      </div>
      <div className="mock-rows">
        {[
          ["Registered", "w-85", "w-55"],
          ["Paid", "w-70", "w-40"],
          ["Certified", "w-85", "w-55"],
        ].map(([chip, w1, w2]) => (
          <div className="mock-row" key={chip}>
            <span className="mock-square" />
            <div className="mock-lines">
              <span className={`mock-line ${w1}`} />
              <span className={`mock-line ${w2}`} />
            </div>
            <span className="mock-chip">{chip}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function HealthMock() {
  return (
    <>
      <div className="mock-top">
        <div>
          <div className="mock-title">NutriVedha</div>
          <div className="mock-sub">AI wellness</div>
        </div>
        <span className="mock-pill">AI</span>
      </div>
      <div className="mock-health">
        <div className="mock-ring">
          <b>
            82<span>%</span>
          </b>
        </div>
        <div className="mock-health-copy">
          <span className="mock-line w-85 accent" />
          <span className="mock-line w-70" />
          <span className="mock-line w-55" />
          <div style={{ display: "flex", gap: 3, marginTop: 2 }}>
            <span className="mock-chip">Diet plan</span>
            <span className="mock-chip">Voice</span>
          </div>
        </div>
      </div>
      <div className="mock-chat">
        <div className="mock-bubble ai">Your personalized plan is ready — balanced and simple.</div>
        <div className="mock-bubble me">Suggest a high-protein breakfast.</div>
      </div>
    </>
  );
}

function CareerMock() {
  const steps = [
    ["Frontend fundamentals", "done"],
    ["Build 2 real projects", "done"],
    ["Mock interviews", ""],
    ["Apply & iterate", ""],
  ];

  return (
    <>
      <div className="mock-top">
        <div>
          <div className="mock-title">Study2Skills</div>
          <div className="mock-sub">Career roadmap</div>
        </div>
        <span className="mock-pill">guided</span>
      </div>
      <div className="mock-roadmap">
        {steps.map(([label, state]) => (
          <div className={`mock-step ${state}`} key={label}>
            <span className="mock-step-dot" />
            <div className="mock-step-copy">
              <span style={{ fontSize: "0.42rem", color: "var(--ink-2)" }}>{label}</span>
              <span className="mock-chip">{state ? "done" : "next"}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mock-rows">
        <div className="mock-row">
          <span className="mock-square" />
          <div className="mock-lines">
            <span className="mock-line w-70" />
            <span className="mock-line w-40" />
          </div>
          <span className="mock-chip">Resume</span>
        </div>
      </div>
    </>
  );
}

function AdminMock() {
  return (
    <>
      <div className="mock-top">
        <div>
          <div className="mock-title">CIMS</div>
          <div className="mock-sub">Institute management</div>
        </div>
        <span className="mock-pill">roles</span>
      </div>
      <div className="mock-admin">
        <div className="mock-side">
          <span className="mock-side-item active" />
          <span className="mock-side-item" />
          <span className="mock-side-item" />
          <span className="mock-side-item" />
          <span className="mock-side-item" />
        </div>
        <div className="mock-table">
          <div className="mock-th">
            <span className="mock-sub">Students</span>
            <span className="mock-chip">Admin</span>
          </div>
          {[
            ["w-70", "Faculty"],
            ["w-55", "Fees"],
            ["w-70", "Attendance"],
            ["w-40", "Parent"],
          ].map(([width, chip]) => (
            <div className="mock-table-row" key={chip}>
              <span className="mock-square" />
              <div className="mock-lines">
                <span className={`mock-line ${width}`} />
                <span className="mock-line w-40" />
              </div>
              <span className="mock-chip">{chip}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function BlockchainMock() {
  return (
    <>
      <div className="mock-top">
        <div>
          <div className="mock-title">DeFi Lending</div>
          <div className="mock-sub">Solidity · Ethereum</div>
        </div>
        <span className="mock-pill">web3</span>
      </div>
      <div className="mock-rows">
        {[
          ["Smart contract", "Solidity"],
          ["Network", "Ethereum"],
          ["Concepts", "Web3"],
        ].map(([label, chip]) => (
          <div className="mock-row" key={label}>
            <span className="mock-square" />
            <div className="mock-lines">
              <span className="mock-line w-70" />
              <span className="mock-line w-40" />
            </div>
            <span className="mock-chip">{chip}</span>
          </div>
        ))}
      </div>
      <div className="mock-chat">
        <div className="mock-bubble ai">
          Blockchain-based application exploring decentralized lending concepts.
        </div>
      </div>
    </>
  );
}

const mockups = {
  events: EventsMock,
  health: HealthMock,
  career: CareerMock,
  admin: AdminMock,
  blockchain: BlockchainMock,
};

export default function ProjectVisual({ variant, accent, live, title }) {
  const url = (live || "preview.local").replace(/^https?:\/\//, "").replace(/\/$/, "");
  const Mock = mockups[variant] || EventsMock;

  return (
    <div
      className="project-visual"
      style={{ "--pv-accent": accent, "--pv-bg": backgrounds[variant] }}
      role="img"
      aria-label={`Illustrative interface preview for ${title}`}
    >
      <div className="pv-browser">
        <div className="pv-bar" aria-hidden="true">
          <span className="pv-dot" />
          <span className="pv-dot" />
          <span className="pv-dot" />
          <em className="pv-url">{url}</em>
        </div>
        <div className="pv-body">
          <Mock />
        </div>
      </div>
      <span className="pv-badge">UI preview</span>
    </div>
  );
}
