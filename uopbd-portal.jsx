import { useState, useEffect, useRef } from "react";

const GREEN = "#006A4E";
const RED = "#F42A41";
const DARK = "#0a1628";
const LIGHT_BG = "#f0f7f4";

const NAV_LINKS = ["Home","About","Members","Events","Forum","Resources","Dashboard","Contact"];

const STATS = [
  { label: "Registered Members", value: 0, icon: "👥" },
  { label: "Active Students", value: 0, icon: "📚" },
  { label: "Alumni Members", value: 0, icon: "🎓" },
  { label: "Districts Covered", value: 0, icon: "📍" },
  { label: "Volunteers", value: 0, icon: "🤝" },
  { label: "Events Organized", value: 0, icon: "🗓️" },
  { label: "Mentors Available", value: 0, icon: "🌟" },
  { label: "Scholarships Shared", value: 0, icon: "🏆" },
];

const SLIDES = [
  { title: "Welcome to UoPeople Bangladesh Community", desc: "Building the largest student and alumni network across Bangladesh.", bg: `linear-gradient(135deg, ${GREEN} 0%, #004d3a 100%)` },
  { title: "Connect With Thousands of Students", desc: "Network, collaborate and grow together across every district.", bg: `linear-gradient(135deg, #1a3a5c 0%, #0a2440 100%)` },
  { title: "National Student Community", desc: "Representing all 8 divisions and 64 districts of Bangladesh.", bg: `linear-gradient(135deg, #2d1b69 0%, #1a0f3c 100%)` },
  { title: "Mentorship & Career Development", desc: "Learn from experienced students and graduates.", bg: `linear-gradient(135deg, #7c2020 0%, #4a0f0f 100%)` },
  { title: "Voice Calls, Video Meetings & Events", desc: "Communicate and collaborate from anywhere in Bangladesh.", bg: `linear-gradient(135deg, ${GREEN} 0%, #1a3a2a 100%)` },
];

const DIVISIONS = ["Dhaka","Chittagong","Rajshahi","Khulna","Barishal","Sylhet","Rangpur","Mymensingh"];
const DISTRICTS_BY_DIV = {
  Dhaka:["Dhaka","Gazipur","Narayanganj","Narsingdi","Manikganj","Munshiganj","Rajbari","Faridpur","Madaripur","Shariatpur","Gopalganj","Kishoreganj","Tangail"],
  Chittagong:["Chittagong","Cox's Bazar","Rangamati","Bandarban","Khagrachhari","Feni","Lakshmipur","Noakhali","Comilla","Chandpur","Brahmanbaria"],
  Rajshahi:["Rajshahi","Natore","Naogaon","Chapai Nawabganj","Pabna","Sirajganj","Bogra","Joypurhat"],
  Khulna:["Khulna","Bagerhat","Satkhira","Jessore","Narail","Magura","Jhenaidah","Kushtia","Chuadanga","Meherpur"],
  Barishal:["Barishal","Bhola","Patuakhali","Pirojpur","Jhalokati","Barguna"],
  Sylhet:["Sylhet","Moulvibazar","Habiganj","Sunamganj"],
  Rangpur:["Rangpur","Dinajpur","Thakurgaon","Panchagarh","Nilphamari","Lalmonirhat","Kurigram","Gaibandha"],
  Mymensingh:["Mymensingh","Netrokona","Sherpur","Jamalpur"],
};

const DEGREES = ["Business Administration","Computer Science","Health Science","Education","Liberal Studies","Social Science"];
const BLOOD_GROUPS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

const FORUM_CATS = [
  { name:"Academic Support", icon:"📖", posts:0, color:GREEN },
  { name:"Scholarships", icon:"🏆", posts:0, color:"#e6a817" },
  { name:"Career Development", icon:"💼", posts:0, color:"#1a6bc4" },
  { name:"Technology", icon:"💻", posts:0, color:"#7c3aed" },
  { name:"Business", icon:"📊", posts:0, color:"#d97706" },
  { name:"Leadership", icon:"🌟", posts:0, color:RED },
  { name:"Networking", icon:"🤝", posts:0, color:"#0891b2" },
  { name:"General Discussion", icon:"💬", posts:0, color:"#6b7280" },
];

function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    if (target === 0) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const step = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          setCount(Math.floor(progress * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{count.toLocaleString()}</span>;
}

function NavBar({ active, setActive, darkMode, setDarkMode }) {
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:1000,
      background: darkMode ? "rgba(10,22,40,0.97)" : "rgba(255,255,255,0.97)",
      backdropFilter:"blur(12px)",
      borderBottom:`2px solid ${GREEN}`,
      padding:"0 1.5rem",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      height:"64px",
      boxShadow:"0 2px 20px rgba(0,106,78,0.12)"
    }}>
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        <div style={{width:40,height:40,borderRadius:"50%",background:`linear-gradient(135deg,${GREEN},${RED})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:14}}>UoP</div>
        <div>
          <div style={{fontWeight:700,fontSize:14,color:GREEN,lineHeight:1}}>UoPeople Bangladesh</div>
          <div style={{fontSize:10,color:darkMode?"#9ca3af":"#6b7280",lineHeight:1}}>Community Portal</div>
        </div>
      </div>
      <div style={{display:"flex",gap:"4px",alignItems:"center"}}>
        {NAV_LINKS.slice(0,6).map(l => (
          <button key={l} onClick={()=>setActive(l)} style={{
            padding:"6px 10px", border:"none", borderRadius:6, cursor:"pointer", fontSize:13, fontWeight:500,
            background: active===l ? GREEN : "transparent",
            color: active===l ? "#fff" : (darkMode?"#d1d5db":"#374151"),
            transition:"all 0.2s"
          }}>{l}</button>
        ))}
        <button onClick={()=>setDarkMode(!darkMode)} style={{padding:"6px 10px",border:`1px solid ${GREEN}`,borderRadius:6,cursor:"pointer",background:"transparent",color:GREEN,fontSize:13}}>
          {darkMode?"☀️":"🌙"}
        </button>
        <button onClick={()=>setActive("Register")} style={{padding:"6px 14px",border:"none",borderRadius:6,cursor:"pointer",background:`linear-gradient(135deg,${GREEN},${RED})`,color:"#fff",fontSize:13,fontWeight:600}}>
          Join Now
        </button>
      </div>
    </nav>
  );
}

function HeroSection({ setActive }) {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s+1)%SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <section style={{
      minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      background: SLIDES[slide].bg, position:"relative", overflow:"hidden", paddingTop:80,
      transition:"background 1s ease"
    }}>
      {[...Array(8)].map((_,i) => (
        <div key={i} style={{
          position:"absolute", width:40+i*20, height:40+i*20, borderRadius:"50%",
          background:"rgba(255,255,255,0.05)",
          top:`${10+i*10}%`, left:`${5+i*12}%`,
          animation:`float${i%3} ${3+i}s ease-in-out infinite alternate`
        }}/>
      ))}
      <div style={{position:"absolute",top:0,right:0,width:200,height:200,background:RED,opacity:0.1,borderRadius:"0 0 0 100%"}}/>
      <div style={{position:"absolute",bottom:0,left:0,width:150,height:150,background:GREEN,opacity:0.12,borderRadius:"0 100% 0 0"}}/>
      <div style={{textAlign:"center",padding:"2rem",maxWidth:820,position:"relative",zIndex:1}}>
        <div style={{display:"inline-block",background:"rgba(255,255,255,0.15)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.3)",borderRadius:50,padding:"6px 20px",color:"#fff",fontSize:13,marginBottom:"1.5rem",fontWeight:500}}>
          🇧🇩 Official Community Portal — University of the People Bangladesh
        </div>
        <h1 style={{color:"#fff",fontSize:"clamp(2rem,5vw,3.5rem)",fontWeight:800,lineHeight:1.15,marginBottom:"1rem",textShadow:"0 2px 20px rgba(0,0,0,0.3)"}}>
          Connecting Every University of the People Student<br/>
          <span style={{color:"#86efac"}}>Across Bangladesh</span>
        </h1>
        <p style={{color:"rgba(255,255,255,0.85)",fontSize:"1.2rem",marginBottom:"2.5rem",lineHeight:1.6}}>
          One Community. One Network. Unlimited Opportunities.
        </p>
        <div style={{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap",marginBottom:"3rem"}}>
          {[["Join Community",GREEN,"#fff"],["Register Now",RED,"#fff"],["Explore Members","transparent","#fff"],["Learn More","transparent","#fff"]].map(([label,bg,color],i) => (
            <button key={i} onClick={()=>setActive(i<=1?"Register":"Members")} style={{
              padding:"12px 24px", borderRadius:8, fontWeight:600, fontSize:14, cursor:"pointer",
              background:bg, color:color,
              border: i>=2 ? "2px solid rgba(255,255,255,0.6)" : "none",
              backdropFilter: i>=2 ? "blur(4px)" : "none",
              transition:"transform 0.2s"
            }}
            onMouseEnter={e=>e.target.style.transform="scale(1.05)"}
            onMouseLeave={e=>e.target.style.transform="scale(1)"}>{label}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:"2rem",justifyContent:"center",flexWrap:"wrap",background:"rgba(255,255,255,0.1)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:16,padding:"1.2rem 2rem"}}>
          {[["0","Members"],["64","Districts"],["0","Events"],["0","Mentors"]].map(([n,l]) => (
            <div key={l} style={{textAlign:"center"}}>
              <div style={{color:"#86efac",fontWeight:800,fontSize:"1.4rem"}}>{n}</div>
              <div style={{color:"rgba(255,255,255,0.7)",fontSize:12}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{position:"absolute",bottom:100,left:"50%",transform:"translateX(-50%)",background:"rgba(255,255,255,0.1)",backdropFilter:"blur(8px)",borderRadius:12,padding:"12px 24px",textAlign:"center",border:"1px solid rgba(255,255,255,0.2)"}}>
        <div style={{color:"#fff",fontWeight:600,fontSize:15}}>{SLIDES[slide].title}</div>
        <div style={{color:"rgba(255,255,255,0.7)",fontSize:12,marginTop:4}}>{SLIDES[slide].desc}</div>
      </div>
      <div style={{position:"absolute",bottom:50,display:"flex",gap:8}}>
        {SLIDES.map((_,i) => (
          <button key={i} onClick={()=>setSlide(i)} style={{width:i===slide?24:8,height:8,borderRadius:4,border:"none",cursor:"pointer",background:i===slide?"#fff":"rgba(255,255,255,0.4)",transition:"all 0.3s"}}/>
        ))}
      </div>
      <style>{`
        @keyframes float0 { from{transform:translateY(0px) rotate(0deg)} to{transform:translateY(-20px) rotate(10deg)} }
        @keyframes float1 { from{transform:translateY(-10px) rotate(5deg)} to{transform:translateY(15px) rotate(-5deg)} }
        @keyframes float2 { from{transform:translateY(5px) rotate(-3deg)} to{transform:translateY(-25px) rotate(8deg)} }
      `}</style>
    </section>
  );
}

function VisionSection({ darkMode }) {
  const bg = darkMode ? "#0f1f35" : "#fff";
  const cardBg = darkMode ? "#1a2d45" : LIGHT_BG;
  const text = darkMode ? "#e5e7eb" : "#1f2937";
  return (
    <section style={{background:bg,padding:"5rem 2rem"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"3rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Our Vision</span>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.8rem)",color:text,marginTop:8,fontWeight:800}}>Building Bangladesh's Strongest UoPeople Community</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",maxWidth:720,margin:"1rem auto",lineHeight:1.8,fontSize:15}}>
            "Our vision is to build the strongest University of the People community in Bangladesh by connecting students, graduates, educators, mentors, and future learners through collaboration, networking, leadership, innovation, and lifelong learning."
          </p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1.5rem"}}>
          {STATS.map((s,i) => (
            <div key={i} style={{background:cardBg,borderRadius:16,padding:"1.5rem",textAlign:"center",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,106,78,0.12)"}`,transition:"transform 0.2s,box-shadow 0.2s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 8px 30px rgba(0,106,78,0.12)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}>
              <div style={{fontSize:"2rem",marginBottom:8}}>{s.icon}</div>
              <div style={{fontSize:"2rem",fontWeight:800,color:GREEN}}>
                {s.value === 0 ? "—" : <AnimatedCounter target={s.value}/>}
              </div>
              <div style={{fontSize:13,color:darkMode?"#9ca3af":"#6b7280",marginTop:4}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection({ darkMode }) {
  const bg = darkMode ? "#0a1628" : LIGHT_BG;
  const cardBg = darkMode ? "#1a2d45" : "#fff";
  const text = darkMode ? "#e5e7eb" : "#1f2937";
  const features = [
    { title:"Community Mission", icon:"🎯", desc:"To empower every Bangladeshi student through access to quality education, mentorship, and a nationwide network of peers and professionals." },
    { title:"Why Join", icon:"💡", desc:"Gain access to exclusive events, scholarship alerts, mentors, study groups, and a verified directory of thousands of fellow students." },
    { title:"Benefits of Membership", icon:"🌟", desc:"Digital ID card, member directory access, event participation, voice & video calls, forum discussions, and resource library." },
    { title:"Community Goals", icon:"🚀", desc:"Connect all 64 districts, launch mentorship programs, host national events, and create pathways to career success for every member." },
    { title:"National Impact", icon:"🇧🇩", desc:"Representing UoPeople students from all 8 divisions, contributing to Bangladesh's digital education revolution." },
    { title:"Future Plans", icon:"🔮", desc:"Android & iOS apps, AI-powered networking, career assistance chatbot, and partnerships with leading Bangladeshi employers." },
  ];
  return (
    <section style={{background:bg,padding:"5rem 2rem"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"3rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>About Us</span>
          <h2 style={{fontSize:"clamp(1.8rem,4vw,2.8rem)",color:text,marginTop:8,fontWeight:800}}>Why This Community Matters</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"1.5rem"}}>
          {features.map((f,i) => (
            <div key={i} style={{background:cardBg,borderRadius:16,padding:"1.5rem",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`,borderLeft:`4px solid ${i%2===0?GREEN:RED}`,transition:"transform 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
              <div style={{fontSize:"1.8rem",marginBottom:8}}>{f.icon}</div>
              <h3 style={{color:text,fontWeight:700,marginBottom:8,fontSize:15}}>{f.title}</h3>
              <p style={{color:darkMode?"#9ca3af":"#6b7280",fontSize:13,lineHeight:1.7}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RegistrationSection({ darkMode }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({name:"",email:"",phone:"",gender:"",dob:"",blood:"",studentId:"",degree:"",level:"",enrollYear:"",gradYear:"",gpa:"",status:"Student",division:"",district:"",occupation:"",company:"",skills:"",linkedin:"",portfolio:"",address:"",volunteer:false,mentor:false});
  const [submitted, setSubmitted] = useState(false);
  const [memberId] = useState(() => "UOPBD-2026-" + String(Math.floor(1+Math.random()*9999)).padStart(6,"0"));
  const [secCode] = useState(() => "SEC-UOPBD-2026-" + Math.floor(100000+Math.random()*900000));

  const bg = darkMode?"#0a1628":"#fff";
  const cardBg = darkMode?"#1a2d45":LIGHT_BG;
  const text = darkMode?"#e5e7eb":"#1f2937";
  const inputStyle = {width:"100%",padding:"10px 14px",borderRadius:8,fontSize:14,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.15)"}`,background:darkMode?"#0f1f35":"#fff",color:text,outline:"none",boxSizing:"border-box"};
  const labelStyle = {fontSize:13,color:darkMode?"#9ca3af":"#6b7280",marginBottom:4,display:"block",fontWeight:500};
  const upd = (k,v) => setForm(f=>({...f,[k]:v}));
  const districts = form.division ? (DISTRICTS_BY_DIV[form.division]||[]) : [];

  if (submitted) {
    return (
      <section style={{background:bg,padding:"5rem 2rem",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{textAlign:"center",maxWidth:600}}>
          <div style={{width:80,height:80,borderRadius:"50%",background:`linear-gradient(135deg,${GREEN},${RED})`,margin:"0 auto 2rem",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem"}}>✅</div>
          <h2 style={{color:GREEN,fontWeight:800,fontSize:"2rem",marginBottom:8}}>Registration Submitted!</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginBottom:"2rem"}}>Welcome to the UoPeople Bangladesh Community, <strong style={{color:text}}>{form.name}</strong>! Your profile is awaiting admin verification.</p>
          <div style={{background:cardBg,borderRadius:20,padding:"2rem",border:`2px solid ${GREEN}`,marginBottom:"2rem"}}>
            <div style={{background:`linear-gradient(135deg,${GREEN},${RED})`,borderRadius:12,padding:"1.5rem",color:"#fff",marginBottom:"1.5rem"}}>
              <div style={{fontSize:10,opacity:0.8,letterSpacing:2,textTransform:"uppercase"}}>University of the People</div>
              <div style={{fontWeight:800,fontSize:"1rem",marginTop:4}}>Bangladesh Community Portal</div>
              <div style={{marginTop:"1.5rem",display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
                <div>
                  <div style={{fontSize:10,opacity:0.7}}>Member Name</div>
                  <div style={{fontWeight:700,fontSize:"1rem"}}>{form.name||"—"}</div>
                  <div style={{fontSize:10,opacity:0.7,marginTop:4}}>Degree Program</div>
                  <div style={{fontWeight:600,fontSize:13}}>{form.degree||"—"}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:10,opacity:0.7}}>Member ID</div>
                  <div style={{fontWeight:800,fontFamily:"monospace",fontSize:13}}>{memberId}</div>
                  <div style={{fontSize:10,opacity:0.7,marginTop:4}}>Year</div>
                  <div style={{fontWeight:600,fontSize:13}}>2026</div>
                </div>
              </div>
            </div>
            <div style={{fontSize:12,color:darkMode?"#9ca3af":"#6b7280",textAlign:"left"}}>
              <div style={{marginBottom:4}}><strong>Security Code:</strong> <code style={{color:GREEN,fontFamily:"monospace"}}>{secCode}</code></div>
              <div><strong>Status:</strong> Pending Admin Verification</div>
            </div>
          </div>
          <button onClick={()=>{setSubmitted(false);setStep(1);setForm({name:"",email:"",phone:"",gender:"",dob:"",blood:"",studentId:"",degree:"",level:"",enrollYear:"",gradYear:"",gpa:"",status:"Student",division:"",district:"",occupation:"",company:"",skills:"",linkedin:"",portfolio:"",address:"",volunteer:false,mentor:false});}} style={{padding:"12px 32px",background:GREEN,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer"}}>
            Register Another Member
          </button>
        </div>
      </section>
    );
  }

  return (
    <section style={{background:bg,padding:"5rem 2rem"}}>
      <div style={{maxWidth:800,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"3rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Join The Community</span>
          <h2 style={{fontSize:"2rem",color:text,marginTop:8,fontWeight:800}}>Member Registration</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginTop:8,fontSize:14}}>Fill in your details to become a verified member of the UoPeople Bangladesh Community.</p>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:"6px",marginBottom:"2rem",flexWrap:"wrap"}}>
          {["Personal","Academic","Location","Professional"].map((s,i) => (
            <div key={i} style={{display:"flex",alignItems:"center",gap:"6px"}}>
              <div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,background:step>i+1?GREEN:step===i+1?RED:"transparent",color:step>=i+1?"#fff":(darkMode?"#4b5563":"#9ca3af"),border:`2px solid ${step>i+1?GREEN:step===i+1?RED:(darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.1)")}`,transition:"all 0.3s"}}>
                {step>i+1?"✓":i+1}
              </div>
              <span style={{fontSize:11,color:darkMode?"#9ca3af":"#6b7280"}}>{s}</span>
              {i<3&&<div style={{width:24,height:2,background:step>i+1?GREEN:(darkMode?"rgba(255,255,255,0.1)":"rgba(0,0,0,0.1)")}}/>}
            </div>
          ))}
        </div>
        <div style={{background:cardBg,borderRadius:20,padding:"2rem",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`}}>
          {step===1 && (
            <div>
              <h3 style={{color:text,fontWeight:700,marginBottom:"1.5rem",fontSize:16}}>Personal Information</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                {[["Full Name","name","text"],["Email Address","email","email"],["Phone Number","phone","tel"],["Date of Birth","dob","date"]].map(([label,key,type]) => (
                  <div key={key}><label style={labelStyle}>{label}</label><input type={type} value={form[key]} onChange={e=>upd(key,e.target.value)} style={inputStyle} placeholder={`Enter ${label.toLowerCase()}`}/></div>
                ))}
                <div><label style={labelStyle}>Gender</label><select value={form.gender} onChange={e=>upd("gender",e.target.value)} style={inputStyle}><option value="">Select gender</option>{["Male","Female","Non-binary","Prefer not to say"].map(g=><option key={g}>{g}</option>)}</select></div>
                <div><label style={labelStyle}>Blood Group</label><select value={form.blood} onChange={e=>upd("blood",e.target.value)} style={inputStyle}><option value="">Select blood group</option>{BLOOD_GROUPS.map(b=><option key={b}>{b}</option>)}</select></div>
              </div>
            </div>
          )}
          {step===2 && (
            <div>
              <h3 style={{color:text,fontWeight:700,marginBottom:"1.5rem",fontSize:16}}>Academic Information</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                <div><label style={labelStyle}>Degree Program</label><select value={form.degree} onChange={e=>upd("degree",e.target.value)} style={inputStyle}><option value="">Select degree</option>{DEGREES.map(d=><option key={d}>{d}</option>)}</select></div>
                <div><label style={labelStyle}>Student Status</label><select value={form.status} onChange={e=>upd("status",e.target.value)} style={inputStyle}>{["Student","Alumni","Applicant","Mentor","Volunteer"].map(s=><option key={s}>{s}</option>)}</select></div>
                {[["Student ID","studentId","text"],["Academic Level","level","text"],["Enrollment Year","enrollYear","number"],["Expected Graduation","gradYear","number"],["Current GPA","gpa","number"]].map(([label,key,type]) => (
                  <div key={key}><label style={labelStyle}>{label}</label><input type={type} value={form[key]} onChange={e=>upd(key,e.target.value)} style={inputStyle} placeholder={`Enter ${label.toLowerCase()}`}/></div>
                ))}
              </div>
            </div>
          )}
          {step===3 && (
            <div>
              <h3 style={{color:text,fontWeight:700,marginBottom:"1.5rem",fontSize:16}}>Location Information</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                <div><label style={labelStyle}>Division</label><select value={form.division} onChange={e=>{upd("division",e.target.value);upd("district","")}} style={inputStyle}><option value="">Select division</option>{DIVISIONS.map(d=><option key={d}>{d}</option>)}</select></div>
                <div><label style={labelStyle}>District</label><select value={form.district} onChange={e=>upd("district",e.target.value)} style={inputStyle} disabled={!form.division}><option value="">Select district</option>{districts.map(d=><option key={d}>{d}</option>)}</select></div>
              </div>
              <div style={{marginTop:"1rem"}}><label style={labelStyle}>Current Address</label><textarea value={form.address} onChange={e=>upd("address",e.target.value)} style={{...inputStyle,minHeight:80,resize:"vertical"}} placeholder="Enter your full current address"/></div>
            </div>
          )}
          {step===4 && (
            <div>
              <h3 style={{color:text,fontWeight:700,marginBottom:"1.5rem",fontSize:16}}>Professional & Community Information</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                {[["Occupation","occupation","text"],["Company / Organization","company","text"],["LinkedIn Profile","linkedin","url"],["Portfolio Website","portfolio","url"]].map(([label,key,type]) => (
                  <div key={key}><label style={labelStyle}>{label}</label><input type={type} value={form[key]} onChange={e=>upd(key,e.target.value)} style={inputStyle} placeholder={`Enter ${label.toLowerCase()}`}/></div>
                ))}
              </div>
              <div style={{marginTop:"1rem"}}><label style={labelStyle}>Skills (comma separated)</label><input type="text" value={form.skills} onChange={e=>upd("skills",e.target.value)} style={inputStyle} placeholder="e.g. Python, Marketing, Leadership"/></div>
              <div style={{display:"flex",gap:"2rem",marginTop:"1.5rem"}}>
                {[["volunteer","Interested in Volunteering 🤝"],["mentor","Interested in Mentoring 🌟"]].map(([key,label]) => (
                  <label key={key} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:14,color:text}}>
                    <input type="checkbox" checked={form[key]} onChange={e=>upd(key,e.target.checked)} style={{width:16,height:16}}/>
                    {label}
                  </label>
                ))}
              </div>
            </div>
          )}
          <div style={{display:"flex",justifyContent:"space-between",marginTop:"2rem"}}>
            {step>1
              ? <button onClick={()=>setStep(s=>s-1)} style={{padding:"10px 24px",border:`1px solid ${GREEN}`,borderRadius:8,color:GREEN,background:"transparent",fontSize:14,cursor:"pointer",fontWeight:500}}>← Back</button>
              : <div/>}
            {step<4
              ? <button onClick={()=>setStep(s=>s+1)} style={{padding:"10px 24px",background:GREEN,color:"#fff",border:"none",borderRadius:8,fontSize:14,cursor:"pointer",fontWeight:600}}>Continue →</button>
              : <button onClick={()=>setSubmitted(true)} style={{padding:"10px 32px",background:`linear-gradient(135deg,${GREEN},${RED})`,color:"#fff",border:"none",borderRadius:8,fontSize:14,cursor:"pointer",fontWeight:600}}>Submit Registration ✓</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

function MembersSection({ darkMode }) {
  const bg = darkMode?"#0a1628":LIGHT_BG;
  const cardBg = darkMode?"#1a2d45":"#fff";
  const text = darkMode?"#e5e7eb":"#1f2937";
  return (
    <section style={{background:bg,padding:"5rem 2rem",minHeight:"60vh"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Member Directory</span>
          <h2 style={{fontSize:"2rem",color:text,marginTop:8,fontWeight:800}}>Our Community Members</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginTop:8,fontSize:14}}>Search and connect with verified students, alumni, mentors, and volunteers across Bangladesh.</p>
        </div>
        <div style={{display:"flex",gap:"12px",marginBottom:"2rem",flexWrap:"wrap"}}>
          <input placeholder="🔍 Search by name, skill, or ID…" style={{flex:1,minWidth:220,padding:"10px 14px",borderRadius:8,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.12)"}`,background:darkMode?"#0f1f35":"#fff",color:text,fontSize:14,outline:"none"}}/>
          <select style={{padding:"10px 14px",borderRadius:8,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.12)"}`,background:darkMode?"#0f1f35":"#fff",color:text,fontSize:14}}>
            <option value="">All Divisions</option>{DIVISIONS.map(d=><option key={d}>{d}</option>)}
          </select>
          <select style={{padding:"10px 14px",borderRadius:8,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.12)"}`,background:darkMode?"#0f1f35":"#fff",color:text,fontSize:14}}>
            <option value="">All Degrees</option>{DEGREES.map(d=><option key={d}>{d}</option>)}
          </select>
          <select style={{padding:"10px 14px",borderRadius:8,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.12)"}`,background:darkMode?"#0f1f35":"#fff",color:text,fontSize:14}}>
            <option value="">All Status</option>{["Student","Alumni","Mentor","Volunteer"].map(s=><option key={s}>{s}</option>)}
          </select>
        </div>
        <div style={{background:cardBg,borderRadius:20,padding:"4rem 2rem",textAlign:"center",border:`2px dashed ${darkMode?"rgba(255,255,255,0.12)":"rgba(0,106,78,0.2)"}`}}>
          <div style={{fontSize:"4rem",marginBottom:"1rem"}}>👥</div>
          <h3 style={{color:text,fontWeight:700,fontSize:"1.3rem",marginBottom:8}}>No Members Yet</h3>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",fontSize:14,marginBottom:"1.5rem",maxWidth:400,margin:"0 auto 1.5rem"}}>
            The member directory is empty. Be the first to join and inspire others across Bangladesh to sign up!
          </p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,padding:"10px 20px",borderRadius:8,background:darkMode?"rgba(255,255,255,0.05)":"rgba(0,106,78,0.06)",fontSize:13,color:darkMode?"#9ca3af":"#6b7280"}}>
              📍 All 64 districts — waiting for members
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8,padding:"10px 20px",borderRadius:8,background:darkMode?"rgba(255,255,255,0.05)":"rgba(0,106,78,0.06)",fontSize:13,color:darkMode?"#9ca3af":"#6b7280"}}>
              🎓 All degree programs — waiting for members
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EventsSection({ darkMode }) {
  const bg = darkMode?"#0f1f35":LIGHT_BG;
  const cardBg = darkMode?"#1a2d45":"#fff";
  const text = darkMode?"#e5e7eb":"#1f2937";
  return (
    <section style={{background:bg,padding:"5rem 2rem",minHeight:"60vh"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Events</span>
          <h2 style={{fontSize:"2rem",color:text,marginTop:8,fontWeight:800}}>Upcoming Community Events</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginTop:8,fontSize:14}}>Webinars, workshops, meetups, and conferences — all in one place.</p>
        </div>
        <div style={{display:"flex",gap:"12px",marginBottom:"2rem",flexWrap:"wrap"}}>
          <input placeholder="🔍 Search events…" style={{flex:1,minWidth:220,padding:"10px 14px",borderRadius:8,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.12)"}`,background:darkMode?"#0f1f35":"#fff",color:text,fontSize:14,outline:"none"}}/>
          <select style={{padding:"10px 14px",borderRadius:8,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.12)"}`,background:darkMode?"#0f1f35":"#fff",color:text,fontSize:14}}>
            <option>All Types</option>{["Webinar","Workshop","Talk","Networking","Conference"].map(t=><option key={t}>{t}</option>)}
          </select>
        </div>
        <div style={{background:cardBg,borderRadius:20,padding:"4rem 2rem",textAlign:"center",border:`2px dashed ${darkMode?"rgba(255,255,255,0.12)":"rgba(0,106,78,0.2)"}`}}>
          <div style={{fontSize:"4rem",marginBottom:"1rem"}}>🗓️</div>
          <h3 style={{color:text,fontWeight:700,fontSize:"1.3rem",marginBottom:8}}>No Events Scheduled Yet</h3>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",fontSize:14,maxWidth:420,margin:"0 auto 1.5rem"}}>
            Events will appear here once admins publish them. Check back soon — community meetups, webinars, and workshops are being planned!
          </p>
          <div style={{display:"inline-flex",gap:12,flexWrap:"wrap",justifyContent:"center"}}>
            {["Webinar","Workshop","Networking","Conference"].map(t=>(
              <span key={t} style={{padding:"6px 16px",borderRadius:50,background:darkMode?"rgba(255,255,255,0.07)":"rgba(0,106,78,0.08)",fontSize:12,color:darkMode?"#9ca3af":"#6b7280"}}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ForumSection({ darkMode }) {
  const bg = darkMode?"#0a1628":"#fff";
  const cardBg = darkMode?"#1a2d45":LIGHT_BG;
  const text = darkMode?"#e5e7eb":"#1f2937";
  return (
    <section style={{background:bg,padding:"5rem 2rem"}}>
      <div style={{maxWidth:900,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Forum</span>
          <h2 style={{fontSize:"2rem",color:text,marginTop:8,fontWeight:800}}>Community Discussion Forum</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginTop:8,fontSize:14}}>Join conversations on academics, careers, scholarships, and more.</p>
        </div>
        <div style={{display:"grid",gap:"1rem"}}>
          {FORUM_CATS.map((c,i) => (
            <div key={i} style={{background:cardBg,borderRadius:12,padding:"1.2rem 1.5rem",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`,display:"flex",alignItems:"center",gap:16,cursor:"pointer",transition:"transform 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="translateX(4px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="translateX(0)"}>
              <div style={{fontSize:"1.8rem",minWidth:40,textAlign:"center"}}>{c.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,color:text,fontSize:14}}>{c.name}</div>
                <div style={{fontSize:12,color:darkMode?"#9ca3af":"#6b7280",marginTop:2}}>Start the first discussion in {c.name.toLowerCase()}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontWeight:700,color:c.color,fontSize:"1.1rem"}}>—</div>
                <div style={{fontSize:11,color:darkMode?"#9ca3af":"#6b7280"}}>no posts yet</div>
              </div>
              <div style={{color:darkMode?"#9ca3af":"#d1d5db",fontSize:18}}>›</div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:"2rem"}}>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",fontSize:13}}>Be the first to post! Register as a member to start discussions.</p>
        </div>
      </div>
    </section>
  );
}

function DashboardSection({ darkMode }) {
  const bg = darkMode?"#0a1628":LIGHT_BG;
  const cardBg = darkMode?"#1a2d45":"#fff";
  const text = darkMode?"#e5e7eb":"#1f2937";
  const metrics = [
    {label:"Total Members",value:0,note:"No members yet",icon:"👥",color:GREEN},
    {label:"Online Now",value:0,note:"—",icon:"🟢",color:"#22c55e"},
    {label:"New This Month",value:0,note:"—",icon:"📈",color:"#7c3aed"},
    {label:"Events This Month",value:0,note:"None yet",icon:"🗓️",color:RED},
    {label:"Alumni Members",value:0,note:"No alumni yet",icon:"🎓",color:"#e6a817"},
    {label:"Active Mentors",value:0,note:"No mentors yet",icon:"🌟",color:"#0891b2"},
  ];
  return (
    <section style={{background:bg,padding:"5rem 2rem"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Analytics</span>
          <h2 style={{fontSize:"2rem",color:text,marginTop:8,fontWeight:800}}>Community Dashboard</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginTop:8,fontSize:14}}>Live statistics will populate here as the community grows.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1.2rem",marginBottom:"2rem"}}>
          {metrics.map((m,i) => (
            <div key={i} style={{background:cardBg,borderRadius:16,padding:"1.5rem",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <div style={{fontSize:"1.5rem"}}>{m.icon}</div>
                <span style={{fontSize:11,background:`${m.color}20`,color:m.color,padding:"2px 8px",borderRadius:50,fontWeight:600}}>{m.note}</span>
              </div>
              <div style={{fontWeight:800,fontSize:"1.8rem",color:m.color}}>—</div>
              <div style={{fontSize:12,color:darkMode?"#9ca3af":"#6b7280",marginTop:4}}>{m.label}</div>
            </div>
          ))}
        </div>
        <div style={{background:cardBg,borderRadius:16,padding:"2rem",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`}}>
          <h3 style={{color:text,fontWeight:700,marginBottom:"1.5rem",fontSize:15}}>🗺️ Members by Division</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:"1rem"}}>
            {DIVISIONS.map((div) => (
              <div key={div}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:13,color:text,fontWeight:500}}>{div}</span>
                  <span style={{fontSize:12,color:GREEN,fontWeight:600}}>0</span>
                </div>
                <div style={{height:6,background:darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.08)",borderRadius:3}}>
                  <div style={{height:"100%",width:"0%",background:`linear-gradient(90deg,${GREEN},${RED})`,borderRadius:3}}/>
                </div>
                <div style={{fontSize:11,color:darkMode?"#6b7280":"#9ca3af",marginTop:2}}>No members yet</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CommunicationSection({ darkMode }) {
  const bg = darkMode?"#0f1f35":"#fff";
  const cardBg = darkMode?"#1a2d45":LIGHT_BG;
  const text = darkMode?"#e5e7eb":"#1f2937";
  const features = [
    {icon:"💬",title:"Private Messaging",desc:"Send direct messages to any community member with file and image sharing support."},
    {icon:"👥",title:"Group Channels",desc:"Join topic-based channels for academic discussions, district groups, and announcements."},
    {icon:"📞",title:"Voice Calls",desc:"HD audio calls with mute controls, call history, and group voice room support."},
    {icon:"📹",title:"Video Meetings",desc:"HD video conferences with screen sharing, recording, and up to 50 participants."},
    {icon:"🎤",title:"Voice Notes",desc:"Record and share voice notes in any chat for quick, natural communication."},
    {icon:"📂",title:"File Sharing",desc:"Share documents, PDFs, and study materials directly within any conversation."},
  ];
  return (
    <section style={{background:bg,padding:"5rem 2rem"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Communication</span>
          <h2 style={{fontSize:"2rem",color:text,marginTop:8,fontWeight:800}}>Stay Connected, Always</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginTop:8,fontSize:14}}>Voice calls, video meetings, and messaging — all built into the platform.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"1.5rem"}}>
          {features.map((f,i) => (
            <div key={i} style={{background:cardBg,borderRadius:16,padding:"1.5rem",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`,display:"flex",gap:16,alignItems:"flex-start",transition:"transform 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
              <div style={{fontSize:"2rem",flexShrink:0}}>{f.icon}</div>
              <div>
                <h3 style={{color:text,fontWeight:700,fontSize:14,marginBottom:6}}>{f.title}</h3>
                <p style={{color:darkMode?"#9ca3af":"#6b7280",fontSize:13,lineHeight:1.6}}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop:"2.5rem",textAlign:"center"}}>
          <button style={{padding:"14px 40px",background:`linear-gradient(135deg,${GREEN},${RED})`,color:"#fff",border:"none",borderRadius:10,fontSize:15,fontWeight:700,cursor:"pointer"}}>
            Join Community & Start Connecting 🚀
          </button>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ darkMode }) {
  const bg = darkMode?"#0f1f35":"#fff";
  const cardBg = darkMode?"#1a2d45":LIGHT_BG;
  const text = darkMode?"#e5e7eb":"#1f2937";
  const inputStyle = {width:"100%",padding:"12px 16px",borderRadius:8,fontSize:14,border:`1px solid ${darkMode?"rgba(255,255,255,0.15)":"rgba(0,0,0,0.12)"}`,background:darkMode?"#0a1628":"#fff",color:text,outline:"none",boxSizing:"border-box"};
  const [sent, setSent] = useState(false);
  return (
    <section style={{background:bg,padding:"5rem 2rem"}}>
      <div style={{maxWidth:700,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <span style={{color:GREEN,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase"}}>Contact</span>
          <h2 style={{fontSize:"2rem",color:text,marginTop:8,fontWeight:800}}>Get In Touch</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",marginTop:8,fontSize:14}}>Have a question about the community? Send us a message and we'll get back to you.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem",marginBottom:"2rem"}}>
          {[
            {icon:"📧",label:"Email",value:"Contact details coming soon"},
            {icon:"📞",label:"Phone",value:"Contact details coming soon"},
            {icon:"📍",label:"Location",value:"Bangladesh 🇧🇩"},
            {icon:"🕐",label:"Response Time",value:"Within 24 hours"},
          ].map((c,i) => (
            <div key={i} style={{background:cardBg,borderRadius:12,padding:"1.2rem",border:`1px solid ${darkMode?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)"}`,display:"flex",gap:12,alignItems:"center"}}>
              <div style={{fontSize:"1.5rem"}}>{c.icon}</div>
              <div>
                <div style={{fontSize:12,color:darkMode?"#9ca3af":"#6b7280"}}>{c.label}</div>
                <div style={{fontSize:13,fontWeight:600,color:text}}>{c.value}</div>
              </div>
            </div>
          ))}
        </div>
        {sent ? (
          <div style={{background:cardBg,borderRadius:16,padding:"3rem",textAlign:"center",border:`2px solid ${GREEN}`}}>
            <div style={{fontSize:"3rem",marginBottom:"1rem"}}>✅</div>
            <h3 style={{color:GREEN,fontWeight:700,fontSize:"1.3rem",marginBottom:8}}>Message Sent!</h3>
            <p style={{color:darkMode?"#9ca3af":"#6b7280",fontSize:14}}>Thank you for reaching out. We'll respond within 24 hours.</p>
            <button onClick={()=>setSent(false)} style={{marginTop:"1.5rem",padding:"10px 28px",background:GREEN,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer"}}>Send Another</button>
          </div>
        ) : (
          <div style={{display:"grid",gap:"1rem"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
              <div><label style={{fontSize:13,color:darkMode?"#9ca3af":"#6b7280",display:"block",marginBottom:4}}>Full Name</label><input type="text" style={inputStyle} placeholder="Your name"/></div>
              <div><label style={{fontSize:13,color:darkMode?"#9ca3af":"#6b7280",display:"block",marginBottom:4}}>Email</label><input type="email" style={inputStyle} placeholder="your@email.com"/></div>
            </div>
            <div><label style={{fontSize:13,color:darkMode?"#9ca3af":"#6b7280",display:"block",marginBottom:4}}>Subject</label><input type="text" style={inputStyle} placeholder="How can we help?"/></div>
            <div><label style={{fontSize:13,color:darkMode?"#9ca3af":"#6b7280",display:"block",marginBottom:4}}>Message</label><textarea style={{...inputStyle,minHeight:120,resize:"vertical"}} placeholder="Your message…"/></div>
            <button onClick={()=>setSent(true)} style={{padding:"14px",background:`linear-gradient(135deg,${GREEN},${RED})`,color:"#fff",border:"none",borderRadius:10,fontSize:15,fontWeight:600,cursor:"pointer"}}>Send Message ✉️</button>
          </div>
        )}
      </div>
    </section>
  );
}

function Footer({ darkMode, setActive }) {
  const bg = darkMode?"#060f1e":DARK;
  return (
    <footer style={{background:bg,padding:"4rem 2rem 2rem",color:"#9ca3af"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"2rem",marginBottom:"3rem"}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:"1rem"}}>
              <div style={{width:40,height:40,borderRadius:"50%",background:`linear-gradient(135deg,${GREEN},${RED})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:14}}>UoP</div>
              <div>
                <div style={{color:"#fff",fontWeight:700,fontSize:14}}>UoPeople Bangladesh</div>
                <div style={{fontSize:11,color:"#6b7280"}}>Community Portal</div>
              </div>
            </div>
            <p style={{fontSize:13,lineHeight:1.7,color:"#6b7280"}}>The official community portal connecting every University of the People student across Bangladesh.</p>
          </div>
          <div>
            <h4 style={{color:"#fff",fontWeight:700,marginBottom:"1rem",fontSize:14}}>Quick Links</h4>
            {["Home","About","Members","Events","Forum","Resources","Dashboard"].map(l=>(
              <div key={l} style={{marginBottom:8,fontSize:13,cursor:"pointer",color:"#6b7280",transition:"color 0.2s"}} onClick={()=>setActive(l)} onMouseEnter={e=>e.target.style.color=GREEN} onMouseLeave={e=>e.target.style.color="#6b7280"}>{l}</div>
            ))}
          </div>
          <div>
            <h4 style={{color:"#fff",fontWeight:700,marginBottom:"1rem",fontSize:14}}>Community</h4>
            {["Register as Member","Volunteer Opportunities","Mentorship Program","Scholarship Resources","Career Support","Events Calendar"].map(l=>(
              <div key={l} style={{marginBottom:8,fontSize:13,cursor:"pointer",color:"#6b7280",transition:"color 0.2s"}} onMouseEnter={e=>e.target.style.color=GREEN} onMouseLeave={e=>e.target.style.color="#6b7280"}>{l}</div>
            ))}
          </div>
          <div>
            <h4 style={{color:"#fff",fontWeight:700,marginBottom:"1rem",fontSize:14}}>Contact & Social</h4>
            <div style={{fontSize:13,marginBottom:8,color:"#6b7280"}}>📧 To be added by admin</div>
            <div style={{fontSize:13,marginBottom:8,color:"#6b7280"}}>📞 To be added by admin</div>
            <div style={{fontSize:13,marginBottom:"1rem",color:"#6b7280"}}>📍 Bangladesh 🇧🇩</div>
            <div style={{display:"flex",gap:8}}>
              {["FB","TW","LI","YT","IG"].map(s=>(
                <div key={s} style={{width:32,height:32,borderRadius:6,background:"rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#9ca3af",cursor:"pointer",transition:"all 0.2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.background=GREEN;e.currentTarget.style.color="#fff"}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.08)";e.currentTarget.style.color="#9ca3af"}}>{s}</div>
              ))}
            </div>
          </div>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.08)",paddingTop:"1.5rem",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,fontSize:12}}>
          <div>© 2026 University of the People Bangladesh Community Portal. All rights reserved.</div>
          <div style={{display:"flex",gap:"1.5rem"}}>
            {["Privacy Policy","Terms & Conditions","Cookie Policy"].map(l=>(
              <span key={l} style={{cursor:"pointer",color:"#9ca3af",transition:"color 0.2s"}} onMouseEnter={e=>e.target.style.color=GREEN} onMouseLeave={e=>e.target.style.color="#9ca3af"}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("Home");
  const [darkMode, setDarkMode] = useState(false);
  const bg = darkMode?"#0a1628":"#ffffff";

  const sections = {
    Home: <>
      <HeroSection setActive={setActive}/>
      <VisionSection darkMode={darkMode}/>
      <AboutSection darkMode={darkMode}/>
      <CommunicationSection darkMode={darkMode}/>
    </>,
    About: <AboutSection darkMode={darkMode}/>,
    Members: <MembersSection darkMode={darkMode}/>,
    Register: <RegistrationSection darkMode={darkMode}/>,
    Events: <EventsSection darkMode={darkMode}/>,
    Forum: <ForumSection darkMode={darkMode}/>,
    Dashboard: <DashboardSection darkMode={darkMode}/>,
    Resources: (
      <section style={{background:bg,minHeight:"65vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"5rem 2rem"}}>
        <div style={{textAlign:"center",maxWidth:480}}>
          <div style={{fontSize:"4rem",marginBottom:"1rem"}}>📚</div>
          <h2 style={{color:darkMode?"#e5e7eb":"#1f2937",fontWeight:800,fontSize:"2rem",marginBottom:8}}>Resource Library</h2>
          <p style={{color:darkMode?"#9ca3af":"#6b7280",fontSize:14,lineHeight:1.7,marginBottom:"2rem"}}>Study materials, career guides, scholarship templates, and community documents will be uploaded here by admins. Check back soon!</p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginBottom:"1.5rem"}}>
            {["Study Materials","Career Guides","Scholarship Resources","Templates","Community Docs"].map(t=>(
              <span key={t} style={{padding:"6px 16px",borderRadius:50,background:darkMode?"rgba(255,255,255,0.08)":"rgba(0,106,78,0.08)",fontSize:12,color:darkMode?"#9ca3af":"#6b7280"}}>{t}</span>
            ))}
          </div>
          <button onClick={()=>setActive("Register")} style={{padding:"12px 32px",background:GREEN,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:600,cursor:"pointer"}}>Register to Get Early Access</button>
        </div>
      </section>
    ),
    Contact: <ContactSection darkMode={darkMode}/>,
  };

  return (
    <div style={{background:bg,minHeight:"100vh",fontFamily:"system-ui,sans-serif"}}>
      <NavBar active={active} setActive={setActive} darkMode={darkMode} setDarkMode={setDarkMode}/>
      <div style={{paddingTop:active==="Home"?0:64}}>
        {sections[active] || sections["Home"]}
      </div>
      <Footer darkMode={darkMode} setActive={setActive}/>
    </div>
  );
}
