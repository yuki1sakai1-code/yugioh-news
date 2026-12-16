const names = [
// Six Samurai remaining
"The Six Samurai - Irou","Hand of the Six Samurai","Spirit of the Six Samurai","Asceticism of the Six Samurai","Secret Skills of the Six Samurai","Six Samurai United","Cunning of the Six Samurai","Battle Shogun of the Six Samurai","Tactical Trainer of the Six Samurai","Chamberlain of the Six Samurai","Anarchist Monk of the Six Samurai","Kagemusha of the Six Samurai","Elder of the Six Samurai","Shien's Smoke Signal","Six Samurai Last Stand","Last Stand of the Six Samurai","Ultimate Last Stand","Truth Reinforcement","Six Samurai's Truth","Final Battle of the Six Samurai","The Six Samurai's Final Battle",
// Karakuri
"Karakuri Storehouse","Karakuri Warehouse","Karakuri Disassembly","Karakuri Disassembler","Mecha-Saurus","Mechasaurlus","Mecha Saurs","Carbonara Warrior","Carbon Warrior","Imperial Tournament","Tournament","Winner's Tournament","Killer Tomato","Killer Tomatoes","Dark Deck-Destruction Virus","Deck Destruction Virus","Deck Devastation Virus","Virus Destruction","R-Righteous Justice","Righteous Justice","R-Justice","Hou-ou","Houou","Phoenix","Fire Bird","Kinetic Soldier","Kinetic Beast","Kinetic Warrior","Cipher Soldier",
// 1209
"Gemini Summon","Gemini Summoner","Gemini Monster","Jogen the Spiritualist","Jogen","Ascending Spiritualist","Spellbook of the Grand Circle","Spellbook of Miracles","Spellbook of Judgment","Sefer","Spellbook Sefer","Inzektor Gulf","Inzektor Goliath","Inzektor Beetle","Inzektor Hopper","Inzektor Hatching","Inzektor Hatch","Inzektor Forced Termination","Inzektor Termination","Forced Termination","Trance Demon","Trance Archfiend","Hieratic Sacred Dragon - Nefer","Hieratic Sacred Dragon - Ennead","Hieratic Sacred Dragon - Ra","Hieratic Sun Dragon Overlord of Heliopolis","Saideri","Magic Archer","Artemis","Dinosmire","Sternenhimmel"
];
for (const n of names) {
  const r = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?name=${encodeURIComponent(n)}`);
  const j = await r.json().catch(()=>null);
  const exact = (j?.data||[]).find((c:any)=>c.name===n);
  console.log((exact?"OK  ":"NO  ")+n);
}
