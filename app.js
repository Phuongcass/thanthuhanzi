const lessons=[
['Chào hỏi cơ bản','Học cách chào hỏi và làm quen bằng tiếng Trung.','Dùng 您 thay cho 你 khi chào người cần thể hiện sự kính trọng. Thêm 吗 vào cuối câu để hỏi có hoặc không.',
'你好|nǐ hǎo|Xin chào,您好|nín hǎo|Xin chào (trang trọng),早上好|zǎoshang hǎo|Chào buổi sáng,谢谢|xièxie|Cảm ơn,不客气|bú kèqi|Không có gì,再见|zàijiàn|Tạm biệt',
'你好！你好吗？|Nǐ hǎo! Nǐ hǎo ma?|Chào bạn! Bạn khỏe không?,我很好，谢谢！|Wǒ hěn hǎo，xièxie!|Mình khỏe. Cảm ơn bạn!'],
['Giới thiệu bản thân','Nói tên và quê hương của bạn.','Đặt tên ngay sau 我叫 để tự giới thiệu. Để nói quốc tịch, dùng 我是 + tên nước + 人.',
'我|wǒ|Tôi,叫|jiào|Tên là,名字|míngzi|Tên,什么|shénme|Gì,越南|Yuènán|Việt Nam,学生|xuésheng|Học sinh hoặc sinh viên',
'你叫什么名字？|Nǐ jiào shénme míngzi?|Bạn tên là gì?,我叫小兰。我是越南人。|Wǒ jiào Xiǎolán. Wǒ shì Yuènán rén.|Mình là Tiểu Lan. Mình là người Việt Nam.'],
['Gia đình của tôi','Giới thiệu những người thân trong gia đình.','Dùng 口 để đếm số thành viên trong gia đình. Khi đứng trước lượng từ, số hai thường đọc là 两 (liǎng).',
'家|jiā|Nhà hoặc gia đình,爸爸|bàba|Bố,妈妈|māma|Mẹ,哥哥|gēge|Anh trai,妹妹|mèimei|Em gái,人|rén|Người',
'你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?,我家有三口人。|Wǒ jiā yǒu sān kǒu rén.|Nhà mình có ba người.'],
['Số đếm và thời gian','Hỏi giờ và hẹn gặp bạn bè.','Đặt 点 sau số giờ và 分 sau số phút. Ví dụ  三点五分 (sān diǎn wǔ fēn) là 3 giờ 05 phút.',
'一|yī|Một,二|èr|Hai,三|sān|Ba,五|wǔ|Năm,十|shí|Mười,现在|xiànzài|Bây giờ',
'现在几点？|Xiànzài jǐ diǎn?|Bây giờ là mấy giờ?,现在三点。|Xiànzài sān diǎn.|Bây giờ là ba giờ.'],
['Gọi món tại quán','Chọn món ăn và gọi đồ uống.','Dùng 我要 + món muốn gọi. Thêm số và lượng từ như 一杯 (một cốc) trước tên đồ uống.',
'水|shuǐ|Nước,茶|chá|Trà,咖啡|kāfēi|Cà phê,米饭|mǐfàn|Cơm,面条|miàntiáo|Mì sợi,饺子|jiǎozi|Sủi cảo',
'你想喝什么？|Nǐ xiǎng hē shénme?|Bạn muốn uống gì?,我要一杯茶，谢谢。|Wǒ yào yì bēi chá，xièxie.|Cho tôi một cốc trà. Cảm ơn.'],
['Mua sắm và hỏi giá','Hỏi giá và thanh toán khi mua hàng.','Dùng 多少钱 để hỏi giá. Trong khẩu ngữ, 块 thường được dùng thay cho 元 để nói số tiền.',
'买|mǎi|Mua,钱|qián|Tiền,多少|duōshao|Bao nhiêu,贵|guì|Đắt,便宜|piányi|Rẻ,这个|zhège|Cái này',
'这个多少钱？|Zhège duōshao qián?|Cái này giá bao nhiêu?,十五块。|Shíwǔ kuài.|Mười lăm tệ.']
].map(([name,desc,tip,w,d],i)=>({name,desc,tip,w:w.split(',').map((v,j)=>[...v.split('|'),6*i+j]),d:d.split(',').map(v=>v.split('|'))}))
const words=lessons.flatMap(x=>x.w), paths={
book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
cards:'M6 18L3 17 6 3 17 5 16 8 M9 7L22 10 19 23 6 20Z M12 13L17 14M11 16L14 17',
audio:'M3 17V12A9 9 0 0 1 21 12V17M3 13H7V21H5Q3 21 3 19ZM21 13H17V21H19Q21 21 21 19Z',
quiz:'M8 5H4V22H20V5H16M8 3H16V8H8ZM8 14L11 17 16 12',
play:'M6 3L21 12 6 21Z',next:'M9 5L16 12 9 19',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',
save:'M5 3H19V21L12 16 5 21Z',fire:'M13 2C13 8 5 9 8 14Q5 13 5 9C-4 27 29 27 19 8Q19 12 16 12Q19 6 13 2Z',check:'M4 12L10 18 21 6'}
const icon=k=>`<svg viewBox="0 0 24 24" fill="${['play','fire'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`
const $=q=>document.querySelector(q),main=$('main'),colors=['#ffebe2','#e7f3eb','#e9f0ff','#f1eaff','#fff0cc','#fae5ed'],inks=['#de4626','#23805c','#386bcc','#8550bd','#aa7011','#c34672']
let state=JSON.parse(localStorage.getItem('hanzi1')||'{"done":[],"saved":[],"days":[]}'),idx=0,deck=[],pos=0,score=0,mode='',locked=false,timer
function persist(){localStorage.setItem('hanzi1',JSON.stringify(state))}
function day(n=0){let t=new Date();t.setDate(t.getDate()-n);return t.toDateString()}
function streak(){let n=state.days.includes(day())?0:1,start=n;while(state.days.includes(day(n)))n++;return n-start}
function toast(t){$('#toast').hidden=false;$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,3000)}
function go(x){if(location.hash.slice(1)===x) render();else location.hash=x}
function speak(t){if(!window.speechSynthesis)return toast('Trình duyệt chưa hỗ trợ đọc tiếng Trung.');speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=.8;let v=speechSynthesis.getVoices().find(x=>/^zh[-_]CN/i.test(x.lang));if(v)u.voice=v;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('Hãy cài giọng đọc tiếng Trung trên thiết bị để nghe.')};speechSynthesis.speak(u)}
const sound=t=>`<button class="round" aria-label="Nghe phát âm" onclick="speak('${t}')">${icon('sound')}</button>`
const save=i=>`<button class="round plain ${state.saved.includes(i)?'saved':''}" aria-label="Lưu từ" aria-pressed="${state.saved.includes(i)}" onclick="toggleWord(${i},this)">${icon('save')}</button>`
function toggleWord(i,b){let a=state.saved;if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i);persist();b.outerHTML=save(i);toast(a.includes(i)?'Đã lưu vào sổ từ':'Đã bỏ lưu');if(location.hash==='#saved')dictionary(true)}
const tile=(i,t)=>`<span class="tile" style="--bg:${colors[i]};--ink:${inks[i]}">${t}</span>`
const num=i=>String(i+1).padStart(2,'0')
const list=()=>lessons.map((l,i)=>`<button class="lesson" onclick="go('lesson/${i}')">${tile(i,l.w[0][0][0])}<span><span class="num">BÀI ${num(i)}</span><br>${l.name}<span class="sub">6 từ vựng · 1 hội thoại · ${state.done.includes(i)?'Đã hoàn thành':'10 phút'}</span></span>${icon(state.done.includes(i)?'check':'next')}</button>`).join('')
const line=([z,p,v,i])=>`<div class="line"><div class="grow"><b class="zh" lang="zh">${z}</b> <span class="pin">${p}</span><p>${v}</p></div>${sound(z)}${i===undefined?'':save(i)}</div>`
function home(){
let i=lessons.findIndex((_,i)=>!state.done.includes(i));if(i<0)i=0
let l=lessons[i],d=new Date(),[z,p,v,id]=words[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%words.length]
main.innerHTML=`<div class="hero"><div><span class="tag">${icon('book')} SƠ CẤP &nbsp;·&nbsp; BÀI ${num(i)}</span><h1>${l.name}</h1><p>${l.desc}</p><button class="primary" onclick="go('lesson/${i}')">${icon('play')} ${state.done.length===6?'Ôn lại bài học':'Bắt đầu học'}</button></div></div>
<div class="tools">${[['book','Từ vựng','36 từ cơ bản','words'],['cards','Thẻ ghi nhớ','Lật thẻ ôn từ','flash'],['audio','Luyện nghe','Nghe và chọn','listen'],['quiz','Kiểm tra','Trắc nghiệm','quiz']].map(([k,t,s,r],i)=>`<button class="card" onclick="go('${r}')">${tile(i,icon(k))}<span>${t}<small>${s}</small></span></button>`).join('')}</div>
<div class="split"><div><div class="row heading"><h2>Lộ trình học</h2><button class="link" onclick="go('lessons')">Xem tất cả</button></div>${list().split('</button>').slice(0,3).join('</button>')}</button></div><aside><div class="row heading"><h2>Từ vựng hôm nay</h2></div><div class="panel word"><div class="row"><span class="muted">Bài ${num(Math.floor(id/6))}</span>${save(id)}</div><span class="han" lang="zh">${z}</span><span class="pin">${p}</span><p>${v}</p>${sound(z)}</div></aside></div>`}
function section(t,s){main.innerHTML=`<div class="section"><h1>${t}</h1>${s}</div>`}
function lesson(){let l=lessons[idx];section(l.name,`<button class="link" onclick="go('lessons')">Bài ${num(idx)} / 06 · Lộ trình sơ cấp</button><h2>Từ vựng</h2><div class="panel">${l.w.map(line).join('')}</div><h2>Hội thoại mẫu</h2><div class="panel">${l.d.map(line).join('')}</div><div class="note"><b>Ghi nhớ</b> · ${l.tip}</div><p>Trả lời đúng ít nhất 5/6 câu để hoàn thành bài.</p><button class="primary" onclick="go('test/${idx}')">Làm bài tập</button>`)}
function dictionary(saved){let items=saved?state.saved.map(i=>words[i]):words;section(saved?'Sổ từ đã lưu':'Từ vựng',`<div class="row"><button class="link" onclick="go('${saved?'words':'saved'}')">${saved?'Tất cả từ vựng':'Đã lưu ('+state.saved.length+')'}</button>${items.length?`<button class="link" onclick="go('${saved?'review':'flash'}')">Ôn bằng thẻ</button>`:''}</div><input aria-label="Tìm từ" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa tiếng Việt"><div class="panel" id="results"></div>`);let norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').replaceAll('đ','d');$('input').oninput=()=>{$('#results').innerHTML=items.filter(w=>norm(w.slice(0,3).join(' ')).includes(norm($('input').value))).map(line).join('')||(items.length?'Không tìm thấy từ phù hợp.':'Nhấn biểu tượng đánh dấu cạnh từ bạn muốn ôn.')};$('input').oninput()}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function flash(back=false){let [z,p,v,i]=deck[pos];section('Thẻ ghi nhớ',`<div class="row">Thẻ ${pos+1} / ${deck.length} ${save(i)}</div><button class="panel flash" onclick="flash(${!back})"><span class="han">${back?v:z}</span><span class="pin">${back?z+' · ':''}${p}</span><span class="muted">Chạm để lật thẻ</span></button><div class="row"><button onclick="pos=(pos+deck.length-1)%deck.length;flash()">Thẻ trước</button>${sound(z)}<button onclick="pos=(pos+1)%deck.length;flash()">Thẻ tiếp</button></div>`)}
function quiz(){
locked=false;let [z,p,v,i]=deck[pos],audio=mode==='listen',opts=shuffle([deck[pos],...shuffle((mode==='test'?lessons[idx].w:words).filter(x=>x[3]!==i)).slice(0,3)])
section(audio?'Luyện nghe':mode==='test'?lessons[idx].name:'Kiểm tra từ vựng',`<div class="row">Câu ${pos+1} / ${deck.length}<b>Đúng ${score}</b></div><div class="panel center" style="margin:18px 0"><p>${audio?'Bấm loa, nghe và chọn nghĩa đúng':'Chọn nghĩa đúng của từ sau'}</p>${audio?'':`<span class="han">${z}</span><span class="pin">${p} </span>`}<div style="margin:15px">${sound(z)}</div>${opts.map(x=>`<button class="option" data-id="${x[3]}" onclick="answer(${x[3]})">${x[2]}</button>`).join('')}<div id="feedback" role="status"></div></div>`)}
function answer(id){if(locked)return;locked=true;let [z,p,v,i]=deck[pos];if(i===id)score++;document.querySelectorAll('.option').forEach(b=>{b.disabled=true;if(+b.dataset.id===i)b.classList.add('good');else if(+b.dataset.id===id)b.classList.add('bad')});$('#feedback').innerHTML=`<div class="note">${i===id?'Chính xác!':'Đáp án đúng là'} ${z} · ${p} · ${v}</div><button class="primary" onclick="++pos===deck.length?finish():quiz()">${pos===deck.length-1?'Xem kết quả':'Câu tiếp theo'}</button>`}
function finish(){let test=mode==='test',pass=score>=5;if(test&&pass&&!state.done.includes(idx))state.done.push(idx);if(!state.days.includes(day()))state.days.push(day());persist();header();section('Kết quả',`<div class="panel center"><h2>Bạn trả lời đúng ${score}/${deck.length} câu</h2><p>${test?(pass?'Đã hoàn thành bài '+num(idx):'Ôn lại từ vựng và thử lại để đạt 5/6 câu nhé!'):'Bạn đã hoàn thành lượt luyện tập.'}</p><button class="primary" onclick="render()">Luyện lại</button><br><br><button class="link" onclick="go('${test&&!pass?'lesson/'+idx:test&&idx<5?'lesson/'+(idx+1):'lessons'}')">${test&&!pass?'Ôn bài':test&&idx<5?'Bài tiếp theo':'Lộ trình học'}</button></div>`)}
function header(){$('nav').innerHTML=[['','Trang chủ'],['lessons','Bài học'],['words','Từ vựng'],['practice','Luyện tập']].map(([r,t])=>`<button class="${(mode==='lesson'||mode==='test'?'lessons':mode==='saved'?'words':['quiz','flash','review','listen'].includes(mode)?'practice':mode)===r?'active':''}" onclick="go('${r}')">${t}</button>`).join('');$('#end').innerHTML=`<button title="Chuỗi ngày luyện tập" onclick="go('progress')"><span style="color:#ff7b25">${icon('fire')}</span>${streak()} ngày</button><button aria-label="Tiến độ" class="avatar" onclick="go('progress')"></button>`}
function render(){window.speechSynthesis?.cancel();window.scrollTo(0,0);let [r,n]=location.hash.slice(1).split('/');mode=r;idx=lessons[n]&&/^[0-5]$/.test(n)?+n:0;pos=score=0;header()
switch(r){
case 'lessons':section('Lộ trình học',`<div class="note">Sơ cấp · Đã hoàn thành ${state.done.length}/6 bài</div>`+list());break
case 'progress':section('Tiến độ của bạn',`<div class="note">${streak()} ngày liên tiếp · ${state.done.length}/6 bài hoàn thành · ${state.saved.length} từ đã lưu</div><p>Hoàn thành một lượt kiểm tra hoặc luyện nghe mỗi ngày để duy trì chuỗi. Tiến độ được lưu trên trình duyệt này.</p><h2>Bài học</h2>`+list());break
case 'lesson':lesson();break
case 'words':case 'saved':dictionary(r==='saved');break
case 'flash':case 'review':deck=r==='review'?state.saved.map(i=>words[i]):shuffle(words);if(deck.length)flash();else go('saved');break
case 'practice':section('Luyện tập', [['flash','Thẻ ghi nhớ','36 thẻ từ vựng'],['listen','Luyện nghe','10 câu nghe và chọn nghĩa'],['quiz','Kiểm tra','10 câu trắc nghiệm'],['saved','Sổ từ đã lưu',state.saved.length+' từ']].map(([k,t,s],i)=>`<button class="lesson" onclick="go('${k}')">${tile(i,icon(['cards','audio','quiz','save'][i]))}<span>${t}<small class="sub">${s}</small></span></button>`).join(''));break
case 'listen':case 'quiz':case 'test':deck=r==='test'?shuffle(lessons[idx].w):shuffle(words).slice(0,10);quiz();break
default:home()}}
window.onhashchange=render;render()
