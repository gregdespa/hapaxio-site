// Raconte-moi ton histoire — version famille.
// 90 jours : 2 jours sur 3 une question sur sa propre vie (60), 1 jour sur 3 une question sur un proche (30).
// {e} = "e" au féminin. Les questions « proches » utilisent {X} (prénom) et {il} / {le} / {e2} (accords du proche).
window.RMTH_Q = (() => {
  const PERSO = {
    grand: [
      ["Les racines", "Où es-tu né{e}, et à quoi ressemblait le monde à ce moment-là ?"],
      ["Les racines", "Pourquoi t'a-t-on donné ton prénom ? Avais-tu un surnom ?"],
      ["Les racines", "Parle de ta mère : son caractère, son métier, un souvenir d'elle."],
      ["Les racines", "Parle de ton père : son caractère, son métier, un souvenir de lui."],
      ["Les racines", "Que sais-tu de tes propres grands-parents ? Les as-tu connus ?"],
      ["Les racines", "D'où vient notre famille ? Des villages, des pays, des métiers d'autrefois ?"],
      ["Les racines", "Combien étiez-vous à la maison ? Raconte tes frères et sœurs."],
      ["Les racines", "Décris la maison de ton enfance : la cuisine, le chauffage, le jardin…"],
      ["L'enfance", "Quel est ton plus vieux souvenir ?"],
      ["L'enfance", "À quoi jouait-on quand tu étais enfant ? Explique les règles d'un jeu."],
      ["L'enfance", "Comment était l'école à ton époque ? Raconte une journée type."],
      ["L'enfance", "Que mangeait-on au quotidien ? Et les jours de fête ?"],
      ["L'enfance", "Comment se passait Noël quand tu étais petit{e} ?"],
      ["L'enfance", "Te souviens-tu de l'arrivée de la radio, de la télévision ou du téléphone à la maison ?"],
      ["L'enfance", "Raconte un été de ton enfance."],
      ["L'enfance", "Que voulais-tu faire plus tard, quand tu étais petit{e} ?"],
      ["L'enfance", "Y a-t-il un événement historique que tu as vécu enfant ? Raconte."],
      ["La jeunesse", "Comment étais-tu à 16 ans ?"],
      ["La jeunesse", "Jusqu'à quel âge es-tu allé{e} à l'école, et qu'as-tu fait ensuite ?"],
      ["La jeunesse", "Quel a été ton premier travail ? Combien gagnais-tu ?"],
      ["La jeunesse", "Où sortait-on pour s'amuser ? Raconte un bal ou une fête."],
      ["La jeunesse", "Quelle musique écoutais-tu ? Sur quoi dansais-tu ?"],
      ["La jeunesse", "Quel a été ton premier moyen de transport à toi ?"],
      ["La jeunesse", "As-tu fait ton service militaire ou un long séjour loin de chez toi ? Raconte."],
      ["La jeunesse", "Si tu pouvais dire une chose à toi-même à 20 ans, ce serait quoi ?"],
      ["L'amour", "Comment faisait-on la cour à ton époque ?"],
      ["L'amour", "Raconte le jour de ton mariage ou de ton engagement."],
      ["L'amour", "Où as-tu habité en couple la première fois ?"],
      ["L'amour", "Quel est le secret d'un couple qui dure, selon toi ?"],
      ["L'amour", "Quelle chanson te ramène à ta jeunesse ?"],
      ["La vie d'adulte", "Quel métier as-tu exercé le plus longtemps ? Raconte une journée de travail."],
      ["La vie d'adulte", "De quoi es-tu le plus fier ou la plus fière dans ta vie professionnelle ?"],
      ["La vie d'adulte", "Raconte un collègue ou un patron inoubliable."],
      ["La vie d'adulte", "Quel a été le moment le plus dur de ta vie d'adulte ?"],
      ["La vie d'adulte", "Combien coûtaient les choses à l'époque ? Le pain, une voiture, une maison ?"],
      ["La vie d'adulte", "Quel grand changement du monde t'a le plus marqué{e} ?"],
      ["La vie d'adulte", "Quel voyage ou quelle sortie a été inoubliable ?"],
      ["La vie d'adulte", "Avais-tu une passion, un sport, un loisir ?"],
      ["La vie d'adulte", "Quelle a été la meilleure décision de ta vie ?"],
      ["La vie d'adulte", "Comment as-tu vécu le début de ta retraite ?"],
      ["Les enfants", "Comment as-tu vécu la naissance de ton premier enfant ?"],
      ["Les enfants", "Raconte une grosse bêtise d'un de tes enfants."],
      ["Les enfants", "Qu'est-ce qui était le plus difficile quand on élevait des enfants à ton époque ?"],
      ["Les enfants", "Quelles traditions de famille as-tu créées ou gardées ?"],
      ["Les enfants", "Raconte des vacances en famille avec tes enfants."],
      ["Les enfants", "Qu'as-tu fait autrement que tes propres parents ?"],
      ["Les enfants", "Qu'as-tu ressenti quand tes enfants ont quitté la maison ?"],
      ["Grand-parent", "Qu'as-tu ressenti en devenant grand-parent ?"],
      ["Grand-parent", "Qu'est-ce qui change quand on devient grand-parent plutôt que parent ?"],
      ["Grand-parent", "Quelle recette de famille veux-tu transmettre ? Donne-la en détail."],
      ["Grand-parent", "Y a-t-il un objet que tu aimerais transmettre, et pourquoi celui-là ?"],
      ["Ta sagesse", "Quelles sont les trois valeurs qui ont guidé ta vie ?"],
      ["Ta sagesse", "Qu'as-tu appris de plus important en vieillissant ?"],
      ["Ta sagesse", "Sur quoi as-tu changé d'avis avec les années ?"],
      ["Ta sagesse", "Qu'est-ce qui rend vraiment heureux, selon toi ?"],
      ["Ta sagesse", "Quel conseil donnerais-tu aux jeunes de la famille pour leur travail ?"],
      ["Ta sagesse", "Y a-t-il quelque chose que tu aimerais encore faire ou voir ?"],
      ["Ta sagesse", "Comment aimerais-tu qu'on se souvienne de toi ?"],
      ["Ta sagesse", "Y a-t-il une chose que tu voudrais dire à toute la famille ?"],
      ["Ta sagesse", "Écris (ou dis) une lettre à la famille, comme si elle devait la relire dans vingt ans."]
    ],
    parent: [
      ["Les racines", "Où es-tu né{e}, et qu'est-ce qu'on t'a raconté sur le jour de ta naissance ?"],
      ["Les racines", "Pourquoi t'a-t-on donné ton prénom ? Est-ce que tu l'aimes ?"],
      ["Les racines", "Y a-t-il une histoire de famille qu'on se racontait toujours aux repas ?"],
      ["Les racines", "Avec qui as-tu grandi : frères, sœurs, cousins ? Comment vous entendiez-vous ?"],
      ["Les racines", "Décris la maison ou l'appartement de ton enfance."],
      ["Les racines", "Quelle odeur ou quel plat te ramène immédiatement à ton enfance ?"],
      ["L'enfance", "Quel est ton tout premier souvenir ?"],
      ["L'enfance", "À quoi jouais-tu quand tu étais petit{e} ? Avec qui ?"],
      ["L'enfance", "Quelle bêtise as-tu faite enfant, dont tu te souviens encore ?"],
      ["L'enfance", "Comment se passait l'école primaire pour toi ? Un ou une maîtresse marquante ?"],
      ["L'enfance", "Comment se passait Noël dans ta famille quand tu étais enfant ?"],
      ["L'enfance", "Où partiez-vous en vacances ? Raconte un été en particulier."],
      ["L'enfance", "Avais-tu un animal ? Raconte son histoire."],
      ["L'enfance", "Que voulais-tu faire « quand tu serais grand{e} » ?"],
      ["L'adolescence", "Comment étais-tu à 15 ans ? Sage, rebelle, timide, rigolo ?"],
      ["L'adolescence", "Quelle musique écoutais-tu ado ?"],
      ["L'adolescence", "Comment t'habillais-tu ? Y a-t-il une mode dont tu as honte aujourd'hui ?"],
      ["L'adolescence", "Qu'est-ce que tu faisais le week-end avec tes amis ?"],
      ["L'adolescence", "Quelle règle de tes parents trouvais-tu injuste ? Tu la comprends mieux aujourd'hui ?"],
      ["L'adolescence", "Raconte une fête ou une soirée inoubliable de ta jeunesse."],
      ["L'adolescence", "Quel a été ton premier petit boulot, et qu'as-tu fait de ton premier salaire ?"],
      ["L'adolescence", "Si tu pouvais dire une chose à toi-même à 17 ans, ce serait quoi ?"],
      ["Devenir adulte", "Qu'as-tu fait après le lycée, et comment as-tu choisi ?"],
      ["Devenir adulte", "Raconte ton premier logement à toi."],
      ["Devenir adulte", "Quel a été ton premier vrai travail ? Comment ça s'est passé ?"],
      ["Devenir adulte", "Quel métier as-tu fait le plus longtemps, et qu'est-ce que tu y aimais ?"],
      ["Devenir adulte", "Quelle a été la décision la plus difficile de ta vie professionnelle ?"],
      ["Devenir adulte", "Quel voyage t'a le plus marqué{e} ?"],
      ["Devenir adulte", "Raconte une période où tu as eu peu d'argent. Comment faisais-tu ?"],
      ["Devenir adulte", "Quelle nouvelle technologie t'a le plus impressionné{e} quand elle est arrivée ?"],
      ["L'amour", "Raconte ton premier rendez-vous amoureux marquant."],
      ["L'amour", "Quel est le secret d'un couple qui dure, selon toi ?"],
      ["L'amour", "Quelle chanson ou quel film te fait penser à ta vie amoureuse ?"],
      ["L'amour", "Quel conseil donnerais-tu à quelqu'un qui tombe amoureux pour la première fois ?"],
      ["Être parent", "Comment as-tu appris que tu allais être parent ? Qu'as-tu ressenti ?"],
      ["Être parent", "Raconte la naissance de ton premier enfant."],
      ["Être parent", "Comment as-tu choisi les prénoms de tes enfants ? Lesquels ont failli être choisis ?"],
      ["Être parent", "Quelle bêtise d'un de tes enfants te fait encore rire aujourd'hui ?"],
      ["Être parent", "Qu'est-ce qui a été le plus dur dans le fait d'être parent ?"],
      ["Être parent", "Qu'as-tu fait autrement que tes propres parents ?"],
      ["Être parent", "Raconte un souvenir de vacances en famille qui te fait sourire."],
      ["Être parent", "Quel moment en famille aimerais-tu revivre une seule fois ?"],
      ["Ce que tu es", "Quelles sont les trois valeurs qui comptent le plus pour toi ?"],
      ["Ce que tu es", "Quel a été le moment le plus difficile de ta vie, et qu'est-ce qui t'a aidé{e} à tenir ?"],
      ["Ce que tu es", "Quel a été le plus beau jour de ta vie ?"],
      ["Ce que tu es", "Qu'est-ce qui te rend vraiment heureu{x} au quotidien ?"],
      ["Ce que tu es", "Quel livre, film ou chanson a compté dans ta vie ?"],
      ["Ce que tu es", "As-tu une passion ou un talent que peu de gens connaissent ?"],
      ["Ce que tu es", "Sur quoi as-tu changé d'avis avec les années ?"],
      ["Ce que tu es", "Quelle est la meilleure décision que tu aies jamais prise ?"],
      ["Ce que tu es", "Quelle recette de famille veux-tu transmettre ? Donne-la en détail."],
      ["Ce que tu es", "Quel rêve n'as-tu pas encore réalisé ?"],
      ["Ce que tu es", "Si tu pouvais vivre une journée à n'importe quelle époque, laquelle choisirais-tu ?"],
      ["Pour la suite", "Quel conseil donnerais-tu aux jeunes de la famille pour leur travail ?"],
      ["Pour la suite", "Qu'est-ce que tu espères pour la famille dans dix ans ?"],
      ["Pour la suite", "Comment aimerais-tu qu'on se souvienne de toi ?"],
      ["Pour la suite", "Qu'as-tu appris de plus important dans ta vie ?"],
      ["Pour la suite", "Quelle tradition de famille aimerais-tu qu'on garde toujours ?"],
      ["Pour la suite", "Y a-t-il quelque chose que tu aimerais qu'on fasse tous ensemble ?"],
      ["Pour la suite", "Écris (ou dis) une lettre à la famille, comme si elle devait la relire dans vingt ans."]
    ],
    jeune: [
      ["Les racines", "Que sais-tu du jour de ta naissance ? Qui te l'a raconté ?"],
      ["Les racines", "Pourquoi t'a-t-on donné ton prénom ? As-tu un surnom ?"],
      ["Les racines", "Décris la maison ou l'appartement où tu as grandi."],
      ["Les racines", "Quelle odeur ou quel plat te ramène immédiatement à ton enfance ?"],
      ["Les racines", "Quelle histoire de famille as-tu entendue le plus souvent ?"],
      ["L'enfance", "Quel est ton tout premier souvenir ?"],
      ["L'enfance", "À quoi jouais-tu quand tu étais petit{e} ?"],
      ["L'enfance", "Quelle grosse bêtise as-tu faite enfant ?"],
      ["L'enfance", "Raconte un Noël ou un anniversaire qui t'a marqué{e}."],
      ["L'enfance", "Raconte des vacances d'enfance dont tu te souviens bien."],
      ["L'enfance", "Quel dessin animé, jeu ou jouet adorais-tu ?"],
      ["L'enfance", "Que voulais-tu faire « plus tard » quand tu étais petit{e} ?"],
      ["L'enfance", "Qui était ton meilleur ami ou ta meilleure amie d'enfance ?"],
      ["L'école", "Quel professeur t'a le plus marqué{e}, et pourquoi ?"],
      ["L'école", "Quelle matière aimais-tu, et laquelle te faisait souffrir ?"],
      ["L'école", "Raconte un voyage scolaire ou une sortie de classe."],
      ["L'école", "Comment étais-tu au collège ? Et au lycée ?"],
      ["L'école", "Quelle a été ta plus grande réussite à l'école ou dans tes études ?"],
      ["L'école", "Comment as-tu choisi ton orientation ?"],
      ["Ta vie aujourd'hui", "À quoi ressemble une journée normale pour toi en ce moment ?"],
      ["Ta vie aujourd'hui", "Qu'est-ce qui te passionne en ce moment ?"],
      ["Ta vie aujourd'hui", "Quelle musique écoutes-tu le plus ces temps-ci ?"],
      ["Ta vie aujourd'hui", "Quel film, série ou livre recommanderais-tu à toute la famille ?"],
      ["Ta vie aujourd'hui", "Quel sport ou quelle activité pratiques-tu, et qu'est-ce que ça t'apporte ?"],
      ["Ta vie aujourd'hui", "Qui sont tes amis les plus proches ? Comment les as-tu rencontrés ?"],
      ["Ta vie aujourd'hui", "Quelle application ou quel objet ne pourrais-tu pas quitter ?"],
      ["Ta vie aujourd'hui", "Qu'est-ce qui te stresse, et comment tu fais pour te calmer ?"],
      ["Ta vie aujourd'hui", "Raconte la dernière fois que tu as beaucoup ri."],
      ["Ta vie aujourd'hui", "Qu'est-ce qui est différent dans ta jeunesse par rapport à celle de tes parents ?"],
      ["Ta vie aujourd'hui", "Qu'est-ce que tu cuisines le mieux ?"],
      ["Tes expériences", "Quel voyage t'a le plus marqué{e} ?"],
      ["Tes expériences", "Quel a été ton premier petit boulot ou stage ? Comment ça s'est passé ?"],
      ["Tes expériences", "Quel a été le moment le plus difficile de ta vie jusqu'ici ?"],
      ["Tes expériences", "De quoi es-tu le plus fier ou la plus fière ?"],
      ["Tes expériences", "Quelle est la plus grande peur que tu aies surmontée ?"],
      ["Tes expériences", "Quelle décision a changé ta vie ?"],
      ["Tes expériences", "Raconte une rencontre qui a compté pour toi."],
      ["Tes expériences", "Quelle est la meilleure soirée de ta vie ?"],
      ["Tes expériences", "Quelle erreur t'a appris quelque chose d'important ?"],
      ["Ce que tu es", "Décris-toi en trois mots, et explique-les."],
      ["Ce que tu es", "Quelles sont les valeurs qui comptent le plus pour toi ?"],
      ["Ce que tu es", "Qu'est-ce qui te rend vraiment heureu{x} ?"],
      ["Ce que tu es", "As-tu un talent caché ?"],
      ["Ce que tu es", "Sur quoi as-tu changé d'avis ces dernières années ?"],
      ["Ce que tu es", "Quelle cause ou quel combat te tient à cœur ?"],
      ["Ce que tu es", "Qu'est-ce que la famille t'a transmis, selon toi ?"],
      ["Ce que tu es", "Quelle tradition de famille préfères-tu ?"],
      ["Ce que tu es", "Si tu pouvais vivre à une autre époque, laquelle choisirais-tu ?"],
      ["Tes rêves", "Où te vois-tu dans dix ans ?"],
      ["Tes rêves", "Quel métier rêves-tu de faire, et pourquoi ?"],
      ["Tes rêves", "Dans quel pays ou quelle ville aimerais-tu vivre ?"],
      ["Tes rêves", "Quel voyage rêves-tu de faire ?"],
      ["Tes rêves", "Qu'aimerais-tu apprendre dans les prochaines années ?"],
      ["Tes rêves", "Comment imagines-tu ta propre famille plus tard ?"],
      ["Tes rêves", "Qu'est-ce que tu aimerais avoir accompli à 40 ans ?"],
      ["Tes rêves", "Qu'est-ce que tu voudrais changer dans le monde ?"],
      ["Pour la suite", "Quelle question aimerais-tu poser aux anciens de la famille ?"],
      ["Pour la suite", "Qu'est-ce que tu aimerais qu'on fasse tous ensemble en famille ?"],
      ["Pour la suite", "Quel conseil donnerais-tu à un enfant de la famille plus jeune que toi ?"],
      ["Pour la suite", "Écris (ou dis) un message à la famille, à relire dans vingt ans."]
    ]
  };

  // Questions sur un proche, selon le lien de parenté. {X} = prénom du proche.
  const PROCHE = {
    conjoint: ["Comment as-tu rencontré {X} ? Raconte depuis le début.", "À quel moment as-tu su que {X} était la bonne personne ?", "Raconte un moment drôle de ta vie avec {X}.", "Qu'est-ce que tu admires le plus chez {X} ?", "Quel est ton plus beau souvenir avec {X} ?"],
    parent: ["Raconte ton plus beau souvenir avec {X}.", "Qu'est-ce que {X} t'a transmis de plus important ?", "Quelle phrase ou quelle expression de {X} te reste en tête ?", "Qu'est-ce que tu as toujours voulu dire à {X} ?", "Raconte une fois où {X} t'a surpris{me}."],
    enfant: ["Raconte la naissance de {X}, avec tous les détails dont tu te souviens.", "Comment était {X} tout{e2} petit{e2} ?", "Quelle bêtise de {X} te fait encore rire ?", "De quoi es-tu le plus fier ou la plus fière chez {X} ?", "Qu'est-ce que tu souhaites le plus à {X} ?"],
    petit: ["Raconte la première fois que tu as tenu {X} dans tes bras.", "Quel souvenir avec {X} te fait sourire ?", "Qu'est-ce que tu aimes faire avec {X} ?", "Quel conseil voudrais-tu donner à {X} pour sa vie ?", "Qu'est-ce qui te rend fier ou fière chez {X} ?"],
    grand: ["Raconte ton plus beau souvenir chez {X}.", "Qu'est-ce que {X} t'a appris ?", "Quelle odeur, quel plat ou quel objet te fait penser à {X} ?", "Quelle question aimerais-tu poser à {X} sur sa vie ?", "Qu'est-ce que tu aimerais dire à {X} aujourd'hui ?"],
    fratrie: ["Raconte une grosse bêtise faite avec {X} quand vous étiez petits.", "Comment étiez-vous, {X} et toi, enfants : complices ou chamailleurs ?", "Qu'est-ce que tu admires chez {X} ?", "Quel est ton meilleur souvenir avec {X} ?", "Qu'est-ce que {X} ne sait peut-être pas sur toi ?"],
    oncle: ["Quel souvenir as-tu avec {X} quand tu étais petit{e} ?", "Qu'est-ce que tu aimes chez {X} ?", "Raconte un repas de famille ou une fête avec {X}.", "Quelle question aimerais-tu poser à {X} ?"],
    neveu: ["Quel souvenir as-tu de {X} enfant ?", "Qu'est-ce que tu aimes chez {X} ?", "Quel conseil donnerais-tu à {X} ?", "Qu'est-ce que tu souhaites à {X} pour la suite ?"],
    cousin: ["Quel est ton meilleur souvenir avec {X} ?", "Raconte des vacances ou une fête de famille avec {X}.", "Qu'est-ce que tu admires chez {X} ?", "Quelle bêtise avez-vous faite ensemble, {X} et toi ?"],
    belle: ["Comment as-tu rencontré {X} pour la première fois ? Quelle impression t'a-t-{il} faite ?", "Quel est ton meilleur souvenir avec {X} ?", "Qu'est-ce que tu apprécies chez {X} ?"],
    proche: ["Quel est ton meilleur souvenir avec {X} ?", "Qu'est-ce que tu admires chez {X} ?", "Décris {X} en trois mots, et explique-les.", "Qu'est-ce que tu aimerais dire à {X} aujourd'hui ?"]
  };
  const REL_LABEL = { conjoint: 'conjoint', parent: 'parent', enfant: 'enfant', petit: 'petit-enfant', grand: 'grand-parent', fratrie: 'frère ou sœur', oncle: 'oncle ou tante', neveu: 'neveu ou nièce', cousin: 'cousin', belle: 'belle-famille', proche: 'proche' };
  const ORDER = ['conjoint', 'enfant', 'petit', 'parent', 'grand', 'fratrie', 'cousin', 'oncle', 'neveu', 'belle', 'proche'];

  // Liens de parenté calculés depuis l'arbre (parents + conjoint)
  function relations(meId, members) {
    const by = Object.fromEntries(members.map(m => [m.id, m]));
    const parentsOf = id => { const m = by[id]; return m ? [m.parent1_id, m.parent2_id].filter(x => x && by[x]) : []; };
    const childrenOf = id => members.filter(m => parentsOf(m.id).includes(id)).map(m => m.id);
    const siblingsOf = id => { const ps = parentsOf(id); return members.filter(m => m.id !== id && parentsOf(m.id).some(p => ps.includes(p))).map(m => m.id); };
    const me = by[meId]; const rel = {};
    const set = (ids, r) => ids.forEach(i => { if (i !== meId && !rel[i]) rel[i] = r; });
    if (me?.partner_id && by[me.partner_id]) rel[me.partner_id] = 'conjoint';
    set(childrenOf(meId), 'enfant');
    set(childrenOf(meId).flatMap(childrenOf), 'petit');
    set(parentsOf(meId), 'parent');
    set(parentsOf(meId).flatMap(parentsOf), 'grand');
    set(siblingsOf(meId), 'fratrie');
    const unclesAunts = parentsOf(meId).flatMap(siblingsOf);
    set(unclesAunts.flatMap(childrenOf), 'cousin');
    set(unclesAunts.concat(unclesAunts.map(u => by[u]?.partner_id).filter(Boolean)), 'oncle');
    set(siblingsOf(meId).flatMap(childrenOf), 'neveu');
    const inLaws = [];
    if (me?.partner_id) inLaws.push(...parentsOf(me.partner_id), ...siblingsOf(me.partner_id));
    childrenOf(meId).forEach(c => { if (by[c]?.partner_id) inLaws.push(by[c].partner_id); });
    siblingsOf(meId).forEach(s => { if (by[s]?.partner_id) inLaws.push(by[s].partner_id); });
    set(inLaws, 'belle');
    set(members.map(m => m.id), 'proche');
    return rel;
  }

  function profile(meId, members) {
    const rel = relations(meId, members), vals = Object.values(rel);
    return vals.includes('petit') ? 'grand' : vals.includes('enfant') ? 'parent' : 'jeune';
  }

  const fem = g => g === 'f';
  function fill(s, me, about) {
    let t = s.replace(/heureu\{x\}/g, fem(me.gender) ? 'heureuse' : 'heureux')
      .replace(/\{e\}/g, fem(me.gender) ? 'e' : '')
      .replace(/le plus fier ou la plus fière/g, fem(me.gender) ? 'la plus fière' : 'le plus fier')
      .replace(/fier ou fière/g, fem(me.gender) ? 'fière' : 'fier');
    if (about) t = t.replace(/\{X\}/g, about.name).replace(/\{il\}/g, fem(about.gender) ? 'elle' : 'il')
      .replace(/\{e2\}/g, fem(about.gender) ? 'e' : '').replace(/\{me\}/g, fem(me.gender) ? 'e' : '');
    return t;
  }

  const RANK = { jeune: 0, parent: 1, grand: 2 };
  function perso(d, profileName, me) {
    const bank = PERSO[profileName];
    const i = d > 90 ? (d - 91) % bank.length : d - Math.floor(d / 3) - 1; // 0..59
    const [chap, q] = bank[Math.max(0, Math.min(i, bank.length - 1))];
    return { family_id: null, kind: 'perso', about_id: null, chap, q: fill(q, me) };
  }
  function proche(d, meId, members, familyName, familyId) {
    const me = members.find(m => m.id === meId) || { gender: 'f' };
    const rel = relations(meId, members);
    const targets = Object.keys(rel).sort((a, b) => ORDER.indexOf(rel[a]) - ORDER.indexOf(rel[b]));
    if (!targets.length) return null;
    const k = d > 90 ? 30 + (d - 91) : d / 3 - 1, id = targets[k % targets.length], about = members.find(m => m.id === id);
    const list = PROCHE[rel[id]], tpl = list[Math.floor(k / targets.length) % list.length];
    return { family_id: familyId, kind: 'proche', about_id: id, family: familyName, chap: `À propos de ${about.name}`, q: fill(tpl, me, about) };
  }
  // Les questions du jour d pour une personne présente dans une ou plusieurs familles :
  // une seule question perso (partagée), ou une question « proche » par famille.
  function slots(d, fams) {
    if (!fams.length) return [];
    const first = fams[0], me = first.tree.members.find(m => m.id === first.me_person_id) || { gender: 'f' };
    const prof = fams.map(f => profile(f.me_person_id, f.tree.members)).sort((a, b) => RANK[b] - RANK[a])[0];
    if (d % 3 === 0 || d > 90) {
      const list = fams.map(f => proche(d, f.me_person_id, f.tree.members, f.tree.family.name, f.tree.family.id)).filter(Boolean);
      if (list.length) return list;
    }
    return [perso(d, prof, me)];
  }
  // compatibilité : une seule famille
  function forDay(d, meId, members) {
    return slots(d, [{ me_person_id: meId, tree: { family: { id: null, name: '' }, members } }])[0];
  }
  return { slots, forDay, relations, profile, REL_LABEL };
})();
