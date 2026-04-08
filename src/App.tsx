import React, { useState } from 'react';

// ── Types ──────────────────────────────────────────────────────────────────
interface Product { code:string;name:string;description:string;weight:string;price:number;qty:number;updated:string; }
interface OrderProduct { code:string;name:string;qty:number;price:number; }
interface SalesOrder { id:string;customer:string;contact:string;stage:'quotation'|'packing'|'dispatch'|'history';date:string;amount:number;products:OrderProduct[];notes:string; }
interface PurchaseOrder { id:string;supplier:string;contact:string;status:string;payment:'Paid'|'Unpaid'|'Partial';date:string;amount:number;products:OrderProduct[];notes:string; }
interface WIPBatch { batch:string;status:'In Progress'|'Completed'|'On Hold';start:string;end:string;pct:number;rawMaterials:{name:string;qty:string}[];output:{name:string;qty:string}[]; }

// ── Seed Data ──────────────────────────────────────────────────────────────
const initProducts:Product[]=[
  {code:'PRD-001',name:'Steel Rod 12mm',description:'Mild steel rod, 1m length',weight:'2.8 kg',price:145,qty:4,updated:'09 Apr 2026'},
  {code:'PRD-002',name:'Bearing 6205-ZZ',description:'Deep groove ball bearing',weight:'0.1 kg',price:89.5,qty:18,updated:'08 Apr 2026'},
  {code:'PRD-003',name:'Copper Wire 2.5mm',description:'Single-core copper conductor',weight:'5.0 kg',price:412,qty:22,updated:'07 Apr 2026'},
  {code:'PRD-004',name:'PVC Pipe 1"',description:'Schedule 40, 3m piece',weight:'1.2 kg',price:78,qty:0,updated:'06 Apr 2026'},
  {code:'PRD-005',name:'Hex Bolt M10',description:'Stainless steel, 50mm',weight:'0.04 kg',price:12.5,qty:35,updated:'05 Apr 2026'},
  {code:'PRD-006',name:'Aluminium Sheet 2mm',description:'1220x2440mm, 2mm thick',weight:'14.0 kg',price:3240,qty:82,updated:'04 Apr 2026'},
  {code:'PRD-007',name:'Motor 1.5HP 3-Phase',description:'1440 RPM induction motor',weight:'18.0 kg',price:8900,qty:14,updated:'03 Apr 2026'},
  {code:'PRD-008',name:'Control Panel Box',description:'IP65 metal enclosure 300x400',weight:'4.5 kg',price:1650,qty:56,updated:'02 Apr 2026'},
];
const initSales:SalesOrder[]=[
  {id:'SO-2047',customer:'Mehta Traders',contact:'+91 98201 44512',stage:'dispatch',date:'09 Apr',amount:124750,notes:'Urgent delivery, contact before dispatch',products:[{code:'PRD-001',name:'Steel Rod 12mm',qty:200,price:145},{code:'PRD-007',name:'Motor 1.5HP',qty:8,price:8900}]},
  {id:'SO-2046',customer:'Rajan Industries',contact:'+91 99001 23456',stage:'packing',date:'08 Apr',amount:48200,notes:'',products:[{code:'PRD-006',name:'Aluminium Sheet 2mm',qty:12,price:3240},{code:'PRD-008',name:'Control Panel Box',qty:5,price:1650}]},
  {id:'SO-2045',customer:'Patel Electricals',contact:'+91 98765 00001',stage:'quotation',date:'07 Apr',amount:23400,notes:'Customer wants 30-day credit',products:[{code:'PRD-003',name:'Copper Wire 2.5mm',qty:50,price:412},{code:'PRD-005',name:'Hex Bolt M10',qty:200,price:12.5}]},
  {id:'SO-2044',customer:'Sharma Corp',contact:'+91 77001 22334',stage:'history',date:'05 Apr',amount:87600,notes:'',products:[{code:'PRD-007',name:'Motor 1.5HP',qty:6,price:8900},{code:'PRD-001',name:'Steel Rod 12mm',qty:180,price:145}]},
];
const initPurchases:PurchaseOrder[]=[
  {id:'PO-3812',supplier:'Gupta Suppliers',contact:'+91 99887 76655',status:'Received',payment:'Paid',date:'08 Apr',amount:56000,notes:'',products:[{code:'PRD-002',name:'Bearing 6205-ZZ',qty:300,price:89.5},{code:'PRD-005',name:'Hex Bolt M10',qty:1000,price:12.5}]},
  {id:'PO-3811',supplier:'Verma Steels',contact:'+91 98000 11223',status:'Ordered',payment:'Unpaid',date:'07 Apr',amount:29000,notes:'Payment due 15 Apr',products:[{code:'PRD-001',name:'Steel Rod 12mm',qty:200,price:145}]},
  {id:'PO-3810',supplier:'National Pipes Ltd',contact:'+91 97654 32100',status:'Quotation',payment:'Partial',date:'06 Apr',amount:12480,notes:'Awaiting final quote',products:[{code:'PRD-004',name:'PVC Pipe 1"',qty:160,price:78}]},
];
const initWIP:WIPBatch[]=[
  {batch:'B-097',status:'In Progress',start:'01 Apr',end:'12 Apr',pct:70,rawMaterials:[{name:'Steel Rod 12mm',qty:'150 kg'},{name:'Aluminium Sheet 2mm',qty:'20 pcs'}],output:[{name:'Custom Frame CF-12',qty:'25 pcs'}]},
  {batch:'B-094',status:'In Progress',start:'05 Apr',end:'15 Apr',pct:40,rawMaterials:[{name:'Copper Wire 2.5mm',qty:'30 kg'},{name:'Control Panel Box',qty:'10 pcs'}],output:[{name:'Wired Panel WP-05',qty:'10 units'}]},
  {batch:'B-090',status:'Completed',start:'28 Mar',end:'04 Apr',pct:100,rawMaterials:[{name:'Bearing 6205-ZZ',qty:'200 pcs'}],output:[{name:'Gearbox Assembly GA-01',qty:'40 units'}]},
  {batch:'B-088',status:'On Hold',start:'25 Mar',end:'10 Apr',pct:20,rawMaterials:[{name:'PVC Pipe 1"',qty:'50 m'}],output:[{name:'Piping Kit PK-02',qty:'30 sets'}]},
];
const historyAll=[
  {id:'SO-2044',type:'sale',party:'Sharma Corp',amount:'₹87,600.00',status:'Dispatched',date:'05 Apr 2026'},
  {id:'PO-3809',type:'purchase',party:'Gupta Suppliers',amount:'₹45,250.00',status:'Received',date:'03 Apr 2026'},
  {id:'MFG-B-090',type:'manufacturing',party:'Batch B-090',amount:'—',status:'Completed',date:'04 Apr 2026'},
  {id:'SO-2043',type:'sale',party:'Mehta Traders',amount:'₹32,100.00',status:'Dispatched',date:'01 Apr 2026'},
  {id:'PO-3808',type:'purchase',party:'Verma Steels',amount:'₹18,800.00',status:'Received',date:'30 Mar 2026'},
  {id:'SO-2042',type:'sale',party:'Rajan Industries',amount:'₹64,400.00',status:'Dispatched',date:'28 Mar 2026'},
  {id:'MFG-B-088',type:'manufacturing',party:'Batch B-088',amount:'—',status:'Completed',date:'26 Mar 2026'},
];

// ── Design Tokens ──────────────────────────────────────────────────────────
// 60% base: deep navy #0a0f1e
// 30% surface: #111827, #1a2235
// 10% accent: violet #7c3aed → indigo #4f46e5 gradient
const C = {
  bg:       '#0a0f1e',
  bg2:      '#111827',
  bg3:      '#1a2235',
  bg4:      '#212d42',
  border:   '#1e2d45',
  border2:  '#2a3d5c',
  text:     '#f0f4ff',
  text2:    '#94a3b8',
  text3:    '#4a607a',
  // Accent — violet/indigo
  accent:   '#7c3aed',
  accent2:  '#4f46e5',
  accentSoft:'rgba(124,58,237,0.15)',
  accentText:'#c4b5fd',
  // Semantic
  green:    '#10b981',
  greenSoft:'rgba(16,185,129,0.12)',
  greenText:'#6ee7b7',
  amber:    '#f59e0b',
  amberSoft:'rgba(245,158,11,0.12)',
  amberText:'#fcd34d',
  red:      '#ef4444',
  redSoft:  'rgba(239,68,68,0.12)',
  redText:  '#fca5a5',
  blue:     '#3b82f6',
  blueSoft: 'rgba(59,130,246,0.12)',
  blueText: '#93c5fd',
  teal:     '#14b8a6',
  tealSoft: 'rgba(20,184,166,0.12)',
  tealText: '#5eead4',
};

const fmt=(n:number)=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const stageOrder:SalesOrder['stage'][]=['quotation','packing','dispatch','history'];
const stageLabel:Record<string,string>={quotation:'Quotation',packing:'Packing',dispatch:'Dispatch',history:'Completed'};

// ── Reusable Components ────────────────────────────────────────────────────

function Badge({label,color='blue'}:{label:string;color?:string}) {
  const map:Record<string,[string,string]>={
    green:[C.greenSoft,C.greenText], amber:[C.amberSoft,C.amberText],
    red:[C.redSoft,C.redText], blue:[C.blueSoft,C.blueText],
    violet:[C.accentSoft,C.accentText], teal:[C.tealSoft,C.tealText],
  };
  const [bg,clr]=map[color]||map.blue;
  return <span style={{background:bg,color:clr,padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600,letterSpacing:'0.03em',display:'inline-block'}}>{label}</span>;
}

function StageTag({stage}:{stage:string}) {
  const map:Record<string,string>={quotation:'blue',packing:'amber',dispatch:'green',history:'green',Received:'green',Ordered:'blue',Quotation:'amber',Paid:'green',Unpaid:'red',Partial:'amber'};
  return <Badge label={stageLabel[stage]||stage} color={map[stage]||'blue'} />;
}

function Btn({children,onClick,variant='default',size='md'}:{children:React.ReactNode;onClick?:()=>void;variant?:string;size?:string}) {
  const styles:Record<string,React.CSSProperties>={
    default:{background:C.bg3,border:`1px solid ${C.border2}`,color:C.text2},
    primary:{background:`linear-gradient(135deg, ${C.accent}, ${C.accent2})`,border:'none',color:'#fff',boxShadow:'0 2px 12px rgba(124,58,237,0.35)'},
    danger:{background:C.redSoft,border:`1px solid ${C.red}`,color:C.redText},
    ghost:{background:'transparent',border:`1px solid ${C.border}`,color:C.text3},
  };
  return <button style={{...(styles[variant]||styles.default),padding:size==='sm'?'5px 12px':'8px 18px',fontSize:size==='sm'?11:13,borderRadius:8,cursor:'pointer',fontFamily:'inherit',fontWeight:500,transition:'all 0.15s'}} onClick={onClick}>{children}</button>;
}

function NavItem({icon,label,active,onClick,badge}:{icon:string;label:string;active:boolean;onClick:()=>void;badge?:number}) {
  return (
    <div onClick={onClick} style={{display:'flex',alignItems:'center',gap:10,padding:'9px 16px',cursor:'pointer',fontSize:13,color:active?C.accentText:C.text2,background:active?C.accentSoft:'transparent',borderLeft:`2px solid ${active?C.accent:'transparent'}`,borderRadius:'0 8px 8px 0',margin:'1px 8px 1px 0',transition:'all 0.15s'}}>
      <div style={{width:28,height:28,borderRadius:7,background:active?C.accentSoft:C.bg3,display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,flexShrink:0}}>{icon}</div>
      <span style={{flex:1}}>{label}</span>
      {badge&&<span style={{background:C.redSoft,color:C.redText,fontSize:10,fontWeight:700,padding:'1px 6px',borderRadius:20}}>{badge}</span>}
    </div>
  );
}

function Input({placeholder,value,onChange,type='text',style={}}:{placeholder?:string;value?:string;onChange?:(v:string)=>void;type?:string;style?:React.CSSProperties}) {
  return <input type={type} placeholder={placeholder} value={value} onChange={e=>onChange?.(e.target.value)}
    style={{background:C.bg3,border:`1px solid ${C.border}`,borderRadius:8,padding:'9px 13px',color:C.text,fontSize:13,fontFamily:'inherit',outline:'none',width:'100%',transition:'border-color 0.15s',...style}}
    onFocus={e=>(e.target.style.borderColor=C.accent)} onBlur={e=>(e.target.style.borderColor=C.border)} />;
}

function FormGroup({label,children,full=false}:{label:string;children:React.ReactNode;full?:boolean}) {
  return <div style={{display:'flex',flexDirection:'column',gap:6,gridColumn:full?'1/-1':'auto'}}>
    <label style={{fontSize:11,fontWeight:600,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em'}}>{label}</label>
    {children}
  </div>;
}

function Card({children,style={}}:{children:React.ReactNode;style?:React.CSSProperties}) {
  return <div style={{background:C.bg2,border:`1px solid ${C.border}`,borderRadius:14,...style}}>{children}</div>;
}

// ── Dashboard ──────────────────────────────────────────────────────────────
function Dashboard() {
  const stats=[
    {label:'Total Inventory Value',val:'₹12.4L',sub:'+6.2% this month',color:C.accent,icon:'💎',trend:'↑'},
    {label:'Pending Orders',val:'8',sub:'3 sales · 5 purchases',color:C.blue,icon:'📋',trend:''},
    {label:'WIP Batches',val:'4',sub:'2 nearing deadline',color:C.amber,icon:'⚙️',trend:''},
    {label:'Products Listed',val:'142',sub:'7 low stock alerts',color:C.red,icon:'📦',trend:''},
  ];
  const bars=[40,65,50,80,100,70,30];
  const days=['M','T','W','T','F','S','S'];
  return (
    <div>
      {/* Stat Cards */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,marginBottom:24}}>
        {stats.map(s=>(
          <div key={s.label} style={{background:C.bg2,border:`1px solid ${C.border}`,borderRadius:14,padding:20,borderTop:`3px solid ${s.color}`,position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',top:16,right:16,width:36,height:36,borderRadius:10,background:`${s.color}20`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16}}>{s.icon}</div>
            <div style={{fontSize:11,color:C.text3,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:10}}>{s.label}</div>
            <div style={{fontSize:28,fontWeight:700,color:C.text,fontFamily:'monospace',letterSpacing:'-0.02em'}}>{s.val}</div>
            <div style={{fontSize:12,marginTop:6,color:s.color,fontWeight:500}}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
        {/* Activity Feed */}
        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:16,display:'flex',alignItems:'center',gap:8}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:C.accent,display:'inline-block'}}/>Recent Activity
          </div>
          {[
            {dot:C.green,text:'SO-2047 dispatched to Mehta Traders',time:'2h ago',type:'sale'},
            {dot:C.blue,text:'PO-3812 received from Gupta Suppliers',time:'4h ago',type:'purchase'},
            {dot:C.amber,text:'Batch B-094 WIP started',time:'6h ago',type:'wip'},
            {dot:C.red,text:'Low stock alert: Steel Rod 12mm',time:'8h ago',type:'alert'},
            {dot:C.green,text:'SO-2046 packing completed',time:'1d ago',type:'sale'},
          ].map((a,i)=>(
            <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 0',borderBottom:i<4?`1px solid ${C.border}`:'none'}}>
              <div style={{width:8,height:8,borderRadius:'50%',background:a.dot,flexShrink:0,boxShadow:`0 0 6px ${a.dot}60`}}/>
              <div style={{fontSize:13,color:C.text2,flex:1,lineHeight:1.4}}>{a.text}</div>
              <div style={{fontSize:11,color:C.text3,whiteSpace:'nowrap'}}>{a.time}</div>
            </div>
          ))}
        </Card>

        {/* Sales Chart */}
        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:4,display:'flex',alignItems:'center',gap:8}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:C.green,display:'inline-block'}}/>Sales This Week
          </div>
          <div style={{fontSize:12,color:C.text3,marginBottom:16}}>Total: ₹2,84,500</div>
          <div style={{display:'flex',alignItems:'flex-end',gap:8,height:100}}>
            {bars.map((h,i)=>(
              <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
                <div style={{width:'100%',height:`${h}%`,background:i===4?`linear-gradient(180deg, ${C.accent}, ${C.accent2})`:`linear-gradient(180deg, ${C.blue}80, ${C.blue}40)`,borderRadius:'5px 5px 0 0',transition:'height 0.3s'}}/>
                <div style={{fontSize:10,color:i===4?C.accentText:C.text3,fontWeight:i===4?600:400}}>{days[i]}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Low Stock */}
        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:16,display:'flex',alignItems:'center',gap:8}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:C.red,display:'inline-block'}}/>Low Stock Alerts
          </div>
          {[{n:'Steel Rod 12mm',q:4,max:200},{n:'Bearing 6205-ZZ',q:18,max:100},{n:'Copper Wire 2.5mm',q:22,max:100},{n:'PVC Pipe 1"',q:0,max:80},{n:'Hex Bolt M10',q:35,max:200}].map(s=>(
            <div key={s.n} style={{marginBottom:12}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
                <span style={{fontSize:12,color:C.text2}}>{s.n}</span>
                <span style={{fontSize:12,fontFamily:'monospace',color:s.q===0?C.redText:s.q<25?C.amberText:C.greenText,fontWeight:600}}>{s.q} left</span>
              </div>
              <div style={{height:4,background:C.bg3,borderRadius:999,overflow:'hidden'}}>
                <div style={{height:'100%',width:`${(s.q/s.max)*100}%`,background:s.q===0?C.red:s.q<25?C.amber:C.green,borderRadius:999}}/>
              </div>
            </div>
          ))}
        </Card>

        {/* Stage Pipeline */}
        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:600,color:C.text,marginBottom:16,display:'flex',alignItems:'center',gap:8}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:C.teal,display:'inline-block'}}/>Order Pipeline
          </div>
          {[{l:'Quotation',v:3,total:37,c:C.blue},{l:'Packing',v:2,total:37,c:C.amber},{l:'Dispatch',v:5,total:37,c:C.accent},{l:'Completed',v:27,total:37,c:C.green}].map(s=>(
            <div key={s.l} style={{display:'flex',alignItems:'center',gap:12,marginBottom:14}}>
              <div style={{width:80,fontSize:12,color:C.text2,flexShrink:0}}>{s.l}</div>
              <div style={{flex:1,height:8,background:C.bg3,borderRadius:999,overflow:'hidden'}}>
                <div style={{height:'100%',width:`${(s.v/s.total)*100}%`,background:s.c,borderRadius:999,boxShadow:`0 0 8px ${s.c}60`}}/>
              </div>
              <div style={{width:24,fontSize:12,fontWeight:600,color:s.c,textAlign:'right'}}>{s.v}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ── Products ───────────────────────────────────────────────────────────────
function Products() {
  const [products,setProducts]=useState<Product[]>(initProducts);
  const [search,setSearch]=useState('');
  const [showModal,setShowModal]=useState(false);
  const [form,setForm]=useState<Partial<Product>>({});

  const filtered=products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())||p.code.toLowerCase().includes(search.toLowerCase()));
  const qtyColor=(q:number)=>q===0?C.redText:q<25?C.amberText:C.greenText;
  const qtyBg=(q:number)=>q===0?C.redSoft:q<25?C.amberSoft:C.greenSoft;

  const save=()=>{
    if(!form.code||!form.name) return;
    setProducts(p=>[...p,{code:form.code!,name:form.name!,description:form.description||'',weight:(form.weight||'0')+' kg',price:form.price||0,qty:form.qty||0,updated:'09 Apr 2026'}]);
    setForm({});setShowModal(false);
  };

  return (
    <div>
      <div style={{display:'flex',gap:12,marginBottom:20,alignItems:'center'}}>
        <div style={{position:'relative',flex:1,maxWidth:340}}>
          <span style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',fontSize:14,color:C.text3}}>🔍</span>
          <Input placeholder="Search products..." value={search} onChange={setSearch} style={{paddingLeft:36}}/>
        </div>
        <div style={{marginLeft:'auto',display:'flex',gap:8}}>
          <Btn>Export CSV</Btn>
          <Btn variant="primary" onClick={()=>setShowModal(true)}>+ Add Product</Btn>
        </div>
      </div>
      <Card>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:13}}>
          <thead>
            <tr style={{background:C.bg3}}>
              {['Code','Product Name','Description','Weight','Price','Stock','Updated',''].map(h=>(
                <th key={h} style={{textAlign:'left',padding:'12px 16px',fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',color:C.text3,borderBottom:`1px solid ${C.border}`}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p,i)=>(
              <tr key={p.code} style={{borderBottom:`1px solid ${C.border}`,transition:'background 0.1s'}}
                onMouseEnter={e=>(e.currentTarget.style.background=C.bg3)}
                onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
                <td style={{padding:'13px 16px',fontFamily:'monospace',fontSize:12,color:C.accentText,fontWeight:500}}>{p.code}</td>
                <td style={{padding:'13px 16px',color:C.text,fontWeight:500}}>{p.name}</td>
                <td style={{padding:'13px 16px',color:C.text2,fontSize:12}}>{p.description}</td>
                <td style={{padding:'13px 16px',color:C.text3,fontSize:12}}>{p.weight}</td>
                <td style={{padding:'13px 16px',fontFamily:'monospace',color:C.text,fontWeight:500}}>{fmt(p.price)}</td>
                <td style={{padding:'13px 16px'}}>
                  <span style={{background:qtyBg(p.qty),color:qtyColor(p.qty),padding:'3px 10px',borderRadius:20,fontSize:12,fontFamily:'monospace',fontWeight:600}}>{p.qty}</span>
                </td>
                <td style={{padding:'13px 16px',fontSize:11,color:C.text3,fontFamily:'monospace'}}>{p.updated}</td>
                <td style={{padding:'13px 16px'}}><Btn size="sm">Edit</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {showModal&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.75)',zIndex:100,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(4px)'}}>
          <div style={{background:C.bg2,border:`1px solid ${C.border2}`,borderRadius:18,padding:30,width:560,boxShadow:`0 24px 60px rgba(0,0,0,0.5)`}}>
            <div style={{fontSize:17,fontWeight:600,color:C.text,marginBottom:6}}>Add New Product</div>
            <div style={{fontSize:13,color:C.text3,marginBottom:22}}>Fill in the product details below</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:16}}>
              <FormGroup label="Product Code"><Input placeholder="PRD-009" value={form.code||''} onChange={v=>setForm(f=>({...f,code:v}))}/></FormGroup>
              <FormGroup label="Product Name"><Input placeholder="Product name" value={form.name||''} onChange={v=>setForm(f=>({...f,name:v}))}/></FormGroup>
              <FormGroup label="Weight (kg)"><Input type="number" placeholder="0.00" value={String(form.weight||'')} onChange={v=>setForm(f=>({...f,weight:v}))}/></FormGroup>
              <FormGroup label="Price (₹)"><Input type="number" placeholder="0.00" value={String(form.price||'')} onChange={v=>setForm(f=>({...f,price:parseFloat(v)}))}/></FormGroup>
              <FormGroup label="Initial Qty"><Input type="number" placeholder="0" value={String(form.qty||'')} onChange={v=>setForm(f=>({...f,qty:parseInt(v)}))}/></FormGroup>
              <FormGroup label="Description" full>
                <textarea value={form.description||''} onChange={e=>setForm(f=>({...f,description:e.target.value}))} placeholder="Description..." style={{background:C.bg3,border:`1px solid ${C.border}`,borderRadius:8,padding:'9px 13px',color:C.text,fontSize:13,width:'100%',minHeight:72,fontFamily:'inherit',outline:'none',resize:'vertical'}}/>
              </FormGroup>
            </div>
            <div style={{display:'flex',justifyContent:'flex-end',gap:8}}>
              <Btn onClick={()=>setShowModal(false)}>Cancel</Btn>
              <Btn variant="primary" onClick={save}>Save Product</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Sales Orders ───────────────────────────────────────────────────────────
function Sales() {
  const [orders,setOrders]=useState<SalesOrder[]>(initSales);
  const [selected,setSelected]=useState(0);
  const [showModal,setShowModal]=useState(false);
  const [rows,setRows]=useState([{code:'',name:'',qty:1,price:0}]);
  const o=orders[selected];
  const stages=stageOrder.slice(0,3);

  const advance=(idx:number)=>setOrders(prev=>prev.map((o,i)=>{
    if(i!==idx) return o;
    const cur=stageOrder.indexOf(o.stage);
    return {...o,stage:stageOrder[Math.min(cur+1,stageOrder.length-1)]};
  }));

  return (
    <div>
      <div style={{display:'flex',justifyContent:'flex-end',marginBottom:16}}>
        <Btn variant="primary" onClick={()=>setShowModal(true)}>+ New Sales Order</Btn>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'300px 1fr',gap:16,height:'calc(100vh - 148px)'}}>
        {/* List */}
        <Card style={{overflow:'hidden',display:'flex',flexDirection:'column'}}>
          <div style={{padding:'12px 14px',borderBottom:`1px solid ${C.border}`,background:C.bg3}}>
            <Input placeholder="Search orders..."/>
          </div>
          <div style={{flex:1,overflowY:'auto'}}>
            {orders.map((o,i)=>(
              <div key={o.id} onClick={()=>setSelected(i)} style={{padding:'14px 16px',borderBottom:`1px solid ${C.border}`,cursor:'pointer',background:selected===i?C.accentSoft:'transparent',borderLeft:`3px solid ${selected===i?C.accent:'transparent'}`,transition:'all 0.12s'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:4}}>
                  <div style={{fontSize:13,fontWeight:600,color:selected===i?C.text:C.text2}}>{o.customer}</div>
                  <StageTag stage={o.stage}/>
                </div>
                <div style={{fontSize:11,color:C.text3,marginBottom:4}}>{o.id} · {o.date}</div>
                <div style={{fontSize:13,fontFamily:'monospace',color:selected===i?C.accentText:C.text3,fontWeight:500}}>{fmt(o.amount)}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Detail */}
        <Card style={{padding:24,overflowY:'auto'}}>
          {o&&<>
            <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:20,paddingBottom:20,borderBottom:`1px solid ${C.border}`}}>
              <div>
                <div style={{fontSize:20,fontWeight:700,color:C.text,letterSpacing:'-0.02em'}}>{o.customer}</div>
                <div style={{fontSize:13,color:C.text3,marginTop:4}}>{o.id} · {o.date} · {o.contact}</div>
              </div>
              <div style={{display:'flex',gap:8}}>
                <Btn size="sm">Edit</Btn>
                {o.stage!=='history'&&<Btn size="sm" variant="primary" onClick={()=>advance(selected)}>Advance Stage →</Btn>}
              </div>
            </div>

            {/* Stage Track */}
            <div style={{display:'flex',alignItems:'center',gap:0,marginBottom:24,background:C.bg3,borderRadius:10,padding:'10px 16px'}}>
              {stages.map((s,i)=>{
                const cur=stageOrder.indexOf(o.stage);
                const done=cur>i; const active=cur===i;
                return <React.Fragment key={s}>
                  <div style={{display:'flex',alignItems:'center',gap:6,padding:'4px 10px',borderRadius:6,background:done?C.greenSoft:active?C.accentSoft:'transparent',color:done?C.greenText:active?C.accentText:C.text3,fontSize:12,fontWeight:done||active?600:400}}>
                    {done&&<span style={{fontSize:10}}>✓</span>}{stageLabel[s]}
                  </div>
                  {i<stages.length-1&&<span style={{color:C.text3,padding:'0 4px',fontSize:12}}>›</span>}
                </React.Fragment>;
              })}
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:20}}>
              <div style={{background:C.bg3,borderRadius:10,padding:16}}>
                <div style={{fontSize:10,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:6}}>Total Amount</div>
                <div style={{fontSize:18,fontWeight:700,fontFamily:'monospace',color:C.accentText}}>{fmt(o.amount)}</div>
              </div>
              <div style={{background:C.bg3,borderRadius:10,padding:16}}>
                <div style={{fontSize:10,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:6}}>Status</div>
                <StageTag stage={o.stage}/>
              </div>
              {o.notes&&<div style={{background:C.bg3,borderRadius:10,padding:16,gridColumn:'1/-1'}}>
                <div style={{fontSize:10,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:6}}>Notes</div>
                <div style={{fontSize:13,color:C.text2,lineHeight:1.5}}>{o.notes}</div>
              </div>}
            </div>

            <div style={{fontSize:12,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:10}}>Products</div>
            {o.products.map((p,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',padding:'12px 14px',borderRadius:8,background:i%2===0?C.bg3:'transparent',marginBottom:4,gap:12}}>
                <div style={{width:6,height:6,borderRadius:'50%',background:C.accent,flexShrink:0}}/>
                <div style={{flex:1,fontSize:13,color:C.text,fontWeight:500}}>{p.name}</div>
                <div style={{fontSize:12,color:C.text3}}>{p.qty} units</div>
                <div style={{fontFamily:'monospace',fontSize:13,color:C.text,fontWeight:500}}>{fmt(p.price)}</div>
              </div>
            ))}
          </>}
        </Card>
      </div>

      {showModal&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.75)',zIndex:100,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(4px)'}}>
          <div style={{background:C.bg2,border:`1px solid ${C.border2}`,borderRadius:18,padding:30,width:580,maxHeight:'80vh',overflowY:'auto',boxShadow:`0 24px 60px rgba(0,0,0,0.5)`}}>
            <div style={{fontSize:17,fontWeight:600,color:C.text,marginBottom:20}}>New Sales Order</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:16}}>
              <FormGroup label="Customer ID"><Input placeholder="CUST-001"/></FormGroup>
              <FormGroup label="Customer Name"><Input placeholder="Customer name"/></FormGroup>
              <FormGroup label="Contact"><Input placeholder="+91 98765 43210"/></FormGroup>
              <FormGroup label="Date"><Input type="date"/></FormGroup>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                <span style={{fontSize:11,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em'}}>Products</span>
                <Btn size="sm" onClick={()=>setRows(r=>[...r,{code:'',name:'',qty:1,price:0}])}>+ Add Row</Btn>
              </div>
              <div style={{background:C.bg3,borderRadius:10,padding:12}}>
                {rows.map((_,i)=>(
                  <div key={i} style={{display:'flex',gap:8,marginBottom:8}}>
                    <Input placeholder="Code" style={{width:90}}/>
                    <Input placeholder="Product name"/>
                    <Input type="number" placeholder="Qty" style={{width:70}}/>
                    <Input type="number" placeholder="Price" style={{width:100}}/>
                    <button onClick={()=>setRows(r=>r.filter((_,j)=>j!==i))} style={{background:C.redSoft,border:'none',color:C.redText,cursor:'pointer',borderRadius:6,padding:'0 10px',fontSize:16,flexShrink:0}}>×</button>
                  </div>
                ))}
              </div>
            </div>
            <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:16}}>
              <Btn onClick={()=>setShowModal(false)}>Cancel</Btn>
              <Btn variant="primary" onClick={()=>setShowModal(false)}>Create Order</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Purchase Orders ────────────────────────────────────────────────────────
function Purchases() {
  const [orders]=useState<PurchaseOrder[]>(initPurchases);
  const [selected,setSelected]=useState(0);
  const [showModal,setShowModal]=useState(false);
  const [rows,setRows]=useState([{code:'',name:'',qty:1,price:0}]);
  const o=orders[selected];

  return (
    <div>
      <div style={{display:'flex',justifyContent:'flex-end',marginBottom:16}}>
        <Btn variant="primary" onClick={()=>setShowModal(true)}>+ New Purchase Order</Btn>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'300px 1fr',gap:16,height:'calc(100vh - 148px)'}}>
        <Card style={{overflow:'hidden',display:'flex',flexDirection:'column'}}>
          <div style={{padding:'12px 14px',borderBottom:`1px solid ${C.border}`,background:C.bg3}}>
            <Input placeholder="Search orders..."/>
          </div>
          <div style={{flex:1,overflowY:'auto'}}>
            {orders.map((o,i)=>(
              <div key={o.id} onClick={()=>setSelected(i)} style={{padding:'14px 16px',borderBottom:`1px solid ${C.border}`,cursor:'pointer',background:selected===i?C.accentSoft:'transparent',borderLeft:`3px solid ${selected===i?C.accent:'transparent'}`,transition:'all 0.12s'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:4}}>
                  <div style={{fontSize:13,fontWeight:600,color:selected===i?C.text:C.text2}}>{o.supplier}</div>
                  <Badge label={o.payment} color={o.payment==='Paid'?'green':o.payment==='Unpaid'?'red':'amber'}/>
                </div>
                <div style={{fontSize:11,color:C.text3,marginBottom:4}}>{o.id} · {o.date}</div>
                <div style={{fontSize:13,fontFamily:'monospace',color:selected===i?C.accentText:C.text3,fontWeight:500}}>{fmt(o.amount)}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card style={{padding:24,overflowY:'auto'}}>
          {o&&<>
            <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:20,paddingBottom:20,borderBottom:`1px solid ${C.border}`}}>
              <div>
                <div style={{fontSize:20,fontWeight:700,color:C.text,letterSpacing:'-0.02em'}}>{o.supplier}</div>
                <div style={{fontSize:13,color:C.text3,marginTop:4}}>{o.id} · {o.date} · {o.contact}</div>
              </div>
              <div style={{display:'flex',gap:8}}>
                <Btn size="sm">Edit</Btn>
                <Btn size="sm" variant="primary">Mark Received</Btn>
              </div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12,marginBottom:20}}>
              {[{l:'Total Amount',v:fmt(o.amount),mono:true},{l:'Payment',v:o.payment,badge:true},{l:'Status',v:o.status,badge2:true}].map((x:any)=>(
                <div key={x.l} style={{background:C.bg3,borderRadius:10,padding:16}}>
                  <div style={{fontSize:10,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:6}}>{x.l}</div>
                  {x.mono&&<div style={{fontSize:16,fontWeight:700,fontFamily:'monospace',color:C.accentText}}>{x.v}</div>}
                  {x.badge&&<Badge label={x.v} color={x.v==='Paid'?'green':x.v==='Unpaid'?'red':'amber'}/>}
                  {x.badge2&&<Badge label={x.v} color="blue"/>}
                </div>
              ))}
              {o.notes&&<div style={{background:C.bg3,borderRadius:10,padding:16,gridColumn:'1/-1'}}>
                <div style={{fontSize:10,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:6}}>Notes</div>
                <div style={{fontSize:13,color:C.text2}}>{o.notes}</div>
              </div>}
            </div>
            <div style={{fontSize:12,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:10}}>Products Ordered</div>
            {o.products.map((p,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',padding:'12px 14px',borderRadius:8,background:i%2===0?C.bg3:'transparent',marginBottom:4,gap:12}}>
                <div style={{width:6,height:6,borderRadius:'50%',background:C.teal,flexShrink:0}}/>
                <div style={{flex:1,fontSize:13,color:C.text,fontWeight:500}}>{p.name}</div>
                <div style={{fontSize:12,color:C.text3}}>{p.qty} units</div>
                <div style={{fontFamily:'monospace',fontSize:13,color:C.text,fontWeight:500}}>{fmt(p.price)}</div>
              </div>
            ))}
          </>}
        </Card>
      </div>

      {showModal&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.75)',zIndex:100,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(4px)'}}>
          <div style={{background:C.bg2,border:`1px solid ${C.border2}`,borderRadius:18,padding:30,width:560,maxHeight:'80vh',overflowY:'auto',boxShadow:`0 24px 60px rgba(0,0,0,0.5)`}}>
            <div style={{fontSize:17,fontWeight:600,color:C.text,marginBottom:20}}>New Purchase Order</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:16}}>
              <FormGroup label="Supplier ID"><Input placeholder="SUP-001"/></FormGroup>
              <FormGroup label="Supplier Name"><Input placeholder="Supplier name"/></FormGroup>
              <FormGroup label="Contact"><Input placeholder="+91 98765 43210"/></FormGroup>
              <FormGroup label="Payment Status">
                <select style={{background:C.bg3,border:`1px solid ${C.border}`,borderRadius:8,padding:'9px 13px',color:C.text,fontSize:13,outline:'none',width:'100%'}}>
                  <option>Unpaid</option><option>Paid</option><option>Partial</option>
                </select>
              </FormGroup>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                <span style={{fontSize:11,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em'}}>Products</span>
                <Btn size="sm" onClick={()=>setRows(r=>[...r,{code:'',name:'',qty:1,price:0}])}>+ Add Row</Btn>
              </div>
              <div style={{background:C.bg3,borderRadius:10,padding:12}}>
                {rows.map((_,i)=>(
                  <div key={i} style={{display:'flex',gap:8,marginBottom:8}}>
                    <Input placeholder="Code" style={{width:90}}/>
                    <Input placeholder="Product name"/>
                    <Input type="number" placeholder="Qty" style={{width:70}}/>
                    <Input type="number" placeholder="Price" style={{width:100}}/>
                    <button onClick={()=>setRows(r=>r.filter((_,j)=>j!==i))} style={{background:C.redSoft,border:'none',color:C.redText,cursor:'pointer',borderRadius:6,padding:'0 10px',fontSize:16}}>×</button>
                  </div>
                ))}
              </div>
            </div>
            <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:16}}>
              <Btn onClick={()=>setShowModal(false)}>Cancel</Btn>
              <Btn variant="primary" onClick={()=>setShowModal(false)}>Create Order</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Manufacturing ──────────────────────────────────────────────────────────
function Manufacturing() {
  const [batches,setBatches]=useState<WIPBatch[]>(initWIP);
  const [showModal,setShowModal]=useState(false);
  const [rawRows,setRawRows]=useState([{name:'',qty:''}]);
  const [outRows,setOutRows]=useState([{name:'',qty:''}]);

  const complete=(i:number)=>setBatches(b=>b.map((x,j)=>j===i?{...x,status:'Completed',pct:100}:x));
  const statusColor:Record<string,string>={'In Progress':C.blue,'Completed':C.green,'On Hold':C.red};
  const statusBg:Record<string,string>={'In Progress':C.blueSoft,'Completed':C.greenSoft,'On Hold':C.redSoft};
  const statusText:Record<string,string>={'In Progress':C.blueText,'Completed':C.greenText,'On Hold':C.redText};

  return (
    <div>
      <div style={{display:'flex',justifyContent:'flex-end',marginBottom:20}}>
        <Btn variant="primary" onClick={()=>setShowModal(true)}>+ New WIP Batch</Btn>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
        {batches.map((b,i)=>(
          <Card key={b.batch} style={{padding:20,borderTop:`3px solid ${statusColor[b.status]}`}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
              <div style={{display:'flex',alignItems:'center',gap:10}}>
                <div style={{background:C.bg3,padding:'4px 10px',borderRadius:7,fontFamily:'monospace',fontSize:13,fontWeight:700,color:C.accentText}}>{b.batch}</div>
                <span style={{background:statusBg[b.status],color:statusText[b.status],padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600}}>{b.status}</span>
              </div>
              <div style={{display:'flex',gap:6}}>
                <Btn size="sm">Edit</Btn>
                {b.status!=='Completed'?<Btn size="sm" variant="primary" onClick={()=>complete(i)}>Complete</Btn>:<span style={{fontSize:12,color:C.greenText,fontWeight:600}}>✓ Done</span>}
              </div>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginBottom:14}}>
              {[{l:'Start',v:b.start},{l:'End',v:b.end},{l:'Progress',v:`${b.pct}%`}].map(x=>(
                <div key={x.l} style={{background:C.bg3,borderRadius:8,padding:'10px 12px'}}>
                  <div style={{fontSize:10,color:C.text3,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:3}}>{x.l}</div>
                  <div style={{fontSize:13,color:C.text,fontFamily:'monospace',fontWeight:500}}>{x.v}</div>
                </div>
              ))}
            </div>

            <div style={{height:6,background:C.bg3,borderRadius:999,overflow:'hidden',marginBottom:14}}>
              <div style={{height:'100%',width:`${b.pct}%`,background:statusColor[b.status],borderRadius:999,boxShadow:`0 0 8px ${statusColor[b.status]}60`,transition:'width 0.5s'}}/>
            </div>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <div>
                <div style={{fontSize:10,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:8}}>Raw Materials</div>
                {b.rawMaterials.map(m=>(
                  <div key={m.name} style={{display:'flex',alignItems:'center',gap:6,marginBottom:5}}>
                    <div style={{width:4,height:4,borderRadius:'50%',background:C.amber,flexShrink:0}}/>
                    <span style={{fontSize:12,color:C.text2}}>{m.name}</span>
                    <span style={{fontSize:11,color:C.text3,marginLeft:'auto',fontFamily:'monospace'}}>{m.qty}</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{fontSize:10,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:8}}>Output</div>
                {b.output.map(o=>(
                  <div key={o.name} style={{display:'flex',alignItems:'center',gap:6,marginBottom:5}}>
                    <div style={{width:4,height:4,borderRadius:'50%',background:C.green,flexShrink:0}}/>
                    <span style={{fontSize:12,color:C.greenText}}>{o.name}</span>
                    <span style={{fontSize:11,color:C.text3,marginLeft:'auto',fontFamily:'monospace'}}>{o.qty}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showModal&&(
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.75)',zIndex:100,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(4px)'}}>
          <div style={{background:C.bg2,border:`1px solid ${C.border2}`,borderRadius:18,padding:30,width:560,maxHeight:'80vh',overflowY:'auto',boxShadow:`0 24px 60px rgba(0,0,0,0.5)`}}>
            <div style={{fontSize:17,fontWeight:600,color:C.text,marginBottom:20}}>New WIP Batch</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:16}}>
              <FormGroup label="Batch Number"><Input placeholder="B-098"/></FormGroup>
              <FormGroup label="Start Date"><Input type="date"/></FormGroup>
              <FormGroup label="Expected End"><Input type="date"/></FormGroup>
            </div>
            {[{title:'Raw Materials',rows:rawRows,set:setRawRows},{title:'Expected Output',rows:outRows,set:setOutRows}].map(section=>(
              <div key={section.title} style={{marginBottom:14}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                  <span style={{fontSize:11,fontWeight:700,color:C.text3,textTransform:'uppercase',letterSpacing:'0.07em'}}>{section.title}</span>
                  <Btn size="sm" onClick={()=>section.set((r:any)=>[...r,{name:'',qty:''}])}>+ Add</Btn>
                </div>
                <div style={{background:C.bg3,borderRadius:10,padding:12}}>
                  {section.rows.map((_:any,i:number)=>(
                    <div key={i} style={{display:'flex',gap:8,marginBottom:8}}>
                      <Input placeholder="Name"/>
                      <Input placeholder="Qty/Unit" style={{width:130}}/>
                      <button onClick={()=>section.set((r:any)=>r.filter((_:any,j:number)=>j!==i))} style={{background:C.redSoft,border:'none',color:C.redText,cursor:'pointer',borderRadius:6,padding:'0 10px',fontSize:16}}>×</button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div style={{display:'flex',justifyContent:'flex-end',gap:8}}>
              <Btn onClick={()=>setShowModal(false)}>Cancel</Btn>
              <Btn variant="primary" onClick={()=>setShowModal(false)}>Start Batch</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── History ────────────────────────────────────────────────────────────────
function History() {
  const [filter,setFilter]=useState('all');
  const tabs=[{id:'all',label:'All'},{id:'sale',label:'Sales'},{id:'purchase',label:'Purchases'},{id:'manufacturing',label:'Manufacturing'}];
  const filtered=filter==='all'?historyAll:historyAll.filter(h=>h.type===filter);
  const typeColor:Record<string,string>={sale:'blue',purchase:'teal',manufacturing:'violet'};
  const typeLabel:Record<string,string>={sale:'Sale',purchase:'Purchase',manufacturing:'Manufacturing'};

  return (
    <div>
      <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:20}}>
        <div style={{display:'flex',gap:2,background:C.bg3,padding:4,borderRadius:10,border:`1px solid ${C.border}`}}>
          {tabs.map(t=>(
            <div key={t.id} onClick={()=>setFilter(t.id)} style={{padding:'7px 16px',borderRadius:7,fontSize:13,fontWeight:filter===t.id?600:400,cursor:'pointer',background:filter===t.id?C.bg2:'transparent',color:filter===t.id?C.text:C.text3,transition:'all 0.15s',border:filter===t.id?`1px solid ${C.border2}`:'1px solid transparent'}}>{t.label}</div>
          ))}
        </div>
        <div style={{marginLeft:'auto',display:'flex',gap:8}}>
          <Btn>Export CSV</Btn>
          <Btn>Export PDF</Btn>
        </div>
      </div>
      <div style={{marginBottom:16}}>
        <Input placeholder="Search history..." style={{maxWidth:300}}/>
      </div>
      <Card>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:13}}>
          <thead>
            <tr style={{background:C.bg3}}>
              {['Order ID','Type','Party','Amount','Status','Date'].map(h=>(
                <th key={h} style={{textAlign:'left',padding:'12px 16px',fontSize:10,fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',color:C.text3,borderBottom:`1px solid ${C.border}`}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((h,i)=>(
              <tr key={h.id} style={{borderBottom:`1px solid ${C.border}`,transition:'background 0.1s'}}
                onMouseEnter={e=>(e.currentTarget.style.background=C.bg3)}
                onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
                <td style={{padding:'13px 16px',fontFamily:'monospace',fontSize:12,color:C.accentText,fontWeight:500}}>{h.id}</td>
                <td style={{padding:'13px 16px'}}><Badge label={typeLabel[h.type]} color={typeColor[h.type]}/></td>
                <td style={{padding:'13px 16px',color:C.text,fontWeight:500}}>{h.party}</td>
                <td style={{padding:'13px 16px',fontFamily:'monospace',color:C.text,fontWeight:500}}>{h.amount}</td>
                <td style={{padding:'13px 16px'}}><Badge label={h.status} color="green"/></td>
                <td style={{padding:'13px 16px',fontSize:11,color:C.text3,fontFamily:'monospace'}}>{h.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ── App Shell ──────────────────────────────────────────────────────────────
type Page='dashboard'|'products'|'sales'|'purchases'|'manufacturing'|'history';
const pageMeta:Record<Page,{title:string;sub:string}>={
  dashboard:{title:'Dashboard',sub:'Welcome back, good morning'},
  products:{title:'Products',sub:'Manage your inventory catalogue'},
  sales:{title:'Sales Orders',sub:'Track outgoing orders and dispatches'},
  purchases:{title:'Purchase Orders',sub:'Manage procurement and suppliers'},
  manufacturing:{title:'Manufacturing',sub:'WIP batch tracking and output'},
  history:{title:'Order History',sub:'Full transaction log and reports'},
};

export default function App() {
  const [page,setPage]=useState<Page>('dashboard');

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      <style>{`*{margin:0;padding:0;box-sizing:border-box;} body{background:${C.bg};} ::-webkit-scrollbar{width:4px;height:4px;} ::-webkit-scrollbar-track{background:transparent;} ::-webkit-scrollbar-thumb{background:${C.border2};border-radius:999px;}`}</style>
      <div style={{display:'flex',height:'100vh',fontFamily:"'Inter',sans-serif",background:C.bg,color:C.text,overflow:'hidden'}}>

        {/* Sidebar */}
        <div style={{width:230,flexShrink:0,background:C.bg2,borderRight:`1px solid ${C.border}`,display:'flex',flexDirection:'column'}}>
          {/* Logo */}
          <div style={{padding:'20px 16px 16px',borderBottom:`1px solid ${C.border}`}}>
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <div style={{width:32,height:32,borderRadius:9,background:`linear-gradient(135deg, ${C.accent}, ${C.accent2})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0,boxShadow:`0 4px 12px ${C.accent}50`}}>⚡</div>
              <div>
                <div style={{fontSize:14,fontWeight:700,color:C.text,letterSpacing:'-0.01em'}}>StockOS</div>
                <div style={{fontSize:10,color:C.text3,fontWeight:500}}>Inventory Platform</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <div style={{padding:'12px 0',flex:1,overflowY:'auto'}}>
            {[
              {group:'Overview',items:[{icon:'⬡',label:'Dashboard',id:'dashboard' as Page}]},
              {group:'Inventory',items:[{icon:'📦',label:'Products',id:'products' as Page}]},
              {group:'Workflow',items:[
                {icon:'↗',label:'Sales Orders',id:'sales' as Page,badge:3},
                {icon:'↙',label:'Purchases',id:'purchases' as Page},
                {icon:'⚙',label:'Manufacturing',id:'manufacturing' as Page},
              ]},
              {group:'Reports',items:[{icon:'📋',label:'Order History',id:'history' as Page}]},
            ].map(section=>(
              <div key={section.group} style={{marginBottom:8}}>
                <div style={{fontSize:9,fontWeight:700,color:C.text3,letterSpacing:'0.12em',textTransform:'uppercase',padding:'8px 16px 4px'}}>{section.group}</div>
                {section.items.map((item:any)=>(
                  <NavItem key={item.id} icon={item.icon} label={item.label} active={page===item.id} onClick={()=>setPage(item.id)} badge={item.badge}/>
                ))}
              </div>
            ))}
          </div>

          {/* User */}
          <div style={{padding:'12px 16px',borderTop:`1px solid ${C.border}`,display:'flex',alignItems:'center',gap:10}}>
            <div style={{width:32,height:32,borderRadius:8,background:`linear-gradient(135deg,${C.accent},${C.accent2})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,color:'#fff',flexShrink:0}}>AK</div>
            <div style={{flex:1,overflow:'hidden'}}>
              <div style={{fontSize:12,fontWeight:600,color:C.text,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>Admin</div>
              <div style={{fontSize:10,color:C.text3}}>stockos.app</div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div style={{flex:1,overflow:'hidden',display:'flex',flexDirection:'column'}}>
          {/* Topbar */}
          <div style={{height:60,background:C.bg2,borderBottom:`1px solid ${C.border}`,display:'flex',alignItems:'center',padding:'0 24px',gap:16,flexShrink:0}}>
            <div>
              <div style={{fontSize:16,fontWeight:700,color:C.text,letterSpacing:'-0.01em'}}>{pageMeta[page].title}</div>
              <div style={{fontSize:11,color:C.text3,marginTop:1}}>{pageMeta[page].sub}</div>
            </div>
            <div style={{marginLeft:'auto',display:'flex',alignItems:'center',gap:12}}>
              <div style={{background:C.bg3,border:`1px solid ${C.border}`,borderRadius:8,padding:'6px 12px',fontSize:12,color:C.text3}}>09 Apr 2026</div>
              <div style={{background:C.redSoft,color:C.redText,fontSize:11,fontWeight:600,padding:'4px 10px',borderRadius:20}}>3 pending</div>
            </div>
          </div>

          {/* Content */}
          <div style={{flex:1,overflowY:'auto',padding:24}}>
            {page==='dashboard'&&<Dashboard/>}
            {page==='products'&&<Products/>}
            {page==='sales'&&<Sales/>}
            {page==='purchases'&&<Purchases/>}
            {page==='manufacturing'&&<Manufacturing/>}
            {page==='history'&&<History/>}
          </div>
        </div>
      </div>
    </>
  );
}