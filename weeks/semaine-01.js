// Gezellig! — Semaine 1 : Hallo! (se présenter)
// Ne pas changer l'ordre des cartes : leur position sert d'identifiant à la progression.
registerWeek({
  n: 1, nl: 'Hallo!', fr: 'Se présenter',
  // [néerlandais, français, famille] — familles : s salutation, q question, p phrase, c conjugaison, n nom, m nombre, v verbe/adjectif
  cards: [
    ['Hallo!','Bonjour ! / Salut !','s'],['Goedemorgen','Bonjour (le matin)','s'],['Goedenavond','Bonsoir','s'],['Doei!','Salut ! (pour partir, familier)','s'],
    ['Tot ziens','Au revoir','s'],['Dank je wel','Merci beaucoup','s'],['Alsjeblieft','S\'il te plaît / Voilà (en tendant quelque chose)','s'],['Sorry','Pardon / Désolé','s'],
    ['Ja / Nee','Oui / Non','s'],['Ik heet …','Je m\'appelle …','p'],['Hoe heet je?','Comment tu t\'appelles ?','q'],['Ik ben Frans.','Je suis français(e).','p'],
    ['Hoe gaat het?','Comment ça va ?','q'],['Goed, en met jou?','Bien, et toi ?','p'],['Waar kom je vandaan?','D\'où viens-tu ?','q'],['Ik kom uit Frankrijk.','Je viens de France.','p'],
    ['Ik woon in …','J\'habite à …','p'],['Wat doe je?','Que fais-tu (dans la vie) ?','q'],['Ik werk bij …','Je travaille chez …','p'],['Leuk je te ontmoeten!','Ravi(e) de te rencontrer !','s'],
    ['Ik spreek een beetje Nederlands.','Je parle un peu néerlandais.','p'],['Ik leer Nederlands. Mag het in het Nederlands?','J\'apprends le néerlandais. On peut parler néerlandais ?','p'],
    ['Kunt u dat herhalen?','Pouvez-vous répéter ?','q'],['Langzamer, alstublieft.','Plus lentement, s\'il vous plaît.','p'],['Ik begrijp het niet.','Je ne comprends pas.','p'],
    ['ik ben · jij bent · hij/zij is','je suis · tu es · il/elle est','c'],['wij zijn · jullie zijn · zij zijn','nous sommes · vous êtes · ils/elles sont','c'],
    ['ik heb · jij hebt · hij/zij heeft','j\'ai · tu as · il/elle a','c'],['wij hebben · jullie hebben · zij hebben','nous avons · vous avez · ils/elles ont','c'],
    ['mijn vriendin','ma copine / ma compagne','n'],['mijn vriend','mon copain / mon compagnon','n'],['het huis','la maison (EN house)','n'],['de man · de vrouw','l\'homme · la femme','n'],
    ['een · twee · drie','un · deux · trois (EN three : d = th)','m'],['vier · vijf · zes','quatre · cinq · six','m'],['zeven · acht · negen · tien','sept · huit · neuf · dix (EN eight : cht = ght)','m'],
    ['Ik ben … jaar.','J\'ai … ans.','p'],['Lekker!','Délicieux ! / Agréable !','s'],['Gezellig!','Convivial, chaleureux, sympa','s'],['Eet smakelijk!','Bon appétit !','s']
  ],
  pcards: {
    velo:[['de fiets','le vélo'],['fietsen','faire du vélo'],['het fietspad','la piste cyclable'],['de tegenwind','le vent de face'],['Ik fiets graag.','J\'aime faire du vélo.']],
    voyages:[['reizen','voyager'],['de reis','le voyage'],['het land','le pays (EN land)'],['de trein','le train'],['Ik reis graag.','J\'aime voyager.']],
    geopol:[['het nieuws','les informations (EN news)'],['de wereld','le monde (EN world)'],['de grens','la frontière'],['de regering','le gouvernement'],['de verkiezingen','les élections']],
    desserts:[['het toetje','le dessert'],['de taart','le gâteau, la tarte'],['de appeltaart','la tarte aux pommes'],['de slagroom','la crème chantilly'],['Ik hou van toetjes.','J\'adore les desserts.']],
    nature:[['de natuur','la nature'],['het bos','la forêt'],['de zee','la mer (EN sea)'],['de bloem','la fleur (EN bloom)'],['het strand','la plage (EN strand)']],
    lecture:[['lezen','lire'],['het boek','le livre (EN book)'],['de bibliotheek','la bibliothèque'],['het verhaal','l\'histoire, le récit'],['Ik lees graag.','J\'aime lire.']],
    creatif:[['tekenen','dessiner'],['schilderen','peindre'],['maken','faire, fabriquer (EN make)'],['knutselen','bricoler (activités manuelles)'],['creatief','créatif']],
    cuisine:[['eten','manger (EN eat)'],['koken','cuisiner (EN cook)'],['het ontbijt','le petit-déjeuner'],['de kaas','le fromage'],['Ik eet graag.','J\'aime manger.']],
    danse:[['dansen','danser'],['de muziek','la musique'],['het lied','la chanson'],['de dansles','le cours de danse'],['Ik dans graag.','J\'aime danser.']],
    montagne:[['de berg','la montagne'],['wandelen','randonner, se promener'],['de sneeuw','la neige (EN snow)'],['het uitzicht','la vue, le panorama'],['skiën','skier']]
  },
  // Lignes : [rôle, néerlandais, français, réplique personnalisée et sa consigne en français pour « À toi » (facultatif)]
  dialogs: [
    {t:'Hallo, ik ben …',fr:'Bonjour, je suis …',ctx:'À une fête, deux personnes font connaissance.',lines:[
      ['A','Hallo! Ik ben Sanne. Hoe heet jij?','Bonjour ! Je suis Sanne. Comment tu t\'appelles ?'],
      ['B','Hoi Sanne! Ik heet Lucas.','Salut Sanne ! Je m\'appelle Lucas.','Hoi Sanne! Ik heet {me}.','Salut Sanne ! Je m\'appelle (ton prénom).'],
      ['A','Leuk je te ontmoeten. Hoe gaat het?','Ravie de te rencontrer. Comment ça va ?'],
      ['B','Goed, dank je. En met jou?','Bien, merci. Et toi ?'],
      ['A','Prima! Ben jij Nederlands?','Très bien ! Tu es néerlandais(e) ?'],
      ['B','Nee, ik ben Frans. Ik leer Nederlands.','Non, je suis français. J\'apprends le néerlandais.'],
      ['A','Wauw, goed zo!','Waouh, bravo !']]},
    {t:'Waar kom je vandaan?',fr:'D\'où viens-tu ?',ctx:'La conversation continue.',lines:[
      ['A','Waar kom je vandaan?','D\'où viens-tu ?'],
      ['B','Ik kom uit Frankrijk, uit Lyon.','Je viens de France, de Lyon.','Ik kom uit Frankrijk, uit …','Je viens de France, de (ta ville).'],
      ['A','En waar woon je nu?','Et où habites-tu maintenant ?'],
      ['B','Nu woon ik in Frankrijk, maar in april verhuizen we naar Nederland.','Maintenant j\'habite en France, mais en avril nous déménageons aux Pays-Bas.'],
      ['A','Leuk! Met wie?','Super ! Avec qui ?'],
      ['B','Met mijn vriendin. Zij leert ook Nederlands.','Avec ma compagne. Elle apprend aussi le néerlandais.','Met {partner}. {partner} leert ook Nederlands.','Avec (ton/ta partenaire), qui apprend aussi le néerlandais.'],
      ['A','Gezellig!','Sympa !']]},
    {t:'Wat doe je graag?',fr:'Qu\'aimes-tu faire ?',ctx:'On parle des loisirs.',lines:[
      ['A','Wat doe je in het weekend?','Que fais-tu le week-end ?'],
      ['B','Ik fiets graag. En jij?','J\'aime faire du vélo. Et toi ?','{pv} En jij?','Dis ce que tu aimes faire (ta passion). Et toi ?'],
      ['A','Ik dans graag en ik kook graag.','J\'aime danser et j\'aime cuisiner.'],
      ['B','Lekker! Wat kook je?','Miam ! Qu\'est-ce que tu cuisines ?'],
      ['A','Appeltaart! Hou jij van toetjes?','De la tarte aux pommes ! Tu aimes les desserts ?'],
      ['B','Ja, heel graag!','Oui, beaucoup !']]}
  ],
  defis: (x) => [
    {k:'w',nl:'Stel jezelf voor',fr:'Présente-toi',txt:'Présente-toi en 3 phrases : ton nom, ta nationalité, ton pays.',model:'Ik heet … Ik ben Frans. Ik kom uit Frankrijk.'},
    {k:'o',nl:'Hoe gaat het?',fr:'Comment ça va ?',txt:'Enregistre-toi : salue, demande comment ça va, réponds toi-même.',model:'Hallo! Hoe gaat het? Goed, dank je. En met jou?'},
    {k:'w',nl:'Waar woon je?',fr:'Où habites-tu ?',txt:'Écris d\'où tu viens, où tu habites et avec qui tu pars en avril.',model:'Ik kom uit Frankrijk. Ik woon in … In april verhuis ik naar Nederland met …'},
    {k:'w',nl:'Mijn passie',fr:'Ma passion',txt:'Écris 3 phrases sur ta passion : '+x.p1.fr.toLowerCase()+'.',model:'Ik hou van '+x.p1.nl+'. '+x.p1.pv+' Dat is gezellig!'},
    {k:'o',nl:'Tel tot tien',fr:'Compte jusqu\'à dix',txt:'Compte jusqu\'à dix à voix haute, puis dis ton âge.',model:'een, twee, drie … tien. Ik ben … jaar.'},
    {k:'w',nl:'Een berichtje',fr:'Un petit message',txt:'Écris un petit message à '+x.pn+' : bonjour, comment ça va, et une chose que tu aimes ('+x.p2.fr.toLowerCase()+'). Puis envoie-le par Olvid.',model:'Hoi! Hoe gaat het? Ik hou van '+x.p2.nl+'. Doei!',share:true},
    {k:'o',nl:'Mijn presentatie',fr:'Ma présentation',txt:'30 secondes : présente-toi avec tout ce que tu sais cette semaine.',model:'Hallo! Ik heet … Ik ben Frans en ik kom uit … Ik woon in … Ik hou van … Ik leer Nederlands!'}
  ],
  lesson: [
    {h:'Prononciation',p:['Les 8 sons qui font la différence. Écoute, puis répète chaque mot.'],pron:[
      ['g / ch','Raclé au fond de la gorge, comme la jota espagnole.',['goed','graag','acht']],
      ['ui','Entre « eu » et « aï », lèvres arrondies.',['huis','uit','ui']],
      ['ij / ei','Comme « aï » (proche de « eille »).',['mijn','wij','ei']],
      ['eu','Comme « eu » dans « peu ».',['neus','leuk','deur']],
      ['oe','Comme « ou ».',['goed','boek','hoe']],
      ['aa / a','« aa » long comme « â », « a » court.',['jaar','naam','man']],
      ['w','Entre le « v » français et le « w » anglais.',['wij','water','wonen']],
      ['sch','« s » suivi du « g » raclé.',['school','schoen','Scheveningen']]]},
    {h:'zijn & hebben',hfr:'être & avoir',p:['Comme en anglais : « is » = is, « hebben » ≈ have.'],
     table:{head:['zijn (être)','hebben (avoir)'],say:[0,1],rows:[['ik ben','ik heb'],['jij bent','jij hebt'],['hij/zij is','hij/zij heeft'],['wij zijn','wij hebben'],['jullie zijn','jullie hebben'],['zij zijn','zij hebben']]}},
    {h:'La question : le verbe d\'abord',p:['Comme en anglais « Are you French? ». Avec « jij », le -t tombe quand le verbe passe devant : jij komt → kom jij?'],
     phrases:[['Ben jij Frans?','Tu es français ?'],['Kom jij uit Frankrijk?','Tu viens de France ?']]},
    {h:'Ponts avec l\'anglais',table:{head:['NL','EN','Règle'],rows:[['drie','three','d = th'],['dank','thank','d = th'],['acht','eight','cht = ght'],['mijn','mine','ij = i'],['goed','good','oe = oo'],['huis','house','ui = ou']]}},
    {h:'Faux amis',table:{head:['NL','Sens','Piège'],rows:[['kind','enfant','pas « gentil » (EN kind)'],['slim','intelligent','pas « mince » (EN slim)']]}},
    {h:'La phrase-bouclier',p:['Quand on te répond en anglais :'],phrases:[['Ik leer Nederlands. Mag het in het Nederlands?','J\'apprends le néerlandais. On peut parler néerlandais ?']]}
  ],
  cando: ['Saluer et prendre congé','Dire mon nom, ma nationalité et d\'où je viens','Demander comment ça va et répondre','Compter jusqu\'à 10 et dire mon âge','Demander de répéter ou de parler plus lentement'],
  session: {
    nieuw: 'Lisez ensemble la leçon : prononciation, « zijn » et « hebben », la question verbe d\'abord.',
    play: 'Jeu de rôle « Op een feestje » (à une fête) : l\'un joue Sanne, l\'autre se présente. Tirez une carte imprévu toutes les 2 minutes.',
    imprevu: [
      ['Ton interlocuteur parle trop vite.','Langzamer, alstublieft!'],['Tu n\'as rien compris.','Sorry, ik begrijp het niet. Kunt u dat herhalen?'],
      ['On te répond en anglais.','Ik leer Nederlands. Mag het in het Nederlands?'],['On te demande ton âge.','Ik ben … jaar.'],
      ['On te propose un verre.','Ja, graag! / Nee, dank je.'],['Tu dois partir.','Ik moet gaan. Doei!'],
      ['Tu as oublié son prénom.','Sorry, hoe heet je ook alweer?'],['On te demande si tu es néerlandais(e).','Nee, ik ben Frans. Ik kom uit Frankrijk.']]
  },
  mission: {nl:'Stel je voor in 30 seconden',fr:'Présente-toi en 30 secondes',
    txt:'Envoie un message vocal ou une vidéo de 30 secondes pour te présenter en néerlandais : à ta famille néerlandaise ou à {partner}. Nom, nationalité, d\'où tu viens, ce que tu aimes.',
    ex:'Hallo! Ik heet … Ik ben Frans en ik kom uit Frankrijk. In april verhuis ik naar Nederland. Ik leer Nederlands!',
    exfr:'Bonjour ! Je m\'appelle … Je suis français(e) et je viens de France. En avril je déménage aux Pays-Bas. J\'apprends le néerlandais !'}
});
