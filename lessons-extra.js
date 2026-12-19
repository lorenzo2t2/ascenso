/* Ampliación: lecciones extra por nivel (sobre todo B2–C2). Cuentan para el progreso, pero no son
   obligatorias para desbloquear el examen final (u.x = true). Mismo formato que lessons-new.js. */
(()=>{
const mc=(p,o,a,e)=>({k:'mc',p,o,a,e}),gap=(p,a,e)=>({k:'gap',p,a:Array.isArray(a)?a:[a],e}),kw=(p,a,e)=>({k:'kw',p,a:Array.isArray(a)?a:[a],e}),wf=(p,a,e)=>({k:'wf',p,a:Array.isArray(a)?a:[a],e});
function unit(id,l,t,pre,sections){const q=[],plan=[],exp=[];sections.forEach(([title,body,examples,questions])=>{const ei=exp.length,start=q.length;exp.push([title,body,examples]);q.push(...questions);plan.push([[ei],questions.map((_,i)=>start+i)])});U.push({id,l,t,q,x:true,teach:exp.map(e=>`<h3>${e[0]}</h3><p>${e[1]}</p>`).join('')});EXP[id]=exp;PRE[id]=pre;CURRICULUM[id]=plan}

/* ---------------- A2 ---------------- */
unit('a2-countries','A2','Países, nacionalidades e idiomas',[['Spain / Spanish','España / español'],['Germany / German','Alemania / alemán'],['speak','hablar']],[
['País o nacionalidad','El país es un sustantivo (<b>Spain, France</b>) y la nacionalidad o el idioma un adjetivo (<b>Spanish, French</b>). Todos van con <b>mayúscula</b> en inglés.',[['I am from Spain. I am Spanish.','Soy de España. Soy español.'],['She speaks French.','Ella habla francés.']],[
 mc('I am from Italy. I am ___.',['Italian','Italy','Italien','Italish'],0,'Nacionalidad: Italian (siempre con mayúscula).'),
 gap('They live in Germany. They speak ___.','German','El idioma de Alemania es German.'),
 mc('¿Qué frase está bien?',['She is Spanish.','She is Spain.','She is from Spanish.','She Spanish is.'],0,'Nacionalidad con be: She is Spanish. Con from va el país: She is from Spain.'),
 gap('Paris is in ___ .','France','El país es France.')]],
['Preguntar de dónde eres','Para preguntar el origen: <b>Where are you from?</b> Responde con <b>I\'m from</b> + país. Para idiomas: <b>Do you speak…?</b>',[['Where are you from? — I\'m from Mexico.','¿De dónde eres? — Soy de México.'],['Do you speak Portuguese?','¿Hablas portugués?']],[
 mc('___ are you from?',['Where','What','Who','When'],0,'Origen: Where are you from?'),
 gap('I ___ from Peru.',['am',"'m"],'I am from + país.'),
 mc('Elige la respuesta a «Do you speak Chinese?»',["No, I don't.","No, I'm not.","No, I doesn't.","No, I speak not."],0,'Pregunta con do: respuesta con don\'t.'),
 gap('He is from Japan. He is ___ .','Japanese','La nacionalidad de Japón es Japanese.')]]]);

unit('a2-time','A2','La hora, las fechas y los números',[['half past','y media'],['quarter to','menos cuarto'],['the third','el tres (fecha)']],[
['Decir la hora','<b>It\'s seven o\'clock</b> (en punto), <b>half past seven</b> (y media), <b>quarter past</b> (y cuarto), <b>quarter to</b> (menos cuarto). Hasta la media se usa <b>past</b>; después, <b>to</b>.',[['It\'s half past nine.','Son las nueve y media.'],['It\'s quarter to six.','Son las seis menos cuarto.']],[
 mc('7:30 es…',['half past seven','half to seven','seven and half','half seven past'],0,'La media: half past.'),
 mc('8:45 es…',['quarter to nine','quarter past eight','quarter to eight','nine less quarter'],0,'Menos cuarto de las nueve: quarter to nine.'),
 gap('6:15 → It\'s quarter ___ six.','past','Y cuarto: quarter past.'),
 mc('¿Qué preposición va con la hora? «The film starts ___ 8 o\'clock.»',['at','in','on','to'],0,'Con horas exactas: at.')]],
['Fechas y números ordinales','Las fechas usan ordinales: <b>first, second, third, fourth… twenty-first</b>. Con días y fechas se usa <b>on</b>; con meses y años, <b>in</b>.',[['My birthday is on the third of May.','Mi cumpleaños es el 3 de mayo.'],['I was born in 2005.','Nací en 2005.']],[
 gap('1st = the ___','first','1st se lee the first.'),
 mc('Elige la preposición: «The party is ___ Friday.»',['on','in','at','by'],0,'Con días: on.'),
 mc('Elige la preposición: «We go to the beach ___ August.»',['in','on','at','to'],0,'Con meses: in.'),
 gap('22nd = the twenty-___','second','22nd se lee twenty-second.')]]]);

/* ---------------- B1 ---------------- */
unit('b1-phrasal','B1','Phrasal verbs del día a día',[['give up','dejar de / rendirse'],['look after','cuidar'],['turn down','rechazar']],[
['Rutina y casa','Un <b>phrasal verb</b> es verbo + partícula con un significado propio: <b>get up</b> (levantarse), <b>turn on/off</b> (encender/apagar), <b>look after</b> (cuidar), <b>look for</b> (buscar).',[['Can you turn off the light?','¿Puedes apagar la luz?'],['She looks after her little brother.','Cuida de su hermano pequeño.']],[
 mc('I\'m ___ my keys. Have you seen them?',['looking for','looking after','looking at','looking up'],0,'Buscar: look for.'),
 gap('Please turn ___ the TV, I want to sleep.','off','Apagar: turn off.'),
 mc('Who ___ your dog when you travel?',['looks after','looks for','gets up','gives up'],0,'Cuidar: look after.'),
 gap('I usually get ___ at seven.','up','Levantarse: get up.')]],
['Decisiones y planes','<b>Give up</b> (dejar algo / rendirse), <b>turn down</b> (rechazar), <b>put off</b> (aplazar), <b>find out</b> (averiguar). Si el objeto es un pronombre, va en medio: <b>turn it down</b>.',[['He gave up smoking.','Dejó de fumar.'],['They put off the meeting.','Aplazaron la reunión.']],[
 mc('They offered her the job, but she ___ it ___.',['turned / down','turned / off','put / up','gave / in'],0,'Rechazar: turn down; con pronombre, turn it down.'),
 gap('Don\'t ___ up! You\'re almost there.','give','Rendirse: give up.'),
 mc('We need to ___ the meeting until next week.',['put off','put on','find out','look up'],0,'Aplazar: put off.'),
 gap('I\'ll find ___ what time the train leaves.','out','Averiguar: find out.')]]]);

unit('b1-toosuch','B1','Too, enough, so y such',[['too expensive','demasiado caro'],['old enough','suficientemente mayor'],['such a','un(a) tan']],[
['Too y enough','<b>Too</b> + adjetivo = más de lo necesario (too hot). <b>Enough</b> va <b>detrás</b> del adjetivo (old enough) y <b>delante</b> del sustantivo (enough money).',[['This coffee is too hot to drink.','Este café está demasiado caliente para beberlo.'],['We don\'t have enough chairs.','No tenemos sillas suficientes.']],[
 mc('He isn\'t ___ to drive.',['old enough','enough old','too old','old too'],0,'Enough va detrás del adjetivo.'),
 gap('These shoes are ___ small for me. I need a bigger size.','too','Más pequeño de lo necesario: too small.'),
 mc('Do we have ___ for a taxi?',['enough money','money enough','too money','enough of money'],0,'Enough va delante del sustantivo.'),
 kw('The box was very heavy. I couldn\'t carry it. → TOO: The box was ___ carry.',['too heavy for me to','too heavy to'],'Too + adjetivo + (for me) + to + verbo.')]],
['So y such','<b>So</b> + adjetivo o adverbio (so tired); <b>such (a)</b> + sustantivo (such a good film, such nice people). Para la consecuencia: <b>so… that</b>, <b>such… that</b>.',[['It was so cold that we stayed in.','Hacía tanto frío que nos quedamos en casa.'],['It was such a long day.','Fue un día tan largo.']],[
 mc('It was ___ boring film that I fell asleep.',['such a','so','so a','such'],0,'Such a + adjetivo + sustantivo contable singular.'),
 gap('She was ___ tired that she went to bed at nine.','so','So + adjetivo.'),
 mc('They are ___ friendly people.',['such','so','such a','too'],0,'Sustantivo plural: such, sin a.'),
 kw('The exam was so difficult that nobody passed. → SUCH: It was ___ that nobody passed.',['such a difficult exam'],'Such a + adjetivo + sustantivo.')]]]);

unit('b1-email','B1','Correos formales e informales',[['Dear Sir or Madam','Estimado/a señor/a'],['I look forward to','quedo a la espera de'],['Best wishes','un saludo']],[
['Empezar y terminar','Informal: <b>Hi Tom,</b> … <b>See you soon / Love / Best wishes</b>. Formal: <b>Dear Mr Smith</b> o <b>Dear Sir or Madam</b>, y <b>Yours sincerely</b> (si sabes el nombre) o <b>Yours faithfully</b> (si no).',[['Dear Ms Brown, I am writing to ask about…','Estimada Sra. Brown: le escribo para preguntar por…'],['Hi Ana, thanks for your message!','¡Hola Ana, gracias por tu mensaje!']],[
 mc('Correo formal a una empresa sin saber el nombre. Empieza con…',['Dear Sir or Madam,','Hi there,','Hello friend,','Dear you,'],0,'Formal y sin nombre: Dear Sir or Madam.'),
 mc('Si empiezas con «Dear Sir or Madam», terminas con…',['Yours faithfully,','Yours sincerely,','Love,','See you!'],0,'Sin nombre: Yours faithfully.'),
 mc('¿Cuál es informal?',['See you soon!','I look forward to your reply.','Yours sincerely,','I am writing to complain.'],0,'See you soon es informal.'),
 gap('Formal: «I am ___ to apply for the job.»','writing','I am writing to…: le escribo para…')]],
['Frases útiles','Formal: <b>I would be grateful if you could…</b>, <b>I look forward to hearing from you</b>. Informal: <b>Can you…?</b>, <b>Write back soon!</b> Tras «look forward to» va <b>-ing</b>.',[['I would be grateful if you could send me more information.','Le agradecería que me enviara más información.'],['I look forward to hearing from you.','Quedo a la espera de su respuesta.']],[
 gap('I look forward to ___ (hear) from you.','hearing','Look forward to + -ing.'),
 mc('Versión formal de «Can you send me the price?»',['I would be grateful if you could send me the price.','Send me the price now.','You must send me the price.','Give me the price, OK?'],0,'I would be grateful if you could… es formal y cortés.'),
 kw('Please reply soon. (formal) → FORWARD: I ___ your reply.',['look forward to','am looking forward to'],'I look forward to + sustantivo o -ing.'),
 mc('¿Qué frase NO es apropiada en un correo formal?',["What's up?","I am writing to enquire about…","Thank you for your help.","Please find attached my CV."],0,'What\'s up? es muy informal.')]]]);

/* ---------------- B2 ---------------- */
unit('b2-future','B2','Futuro continuo y futuro perfecto',[['by then','para entonces'],['this time tomorrow','mañana a esta hora'],['by the end of','para finales de']],[
['Futuro continuo','<b>will be + -ing</b> describe una acción en curso en un momento del futuro (this time tomorrow, at 8 pm). También sirve para preguntar planes con cortesía: <b>Will you be using the car?</b>',[['This time tomorrow I\'ll be flying to Rome.','Mañana a esta hora estaré volando a Roma.'],['Will you be using the car tonight?','¿Vas a usar el coche esta noche?']],[
 mc('Don\'t call at nine. I ___ dinner then.',['will be having','will have had','have','am have'],0,'Acción en curso en un momento futuro: will be having.'),
 gap('This time next week we ___ (lie) on a beach.',['will be lying',"'ll be lying"],'Will be + -ing.'),
 mc('Pregunta cortés por planes:',['Will you be coming to the meeting?','Will you come to meeting?','Are you come to the meeting?','Do you will come?'],0,'Will you be + -ing suena cortés y neutro.'),
 kw('At 10 tomorrow I am in the middle of my exam. → BE: At 10 tomorrow I ___ my exam.',['will be doing','will be taking','will be sitting'],'Will be + -ing para la acción en curso.')]],
['Futuro perfecto','<b>will have + participio</b>: algo estará terminado <b>antes de</b> un momento futuro. Va con <b>by</b> (by Friday, by then, by the time…).',[['By June I\'ll have finished my degree.','Para junio habré terminado la carrera.'],['By the time you arrive, we\'ll have eaten.','Cuando llegues, ya habremos comido.']],[
 gap('By 2030 they ___ (build) the new airport.',['will have built',"'ll have built"],'Terminado antes de 2030: will have built.'),
 mc('By the time we get there, the film ___.',['will have started','will start','will be start','has started'],0,'Ya habrá empezado: will have started.'),
 mc('¿Qué palabra suele acompañar al futuro perfecto?',['by','since','ago','yet'],0,'By + momento futuro.'),
 kw('I will finish the report before Friday. → HAVE: I ___ the report by Friday.',['will have finished',"'ll have finished"],'Will have + participio + by.')]]]);

unit('b2-meaning','B2','Verbos que cambian de significado: stop, remember, try',[['remember to','acordarse de (hacer)'],['regret','lamentar'],['try','intentar / probar']],[
['Stop, remember y forget','<b>stop doing</b> = dejar de hacer; <b>stop to do</b> = pararse para hacer. <b>remember/forget to do</b> = acordarse/olvidarse de hacer algo (antes de hacerlo); <b>remember doing</b> = recordar algo que ya hiciste.',[['He stopped smoking.','Dejó de fumar.'],['Remember to lock the door.','Acuérdate de cerrar la puerta con llave.']],[
 mc('We stopped ___ a coffee on the way.',['to have','having','have','had'],0,'Pararse para hacer algo: stop to do.'),
 mc('I remember ___ this film as a child.',['watching','to watch','watch','watched'],0,'Recordar algo pasado: remember + -ing.'),
 gap('Don\'t forget ___ (buy) some milk.','to buy','Olvidarse de hacer algo: forget to do.'),
 mc('She stopped ___ to me after the argument.',['talking','to talk','talk','talked'],0,'Dejar de hacer: stop + -ing.')]],
['Try y regret','<b>try to do</b> = intentar (es difícil); <b>try doing</b> = probar algo para ver si funciona. <b>regret doing</b> = arrepentirse de algo hecho; <b>regret to tell/inform</b> = lamentar comunicar (formal).',[['Try restarting the computer.','Prueba a reiniciar el ordenador.'],['We regret to inform you that…','Lamentamos comunicarle que…']],[
 mc('If you can\'t sleep, try ___ a warm drink.',['having','to have','have','had'],0,'Probar algo como solución: try + -ing.'),
 mc('I tried ___ the box, but it was too heavy.',['to lift','lifting','lift','lifted'],0,'Intentar algo difícil: try to do.'),
 gap('I regret ___ (not/study) harder at school.',['not studying'],'Arrepentirse de algo pasado: regret + -ing.'),
 mc('We regret ___ you that the flight is cancelled.',['to inform','informing','inform','informed'],0,'Fórmula formal: regret to inform.')]]]);

unit('b2-colloc','B2','Colocaciones: make, do, take y have',[['make a decision','tomar una decisión'],['do research','investigar'],['take a break','hacer una pausa']],[
['Make o do','<b>make</b> = crear o producir (make a decision, a mistake, a mess, progress, an effort, money). <b>do</b> = tareas y actividades (do homework, the shopping, research, a course, someone a favour).',[['She made a mistake.','Cometió un error.'],['Could you do me a favour?','¿Me haces un favor?']],[
 mc('I need to ___ a decision today.',['make','do','take','have'],0,'Make a decision.'),
 mc('He is ___ research on climate change.',['doing','making','taking','having'],0,'Do research.'),
 gap('Sorry, I ___ a mistake in the report.','made','Make a mistake (en pasado, made).'),
 mc('We\'ve ___ a lot of progress this month.',['made','done','taken','had'],0,'Make progress.')]],
['Take o have','<b>take</b>: take a break, take a photo, take part, take place, take a risk. <b>have</b>: have a shower, have a look, have fun, have an argument.',[['Let\'s take a break.','Hagamos una pausa.'],['Can I have a look?','¿Puedo echar un vistazo?']],[
 mc('The conference will ___ place in Madrid.',['take','have','make','do'],0,'Take place: tener lugar.'),
 mc('Can I ___ a look at your notes?',['have','make','do','get'],0,'Have a look.'),
 gap('Over 500 students ___ part in the survey.','took','Take part (pasado: took).'),
 mc('Starting a business means ___ risks.',['taking','making','doing','having'],0,'Take risks.')]]]);

unit('b2-reporting','B2','Verbos para contar lo que dijo alguien',[['admit','admitir'],['deny','negar'],['warn','advertir']],[
['Verbo + -ing o + to','Estos verbos resumen lo que alguien dijo. Con <b>-ing</b>: admit, deny, suggest, recommend. Con <b>to + verbo</b>: agree, offer, promise, refuse, threaten.',[['He denied taking the money.','Negó haber cogido el dinero.'],['She offered to help.','Se ofreció a ayudar.']],[
 mc('«I didn\'t break it!» → He denied ___ it.',['breaking','to break','break','that break'],0,'Deny + -ing.'),
 mc('«I\'ll carry your bag.» → She offered ___ my bag.',['to carry','carrying','carry','that carry'],0,'Offer + to.'),
 gap('«OK, I took it.» → He admitted ___ (take) it.','taking','Admit + -ing.'),
 mc('«Why don\'t we go by train?» → She suggested ___ by train.',['going','to go','go','we going'],0,'Suggest + -ing (o suggest that we go).')]],
['Verbo + persona + to','Con <b>persona + to</b>: advise, warn, remind, persuade, encourage, ask, tell. Para negar: <b>warn someone not to</b>.',[['The doctor advised me to rest.','El médico me aconsejó descansar.'],['She reminded me to call.','Me recordó que llamara.']],[
 mc('«Don\'t touch the wire!» → He warned us ___ the wire.',['not to touch','to not touching','don\'t touch','not touching'],0,'Warn + persona + not to.'),
 gap('«Remember to send the email.» → She reminded me ___ the email.','to send','Remind + persona + to.'),
 kw('«You should apply for the job,» my friend said. → ADVISED: My friend ___ for the job.',['advised me to apply'],'Advise + persona + to.'),
 mc('«Come on, try it!» → They ___ me to try it.',['encouraged','suggested','admitted','denied'],0,'Encourage + persona + to.')]]]);

unit('b2-hypo','B2','Hipótesis: I\'d rather, it\'s time y as if',[['I\'d rather','preferiría'],['it\'s high time','ya es hora'],['as if','como si']],[
['I\'d rather e it\'s time','<b>I\'d rather + verbo base</b> (yo prefiero). <b>I\'d rather + persona + pasado</b> (prefiero que otro…). <b>It\'s (high) time + pasado</b>: ya es hora de que…',[['I\'d rather stay at home.','Preferiría quedarme en casa.'],['It\'s time we left.','Ya es hora de que nos vayamos.']],[
 mc('I\'d rather you ___ smoke here.',['didn\'t','don\'t','not','won\'t'],0,'I\'d rather + persona + pasado.'),
 gap('It\'s high time you ___ (get) a job.','got','It\'s time + pasado.'),
 mc('I\'d rather ___ by train than by bus.',['go','to go','going','went'],0,'Sujeto igual: I\'d rather + verbo base.'),
 kw('You should go to bed now; it\'s late. → TIME: It\'s ___ to bed.',['time you went','high time you went'],'It\'s time + sujeto + pasado.')]],
['As if y as though','<b>as if / as though</b> + presente si es probable (looks as if it\'s going to rain); + pasado (were) si es irreal (He talks as if he were the boss).',[['It looks as if it\'s going to rain.','Parece que va a llover.'],['He acts as if he were the boss.','Actúa como si fuera el jefe.']],[
 mc('He spends money as if he ___ a millionaire.',['were','is','be','will be'],0,'Irreal: as if + were.'),
 mc('It looks as if the shop ___ closed. The lights are off.',['is','were','be','had'],0,'Probable: presente.'),
 gap('She talks to me as though I ___ (be) a child.',['were','was'],'Irreal: were (también was en estilo informal).'),
 mc('¿Cuál significa «Parece que estás cansado»?',['You look as if you\'re tired.','You look like tired.','You seem as tired.','You look as you tired.'],0,'Look as if + frase.')]]]);

/* ---------------- C1 ---------------- */
unit('c1-inversion','C1','Inversión negativa para dar énfasis',[['seldom','rara vez'],['not until','no hasta'],['under no circumstances','bajo ningún concepto']],[
['Never, rarely, little','Con adverbios negativos al principio, el orden es de pregunta: <b>Never have I seen…</b>, <b>Rarely do we…</b>, <b>Little did she know…</b> Es un recurso formal o dramático.',[['Never have I seen such a mess.','Nunca había visto semejante desorden.'],['Little did they know what was coming.','Poco sabían lo que se avecinaba.']],[
 mc('Never ___ such a beautiful sunset.',['have I seen','I have seen','I saw','did I saw'],0,'Inversión: auxiliar + sujeto.'),
 mc('Rarely ___ to the cinema these days.',['do we go','we go','we do go','go we'],0,'Presente simple: do + sujeto + verbo.'),
 kw('She had no idea what was happening. → LITTLE: ___ what was happening.',['Little did she know'],'Little did + sujeto + verbo base.'),
 gap('Seldom ___ he complain about anything.','does','Seldom + does + sujeto (presente).')]],
['Not only, only when, under no circumstances','<b>Not only did he…, but he also…</b>; <b>Only when / Only after… did I…</b> (la inversión va en la segunda parte); <b>Under no circumstances should you…</b>',[['Not only did she win, but she also broke the record.','No solo ganó, sino que además batió el récord.'],['Only when I got home did I notice.','Solo cuando llegué a casa me di cuenta.']],[
 mc('Not only ___ late, but he also forgot the tickets.',['was he','he was','he did be','did he was'],0,'Not only + auxiliar + sujeto.'),
 mc('Only after the meeting ___ the truth.',['did I realise','I realised','I did realise','realised I'],0,'La inversión va en la frase principal.'),
 kw('You must not open this door in any situation. → CIRCUMSTANCES: Under ___ this door.',['no circumstances must you open','no circumstances should you open'],'Under no circumstances + modal + sujeto.'),
 gap('Not until the end of the film ___ we understand the title.','did','Not until… + did + sujeto.')]]]);

unit('c1-hedging','C1','Matizar y suavizar opiniones',[['tend to','tender a'],['it would appear','al parecer'],['arguably','posiblemente']],[
['Expresar cautela','En textos académicos y formales se evita afirmar con rotundidad: <b>It seems/appears that…</b>, <b>tend to</b>, <b>may/might</b>, <b>to some extent</b>, <b>arguably</b>, <b>it could be argued that</b>.',[['Young people tend to use social media more.','Los jóvenes tienden a usar más las redes.'],['It would appear that the plan has failed.','Al parecer, el plan ha fracasado.']],[
 mc('¿Qué frase es más prudente?',['The results suggest that diet may play a role.','Diet is the cause.','Diet definitely causes it.','Everyone knows diet is the reason.'],0,'Suggest + may: matiza la conclusión.'),
 gap('Prices ___ to rise in summer. (suelen)','tend','Tend to: soler, tender a.'),
 mc('«___, this is the best film of the decade.» (posiblemente)',['Arguably','Argue','Arguing','Argued'],0,'Arguably: se puede defender que.'),
 kw('People probably prefer shorter working weeks. → APPEAR: It would ___ prefer shorter working weeks.',['appear that people'],'It would appear that + frase.')]],
['Grado y generalización','Para limitar una afirmación: <b>to some extent</b>, <b>in most cases</b>, <b>by and large</b>, <b>with a few exceptions</b>. Para resaltar lo relativo: <b>relatively</b>, <b>somewhat</b>, <b>fairly</b>.',[['To some extent, I agree.','Hasta cierto punto, estoy de acuerdo.'],['By and large, the project was a success.','En general, el proyecto fue un éxito.']],[
 mc('I agree with the proposal ___ extent.',['to some','in some','at some','by some'],0,'To some extent.'),
 mc('«___ and large, customers were satisfied.»',['By','In','On','At'],0,'By and large: en general.'),
 gap('The task was ___ easy, but it took a long time. (relativamente)','relatively','Relatively: relativamente.'),
 mc('¿Cuál suaviza más «The policy failed»?',['The policy was somewhat less effective than expected.','The policy failed completely.','The policy was a total disaster.','Obviously, the policy failed.'],0,'Somewhat + comparativo suaviza la crítica.')]]]);

unit('c1-nominal','C1','Nominalización y estilo formal',[['decision','decisión'],['increase','aumento'],['failure','fracaso']],[
['De verbo a sustantivo','En el estilo formal se usan sustantivos en lugar de verbos: <b>They decided quickly</b> → <b>Their quick decision…</b>; <b>Prices increased</b> → <b>The increase in prices…</b>',[['The rise in unemployment worried the government.','El aumento del paro preocupó al gobierno.'],['Their refusal to cooperate delayed the project.','Su negativa a colaborar retrasó el proyecto.']],[
 wf('The sharp ___ in prices surprised everyone. (INCREASE)','increase','El sustantivo es igual que el verbo: increase.'),
 wf('Their ___ to sign the contract caused problems. (REFUSE)','refusal','refuse → refusal.'),
 wf('The ___ of the factory affected the town. (CLOSE)','closure','close → closure.'),
 mc('Versión formal de «Because they failed to act, the problem grew».',['Their failure to act led to the problem growing.','They failed acting, so problem grew.','The problem was growing because failing.','Failing they acted, the problem grew.'],0,'Failure to act: nominalización.')]],
['Frases nominales largas','Las ideas se condensan en grupos nominales: <b>the implementation of the new policy</b>, <b>a significant reduction in costs</b>. Ojo con las preposiciones: increase <b>in</b>, reduction <b>in</b>, impact <b>on</b>, demand <b>for</b>.',[['There has been a significant reduction in costs.','Ha habido una reducción significativa de los costes.'],['The demand for housing is growing.','La demanda de vivienda está creciendo.']],[
 mc('There has been a sharp rise ___ the number of applicants.',['in','of','on','at'],0,'Rise in + aquello que sube.'),
 mc('The new law had a huge impact ___ small businesses.',['on','in','for','at'],0,'Impact on.'),
 gap('There is a growing demand ___ renewable energy.','for','Demand for.'),
 wf('The ___ of the plan will take two years. (IMPLEMENT)','implementation','implement → implementation.')]]]);

unit('c1-ellipsis','C1','Elipsis y sustitución: so, not, do so, one',[['I hope so','eso espero'],['I\'m afraid not','me temo que no'],['do so','hacerlo']],[
['So y not','Para no repetir una frase: <b>I think so / I don\'t think so</b>, <b>I hope so / I hope not</b>, <b>I\'m afraid so / not</b>, <b>I suppose so</b>.',[['Will it rain? — I hope not.','¿Lloverá? — Espero que no.'],['Is he coming? — I think so.','¿Viene? — Creo que sí.']],[
 mc('Will the shop be open on Sunday? — I\'m afraid ___.',['not','no','don\'t','isn\'t'],0,'I\'m afraid not = me temo que no.'),
 mc('Is she going to pass? — I hope ___.',['so','it','that','yes'],0,'I hope so = espero que sí.'),
 gap('Has the train left? — I don\'t think ___ .','so','I don\'t think so.'),
 mc('¿Cuál es correcta?',['I hope not.','I don\'t hope so.','I hope no.','I not hope.'],0,'Con hope se dice «I hope not».')]],
['Do so, one, ones','<b>do so</b> sustituye a un verbo y su complemento (formal). <b>one/ones</b> sustituyen a un sustantivo contable: the red one, the new ones.',[['He was asked to leave, and he did so at once.','Le pidieron que se fuera y lo hizo enseguida.'],['I prefer the blue ones.','Prefiero los azules.']],[
 mc('Visitors may take photos, but those who ___ must not use flash.',['do so','make so','do it so','so do'],0,'Do so evita repetir «take photos».'),
 mc('These glasses are dirty. Can I have some clean ___?',['ones','one','them','it'],0,'Plural: ones.'),
 gap('I don\'t like this jacket. I prefer the black ___ .','one','Singular contable: one.'),
 mc('¿Cuál NO usa bien one?',['I need some water, a cold one.','I lost my pen, so I bought a new one.','Which car? The red one.','I\'ll take the big one.'],0,'Water es incontable: no se sustituye por one.')]]]);

unit('c1-affix','C1','Prefijos y sufijos avanzados',[['mis-','mal / erróneamente'],['over-','en exceso'],['-ness','-dad, -eza']],[
['Prefijos','Cambian el significado: <b>mis-</b> (misunderstand), <b>over-/under-</b> (overestimate, underpaid), <b>dis-/in-/ir-/il-</b> (dishonest, irrelevant, illegal), <b>re-</b> (reconsider).',[['I think you misunderstood me.','Creo que me entendiste mal.'],['Nurses are often underpaid.','A menudo las enfermeras cobran poco.']],[
 wf('They ___ the cost, which turned out to be twice as high. (ESTIMATE)','underestimated','under- + estimate: calcular por debajo de lo real.'),
 wf('Driving without a licence is ___ . (LEGAL)','illegal','Delante de l: il-.'),
 wf('Your comment is completely ___ to the discussion. (RELEVANT)','irrelevant','Delante de r: ir-.'),
 wf('Please ___ your decision before it is too late. (CONSIDER)','reconsider','re- = de nuevo.')]],
['Sufijos','Forman sustantivos (<b>-ness, -ity, -ment, -ance</b>), adjetivos (<b>-ive, -ous, -able</b>) y verbos (<b>-ise, -en, -ify</b>).',[['His kindness surprised me.','Su amabilidad me sorprendió.'],['We need to strengthen the team.','Tenemos que reforzar el equipo.']],[
 wf('The ___ of the bridge was tested. (STRONG)','strength','strong → strength.'),
 wf('She is very ___ ; she always has new ideas. (CREATE)','creative','create → creative.'),
 wf('We need to ___ the instructions. They are confusing. (SIMPLE)','simplify','simple → simplify.'),
 wf('His ___ to the problem impressed everyone. (RESPOND)','response','respond → response.')]]]);

/* ---------------- C2 ---------------- */
unit('c2-subj','C2','Subjuntivo e inversión condicional',[['were it not for','si no fuera por'],['should you need','si necesitara'],['had I known','de haberlo sabido']],[
['Condicionales sin if','En registro formal se omite <b>if</b> e invierte el orden: <b>Should you need help…</b> (If you need), <b>Were I in your position…</b> (If I were), <b>Had I known…</b> (If I had known).',[['Should you have any questions, please contact us.','Si tiene alguna pregunta, póngase en contacto con nosotros.'],['Had I known, I would have come.','De haberlo sabido, habría venido.']],[
 mc('___ you require further information, do not hesitate to call.',['Should','Would','Had','Were'],0,'Should + sujeto = if + sujeto (posibilidad).'),
 kw('If I had realised the danger, I would have stopped. → HAD: ___ the danger, I would have stopped.',['Had I realised'],'Had + sujeto + participio.'),
 mc('___ it not for your support, the project would collapse.',['Were','Had','Should','Did'],0,'Were it not for = si no fuera por (if it were not for).'),
 kw('If I were in charge, I would change the rules. → WERE: ___ in charge, I would change the rules.',['Were I'],'Were + sujeto.')]],
['El subjuntivo formal','Tras verbos y expresiones de exigencia o recomendación (<b>insist, demand, recommend, it is essential that</b>) se usa el verbo en <b>forma base</b>, sin -s: <b>It is vital that he be informed.</b>',[['They insisted that she leave immediately.','Insistieron en que se marchara de inmediato.'],['It is essential that every candidate arrive on time.','Es imprescindible que todos los candidatos lleguen puntuales.']],[
 mc('The committee recommends that the plan ___ postponed.',['be','is','will be','being'],0,'Subjuntivo: be (forma base).'),
 gap('It is essential that he ___ (attend) the meeting.','attend','Forma base, sin -s.'),
 mc('She demanded that the manager ___ an apology.',['issue','issues','issued','to issue'],0,'Demand that + forma base.'),
 mc('¿Cuál es correcta en registro formal?',['I suggest that he reconsider.','I suggest that he reconsiders to.','I suggest him reconsider.','I suggest him to reconsider.'],0,'Suggest that + sujeto + forma base.')]]]);

unit('c2-colloc','C2','Colocaciones de adverbio y adjetivo',[['deeply','profundamente'],['highly','sumamente'],['utterly','totalmente']],[
['Adverbio + adjetivo','En C2 se valoran combinaciones naturales: <b>deeply concerned</b>, <b>highly unlikely</b>, <b>bitterly disappointed</b>, <b>utterly ridiculous</b>, <b>painfully aware</b>, <b>fully aware</b>.',[['I was bitterly disappointed.','Me llevé una amarga decepción.'],['It is highly unlikely to happen.','Es muy poco probable que pase.']],[
 mc('It is ___ unlikely that the project will finish on time.',['highly','deeply','bitterly','strongly'],0,'Highly unlikely.'),
 mc('Residents are ___ concerned about the new motorway.',['deeply','highly','bitterly','utterly'],0,'Deeply concerned.'),
 mc('The fans were ___ disappointed by the result.',['bitterly','highly','fully','strongly'],0,'Bitterly disappointed.'),
 gap('She was ___ aware that everyone was watching her. (penosamente)','painfully','Painfully aware: muy consciente, con incomodidad.')]],
['Verbo + adverbio y adjetivo + sustantivo','<b>strongly recommend/oppose</b>, <b>sincerely apologise</b>, <b>categorically deny</b>; <b>a heated debate</b>, <b>a sweeping generalisation</b>, <b>a vested interest</b>.',[['The minister categorically denied the claims.','El ministro negó rotundamente las acusaciones.'],['That is a sweeping generalisation.','Eso es una generalización excesiva.']],[
 mc('The spokesperson ___ denied any involvement.',['categorically','highly','bitterly','deeply'],0,'Categorically deny.'),
 mc('Saying all teenagers are lazy is a ___ generalisation.',['sweeping','heated','vested','bitter'],0,'Sweeping generalisation.'),
 mc('The proposal led to a ___ debate in parliament.',['heated','sweeping','vested','highly'],0,'Heated debate: debate acalorado.'),
 gap('I ___ recommend reading the original novel. (encarecidamente)','strongly','Strongly recommend.')]]]);

unit('c2-advstruct','C2','No sooner, such was y so… as to',[['no sooner… than','nada más… cuando'],['such was','tal era'],['so… as to','tan… como para']],[
['No sooner y hardly','<b>No sooner had I… than…</b> y <b>Hardly/Scarcely had I… when…</b> expresan que una cosa ocurrió justo después de otra. Fíjate en <b>than</b> con no sooner y <b>when</b> con hardly.',[['No sooner had we sat down than the phone rang.','Nada más sentarnos, sonó el teléfono.'],['Hardly had she left when it started to rain.','Apenas se había ido cuando empezó a llover.']],[
 mc('No sooner had the film started ___ the power went off.',['than','when','that','then'],0,'No sooner… than.'),
 mc('Hardly ___ the house when I realised I\'d forgotten my keys.',['had I left','I had left','did I leave','I left'],0,'Hardly + had + sujeto + participio.'),
 kw('As soon as he arrived, the meeting began. → SOONER: No ___ than the meeting began.',['sooner had he arrived'],'No sooner had + sujeto + participio + than.'),
 gap('Scarcely had we finished dinner ___ the guests arrived.','when','Scarcely… when.')]],
['Such was y so… as to','<b>Such was + sustantivo + that</b> (Such was the demand that…), <b>So + adjetivo + was + sujeto + that</b> (So great was the noise that…), <b>so + adjetivo + as to + verbo</b> (so small as to be invisible).',[['Such was the demand that tickets sold out in minutes.','Tal era la demanda que las entradas se agotaron en minutos.'],['The difference was so small as to be negligible.','La diferencia era tan pequeña que resultaba insignificante.']],[
 mc('___ the noise that nobody could sleep.',['Such was','So was','Such is that','So much'],0,'Such was + sustantivo + that.'),
 mc('So strong ___ that trees were uprooted.',['was the wind','the wind was','wind was','did the wind'],0,'So + adjetivo + was + sujeto.'),
 gap('The error was so minor ___ to be irrelevant.','as','So + adjetivo + as to + verbo.'),
 kw('The demand was so high that the shop ran out. → SUCH: ___ that the shop ran out.',['Such was the demand'],'Such was + sustantivo + that.')]]]);

unit('c2-wordform','C2','Formación de palabras de nivel C2',[['undeniable','innegable'],['unprecedented','sin precedentes'],['notwithstanding','no obstante']],[
['Adjetivos exigentes','Las palabras de C2 suelen combinar prefijo y sufijo a la vez: <b>un-precedent-ed</b>, <b>in-comprehens-ible</b>, <b>un-deni-able</b>, <b>counter-product-ive</b>.',[['The crisis was unprecedented.','La crisis no tenía precedentes.'],['The instructions were incomprehensible.','Las instrucciones eran incomprensibles.']],[
 wf('The scale of the disaster was ___ . (PRECEDENT)','unprecedented','un- + precedent + -ed.'),
 wf('His talent is ___ ; nobody can question it. (DENY)','undeniable','un- + deny + -able (la y cambia a i).'),
 wf('Punishing students for mistakes can be ___ . (PRODUCT)','counterproductive','counter- + productive.'),
 wf('His explanation was totally ___ . (COMPREHEND)','incomprehensible','in- + comprehend + -ible.')]],
['Sustantivos y verbos abstractos','Sustantivos abstractos con <b>-ence, -ity, -hood, -ship</b> y verbos con <b>en-</b> o <b>-ise</b>: <b>likelihood, hardship, transparency, endanger, prioritise</b>.',[['There is a strong likelihood of rain.','Hay una alta probabilidad de lluvia.'],['We must prioritise safety.','Debemos dar prioridad a la seguridad.']],[
 wf('There is little ___ of the deal being signed this year. (LIKELY)','likelihood','likely → likelihood.'),
 wf('The family suffered great ___ after the war. (HARD)','hardship','hard → hardship.'),
 wf('The government promised greater ___ in public spending. (TRANSPARENT)','transparency','transparent → transparency.'),
 wf('Pollution continues to ___ many species. (DANGER)','endanger','en- + danger.')]]]);
})();
