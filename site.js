const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
let zh=location.search.includes('lang=zh'),slide=0,step=0,proof=0,role=0,detail=false;
const T=(en,cn)=>zh?cn:en;
const icon=(path,w=22)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const up=icon('<path d="M5 19 19 5M6 5h13v13"/>'),right=icon('<path d="M3 12h18m-8-8 8 8-8 8"/>',24),down=icon('<path d="m5 9 7 7 7-7"/>',16),globe=icon('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20M4 6.5h16M4 17.5h16"/>');
const brand='<a class="brand" href="#top"><img alt="" src="assets/mark.svg">ReGrasp</a>';
const links=()=>['problem','solution','science','mission','team'].map((a,i)=>'<a href="#'+a+'">'+T(['Problem','Solution','Science & Proof','Mission','Team'][i],['痛点','产品方案','科学与验证','使命','团队'][i])+'</a>').join('');
const tabs=(labels,attr,selected)=>'<div class="tabs">'+labels.map((x,i)=>'<button data-'+attr+'="'+i+'" aria-pressed="'+(selected===i)+'">'+x+'</button>').join('')+'</div>';
function slideData(){return [
['morning',T('The freedom to say,','重新说出那句'),T('“I can do it myself.”','「我自己来。」'),T('ReGrasp is a wearable system for hand rehabilitation after stroke. It tracks what people can do on their own and when a helping hand makes the difference.','再握是一套卒中后手部康复穿戴系统。它记录一次次抓放，让家人和治疗师看见，哪些动作已经可以独立完成，哪些还需要帮助。')],
['care',T('A little help.','少扶一把，'),T('A little more room.','多一次机会。'),T('Steadying a wrist can make a hard task possible. Recording that small gesture helps a therapist see when a family can start to step back.','一次托腕，可能就是完成动作的关键。把这份协助记下来，治疗师才有依据和家人讨论，下一次能否试着少扶一点。')],
['mission',T('Back home,','回到家，'),T('still connected.','康复仍在继续。'),T('Bring a week of practice into the next appointment. A shared record gives families and therapists a place to start the conversation.','把一周的练习带到下一次复诊。让家人和治疗师从同一份记录开始，一起讨论接下来练什么。')]
]}
function hero(){
 const [img,a,b,c]=slideData()[slide];
 $('#headline').innerHTML=a+'<em>'+b+'</em>';$('#lead').textContent=c;
 $('#hero').dataset.slide=slide;all('.heroimg').forEach((x,i)=>x.classList.toggle('on',i===slide));$('#count').textContent='0'+(slide+1);$('.bar b').style.width=(slide+1)/3*100+'%';
}
function solution(){
 const [img,name,copy]=[
 ['fit',T('Fasten with one hand','单手佩戴'),T('The controller and battery sit on the upper arm. Wide pull tabs make the forearm straps easier to close with one hand. A therapist can mark the electrode positions for the next fitting.','把电池和主控移到上臂，减轻腕部负担。宽拉环方便单手收紧绑带。治疗师可标记电极位置，让下次佩戴有迹可循。')],
 ['wearable',T('Practice with familiar objects','拿起熟悉的物品'),T('Open the fingers, bring the thumb across, hold, then release. The palm stays free to feel the weight of a cup. Muscle activity and finger motion give two views of the same attempt.','张指、对捏、持握、受控释放。掌心保持裸露，能感受杯子的重量和触感。系统结合肌电和手指运动记录同一次尝试。')],
 ['landing',T('Check how it landed','确认是否放稳'),T('An instrumented tray checks where the object lands and whether it stays upright. A slip still counts as a slip, even inside the target. The record keeps human and device assistance separate.','智能托盘检查物品能否在目标区内直立放稳。即使掉在目标区，滑脱也单独记录。家人协助与设备辅助分别标记。')]
 ][step];$('#howphoto').src='assets/'+img+'.jpg';$('#howphoto').alt=name;$('#stephead').textContent=name;$('#stepcopy').textContent=copy;
 all('[data-step]').forEach((x,i)=>x.setAttribute('aria-pressed',i===step))
}
function breakdown(){
 const a=T('Independent','独立完成'),b=T('Assisted','有协助'),c=T('Completed','完成'),d=T('Other','其他');
 $('#graph').innerHTML=[6,9].map((n,i)=>`<div class="rowlabel"><span>${i?T('Session two','第二次'):T('Session one','第一次')}</span><strong>${detail?n:15}/20 · ${detail?a:c}</strong></div><div class="dots" aria-hidden="true">${Array.from({length:20},(_,j)=>'<i class="'+(j>=15?'miss':detail&&j>=n?'assisted':'')+'"></i>').join('')}</div>`).join('')+`<div class="legend"><span>${detail?a:c}</span>${detail?'<span class="help">'+b+'</span>':''}<span class="missed">${d}</span></div>`;
 $('#change').innerHTML=(detail?T('Show completion only','只看完成率'):T('Reveal the difference','展开独立完成率'))+right;$('#change').setAttribute('aria-pressed',detail);
 $('#insight').textContent=detail?T('Independent placements rose from 6 to 9. Three more times, the hand did the work alone.','独立放稳从 6 次增加到 9 次。有 3 次，以前要扶着做，现在自己就能完成。'):T('In both sessions, the object landed successfully 15 times in 20 attempts. Can you tell which session needed less help?','两次训练各尝试 20 次，都有 15 次放稳。你能看出哪一次需要的帮助更少吗？')
}
function app(){
 const [img,a,b]=[
 ['training',T('A voice at the right moment.','一句及时的提示。'),T('The prototype pairs muscle signals with movement to count attempts. Voice cues leave both hands free. We plan to add an AI coach that can answer questions aloud.','原型结合同步的肌电和动作信号自动计次，用语音提示让双手专注练习。我们计划接入 AI 教练，让患者能在练习中直接开口提问，听到回答。')],
 ['progress',T('A record of the help you gave.','把那一次托腕也记下来。'),T('Families can review the week and add a note about a daily task. A separate assistance record preserves the context behind a successful attempt.','家属可以查看每周变化，补充日常练习记录。一次成功背后有没有人扶过手腕，也值得被记下。')],
 ['desk',T('A clearer follow-up visit.','复诊时，从变化谈起。'),T('Review pending attempts, compare assistance levels and edit the practice plan. In this demo, records and plan changes stay in this browser.','复核存疑动作，对照协助程度，调整练习计划。演示中的记录和计划变更仅保存在当前浏览器中。')]
 ][role];
 $('#screen').src='assets/'+img+T('-en.png','.png');$('#screen').alt=a;$('#screen').className=role===2?'tablet':'phone';$('#apptitle').textContent=a;$('#appbody').textContent=b;
 $('#try').href='app/'+(role===2?'therapist':'index')+'.html?demo=1&lang='+T('en','zh');
 $('#try').innerHTML=T(role===2?'Open therapist demo':'Open app demo',role===2?'打开治疗师演示':'打开应用演示')+up;
 all('[data-role]').forEach((x,i)=>x.setAttribute('aria-pressed',i===role))
}
function science(){
 const sets=[
 [[T('Working backward from a key','从一串钥匙出发'),T('Grip strength tells us little about the moment of release. We want to know whether the hand opened, the keys landed where intended and someone steadied the wrist.','握力无法说明松手的时机。我们要知道手指有没有张开，钥匙有没有放稳，以及是否有人扶过手腕。')],[T('TRIZ 01 & 02 · Separate and remove','TRIZ 01 与 02 · 分割与抽取'),T('Separate the clinic station from the home kit. Move the battery off the hand and keep electrical stimulation out of home practice.','拆分院内工作站和家庭套件。电池移到上臂，家庭练习不提供电刺激。')],[T('TRIZ 13 & 10 · Reverse and prepare','TRIZ 13 与 10 · 逆向与预先作用'),T('Put the landing sensor in the tray. Mark individual electrode positions on the fabric before the next fitting.','把落点检测放在托盘上。提前把每个人的电极位置标记在织物上。')]],
 [[T('Wearable assembly','穿戴结构'),T('Soft straps carry four pairs of adjustable hydrogel electrodes in the clinic concept. The adjustable fit still needs testing across arm sizes.','院内版本设计采用软织带承载四对可调水凝胶电极。不同臂围下的贴合度仍需验证。')],[T('V4.4 bench board','V4.4 台架电路板'),T('Our board combines an ESP32-S3 controller, audio circuitry and an isolated four-channel output stage for bench testing on resistive loads.','自研电路板集成 ESP32-S3 主控、音频电路和隔离的四通道输出级，用电阻负载进行台架测试。')],[T('From signal to record','从信号到记录'),T('The app accepts read-only sensor features. Bench signals, app tests and human observations need separate verification before we can rely on a combined score.','应用只读接收传感器特征。台架信号、应用测试与人工观察需要分别验证，才能评估综合判定的可信度。')]],
 [[T('Home practice','家庭训练'),T('The home design excludes stimulation. The voice assistant cannot trigger electrical output or change a prescription.','居家设计不包含电刺激。语音助手不能触发电刺激，也不能修改处方。')],[T('When evidence is missing','证据不足时'),T('A sensor can register movement without knowing who helped. Incomplete records stay pending until a person reviews them.','传感器能捕捉运动，却无法知道是否有人帮忙。信息不完整的记录保留为待复核。')],[T('What remains unproven','仍待验证'),T('ReGrasp is a research prototype. We have no clinical effectiveness results. Patient studies require ethics approval and clinical oversight.','再握处于研究原型阶段，尚无临床疗效结论。患者研究须先获得伦理批准并由专业人员监督。')]]
 ];
 $('#notes').innerHTML=sets[proof].map(([a,b])=>'<div><h3>'+a+'</h3><p>'+b+'</p></div>').join('');
 all('[data-proof]').forEach((x,i)=>x.setAttribute('aria-pressed',i===proof))
}
function table(headers,rows){
 return '<table><thead><tr>'+headers.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>i===0?'<th scope="row">'+x+'</th>':'<td data-label="'+headers[i]+'">'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
}
function render(){
 document.documentElement.lang=T('en','zh-CN')
 document.title=T('ReGrasp — The freedom to say “I can do it myself.”','ReGrasp 再握 — 重新说出那句「我自己来。」')
 const demo=T('Try the app','体验应用'),watch=T('Watch film','观看短片');
 $('#page').innerHTML=`
 <header><div class="navinner">${brand}<nav id="links">${links()}</nav><div class="tools">
 <div class="language"><button id="lang" aria-label="${T('Change language','切换语言')}" aria-expanded="false">${globe}${T('EN','中')}${down}</button><div class="langbox" hidden><button data-lang="en">English</button><button data-lang="zh">简体中文</button></div></div>
 <a class="outline" href="#app">${demo}${up}</a>
 <button class="burger" aria-controls="links" aria-expanded="false" aria-label="${T('Menu','菜单')}">${icon('<path d="M2 7h20M2 16h20"/>')}</button></div></div></header>
 <main id="top"><section id="hero" aria-label="ReGrasp">
 ${slideData().map(([src],i)=>'<img alt="" class="heroimg '+(slide===i?'on':'')+'" src="assets/'+src+'.jpg" fetchpriority="'+(i?'low':'high')+'">').join('')}
 <div class="copy">
 <div class="kicker">${T('Conrad Challenge &nbsp;/&nbsp; Health &amp; Nutrition','康莱德挑战赛 &nbsp;/&nbsp; 健康与营养')}</div>
 <div aria-live="polite"><h1 id="headline"></h1><p id="lead"></p></div>
 <div class="actions"><button class="mainbtn filmopen"><span class="play"></span>${watch}</button><a href="#science">${T('Explore the science','探索技术原理')}${up}</a></div>
 </div>
 <div class="slides"><span id="count"></span><div class="bar"><b></b></div>03<button aria-label="${T('Previous slide','上一张')}" data-slide="-1">${right}</button><button aria-label="${T('Next slide','下一张')}" data-slide="1">${right}</button></div></section>
 <div class="stats">
 <a href="#sources"><strong>${T('17.8M','1,780 万')}</strong>${T('Adults aged 40+ living with stroke in China, 2020','2020 年中国 40 岁及以上卒中现患人数')} <sup>[1]</sup></a>
 <a href="#sources"><strong>90.5%</strong>${T('Discharged home in a Chinese stroke registry','中国一项卒中登记研究中出院回家的比例')} <sup>[2]</sup></a>
 <a href="#solution"><strong>4</strong>${T('Stages of a grasp, from opening to release','从张指到释放，抓放动作的四个阶段')}</a>
 <a href="#mission"><strong>${T('1 Goal','一个目标')}</strong>${T('More independence in everyday life','让日常生活多一分自主')}</a></div>
 <section id="problem" class="split"><div class="words"><div class="kicker">${T('The problem','真实困境')}</div>
 <h2>${T('Should I help,<br><em>or wait?</em>','扶一把，<br><em>还是等一等？</em>')}</h2>
 <p>${T('The keys are on the table. He reaches for them. His wife’s hand hovers just below his wrist. A little support could get them out the door on time. A few more seconds might let him do it himself.','钥匙就放在桌上。他伸出手，爱人的手停在他的手腕下方。扶一把，两个人就能准时出门。再等几秒，也许他自己就能拿起来。')}</p>
 <p>${T('At the next appointment, both versions of that morning look the same on a checklist. One checkmark. One crucial detail missing.','到了复诊那天，两种不同的早晨，在训练表上都只留下一个勾。谁扶过，什么时候松了手，已经看不出来了。')}</p>
 <a class="under" href="#difference">${T('See what a checkmark misses','看看一个勾漏掉了什么')}${right}</a></div><img src="assets/care.jpg" alt="${T('A family member gently holds an older hand','家人轻轻握住长辈的手')}"></section>
 <section id="solution" class="split reverse"><img id="howphoto" alt=""><div class="words">
 <div class="kicker">${T('The solution','产品方案')}</div><h2>${T('A wearable guide for <em>everyday practice.</em>','把康复训练带回<em>日常生活。</em>')}</h2>
 ${tabs(T(['Fit','Grasp','Release'],['佩戴','抓握','释放']),'step',step)}
 <div class="live" aria-live="polite"><h3 id="stephead"></h3><p id="stepcopy"></p></div>
 <small>${T('Industrial design concept · Early hardware marked S4','工业设计效果图 · 早期硬件代号 S4')}</small></div></section>
 <section id="difference" class="band"><div><div class="kicker">${T('Simulated example · No patient data','模拟示例 · 无患者数据')}</div><h2>${T('Both scored <em>75%.</em>','完成率都是 <em>75%。</em>')}</h2><p id="insight" aria-live="polite"></p></div>
 <div class="graphbox"><div id="graph"></div><button id="change" class="mainbtn"></button><small>${T('Each dot is one attempt. In each session, two slips, two incomplete attempts and one pending review make up the other five.','每个点代表一次尝试。两组各有 2 次滑脱、2 次未完成和 1 次待复核。')}</small></div></section>
 <section class="paper" id="compare"><div class="kicker">${T('Comparison','方案对比')}</div><h2>${T('What can we <em>see?</em>','我们能<em>看见什么？</em>')}</h2>
 ${table(T(['What is recorded','Completion checklist','Grip dynamometer','ReGrasp design'],['记录内容','完成打卡表','握力计','再握设计']),T([
 ['A completed task','A checkmark','Grip force','Motion and placement together'],['A slip into the tray','Requires a note','No landing signal','Flagged separately from a controlled release'],['A steadying hand','Requires a note','No assistance record','Separate human and device labels'],['An uncertain attempt','Depends on the form','Requires observation','Held for therapist review']
 ],[['是否完成','勾选结果','握力数值','动作和落点联合记录'],['物品滑落到托盘中','需另加备注','无落点信息','滑脱与受控释放分开记录'],['有人托住手腕','需另加备注','不记录协助','分别标记人工协助与设备辅助'],['无法判断的尝试','取决于表单设计','需结合观察','保留给治疗师复核']]))}
 <small>${T('Comparison of recording methods. ReGrasp features are design goals pending validation.','按记录方式对比。再握功能为设计目标，仍需验证。')}</small></section>
 <section id="app" class="band"><div><div class="kicker">${T('ReGrasp app · Sample data','再握应用 · 示例数据')}</div>
 ${tabs(T(['Patient','Family','Therapist'],['患者','家属','治疗师']),'role',role)}<div aria-live="polite"><h2 id="apptitle"></h2><p id="appbody"></p></div>
 <a class="mainbtn" target="_blank" rel="noopener" id="try"></a><small>${T('Explore the prototype with sample records. Live training requires compatible sensor input.','演示使用示例记录。实时训练需连接适配的传感器。')}</small></div>
 <div class="screenwrap"><img id="screen" alt=""></div></section>
 <section class="paper" id="science"><div class="sciencehead"><div><div class="kicker">${T('Science & proof','科学与验证')}</div><h2>${T('Inside <em>ReGrasp.</em>','走进<em>再握。</em>')}</h2>
 <p>${T('We have designed and assembled our own board. The first bench tests are underway. Our next question is whether two therapists and the system agree on what counts as independent.','团队已完成自研电路板的设计与焊接，正在进行首轮台架测试。下一步要回答的是，系统对「独立完成」的判断能否与两名治疗师的评分一致。')}</p></div>
 <figure><img src="assets/board.jpg" alt="ReGrasp V4.4 PCB"><figcaption>${T('V4.4 · Board visualization from our design files','V4.4 · 基于团队设计文件的三维重建')}</figcaption></figure></div>
 ${tabs(T(['Principles & TRIZ','Hardware','Safety & limits'],['原理与 TRIZ','硬件结构','安全与边界']),'proof',proof)}<div id="notes" aria-live="polite"></div>
 <h3 class="log">${T('Validation roadmap','验证路线图')}</h3>
 ${table(T(['Phase','Method','Decision criteria','Status'],['阶段','方法','判定条件','进度']),T([
 ['01 · Bench','Four 500 Ω resistive loads','Check heating, interference and shutdown under fault conditions.','Debugging'],
 ['02 · Agreement','Proposed 30-person study at three sites in Shanghai','Target κ ≥ 0.80 against blinded ratings and under 5% false-independent labels.','Planned'],
 ['03 · Daily use','New object at week four, without the device','Check if gains carry over. Target 20% more verified attempts per therapist hour.','Planned']
 ],[['01 · 台架','四路 500 Ω 纯电阻负载','检查温升、干扰及故障条件下的关断表现。','调试中'],['02 · 一致性','拟在上海三家机构开展 30 人研究','与盲评的一致性目标为 κ ≥ 0.80，误判为独立完成的比例低于 5%。','计划中'],['03 · 日常使用','第四周脱离设备，用陌生物品复测','检查能力能否迁移。目标是每治疗师工时可核验的尝试次数提高 20%。','计划中']]))}</section>
 <section id="mission"><div><div class="kicker">${T('Our mission','团队使命')}</div><h2>${T('One day, she’ll reach for <em>his hand.</em>','有一天，她再伸手，<br>只是为了<em>牵他的手。</em>')}</h2>
 <p>${T('Just to hold it. The keys will already be in his pocket. That’s the future we’re working toward.','那时，钥匙已经在他的口袋里。这就是我们希望和每个家庭一起走到的明天。')}</p><button class="filmopen under"><span class="play"></span>${T('Watch the story · 4 min','观看故事 · 4 分钟')}</button></div></section>
 <section class="paper" id="team"><div><div class="kicker">${T('The team','团队')}</div><h2>${T('The people behind <em>ReGrasp.</em>','<em>再握</em>背后的五个人。')}</h2><p>${T('Our captain, Yinuo Gong, came to hand rehabilitation through studies of neuroscience and Parkinson’s disease. Five of us came together around a question that stayed with us. How do we notice the first time someone needs a little less help at home?','队长龚伊诺从神经科学与帕金森病研究出发，开始关注日常动作背后的自主能力。一个共同的问题让我们五个人走到一起。回到家后，第一次可以少扶一点的时刻，怎样才能被看见？')}</p></div>
 <ul>${[['Yinuo Gong','龚伊诺','Captain · Clinical research','队长 · 临床研究'],['Ruike Wang','王睿克','Hardware & safety','硬件与安全'],['Jinuo Bao','包季诺','Human factors','人因与穿戴设计'],['Yichun Wang','王奕淳','Signals & AI','信号与人工智能'],['Yuxi Deng','邓雨熙','Commercial strategy','商业策略']].map(([en,cn,a,b])=>'<li>'+T(en,cn)+'<span>'+T(a,b)+'</span></li>').join('')}</ul></section>
 <footer id="sources"><div class="kicker">${T('Sources','研究出处')}</div>
 <ol><li><a href="https://doi.org/10.1001/jamanetworkopen.2023.1455" target="_blank" rel="noopener">Tu et al. · JAMA Network Open, 2023 ${up}</a><p>${T('National estimate for Chinese adults aged 40 and over in 2020, across all stroke types.','2020 年中国 40 岁及以上人群各类卒中现患人数的全国估计。')}</p></li>
 <li><a href="https://bmjopen.bmj.com/content/14/3/e082279" target="_blank" rel="noopener">Yin et al. · BMJ Open, 2024 ${up}</a><p>${T('Table 3. Of 837,897 patients with acute ischaemic stroke in 1,473 Chinese hospitals, 758,194 went home at discharge.','表 3 显示，中国 1,473 家医院登记的 837,897 名急性缺血性卒中患者中，758,194 人出院后回家。')}</p></li></ol>
 <div class="foot">${brand}<small>${T('Conrad Challenge · Research prototype · Concept imagery','康莱德挑战赛 · 研究原型 · 产品效果图')}</small><a href="#top">${T('Back to top','回到顶部')} ↑</a></div></footer></main>`;
 hero();solution();breakdown();science();app();scrollNav()
 $('#filmTitle').textContent=T('ReGrasp · I can do it myself','再握 · 我自己来');$('.close').setAttribute('aria-label',T('Close film','关闭短片'));
 $('.chapters').innerHTML=[0,28,58,96,126,163,200,220].map((n,i)=>'<button data-seek="'+n+'">'+T(['Keys','Movement','Wearable','Clinic & home','Evidence','App','Team','Closing'][i],['钥匙','动作','穿戴','院内与家庭','数据','应用','团队','尾声'][i])+'</button>').join('')
}
const film=$('#film'),v=$('video')
function scrollNav(){$('header')?.classList.toggle('solid',scrollY>52)}
function closeMenus(){$('.langbox').hidden=true;$('#lang').setAttribute('aria-expanded','false');$('header').classList.remove('expanded');$('.burger').setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
 const el=e.target.closest('a,button')
 if(el?.id==='lang'){let hide=!$('.langbox').hidden;closeMenus();$('.langbox').hidden=hide;el.setAttribute('aria-expanded',!hide);return}
 if(el?.matches('.burger')){let open=!$('header').classList.contains('expanded');closeMenus();$('header').classList.toggle('expanded',open);el.setAttribute('aria-expanded',open);return}
 closeMenus();if(e.target===film)film.close();if(!el)return;
 let d=el.dataset
 if(d.lang){const section=all('main>section,footer').filter(e=>e.getBoundingClientRect().top<120).pop();const offset=section?.getBoundingClientRect().top;zh=d.lang==='zh';render();if(section&&section.id!=='hero')scrollBy({top:$('#'+section.id).getBoundingClientRect().top-offset,behavior:'instant'});$('#lang').focus({preventScroll:true})}
 if(d.slide){slide=(slide+3+Number(d.slide))%3;hero()}
 if(d.step){step=Number(d.step);solution()}
 if(d.proof){proof=Number(d.proof);science()}
 if(d.role){role=Number(d.role);app()}
 if(el.id==='change'){detail=!detail;breakdown()}
 if(el.matches('.filmopen')){film.showModal();v.play().catch(()=>{})}
 if(el.matches('.close'))film.close()
 if(d.seek){
  const jump=()=>{v.currentTime=Number(d.seek);v.play().catch(()=>{})}
  if(v.readyState)jump();else v.addEventListener('loadedmetadata',jump,{once:true})
 }
})
film.addEventListener('close',()=>v.pause())
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()})
addEventListener('scroll',scrollNav,{passive:true})
render()
