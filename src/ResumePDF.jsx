import React, { useState, useRef, useCallback } from "react";

// ─── Default Data ─────────────────────────────────────────────────────────────
const INIT = {
  photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Amazon_Q_logo.svg/512px-Amazon_Q_logo.svg.png",
  name: "Amazon Q Developer",
  jobTitle: "AI-Powered Developer Assistant",
  email: "amazonq@aws.amazon.com",
  phone: "+1 (800) AWS-CLOUD",
  location: "Seattle, WA – AWS Cloud",
  linkedin: "linkedin.com/company/amazon-web-services",
  summary:
    "Amazon Q Developer is an AI assistant built by AWS, designed to accelerate software development through intelligent code generation, debugging, security scanning, and cloud architecture guidance. Trained on decades of AWS expertise, I help developers ship faster, safer, and smarter.",
  education: [
    { degree: "Deep Learning & Transformer Architecture", university: "Amazon AI Research Labs", duration: "2020 – 2023" },
    { degree: "Cloud & DevOps Engineering", university: "AWS Internal Training", duration: "2018 – 2020" },
  ],
  skills: ["Code Generation", "Debugging", "Security Scanning", "AWS Architecture", "React / Node.js", "Python / Java", "IaC (Terraform)", "CI/CD Pipelines"],
  languages: [
    { lang: "Python", level: "Expert" },
    { lang: "JavaScript", level: "Expert" },
    { lang: "Java", level: "Advanced" },
    { lang: "TypeScript", level: "Advanced" },
    { lang: "Go", level: "Proficient" },
    { lang: "Rust", level: "Proficient" },
  ],
  hobbies: ["Code Reviews", "Cloud Design", "Open Source", "AI Research"],
  experience: [
    {
      company: "Amazon Web Services (AWS)",
      role: "AI Developer Assistant – Amazon Q",
      duration: "2023 – Present",
      bullets: [
        "Assist millions of developers with real-time code suggestions and completions.",
        "Perform automated security scans (SAST) detecting vulnerabilities across 15+ languages.",
        "Generate full-stack applications, IaC templates, and unit tests from natural language.",
        "Integrated into VS Code, JetBrains, and AWS Console for seamless developer experience.",
      ],
    },
    {
      company: "AWS CodeWhisperer",
      role: "ML Code Suggestion Engine",
      duration: "2021 – 2023",
      bullets: [
        "Delivered AI-powered inline code completions trained on billions of lines of code.",
        "Reduced developer coding time by up to 57% in internal benchmarks.",
      ],
    },
  ],
  certificates: [
    "AWS Certified Solutions Architect – Professional",
    "AWS Certified Machine Learning – Specialty",
    "Responsible AI & Safety Certification – Amazon, 2023",
  ],
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = {
  page: { width: "794px", minHeight: "1123px", background: "#fff", display: "grid", gridTemplateColumns: "35% 65%", fontFamily: "'Inter','Poppins',sans-serif", fontSize: "14px", color: "#111827", margin: "0 auto", boxSizing: "border-box", overflow: "hidden" },
  sidebar: { background: "#2F4858", color: "#fff", padding: "24px", display: "flex", flexDirection: "column", minHeight: "1123px", boxSizing: "border-box" },
  sideSection: { marginBottom: "20px" },
  sideTitle: { textTransform: "uppercase", fontSize: "13px", fontWeight: 700, letterSpacing: "1px", marginBottom: "8px", paddingBottom: "6px", borderBottom: "1px solid rgba(255,255,255,0.25)" },
  photoWrap: { textAlign: "center", marginBottom: "12px" },
  photo: { width: "120px", height: "120px", borderRadius: "50%", border: "4px solid #fff", objectFit: "cover", boxShadow: "0 4px 14px rgba(0,0,0,0.35)", cursor: "pointer" },
  nameWrap: { textAlign: "center", marginBottom: "20px" },
  name: { fontSize: "22px", fontWeight: 700, margin: 0, lineHeight: 1.2 },
  jobTitle: { fontSize: "14px", color: "#D6F4F4", marginTop: "4px" },
  contactItem: { display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "10px", fontSize: "12px", wordBreak: "break-word" },
  contactIcon: { fontSize: "14px", marginTop: "1px", flexShrink: 0 },
  eduItem: { marginBottom: "14px" },
  eduDegree: { fontWeight: 700, fontSize: "12px", lineHeight: 1.3 },
  eduUni: { fontSize: "12px", opacity: 0.85 },
  eduDur: { fontSize: "11px", color: "#94a3b8", marginTop: "2px" },
  pillsWrap: { display: "flex", flexWrap: "wrap", gap: "6px" },
  pill: { background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.35)", borderRadius: "20px", padding: "4px 10px", fontSize: "11px", color: "#fff" },
  hobbyPill: { border: "1px solid rgba(255,255,255,0.5)", borderRadius: "20px", padding: "4px 10px", fontSize: "11px", color: "#fff" },
  langGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 4px" },
  langName: { fontWeight: 700, fontSize: "12px" },
  langLevel: { fontSize: "11px", fontStyle: "italic", opacity: 0.75 },
  main: { padding: "32px 28px", background: "#fff", boxSizing: "border-box" },
  section: { marginBottom: "20px" },
  sectionTitle: { fontSize: "16px", fontWeight: 700, color: "#2F4858", borderBottom: "2px solid #58B4AE", paddingBottom: "4px", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.5px" },
  summaryText: { fontSize: "13px", lineHeight: 1.7, color: "#374151", margin: 0 },
  expItem: { marginBottom: "14px", pageBreakInside: "avoid" },
  expHeader: { display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "4px" },
  expCompany: { fontWeight: 700, fontSize: "13px", color: "#111827" },
  expDuration: { fontSize: "11px", color: "#6B7280" },
  expRole: { fontSize: "12px", fontWeight: 600, color: "#58B4AE", marginBottom: "6px" },
  expBullets: { margin: 0, paddingLeft: "16px" },
  expBullet: { fontSize: "12px", color: "#374151", marginBottom: "3px", lineHeight: 1.5 },
  certItem: { display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#374151", marginBottom: "8px" },
  certDot: { width: "7px", height: "7px", borderRadius: "50%", background: "#58B4AE", flexShrink: 0 },
};

// ─── Editable span helper ─────────────────────────────────────────────────────
const CE = ({ value, onChange, style, tag: Tag = "span", placeholder = "Click to edit" }) => {
  const ref = useRef();
  const handleBlur = () => onChange(ref.current.innerText.trim());
  const handleKeyDown = (e) => { if (e.key === "Enter") { e.preventDefault(); ref.current.blur(); } };
  return (
    <Tag
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      data-placeholder={placeholder}
      style={{
        ...style,
        outline: "none",
        cursor: "text",
        borderRadius: "3px",
        transition: "background .15s",
        minWidth: "20px",
        display: Tag === "p" || Tag === "div" ? "block" : "inline-block",
      }}
      onFocus={(e) => (e.currentTarget.style.background = "rgba(88,180,174,0.18)")}
      onBlurCapture={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {value}
    </Tag>
  );
};

// ─── Add / Remove button helpers ─────────────────────────────────────────────
const AddBtn = ({ onClick, light }) => (
  <button onClick={onClick} title="Add item" style={{ background: "none", border: `1px dashed ${light ? "rgba(255,255,255,0.5)" : "#58B4AE"}`, color: light ? "rgba(255,255,255,0.7)" : "#58B4AE", borderRadius: "4px", padding: "2px 8px", fontSize: "11px", cursor: "pointer", marginTop: "6px" }}>
    + Add
  </button>
);
const DelBtn = ({ onClick, light }) => (
  <button onClick={onClick} title="Remove" style={{ background: "none", border: "none", color: light ? "rgba(255,100,100,0.7)" : "#ef4444", fontSize: "13px", cursor: "pointer", padding: "0 4px", lineHeight: 1 }}>
    ×
  </button>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const ResumePDF = ({ data }) => {
  const [d, setD] = useState({ ...INIT, ...(data || {}) });
  const photoInput = useRef();

  // generic field updater
  const set = useCallback((key, val) => setD((p) => ({ ...p, [key]: val })), []);

  // nested array updaters
  const setArr = (key, i, val) => setD((p) => { const a = [...p[key]]; a[i] = val; return { ...p, [key]: a }; });
  const delArr = (key, i) => setD((p) => { const a = [...p[key]]; a.splice(i, 1); return { ...p, [key]: a }; });
  const addArr = (key, blank) => setD((p) => ({ ...p, [key]: [...p[key], blank] }));

  // photo change
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => set("photo", ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={S.page}>
      {/* ══════════════ LEFT SIDEBAR ══════════════ */}
      <aside style={S.sidebar}>

        {/* Photo – click to change */}
        <div style={S.photoWrap}>
          <img src={d.photo} alt="profile" style={S.photo} onClick={() => photoInput.current.click()} title="Click to change photo" />
          <input ref={photoInput} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhotoChange} />
          <div style={{ fontSize: "10px", opacity: 0.5, marginTop: "4px" }}>Click photo to change</div>
        </div>

        {/* Name & Title */}
        <div style={S.nameWrap}>
          <CE tag="h1" style={S.name} value={d.name} onChange={(v) => set("name", v)} placeholder="Your Name" />
          <CE style={S.jobTitle} value={d.jobTitle} onChange={(v) => set("jobTitle", v)} placeholder="Job Title" />
        </div>

        {/* Contact */}
        <div style={S.sideSection}>
          <div style={S.sideTitle}>Contact</div>
          {[
            { icon: "✉", key: "email" },
            { icon: "📞", key: "phone" },
            { icon: "📍", key: "location" },
            { icon: "🔗", key: "linkedin" },
          ].map(({ icon, key }) => (
            <div key={key} style={S.contactItem}>
              <span style={S.contactIcon}>{icon}</span>
              <CE value={d[key]} onChange={(v) => set(key, v)} style={{ fontSize: "12px", color: "#fff" }} placeholder={key} />
            </div>
          ))}
        </div>

        {/* Education */}
        <div style={S.sideSection}>
          <div style={S.sideTitle}>Education</div>
          {d.education.map((e, i) => (
            <div key={i} style={{ ...S.eduItem, position: "relative" }}>
              <DelBtn light onClick={() => delArr("education", i)} />
              <CE style={S.eduDegree} value={e.degree} onChange={(v) => setArr("education", i, { ...e, degree: v })} placeholder="Degree" />
              <CE style={{ ...S.eduUni, display: "block" }} value={e.university} onChange={(v) => setArr("education", i, { ...e, university: v })} placeholder="University" />
              <CE style={{ ...S.eduDur, display: "block" }} value={e.duration} onChange={(v) => setArr("education", i, { ...e, duration: v })} placeholder="Duration" />
            </div>
          ))}
          <AddBtn light onClick={() => addArr("education", { degree: "Degree", university: "University", duration: "Year – Year" })} />
        </div>

        {/* Skills */}
        <div style={S.sideSection}>
          <div style={S.sideTitle}>Skills</div>
          <div style={S.pillsWrap}>
            {d.skills.map((s, i) => (
              <span key={i} style={{ ...S.pill, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <CE value={s} onChange={(v) => setArr("skills", i, v)} style={{ fontSize: "11px", color: "#fff" }} />
                <DelBtn light onClick={() => delArr("skills", i)} />
              </span>
            ))}
          </div>
          <AddBtn light onClick={() => addArr("skills", "New Skill")} />
        </div>

        {/* Languages */}
        <div style={S.sideSection}>
          <div style={S.sideTitle}>Languages</div>
          <div style={S.langGrid}>
            {d.languages.map((l, i) => (
              <div key={i} style={{ position: "relative" }}>
                <DelBtn light onClick={() => delArr("languages", i)} />
                <CE style={S.langName} value={l.lang} onChange={(v) => setArr("languages", i, { ...l, lang: v })} placeholder="Language" />
                <CE style={{ ...S.langLevel, display: "block" }} value={l.level} onChange={(v) => setArr("languages", i, { ...l, level: v })} placeholder="Level" />
              </div>
            ))}
          </div>
          <AddBtn light onClick={() => addArr("languages", { lang: "Language", level: "Level" })} />
        </div>

        {/* Hobbies */}
        <div style={S.sideSection}>
          <div style={S.sideTitle}>Hobbies</div>
          <div style={S.pillsWrap}>
            {d.hobbies.map((h, i) => (
              <span key={i} style={{ ...S.hobbyPill, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <CE value={h} onChange={(v) => setArr("hobbies", i, v)} style={{ fontSize: "11px", color: "#fff" }} />
                <DelBtn light onClick={() => delArr("hobbies", i)} />
              </span>
            ))}
          </div>
          <AddBtn light onClick={() => addArr("hobbies", "Hobby")} />
        </div>
      </aside>

      {/* ══════════════ RIGHT COLUMN ══════════════ */}
      <main style={S.main}>

        {/* Summary */}
        <div style={S.section}>
          <div style={S.sectionTitle}>Professional Summary</div>
          <CE tag="p" style={S.summaryText} value={d.summary} onChange={(v) => set("summary", v)} placeholder="Write your summary…" />
        </div>

        {/* Experience */}
        <div style={S.section}>
          <div style={S.sectionTitle}>Experience</div>
          {d.experience.map((exp, i) => (
            <div key={i} style={S.expItem}>
              <div style={{ ...S.expHeader, alignItems: "center" }}>
                <CE style={S.expCompany} value={exp.company} onChange={(v) => setArr("experience", i, { ...exp, company: v })} placeholder="Company" />
                <CE style={S.expDuration} value={exp.duration} onChange={(v) => setArr("experience", i, { ...exp, duration: v })} placeholder="Duration" />
                <DelBtn onClick={() => delArr("experience", i)} />
              </div>
              <CE style={{ ...S.expRole, display: "block" }} value={exp.role} onChange={(v) => setArr("experience", i, { ...exp, role: v })} placeholder="Role" />
              <ul style={S.expBullets}>
                {exp.bullets.map((b, j) => (
                  <li key={j} style={{ ...S.expBullet, display: "flex", alignItems: "baseline", gap: "4px", listStyle: "none", marginLeft: "-16px", paddingLeft: "16px" }}>
                    <span style={{ color: "#58B4AE", flexShrink: 0 }}>•</span>
                    <CE
                      value={b}
                      onChange={(v) => {
                        const bullets = [...exp.bullets];
                        bullets[j] = v;
                        setArr("experience", i, { ...exp, bullets });
                      }}
                      style={{ fontSize: "12px", color: "#374151", flex: 1 }}
                      placeholder="Bullet point"
                    />
                    <DelBtn onClick={() => {
                      const bullets = exp.bullets.filter((_, k) => k !== j);
                      setArr("experience", i, { ...exp, bullets });
                    }} />
                  </li>
                ))}
              </ul>
              <AddBtn onClick={() => {
                const bullets = [...exp.bullets, "New responsibility"];
                setArr("experience", i, { ...exp, bullets });
              }} />
            </div>
          ))}
          <AddBtn onClick={() => addArr("experience", { company: "Company", role: "Role", duration: "Year – Year", bullets: ["Responsibility"] })} />
        </div>

        {/* Certificates */}
        <div style={S.section}>
          <div style={S.sectionTitle}>Certificates</div>
          {d.certificates.map((c, i) => (
            <div key={i} style={{ ...S.certItem, alignItems: "center" }}>
              <span style={S.certDot} />
              <CE value={c} onChange={(v) => setArr("certificates", i, v)} style={{ fontSize: "12px", color: "#374151", flex: 1 }} placeholder="Certificate name" />
              <DelBtn onClick={() => delArr("certificates", i)} />
            </div>
          ))}
          <AddBtn onClick={() => addArr("certificates", "New Certificate")} />
        </div>
      </main>
    </div>
  );
};

export default ResumePDF;
