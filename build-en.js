// Builds the English GitHub Pages copy (docs/index.html) from the Turkish index.html.
// Day content is shown in English from each day's "en" block (the channel itself publishes in Turkish).
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'index.html'),out=path.join(__dirname,'docs','index.html');
let h=fs.readFileSync(src,'utf8');
const seedM=h.match(/<script id="seed"[\s\S]*?<\/script>/);const seed=seedM?seedM[0]:'';if(seed)h=h.replace(seed,'@@SEED@@');
const R=[
['<title>Shorts Ofisi</title>','<title>Shorts Office</title>'],['<h1>Shorts Ofisi</h1>','<h1>Shorts Office</h1>'],
["c.append(el('p','k','Günün notu'),el('p','',d.agents[a.key]))","c.append(el('p','k','Note of the day'),el('p','',EN(d,'agents')[a.key]||d.agents[a.key]))"],
["(d.trends||[]).forEach(v=>{","(d.trends||[]).forEach((v,vi)=>{"],
["(v.why||'')","((d.en&&d.en.trendWhy||[])[vi]||v.why||'')"],
["d.formulas.forEach(f=>ul.append(el('li','',f)))","((d.en&&d.en.formulas)||d.formulas).forEach(f=>ul.append(el('li','',f)))"],
["(fc.notes||[]).forEach(n=>ul.append(el('li','',n)))","(EN(d,'factCheck')[s.id]||fc.notes||[]).forEach(n=>ul.append(el('li','',n)))"],
["if(d.planNote)o.append(el('p','k',d.planNote))","if(d.planNote)o.append(el('p','k',(d.en&&d.en.planNote)||d.planNote))"],
["const c=el('div','card');c.append(el('p','k','Short '+(i+1)),el('h3','',s.title));","const c=el('div','card');c.append(el('p','k','Short '+(i+1)),el('h3','',s.title));"],
["const fmt=","const EN=(d,k)=>(d&&d.en&&d.en[k])||{};const LOC=d=>{if(!d||!d.en)return d;const e=d.en,o=JSON.parse(JSON.stringify(d));if(e.agents)o.agents=Object.assign({},o.agents,e.agents);if(e.formulas)o.formulas=e.formulas;if(e.planNote)o.planNote=e.planNote;(o.trends||[]).forEach((t,i)=>{if((e.trendTitles||[])[i])t.title=e.trendTitles[i];if((e.trendWhy||[])[i])t.why=e.trendWhy[i]});(o.skills||[]).forEach((s,i)=>{if((e.skillsWhat||[])[i])s.what=e.skillsWhat[i]});(o.shorts||[]).forEach(s=>{const x=(e.shorts||{})[s.id]||{};Object.assign(s,x);if(!x.title&&(e.titles||{})[s.id])s.title=e.titles[s.id];if((e.factCheck||{})[s.id]&&s.factCheck)s.factCheck=Object.assign({},s.factCheck,{notes:e.factCheck[s.id]})});(o.plan||[]).forEach(p=>{if((e.pinned||{})[p.shortId])p.pinnedComment=e.pinned[p.shortId]});return o};const fmt="],
["days.set(d.date,{data:d,src:'gömülü'})","days.set(d.date,{data:LOC(d),src:'gömülü'})"],
["if(!j)throw{code:'biçim'};v.data=j;cur=j;","if(!j)throw{code:'biçim'};v.data=LOC(j);cur=v.data;"],
["days.set(j.date,{data:j,src:'yerel'})","days.set(j.date,{data:LOC(j),src:'yerel'})"],
['<html lang="tr">','<html lang="en">'],
[/<meta name="claude:search"[^>]*>/,'<meta name="description" content="A 3D AI office for a Turkish history YouTube Shorts channel: eight AI workers research trends and prepare original Shorts packages every day.">'],
['Ofis kuruluyor…','Setting up the office…'],
['Tarih merakı · 4 çalışan · her gün 09:00','History Shorts · 8 workers · daily 09:00'],
['Döndürmek için sürükle · yakınlaştırmak için kaydır · bir çalışana dokun','Drag to rotate · scroll to zoom · tap a worker'],
['for="day">Gün<','for="day">Day<'],['aria-label="Gün seç"','aria-label="Choose day"'],
['>Yenile<','>Refresh<'],['>Bilgisayardan yükle<','>Load from computer<'],
['Veri: gömülü son paket<','Data: latest embedded package<'],
["name:'Trend Avcısı',role:'Nişteki viral Shorts videolarını bulur, formülü çıkarır'","name:'Trend Hunter',role:'Finds viral Shorts in the niche and extracts the formula'"],
["name:'Senarist',role:'Hook ve 40 saniyelik senaryoyu yazar'","name:'Scriptwriter',role:'Writes the hook and the 40-second script'"],
["name:'Prompt Ustası',role:'Sahne sahne video ve thumbnail promptları'","name:'Prompt Master',role:'Scene-by-scene video and thumbnail prompts'"],
["name:'Paketçi',role:'Başlık, açıklama, hashtag ve etiket paketi'","name:'Packager',role:'Title, description, hashtags and tags'"],
["name:'Doğrulayıcı',role:'Senaryolardaki bilgileri kontrol eder, riskleri işaretler'","name:'Fact Checker',role:'Checks the facts in each script and flags risks'"],
["name:'Kurgucu',role:'Satır satır ekran yazısı ve müzik havası'","name:'Editor',role:'On-screen text per line and music mood'"],
["name:'Yayın Planlayıcı',role:'Hangi Short hangi gün ve saatte; sabit yorum'","name:'Publishing Planner',role:'Which Short goes out when; pinned comment'"],
["name:'Yetenek Avcısı',role:'Ofise yeni beceriler (skill) bulur; kurmaz, önerir'","name:'Skill Scout',role:'Finds new agent skills; recommends, never installs'"],
["toLocaleString('tr-TR')","toLocaleString('en-US')"],
["lbl='Kopyala'","lbl='Copy'"],["'Kopyalandı'","'Copied'"],["'Kopyalanamadı'","'Copy failed'"],
["'Bu gün için henüz çıktı yok. Ajanlar bir sonraki çalışmada dolduracak.'","'No output for this day yet. The agents will fill it on the next shift.'"],
["'Bugün patlayanlar'","'Trending today'"],["' izlenme'","' views'"],["' abone · '","' subscribers · '"],["'/sa'","'/h'"],
["'Çalışan formül'","'Working formula'"],
["'Bugün yeni skill önerisi yok.'","'No new skill recommendations today.'"],["' kurulum'","' installs'"],["'Kurulum komutu'","'Install command'"],
["'Skill kurmak bilgisayarına başkasının yazdığı talimat ekler; önce sayfasını oku.'","'Installing a skill adds instructions written by someone else; read its page first.'"],
["'Bu gün için yayın planı yok.'","'No publishing plan for this day.'"],["' (Türkiye saati)'","' (Turkey time)'"],["'Sabitlenecek yorum'","'Comment to pin'"],["'Yorumu kopyala'","'Copy comment'"],
["'Doğrulandı'","'Verified'"],["'Dikkat: kontrol et'","'Attention: check'"],["'Kontrol edilmedi'","'Not checked'"],
["'Müzik / ses'","'Music / sound'"],["'Ekran yazısı: '","'On-screen: '"],["'Satır → ekran yazısı'","'Line → on-screen text'"],["'Ekran yazılarını kopyala'","'Copy on-screen texts'"],
["'Hook (ilk 2 sn)'","'Hook (first 2 s)'"],["'Senaryo'","'Script'"],
["'Video sahneleri (9:16)'","'Video scenes (9:16)'"],["'Thumbnail promptu'","'Thumbnail prompt'"],["'Tüm sahneleri kopyala'","'Copy all scenes'"],
["'Thumbnail yazısı'","'Thumbnail text'"],["'Açıklama + hashtag'","'Description + hashtags'"],["'Başlık + açıklamayı kopyala'","'Copy title + description'"],
["'YouTube etiketleri (Studio → Etiketler kutusu)'","'YouTube tags (Studio → Tags box)'"],["'Etiketleri kopyala'","'Copy tags'"],
["'YouTube Studio\\'yu aç'","'Open YouTube Studio'"],["'Yayınlamadan önce bilgileri kontrol et; yayın butonuna sen bas.'","'Check the facts before publishing; you press the publish button.'"],
["const l=el('a','','Docs panosu');l.href=DOC_URL;","const l=el('a','','GitHub repository');l.href='https://github.com/axmedooo/shorts-ofisi';"],
["f.append('Tüm günlerin tam arşivi: ',l)","f.append('English translation of the Turkish channel packages. Source and full archive: ',l)"],
["'Google Drive bağlı değil: claude.ai Ayarlar → Bağlayıcılar\\'dan ekle.'","'Google Drive is not connected.'"],
["'Google Drive bağlantısını Ayarlar → Bağlayıcılar\\'dan yenile.'","'Reconnect Google Drive.'"],
["'Drive okumaya izin verilmedi. Yenile\\'ye basıp izin ver.'","'Drive access was not allowed. Press Refresh to allow it.'"],
["'Drive şu an okunamadı ('+(c||'hata')+').'","'Could not read Drive ('+(c||'error')+').'"],
["'Okunuyor: '","'Reading: '"],
["'Veri: gömülü son paket (Drive bağlantısı bu görünümde yok)'","'Data: embedded packages (latest '+([...days.keys()].sort().pop()||'—')+')'"],
["'Drive\\'daki yeni günler aranıyor…'","'Looking for new days in Drive…'"],
["'Drive klasöründe henüz dosya yok; gömülü son paket gösteriliyor.'","'No files in the Drive folder yet; showing the embedded package.'"],
["'Seçilen dosyalarda geçerli gün yok.'","'No valid day in the selected files.'"],
["el('b','','bilgisayar arşivi'),el('span','',' · '+n+' gün yüklendi')","el('b','','local archive'),el('span','',' · '+n+' day(s) loaded')"],
["'3D yüklenemedi; panel çalışmaya devam ediyor.'","'3D could not load; the panel still works.'"],
["x.fillText('OFİSİ',w/2,624)","x.fillText('OFFICE',w/2,624)"],["'KAT 27 · PLAZA'","'FLOOR 27 · PLAZA'"],
["['Her gün','3 Short.','Sen yokken']","['Every day','3 Shorts.','While away']"],
["'BUGÜNÜN SHORTS\\'LARI'","'TODAY\\'S SHORTS'"],["'Ajanlar bir sonraki vardiyada dolduracak'","'The agents will fill this on the next shift'"],
["x.fillText('Tarih',40,80)","x.fillText('History',40,80)"],
["' Short hazır · '","' Shorts ready · '"],["' çalışan · her gün 09:00'","' workers · daily 09:00'"]
];
const miss=[];for(const [a,b] of R){if(typeof a==='string'?!h.includes(a):!a.test(h)){miss.push(String(a));continue}h=typeof a==='string'?h.split(a).join(b):h.replace(a,b)}
if(miss.length){console.error('build-en: not found:\n'+miss.join('\n'));process.exit(1)}
h=h.replace('@@SEED@@',()=>seed);
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,h);
new Function(h.match(/<script>\n([\s\S]*?)<\/script>/)[1]);
console.log('docs/index.html (English) written');
