import React, { useState, useRef, useCallback } from "react";

// ─── Default Data ─────────────────────────────────────────────────────────────
const INIT = {
  photo: "https://via.placeholder.com/130",
  name: "Shivani Singh",
  jobTitle: "Business Development & Sales Executive | Customer Support | Client Relationship Management",
  email: "8077shivanisingh@gmail.com",
  phone: "+91-9997541895",
  location: "Agra",
  linkedin: "",
  summary:
    "Customer-focused and results-driven professional with excellent communication, sales, and relationship-building skills. Skilled at understanding customer needs, identifying opportunities, and delivering solutions that support business growth. Eager to build a successful career by creating meaningful client relationships and contributing to organizational success.",
  education: [
    { degree: "M.SC", university: "Agra University", duration: "08/2023 – 07/2025" },
    { degree: "B.SC", university: "Agra University", duration: "07/2020 – 06/2023" },
    { degree: "12th (CBSE)", university: "Shri Ji International School", duration: "06/2019 – 05/2020" },
    { degree: "10th (CBSE)", university: "Shri Ji International School", duration: "06/2017 – 05/2018" },
  ],
  skills: [
    "Business Development",
    "Sales Pitching & Persuasion",
    "Active Listening",
    "Customer Handling",
    "Problem Solving",
    "MS Office",
    "Time Management",
    "Lead Generation",
    "Email Etiquette",
    "CRM",
    "Negotiation",
    "IT Services",
  ],
  languages: [
    { lang: "English", level: "Proficient" },
    { lang: "Hindi", level: "Native" },
  ],
  hobbies: ["Public Speaking", "Business Podcasts", "Language Learning", "Reading Books", "Writing", "Volunteering"],
  experience: [
    {
      company: "Wheelseye Technology India Pvt Ltd",
      role: "Sales & Customer Support Executive",
      duration: "10/2025 – 02/2026",
      bullets: [
        "Handled inbound and outbound sales calls to generate and convert leads.",
        "Built and maintained strong client relationships to ensure customer satisfaction.",
        "Identified customer needs and pitched relevant solutions to drive business growth.",
        "Managed CRM records and followed up with prospects to close deals effectively.",
      ],
    },
  ],
  certificates: [
    "Diploma in Computer Application & Accounting (DCAA)",
    "Course on Computer Concept (CCC) – NIELIT",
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
const ResumePDF = ({ data, onNameChange }) => {
  const [d, setD] = useState({ ...INIT, ...(data || {}) });
  const photoInput = useRef();

  // generic field updater
  const set = useCallback((key, val) => {
    setD((p) => ({ ...p, [key]: val }));
    if (key === "name" && onNameChange) onNameChange(val);
  }, [onNameChange]);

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
