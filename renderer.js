const $ = s => document.querySelector(s);
const grid = $('#grid'), dialog = $('#addDialog'), urlInput = $('#streamUrl');
let streams = JSON.parse(localStorage.getItem('msv-streams') || '[]');
let layout = localStorage.getItem('msv-layout') || '2';
$('#layout').value = layout;
function parseUrl(raw){
  let u; try{u=new URL(raw.startsWith('http')?raw:'https://'+raw)}catch{return null}
  const host=u.hostname.replace(/^www\./,'').toLowerCase();
  if(host==='twitch.tv'||host==='m.twitch.tv'){
    const p=u.pathname.split('/').filter(Boolean); if(!p.length||['videos','directory','downloads','settings','subscriptions'].includes(p[0]))return null;
    return {platform:'twitch',id:p[0].toLowerCase(),label:p[0]};
  }
  if(host==='youtube.com'||host==='m.youtube.com'||host==='youtu.be'||host==='youtube-nocookie.com'){
    let id=''; if(host==='youtu.be')id=u.pathname.slice(1).split('/')[0]; else if(u.pathname==='/watch')id=u.searchParams.get('v')||''; else if(u.pathname.startsWith('/live/'))id=u.pathname.split('/')[2]||''; else if(u.pathname.startsWith('/embed/'))id=u.pathname.split('/')[2]||'';
    if(!/^[\w-]{11}$/.test(id))return null; return {platform:'youtube',id,label:'YouTube · '+id};
  }
  return null;
}
function save(){localStorage.setItem('msv-streams',JSON.stringify(streams));localStorage.setItem('msv-layout',layout)}
function makeCard(s,i){
 const card=document.createElement('article');card.className='stream-card';
 const twitch=s.platform==='twitch';
 const video=twitch?`https://player.twitch.tv/?channel=${encodeURIComponent(s.id)}&parent=localhost&muted=false`:`https://www.youtube-nocookie.com/embed/${encodeURIComponent(s.id)}?autoplay=1&mute=0&playsinline=1`;
 const embedChat=twitch?`https://www.twitch.tv/embed/${encodeURIComponent(s.id)}/chat?parent=localhost&darkpopout`:`https://www.youtube.com/live_chat?v=${encodeURIComponent(s.id)}&embed_domain=localhost&dark_theme=1`;
 const chat=embedChat;
 card.innerHTML=`<div class="card-head"><div class="stream-name"><span class="platform ${twitch?'':'youtube'}">${twitch?'TWITCH':'YOUTUBE'}</span><span title="${escapeHtml(s.label)}">${escapeHtml(s.label)}</span></div><div class="card-actions"><button class="small-btn chat-toggle">Chat ausblenden</button><button class="small-btn remove">Entfernen</button></div></div><div class="media-wrap"><iframe src="${video}" title="${escapeHtml(s.label)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe></div><div class="chat-wrap"><iframe class="chat-frame" src="${chat}" title="Chat zu ${escapeHtml(s.label)}"></iframe></div>`;
 const chatBox=card.querySelector('.chat-wrap'), chatFrame=card.querySelector('.chat-frame'), toggle=card.querySelector('.chat-toggle');
 if(s.chat===false){chatBox.classList.add('chat-hidden');toggle.textContent='Chat einblenden'}
 toggle.addEventListener('click',()=>{s.chat=chatBox.classList.toggle('chat-hidden')?false:true;toggle.textContent=s.chat?'Chat ausblenden':'Chat einblenden';save()});
 card.querySelector('.remove').addEventListener('click',()=>{streams.splice(i,1);save();render()});return card;
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){grid.innerHTML='';grid.className='stream-grid layout-'+layout;streams.forEach((s,i)=>grid.appendChild(makeCard(s,i)));$('#count').textContent=`${streams.length} / 9 Streams`;$('#empty').classList.toggle('show',streams.length===0);grid.style.display=streams.length?'grid':'none'}
function openDialog(){ $('#error').textContent='';urlInput.value='';dialog.showModal();urlInput.focus() }
$('#addBtn').onclick=openDialog;$('#emptyAdd').onclick=openDialog;
$('#layout').addEventListener('change',e=>{layout=e.target.value;save();render()});
$('#addForm').addEventListener('submit',e=>{e.preventDefault();const parsed=parseUrl(urlInput.value.trim());if(!parsed){$('#error').textContent='Bitte eine gültige Twitch-Kanal-URL oder einen YouTube-Live-/Video-Link eingeben.';return}if(streams.length>=9){$('#error').textContent='Maximal 9 Streams gleichzeitig.';return}if(streams.some(x=>x.platform===parsed.platform&&x.id===parsed.id)){$('#error').textContent='Dieser Stream ist bereits hinzugefügt.';return}streams.push({...parsed,chat:true});save();dialog.close();render();toast('Stream hinzugefügt')});
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
render();

// Integrierte Update-Funktion (electron-updater)
const updateButton = $('#updateBtn');
const versionLabel = $('#appVersion');
if (window.multiStreamApp) {
  window.multiStreamApp.getVersion().then(v => { versionLabel.textContent = `Version ${v}`; });
  updateButton.addEventListener('click', async () => {
    updateButton.disabled = true;
    updateButton.textContent = 'Suche …';
    await window.multiStreamApp.checkForUpdates();
  });
  window.multiStreamApp.onUpdateStatus(data => {
    if (data.status === 'checking') {
      updateButton.textContent = 'Suche …';
      toast('Suche nach Updates …');
    } else if (data.status === 'available') {
      updateButton.textContent = 'Update wird geladen …';
      toast(`Version ${data.version} gefunden. Download startet.`);
    } else if (data.status === 'downloading') {
      updateButton.textContent = `Download ${data.percent}%`;
    } else if (data.status === 'downloaded') {
      updateButton.disabled = false;
      updateButton.textContent = 'Jetzt aktualisieren';
      updateButton.classList.add('primary');
      toast(`Version ${data.version} ist bereit. Klicke auf „Jetzt aktualisieren“.`);
      updateButton.onclick = () => window.multiStreamApp.installUpdate();
    } else if (data.status === 'not-available') {
      updateButton.disabled = false;
      updateButton.textContent = 'Updates prüfen';
      toast('Du verwendest bereits die aktuelle Version.');
    } else if (data.status === 'error') {
      updateButton.disabled = false;
      updateButton.textContent = 'Erneut versuchen';
      toast(`Update-Fehler: ${data.message || 'Bitte später erneut versuchen.'}`);
    }
  });
  // Beim Start automatisch nach einer neueren Version suchen.
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => window.multiStreamApp.checkForUpdates(), 2500);
  });
}
