// Gezellig! — Semaine 2 : Koffie en broodjes (café et boulangerie)
// Ne pas changer l'ordre des cartes : leur position sert d'identifiant à la progression.
registerWeek({
  n: 2, nl: 'Koffie en broodjes', fr: 'Café et boulangerie',
  cards: [
    ['Goedemiddag','Bonjour (l\'après-midi)','s'],['Graag gedaan','Avec plaisir / De rien','s'],['Prima!','Parfait ! / Très bien !','s'],
    ['Fijne dag!','Bonne journée !','s'],['Tot straks!','À tout à l\'heure !','s'],
    ['Wat mag het zijn?','Qu\'est-ce que ce sera ? (au comptoir)','q'],['Wat wilt u drinken?','Que voulez-vous boire ?','q'],['Hoeveel kost het?','Combien ça coûte ?','q'],
    ['Mag ik de rekening?','L\'addition, s\'il vous plaît ? (Puis-je avoir l\'addition ?)','q'],['Kan ik pinnen?','Je peux payer par carte ?','q'],['Nog iets?','Autre chose ?','q'],
    ['Hier opeten of meenemen?','Sur place ou à emporter ?','q'],
    ['Ik wil graag een koffie.','Je voudrais un café.','p'],['Een thee, alstublieft.','Un thé, s\'il vous plaît.','p'],['Dat is alles.','C\'est tout.','p'],
    ['Voor hier, graag.','Sur place, s\'il vous plaît.','p'],['Om mee te nemen.','À emporter.','p'],['Ik betaal contant.','Je paie en espèces.','p'],['Dat is te duur.','C\'est trop cher.','p'],
    ['de koffie','le café (la boisson, EN coffee)','n'],['de thee','le thé (EN tea)','n'],['het water','l\'eau (EN water)','n'],['de melk','le lait (EN milk)','n'],
    ['de suiker','le sucre (EN sugar)','n'],['het brood','le pain (EN bread)','n'],['het broodje','le petit pain, le sandwich','n'],['de rekening','l\'addition','n'],
    ['het geld','l\'argent','n'],['de bakker','le boulanger (EN baker)','n'],['het café','le café (le lieu)','n'],
    ['ik werk · jij werkt · hij werkt','je travaille · tu travailles · il travaille','c'],['wij werken · jullie werken · zij werken','nous travaillons · vous travaillez · ils travaillent','c'],
    ['ik drink · jij drinkt · zij drinkt','je bois · tu bois · elle boit','c'],['ik eet · jij eet · hij eet','je mange · tu manges · il mange','c'],['ik wil · jij wilt · hij wil','je veux · tu veux · il veut','c'],
    ['elf · twaalf · dertien','onze · douze · treize','m'],['twintig · dertig · veertig','vingt · trente · quarante','m'],['vijftig · zestig · zeventig','cinquante · soixante · soixante-dix','m'],
    ['tachtig · negentig · honderd','quatre-vingts · quatre-vingt-dix · cent','m'],['eenentwintig','vingt et un (mot à mot : un-et-vingt)','m'],['twee euro vijftig','2,50 €','m'],['vijf euro twintig','5,20 €','m'],
    ['drinken','boire (EN drink)','v'],['betalen','payer','v'],['bestellen','commander','v'],['kopen','acheter','v'],['duur · goedkoop','cher · bon marché','v'],['warm · koud','chaud · froid (EN cold)','v']
  ],
  pcards: {
    velo:[['de helm','le casque'],['de band','le pneu'],['het stuur','le guidon'],['snel','rapide'],['Ik fiets naar het werk.','Je vais au travail à vélo.']],
    voyages:[['het vliegveld','l\'aéroport'],['het kaartje','le billet'],['de koffer','la valise'],['het hotel','l\'hôtel'],['Ik ga op reis.','Je pars en voyage.']],
    geopol:[['de minister','le ministre'],['het parlement','le parlement'],['de oorlog','la guerre'],['de vrede','la paix'],['Europa','l\'Europe']],
    desserts:[['de stroopwafel','la gaufre au sirop'],['de poffertjes','les mini-crêpes'],['de chocolade','le chocolat'],['zoet','sucré (EN sweet)'],['Een stukje taart, graag.','Une part de gâteau, s\'il vous plaît.']],
    nature:[['de boom','l\'arbre'],['het park','le parc'],['de vogel','l\'oiseau'],['de rivier','la rivière (EN river)'],['de zon','le soleil (EN sun)']],
    lecture:[['de krant','le journal'],['het tijdschrift','le magazine'],['de boekwinkel','la librairie'],['de bladzijde','la page'],['Ik lees een boek.','Je lis un livre.']],
    creatif:[['het papier','le papier'],['de kleur','la couleur'],['de schaar','les ciseaux'],['de lijm','la colle'],['mooi','beau, joli']],
    cuisine:[['het mes','le couteau'],['de vork','la fourchette (EN fork)'],['de lepel','la cuillère'],['het bord','l\'assiette'],['Ik heb honger.','J\'ai faim. (EN hunger)']],
    danse:[['het feest','la fête'],['de dansvloer','la piste de danse'],['langzaam','lentement'],['de salsa','la salsa'],['Zullen we dansen?','On danse ?']],
    montagne:[['de top','le sommet'],['het dal','la vallée'],['klimmen','grimper (EN climb)'],['de hut','le refuge'],['de rugzak','le sac à dos']]
  },
  dialogs: [
    {t:'In het café',fr:'Au café',ctx:'Un serveur (A) prend la commande d\'un client (B).',lines:[
      ['A','Goedemiddag! Wat mag het zijn?','Bonjour ! Qu\'est-ce que ce sera ?'],
      ['B','Ik wil graag een koffie, alstublieft.','Je voudrais un café, s\'il vous plaît.'],
      ['A','Met melk en suiker?','Avec du lait et du sucre ?'],
      ['B','Alleen melk, graag.','Seulement du lait, merci.'],
      ['A','Nog iets?','Autre chose ?'],
      ['B','Ja, een stuk appeltaart.','Oui, une part de tarte aux pommes.'],
      ['A','Prima. Hier opeten of meenemen?','Très bien. Sur place ou à emporter ?'],
      ['B','Hier, graag.','Sur place, s\'il vous plaît.']]},
    {t:'Bij de bakker',fr:'Chez le boulanger',ctx:'Le boulanger (A) sert une cliente (B).',lines:[
      ['A','Goedemorgen! Zegt u het maar.','Bonjour ! Je vous écoute.'],
      ['B','Goedemorgen. Ik wil graag een bruin brood en twee croissants.','Bonjour. Je voudrais un pain complet et deux croissants.'],
      ['A','Gesneden?','Tranché ?'],
      ['B','Ja, graag. Hoeveel kost dat?','Oui, merci. Combien ça coûte ?'],
      ['A','Dat is samen vijf euro twintig.','Ça fait cinq euros vingt en tout.'],
      ['B','Kan ik pinnen?','Je peux payer par carte ?'],
      ['A','Natuurlijk. Fijne dag!','Bien sûr. Bonne journée !'],
      ['B','Dank u wel, tot ziens!','Merci, au revoir !']]},
    {t:'De rekening',fr:'L\'addition',ctx:'Un client (A) demande l\'addition au serveur (B).',lines:[
      ['A','Mag ik de rekening, alstublieft?','L\'addition, s\'il vous plaît.'],
      ['B','Natuurlijk. Twee koffie en een appeltaart: negen euro vijftig.','Bien sûr. Deux cafés et une tarte aux pommes : neuf euros cinquante.'],
      ['A','Alstublieft. Ik betaal contant.','Voilà. Je paie en espèces.'],
      ['B','Dank u wel. Hier is uw wisselgeld.','Merci. Voici votre monnaie.'],
      ['A','Dank u. Het was heerlijk!','Merci. C\'était délicieux !'],
      ['B','Graag gedaan. Tot ziens!','Avec plaisir. Au revoir !']]}
  ],
  defis: (x) => [
    {k:'w',nl:'Wat drink je graag?',fr:'Qu\'aimes-tu boire ?',txt:'Écris ce que tu bois le matin et ce que tu aimes boire au café (3 phrases).',model:'In de ochtend drink ik koffie met melk. In het café drink ik graag thee. Ik drink ook veel water.'},
    {k:'o',nl:'Bestellen',fr:'Commander',txt:'Enregistre-toi en train de commander poliment une boisson et quelque chose à manger.',model:'Goedemiddag! Ik wil graag een koffie en een stuk appeltaart, alstublieft.'},
    {k:'w',nl:'Mijn boodschappenlijst',fr:'Ma liste de courses',txt:'Écris une liste de 6 produits avec leur article : « de » ou « het ».',model:'de melk, het brood, de kaas, de koffie, het water, de suiker'},
    {k:'o',nl:'Hoeveel kost het?',fr:'Combien ça coûte ?',txt:'Lis ces prix à voix haute : 2,50 € · 4,75 € · 12,20 € · 21,99 €.',model:'twee euro vijftig, vier euro vijfenzeventig, twaalf euro twintig, eenentwintig euro negenennegentig'},
    {k:'w',nl:'Mijn favoriete café',fr:'Mon café préféré',txt:'Décris ton café ou ta pâtisserie préférée : où c\'est, ce que tu y prends, combien ça coûte. Bonus : un mot de ta passion ('+x.p1.fr.toLowerCase()+').',model:'Mijn favoriete café is in … Ik drink daar … en ik eet … Het kost … euro.'},
    {k:'w',nl:'Zullen we koffie drinken?',fr:'On prend un café ?',txt:'Écris à '+x.pn+' pour proposer un café : quand, où, et ce que tu vas prendre. Puis envoie-le par Olvid.',model:'Hoi! Zullen we morgen koffie drinken? Om tien uur in het café? Ik wil graag een stroopwafel!',share:true},
    {k:'o',nl:'Mijn ontbijt',fr:'Mon petit-déjeuner',txt:'30 secondes : décris ton petit-déjeuner idéal avec les verbes de la semaine (eten, drinken, willen).',model:'In de ochtend eet ik brood met kaas. Ik drink koffie met melk. In het weekend wil ik graag een croissant.'}
  ],
  lesson: [
    {h:'Le présent des verbes réguliers',hfr:'werken = travailler',p:['Règle : radical = infinitif moins -en. On ajoute -t avec « jij » et « hij/zij », et on garde -en au pluriel. Comme l\'anglais « he works », mais avec un -t.'],
     table:{head:['werken','drinken'],say:[0,1],rows:[['ik werk','ik drink'],['jij werkt','jij drinkt'],['hij/zij werkt','hij/zij drinkt'],['wij werken','wij drinken'],['jullie werken','jullie drinken'],['zij werken','zij drinken']]}},
    {h:'Trois pièges d\'orthographe',p:['1. Voyelle longue : eten → ik eet (on double la voyelle pour garder le son long).','2. Radical déjà en -t : pas de deuxième t (hij eet, hij zit).','3. Question avec « jij » : le -t tombe (Drink jij koffie?).','« willen » est irrégulier : ik wil, jij wilt, hij wil.'],
     phrases:[['Ik eet een broodje.','Je mange un sandwich.'],['Drink jij koffie?','Tu bois du café ?'],['Wij willen graag betalen.','Nous voudrions payer.']]},
    {h:'de ou het ?',hfr:'le, la, l\'',p:['Environ deux noms sur trois prennent « de ». Toujours « het » : les diminutifs en -je (het broodje), les langues (het Nederlands), les verbes utilisés comme noms (het eten). Au pluriel, c\'est toujours « de ».','Astuce : apprends chaque nom avec son article, comme sur les cartes.'],
     table:{head:['de','het'],say:[0,1],rows:[['de koffie','het water'],['de melk','het brood'],['de bakker','het broodje'],['de rekening','het geld']]}},
    {h:'Les nombres de 11 à 100',p:['À partir de 21, l\'unité vient avant la dizaine : 21 = een-en-twintig (un-et-vingt), comme le vieil anglais « four-and-twenty ». Les prix se disent : twee euro vijftig (2,50 €).'],
     table:{head:['Nombre','Néerlandais'],say:[1],rows:[['11','elf'],['12','twaalf'],['13','dertien'],['20','twintig'],['21','eenentwintig'],['30','dertig'],['45','vijfenveertig'],['50','vijftig'],['80','tachtig'],['99','negenennegentig'],['100','honderd']]}},
    {h:'Les phrases du café',phrases:[['Ik wil graag …','Je voudrais …'],['Mag ik …?','Puis-je avoir … ?'],['Hoeveel kost …?','Combien coûte … ?'],['Kan ik pinnen?','Je peux payer par carte ?'],['De rekening, alstublieft.','L\'addition, s\'il vous plaît.']]},
    {h:'Culture : pinnen',p:['Aux Pays-Bas, on paie presque tout par carte (« pinnen »). Beaucoup de cafés affichent « Alleen pin » : carte uniquement. Le pourboire n\'est pas obligatoire ; on arrondit si le service a été agréable. « Alstublieft » sert aussi à dire « voilà » quand on tend quelque chose.']},
    {h:'Ponts avec l\'anglais',table:{head:['NL','EN','Astuce'],rows:[['koffie','coffee','presque pareil'],['melk','milk','e = i'],['brood','bread','oo = ea'],['drinken','drink','+ -en'],['bakker','baker','k doublé'],['suiker','sugar','ui = u']]}},
    {h:'Faux amis',table:{head:['NL','Sens','Piège'],rows:[['de room','la crème','pas « la pièce » (EN room)'],['brutaal','insolent','pas « brutal »']]}}
  ],
  cando: ['Commander poliment une boisson et quelque chose à manger','Demander le prix et comprendre un montant','Payer par carte ou en espèces et demander l\'addition','Conjuguer un verbe régulier au présent','Dire « de » ou « het » pour les mots de la semaine'],
  session: {
    nieuw: 'Lisez ensemble la leçon : les verbes réguliers, « de » ou « het », les nombres et les prix.',
    play: 'Jeu de rôle « In het café » : l\'un est serveur, l\'autre client, avec la carte ci-dessous. Commandez, demandez l\'addition, payez. Tirez une carte imprévu toutes les 2 minutes, puis inversez les rôles.',
    menu: [['de koffie','3,20 €'],['de thee','2,80 €'],['de verse jus','3,90 €'],['de appeltaart','4,50 €'],['het broodje kaas','5,75 €'],['de stroopwafel','2,10 €']],
    imprevu: [
      ['Il n\'y a plus de tarte aux pommes.','Geen probleem. Dan neem ik een stroopwafel.'],['Le café n\'accepte que la carte.','Oké, dan pin ik.'],
      ['Le prix annoncé est faux.','Sorry, ik denk dat het … euro is.'],['Tu veux finalement emporter.','Om mee te nemen, graag.'],
      ['Le serveur te parle en anglais.','Ik leer Nederlands. Mag het in het Nederlands?'],['Tu renverses ton café.','Oeps, sorry! Mag ik een doekje?'],
      ['Tu veux du sucre.','Heeft u suiker?'],['Le serveur demande s\'il y a autre chose.','Nee, dank u. Dat is alles.']]
  },
  mission: {nl:'Bestel in het Nederlands',fr:'Commande en néerlandais',
    txt:'Commande une boisson et quelque chose à manger en néerlandais, puis demande le prix et paie. Si vous êtes encore en France : faites-le en appel vidéo avec votre famille néerlandaise, qui joue le serveur.',
    ex:'Goedemiddag! Ik wil graag een koffie met melk en een broodje kaas. Hoeveel kost het? Kan ik pinnen?',
    exfr:'Bonjour ! Je voudrais un café au lait et un sandwich au fromage. Combien ça coûte ? Je peux payer par carte ?'}
});
