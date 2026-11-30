export const authPage = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f2f6f1"><title>로그인 · 보행자 신호등 시간 안내</title>
<style>
:root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#183427;background:#f2f6f1}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:20px}main{width:min(100%,420px);padding:30px;border:1px solid #dce7db;border-radius:22px;background:white;box-shadow:0 12px 32px #25422b12}h1{font-size:25px;letter-spacing:-.05em;margin:0 0 8px}p{color:#617666;font-size:14px;line-height:1.5;margin:0 0 22px}.tabs{display:flex;gap:8px;margin-bottom:24px}.tabs button{flex:1;padding:11px;border:1px solid #dce7db;border-radius:11px;background:#f5f8f4;color:#526653;font-weight:700;cursor:pointer}.tabs button[aria-selected=true]{background:#214f33;color:white}form{display:grid;gap:8px}label{font-size:13px;font-weight:750;margin-top:8px}input{width:100%;padding:12px;border:1px solid #cbd9ca;border-radius:10px;font:inherit}form button{margin-top:16px;padding:13px;border:0;border-radius:11px;background:#214f33;color:white;font:inherit;font-weight:800;cursor:pointer}form button:disabled{opacity:.6;cursor:wait}.error{min-height:22px;margin:0;color:#a22d22;font-size:13px}small{color:#617666;line-height:1.4}
</style></head><body><main><h1>보행자 신호등 시간 안내</h1><p>계정으로 로그인해 서비스를 이용하세요.</p>
<div class="tabs" role="tablist" aria-label="계정 메뉴"><button id="login-tab" role="tab" aria-selected="true" type="button">로그인</button><button id="register-tab" role="tab" aria-selected="false" type="button">회원가입</button></div>
<form id="auth-form"><label for="username">아이디 (한글 이름)</label><input id="username" name="username" autocomplete="username" required><label for="password">비밀번호</label><input id="password" name="password" type="password" autocomplete="current-password" required><small id="hint" hidden>비밀번호는 빈 값 외에 별도 제한이 없습니다.</small><button id="submit" type="submit">로그인</button><p class="error" id="error" role="alert" aria-live="polite"></p></form></main>
<script>
const tabs={login:document.getElementById('login-tab'),register:document.getElementById('register-tab')};
const form=document.getElementById('auth-form'),password=document.getElementById('password'),error=document.getElementById('error'),submit=document.getElementById('submit');
let mode='login';
function switchMode(next){mode=next;for(const [name,tab] of Object.entries(tabs))tab.setAttribute('aria-selected',String(name===next));password.autocomplete=next==='register'?'new-password':'current-password';document.getElementById('hint').hidden=next!=='register';submit.textContent=next==='register'?'회원가입':'로그인';error.textContent=''}
tabs.login.addEventListener('click',()=>switchMode('login'));tabs.register.addEventListener('click',()=>switchMode('register'));
async function deriveProof(value,salt,iterations){
  const bytes=Uint8Array.from(salt.match(/.{2}/g),pair=>parseInt(pair,16));
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits']);
  const result=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:bytes,iterations},key,256));
  return Array.from(result,byte=>byte.toString(16).padStart(2,'0')).join('');
}
form.addEventListener('submit',async event=>{
  event.preventDefault();if(submit.disabled)return;error.textContent='';submit.disabled=true;
  const username=form.username.value;
  try{
    const saltResponse=await fetch('/api/auth/salt',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username}),cache:'no-store'});
    const saltData=await saltResponse.json();
    if(!saltResponse.ok){error.textContent=saltData.error||'요청을 처리하지 못했습니다.';return}
    submit.textContent='비밀번호 확인 중…';
    const proof=await deriveProof(password.value,saltData.salt,saltData.iterations);
    const response=await fetch('/api/auth/'+mode,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username,proof}),cache:'no-store'});
    const data=await response.json();
    if(!response.ok){error.textContent=data.error||'요청을 처리하지 못했습니다.';return}
    location.assign('/');
  }catch{error.textContent='연결 상태를 확인해 주세요.'}
  finally{submit.disabled=false;submit.textContent=mode==='register'?'회원가입':'로그인'}
});
</script></body></html>`;
