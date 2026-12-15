/* منازل القمر — مكتبة مشتركة: التخزين، النتيجة، الخلفية، الجولات (اختيار/فرز/ترتيب)، التلميحات */
(function(){
var MZ=window.MZ={};

/* ---------- أدوات ---------- */
MZ.ar=function(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
MZ.esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
MZ.$=function(id){return document.getElementById(id)};
MZ.el=function(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
MZ.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a};
MZ.get=function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
MZ.set=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
MZ.RESULT='manazil.result.v1';
MZ.result=function(){return MZ.get(MZ.RESULT,null)};

/* ---------- المهارات ---------- */
MZ.SUBNAME={'م١-١':'الجسم المضيء والجسم الذي يعكس الضوء','م١-٢':'الجزء المضيء والجزء المظلم من الكرة','م٢-١':'الشمس والأرض والقمر','م٢-٢':'دوران الأرض والليل والنهار','م٣-١':'الدوران حول جسم','م٣-٢':'الاتجاهات والمواقع','م٤-١':'الترتيب والأنماط','م٤-٢':'الأيام والأسابيع'};
MZ.GROUPS=[{id:'م١',name:'الضوء',subs:['م١-١','م١-٢']},{id:'م٢',name:'الشمس والأرض',subs:['م٢-١','م٢-٢']},{id:'م٣',name:'الدوران والمواقع',subs:['م٣-١','م٣-٢']},{id:'م٤',name:'الأنماط والزمن',subs:['م٤-١','م٤-٢']}];
/* حالة كل مهمة رئيسة من نتيجة الاختبار: low = سنتعلمه معًا، mid = يحتاج مراجعة، ok = متقن، null = لا توجد نتيجة */
MZ.groupStatus=function(res){
  var out={};
  MZ.GROUPS.forEach(function(g){
    if(!res||!res.subs){out[g.id]=null;return}
    var ok=0,n=0;g.subs.forEach(function(s){var o=res.subs[s];if(o){ok+=o.ok;n+=o.n}});
    out[g.id]=n===0?null:(ok===n?'ok':(ok===0?'low':'mid'));
  });
  return out;
};
MZ.STATUS_LABEL={low:'سنتعلمه معًا',mid:'يحتاج مراجعة',ok:'أتقنته',none:'اختر ما تحتاج'};

/* ---------- رسوم صغيرة ---------- */
MZ.pearl=function(on,size){
  var id='pg'+Math.floor(Math.random()*1e6);
  return '<svg viewBox="0 0 24 24" width="'+(size||22)+'" height="'+(size||22)+'" aria-hidden="true"><defs><radialGradient id="'+id+'" cx="35%" cy="32%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="'+(on?'#F4E9D0':'#8FA3B8')+'"/><stop offset="1" stop-color="'+(on?'#CDB27A':'#5F7388')+'"/></radialGradient></defs><circle cx="12" cy="12" r="9.5" fill="url(#'+id+')" stroke="'+(on?'#B8962F':'#44566B')+'" stroke-width="1.2"/></svg>';
};
MZ.pearls=function(n,total){var s='<span class="pearlrow" aria-label="'+MZ.ar(n)+' من '+MZ.ar(total)+' لآلئ">';for(var i=0;i<total;i++)s+=MZ.pearl(i<n);return s+'</span>'};
MZ.LOGO='<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="lg" cx="40%" cy="38%"><stop offset="0" stop-color="#FFF8DD"/><stop offset="1" stop-color="#E8C766"/></radialGradient></defs><circle cx="24" cy="24" r="20" fill="url(#lg)"/><circle cx="17" cy="19" r="4" fill="#D9B24E" opacity=".7"/><circle cx="29" cy="29" r="5" fill="#D9B24E" opacity=".6"/><circle cx="30" cy="15" r="2.5" fill="#D9B24E" opacity=".7"/></svg>';

/* ---------- الخلفية ---------- */
MZ.sky=function(){
  var s=MZ.$('sky');if(!s)return;
  var h='<svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice">';
  var seed=7;function r(){seed=(seed*9301+49297)%233280;return seed/233280}
  for(var i=0;i<60;i++){h+='<circle class="tw" cx="'+(r()*400).toFixed(0)+'" cy="'+(r()*520).toFixed(0)+'" r="'+(0.6+r()*1.4).toFixed(1)+'" fill="#FFF6D6"/>'}
  s.innerHTML=h+'</svg>';
};
MZ.SEA='<div class="sea" aria-hidden="true"><svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d="M0 40 Q75 10 150 40 T300 40 T450 40 T600 40 T750 40 T900 40 T1050 40 T1200 40 V90 H0Z" fill="#0F3A5E"/></svg><svg class="b" viewBox="0 0 1200 90" preserveAspectRatio="none"><path d="M0 55 Q75 30 150 55 T300 55 T450 55 T600 55 T750 55 T900 55 T1050 55 T1200 55 V90 H0Z" fill="#0A2848"/></svg></div>';

/* ---------- التنقل ---------- */
MZ.PAGES=[{k:'quiz',t:'الاختبار',h:'index.html'},{k:'low',t:'المرفأ',h:'path-low.html'},{k:'mid',t:'ظهر السفينة',h:'path-mid.html'},{k:'high',t:'عرض البحر',h:'path-high.html'},{k:'goal',t:'متحف القمر',h:'goal.html'}];
MZ.nav=function(cur){
  return '<nav class="nav" aria-label="التنقل بين الصفحات">'+MZ.PAGES.map(function(p){return '<a href="'+p.h+'"'+(p.k===cur?' aria-current="page"':'')+'>'+p.t+'</a>'}).join('')+'</nav>';
};

/* ---------- القراءة بصوت عربي (إن وُجد) ---------- */
MZ.arVoice=function(){try{var v=speechSynthesis.getVoices();for(var i=0;i<v.length;i++)if(/^ar/i.test(v[i].lang))return v[i]}catch(e){}return null};
MZ.speak=function(text){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);var v=MZ.arVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang='ar-SA';u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
MZ.addSpeak=function(btnHost,getText){
  function put(){
    if(btnHost.querySelector('.speak')||!MZ.arVoice())return;
    var b=MZ.el('button','speak','<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>اسمع');
    b.type='button';b.addEventListener('click',function(){MZ.speak(getText())});btnHost.appendChild(b);
  }
  put();
  try{if(!MZ.arVoice())speechSynthesis.addEventListener('voiceschanged',put,{once:true})}catch(e){}
};

/* ---------- التلميحات المتدرجة ---------- */
/* ينشئ شريط تلميح داخل الحاوية. reveal() يظهر التلميح التالي ويعيد false إذا انتهت */
MZ.hintUI=function(box,hints){
  var shown=0,wrap=MZ.el('div','hints');wrap.setAttribute('aria-live','polite');
  var bar=MZ.el('div','hintbar');
  var btn=MZ.el('button','hintbtn','أحتاج تلميحًا');btn.type='button';
  bar.appendChild(btn);
  if(!hints||!hints.length)bar.hidden=true;
  function reveal(){
    if(!hints||shown>=hints.length)return false;
    var d=MZ.el('div','hint','<b>تلميح '+MZ.ar(shown+1)+':</b> '+hints[shown]);wrap.appendChild(d);shown++;
    if(shown>=hints.length){btn.disabled=true;btn.textContent='انتهت التلميحات'}
    return true;
  }
  btn.addEventListener('click',reveal);
  box.appendChild(bar);box.appendChild(wrap);
  return {reveal:reveal,count:function(){return shown},hide:function(){bar.hidden=true}};
};
MZ.pearlsFor=function(hints,mistakes){var lost=Math.max(hints,mistakes>=3?2:(mistakes>=1?1:0));return Math.max(1,3-lost)};

/* ---------- هيكل بطاقة الجولة ---------- */
MZ.card=function(host,o){
  host.innerHTML='';
  var c=MZ.el('section','panel round');
  c.setAttribute('aria-label',o.tag||'جولة');
  var head=MZ.el('div','qhead','<span class="badge">'+(o.tag||'')+'</span>');
  c.appendChild(head);
  var st=MZ.el('h2','stem');st.innerHTML=o.stem;st.tabIndex=-1;c.appendChild(st);
  if(o.art){var a=MZ.el('div','art',o.art);c.appendChild(a)}
  host.appendChild(c);
  MZ.addSpeak(head,function(){return st.textContent+' '+(o.speakExtra||'')});
  return c;
};
MZ.feedback=function(c,kind,html){
  var f=c.querySelector('.fb');if(!f){f=MZ.el('div','fb');f.setAttribute('role','status');c.appendChild(f)}
  f.className='fb '+kind;f.innerHTML=html;return f;
};
MZ.nextBtn=function(c,label,fn){
  var n=c.querySelector('.next');if(n)n.remove();
  n=MZ.el('div','next');
  var b=MZ.el('button','btn gold',label||'الجولة التالية');b.type='button';b.addEventListener('click',fn);
  n.appendChild(b);c.appendChild(n);b.focus({preventScroll:false});
};

/* ---------- جولة اختيار من متعدد ---------- */
/* q:{tag,stem,art,options[],answer,hints[],explain,wrong:{i:'ملاحظة'},exam:bool,nextLabel} */
MZ.choose=function(host,q,done){
  var c=MZ.card(host,{tag:q.tag,stem:q.stem,art:q.art,speakExtra:q.options.join('، ')});
  var ul=MZ.el('ul','opts');ul.setAttribute('role','group');
  var LET=['أ','ب','ج','د','هـ'];
  var btns=q.options.map(function(t,i){
    var li=MZ.el('li');var b=MZ.el('button','opt','<span class="ltr" aria-hidden="true">'+LET[i]+'</span><span class="txt">'+t+'</span>');b.type='button';li.appendChild(b);ul.appendChild(li);return b;
  });
  c.appendChild(ul);
  var H=q.exam?null:MZ.hintUI(c,q.hints);
  var tries=0,finished=false,lastWrong=-1;
  function lockAll(){btns.forEach(function(b){b.disabled=true})}
  function finish(ok,pearls){
    finished=true;lockAll();btns[q.answer].classList.add('right');
    if(H)H.hide();
    var res={correct:ok,pearls:pearls,hints:H?H.count():0,tries:tries};
    var optTxt=String(q.options[q.answer]).replace(/<[^>]*>/g,'').trim()||'الخيار المعروض';
    var wn=(!ok&&q.exam&&q.wrong&&q.wrong[lastWrong])?' <i>'+q.wrong[lastWrong]+'</i> ':'';
    var msg=(ok?'<b>أحسنت!</b> ':'<b>الإجابة الصحيحة هي «'+optTxt+'».</b>'+wn)+(q.explain||'');
    if(!q.exam&&ok)msg+='<br>لآلئك في هذه الجولة: '+MZ.pearls(pearls,3);
    MZ.feedback(c,ok?'ok':'no',msg);
    MZ.nextBtn(c,q.nextLabel,function(){done(res)});
  }
  btns.forEach(function(b,i){
    b.addEventListener('click',function(){
      if(finished)return;
      if(i===q.answer){
        finish(true,q.exam?0:MZ.pearlsFor(H?H.count():0,tries));
      }else{
        tries++;lastWrong=i;b.classList.add('wrong');b.disabled=true;
        if(q.exam){finish(false,0);return}
        var note=(q.wrong&&q.wrong[i])?q.wrong[i]+' ':'';
        if(tries>=3){finish(false,0);return}
        var more=H.reveal();
        MZ.feedback(c,'no','<b>ليست هذه.</b> '+note+(more?'قرأتَ تلميحًا جديدًا، حاول مرة أخرى.':'حاول مرة أخرى.'));
      }
    });
  });
  return c;
};

/* ---------- جولة فرز (سحب وإفلات أو نقر ثم نقر) ---------- */
/* q:{tag,stem,items:[{id,label,bin}],bins:[{id,label}],hints[],explain} */
MZ.sort=function(host,q,done){
  var c=MZ.card(host,{tag:q.tag,stem:q.stem,speakExtra:'اسحب أو انقر على الشيء ثم انقر على السلة'});
  c.appendChild(MZ.el('p','muted','اسحب الشيء إلى السلة، أو انقر عليه ثم انقر على السلة.'));
  var bins=MZ.el('div','bins');
  q.bins.forEach(function(b){var d=MZ.el('div','bin','<h4>'+b.label+'</h4><div class="in"></div>');d.dataset.bin=b.id;d.tabIndex=0;d.setAttribute('role','button');d.setAttribute('aria-label','سلة: '+b.label);bins.appendChild(d)});
  c.appendChild(bins);
  var pool=MZ.el('div','pool');pool.setAttribute('aria-label','الأشياء');c.appendChild(pool);
  var H=MZ.hintUI(c,q.hints);
  var items={},left=q.items.length,mistakes=0,sel=null,suppress=false;
  MZ.shuffle(q.items).forEach(function(it){
    var ch=MZ.el('button','chip',it.label);ch.type='button';ch.dataset.id=it.id;items[it.id]=it;pool.appendChild(ch);
  });
  function select(ch){if(sel)sel.classList.remove('sel');sel=(sel===ch)?null:ch;if(sel)sel.classList.add('sel')}
  function place(ch,binEl){
    var it=items[ch.dataset.id];
    if(it.bin===binEl.dataset.bin){
      binEl.querySelector('.in').appendChild(ch);ch.classList.remove('sel');ch.classList.add('placed');ch.setAttribute('aria-disabled','true');ch.tabIndex=-1;
      if(sel===ch)sel=null;left--;
      MZ.feedback(c,'ok','<b>صحيح.</b> '+(it.why||''));
      if(left===0){
        var pearls=MZ.pearlsFor(H.count(),mistakes);H.hide();
        MZ.feedback(c,'ok','<b>أحسنت، أنهيتَ الفرز.</b> '+(q.explain||'')+'<br>لآلئك في هذه الجولة: '+MZ.pearls(pearls,3));
        MZ.nextBtn(c,q.nextLabel,function(){done({correct:true,pearls:pearls,hints:H.count(),mistakes:mistakes})});
      }
    }else{
      mistakes++;ch.classList.remove('sel');if(sel===ch)sel=null;ch.classList.remove('shake');void ch.offsetWidth;ch.classList.add('shake');
      var more=H.reveal();
      MZ.feedback(c,'no','<b>ليس هنا.</b> '+(it.hintWrong||'فكّر مرة أخرى.')+(more?' ظهر تلميح جديد.':''));
    }
  }
  bins.addEventListener('click',function(e){var b=e.target.closest('.bin');if(b&&sel)place(sel,b)});
  bins.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&sel){var b=e.target.closest('.bin');if(b){e.preventDefault();place(sel,b)}}});
  c.addEventListener('click',function(e){
    var ch=e.target.closest('.chip');if(!ch||ch.classList.contains('placed'))return;
    if(suppress){suppress=false;return}
    select(ch);
  });
  /* السحب */
  c.addEventListener('pointerdown',function(e){
    var ch=e.target.closest('.chip');if(!ch||ch.classList.contains('placed'))return;
    var sx=e.clientX,sy=e.clientY,ghost=null,moved=false,id=e.pointerId;
    function binAt(x,y){var el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.bin'):null}
    function mv(ev){
      if(ev.pointerId!==id)return;
      if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>8){
        moved=true;ghost=ch.cloneNode(true);ghost.classList.add('ghost');document.body.appendChild(ghost);
      }
      if(moved){
        ghost.style.left=(ev.clientX-ghost.offsetWidth/2)+'px';ghost.style.top=(ev.clientY-ghost.offsetHeight/2)+'px';
        bins.querySelectorAll('.bin').forEach(function(b){b.classList.remove('hot')});
        var b=binAt(ev.clientX,ev.clientY);if(b)b.classList.add('hot');
      }
    }
    function up(ev){
      if(ev.pointerId!==id)return;
      document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
      if(moved){
        suppress=true;setTimeout(function(){suppress=false},50);
        var b=binAt(ev.clientX,ev.clientY);
        if(ghost)ghost.remove();
        bins.querySelectorAll('.bin').forEach(function(x){x.classList.remove('hot')});
        if(b)place(ch,b);
      }
    }
    document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
  });
  return c;
};

/* ---------- جولة ترتيب بالنقر ---------- */
/* q:{tag,stem,items:[labels في الترتيب الصحيح],hints[],explain} */
MZ.order=function(host,q,done){
  var c=MZ.card(host,{tag:q.tag,stem:q.stem,speakExtra:'انقر على البطاقات بالترتيب الصحيح'});
  c.appendChild(MZ.el('p','muted','انقر على البطاقات بالترتيب الصحيح، من الأول إلى الأخير.'));
  var slots=MZ.el('div','slots');
  q.items.forEach(function(_,i){var s=MZ.el('div','slot','<span class="n">'+MZ.ar(i+1)+'</span>');slots.appendChild(s)});
  c.appendChild(slots);
  var pool=MZ.el('div','pool');c.appendChild(pool);
  var H=MZ.hintUI(c,q.hints);
  var next=0,mistakes=0;
  var order=MZ.shuffle(q.items);
  if(order.join('|')===q.items.join('|'))order.reverse();
  order.forEach(function(t){var b=MZ.el('button','chip',t);b.type='button';pool.appendChild(b)});
  pool.addEventListener('click',function(e){
    var ch=e.target.closest('.chip');if(!ch||ch.disabled)return;
    if(ch.textContent===q.items[next]){
      var s=slots.children[next];s.classList.add('full');s.appendChild(document.createTextNode(ch.textContent));ch.remove();next++;
      if(next===q.items.length){
        var pearls=MZ.pearlsFor(H.count(),mistakes);H.hide();
        MZ.feedback(c,'ok','<b>ترتيب صحيح!</b> '+(q.explain||'')+'<br>لآلئك في هذه الجولة: '+MZ.pearls(pearls,3));
        MZ.nextBtn(c,q.nextLabel,function(){done({correct:true,pearls:pearls,hints:H.count(),mistakes:mistakes})});
      }else MZ.feedback(c,'ok','<b>صحيح.</b> أكمل بالبطاقة التالية.');
    }else{
      mistakes++;ch.classList.remove('shake');void ch.offsetWidth;ch.classList.add('shake');
      var more=H.reveal();MZ.feedback(c,'no','<b>ليست هذه البطاقة الآن.</b> '+(next===0?'ما الذي يأتي أولًا؟':'ما الذي يأتي بعد «'+q.items[next-1]+'»؟')+(more?' ظهر تلميح جديد.':''));
    }
  });
  return c;
};

/* ---------- رسوم SVG مشتركة ---------- */
MZ.C={ink:'#0E1C3A',gold:'#E8B54B',sea:'#1B5E7B',coral:'#E0705C',sky:'#6FB3D9',pearl:'#F2F5F3',grass:'#4FA36B',line:'#8FA6BC',ball:'#C6D4E6'};
MZ.svg=function(vb,body,label){return '<svg viewBox="'+vb+'" role="img" aria-label="'+MZ.esc(label)+'" xmlns="http://www.w3.org/2000/svg" style="direction:ltr" font-family="Cairo,Tahoma,sans-serif">'+body+'</svg>'};
MZ.txt=function(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||'middle')+'" font-size="'+(o.s||15)+'" font-weight="'+(o.w||700)+'" fill="'+(o.c||MZ.C.ink)+'">'+s+'</text>'};
MZ.bulb=function(x,y){return '<g><circle cx="'+x+'" cy="'+y+'" r="26" fill="#FFE9A0" opacity=".45"/><circle cx="'+x+'" cy="'+y+'" r="15" fill="#FFD25A" stroke="#C78F1E" stroke-width="2"/><rect x="'+(x-7)+'" y="'+(y+14)+'" width="14" height="9" rx="2" fill="#8895A6"/></g>'};
/* كرة ومصباح: pos = left | right | top | bottom */
MZ.lampBall=function(pos,label){
  var C=MZ.C,cx=180,cy=104,off={left:[-112,0],right:[112,0],top:[0,-80],bottom:[0,80]}[pos];
  var lx=cx+off[0],ly=cy+off[1],ux=-off[0]/Math.hypot(off[0],off[1]),uy=-off[1]/Math.hypot(off[0],off[1]);
  var px=-uy,py=ux,rays='';
  [-14,0,14].forEach(function(o){
    var sx=lx+ux*30+px*o,sy=ly+uy*30+py*o,ex=cx-ux*46+px*o*0.6,ey=cy-uy*46+py*o*0.6;
    rays+='<path d="M'+sx.toFixed(1)+' '+sy.toFixed(1)+' L'+ex.toFixed(1)+' '+ey.toFixed(1)+'" stroke="#F0B72F" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>';
  });
  var lab=MZ.txt(cx,cy+5,'كرة',{s:15});
  var lampLab=(pos==='left'||pos==='right')?MZ.txt(lx,ly+46,'مصباح',{s:14}):MZ.txt(lx+(pos==='top'?58:58),ly+5,'مصباح',{s:14});
  return MZ.svg('0 0 360 208',rays+'<circle cx="'+cx+'" cy="'+cy+'" r="38" fill="'+C.ball+'" stroke="'+C.ink+'" stroke-width="2.5"/>'+lab+MZ.bulb(lx,ly)+lampLab,label||'كرة ومصباح');
};
/* فرز: شكل هندسي */
MZ.shape=function(kind,x,y,s,fill){
  s=s||18;fill=fill||MZ.C.coral;var k=MZ.C.ink;
  if(kind==='c')return '<circle cx="'+x+'" cy="'+y+'" r="'+s+'" fill="'+fill+'" stroke="'+k+'" stroke-width="2.5"/>';
  if(kind==='t')return '<path d="M'+x+' '+(y-s)+' L'+(x+s)+' '+(y+s*0.85)+' L'+(x-s)+' '+(y+s*0.85)+'Z" fill="'+fill+'" stroke="'+k+'" stroke-width="2.5" stroke-linejoin="round"/>';
  if(kind==='s')return '<rect x="'+(x-s)+'" y="'+(y-s)+'" width="'+(2*s)+'" height="'+(2*s)+'" rx="3" fill="'+fill+'" stroke="'+k+'" stroke-width="2.5"/>';
  return '';
};
})();
