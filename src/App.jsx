import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";

const DEX = [{"id":1,"n":"Bulbasaur","t":["Grass","Poison"],"m":[["Vine Whip","attack","Grass"],["Acid","attack","Poison"],["Toxic","status","Grass"],["Synthesis","heal","Grass"]]},{"id":2,"n":"Ivysaur","t":["Grass","Poison"],"m":[["Mega Drain","attack","Grass"],["Sludge","attack","Poison"],["Toxic","status","Grass"],["Synthesis","heal","Grass"]]},{"id":3,"n":"Venusaur","t":["Grass","Poison"],"m":[["Solar Beam","attack","Grass"],["Sludge Bomb","attack","Poison"],["Growth","setup","Grass"],["Synthesis","heal","Grass"]]},{"id":4,"n":"Charmander","t":["Fire"],"m":[["Ember","attack","Fire"],["Fire Spin","attack","Fire"],["Confuse Ray","status","Fire"],["Scratch","attack","Normal"]]},{"id":5,"n":"Charmeleon","t":["Fire"],"m":[["Flamethrower","attack","Fire"],["Fire Spin","attack","Fire"],["Sunny Day","setup","Fire"],["Scratch","attack","Normal"]]},{"id":6,"n":"Charizard","t":["Fire","Flying"],"m":[["Fire Blast","attack","Fire"],["Sky Attack","attack","Flying"],["Will-O-Wisp","status","Fire"],["Roost","heal","Fire"]]},{"id":7,"n":"Squirtle","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Withdraw","setup","Water"],["Scratch","attack","Normal"]]},{"id":8,"n":"Wartortle","t":["Water"],"m":[["Surf","attack","Water"],["Bubble Beam","attack","Water"],["Withdraw","setup","Water"],["Scratch","attack","Normal"]]},{"id":9,"n":"Blastoise","t":["Water"],"m":[["Hydro Pump","attack","Water"],["Surf","attack","Water"],["Withdraw","setup","Water"],["Headbutt","attack","Normal"]]},{"id":10,"n":"Caterpie","t":["Bug"],"m":[["Tackle","attack","Normal"],["Bug Bite","attack","Bug"],["String Shot","status","Bug"],["Leech Life","attack","Bug"]]},{"id":11,"n":"Metapod","t":["Bug"],"m":[["Harden","setup","Bug"],["Tackle","attack","Normal"],["Bug Bite","attack","Bug"],["String Shot","status","Bug"]]},{"id":12,"n":"Butterfree","t":["Bug","Flying"],"m":[["Bug Buzz","attack","Bug"],["Sky Attack","attack","Flying"],["Quiver Dance","setup","Bug"],["Roost","heal","Bug"]]},{"id":13,"n":"Weedle","t":["Bug","Poison"],"m":[["Poison Sting","attack","Poison"],["Bug Bite","attack","Bug"],["String Shot","status","Bug"],["Leech Life","attack","Bug"]]},{"id":14,"n":"Kakuna","t":["Bug","Poison"],"m":[["Harden","setup","Bug"],["Poison Sting","attack","Poison"],["Bug Bite","attack","Bug"],["String Shot","status","Bug"]]},{"id":15,"n":"Beedrill","t":["Bug","Poison"],"m":[["Megahorn","attack","Bug"],["Sludge Bomb","attack","Poison"],["Swords Dance","setup","Bug"],["Sludge","attack","Poison"]]},{"id":16,"n":"Pidgey","t":["Normal","Flying"],"m":[["Tackle","attack","Normal"],["Gust","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":17,"n":"Pidgeotto","t":["Normal","Flying"],"m":[["Body Slam","attack","Normal"],["Drill Peck","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":18,"n":"Pidgeot","t":["Normal","Flying"],"m":[["Hyper Beam","attack","Normal"],["Sky Attack","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":19,"n":"Rattata","t":["Normal"],"m":[["Tackle","attack","Normal"],["Headbutt","attack","Normal"],["Glare","status","Normal"],["Body Slam","attack","Normal"]]},{"id":20,"n":"Raticate","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Body Slam","attack","Normal"],["Growl","setup","Normal"],["Headbutt","attack","Normal"]]},{"id":21,"n":"Spearow","t":["Normal","Flying"],"m":[["Tackle","attack","Normal"],["Gust","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":22,"n":"Fearow","t":["Normal","Flying"],"m":[["Hyper Beam","attack","Normal"],["Sky Attack","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":23,"n":"Ekans","t":["Poison"],"m":[["Acid","attack","Poison"],["Sludge","attack","Poison"],["Minimize","setup","Poison"],["Tackle","attack","Normal"]]},{"id":24,"n":"Arbok","t":["Poison"],"m":[["Sludge Bomb","attack","Poison"],["Sludge","attack","Poison"],["Toxic","status","Poison"],["Headbutt","attack","Normal"]]},{"id":25,"n":"Pikachu","t":["Electric"],"m":[["Thunder Shock","attack","Electric"],["Spark","attack","Electric"],["Charge","setup","Electric"],["Scratch","attack","Normal"]]},{"id":26,"n":"Raichu","t":["Electric"],"m":[["Thunder","attack","Electric"],["Thunderbolt","attack","Electric"],["Thunder Wave","status","Electric"],["Headbutt","attack","Normal"]]},{"id":27,"n":"Sandshrew","t":["Ground"],"m":[["Mud-Slap","attack","Ground"],["Bone Club","attack","Ground"],["Sand Attack","setup","Ground"],["Scratch","attack","Normal"]]},{"id":28,"n":"Sandslash","t":["Ground"],"m":[["Earthquake","attack","Ground"],["Dig","attack","Ground"],["Harden","setup","Ground"],["Headbutt","attack","Normal"]]},{"id":29,"n":"Nidoran-F","t":["Poison"],"m":[["Acid","attack","Poison"],["Sludge","attack","Poison"],["Toxic","status","Poison"],["Scratch","attack","Normal"]]},{"id":30,"n":"Nidorina","t":["Poison"],"m":[["Sludge","attack","Poison"],["Acid","attack","Poison"],["Acid Armor","setup","Poison"],["Scratch","attack","Normal"]]},{"id":31,"n":"Nidoqueen","t":["Poison","Ground"],"m":[["Sludge Bomb","attack","Poison"],["Earthquake","attack","Ground"],["Toxic","status","Poison"],["Dig","attack","Ground"]]},{"id":32,"n":"Nidoran-M","t":["Poison"],"m":[["Acid","attack","Poison"],["Sludge","attack","Poison"],["Toxic","status","Poison"],["Scratch","attack","Normal"]]},{"id":33,"n":"Nidorino","t":["Poison"],"m":[["Sludge","attack","Poison"],["Acid","attack","Poison"],["Acid Armor","setup","Poison"],["Scratch","attack","Normal"]]},{"id":34,"n":"Nidoking","t":["Poison","Ground"],"m":[["Sludge Bomb","attack","Poison"],["Earthquake","attack","Ground"],["Toxic","status","Poison"],["Dig","attack","Ground"]]},{"id":35,"n":"Clefairy","t":["Fairy"],"m":[["Disarming Voice","attack","Fairy"],["Draining Kiss","attack","Fairy"],["Charm","setup","Fairy"],["Rest","heal","Fairy"]]},{"id":36,"n":"Clefable","t":["Fairy"],"m":[["Moonblast","attack","Fairy"],["Dazzling Gleam","attack","Fairy"],["Sing","status","Fairy"],["Rest","heal","Fairy"]]},{"id":37,"n":"Vulpix","t":["Fire"],"m":[["Ember","attack","Fire"],["Fire Spin","attack","Fire"],["Hypnosis","status","Fire"],["Moonlight","heal","Fire"]]},{"id":38,"n":"Ninetales","t":["Fire"],"m":[["Fire Blast","attack","Fire"],["Flamethrower","attack","Fire"],["Sunny Day","setup","Fire"],["Moonlight","heal","Fire"]]},{"id":39,"n":"Jigglypuff","t":["Normal","Fairy"],"m":[["Tackle","attack","Normal"],["Disarming Voice","attack","Fairy"],["Sing","status","Normal"],["Rest","heal","Normal"]]},{"id":40,"n":"Wigglytuff","t":["Normal","Fairy"],"m":[["Hyper Beam","attack","Normal"],["Moonblast","attack","Fairy"],["Growl","setup","Normal"],["Rest","heal","Normal"]]},{"id":41,"n":"Zubat","t":["Poison","Flying"],"m":[["Acid","attack","Poison"],["Gust","attack","Flying"],["Toxic","status","Poison"],["Roost","heal","Poison"]]},{"id":42,"n":"Golbat","t":["Poison","Flying"],"m":[["Sludge Bomb","attack","Poison"],["Sky Attack","attack","Flying"],["Toxic","status","Poison"],["Roost","heal","Poison"]]},{"id":43,"n":"Oddish","t":["Grass","Poison"],"m":[["Vine Whip","attack","Grass"],["Acid","attack","Poison"],["Leech Seed","setup","Grass"],["Synthesis","heal","Grass"]]},{"id":44,"n":"Gloom","t":["Grass","Poison"],"m":[["Mega Drain","attack","Grass"],["Sludge","attack","Poison"],["Stun Spore","status","Grass"],["Synthesis","heal","Grass"]]},{"id":45,"n":"Vileplume","t":["Grass","Poison"],"m":[["Solar Beam","attack","Grass"],["Sludge Bomb","attack","Poison"],["Growth","setup","Grass"],["Synthesis","heal","Grass"]]},{"id":46,"n":"Paras","t":["Bug","Grass"],"m":[["Bug Bite","attack","Bug"],["Vine Whip","attack","Grass"],["Sleep Powder","status","Bug"],["Synthesis","heal","Bug"]]},{"id":47,"n":"Parasect","t":["Bug","Grass"],"m":[["Bug Buzz","attack","Bug"],["Solar Beam","attack","Grass"],["Sleep Powder","status","Bug"],["Synthesis","heal","Bug"]]},{"id":48,"n":"Venonat","t":["Bug","Poison"],"m":[["Bug Bite","attack","Bug"],["Acid","attack","Poison"],["String Shot","setup","Bug"],["Sludge","attack","Poison"]]},{"id":49,"n":"Venomoth","t":["Bug","Poison"],"m":[["Bug Buzz","attack","Bug"],["Sludge Bomb","attack","Poison"],["Hypnosis","status","Bug"],["Sludge","attack","Poison"]]},{"id":50,"n":"Diglett","t":["Ground"],"m":[["Mud-Slap","attack","Ground"],["Bone Club","attack","Ground"],["Sand Attack","setup","Ground"],["Tackle","attack","Normal"]]},{"id":51,"n":"Dugtrio","t":["Ground"],"m":[["Earthquake","attack","Ground"],["Dig","attack","Ground"],["Sand Attack","setup","Ground"],["Headbutt","attack","Normal"]]},{"id":52,"n":"Meowth","t":["Normal"],"m":[["Tackle","attack","Normal"],["Scratch","attack","Normal"],["Screech","status","Normal"],["Headbutt","attack","Normal"]]},{"id":53,"n":"Persian","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Slash","attack","Normal"],["Swords Dance","setup","Normal"],["Headbutt","attack","Normal"]]},{"id":54,"n":"Psyduck","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Confuse Ray","status","Water"],["Tackle","attack","Normal"]]},{"id":55,"n":"Golduck","t":["Water"],"m":[["Hydro Pump","attack","Water"],["Surf","attack","Water"],["Withdraw","setup","Water"],["Headbutt","attack","Normal"]]},{"id":56,"n":"Mankey","t":["Fighting"],"m":[["Karate Chop","attack","Fighting"],["Low Kick","attack","Fighting"],["Leer","status","Fighting"],["Scratch","attack","Normal"]]},{"id":57,"n":"Primeape","t":["Fighting"],"m":[["Cross Chop","attack","Fighting"],["Thunder Punch","attack","Electric"],["Leer","status","Fighting"],["Headbutt","attack","Normal"]]},{"id":58,"n":"Growlithe","t":["Fire"],"m":[["Ember","attack","Fire"],["Fire Spin","attack","Fire"],["Sunny Day","setup","Fire"],["Tackle","attack","Normal"]]},{"id":59,"n":"Arcanine","t":["Fire"],"m":[["Fire Blast","attack","Fire"],["Flamethrower","attack","Fire"],["Confuse Ray","status","Fire"],["Headbutt","attack","Normal"]]},{"id":60,"n":"Poliwag","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Rain Dance","setup","Water"],["Tackle","attack","Normal"]]},{"id":61,"n":"Poliwhirl","t":["Water"],"m":[["Surf","attack","Water"],["Bubble Beam","attack","Water"],["Withdraw","setup","Water"],["Tackle","attack","Normal"]]},{"id":62,"n":"Poliwrath","t":["Water","Fighting"],"m":[["Hydro Pump","attack","Water"],["Cross Chop","attack","Fighting"],["Withdraw","setup","Water"],["Seismic Toss","attack","Fighting"]]},{"id":63,"n":"Abra","t":["Psychic"],"m":[["Confusion","attack","Psychic"],["Psybeam","attack","Psychic"],["Amnesia","setup","Psychic"],["Scratch","attack","Normal"]]},{"id":64,"n":"Kadabra","t":["Psychic"],"m":[["Psybeam","attack","Psychic"],["Confusion","attack","Psychic"],["Hypnosis","status","Psychic"],["Scratch","attack","Normal"]]},{"id":65,"n":"Alakazam","t":["Psychic"],"m":[["Psychic","attack","Psychic"],["Fire Punch","attack","Fire"],["Calm Mind","setup","Psychic"],["Headbutt","attack","Normal"]]},{"id":66,"n":"Machop","t":["Fighting"],"m":[["Karate Chop","attack","Fighting"],["Low Kick","attack","Fighting"],["Leer","status","Fighting"],["Scratch","attack","Normal"]]},{"id":67,"n":"Machoke","t":["Fighting"],"m":[["Seismic Toss","attack","Fighting"],["Submission","attack","Fighting"],["Leer","status","Fighting"],["Scratch","attack","Normal"]]},{"id":68,"n":"Machamp","t":["Fighting"],"m":[["Cross Chop","attack","Fighting"],["Thunder Punch","attack","Electric"],["Bulk Up","setup","Fighting"],["Headbutt","attack","Normal"]]},{"id":69,"n":"Bellsprout","t":["Grass","Poison"],"m":[["Vine Whip","attack","Grass"],["Acid","attack","Poison"],["Stun Spore","status","Grass"],["Synthesis","heal","Grass"]]},{"id":70,"n":"Weepinbell","t":["Grass","Poison"],"m":[["Mega Drain","attack","Grass"],["Sludge","attack","Poison"],["Growth","setup","Grass"],["Synthesis","heal","Grass"]]},{"id":71,"n":"Victreebel","t":["Grass","Poison"],"m":[["Solar Beam","attack","Grass"],["Sludge Bomb","attack","Poison"],["Sleep Powder","status","Grass"],["Synthesis","heal","Grass"]]},{"id":72,"n":"Tentacool","t":["Water","Poison"],"m":[["Bubble","attack","Water"],["Acid","attack","Poison"],["Toxic","status","Water"],["Sludge","attack","Poison"]]},{"id":73,"n":"Tentacruel","t":["Water","Poison"],"m":[["Hydro Pump","attack","Water"],["Sludge Bomb","attack","Poison"],["Withdraw","setup","Water"],["Sludge","attack","Poison"]]},{"id":74,"n":"Geodude","t":["Rock","Ground"],"m":[["Rock Throw","attack","Rock"],["Mud-Slap","attack","Ground"],["Sand Attack","setup","Rock"],["Bone Club","attack","Ground"]]},{"id":75,"n":"Graveler","t":["Rock","Ground"],"m":[["Rock Slide","attack","Rock"],["Dig","attack","Ground"],["Harden","setup","Rock"],["Bone Club","attack","Ground"]]},{"id":76,"n":"Golem","t":["Rock","Ground"],"m":[["Ancient Power","attack","Rock"],["Earthquake","attack","Ground"],["Sand Attack","setup","Rock"],["Dig","attack","Ground"]]},{"id":77,"n":"Ponyta","t":["Fire"],"m":[["Ember","attack","Fire"],["Fire Spin","attack","Fire"],["Will-O-Wisp","status","Fire"],["Tackle","attack","Normal"]]},{"id":78,"n":"Rapidash","t":["Fire"],"m":[["Fire Blast","attack","Fire"],["Flamethrower","attack","Fire"],["Sunny Day","setup","Fire"],["Headbutt","attack","Normal"]]},{"id":79,"n":"Slowpoke","t":["Water","Psychic"],"m":[["Bubble","attack","Water"],["Confusion","attack","Psychic"],["Hypnosis","status","Water"],["Recover","heal","Water"]]},{"id":80,"n":"Slowbro","t":["Water","Psychic"],"m":[["Hydro Pump","attack","Water"],["Psychic","attack","Psychic"],["Withdraw","setup","Water"],["Recover","heal","Water"]]},{"id":81,"n":"Magnemite","t":["Electric","Steel"],"m":[["Thunder Shock","attack","Electric"],["Metal Claw","attack","Steel"],["Thunder Wave","status","Electric"],["Iron Head","attack","Steel"]]},{"id":82,"n":"Magneton","t":["Electric","Steel"],"m":[["Thunder","attack","Electric"],["Flash Cannon","attack","Steel"],["Thunder Wave","status","Electric"],["Iron Head","attack","Steel"]]},{"id":83,"n":"Farfetchd","t":["Normal","Flying"],"m":[["Tackle","attack","Normal"],["Gust","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":84,"n":"Doduo","t":["Normal","Flying"],"m":[["Tackle","attack","Normal"],["Gust","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":85,"n":"Dodrio","t":["Normal","Flying"],"m":[["Hyper Beam","attack","Normal"],["Sky Attack","attack","Flying"],["Growl","setup","Normal"],["Roost","heal","Normal"]]},{"id":86,"n":"Seel","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Sing","status","Water"],["Rest","heal","Water"]]},{"id":87,"n":"Dewgong","t":["Water","Ice"],"m":[["Hydro Pump","attack","Water"],["Blizzard","attack","Ice"],["Sing","status","Water"],["Rest","heal","Water"]]},{"id":88,"n":"Grimer","t":["Poison"],"m":[["Acid","attack","Poison"],["Sludge","attack","Poison"],["Minimize","setup","Poison"],["Tackle","attack","Normal"]]},{"id":89,"n":"Muk","t":["Poison"],"m":[["Sludge Bomb","attack","Poison"],["Sludge","attack","Poison"],["Toxic","status","Poison"],["Headbutt","attack","Normal"]]},{"id":90,"n":"Shellder","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Rain Dance","setup","Water"],["Recover","heal","Water"]]},{"id":91,"n":"Cloyster","t":["Water","Ice"],"m":[["Hydro Pump","attack","Water"],["Blizzard","attack","Ice"],["Withdraw","setup","Water"],["Recover","heal","Water"]]},{"id":92,"n":"Gastly","t":["Ghost","Poison"],"m":[["Lick","attack","Ghost"],["Acid","attack","Poison"],["Hypnosis","status","Ghost"],["Sludge","attack","Poison"]]},{"id":93,"n":"Haunter","t":["Ghost","Poison"],"m":[["Night Shade","attack","Ghost"],["Sludge","attack","Poison"],["Curse","setup","Ghost"],["Acid","attack","Poison"]]},{"id":94,"n":"Gengar","t":["Ghost","Poison"],"m":[["Shadow Ball","attack","Ghost"],["Sludge Bomb","attack","Poison"],["Hypnosis","status","Ghost"],["Sludge","attack","Poison"]]},{"id":95,"n":"Onix","t":["Rock","Ground"],"m":[["Rock Throw","attack","Rock"],["Mud-Slap","attack","Ground"],["Curse","setup","Rock"],["Bone Club","attack","Ground"]]},{"id":96,"n":"Drowzee","t":["Psychic"],"m":[["Confusion","attack","Psychic"],["Psybeam","attack","Psychic"],["Hypnosis","status","Psychic"],["Scratch","attack","Normal"]]},{"id":97,"n":"Hypno","t":["Psychic"],"m":[["Psychic","attack","Psychic"],["Fire Punch","attack","Fire"],["Hypnosis","status","Psychic"],["Headbutt","attack","Normal"]]},{"id":98,"n":"Krabby","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Rain Dance","setup","Water"],["Scratch","attack","Normal"]]},{"id":99,"n":"Kingler","t":["Water"],"m":[["Hydro Pump","attack","Water"],["Surf","attack","Water"],["Screech","status","Water"],["Headbutt","attack","Normal"]]},{"id":100,"n":"Voltorb","t":["Electric"],"m":[["Thunder Shock","attack","Electric"],["Spark","attack","Electric"],["Charge","setup","Electric"],["Tackle","attack","Normal"]]},{"id":101,"n":"Electrode","t":["Electric"],"m":[["Thunder","attack","Electric"],["Thunderbolt","attack","Electric"],["Thunder Wave","status","Electric"],["Headbutt","attack","Normal"]]},{"id":102,"n":"Exeggcute","t":["Grass","Psychic"],"m":[["Vine Whip","attack","Grass"],["Confusion","attack","Psychic"],["Stun Spore","status","Grass"],["Synthesis","heal","Grass"]]},{"id":103,"n":"Exeggutor","t":["Grass","Psychic"],"m":[["Solar Beam","attack","Grass"],["Psychic","attack","Psychic"],["Growth","setup","Grass"],["Synthesis","heal","Grass"]]},{"id":104,"n":"Cubone","t":["Ground"],"m":[["Mud-Slap","attack","Ground"],["Bone Club","attack","Ground"],["Sand Attack","setup","Ground"],["Scratch","attack","Normal"]]},{"id":105,"n":"Marowak","t":["Ground"],"m":[["Earthquake","attack","Ground"],["Dig","attack","Ground"],["Harden","setup","Ground"],["Headbutt","attack","Normal"]]},{"id":106,"n":"Hitmonlee","t":["Fighting"],"m":[["Karate Chop","attack","Fighting"],["Low Kick","attack","Fighting"],["Leer","status","Fighting"],["Scratch","attack","Normal"]]},{"id":107,"n":"Hitmonchan","t":["Fighting"],"m":[["Fire Punch","attack","Fire"],["Ice Punch","attack","Ice"],["Thunder Punch","attack","Electric"],["Bulk Up","setup","Fighting"]]},{"id":108,"n":"Lickitung","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Body Slam","attack","Normal"],["Growl","setup","Normal"],["Rest","heal","Normal"]]},{"id":109,"n":"Koffing","t":["Poison"],"m":[["Acid","attack","Poison"],["Sludge","attack","Poison"],["Toxic","status","Poison"],["Tackle","attack","Normal"]]},{"id":110,"n":"Weezing","t":["Poison"],"m":[["Sludge Bomb","attack","Poison"],["Sludge","attack","Poison"],["Acid Armor","setup","Poison"],["Headbutt","attack","Normal"]]},{"id":111,"n":"Rhyhorn","t":["Ground","Rock"],"m":[["Mud-Slap","attack","Ground"],["Rock Throw","attack","Rock"],["Screech","status","Ground"],["Rock Slide","attack","Rock"]]},{"id":112,"n":"Rhydon","t":["Ground","Rock"],"m":[["Earthquake","attack","Ground"],["Ancient Power","attack","Rock"],["Screech","status","Ground"],["Rock Slide","attack","Rock"]]},{"id":113,"n":"Chansey","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Body Slam","attack","Normal"],["Growl","setup","Normal"],["Soft-Boiled","heal","Normal"]]},{"id":114,"n":"Tangela","t":["Grass"],"m":[["Solar Beam","attack","Grass"],["Mega Drain","attack","Grass"],["Toxic","status","Grass"],["Recover","heal","Grass"]]},{"id":115,"n":"Kangaskhan","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Ice Punch","attack","Ice"],["Growl","setup","Normal"],["Headbutt","attack","Normal"]]},{"id":116,"n":"Horsea","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Withdraw","setup","Water"],["Tackle","attack","Normal"]]},{"id":117,"n":"Seadra","t":["Water"],"m":[["Hydro Pump","attack","Water"],["Surf","attack","Water"],["Withdraw","setup","Water"],["Headbutt","attack","Normal"]]},{"id":118,"n":"Goldeen","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Rain Dance","setup","Water"],["Tackle","attack","Normal"]]},{"id":119,"n":"Seaking","t":["Water"],"m":[["Hydro Pump","attack","Water"],["Surf","attack","Water"],["Sing","status","Water"],["Headbutt","attack","Normal"]]},{"id":120,"n":"Staryu","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Rain Dance","setup","Water"],["Recover","heal","Water"]]},{"id":121,"n":"Starmie","t":["Water","Psychic"],"m":[["Hydro Pump","attack","Water"],["Psychic","attack","Psychic"],["Hypnosis","status","Water"],["Recover","heal","Water"]]},{"id":122,"n":"Mr-Mime","t":["Psychic","Fairy"],"m":[["Psychic","attack","Psychic"],["Moonblast","attack","Fairy"],["Hypnosis","status","Psychic"],["Dazzling Gleam","attack","Fairy"]]},{"id":123,"n":"Scyther","t":["Bug","Flying"],"m":[["Bug Buzz","attack","Bug"],["Sky Attack","attack","Flying"],["Swords Dance","setup","Bug"],["Roost","heal","Bug"]]},{"id":124,"n":"Jynx","t":["Ice","Psychic"],"m":[["Blizzard","attack","Ice"],["Psychic","attack","Psychic"],["Hypnosis","status","Ice"],["Psybeam","attack","Psychic"]]},{"id":125,"n":"Electabuzz","t":["Electric"],"m":[["Thunder","attack","Electric"],["Thunderbolt","attack","Electric"],["Agility","setup","Electric"],["Headbutt","attack","Normal"]]},{"id":126,"n":"Magmar","t":["Fire"],"m":[["Fire Blast","attack","Fire"],["Flamethrower","attack","Fire"],["Will-O-Wisp","status","Fire"],["Headbutt","attack","Normal"]]},{"id":127,"n":"Pinsir","t":["Bug"],"m":[["Megahorn","attack","Bug"],["Pin Missile","attack","Bug"],["Harden","setup","Bug"],["Headbutt","attack","Normal"]]},{"id":128,"n":"Tauros","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Body Slam","attack","Normal"],["Swords Dance","setup","Normal"],["Headbutt","attack","Normal"]]},{"id":129,"n":"Magikarp","t":["Water"],"m":[["Bubble","attack","Water"],["Water Gun","attack","Water"],["Withdraw","setup","Water"],["Tackle","attack","Normal"]]},{"id":130,"n":"Gyarados","t":["Water","Flying"],"m":[["Hydro Pump","attack","Water"],["Sky Attack","attack","Flying"],["Withdraw","setup","Water"],["Roost","heal","Water"]]},{"id":131,"n":"Lapras","t":["Water","Ice"],"m":[["Hydro Pump","attack","Water"],["Blizzard","attack","Ice"],["Sing","status","Water"],["Rest","heal","Water"]]},{"id":132,"n":"Ditto","t":["Normal"],"m":[["Transform","transform","Normal"]]},{"id":133,"n":"Eevee","t":["Normal"],"m":[["Tackle","attack","Normal"],["Headbutt","attack","Normal"],["Growl","setup","Normal"],["Body Slam","attack","Normal"]]},{"id":134,"n":"Vaporeon","t":["Water"],"m":[["Hydro Pump","attack","Water"],["Surf","attack","Water"],["Withdraw","setup","Water"],["Rest","heal","Water"]]},{"id":135,"n":"Jolteon","t":["Electric"],"m":[["Thunder","attack","Electric"],["Thunderbolt","attack","Electric"],["Agility","setup","Electric"],["Headbutt","attack","Normal"]]},{"id":136,"n":"Flareon","t":["Fire"],"m":[["Fire Blast","attack","Fire"],["Flamethrower","attack","Fire"],["Confuse Ray","status","Fire"],["Headbutt","attack","Normal"]]},{"id":137,"n":"Porygon","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Slash","attack","Normal"],["Thunder Wave","status","Normal"],["Recover","heal","Normal"]]},{"id":138,"n":"Omanyte","t":["Rock","Water"],"m":[["Rock Throw","attack","Rock"],["Bubble","attack","Water"],["Curse","setup","Rock"],["Water Gun","attack","Water"]]},{"id":139,"n":"Omastar","t":["Rock","Water"],"m":[["Ancient Power","attack","Rock"],["Hydro Pump","attack","Water"],["Sand Attack","setup","Rock"],["Surf","attack","Water"]]},{"id":140,"n":"Kabuto","t":["Rock","Water"],"m":[["Rock Throw","attack","Rock"],["Bubble","attack","Water"],["Curse","setup","Rock"],["Water Gun","attack","Water"]]},{"id":141,"n":"Kabutops","t":["Rock","Water"],"m":[["Ancient Power","attack","Rock"],["Hydro Pump","attack","Water"],["Sand Attack","setup","Rock"],["Surf","attack","Water"]]},{"id":142,"n":"Aerodactyl","t":["Rock","Flying"],"m":[["Ancient Power","attack","Rock"],["Sky Attack","attack","Flying"],["Sand Attack","setup","Rock"],["Roost","heal","Rock"]]},{"id":143,"n":"Snorlax","t":["Normal"],"m":[["Hyper Beam","attack","Normal"],["Fire Punch","attack","Fire"],["Growl","setup","Normal"],["Rest","heal","Normal"]]},{"id":144,"n":"Articuno","t":["Ice","Flying"],"m":[["Blizzard","attack","Ice"],["Sky Attack","attack","Flying"],["Leer","status","Ice"],["Roost","heal","Ice"]]},{"id":145,"n":"Zapdos","t":["Electric","Flying"],"m":[["Thunder","attack","Electric"],["Sky Attack","attack","Flying"],["Agility","setup","Electric"],["Roost","heal","Electric"]]},{"id":146,"n":"Moltres","t":["Fire","Flying"],"m":[["Fire Blast","attack","Fire"],["Sky Attack","attack","Flying"],["Confuse Ray","status","Fire"],["Roost","heal","Fire"]]},{"id":147,"n":"Dratini","t":["Dragon"],"m":[["Twister","attack","Dragon"],["Dragon Rage","attack","Dragon"],["Thunder Wave","status","Dragon"],["Tackle","attack","Normal"]]},{"id":148,"n":"Dragonair","t":["Dragon"],"m":[["Dragon Breath","attack","Dragon"],["Dragon Rage","attack","Dragon"],["Dragon Dance","setup","Dragon"],["Tackle","attack","Normal"]]},{"id":149,"n":"Dragonite","t":["Dragon","Flying"],"m":[["Outrage","attack","Dragon"],["Sky Attack","attack","Flying"],["Thunder Wave","status","Dragon"],["Roost","heal","Dragon"]]},{"id":150,"n":"Mewtwo","t":["Psychic"],"m":[["Psychic","attack","Psychic"],["Ice Punch","attack","Ice"],["Calm Mind","setup","Psychic"],["Rest","heal","Psychic"]]},{"id":151,"n":"Mew","t":["Psychic"],"m":[["Psychic","attack","Psychic"],["Thunder Punch","attack","Electric"],["Hypnosis","status","Psychic"],["Rest","heal","Psychic"]]}];

// ---- Type system ----
const TYPE_META = {
  Normal:{sym:"●",color:"#9FA19F"}, Fire:{sym:"🔥",color:"#E62829"}, Water:{sym:"💧",color:"#2980EF"},
  Grass:{sym:"🍃",color:"#3FA129"}, Electric:{sym:"⚡",color:"#FAC000"}, Ice:{sym:"❄",color:"#3DCEF3"},
  Fighting:{sym:"✊",color:"#FF8000"}, Poison:{sym:"☠",color:"#9141CB"}, Ground:{sym:"⛰",color:"#915121"},
  Flying:{sym:"🪽",color:"#81B9EF"}, Psychic:{sym:"🌀",color:"#EF4179"}, Bug:{sym:"🐛",color:"#91A119"},
  Rock:{sym:"🪨",color:"#AFA981"}, Ghost:{sym:"👻",color:"#704170"}, Dragon:{sym:"🐉",color:"#5060E1"},
  Fairy:{sym:"🎀",color:"#EF70EF"}, Steel:{sym:"⚙",color:"#60A1B8"},
};

const CHART = {
  Normal:{Rock:.5,Ghost:0,Steel:.5},
  Fire:{Fire:.5,Water:.5,Grass:2,Ice:2,Bug:2,Rock:.5,Dragon:.5,Steel:2},
  Water:{Fire:2,Water:.5,Grass:.5,Ground:2,Rock:2,Dragon:.5},
  Grass:{Fire:.5,Water:2,Grass:.5,Poison:.5,Ground:2,Flying:.5,Bug:.5,Rock:2,Dragon:.5,Steel:.5},
  Electric:{Water:2,Grass:.5,Electric:.5,Ground:0,Flying:2,Dragon:.5},
  Ice:{Fire:.5,Water:.5,Grass:2,Ice:.5,Ground:2,Flying:2,Dragon:2,Steel:.5},
  Fighting:{Normal:2,Ice:2,Poison:.5,Flying:.5,Psychic:.5,Bug:.5,Rock:2,Ghost:0,Steel:2,Fairy:.5},
  Poison:{Grass:2,Poison:.5,Ground:.5,Rock:.5,Ghost:.5,Steel:0,Fairy:2},
  Ground:{Fire:2,Grass:.5,Electric:2,Poison:2,Flying:0,Bug:.5,Rock:2,Steel:2},
  Flying:{Grass:2,Electric:.5,Fighting:2,Bug:2,Rock:.5,Steel:.5},
  Psychic:{Fighting:2,Poison:2,Psychic:.5,Steel:.5},
  Bug:{Fire:.5,Grass:2,Fighting:.5,Poison:.5,Flying:.5,Psychic:2,Ghost:.5,Steel:.5,Fairy:.5},
  Rock:{Fire:2,Ice:2,Fighting:.5,Ground:.5,Flying:2,Bug:2,Steel:.5},
  Ghost:{Normal:0,Psychic:2,Ghost:2},
  Dragon:{Dragon:2,Steel:.5,Fairy:0},
  Fairy:{Fire:.5,Fighting:2,Poison:.5,Dragon:2,Steel:.5},
  Steel:{Fire:.5,Water:.5,Electric:.5,Ice:2,Rock:2,Fairy:2,Steel:.5},
};
function eff(atk, defs){ let m=1; for(const d of defs){ const r=CHART[atk]; if(r&&r[d]!==undefined) m*=r[d]; } return m; }
function isDitto(mon){ return mon.n==="Ditto" || mon.m.some(x=>x[1]==="transform"); }
function bestOffense(mon, defs, rng){
  // Ditto transforms into something random each battle — offense is a coin-flip
  if(isDitto(mon)) return rng ? [0,0.5,1,2][Math.floor(rng()*4)] : 1;
  let b=0; for(const [,k,t] of mon.m){ if(k==="attack"||k==="setup") b=Math.max(b,eff(t,defs)); } return b;
}

// ---- Opponents ----
const GYMS = [
  { name:"Brock", city:"Pewter City", badge:"Boulder Badge", types:["Rock","Ground"], team:["Geodude","Onix"], sym:"🪨",
    win:"Brock lowers his glasses: \"You took me down with only a fraction of the effort I expected. Take the Boulder Badge.\"",
    lose:"Onix coils around the arena, unbreakable. \"Come back when your team can crack stone.\"" },
  { name:"Misty", city:"Cerulean City", badge:"Cascade Badge", types:["Water"], team:["Staryu","Starmie"], sym:"💧",
    win:"\"Wow — okay, you're good. The Cascade Badge is yours.\"",
    lose:"Starmie's core pulses and the tide turns against you. \"My policy is total offence. You felt it.\"" },
  { name:"Lt. Surge", city:"Vermilion City", badge:"Thunder Badge", types:["Electric"], team:["Voltorb","Pikachu","Raichu"], sym:"⚡",
    win:"\"Ten-hut! You short-circuited my whole platoon. Outstanding, soldier.\"",
    lose:"Raichu's discharge lights the gym white. \"That's how we win wars, civilian.\"" },
  { name:"Erika", city:"Celadon City", badge:"Rainbow Badge", types:["Grass","Poison"], team:["Victreebel","Tangela","Vileplume"], sym:"🍃",
    win:"\"I concede, and gladly. Your strength is as graceful as it is fierce.\"",
    lose:"Spores drift across the floral arena and your team grows drowsy. Erika bows as the petals settle." },
  { name:"Koga", city:"Fuchsia City", badge:"Soul Badge", types:["Poison"], team:["Koffing","Muk","Koffing","Weezing"], sym:"☠",
    win:"\"Fwahaha! A ninja honours a superior opponent. The Soul Badge is earned.\"",
    lose:"A wall of toxic smoke swallows the field. When it clears, Koga is gone and your team is down." },
  { name:"Sabrina", city:"Saffron City", badge:"Marsh Badge", types:["Psychic"], team:["Kadabra","Mr-Mime","Venomoth","Alakazam"], sym:"🌀",
    win:"\"I foresaw two outcomes. You delivered the one I feared. Impressive.\"",
    lose:"Alakazam bends the air itself; reality warps and your team drops. Sabrina barely moved." },
  { name:"Blaine", city:"Cinnabar Island", badge:"Volcano Badge", types:["Fire"], team:["Growlithe","Ponyta","Rapidash","Arcanine"], sym:"🔥",
    win:"\"HOT! You burn brighter than my Arcanine. Quiz's over — you pass!\"",
    lose:"Arcanine's blast scorches the arena black. \"Yowza. Cool off and try again, hotshot.\"" },
  { name:"Giovanni", city:"Viridian City", badge:"Earth Badge", types:["Ground","Rock"], team:["Rhyhorn","Dugtrio","Nidoqueen","Nidoking","Rhydon"], sym:"⛰",
    win:"\"...So I am beaten. Perhaps it is time I walked a different path. The Earth Badge is yours.\"",
    lose:"Rhydon's quake splits the floor beneath you. \"You are not ready to face me, child.\"" },
];
const ELITE = [
  { name:"Lorelei", title:"Elite Four · I", types:["Ice","Water"], team:["Dewgong","Cloyster","Slowbro","Jynx","Lapras"], sym:"❄",
    win:"\"You're better than I expected. But my colleagues won't fall so easily.\"",
    lose:"Lapras's Blizzard entombs your team in ice. \"No one melts my defences.\"" },
  { name:"Bruno", title:"Elite Four · II", types:["Fighting","Rock"], team:["Onix","Hitmonchan","Hitmonlee","Onix","Machamp"], sym:"✊",
    win:"\"Why?! My fists of stone — defeated?! ...You have earned passage.\"",
    lose:"Machamp's four arms blur into a single crushing combo. Bruno trained a mountain for this." },
  { name:"Agatha", title:"Elite Four · III", types:["Ghost","Poison"], team:["Gengar","Golbat","Haunter","Arbok","Gengar"], sym:"👻",
    win:"\"Heh heh — you're a rare one, child. Go on, then.\"",
    lose:"Gengar melts into your shadow and strikes from within. \"A century too early to face me.\"" },
  { name:"Lance", title:"Elite Four · IV", types:["Dragon","Flying"], team:["Gyarados","Dragonair","Dragonair","Aerodactyl","Dragonite"], sym:"🐉",
    win:"\"Marvellous. You've earned the right to challenge the Champion. Go — your final test waits.\"",
    lose:"Dragonite's Hyper Beam ends the run in a flash of orange. \"You still have much to learn.\"" },
];
const CHAMPION = { name:"Champion Blue", title:"Champion", types:["mixed"], team:["Pidgeot","Alakazam","Rhydon","Gyarados","Arcanine","Exeggutor"], sym:"👑",
  win:"\"...No. NO. I'm the strongest trainer in Kanto! How did you— ...Smell ya— no. Well played. To the Hall of Fame with you.\"",
  lose:"Blue's full six overwhelm your weary team. \"Smell ya later! Train harder and maybe we'll talk.\"" };

// ---- Battle sim ----
function rollBattle(party, opp, rng){
  const oppTypes = opp.types[0]==="mixed" ? ["Normal","Psychic","Ground","Water","Fire","Grass"] : opp.types;
  let coverage=0, exposure=0, mvp=null, mvpScore=-1, bestEff=0, hasDitto=false;
  for(const mon of party){
    const ditto = isDitto(mon);
    if(ditto) hasDitto=true;
    const off = bestOffense(mon, oppTypes, rng);
    let worst=0;
    if(ditto){
      // Ditto's defensive typing is also random each battle
      worst = [0.5,1,1,2][Math.floor(rng()*4)];
    } else {
      for(const t of oppTypes) worst=Math.max(worst, eff(t, mon.t));
    }
    const score = off - worst*0.6;
    coverage+=off; exposure+=worst; bestEff=Math.max(bestEff, off);
    if(score>mvpScore){ mvpScore=score; mvp=mon; }
  }
  const teamSize = opp.team.length;
  const offAvg = coverage/party.length, defAvg = exposure/party.length;
  const hasHeal = party.some(m=>m.m.some(x=>x[1]==="heal"));
  const hasSetup = party.some(m=>m.m.some(x=>x[1]==="setup"));
  const hasStatus = party.some(m=>m.m.some(x=>x[1]==="status"));
  let power = offAvg*1.5 - defAvg*0.9 - teamSize*0.18;
  if(hasHeal) power+=0.4; if(hasSetup) power+=0.25; if(hasStatus) power+=0.2;
  // Ditto makes the whole run swingier — bigger variance
  const luck = (rng()-0.5)*(hasDitto?2.4:1.2);
  const total = power + luck;
  const win = total>0;
  let margin;
  if(win) margin = total>1.6?"whitewash":total>0.8?"dominant":"comfortable";
  else margin = total<-1.2?"swept":total<-0.5?"comfortable loss":"narrow loss";
  return { win, margin, mvp:mvp.n, mvpType:mvp.t[0], bestEff, hasHeal, hasSetup, hasStatus, leadType:party[0].t[0] };
}

// ---- Flavour: large pools, phase-based, non-repeating within a run ----
const F = {
  open: [
    "The crowd hushes as both leads hit the field.",
    "A referee's whistle cracks and it's on.",
    "You square up, type chart half-memorised.",
    "The gym doors seal behind you. No turning back.",
    "Stadium lights flare to life overhead.",
    "You thumb a Poké Ball and step to the line.",
    "Your opponent grins and sends out their lead.",
    "Dust settles on the arena floor as battle begins.",
    "Both trainers lock eyes. First move decides the tempo.",
    "The announcer's voice booms across the stands.",
    "A tense silence, then the first ball arcs out.",
    "You take a breath. This is the one that matters.",
  ],
  // keyed by whether the player has a big type edge
  edge_win: [
    (m,o)=>`${m} hits the super-effective button and the whole thing tilts.`,
    (m,o)=>`${m} exploits the type matchup mercilessly from turn one.`,
    (m,o)=>`Every hit from ${m} lands for double — ${o} can't keep up.`,
    (m,o)=>`${m} reads ${o} like a book and punishes the weakness.`,
    (m,o)=>`The matchup is lopsided; ${m} bulldozes through.`,
  ],
  setup_win: [
    (m,o)=>`A free turn lets ${m} set up, then sweep clean through.`,
    (m,o)=>`${m} boosts, survives the return fire, and runs the table.`,
    (m,o)=>`One setup move and ${m} snowballs out of control.`,
    (m,o)=>`${m} stacks a boost and suddenly nothing on ${o}'s side can switch in.`,
  ],
  status_win: [
    (m,o)=>`${m} lands a status and ${o}'s answers wither turn by turn.`,
    (m,o)=>`Paralysis (or worse) shuts ${o} down while ${m} chips away.`,
    (m,o)=>`${m} cripples ${o}'s lead and the rest fold under pressure.`,
    (m,o)=>`A timely status from ${m} flips the speed war.`,
  ],
  heal_win: [
    (m,o)=>`${m} stalls, heals off the damage, and outlasts ${o} entirely.`,
    (m,o)=>`${m} refuses to faint — recovery turns a grind into a win.`,
    (m,o)=>`${o} runs dry on PP while ${m} just keeps topping up.`,
  ],
  grind_win: [
    (m,o)=>`${m} weathers an early scare and grinds out the long game.`,
    (m,o)=>`It's scrappy, but ${m} trades efficiently and edges ahead.`,
    (m,o)=>`${m} takes a couple of hits, then closes it out coolly.`,
    (m,o)=>`A clutch switch keeps ${m} healthy at the decisive moment.`,
    (m,o)=>`${m} shrugs off a status attempt and keeps swinging.`,
    (m,o)=>`Momentum seesaws until ${m} finds the opening.`,
  ],
  blowout_win: [
    (m,o)=>`${m} sweeps the entire team without dropping a single ally.`,
    (m,o)=>`A flawless run — ${o} barely lands a scratch.`,
    (m,o)=>`${m} steamrolls from front to back. Total domination.`,
    (m,o)=>`${o} never even threatens; ${m} ends it early.`,
  ],
  narrow_loss: [
    (m,o)=>`${m} fights to the wire but a crit at the worst time decides it.`,
    (m,o)=>`Down to the last Pokémon each — ${m} comes up one hit short.`,
    (m,o)=>`So close. ${m} faints with ${o} on its final legs.`,
    (m,o)=>`A speed tie goes the wrong way and ${m} can't recover.`,
  ],
  type_loss: [
    (m,o)=>`The matchup is brutal; even ${m} can't dent ${o}'s lead.`,
    (m,o)=>`${o} resists everything you bring and ${m} runs out of answers.`,
    (m,o)=>`${m} swings hard but the type chart isn't on your side today.`,
    (m,o)=>`Nothing in the party threatens ${o} — ${m} included.`,
  ],
  sweep_loss: [
    (m,o)=>`${o} sweeps your whole team; ${m} never got going.`,
    (m,o)=>`A clean wipe. ${m} and the rest fall in quick succession.`,
    (m,o)=>`${o} sets up and runs through six. Back to the drawing board.`,
    (m,o)=>`Status spreads through your party faster than ${m} can cope.`,
  ],
};

function makeFlavourPicker(rng){
  const memory = {}; // pool -> Set of used indices
  function pickFrom(arr, key){
    if(!memory[key]) memory[key]=new Set();
    let used = memory[key];
    if(used.size >= arr.length) used.clear();
    let idx, guard=0;
    do { idx = Math.floor(rng()*arr.length); guard++; } while(used.has(idx) && guard<50);
    used.add(idx);
    return arr[idx];
  }
  return function flavour(res, oppName){
    const opener = pickFrom(F.open, "open");
    const m = res.mvp, o = oppName;
    let pool, key;
    if(res.win){
      if(res.margin==="whitewash"){ pool=F.blowout_win; key="blow"; }
      else if(res.bestEff>=2 && rng()<0.6){ pool=F.edge_win; key="edge"; }
      else if(res.hasSetup && rng()<0.4){ pool=F.setup_win; key="setup"; }
      else if(res.hasStatus && rng()<0.4){ pool=F.status_win; key="status"; }
      else if(res.hasHeal && rng()<0.4){ pool=F.heal_win; key="heal"; }
      else { pool=F.grind_win; key="grind"; }
    } else {
      if(res.margin==="swept"){ pool=F.sweep_loss; key="sweep"; }
      else if(res.margin==="narrow loss"){ pool=F.narrow_loss; key="narrow"; }
      else { pool=F.type_loss; key="typel"; }
    }
    const mid = pickFrom(pool, key)(m, o);
    return `${opener} ${mid}`;
  };
}

// ---- UI helpers ----
function TypeBadge({ t, small }){
  const m = TYPE_META[t] || {sym:"?",color:"#888"};
  return (
    <span style={{display:"inline-flex",alignItems:"center",gap:3,background:m.color,color:"#fff",
      borderRadius:4,padding:small?"1px 5px":"2px 7px",fontSize:small?7:8,fontWeight:700,
      letterSpacing:0.3,textShadow:"0 1px 1px rgba(0,0,0,0.4)",whiteSpace:"nowrap"}}>
      <span style={{fontSize:small?8:10}}>{m.sym}</span>{t}
    </span>
  );
}
function TypeGlyph({ types, size=44 }){
  const p = TYPE_META[types[0]] || {sym:"?",color:"#888"};
  const s = types[1] ? TYPE_META[types[1]] : null;
  return (
    <div style={{width:size,height:size,borderRadius:"50%",
      background: s ? `linear-gradient(135deg, ${p.color} 0%, ${p.color} 49%, ${s.color} 51%, ${s.color} 100%)` : p.color,
      display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.5,
      boxShadow:"inset 0 -3px 6px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.4)",
      border:"2px solid rgba(255,255,255,0.25)"}}>
      <span style={{filter:"drop-shadow(0 1px 1px rgba(0,0,0,0.5))"}}>{p.sym}</span>
    </div>
  );
}
const KIND_STYLE = { attack:{c:"#E62829",label:"ATK"}, setup:{c:"#2980EF",label:"BUF"}, status:{c:"#9141CB",label:"STS"}, heal:{c:"#3FA129",label:"HEAL"}, transform:{c:"#EF70EF",label:"???"} };
function MovePill({ m }){
  const [name,kind,t]=m; const ks=KIND_STYLE[kind]; const meta=TYPE_META[t]||{color:"#888"};
  return (
    <div style={{display:"flex",alignItems:"center",gap:5,background:"rgba(255,255,255,0.06)",
      borderRadius:5,padding:"3px 6px",fontSize:7,borderLeft:`3px solid ${meta.color}`}}>
      <span style={{background:ks.c,color:"#fff",borderRadius:3,padding:"1px 3px",fontSize:6,fontWeight:700}}>{ks.label}</span>
      <span style={{color:"#fff",flex:1}}>{name}</span>
    </div>
  );
}

// ---- Team seed: encode 6 dex IDs into a short shareable code ----
function encodeSeed(party){
  // each id 1..151 -> 3-char base36 chunk is overkill; pack 2 chars each (0..1295)
  const code = party.map(p=>p.id.toString(36).padStart(2,"0")).join("");
  return "K-"+code.toUpperCase();
}
function decodeSeed(str){
  try{
    const clean=str.trim().toUpperCase().replace(/^K-/,"").replace(/[^0-9A-Z]/g,"");
    if(clean.length!==12) return null;
    const ids=[];
    for(let i=0;i<12;i+=2){
      const id=parseInt(clean.slice(i,i+2),36);
      if(!id||id<1||id>151) return null;
      ids.push(id);
    }
    const team=ids.map(id=>DEX.find(p=>p.id===id)).filter(Boolean);
    return team.length===6?team:null;
  }catch(e){ return null; }
}

export default function App(){
  const [phase,setPhase]=useState("pick");
  const [party,setParty]=useState([]);
  const [search,setSearch]=useState("");
  const [filterType,setFilterType]=useState("All");
  const [expanded,setExpanded]=useState(null);
  const [results,setResults]=useState([]);
  const [running,setRunning]=useState(false);
  const [eliteUnlocked,setEliteUnlocked]=useState(false);
  const [stage,setStage]=useState("gyms");
  const [finalText,setFinalText]=useState("");
  const [showCard,setShowCard]=useState(false);
  const [seedInput,setSeedInput]=useState("");
  const [seedError,setSeedError]=useState("");
  const [copied,setCopied]=useState("");

  function copyText(text,label){
    try{
      const ta=document.createElement("textarea");
      ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
      setCopied(label); setTimeout(()=>setCopied(""),1800);
    }catch(e){ setCopied("(copy failed — select manually)"); setTimeout(()=>setCopied(""),2200); }
  }

  function loadSeed(){
    const team=decodeSeed(seedInput);
    if(!team){ setSeedError("Invalid code — check it's 12 characters after K-"); return; }
    setParty(team); setSeedError(""); setSeedInput("");
  }

  const allTypes=["All",...Object.keys(TYPE_META)];
  const filtered=DEX.filter(p=>{
    const ms=p.n.toLowerCase().includes(search.toLowerCase());
    const mt=filterType==="All"||p.t.includes(filterType);
    return ms&&mt;
  });
  const inParty=id=>party.some(p=>p.id===id);
  const toggle=p=>{ if(inParty(p.id)) setParty(party.filter(x=>x.id!==p.id)); else if(party.length<6) setParty([...party,p]); };

  function makeRng(){ let s=Date.now()%100000 + party.reduce((a,p)=>a+p.id,0); return ()=>{ s=(s*9301+49297)%233280; return s/233280; }; }

  const runGauntlet=async()=>{
    setPhase("run"); setRunning(true); setResults([]); setStage("gyms"); setShowCard(false);
    const rng=makeRng(); const pick=makeFlavourPicker(rng);
    const out=[]; let gymWins=0;
    for(let i=0;i<GYMS.length;i++){
      const opp={...GYMS[i],group:"gym"};
      await new Promise(r=>setTimeout(r,500));
      const res=rollBattle(party,opp,rng); const text=pick(res,opp.name);
      if(res.win) gymWins++;
      out.push({opp,...res,text}); setResults([...out]);
    }
    if(gymWins===8){
      setEliteUnlocked(true); setStage("elite");
      const seq=[...ELITE.map(e=>({...e,group:"elite"})),{...CHAMPION,group:"champion"}];
      let ew=0;
      for(let i=0;i<seq.length;i++){
        const opp=seq[i];
        await new Promise(r=>setTimeout(r,600));
        const res=rollBattle(party,opp,rng); const text=pick(res,opp.name);
        if(res.win) ew++;
        out.push({opp,...res,text}); setResults([...out]);
        if(!res.win) break;
      }
      setFinalText(ew===5?"HALL OF FAME":"ELITE FOUR RUN ENDED");
    } else {
      setEliteUnlocked(false);
      setFinalText(gymWins===0?"WIPED OUT":`${gymWins}/8 BADGES`);
    }
    setRunning(false); setPhase("result");
  };

  const reset=()=>{ setPhase("pick"); setResults([]); setEliteUnlocked(false); setStage("gyms"); setFinalText(""); setExpanded(null); setShowCard(false); };

  const gymResults=results.filter(r=>r.opp.group==="gym");
  const eliteResults=results.filter(r=>r.opp.group!=="gym");
  const gymWins=gymResults.filter(r=>r.win).length;
  const eliteWins=eliteResults.filter(r=>r.win).length;
  const undefeated=eliteUnlocked && eliteResults.length===5 && eliteResults.every(r=>r.win);

  // MVP across the whole run (most-credited)
  const mvpCount={};
  results.forEach(r=>{ if(r.win) mvpCount[r.mvp]=(mvpCount[r.mvp]||0)+1; });
  const runMvp=Object.entries(mvpCount).sort((a,b)=>b[1]-a[1])[0]?.[0] || (party[0]&&party[0].n) || "—";

  // Share assets
  const teamSeed = party.length===6 ? encodeSeed(party) : "";
  const teamNames = party.map(p=>p.n).join(", ");
  const resultEmoji = undefeated?"🏆":gymWins>=8?"⭐":gymWins>=4?"🎖️":"💀";
  const headline = undefeated
    ? `I went 13–0 and conquered ALL of Kanto ${resultEmoji}`
    : eliteUnlocked
      ? `I swept all 8 gyms but the Elite Four got me ${resultEmoji}`
      : `I went ${gymWins}/8 in the Kanto Gauntlet ${resultEmoji}`;
  const shareCaption =
`${headline}

🔥 MVP: ${runMvp}
🎮 My team: ${teamNames}

Can YOU go 8–0? Run my exact squad 👇
Code: ${teamSeed}

#Pokemon #Kanto #Nuzlocke`;

  const MARGIN_COLOR={whitewash:"#FFD700",dominant:"#FFD700",comfortable:"#5CB85C","comfortable loss":"#e94560","narrow loss":"#F39C12",swept:"#c0392b"};

  return (
    <div style={{minHeight:"100vh",background:"radial-gradient(circle at 30% 10%, #243B6B 0%, #16213e 45%, #0b1228 100%)",
      fontFamily:"'Press Start 2P', monospace",color:"#fff",paddingBottom:40}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:6px;height:6px;} ::-webkit-scrollbar-thumb{background:#e94560;border-radius:3px;} ::-webkit-scrollbar-track{background:rgba(255,255,255,0.05);}
        @keyframes slideIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none}}
        @keyframes pop{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
        @keyframes glow{0%,100%{box-shadow:0 0 8px rgba(255,215,0,.4)}50%{box-shadow:0 0 22px rgba(255,215,0,.85)}}
        .btn{font-family:'Press Start 2P',monospace;cursor:pointer;border:none;transition:all .15s;} .btn:active{transform:scale(.96);}
        .pcard{animation:pop .25s ease;} .battle-row{animation:slideIn .35s ease;}
        input,select{font-family:'Press Start 2P',monospace;}
      `}</style>

      {/* Header */}
      <div style={{textAlign:"center",padding:"22px 16px 16px",borderBottom:"3px solid #e94560",background:"rgba(0,0,0,0.35)"}}>
        <div style={{fontSize:9,color:"#e94560",letterSpacing:4,marginBottom:7}}>KANTO REGION · 151</div>
        <div style={{fontSize:19,color:"#FFD700",letterSpacing:2}}>THE GAUNTLET</div>
        <div style={{fontSize:7,color:"rgba(255,255,255,0.5)",marginTop:6,letterSpacing:1}}>can your team go 8–0… then beat the best of Kanto?</div>
      </div>

      <div style={{maxWidth:820,margin:"0 auto",padding:"18px 14px"}}>

      {/* PICK */}
      {phase==="pick"&&(<>
        <div style={{background:"rgba(0,0,0,0.3)",border:"2px solid rgba(255,215,0,0.35)",borderRadius:12,padding:14,marginBottom:16}}>
          <div style={{fontSize:8,color:"#FFD700",letterSpacing:2,marginBottom:10}}>YOUR PARTY ({party.length}/6)</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:8}}>
            {Array.from({length:6}).map((_,i)=>{ const p=party[i]; return (
              <div key={i} onClick={()=>p&&toggle(p)} style={{aspectRatio:"1",borderRadius:10,
                border:`2px dashed ${p?TYPE_META[p.t[0]].color:"rgba(255,255,255,0.15)"}`,
                background:p?"rgba(255,255,255,0.06)":"transparent",display:"flex",flexDirection:"column",
                alignItems:"center",justifyContent:"center",gap:4,cursor:p?"pointer":"default",padding:4}}>
                {p?(<><TypeGlyph types={p.t} size={32}/><div style={{fontSize:6,textAlign:"center"}}>{p.n}</div></>)
                  :<div style={{fontSize:7,color:"rgba(255,255,255,0.25)"}}>{i+1}</div>}
              </div>
            );})}
          </div>
        </div>

        {/* Seed import — "beat my team" */}
        <div style={{background:"rgba(255,255,255,0.04)",border:"1px dashed rgba(255,255,255,0.18)",borderRadius:10,padding:"10px 12px",marginBottom:16}}>
          <div style={{fontSize:6.5,color:"rgba(255,255,255,0.55)",letterSpacing:1,marginBottom:8,lineHeight:1.5}}>
            🎯 GOT A TEAM CODE? Paste it to load someone's exact squad
          </div>
          <div style={{display:"flex",gap:7}}>
            <input value={seedInput} onChange={e=>{setSeedInput(e.target.value);setSeedError("");}}
              placeholder="K-XXXXXXXXXXXX"
              style={{flex:1,background:"rgba(0,0,0,0.3)",border:`1px solid ${seedError?"#e94560":"rgba(255,255,255,0.2)"}`,
                borderRadius:7,color:"#fff",fontSize:8,padding:"8px 10px",outline:"none",letterSpacing:1}}/>
            <button className="btn" onClick={loadSeed} style={{background:"linear-gradient(135deg,#5CB85C,#3FA129)",color:"#fff",borderRadius:7,fontSize:8,padding:"8px 14px"}}>LOAD</button>
          </div>
          {seedError&&<div style={{fontSize:6,color:"#e94560",marginTop:6}}>{seedError}</div>}
        </div>

        <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name…"
            style={{flex:"1 1 140px",minWidth:120,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.2)",
              borderRadius:8,color:"#fff",fontSize:8,padding:"9px 11px",outline:"none"}}/>
          <select value={filterType} onChange={e=>setFilterType(e.target.value)}
            style={{background:"#16213e",border:"1px solid rgba(255,255,255,0.2)",borderRadius:8,color:"#fff",fontSize:8,padding:"9px 10px",outline:"none"}}>
            {allTypes.map(t=><option key={t} value={t}>{t==="All"?"All types":t}</option>)}
          </select>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(118px,1fr))",gap:8,maxHeight:420,overflowY:"auto",paddingRight:4}}>
          {filtered.map(p=>{ const sel=inParty(p.id); const disabled=!sel&&party.length>=6; const isExp=expanded===p.id; return (
            <div key={p.id} className="pcard" style={{background:sel?"rgba(255,215,0,0.12)":"rgba(255,255,255,0.05)",
              border:`2px solid ${sel?"#FFD700":"rgba(255,255,255,0.08)"}`,borderRadius:10,padding:8,opacity:disabled?0.4:1,
              display:"flex",flexDirection:"column",gap:6}}>
              <div onClick={()=>!disabled&&toggle(p)} style={{cursor:disabled?"not-allowed":"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                <div style={{fontSize:6,color:"rgba(255,255,255,0.4)",alignSelf:"flex-start"}}>#{String(p.id).padStart(3,"0")}</div>
                <TypeGlyph types={p.t} size={42}/>
                <div style={{fontSize:7.5,textAlign:"center",color:sel?"#FFD700":"#fff"}}>{p.n}</div>
                <div style={{display:"flex",gap:3,flexWrap:"wrap",justifyContent:"center"}}>{p.t.map(t=><TypeBadge key={t} t={t} small/>)}</div>
              </div>
              <button className="btn" onClick={()=>setExpanded(isExp?null:p.id)} style={{background:"rgba(255,255,255,0.08)",color:"rgba(255,255,255,0.7)",borderRadius:5,fontSize:6,padding:"4px 0"}}>
                {isExp?"▲ moves":"▼ moves"}
              </button>
              {isExp&&<div style={{display:"flex",flexDirection:"column",gap:3}}>
                {p.m.map((m,i)=><MovePill key={i} m={m}/>)}
                {p.n==="Ditto"&&<div style={{fontSize:6,color:"#EF70EF",lineHeight:1.5,marginTop:2}}>⚠ Transforms at random each battle. Pure chaos — pick at your peril.</div>}
              </div>}
            </div>
          );})}
        </div>

        <div style={{textAlign:"center",marginTop:20}}>
          <button className="btn" disabled={party.length!==6} onClick={runGauntlet} style={{
            background:party.length===6?"linear-gradient(135deg,#e94560,#c0392b)":"rgba(255,255,255,0.1)",color:"#fff",
            borderRadius:8,fontSize:11,padding:"15px 30px",letterSpacing:1,cursor:party.length===6?"pointer":"not-allowed",
            animation:party.length===6?"glow 1.8s infinite":"none"}}>
            {party.length===6?"⚔ ENTER THE GAUNTLET":`PICK ${6-party.length} MORE`}
          </button>
        </div>
      </>)}

      {/* RUN / RESULT */}
      {(phase==="run"||phase==="result")&&(<>
        <div style={{display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap",marginBottom:18}}>
          {party.map(p=>(<div key={p.id} style={{textAlign:"center"}}><TypeGlyph types={p.t} size={34}/><div style={{fontSize:6,color:"rgba(255,255,255,0.6)",marginTop:3}}>{p.n}</div></div>))}
        </div>

        <SectionLabel text="GYM LEADERS" badge={`${gymWins}/8`} color="#FFD700"/>
        <div>{GYMS.map((g,i)=>{ const r=gymResults.find(x=>x.opp.name===g.name); const isCurrent=running&&stage==="gyms"&&gymResults.length===i; return <BattleRow key={g.name} opp={g} r={r} isCurrent={isCurrent} marginColor={MARGIN_COLOR}/>; })}</div>

        {eliteUnlocked?(<>
          <div style={{marginTop:18}}><SectionLabel text="ELITE FOUR + CHAMPION" badge={running?"FIGHTING":"UNLOCKED"} color="#e94560"/></div>
          <div>{[...ELITE,CHAMPION].map((e,i)=>{ const r=eliteResults.find(x=>x.opp.name===e.name); const isCurrent=running&&stage==="elite"&&eliteResults.length===i; const reached=eliteResults.length>i||r; return <BattleRow key={e.name} opp={e} r={r} isCurrent={isCurrent} marginColor={MARGIN_COLOR} dim={!reached&&!isCurrent} champion={e.name===CHAMPION.name}/>; })}</div>
        </>):phase==="result"&&gymWins<8?(
          <div style={{marginTop:16,textAlign:"center",fontSize:7.5,color:"rgba(255,255,255,0.5)",lineHeight:1.7,border:"1px dashed rgba(255,255,255,0.15)",borderRadius:10,padding:14}}>
            🔒 The Elite Four await trainers who sweep all 8 gyms.<br/>You earned {gymWins}/8 badges this run.
          </div>
        ):null}

        {phase==="result"&&(
          <div style={{marginTop:22,textAlign:"center",borderRadius:16,padding:"22px 16px",background:"rgba(0,0,0,0.4)",
            border:`3px solid ${undefeated?"#FFD700":gymWins>=8?"#5CB85C":gymWins>=4?"#F39C12":"#e94560"}`,
            animation:undefeated?"glow 1.6s infinite":"none"}}>
            <div style={{fontSize:34,marginBottom:8}}>{undefeated?"🏆":gymWins===8?"⭐":gymWins>=4?"🎖":"💀"}</div>
            <div style={{fontSize:15,letterSpacing:1,color:undefeated?"#FFD700":gymWins>=8?"#5CB85C":"#e94560"}}>{finalText}</div>
            <div style={{fontSize:7.5,color:"rgba(255,255,255,0.65)",marginTop:10,lineHeight:1.7}}>
              {undefeated?"PERFECT RUN! All 8 gyms, the Elite Four, and the Champion — swept. You are the pride of Pallet Town."
               :eliteUnlocked?"You swept the gyms but the Elite Four proved too much. Reshuffle and go again."
               :gymWins>=4?"A respectable run — but the perfect sweep eludes you. Rethink your type coverage."
               :"Tough crowd in Kanto. Balance your types and bring a healer."}
            </div>
            <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap",marginTop:16}}>
              <button className="btn" onClick={()=>setShowCard(true)} style={{background:"linear-gradient(135deg,#FFD700,#FFA000)",color:"#1a1a2e",borderRadius:8,fontSize:9,padding:"13px 22px"}}>📸 SCORE CARD</button>
              <button className="btn" onClick={reset} style={{background:"linear-gradient(135deg,#e94560,#c0392b)",color:"#fff",borderRadius:8,fontSize:9,padding:"13px 22px"}}>🔄 NEW TEAM</button>
            </div>
          </div>
        )}

        {running&&<div style={{textAlign:"center",marginTop:14,fontSize:8,color:"#FFD700",animation:"pulse 1s infinite"}}>Battle in progress…</div>}
      </>)}
      </div>

      {/* SCORE CARD OVERLAY */}
      {showCard&&(
        <div onClick={()=>setShowCard(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",
          display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:100,backdropFilter:"blur(4px)"}}>
          <div onClick={e=>e.stopPropagation()} style={{maxWidth:380,width:"100%",maxHeight:"92vh",overflowY:"auto"}}>
            <ScoreCard party={party} gymResults={gymResults} eliteResults={eliteResults}
              gymWins={gymWins} eliteWins={eliteWins} eliteUnlocked={eliteUnlocked}
              undefeated={undefeated} finalText={finalText} runMvp={runMvp} teamSeed={teamSeed}/>

            {/* Share caption */}
            <div style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:10,padding:"11px 12px",marginTop:12}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                <span style={{fontSize:6.5,color:"#FFD700",letterSpacing:1}}>📋 SHARE CAPTION</span>
                <button className="btn" onClick={()=>copyText(shareCaption,"Caption copied!")} style={{background:"rgba(255,215,0,0.2)",color:"#FFD700",borderRadius:6,fontSize:6.5,padding:"5px 10px",border:"1px solid #FFD70055"}}>COPY</button>
              </div>
              <div style={{fontSize:7,color:"rgba(255,255,255,0.85)",lineHeight:1.7,whiteSpace:"pre-wrap"}}>{shareCaption}</div>
            </div>

            {/* Team seed code */}
            <div style={{background:"rgba(92,184,92,0.1)",border:"1px solid #5CB85C44",borderRadius:10,padding:"11px 12px",marginTop:10}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                <span style={{fontSize:6.5,color:"#5CB85C",letterSpacing:1}}>🎯 TEAM CODE</span>
                <button className="btn" onClick={()=>copyText(teamSeed,"Code copied!")} style={{background:"rgba(92,184,92,0.2)",color:"#5CB85C",borderRadius:6,fontSize:6.5,padding:"5px 10px",border:"1px solid #5CB85C55"}}>COPY</button>
              </div>
              <div style={{fontSize:11,color:"#fff",letterSpacing:2,textAlign:"center",padding:"4px 0"}}>{teamSeed}</div>
              <div style={{fontSize:6,color:"rgba(255,255,255,0.5)",marginTop:6,lineHeight:1.5,textAlign:"center"}}>Viewers paste this to run YOUR exact team</div>
            </div>

            {copied&&<div style={{textAlign:"center",marginTop:10,fontSize:7,color:"#5CB85C"}}>✓ {copied}</div>}

            <div style={{textAlign:"center",marginTop:12}}>
              <div style={{fontSize:6.5,color:"rgba(255,255,255,0.55)",marginBottom:10,lineHeight:1.6}}>📱 Screenshot the card · paste the caption · drop the code in your bio</div>
              <button className="btn" onClick={()=>setShowCard(false)} style={{background:"rgba(255,255,255,0.12)",color:"#fff",borderRadius:8,fontSize:8,padding:"10px 20px"}}>CLOSE</button>
            </div>
          </div>
        </div>
      )}

      {/* Soft footer credit */}
      <div style={{textAlign:"center",padding:"28px 16px 8px",marginTop:8}}>
        <div style={{fontSize:7,color:"rgba(255,255,255,0.4)",lineHeight:1.8,letterSpacing:0.5}}>
          Love this free game?{" "}
          <a href="https://www.youtube.com/@PieceTogetherBuilds" target="_blank" rel="noopener noreferrer"
            style={{color:"#FF4560",textDecoration:"none",borderBottom:"1px solid rgba(255,69,96,0.4)"}}>
            Support our work on YouTube ↗
          </a>
        </div>
        <div style={{fontSize:6,color:"rgba(255,255,255,0.22)",marginTop:8,letterSpacing:0.5}}>
          A Piece Together Builds project · fan-made, not affiliated with Nintendo
        </div>
      </div>
    </div>
  );
}

function SectionLabel({text,badge,color}){
  return (
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
      <div style={{fontSize:9,color,letterSpacing:2}}>{text}</div>
      <div style={{flex:1,height:2,background:`${color}33`,borderRadius:2}}/>
      <div style={{fontSize:7,color,border:`1px solid ${color}66`,borderRadius:5,padding:"3px 7px"}}>{badge}</div>
    </div>
  );
}

function BattleRow({opp,r,isCurrent,marginColor,dim,champion}){
  const bg=r?(r.win?"rgba(92,184,92,0.13)":"rgba(233,69,96,0.13)"):isCurrent?"rgba(255,215,0,0.1)":"rgba(255,255,255,0.04)";
  const border=r?(r.win?"#5CB85C":"#e94560"):isCurrent?"#FFD700":"rgba(255,255,255,0.08)";
  return (
    <div className="battle-row" style={{display:"flex",gap:11,alignItems:"flex-start",padding:"12px 13px",
      borderRadius:10,marginBottom:7,background:bg,border:`2px solid ${border}`,opacity:dim?0.35:1}}>
      <div style={{fontSize:champion?22:19,lineHeight:1,marginTop:2}}>{opp.sym}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap"}}>
          <span style={{fontSize:8.5,color:champion?"#FFD700":"#fff"}}>{opp.name}</span>
          {opp.city&&<span style={{fontSize:6.5,color:"rgba(255,255,255,0.45)"}}>{opp.city}</span>}
          {opp.title&&<span style={{fontSize:6,color:"#e94560"}}>{opp.title}</span>}
        </div>
        <div style={{display:"flex",gap:4,marginTop:5,flexWrap:"wrap"}}>
          {opp.types[0]!=="mixed"?opp.types.map(t=><TypeBadge key={t} t={t} small/>):<span style={{fontSize:6,color:"rgba(255,255,255,0.5)"}}>Full team — mixed types</span>}
        </div>
        {r&&<div style={{fontSize:6.5,color:"rgba(255,255,255,0.7)",marginTop:7,lineHeight:1.7}}>{r.text}</div>}
        {r&&<div style={{fontSize:6,color:"#FFD700",marginTop:4}}>MVP: {r.mvp}</div>}
      </div>
      <div style={{textAlign:"right",minWidth:54}}>
        {r?(<><div style={{fontSize:15}}>{r.win?"✅":"❌"}</div><div style={{fontSize:5.5,marginTop:3,textTransform:"uppercase",color:marginColor[r.margin]||"#fff"}}>{r.margin}</div></>)
          :isCurrent?<div style={{fontSize:10,color:"#FFD700",animation:"pulse 1s infinite"}}>⚔️</div>
          :<div style={{fontSize:8,color:"rgba(255,255,255,0.2)"}}>—</div>}
      </div>
    </div>
  );
}

// ---- Shareable score card ----
function ScoreCard({party,gymResults,eliteResults,gymWins,eliteWins,eliteUnlocked,undefeated,finalText,runMvp,teamSeed}){
  const rank = undefeated?"KANTO CHAMPION"
    : eliteUnlocked?"GYM SWEEPER"
    : gymWins>=6?"BADGE COLLECTOR"
    : gymWins>=3?"RISING TRAINER"
    : "ROOKIE";
  const accent = undefeated?"#FFD700":eliteUnlocked?"#5CB85C":gymWins>=3?"#F39C12":"#e94560";
  const gymsScore = `${gymWins}/8`;
  const eliteScore = eliteUnlocked?`${eliteWins}/5`:"—";

  return (
    <div style={{borderRadius:18,overflow:"hidden",border:`3px solid ${accent}`,
      background:"linear-gradient(160deg,#1a1f3a 0%,#0e1430 100%)",
      fontFamily:"'Press Start 2P',monospace",boxShadow:`0 0 30px ${accent}55`}}>
      {/* banner */}
      <div style={{background:`linear-gradient(135deg, ${accent}33, transparent)`,padding:"16px 16px 12px",textAlign:"center",borderBottom:`2px solid ${accent}44`}}>
        <div style={{fontSize:7,color:accent,letterSpacing:3}}>KANTO GAUNTLET · 151</div>
        <div style={{fontSize:13,color:"#fff",letterSpacing:1,marginTop:8}}>{undefeated?"🏆 PERFECT RUN 🏆":finalText}</div>
        <div style={{fontSize:8,color:accent,marginTop:8,letterSpacing:2}}>RANK: {rank}</div>
      </div>

      {/* team */}
      <div style={{padding:"14px 14px 8px"}}>
        <div style={{fontSize:7,color:"rgba(255,255,255,0.5)",letterSpacing:2,marginBottom:9}}>THE TEAM</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>
          {party.map(p=>(
            <div key={p.id} style={{textAlign:"center"}}>
              <div style={{display:"flex",justifyContent:"center"}}><TypeGlyph types={p.t} size={30}/></div>
              <div style={{fontSize:5.5,color:"#fff",marginTop:4,lineHeight:1.2}}>{p.n}</div>
            </div>
          ))}
        </div>
      </div>

      {/* scores */}
      <div style={{display:"flex",padding:"10px 14px",gap:10}}>
        <ScoreStat label="GYMS" value={gymsScore} color="#FFD700"/>
        <ScoreStat label="ELITE 4" value={eliteScore} color="#e94560"/>
        <ScoreStat label="MVP" value={runMvp} color="#5CB85C" small/>
      </div>

      {/* badge row */}
      <div style={{padding:"4px 14px 10px"}}>
        <div style={{fontSize:6,color:"rgba(255,255,255,0.45)",letterSpacing:2,marginBottom:6}}>BADGE SWEEP</div>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
          {gymResults.map((r,i)=>(
            <div key={i} title={r.opp.name} style={{width:26,height:26,borderRadius:"50%",
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,
              background:r.win?"rgba(92,184,92,0.2)":"rgba(233,69,96,0.2)",
              border:`2px solid ${r.win?"#5CB85C":"#e94560"}`}}>{r.win?"✓":"✕"}</div>
          ))}
        </div>
        {eliteUnlocked&&(
          <div style={{display:"flex",gap:5,marginTop:8,flexWrap:"wrap",alignItems:"center"}}>
            {eliteResults.map((r,i)=>(
              <div key={i} title={r.opp.name} style={{minWidth:26,height:26,padding:"0 4px",borderRadius:6,
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,gap:3,
                background:r.win?"rgba(92,184,92,0.2)":"rgba(233,69,96,0.2)",
                border:`2px solid ${r.win?"#5CB85C":"#e94560"}`}}>
                <span style={{fontSize:9}}>{r.opp.sym}</span>{r.win?"✓":"✕"}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* footer */}
      <div style={{padding:"10px 14px 14px",borderTop:`2px solid ${accent}33`,textAlign:"center"}}>
        <div style={{fontSize:6,color:"rgba(255,255,255,0.4)",letterSpacing:1,lineHeight:1.6}}>
          Can YOUR team go 8–0?
        </div>
        {teamSeed&&<div style={{fontSize:7,color:accent,letterSpacing:2,marginTop:6}}>CODE: {teamSeed}</div>}
      </div>
      <Analytics />
    </div>
  );
}
function ScoreStat({label,value,color,small}){
  return (
    <div style={{flex:1,background:"rgba(255,255,255,0.05)",borderRadius:8,padding:"8px 6px",textAlign:"center",border:`1px solid ${color}33`}}>
      <div style={{fontSize:5.5,color:"rgba(255,255,255,0.5)",letterSpacing:1,marginBottom:5}}>{label}</div>
      <div style={{fontSize:small?7:11,color}}>{value}</div>
    </div>
  );
}

