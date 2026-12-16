// The question bank and the list of games.
// HOW TO ADD A GAME:  1) add a name constant  2) add it to GAMES
//                     3) add q(...) lines for it below. The menu builds itself.
// HOW TO ADD A QUESTION: add one q(...) line. The FIRST choice is always the
// correct answer; the game shuffles the order when it builds a round.
export const R6 = "Rainbow Six Siege";
export const COD = "Call of Duty";
export const VAL = "Valorant";
export const APEX = "Apex Legends";
export const OW = "Overwatch 2";
export const HALO = "Halo";

// Order here = order of the menu buttons.
export const GAMES = [R6, COD, VAL, APEX, OW, HALO];

const q = (game, text, ...choices) => ({ game, text, choices });

export const QUESTIONS = [
  // --- Rainbow Six Siege ---
  q(R6, "Which operator breaches with a sledgehammer?", "Sledge", "Thermite", "Ash", "Thatcher"),
  q(R6, "Who uses an exothermic charge to open reinforced walls?", "Thermite", "Fuze", "Buck", "Glaz"),
  q(R6, "Which defender drops a bag of armor plates for the team?", "Rook", "Doc", "Castle", "Frost"),
  q(R6, "Who can heal or revive teammates with a stim pistol?", "Doc", "Rook", "Pulse", "Kapkan"),
  q(R6, "Whose gadget is a signal disruptor that jams drones?", "Mute", "Bandit", "Jäger", "Valkyrie"),
  q(R6, "Which operator carries a heartbeat sensor?", "Pulse", "IQ", "Lion", "Vigil"),
  q(R6, "Who has a handheld electronics detector?", "IQ", "Twitch", "Dokkaebi", "Jackal"),
  q(R6, "Which attacker carries an extendable shield?", "Montagne", "Blitz", "Fuze", "Blackbeard"),
  q(R6, "Who throws remote-detonated toxic gas canisters?", "Smoke", "Lesion", "Ela", "Echo"),
  q(R6, "Whose Active Defense System destroys incoming grenades?", "Jäger", "Wamai", "Mute", "Maestro"),

  // --- Call of Duty ---
  q(COD, "Which game introduced the Nuketown map?", "Black Ops", "World at War", "Modern Warfare 2", "Black Ops II"),
  q(COD, "The map Rust first appeared in which game?", "Modern Warfare 2 (2009)", "Call of Duty 4", "Black Ops", "Ghosts"),
  q(COD, "Shipment debuted in which game?", "Call of Duty 4: Modern Warfare", "World at War", "Modern Warfare 3", "WWII"),
  q(COD, "Which game first featured Zombies mode?", "World at War", "Black Ops", "Call of Duty 3", "Black Ops II"),
  q(COD, "Who is the main protagonist of the first Black Ops?", "Alex Mason", "Frank Woods", "John Price", "David Mason"),
  q(COD, "Which character is famous for a mustache and boonie hat?", "Captain Price", "Ghost", "Soap", "Gaz"),
  q(COD, "What was the original Warzone map called?", "Verdansk", "Caldera", "Al Mazrah", "Urzikstan"),
  q(COD, "Which studio developed the first Call of Duty?", "Infinity Ward", "Treyarch", "Sledgehammer Games", "Raven Software"),
  q(COD, "In Zombies, which perk increases your health?", "Juggernog", "Speed Cola", "Quick Revive", "Double Tap"),
  q(COD, "In Warzone, where do you fight for a second chance?", "The Gulag", "The Armory", "The Bunker", "The Pit"),

  // --- Valorant ---
  q(VAL, "Which agent's ultimate throws a handful of deadly knives?", "Jett", "Reyna", "Raze", "Neon"),
  q(VAL, "Which agent can resurrect a fallen teammate?", "Sage", "Skye", "Omen", "Brimstone"),
  q(VAL, "Which agent's ultimate is called Run It Back?", "Phoenix", "Yoru", "Reyna", "Jett"),
  q(VAL, "Which agent scouts with a Recon Bolt?", "Sova", "Fade", "Cypher", "Gekko"),
  q(VAL, "Which controller can teleport with Shrouded Step?", "Omen", "Brimstone", "Viper", "Astra"),
  q(VAL, "Which agent deploys a Toxic Screen wall of gas?", "Viper", "Omen", "Harbor", "Clove"),
  q(VAL, "Which map is known for its two-way teleporters?", "Bind", "Haven", "Ascent", "Split"),
  q(VAL, "What is the bomb called in Valorant?", "The Spike", "The Core", "The Payload", "The Charge"),
  q(VAL, "Which company developed Valorant?", "Riot Games", "Valve", "Epic Games", "Blizzard"),
  q(VAL, "Which sentinel deploys an automated Turret?", "Killjoy", "Cypher", "Chamber", "Deadlock"),

  // --- Apex Legends ---
  q(APEX, "Which studio developed Apex Legends?", "Respawn Entertainment", "Infinity Ward", "Bungie", "DICE"),
  q(APEX, "Which legend uses a grappling hook to zip around?", "Pathfinder", "Octane", "Wraith", "Bangalore"),
  q(APEX, "Which legend can place a Launch Pad?", "Octane", "Pathfinder", "Horizon", "Valkyrie"),
  q(APEX, "Whose ultimate creates linked portals?", "Wraith", "Mirage", "Lifeline", "Crypto"),
  q(APEX, "Which legend uses a healing drone?", "Lifeline", "Loba", "Mirage", "Seer"),
  q(APEX, "Which legend can scan the area with Eyes of the Allfather?", "Bloodhound", "Crypto", "Seer", "Wattson"),
  q(APEX, "Which legend can place a Dome Shield?", "Gibraltar", "Rampart", "Newcastle", "Caustic"),
  q(APEX, "Which legend sets Nox Gas Traps?", "Caustic", "Wattson", "Fuse", "Rampart"),
  q(APEX, "What was the first map in Apex Legends?", "Kings Canyon", "World's Edge", "Olympus", "Storm Point"),
  q(APEX, "How many players are in a standard Apex squad?", "3", "2", "4", "5"),

  // --- Overwatch 2 ---
  q(OW, "Which hero uses Blink and Recall?", "Tracer", "Sombra", "Genji", "Lúcio"),
  q(OW, "Whose ultimate is Earthshatter?", "Reinhardt", "Winston", "Doomfist", "Orisa"),
  q(OW, "Which support wields a Caduceus Staff?", "Mercy", "Ana", "Moira", "Baptiste"),
  q(OW, "Which hero is a gorilla scientist?", "Winston", "Reinhardt", "Roadhog", "Doomfist"),
  q(OW, "Which hero has a Grappling Hook and the Infra-Sight ultimate?", "Widowmaker", "Ashe", "Hanzo", "Sombra"),
  q(OW, "Whose ultimate is Dragonblade?", "Genji", "Hanzo", "Tracer", "Reaper"),
  q(OW, "Which hero is a pro gamer who pilots a mech?", "D.Va", "Echo", "Mei", "Zarya"),
  q(OW, "Which tank hooks enemies with a Chain Hook?", "Roadhog", "Junker Queen", "Mauga", "Ramattra"),
  q(OW, "Which hero freezes enemies with an Endothermic Blaster?", "Mei", "Zarya", "Juno", "Sigma"),
  q(OW, "Which studio develops Overwatch 2?", "Blizzard Entertainment", "Riot Games", "Respawn", "Bungie"),

  // --- Halo ---
  q(HALO, "What is the name of Master Chief's AI companion?", "Cortana", "Guilty Spark", "Roland", "Serina"),
  q(HALO, "Which studio developed Halo: Combat Evolved?", "Bungie", "343 Industries", "Respawn", "Id Software"),
  q(HALO, "Which console was Halo: Combat Evolved first released on?", "Xbox", "PlayStation 2", "GameCube", "Dreamcast"),
  q(HALO, "What is Master Chief's Spartan number?", "117", "104", "087", "042"),
  q(HALO, "What is the iconic UNSC all-terrain vehicle?", "Warthog", "Ghost", "Wraith", "Banshee"),
  q(HALO, "Which sword is wielded by Elites?", "Energy Sword", "Gravity Hammer", "Plasma Pistol", "Needler"),
  q(HALO, "What is the name of the alien alliance in the early games?", "The Covenant", "The Banished", "The Flood", "The Forerunners"),
  q(HALO, "Who built the Halo rings?", "The Forerunners", "The Covenant", "The Flood", "The UNSC"),
  q(HALO, "Which studio developed Halo Infinite?", "343 Industries", "Bungie", "Respawn", "Turn 10"),
  q(HALO, "What is the UNSC dropship called?", "Pelican", "Phantom", "Longsword", "Banshee"),
];
