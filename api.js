/* Set API_BASE to your AWS server (HTTPS), e.g. "https://api.yourdomain.com". Leave "" for local demo mode (browser storage only). */
const API_BASE="https://moviemagic62.duckdns.org";
async function mmApi(method,path,body){
  const h={"Content-Type":"application/json"},t=localStorage.getItem("mm_token");if(t)h.Authorization="Bearer "+t;
  let r;try{r=await fetch(API_BASE+path,{method,headers:h,cache:(method==="GET"&&path==="/api/movies")?"no-store":"default",body:body?JSON.stringify(body):undefined})}catch(e){throw new Error("Cannot reach the server. Check your connection.")}
  const d=await r.json().catch(()=>({}));
  if(r.status===401&&t){localStorage.removeItem("mm_token");localStorage.removeItem("movieMagicDemoUser");window.dispatchEvent(new Event("mm:logout"))}
  if(!r.ok)throw new Error(d.error||"Request failed.");return d}

/* Local demo mode only (API_BASE ""): emails listed here see the Admin button. NOT secure: anyone can edit this file.
   In AWS mode the server decides who is an admin using ADMIN_EMAILS in /etc/moviemagic.env. */
const ADMIN_EMAILS=[];
