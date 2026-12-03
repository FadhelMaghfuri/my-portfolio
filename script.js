const boot=document.querySelector('#boot-screen');
const progress=document.querySelector('#boot-progress');
const bootMessage=document.querySelector('#boot-message');
const startButton=document.querySelector('#start-system');
let started=false;
const startSystem=()=>{if(started)return;started=true;progress.style.width='100%';bootMessage.textContent='WORKSPACE READY';startButton.textContent='[ SYSTEM STARTED ]';setTimeout(()=>{boot.classList.add('done');document.querySelector('#dashboard')?.scrollIntoView({behavior:'smooth'});},450);};
requestAnimationFrame(()=>{progress.style.width='72%';});
setTimeout(()=>{if(!started)bootMessage.textContent='AWAITING USER INPUT';},950);
startButton?.addEventListener('click',startSystem);
document.addEventListener('keydown',event=>{if(!started&&(event.key==='Enter'||event.key===' ')){event.preventDefault();startSystem();}});
const clock=document.querySelector('#system-clock');
const updateClock=()=>{if(clock)clock.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:'Asia/Riyadh'}).format(new Date());};
updateClock();setInterval(updateClock,1000);
const themeButton=document.querySelector('#theme-toggle');
const savedTheme=localStorage.getItem('fm-os-theme');
if(savedTheme==='light'||savedTheme==='dark')document.documentElement.dataset.theme=savedTheme;
const updateThemeIcon=()=>{if(themeButton)themeButton.textContent=document.documentElement.dataset.theme==='light'?'☼':'◐';};
updateThemeIcon();
themeButton?.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;localStorage.setItem('fm-os-theme',next);updateThemeIcon();});
const menuButton=document.querySelector('#menu-toggle'),sidebar=document.querySelector('#sidebar');
menuButton?.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');});
const navLinks=[...document.querySelectorAll('.side-link')];
navLinks.forEach(link=>link.addEventListener('click',()=>{sidebar.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
const sections=[...document.querySelectorAll('.module[id]')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.dataset.section===entry.target.id));const label=document.querySelector('#active-module');if(label)label.textContent=entry.target.id.toUpperCase();}}),{rootMargin:'-25% 0px -65% 0px'});sections.forEach(section=>observer.observe(section));}
const projectData={
supply:{title:'Supply Chain Intelligence',description:'A retail analytics initiative designed to connect sales, inventory, and replenishment signals in one decision-support workflow.',steps:[['01','Frame the business question','Translate planning and operational needs into measurable KPIs.'],['02','Prepare and validate data','Bring together sales and stock sources, standardize product and location dimensions, and check data quality.'],['03','Analyze demand and inventory','Review product movement, availability, coverage, and replenishment priorities.'],['04','Enable action','Present clear exceptions and trends so teams can focus on the next operational decision.']]},
performance:{title:'Employee Performance',description:'A reporting experience that makes employee performance trends easier to review across weekly and monthly periods.',steps:[['01','Consolidate','Organize source trackers into a consistent reporting structure.'],['02','Define KPIs','Align measures and reporting periods for comparable views.'],['03','Visualize','Build a clear Power BI experience for reviewing performance patterns.']]},
certification:{title:'Certification KPI Reporting',description:'A certification performance overview supported by structured tracking and automation.',steps:[['01','Map requirements','Define the certification measures and reporting cadence.'],['02','Automate tracking','Reduce repetitive manual updates through connected workflows.'],['03','Monitor progress','Surface completion status and performance indicators in a management-ready view.']]},
attendance:{title:'Attendance & Workforce Insights',description:'An HR analytics workflow focused on reliable attendance data and clear workforce patterns.',steps:[['01','Clean source data','Prepare employee attendance records and standardize dates and categories.'],['02','Analyze patterns','Review absence, lateness, and early-leave trends.'],['03','Communicate findings','Present consistent HR indicators for operational follow-up.']]},
sales:{title:'Sales Performance Analysis',description:'A commercial reporting view built to make sales movement and KPI comparisons easier to understand.',steps:[['01','Structure the data','Prepare sales records and align dimensions for comparison.'],['02','Compare performance','Review trends and key indicators across the selected reporting periods.'],['03','Tell the story','Turn results into concise visuals and useful context.']]},
stock:{title:'Stock Analysis',description:'An inventory-focused analytical view that connects current stock with product movement and demand signals.',steps:[['01','Assess stock position','Review on-hand inventory and product availability.'],['02','Add demand context','Compare inventory with sales movement and coverage signals.'],['03','Highlight exceptions','Make slow-moving and low-availability situations easier to investigate.']]}
};
const dialog=document.querySelector('#project-dialog');
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const item=projectData[button.dataset.project];if(!item||!dialog)return;document.querySelector('#dialog-title').textContent=item.title;document.querySelector('#dialog-description').textContent=item.description;const container=document.querySelector('#dialog-steps');container.replaceChildren();item.steps.forEach(step=>{const row=document.createElement('div');row.className='dialog-step';const n=document.createElement('b');n.textContent=step[0];const content=document.createElement('div');const title=document.createElement('strong');title.textContent=step[1];const detail=document.createElement('span');detail.textContent=step[2];content.append(title,detail);row.append(n,content);container.append(row);});dialog.showModal();}));
document.querySelector('#dialog-close')?.addEventListener('click',()=>dialog?.close());
dialog?.addEventListener('click',event=>{const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
document.querySelector('#contact-form')?.addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const data=new FormData(form);const subject=encodeURIComponent('Portfolio inquiry from '+data.get('name'));const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message'));window.location.href='mailto:fadelmaghfoori@gmail.com?subject='+subject+'&body='+body;});
const year=document.querySelector('#year');if(year)year.textContent=String(new Date().getFullYear());
