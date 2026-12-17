let modInfo = {
	name: "Celestial Incremental",
	id: "celestial", // NEVER CHANGE THIS, IF YOU DO ALL SAVES WILL DIE
	author: "Icecreamdude",
	pointsName: "celestial points",
	modFiles: [
		"layers.js", "cutscene.js", "tree.js", "Overworld/ranks.js", "Overworld/factors.js",
		"Overworld/prestige.js", "Overworld/trees.js", "Overworld/grass.js", "Overworld/grasshop.js", "Overworld/mods.js",
		"Check Back/checkback.js", "portal.js", "Overworld/dice.js", "Check Back/evolution.js", "Overworld/rocketFuel.js",
		"Infinity/infinity.js", "Infinity/antimatterDimensions.js", "Infinity/infinityPoints.js", "Overworld/pests.js",
		"Infinity/tav.js", "Infinity/tavDomain.js", "Infinity/breakInfinity.js", "lore.js", "Infinity/otfMastery.js",
		"Infinity/infinityDimensions.js", "Infinity/cante.js", "Cantepocalypse/cantepocalypse.js", "Cantepocalypse/altRanks.js",
		"Cantepocalypse/perks.js", "Cantepocalypse/anonymity.js", "Cantepocalypse/repliTrees.js", "Cantepocalypse/repliGrass.js", "Cantepocalypse/grassSkip.js",
		"Cantepocalypse/oil.js", "Singularity/singularity.js", "Check Back/epicPets.js", "Overworld/pollinator.js", "factory.js",
		"Singularity/radiation.js", "Singularity/singularityDimensions.js", "Cantepocalypse/funify.js", "Singularity/coreScraps.js", "Hall of Celestials/celestialHall.js",
		"Misc/settings.js", "Misc/savebank.js", "Misc/changelog.js", "Misc/jukebox.js", "Misc/hotkeys.js", "Check Back/pet.js",
		"Singularity/starmetalAlloy.js", "DarkU1/darkU1.js", "DarkU1/lightExtractor.js", "DarkU1/darkRanks.js", "DarkU1/darkPrestige.js",
		"DarkU1/boosters.js", "DarkU1/vaporizer.js", "DarkU1/generators.js", "DarkU1/darkGrass.js", "DarkU1/normality.js",
		"Singularity/core.js", "Singularity/coreFragments.js", "DarkU1/funify2.js",
		"Singularity/starmetalEssence.js", "rockets.js", "AltU2/altUni2.js", "AltU2/stars.js", "AltU2/spacePets.js", "AltU2/starDimensions.js", "AltU2/planets.js", "AltU2/exploration.js", "AltU2/iridite.js", "AltU2/spaceship.js",
		"ShipBattle/shipBattle.js", "ShipBattle/shipBattleFunctions.js", "ShipBattle/shipBattleShips.js",
		"AltU2/spaceZone1.js", "AltU2/spaceZone2.js", "AltU2/iriditeZone.js", "AltU2/spaceZone3.js", "AltU2/evolutionField.js", "AltU2/spaceZone4.js", 
		"Hex/hex.js", "Hex/provenance.js", "Hex/refinement.js", "Hex/blessings.js", "Hex/curses.js",
		"Hex/purity.js", "Hex/power.js", "Hex/realms.js", "Hex/vex.js", "Hex/sacrifice.js",
		"Check Back/cookie.js", "Check Back/coinDust.js", "Check Back/buttonEnhancement.js", "Check Back/dailyOrbs.js", "Misc/achievements.js",
		"Hive/unih.js", "Hive/flower.js", "Hive/pollen.js", "Hive/nectar.js", "Hive/beebread.js", "Hive/twig.js",
		"Hive/honey.js", "Hive/wax.js", "Hive/aleph.js", "AltU2/spaceBuildings.js", "DarkU1/spaceEnergy.js",
		"mining.js", "DarkU1/punchcards.js", "cutsceneNew.js", "DarkU1/blood.js", "DarkU1/bloodZone1.js", "DarkU1/noxZone.js", "Zar/zar.js", "Zar/coinFlip.js",
 		"Zar/wheelOfFortune.js", "Check Back/singularityPet.js", "Zar/slotMachine.js", "Zar/checkBackShrine.js", "Zar/ascensionRitual.js", "Zar/cards.js", "Cantepocalypse/enhance.js",
		"Black Heart/blackHeart.js", "Black Heart/blackHeartFunctions.js", "Black Heart/characters.js", "Black Heart/skills.js", "Black Heart/depth1.js",
		"Black Heart/depth2.js", "Black Heart/depth3.js", "Black Heart/matosLair.js", "Black Heart/darkTemple.js", "Black Heart/bulletHell.js",
		"Black Heart/stagnantSynestia.js", "Black Heart/depth4.js", "Black Heart/alephsChamber.js", "Black Heart/laboratory.js", "DarkU1/grassJump.js",
		"Hive/nest.js", "Check Back/gwaTemple.js", "Zar/zarDungeon.js", "Black Heart/creation.js", "DarkU1/rerollPoints.js",
		"DarkAU1/aniciffo.js", "DarkAU1/timeRadiation.js", "DarkAU1/spaceRadiation.js", "DarkAU1/mindRadiation.js", "DarkAU1/heartRadiation.js",
		"DarkAU1/decay.js", "DarkAU1/hopeRadiation.js", "DarkAU1/rageRadiation.js", "DarkAU1/labyrinth.js", "DarkAU1/msb.js", "DarkAU1/msb2.js", "DarkAU1/msb3.js",
		"Check Back/diamondDust.js", "Check Back/treasureRoom.js", "Check Back/reclock.js", "Hall of Celestials/celestialHall2.js",

		"Singularity/lightRift.js",
		"Interspace/well.js", "Interspace/projects.js", "Interspace/prisms.js", "Interspace/blueshift.js", "Interspace/bumpy.js", "Interspace/cere.js", "Check Back/goobert.js",
		"DarkU1/timeCapsules.js", "Check Back/dragon.js",
		
		"Puzzle World/akash.js", "Puzzle World/elements.js", 
		"Puzzle World/Puzzle Fighting/puzzleFighting.js",

		"Ordinal/ordinal.js", "Ordinal/markup.js",

		"Hall of Celestials/multiverseMap.js",
	],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal(0), // Used for hard resets and new players
	offlineLimit: 0,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: 11401, // CHANGED TO NUMBER TO MAKE EASIER IN FUTURE (EX. 11403 = v1.14.3)
	name: "A Change of Space",
}

function miscCode() {
	if (player.startedGame == false && player.tab == "i") {
        player.startedGame = true
    }
}

function updateStyles() {
	// ===------   HIDE MENUS   ------=== //
	player.hideMenu = false
	if (player.tab == 'bigc') player.hideMenu = true
	if (player.tab == 'revc') player.hideMenu = true
	if (player.tab == 'c') player.hideMenu = true
	if (options.fullscreen) player.hideMenu = true

	// ===------   PREVENT UNWANTED FULLSCREENS   ------=== //
	if (options.fullscreen && player.tab != "bh" &&
	!(player.tab == "ir" && player.subtabs["ir"]["stuff"] == "Battle") &&
	!(player.tab == "bl" && player.subtabs["bl"]["stuff"] == "Battle") &&
	!(player.tab == "anl" && player.subtabs["anl"]["stuff"] == "Battle") &&
	!(player.tab == "cbs" && player.subtabs["cbs"]["stuff"] == "Battle")) {
		options.fullscreen = false
	}

	// ===------   CHANGE LAYER SIZE   ------=== //
	const LAYERHOLDER = document.getElementById('layerHolder')
	if (LAYERHOLDER) {
		if (!player.startedGame || player.hideMenu) {
			LAYERHOLDER.style.setProperty("top", "0px", "important")
			LAYERHOLDER.style.setProperty("left", "0px", "important")
			LAYERHOLDER.style.setProperty("width", "100%", "important")
			LAYERHOLDER.style.setProperty("min-width", "100%", "important")
			LAYERHOLDER.style.setProperty("height", "100%", "important")
		} else {
			if (window.innerWidth > 1250) {
				LAYERHOLDER.style.setProperty("top", "0px", "important")
				LAYERHOLDER.style.setProperty("left", "400px", "important")
				LAYERHOLDER.style.setProperty("width", "calc(100% - 400px)", "important")
				LAYERHOLDER.style.setProperty("min-width", "calc(100% - 400px)", "important")
				LAYERHOLDER.style.setProperty("height", "100%", "important")
			} else {
				LAYERHOLDER.style.setProperty("top", "calc(7% + 307px)", "important")
				LAYERHOLDER.style.setProperty("left", "0px", "important")
				LAYERHOLDER.style.setProperty("width", "100%", "important")
				LAYERHOLDER.style.setProperty("min-width", "100%", "important")
				LAYERHOLDER.style.setProperty("height", "calc(86% - 313px)", "important")
			}
		}
	}

	// ===------   PREVENT STYLING THE PARTICLE CONTAINER   ------=== //
	const particleCont = document.getElementById('particleHolder')
	if (particleCont && particleCont.hasAttribute('style')) {
		particleCont.removeAttribute('style');
	}

	// ===------   Universe Bar Horizontal Scrolling   ------=== //
	let scrollContainer = document.querySelector('.uniHolder')
	if (scrollContainer && !scrollContainer.dataset.wheelBound) {
		scrollContainer.dataset.wheelBound = "1"
		scrollContainer.addEventListener("wheel", (event) => {
    		scrollContainer.scrollLeft += event.deltaY; 
		}, {passive: true});
	}

	// ===------   LAYER BACKGROUND   ------=== //
	let layerBG = ""
	let layerBonus = ["", ""]

	// Find background color
	switch(player.tab) {
		case "c":
			if (player.c.cutscene1 || player.c.cutscene2 || player.c.cutscene13 || (player.c.currentCutscene == 35 && player.c.cutsceneIndex >= 24)) layerBG = "linear-gradient(-0deg, #000)"
			if (player.c.currentCutscene == 33 || player.c.currentCutscene == 34 || (player.c.currentCutscene == 35 && player.c.cutsceneIndex < 24)) layerBG = "linear-gradient(-180deg,rgb(114, 8, 4) 0%, rgb(114, 4, 85) 100%)"
			break;
		case "settings": case "jukebox": case "savebank": case "changelog": case "credits":
			if (!player.sma.inStarmetalChallenge && !options.themeDarken) {
				layerBG = "linear-gradient(90deg, #57636d, #2e3d49)"
			} else {
				layerBG = "linear-gradient(90deg, #1b242b, #12181d)"
			}
			break;
		case "achievements":
			if (!player.sma.inStarmetalChallenge && !options.themeDarken) {
				layerBG = "linear-gradient(45deg, #450054, #00307f)"
			} else {
				layerBG = "linear-gradient(90deg, #0d0010, #000919)"
			}
			break;
		case "po":
			layerBG = "linear-gradient(45deg, #450054, #00307f)"
			break;
		case "i":
			if (player.i.pylonBuilt && player.subtabs["i"]["stuff"] == "Pylon") {
				layerBG = "linear-gradient(90deg, #927550ff, #725442ff)"
			} else
			{
				layerBG = "linear-gradient(0deg, #161616)"
			}
			break;
		case "in":
			if (player.i.pylonBuilt && player.subtabs["in"]["stuff"] == "Pylon") {
				layerBG = "linear-gradient(0deg, #1FF8AF, #2162D2)"
			} else
			{
				layerBG = "linear-gradient(0deg, #001f18)"
			}
			break; 
	    case "za": case "cf": case "wof": case "sm": case "car": case "zd":
			layerBG = "linear-gradient(-180deg, #3b3b3bff 0%, #8d8d8dff 100%)"
			break;
		case "cbs":
			if (player.cbs.pylonBuilt && player.subtabs["cbs"]["stuff"] == "Pylon") {
				layerBG = "linear-gradient(90deg, #2a6378 0%, #09366e 100%)"
			} else
			{
				layerBG = "linear-gradient(-180deg, #31344eff 0%, #54538bff 100%)"
			}
			break;
		case "t":
			layerBG = "linear-gradient(0deg, #02172f)"
			break;
		case "g":
			layerBG = "linear-gradient(0deg, #042347)"
			break;
		case "gh":
			layerBG = "linear-gradient(0deg, #073b77)"
			break;
		case "hpr": case "m":
			layerBG = "linear-gradient(0deg, #000919)"
			break;
		case "hbl": case "pol":
			layerBG = "linear-gradient(0deg, #191300)"
			break;
		case "hcu":
			layerBG = "linear-gradient(0deg, #111515)"
			break;
		case "hpu":
			layerBG = "linear-gradient(0deg, #161511)"
			break;
		case "hpw": case "pe":
			layerBG = "linear-gradient(0deg, #200)"
			break;
		case "hve":
			layerBG = "linear-gradient(0deg, #101)"
			break;
		case "hrm":
			layerBG = "linear-gradient(90deg, #311100, #313000, #163100, #003105, #003121, #002C31, #001431, #000031, #300031)"
			break;
		case "hsa":
			layerBG = "linear-gradient(0deg, #aaab88)"
			break;
		case "bigc":
			layerBG = "linear-gradient(0deg, #b87c34)"
			break;
		case "in": case "ad": case "ip": case "ta": case "bi":
		case "om": case "id":
			layerBG = "linear-gradient(0deg, #001f18)"
			break;
		case "revc":
			layerBG = "linear-gradient(0deg, #31aeb0)"
			break;
		case "rc":
			layerBG = "radial-gradient(circle, #253a44, #0a0d11)"
			break;
		case "tad":
			if (player.subtabs["tad"]["Tabs"] == "Domain") layerBG = "linear-gradient(0deg, #b2d8d8)"
			if (player.subtabs["tad"]["Tabs"] == "Infinitum") layerBG = "linear-gradient(0deg, #c8c9fc)"
			if (player.subtabs["tad"]["Tabs"] == "Alternative Infinities") layerBG = "linear-gradient(0deg, #9dc7fe)"
			break;
		case "ca":
			layerBG = "linear-gradient(0deg, #2a3e66)"
			if (player.subtabs["ca"]['stuff'] == "Galaxy Dust") layerBG = "linear-gradient(0deg, #1f1e33)"
			if (player.subtabs["ca"]["stuff"] == "Trials" || player.subtabs["ca"]["stuff"] == "THE BARRIER") layerBG = "linear-gradient(0deg, #1f1e33)"
			break;
		case "cp": case "ar": case "pr": case "an": case "rt":
		case "rg": case "gs": case "oi": case "fu":
			if (inChallenge("fu", 11)) layerBG = "linear-gradient(0deg, #152a54 0%, white 800%)";
			else if (inChallenge("fu", 12)) layerBG = "linear-gradient(0deg, #2f2f5e 0%, white 800%)";
			else layerBG = "linear-gradient(0deg, #204080 0%, white 800%)";
			break;
		case "en":
			layerBG = "linear-gradient(0deg, #400c42 0%, white 800%)"
			break;
		case "en":
			layerBG = "#400c42"
			break;
		case "s":
			if (player.s.pylonBuilt && player.subtabs["s"]["stuff"] == "Pylon") {
				layerBG = "linear-gradient(120deg, #801757 0%, #D3173A 100%)"
			} else {
				if (player.matosLair.milestone[25] == 0) layerBG = "linear-gradient(0deg, #260300)"
				if (player.matosLair.milestone[25] > 0) layerBG = "linear-gradient(-180deg, #540818 0%, #3a0202 100%)"
			}
			break;
		case "co": case "ra": case "sd": case "cs":
		case "cof": case "nvs": case "lightRift":
			if (player.matosLair.milestone[25] == 0) layerBG = "linear-gradient(0deg, #260300)"
			if (player.matosLair.milestone[25] > 0) layerBG = "linear-gradient(-180deg, #540818 0%, #3a0202 100%)"
			if (player.tab == "co" && player.matosLair.milestone[25] > 0) layerBG = "linear-gradient(-180deg,rgb(0, 0, 0) 0%, rgb(15, 15, 15) 100%)"
			break;
		case "sma": case "sme":
			layerBG = "linear-gradient(120deg, #73752b 0%, #5f4d19 25%, #75303b 50%, #6a3075, 75%, #306775 100%)"
			if (player.tab == "sme" && player.subtabs["sme"]["stuff"] == "Starmetal Studies") layerBG = "linear-gradient(120deg, #393a15 0%, #2f260c 25%, #3a181d 50%, #35183a, 75%, #18333a 100%)"
			break;
		case "bh":
			switch (player.bh.currentStage) {
				case "darkTemple":
					layerBG = "radial-gradient(#000, #113)"
					break;
				case "depth1":
					layerBG = "black"
					if (player.bh.combo.lt(0)) layerBG = "radial-gradient(#00000066, #22226666), #000000"
					break;
				case "depth2":
					layerBG = "linear-gradient(-180deg, #720455 0%, #250121 100%)"
					if (player.bh.combo.lt(0)) layerBG = "radial-gradient(#00000066, #22226666), linear-gradient(-180deg, #720455 0%, #250121 100%)"
					break;
				case "depth3":
					layerBG = "linear-gradient(-180deg, #720804 0%, #720455 100%)"
					if (player.bh.combo.lt(0)) layerBG = "radial-gradient(#00000066, #22226666), linear-gradient(-180deg, #720804 0%, #720455 100%)"
					break;
				case "matosLair":
					layerBG = "linear-gradient(-180deg, #96221d 0%, #720804 100%)"
					break;
				case "stagnantSynestia":
					layerBG = "linear-gradient(-90deg, #124, #081122)"
					if (player.bh.combo.lt(0)) layerBG = "radial-gradient(#00000066, #22226666), linear-gradient(-90deg, #124, #081122)"
					break;
				case "depth4":
					layerBG = "linear-gradient(-180deg, #980098 0%, #590059 100%)"
					if (player.bh.combo.lt(0)) layerBG = "radial-gradient(#00000066, #22226666), linear-gradient(-180deg, #980098 0%, #590059 100%)"
					break;
				case "alephsChamber":
					layerBG = "linear-gradient(-180deg, #8C4670 0%, #7F007F 100%)"
					break;
				case "laboratory":
					layerBG = "linear-gradient(-180deg, #3a4625 0%, #172312 100%)"
					break;
			    case "zarDungeon":
					layerBG = "linear-gradient(0deg, rgb(187, 187, 187) 0%, rgba(83,83,83,1) 100%)"
					break;
				case "roomA":
					layerBG = "linear-gradient(180deg, #10220c 0%, #1f240f 100%)"
					break;
				case "roomB":
					layerBG = "linear-gradient(160deg, #102b0b 0%, #2b3311 100%)"
					break;
				case "roomC":
					layerBG = "linear-gradient(160deg, #1d2b0b 0%, #22331d 100%)"
					break;
				case "roomTemple":
					layerBG = "radial-gradient(#113, black)"
					break;
				case "roomD":
					layerBG = "linear-gradient(90deg, #0c2218 0%, #0b1f0e 100%)"
					break;
				case "roomE":
					layerBG = "linear-gradient(120deg, #0c2122 0%, #0b1f16 100%)"
					break;
				case "roomF":
					layerBG = "linear-gradient(135deg, #0e252b 0%, #12312b 100%)"
					break;
				case "roomG":
					layerBG = "linear-gradient(115deg, #051425 0%, #123128 100%)"
					break; //linear-gradient(45deg, #1a265f 0%, #153242 100%)
				case "roomH":
					layerBG = "linear-gradient(45deg, #0d132e 0%, #0b1a22 100%)"
					break; 
				case "roomBoss": 
					if (player.bh.celestialite.id != "noxBoss") layerBG = "linear-gradient(35deg, #083019 0%, #182730 100%)"
					if (player.bh.celestialite.id == "noxBoss") layerBG = "linear-gradient(15deg, #410f2aff 0%, #4f1818 50%, #290303ff 100%)"
					break;
				default: 
					layerBG = "linear-gradient(0deg, black)"
					break;
			}
			break;
		case "du": case "le": case "dr": case "dp": case "dg":
		case "dgr": case "dn": case "db": case "dv": case "ds": case "pu": case "rp":
			layerBG = "linear-gradient(0deg, #000)"
			break;
		case "ani": case "tr": case "sr": case "mr": case "hr": case "hor": case "rar": case "anl":
			if (player.sma.inStarmetalChallenge) layerBG = "url(resources/ad1bg.png)"
			if (!player.sma.inStarmetalChallenge && player.tab == "hor") layerBG = "#454726"
			if (!player.sma.inStarmetalChallenge && player.tab == "rar") layerBG = "#520c61"
			break;
		case "dec":
			layerBG = "url(resources/ad1bg2.png)"
			break;
		case "ch": case "mm": case "ch2":
			layerBG = "linear-gradient(90deg, #260b36, #0920b5)"
			break;
		case "ro": case "mi":
			layerBG = "radial-gradient(circle, #1d1738, #1e0d61)"
			break;
		case "au2":
			layerBG = "linear-gradient(0deg, #151230)"
			break;
		case "bee": case "fl": case "bpl": case "ne": case "bb":
		case "ho": case "wa":
			layerBG = "linear-gradient(0deg, #2a1c00)"
			break;
		case "al":
			layerBG = "linear-gradient(0deg, #1f001f)"
			break;
		case "wel":
			layerBG = "linear-gradient(0deg, #1f4040 0%, #0f1f1f 100%)"
			break;
		case "prj":
			if (player.subtabs["prj"]["stuff"] == "Pylon") {
				layerBG = "linear-gradient(120deg, #595A5C 0%, #9c9c9c 100%)"
			} else {
				layerBG = "linear-gradient(0deg, #2e152e 0%, #1f0e1f 100%)"
			}
			break;
		case "pri":
			layerBG = "linear-gradient(0deg, #203040 0%, #0f171f 100%)"
			break;
		case "blu":
			layerBG = "linear-gradient(0deg, #282040 0%, #130f1f 100%)"
			break;
		case "bum":
			layerBG = "linear-gradient(0deg, #dfffdf -700%, #180b18 100%)"
			break;
		case "cer":
			layerBG = "linear-gradient(0deg, #402030 0%, #1f0812 100%)"
			break;
		case "cer":
			layerBG = "linear-gradient(0deg, #402030 0%, #1f0812 100%)"
			break;
		case "n":
			if (player.subtabs["n"]["Tabs"] == "Pylon") {
				layerBG = "linear-gradient(90deg, #458c46, #005410)"
			} else {
				layerBG = "linear-gradient(to right, #443812, #432236)"
			}
			break;
		case "tw":
			layerBG = "linear-gradient(0deg, #021507)"
			break;
		case "cb":
			layerBG = "linear-gradient(0deg, #021924)"
			break;
	    case "bl":
			layerBG = "linear-gradient(0deg, #130000ff)"
			break;
		case "ak": 
			layerBG = "linear-gradient(135deg, #000000ff 0%, #200010ff 50%, #000000ff 100%)"
			break;
		case "el":
			layerBG = "linear-gradient(0deg, #181020)"
			break;
		case "pf":
			layerBG = "linear-gradient(135deg, #202020ff 0%, #000000ff 50%, #202020ff 100%)"
			break;
		case "ev0":
			layerBG = "linear-gradient(-45deg, #655421, #fad25a)"
			break;
		case "ev1":
			layerBG = "linear-gradient(0deg, #3f1500, #722600, #3f1500)"
			break;
		case "ev2":
			layerBG = "url(resources/gdbg.jpg)"
			break;
		case "ev8":
			layerBG = "linear-gradient(0deg, #252525)"
			break;
		case "ev15":
			layerBG = "linear-gradient(-45deg, #206060, #40c0c0)"
			break;
		case "ev16":
			layerBG = "linear-gradient(0deg, #200020, #400040)"
			break;
		case "ep0": case "ep1": case "ep2": case "sp": case "ep3":
			layerBG = "linear-gradient(0deg, #7d3f98)"
			break;
		case "leg":
			layerBG = "linear-gradient(0deg, #eed200)"
			break;
		case "gwaTemple":
			layerBG = "#676742"
			break
		default:
			layerBG = "linear-gradient(0deg, var(--layerBackground))"
			break;
	}

	// Set background info
	document.body.style.setProperty('--background', layerBG)

	// FANCY BACKGROUNDS (THAT SUCK TO MAKE)
	if (player.tab === "au2" || player.tab === "ir" || player.tab === "st" || player.tab === "spet" || player.tab === "sdim" || player.tab === "sb" || player.tab === "se" || player.tab === "pl" || player.tab === "sa" || player.tab === "sh" || ((player.c.currentCutscene == 30 || player.c.currentCutscene == 31 || player.c.currentCutscene == 32) && player.tab == "c")) {
	    //if (options.performanceMode) {
			// Add the galaxy background if it doesn't already exist
    		if (!document.getElementById("galaxy-background")) {
	    	    const galaxyBackground = document.createElement("div");
        		galaxyBackground.id = "galaxy-background";
    		    galaxyBackground.style.position = "fixed";
	    	    galaxyBackground.style.top = "0";
        		galaxyBackground.style.left = "0";
    		    galaxyBackground.style.width = "100%";
	    	    galaxyBackground.style.height = "100%";
        		galaxyBackground.style.overflow = "hidden";
    		    galaxyBackground.style.zIndex = "-2003"; // Ensure it stays in the background
	    	    galaxyBackground.style.background = "radial-gradient(circle, #151230, #000000)"; // Galaxy gradient
        		document.body.appendChild(galaxyBackground);

    		    // Add stars
	    	    for (let i = 0; i < 200; i++) {
        	    	const star = document.createElement("div");
        		    star.style.position = "absolute";
    		        star.style.width = `${Math.random() * 2 + 1}px`; // Random size between 1px and 3px
	    	        star.style.height = star.style.width; // Ensure the height matches the width
        	    	star.style.backgroundColor = "white"; // Plain white color
        		    star.style.borderRadius = "50%"; // Make it circular
    		        star.style.top = `${Math.random() * 100}vh`; // Random vertical position
	    	        star.style.left = `${Math.random() * 100}vw`; // Random horizontal position
	    	        galaxyBackground.appendChild(star);
	    	    }
	    	}
		/*} else {
			if (!document.getElementById("fancy-galaxy-background")) {
				const fancyGalaxyBackground = document.createElement("canvas");
				fancyGalaxyBackground.id = "fancy-galaxy-background";
				fancyGalaxyBackground.transitionDuration = "0s";
				fancyGalaxyBackground.style.filter = "blur(3px)";
				fancyGalaxyBackground.style.position = "fixed";
				fancyGalaxyBackground.style.top = "0";
				fancyGalaxyBackground.style.left = "0";
				fancyGalaxyBackground.style.width = "100%";
				fancyGalaxyBackground.style.height = "100%";
				fancyGalaxyBackground.style.overflow = "hidden";
				fancyGalaxyBackground.style.zIndex = "-2003"; // Ensure it stays in the background
	    	    fancyGalaxyBackground.style.backgroundImage = "url(resources/ui/spaceBattle/spaceZone1.png)"; // Galaxy gradient
				fancyGalaxyBackground.initialized = false
				document.body.appendChild(fancyGalaxyBackground);
			} else {
				const fancyGalaxyBackground = document.getElementById("fancy-galaxy-background");
				const rect = fancyGalaxyBackground.getBoundingClientRect()
				const ctx = fancyGalaxyBackground.getContext('2d')
				fancyGalaxyBackground.width = window.innerWidth;
				fancyGalaxyBackground.height = window.innerHeight;
				fancyGalaxyBackground.style.backgroundPosition = "0 " + ((Date.now() / 16) % 3200) + "px";
				fancyGalaxyBackground.style.transitionDuration = "0s";

				ctx.clearRect(0, 0, 800, 800)
				ctx.save()
				ctx.globalAlpha = Math.abs(Math.sin((Date.now() / 10000) % (Math.PI * 2)))
				ctx.translate(0, (Date.now() / 16) % 3200)
				let img = new Image()
				img.src = "resources/ui/spaceBattle/spaceZone1.png"
				ctx.fillStyle = ctx.createPattern(img, "repeat");
				ctx.fillRect(0, -(Date.now() / 16) % 3200, fancyGalaxyBackground.width, fancyGalaxyBackground.height);
				ctx.globalCompositeOperation = 'lighter'
				ctx.fillRect(0, -(Date.now() / 16) % 3200, fancyGalaxyBackground.width, fancyGalaxyBackground.height);
			
		}}*/
	} else {
	    // Remove the galaxy background if the tab is not "au2"
	    const galaxyBackground = document.getElementById("galaxy-background");
	    if (galaxyBackground) {
	        galaxyBackground.remove();
	    }
	    const fancyGalaxyBackground = document.getElementById("fancy-galaxy-background");
	    if (fancyGalaxyBackground) {
	        fancyGalaxyBackground.remove();
	    }
	}/*
	if (player.tab === "bl") {
	    if (options.performanceMode) {
		} else {
			if (!document.getElementById("fancy-blood-background")) {
				const fancyBloodBackground = document.createElement("canvas");
				fancyBloodBackground.id = "fancy-blood-background";
				fancyBloodBackground.transitionDuration = "0s";
				fancyBloodBackground.style.filter = "blur(6px) brightness(50%)";
				fancyBloodBackground.style.position = "fixed";
				fancyBloodBackground.style.top = "0";
				fancyBloodBackground.style.left = "0";
				fancyBloodBackground.style.width = "100%";
				fancyBloodBackground.style.height = "100%";
				fancyBloodBackground.style.overflow = "hidden";
				fancyBloodBackground.style.zIndex = "-2003"; // Ensure it stays in the background
	    	    fancyBloodBackground.style.backgroundImage = "url(resources/ui/spaceBattle/bloodZone1.png)"; // Galaxy gradient
				fancyBloodBackground.initialized = false
				document.body.appendChild(fancyBloodBackground);
			} else {
				const fancyBloodBackground = document.getElementById("fancy-blood-background");
				const rect = fancyBloodBackground.getBoundingClientRect()
				const ctx = fancyBloodBackground.getContext('2d')
				fancyBloodBackground.width = window.innerWidth;
				fancyBloodBackground.height = window.innerHeight;
				fancyBloodBackground.style.backgroundPosition = "0 " + ((Date.now() / 16) % 3200) + "px";
				fancyBloodBackground.style.transitionDuration = "0s";

				ctx.clearRect(0, 0, 800, 800)
				ctx.save()
				ctx.globalAlpha = Math.abs(Math.sin((Date.now() / 10000) % (Math.PI * 2)))
				ctx.translate(0, (Date.now() / 16) % 3200)
				let img = new Image()
				img.src = "resources/ui/spaceBattle/bloodZone1.png"
				ctx.fillStyle = ctx.createPattern(img, "repeat");
				ctx.fillRect(0, -(Date.now() / 16) % 3200, fancyBloodBackground.width, fancyBloodBackground.height);
				ctx.globalCompositeOperation = 'multiply'
				ctx.fillRect(0, -(Date.now() / 16) % 3200, fancyBloodBackground.width, fancyBloodBackground.height);
			}
		}
	} else {
	    // Remove the galaxy background if the tab is not "au2"
	    const fancyBloodBackground = document.getElementById("fancy-blood-background");
	    if (fancyBloodBackground) {
	        fancyBloodBackground.remove();
	    }
	}*/
	if (!options.performanceMode && (player.tab === "cp" || player.tab === "ar" || player.tab === "an" || player.tab === "pr" || player.tab === "rt" || player.tab === "rg" || player.tab === "gs" || player.tab === "fu" || player.tab === "oi" || player.tab === "en")) {
	    // Add the rain background if it doesn't already exist
    	if (!document.getElementById("rain-background")) {
	        const rainBackground = document.createElement("canvas");
        	rainBackground.id = "rain-background";
        	rainBackground.transitionDuration = "0s";
    	    rainBackground.style.position = "fixed";
	        rainBackground.style.top = "0";
        	rainBackground.style.left = "0";
    	    rainBackground.style.width = "100%";
	        rainBackground.style.height = "100%";
        	rainBackground.style.overflow = "hidden";
    	    rainBackground.style.zIndex = "-2003"; // Ensure it stays in the background
			rainBackground.droplets = []
			rainBackground.initialized = false
        	document.body.appendChild(rainBackground);
	    } else {
			const rainBackground = document.getElementById("rain-background");
			const rect = rainBackground.getBoundingClientRect()
			const ctx = rainBackground.getContext('2d')
    	    rainBackground.width = window.innerWidth;
	        rainBackground.height = window.innerHeight;

			ctx.clearRect(0, 0, 800, 800)
			ctx.strokeStyle = "#ffffff0f"
			ctx.lineWidth = 4
			ctx.lineJoin = "round"
			ctx.save()
    	    // Add droplets
			while (rainBackground.droplets.length < 256) {
				let randomSize = Math.random() * 4 + 2
				let pos = Math.random()
				let randomX, randomY
				if (pos < 0.2) {
					randomX = rainBackground.initialized ? (randomSize * -16) / rainBackground.width : Math.random()
					randomY = Math.random() + (randomSize * -64) / rainBackground.height
				} else {
					randomX = Math.random() + (randomSize * -16) / rainBackground.width
					randomY = rainBackground.initialized ? (randomSize * -64) / rainBackground.height : Math.random()
				}
				rainBackground.droplets.push({
					x: randomX,
					y: randomY,
					size: randomSize,
				})
			}
			rainBackground.initialized = true
	        for (let i = Math.min(window.innerWidth * window.innerHeight / 100, 256) - 1; i >= 0; i--) {
				let droplet = rainBackground.droplets[i]
				ctx.lineWidth = droplet.size
				let g = ctx.createLinearGradient(droplet.x * rainBackground.width, droplet.y * rainBackground.height, droplet.x * rainBackground.width + (16 * droplet.size), droplet.y * rainBackground.height + 64 * droplet.size)
				g.addColorStop(0, "rgb(255,255,255,0)")
				g.addColorStop(1, "rgb(255,255,255," + (droplet.size/96) + ")")
				ctx.strokeStyle = g
				//ctx.strokeStyle = "rgb(255,255,255," + (droplet.size/96) + ")"
				ctx.beginPath()
            	ctx.moveTo(droplet.x * rainBackground.width, droplet.y * rainBackground.height)
            	ctx.lineTo(droplet.x * rainBackground.width + (16 * droplet.size), droplet.y * rainBackground.height + 64 * droplet.size)
				ctx.closePath()
				ctx.stroke()
				ctx.restore()
				droplet.x += (droplet.size * 4) / rainBackground.width
				droplet.y += (droplet.size * 16) / rainBackground.height
				if (droplet.x > 1 || droplet.y > 1) rainBackground.droplets.splice(rainBackground.droplets.indexOf(droplet), 1);
	        }
		}
	} else {
	    // Remove the rain background if the tab is not "au1"
	    const rainBackground = document.getElementById("rain-background");
	    if (rainBackground) {
	        rainBackground.remove();
	    }
	}

	if (!options.performanceMode && (player.tab === "wel" || player.tab === "prj" || player.tab === "pri" || player.tab === "blu" || player.tab === "bum" || player.tab === "cer" || player.tab === "lightRift")
    	) {
		let t = Date.now()
    	t = ((t % 1000) / 1000) * 32
		// Add the dotted background if it doesn't already exist
    	if (!document.getElementById("dotted-background")) {
	        const dottedBackground = document.createElement("div");
        	dottedBackground.id = "dotted-background";
        	dottedBackground.className = "instant";
    	    dottedBackground.style.position = "fixed";
	        dottedBackground.style.top = "0";
        	dottedBackground.style.left = "0";
    	    dottedBackground.style.width = "100%";
	        dottedBackground.style.height = "100%";
        	dottedBackground.style.overflow = "hidden";
    	    dottedBackground.style.zIndex = "-2003"; // Ensure it stays in the background
        	document.body.appendChild(dottedBackground);
    	    
        	dottedBackground.style.overflow = "hidden";
			dottedBackground.style.backgroundSize = "32px 32px";
			dottedBackground.style.backgroundPosition = `${t}px ${t}px`;
	    }
		const el = document.getElementById("dotted-background");
		if ((player.tab === "prj" && player.subtabs["prj"]["stuff"] == "Pylon") || player.tab === "bum" || player.tab === "cer") {
			el.style.backgroundImage = "url(resources/ui/dotted_background_light.png)";
		} else {
			el.style.backgroundImage = "url(resources/ui/dotted_background.png)";
		}
		el.style.backgroundPosition = `${t}px ${t}px`;
	} else {
	    // Remove the dotted background if the tab is not in interspace
	    const dottedBackground = document.getElementById("dotted-background");
	    if (dottedBackground) {
	        dottedBackground.remove();
	    }
	}
	if (!options.performanceMode && (player.tab === "wel" || player.tab === "cer")) {
    	let t = Date.now()
    	t = ((t % 60000) / 60000) * 25
		// Add the light ray background if it doesn't already exist
    	if (!document.getElementById("lightRay-background")) {
	        const lightRayBackground = document.createElement("div");
        	lightRayBackground.id = "lightRay-background";
        	lightRayBackground.className = "instant";
    	    lightRayBackground.style.position = "fixed";
	        lightRayBackground.style.top = "0";
        	lightRayBackground.style.left = "0";
    	    lightRayBackground.style.width = "100%";
	        lightRayBackground.style.height = "100%";
        	lightRayBackground.style.overflow = "hidden";
    	    lightRayBackground.style.zIndex = "-2003"; // Ensure it stays in the background
        	document.body.appendChild(lightRayBackground);
    	    
        	lightRayBackground.style.overflow = "hidden";
	    }
		const el = document.getElementById("lightRay-background");
		let pos = window.innerWidth > 1250 ? "calc(50% + 200px) 100%" : "50% calc(93% - 6px)"
		let color = "#ffffff"
		switch (player.tab) {
			case "wel": {
				color = "#4d9973"
			break; }
			case "cer": {
				color = "#ff80c0"
			break; }
			case "default": {
				color = "#ffffff"
			break; }
		}
		el.style.background = "conic-gradient(at " + pos + ", " +
		color + "0f " + (t - 37.5) + "%, " + color + "0f " + (t - 25) + "%," +
		"#0000 " + (t - 25) + "%, #0000 " + (t - 12.5) + "%," +
		color + "0f " + (t - 12.5) + "%, " + color + "0f " + t + "%," +
		"#0000 " + t + "%, #0000 " + (t + 12.5) + "%," +
		color + "0f " + (t + 12.5) + "%, " + color + "0f " + (t + 25) + "%," +
		"#0000 " + (t + 25) + "%, #0000 " + (t + 37.5) + "%," +
		color + "0f " + (t + 37.5) + "%, " + color + "0f " + (t + 50) + "%," +
		"#0000 " + (t + 50) + "%, #0000 " + (t + 62.5) + "%," +
		color + "0f " + (t + 62.5) + "%, " + color + "0f " + (t + 75) + "%," +
		"#0000 " + (t + 75) + "%, #0000 " + (t + 87.5) + "%," +
		color + "0f " + (t + 87.5) + "%, " + color + "0f " + (t + 100) + "%," +
		"#0000 " + (t + 100) + "%)"
	} else {
	    // Remove the light ray background if the tab is not in the well
	    const lightRayBackground = document.getElementById("lightRay-background");
	    if (lightRayBackground) {
	        lightRayBackground.remove();
	    }
	}
	if (player.tab === "bh" && player.bh.fadeBackground < 4) {
	    var fadeBackground = document.getElementById("fade-background");
	    if (fadeBackground) {
	        fadeBackground.remove();
	    }
	    fadeBackground = document.createElement("div");
        fadeBackground.id = "fade-background";
    	fadeBackground.style.position = "fixed";
	    fadeBackground.style.top = "0";
        fadeBackground.style.left = "0";
    	fadeBackground.style.width = "100%";
	    fadeBackground.style.height = "100%";
        fadeBackground.style.overflow = "hidden";
    	fadeBackground.style.zIndex = "-2003"; // Ensure it stays in the background
		if (player.bh.fadeBackground < 0.25) {
	    	fadeBackground.style.background = "rgba(0, 0, 0, " + (4 * player.bh.fadeBackground) + ")"; // Fade gradient in
		} else if (player.bh.fadeBackground < 3.75) {
	    	fadeBackground.style.background = "rgba(0, 0, 0, 1)"; // solid black
		} else {
	    	fadeBackground.style.background = "rgba(0, 0, 0, " + (16 - (4 * player.bh.fadeBackground)) + ")"; // Fade gradient out
		}
        document.body.appendChild(fadeBackground);
    // Add the fade background if it doesn't already exist
	} else {
	    const fadeBackground = document.getElementById("fade-background");
	    if (fadeBackground) {
	        fadeBackground.remove();
	    }
	}


	if (!options.performanceMode && player.tab == "bh" && (player.bh.currentStage == "depth3" || player.bh.currentStage == "matosLair" || player.bh.currentStage == "roomBoss") && (player.subtabs["bh"]["stuff"] == "battle" || player.subtabs["bh"]["stuff"] == "bullet")) {
	    if (!document.getElementById("embers-background")) {
    	    // Create embers background container
	        const embersBg = document.createElement("div");
        	embersBg.id = "embers-background";
    	    embersBg.style.position = "fixed";
	        embersBg.style.top = "0";
        	embersBg.style.left = "0";
    	    embersBg.style.width = "100vw";
	        embersBg.style.height = "100vh";
        	embersBg.style.pointerEvents = "none";
    	    embersBg.style.zIndex = "-2002";
	        embersBg.style.overflow = "hidden";
        	document.body.appendChild(embersBg);

    	    // Add floating embers throughout the screen
	        for (let i = 0; i < 100; i++) {
            	const ember = document.createElement("div");
        	    ember.className = "ember-float";
    	        ember.style.position = "absolute";
	            ember.style.left = `${Math.random() * 100}vw`;
            	ember.style.top = `${Math.random() * 100}vh`;
        	    const size = Math.random() * 8 + 4;
    	        ember.style.width = `${size}px`;
	            ember.style.height = `${size}px`;
            	ember.style.background = "radial-gradient(circle, #fff7b1 0%, #ffec8b 60%, #ff9800 100%)";
				if (player.bh.currentStage == "roomBoss") ember.style.background = "radial-gradient(circle, #b1d0ff 0%, #b2ffff 60%, #00fff2 100%)";
        	    ember.style.borderRadius = "50%";
    	        ember.style.opacity = Math.random() * 0.4 + 0.4;
	            ember.style.filter = "blur(1.5px)";
            	ember.style.pointerEvents = "none";
        	    ember.style.zIndex = "1";
    	        // Animate embers floating in random directions
	            const duration = 6 + Math.random() * 6;
            	const xMove = (Math.random() - 0.5) * 60;
            	const yMove = -60 - Math.random() * 60;
            	ember.animate([
        	        { transform: "translate(0,0)", opacity: ember.style.opacity },
    	            { transform: `translate(${xMove}px, ${yMove}vh)`, opacity: 0.1 }
	            ], {
            	    duration: duration * 1000,
        	        iterations: Infinity,
    	            delay: Math.random() * 4 * 1000
	            });
            	embersBg.appendChild(ember);
        	}
    	}
	} else {
    	// Remove embers background if not in depth 3
    	const embersBg = document.getElementById("embers-background");
    	if (embersBg) embersBg.remove();
	}
	if (player.tab == "bh" && player.bh.currentStage == "laboratory" && player.subtabs["bh"]["stuff"] == "battle") {
		let lay = document.getElementById("layerHolder");
		if (lay) lay.style.filter = "brightness(90%)"
	} else {
		let lay = document.getElementById("layerHolder");
		if (lay) lay.style.filter = "brightness(100%)"
	}
	
	// Solar Eclipse Effect (moving sun/moon)
	if (!options.performanceMode && player.sma.inStarmetalChallenge && player.pet.legPetTimers[0].active && player.musuniverse == "D1") {
	    if (!document.getElementById("solar-eclipse-bg")) {
    	    // Create the eclipse overlay
	        const eclipse = document.createElement("div");
        	eclipse.id = "solar-eclipse-bg";
    	    eclipse.style.position = "fixed";
	        eclipse.style.top = "0";
        	eclipse.style.left = "0";
    	    eclipse.style.width = "100vw";
	        eclipse.style.height = "100vh";
        	eclipse.style.zIndex = "-2001";
    	    eclipse.style.pointerEvents = "none";
	        eclipse.style.background = "radial-gradient(circle at 50% 40%, #222 0%, #111 40%, #000 70%, #000c 100%)";
        	eclipse.style.transition = "opacity 1s";
    	    document.body.appendChild(eclipse);

	        // Add the sun/moon eclipse (moving)
        	const sun = document.createElement("div");
    	    sun.id = "eclipse-sun";
	        sun.style.position = "absolute";
        	sun.style.width = "300px";
    	    sun.style.height = "300px";
	        sun.style.borderRadius = "50%";
			sun.style.background = "radial-gradient(circle, #ffe066 0%, #ffb700 60%, #222 100%)";
    	    sun.style.boxShadow = "0 0 120px 60px #ffe06655";
	        eclipse.appendChild(sun);

        	const moon = document.createElement("div");
    	    moon.id = "eclipse-moon";
	        moon.style.position = "absolute";
    	    moon.style.width = "260px";
        	moon.style.height = "260px";
	        moon.style.borderRadius = "50%";
        	moon.style.background = "#111";
    	    moon.style.boxShadow = "0 0 60px 30px #000a";
	        eclipse.appendChild(moon);

        	// Corona effect
    	    const corona = document.createElement("div");
	        corona.id = "eclipse-corona";
        	corona.style.position = "absolute";
    	    corona.style.width = "400px";
	        corona.style.height = "400px";
        	corona.style.borderRadius = "50%";
    	    corona.style.background = "radial-gradient(circle, #fff2 0%, #fff0 80%)";
	        corona.style.pointerEvents = "none";
        	eclipse.appendChild(corona);
    	}

    	// Animate the sun/moon position in an arc
    	const now = Date.now() / 1000;
	    const angle = (now % 60) / 60 * 2 * Math.PI; // 1 full orbit every 60 seconds
    	const centerX = window.innerWidth / 2;
	    const centerY = window.innerHeight * 0.4;
    	const radius = Math.min(window.innerWidth, window.innerHeight) * 0.25;

    	const sunX = centerX + Math.cos(angle) * radius;
    	const sunY = centerY + Math.sin(angle) * radius * 0.5;

    	// Move sun, moon, and corona together
    	["eclipse-sun", "eclipse-moon", "eclipse-corona"].forEach((id, i) => {
	        const el = document.getElementById(id);
        	if (el) {
    	        el.style.left = `${sunX}px`;
	            el.style.top = `${sunY}px`;
            	el.style.transform = "translate(-50%, -50%)";
        	}
    	});
	} else {
    	// Remove the eclipse overlay if not in challenge
	    const eclipse = document.getElementById("solar-eclipse-bg");
    	if (eclipse) eclipse.remove();
	}

	if (player.musuniverse == "DS" && hasUpgrade("za", 16) && false) { //keep false for now
		if (!document.getElementById("fireworks-bg")) {
			const fwBg = document.createElement("div");
			fwBg.id = "fireworks-bg";
			fwBg.style.position = "fixed";
			fwBg.style.top = "0";
			fwBg.style.left = "0";
			fwBg.style.width = "100%";
			fwBg.style.height = "100%";
			fwBg.style.pointerEvents = "none";
			fwBg.style.zIndex = "9999";
			document.body.appendChild(fwBg);
			const canvas = document.createElement("canvas");
			canvas.id = "fireworks-canvas";
			canvas.style.width = "100%";
			canvas.style.height = "100%";
			canvas.style.display = "block";
			fwBg.appendChild(canvas);
			const ctx = canvas.getContext("2d");
			function _fwResize(){
				canvas.width = innerWidth;
				canvas.height = innerHeight;
			}
			_fwResize();
			window.addEventListener("resize", _fwResize);
			let rockets = [], particles = [];
			function randomColor(){
				const colors = ["#ff4d4d","#ffb84d","#ffff4d","#4dff88","#4dffff","#4d4dff","#b84dff"]
				return colors[Math.floor(Math.random()*colors.length)];
			}
			function createRocket(){
				rockets.push({
					x: Math.random()*canvas.width,
					y: canvas.height + 10,
					vx: (Math.random()-0.5)*3,
					vy: -(6 + Math.random()*3),
					color: randomColor(),
					age: 0
				});
			}
			function explode(x,y,color){
				const count = 30 + Math.floor(Math.random()*30);
				for (let i=0;i<count;i++){
					const speed = Math.random()*4 + 1;
					const angle = Math.random()*Math.PI*2;
					particles.push({
						x:x,y:y,
						vx: Math.cos(angle)*speed,
						vy: Math.sin(angle)*speed,
						life: 60 + Math.random()*30,
						age:0,
						color: color
					});
				}
			}
			function _fwFrame(){
				ctx.globalCompositeOperation = 'source-over';
				// Clear canvas each frame so fireworks appear over existing page background
				ctx.clearRect(0,0,canvas.width,canvas.height);
				for (let i=rockets.length-1;i>=0;i--){
					const r = rockets[i];
					r.x += r.vx; r.y += r.vy; r.vy += 0.08; r.age++;
					ctx.beginPath(); ctx.fillStyle = r.color; ctx.arc(r.x,r.y,2.5,0,Math.PI*2); ctx.fill();
					if (r.vy >= 0 || r.age > 120){ explode(r.x,r.y,r.color); rockets.splice(i,1); }
				}
				if (Math.random() < 0.02) createRocket();
				for (let i=particles.length-1;i>=0;i--){
					const p = particles[i];
					p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.vx *= 0.995; p.vy *= 0.995; p.age++;
					const t = 1 - p.age/p.life;
					ctx.globalCompositeOperation = 'lighter';
					ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x,p.y,Math.max(0.5,2.5*t),0,Math.PI*2); ctx.fill();
					if (p.age >= p.life) particles.splice(i,1);
				}
				window._fireworksAnimationId = requestAnimationFrame(_fwFrame);
			}
			_fwFrame();
			window._fireworksResize = _fwResize;
		}
	} else {
		const fw = document.getElementById("fireworks-bg");
		if (fw) {
			if (window._fireworksAnimationId) cancelAnimationFrame(window._fireworksAnimationId);
			window.removeEventListener("resize", window._fireworksResize);
			delete window._fireworksAnimationId;
			delete window._fireworksResize;
			fw.remove();
		}
	}
	if (player.tab == "mu" || player.tab == "od") {
		if (!document.getElementById("grid-bg")) {
	        const gridBackground = document.createElement("div");
        	gridBackground.id = "grid-bg";
    	    gridBackground.style.position = "fixed";
	        gridBackground.style.top = "0";
        	gridBackground.style.left = "0";
    	    gridBackground.style.width = "100%";
	        gridBackground.style.height = "100%";
        	gridBackground.style.overflow = "hidden";
    	    gridBackground.style.zIndex = "-2006"; // Ensure it stays in the background
	        gridBackground.style.background = "#061900"; // Background Color
			gridBackground.style.backgroundImage = "linear-gradient(#092600 2px, transparent 2px), linear-gradient(to right, #092600 2px, #061900 2px)";
			gridBackground.style.backgroundSize = "40px 40px";
        	document.body.appendChild(gridBackground);
	    }
	} else {
		const grid = document.getElementById("grid-bg");
    	if (grid) grid.remove();
	}

	// ===------   SIDE BACKGROUND   ------=== //
	let sideBG = ""

	// Find background color
	if (options.menuType != "Tab") {
		switch(player.universe) {
			case "U2": 
				sideBG = "#000f0c"
				break;
			case "UA":
				sideBG = "linear-gradient(180deg, #333, #222)"
				break;
			case "A1":
				sideBG = "#102143"
				break;
			case "U3":
				sideBG = "#130100"
				break;
			case "D1":
				sideBG = "black"
				break;
			case "A2":
				sideBG = "radial-gradient(circle, #151230, #000000)"
				break;
			case "UB":
				sideBG = "#150e00"
				break;
			case "CH":
            	sideBG = "#0b0129"
				break;
			case "UD":
				sideBG = "linear-gradient(135deg, #2e152e 0%, #384038 100%)"
				break;
			case "CB":
				sideBG = "#00111a"
				break;
			case "DS":
				sideBG = "radial-gradient(circle, #303030ff, #000000)"
				break;
			case "UZ":
				sideBG = "linear-gradient(135deg, #000000ff 0%, #200010ff 50%, #000000ff 100%)"
				break;	
			default:
				sideBG = "#0b0b0b"
				break;
		}
	} else {
		if (window.innerWidth > 1250) {
			sideBG = "linear-gradient(to right, var(--tabTitle) 103px, var(--regBorder) 103px, var(--regBorder) 106px, var(--layerBackground) 106px)"
		} else {
			sideBG = "linear-gradient(to bottom, var(--tabTitle) 80px, var(--regBorder) 80px, var(--regBorder) 83px, var(--layerBackground) 83px)"
		}
	}

	// Set background color
	if (document.getElementById('uniBG')) document.getElementById('uniBG').style.setProperty('background', sideBG)

	// ===------   MUSIC   ------=== //
	// Find music value
	switch(player.tab) {
		case "po":
			player.musuniverse = "PO"
			break;
		case "c": case "gt":
			player.musuniverse = "CS"
			break;
		case "h": case "hpr": case "hre": case "hbl": case "hcu":
		case "hpu": case "hpw": case "hrm": case "hve": case "hsa":
		case "tera":
			player.musuniverse = "UA"
			break;
		case "i": case "r": case "f": case "p": case "t":
		case "g": case "pe": case "pol": case "gh": case "rf":
		case "m": case "d": case "re": case "fa":
			player.musuniverse = "U1"
			break;
		case "in": case "ad": case "ip": case "id": case "tad":
		case "ta": case "bi": case "om": case "ga": case "ca":
		case "ro":
            player.musuniverse = "U2"
			break;
		case "cp": case "ar": case "pr": case "an": case "rt":
		case "rg": case "gs": case "oi": case "fu": case "en":
            player.musuniverse = "A1"
			break;
		case "s": case "co": case "ra": case "sd": case "cs":
		case "sma": case "bh": case "cof": case "sme": case "lightRift":
            player.musuniverse = "U3"
			break;
		case "du": case "le": case "dr": case "dp": case "dg": case "db": case "dt": case "dgj":
		case "dgr": case "dn": case "ds": case "dv": case "bl": case "rp": case "funify":
            player.musuniverse = "D1"
			break;
		case "ani": case "tr": case "sr": case "mr": case "hr": case "hor": case "rar": case "dec": case "anl":
            if (player.sma.inStarmetalChallenge) player.musuniverse = "AD1"
			if (!player.sma.inStarmetalChallenge && player.tab == "hor") player.musuniverse = "A1"
			if (!player.sma.inStarmetalChallenge && player.tab == "rar") player.musuniverse = "UB"
			break;
		case "ch": case "mm": case "ch2":
            player.musuniverse = "CH"
			break;
		case "au2": case "st": case "spet": case "sdim": case "pl": case "ir": case "se": case "sb": case "sa": case "sh":
			player.musuniverse = "A2"
			break;
		case "mi":
			player.musuniverse = "MI"
			break;
		case "bee": case "fl": case "bpl": case "ne": case "bb":
		case "ho": case "wa": case "al": case "n": case "tw":
			player.musuniverse = "UB"
			break;
		case "wel": case "pri": case "prj": case "blu": case "bum":
		case "cer": case "smn":
			player.musuniverse = "UD"
			break;
		case "cb": case "ev0": case "ev1": case "ev2": case "ev4":
		case "ev8": case "ev10": case "ep0": case "ep1":
		case "ep2": case "sp":
            player.musuniverse = "CB"
			break;
		case "od": case "mu":
            player.musuniverse = "OD"
			break;
		case "za": case "cf": case "wof": case "sm": case "cbs": case "car": case "zd":
            player.musuniverse = "DS"
			break;
	}

	// Play/Stop Music
	if (options.musicToggle) {
		if (options.jukeboxID != 'none') {
			playAndLoopAudio(layers.jukebox.songs[options.jukeboxID].file, options.musicVolume/10)
		} else {
			if (!cutsceneActive && !window.cinematicCutsceneActive) {
				switch(player.musuniverse) {
					case "PO":
						playAndLoopAudio("music/portal.mp3", options.musicVolume/10)
						break;
					case "UA":
						playAndLoopAudio("music/hex.mp3", options.musicVolume/10)
						break;
					case "U1":
						if (player.startedGame && player.ip.activeChallenge == null) playAndLoopAudio("music/universe1.mp3", options.musicVolume/10)
						if (player.ip.activeChallenge != null) playAndLoopAudio("music/ipChallenge.mp3", options.musicVolume/10)
						break;
					case "U2":
						if (player.tab != "tad") {
							playAndLoopAudio("music/universe2.mp3", options.musicVolume/10)
						} else {
							playAndLoopAudio("music/tavDomain.mp3", options.musicVolume/10)
						}
						break;
					case "A1":
						playAndLoopAudio("music/alt-uni1.mp3", options.musicVolume/10)
						break;
					case "U3":
						if (player.tab != "bh") {
        		        	if (player.matosLair.milestone[25] == 0) playAndLoopAudio("music/singularity.mp3", options.musicVolume/10);
		                	if (player.matosLair.milestone[25] > 0) playAndLoopAudio("music/singularity2.mp3", options.musicVolume/10);
            			} else {
							// Exceptions
							if (player.bh.currentStage == "matosLair" && player.bh.combo.eq(24)) {
								playAndLoopAudio("music/matosFight.mp3", options.musicVolume/10)
								break;
							}
							if (player.bh.currentStage == "alephsChamber" && player.bh.combo.eq(24)) {
								playAndLoopAudio("music/alephBattle.mp3", options.musicVolume/10)
								break;
							}
							if (player.bh.currentStage == "zarDungeon" && player.bh.combo.eq(29)) {
								playAndLoopAudio("music/zar.mp3", options.musicVolume/10)
								break;
							}
							if (player.bh.currentStage == "depth1" && player.bh.combo.lt(0)) {
								playAndLoopAudio("music/depth1Encore.mp3", options.musicVolume/10)
								break;
							}
							if (player.bh.currentStage == "roomBoss" && player.bh.celestialite.id == "noxBoss") {
								playAndLoopAudio("music/bloodBattle.mp3", options.musicVolume/10)
								break;
							}
							// Default Behavior
							if (BHS[player.bh.currentStage] && BHS[player.bh.currentStage].music) {
								playAndLoopAudio(BHS[player.bh.currentStage].music, options.musicVolume/10);
								break;
							} else {
								playAndLoopAudio("music/enteringBlackHeart.mp3", options.musicVolume/10);
								break;
							}
            			}
						break;
					case "D1":
						if (!player.pet.legPetTimers[0].active && !player.ir.inBattle) playAndLoopAudio("music/darkUni1.mp3", options.musicVolume/10)
						if (player.pet.legPetTimers[0].active && !player.ir.inBattle) playAndLoopAudio("music/eclipse.mp3", options.musicVolume/10)
						if (player.ir.inBattle && arena && !arena.bossActive) playAndLoopAudio("music/bloodBattle.mp3", options.musicVolume/10);
			    		if (player.ir.inBattle && arena && arena.bossActive) playAndLoopAudio("music/nox.mp3", options.musicVolume/10);
						break;
					case "AD1":
						if (!player.ir.inBattle) playAndLoopAudio("music/dau1.mp3", options.musicVolume/10)
						if (player.ir.inBattle && arena && !(arena.bossActive && (player.ir.battleStage == "roomBeta" || player.ir.battleStage == "roomGamma"))) playAndLoopAudio("music/msb.mp3", options.musicVolume/10);
						if (player.ir.inBattle && arena && arena.bossActive && player.ir.battleStage == "roomBeta") playAndLoopAudio("music/marcelClone.mp3", options.musicVolume/10)
						if (player.ir.inBattle && arena && arena.bossActive && player.ir.battleStage == "roomGamma") playAndLoopAudio("music/msbAniciffo.mp3", options.musicVolume/10)
					case "CH":
						if (player.tab == "ch" || player.tab == "mm") playAndLoopAudio("music/hallOfCelestials.mp3", options.musicVolume/10)
						//if (player.tab == "ch" && player.subtabs["ch"]["stuff"] != "???") playAndLoopAudio("music/aniciffoCutscene.mp3", options.musicVolume/10)
						break;
					case "A2":
						if (!player.ir.inBattle) playAndLoopAudio("music/space.mp3", options.musicVolume/10)
						if (player.ir.inBattle && arena && !(arena.bossActive && player.ir.battleStage == "iriditeZone")) playAndLoopAudio("music/spaceBattle.mp3", options.musicVolume/10)
						if (player.ir.inBattle && arena && arena.bossActive && player.ir.battleStage == "iriditeZone") playAndLoopAudio("music/iridite.mp3", options.musicVolume/10)
						break;
					case "MI":
						playAndLoopAudio("music/mining.mp3", options.musicVolume/10)
						break;
					case "UB":
						playAndLoopAudio("music/hive.mp3", options.musicVolume/10)
						break;
					case "DS":
						if (!player.ir.inBattle) playAndLoopAudio("music/diceSpace.mp3", options.musicVolume/10)
			    		if (player.ir.inBattle) playAndLoopAudio("music/ascensionSpirit.mp3", options.musicVolume/10);
						break;
					case "UD":
						playAndLoopAudio("music/interspace.mp3", options.musicVolume/10)
						break;
					case "CB":
						playAndLoopAudio("music/checkback.mp3", options.musicVolume/10)
						break;
					default:
						stopAudio()
						break;
				}
			} else {
				if (layers.c.cutscenes[cutsceneID] && layers.c.cutscenes[cutsceneID].music) {
					playAndLoopAudio(layers.c.cutscenes[cutsceneID].music, options.musicVolume/10);
				}
            	if (cutsceneID == "A1-Funify-Start" && cutsceneIndex < 7) playAndLoopAudio("music/cutscenePiano.mp3", options.musicVolume/10);
        	    if (cutsceneID == "A1-Funify-Start" && cutsceneIndex >= 7) playAndLoopAudio("music/somethingSomething.mp3", options.musicVolume/10);
    	        if (cutsceneID == "A2-Iridite-Battle-End" && cutsceneIndex < 23) playAndLoopAudio("music/iriditeCutscene.mp3", options.musicVolume/10);
	            if (cutsceneID == "A2-Iridite-Battle-End" && cutsceneIndex > 23) playAndLoopAudio("music/novaCutscene.mp3", options.musicVolume/10);
				if (cutsceneID == "DS-Zar-Shrine" && cutsceneIndex < 13) playAndLoopAudio("music/zarCutscene.mp3", options.musicVolume/10);
	            if (cutsceneID == "DS-Zar-Shrine" && cutsceneIndex > 13) playAndLoopAudio("music/mysteryCutscene.mp3", options.musicVolume/10);
			}
			
		}
	} else {
		stopAudio();
	}
}

let hotkey = `<h1>Hotkeys:</h1><br>
		Alt - Toggle music on/off<br>
		`

let credits = `<h1>Credits:</h1><br>
		-Game by Icecreamdude.<br>
		-Music by Icecreamdude and 150percent.<br>
		-Content by Icecreamdude, Forwaken, Bumpy, Akash.<br>
		-Additional development by Ruzz and Deusovi.<br>
		-Art by Bumpy, Akash and other contributors.<br>
		-Tested by a bunch of people.<br>
		`

let changelog = `<h1>Changelog:</h1><br>

	<h2 style='color:#ff3f3f'>MAJOR SPOILERS BELOW</h2><br><br>
	<h3>v1.15 - Decaying Descent</h3><br>
		Content:<br>
			- DUE TO THE SECRETIVE NATURE OF THIS UPDATE, THIS WON'T BE REVEALED [For the next few weeks or so]<br>
			- Check Nox perks!<br><br>
		Balancing:<br>
			-Made a lot of balancing changes<br><br>
		Bug Fixes:<br>
			-Fixed a lot of bugs<br><br>
	<h3>v1.14 - The Interspace Update Part I: A Change of Space</h3><br>
	
		Content:<br>
			- Added universe δ.<br>
			- Added the multiverse map.<br>
			- Revamped the dragon pet.<br>
			- Revamped space battles.<br>
			- Added space battle zones. Prior space battle content has been divided into space zone I, space zone II, iridite zone, and space zone III.<br>
			- Added a pet evolution.<br>
			- Added more iridite upgrades.<br>
			- Added three new space dust buyables.<br>
			- Added four new punchcards.<br>
			- Added three new check back factors.<br>
			- Added two new check back blessings.<br>
			- Added a zar upgrade.<br>
			- Added cloud upgrades.<br>
			- Added new booster milestones.<br>
			- Added new starmetal essence studies.<br>
			- Added time capsules.<br>
			- Added stage 13 achievements.<br>
			- Added a theme.<br>
		<br>Design and QoL:<br>
			- Changed many layer node styles for readability and consistency.<br>
			- Shifted the hue of check back's blue.<br>
			- Redesigned many check back tab UIs.<br>
			- Moved evo and para shard pity to below the checkback XP bar.<br>
			- Added icons beside pet point buttons to indicate which pet corresponds to each button.<br>
			- Redrew the art of many pet icons.<br>
			- Redesigned OTF UI.<br>
			- Added a rain effect to AU1 layers' background.<br>
			- Redesigned punchcard UI.<br>
			- Punchcard UI now shows the punchcard XP gained on universe exit.<br>
			- Changed some punchcard textures.<br>
			- Added space exploration completion popups.<br>
			- Added space battle mobile controls.<br>
			- Changed unarmed ship movement.<br>
			- Removed the first two blood buyables from eclipse.<br>
			- Redesigned pylon UI.<br>
			- Redesigned zar upgrade, coin flip, wheel of fortune, slot machine, check back shrine, and card UI.<br>
			- Removed the coin clipper and rewardless dice space reset buttons in favor of buttons that reduce total flips/spins on a cooldown.<br>
			- Redesigned enhance point UI.<br>
			- Made zar perks state that a new singularity upgrade is unlocked, requiring the natural pylon.<br>
			- Updated credits.<br>
			- Temporarily removed the savebank tab because it can break your save.<br>
			- Added a spoiler indicator to the changelog tab.<br>
		<br>Balancing:<br>
			- Daily orb time skips no longer affect daily orb cooldown.<br>
			- Gained stats from daily orbs now scale weaker.<br>
			- The evolution fragment's pet point button now has a chance to grant fragments.<br>
			- Nerfed several effects in D1 eclipse.<br>
			- Increased the scaling of both unavoidable softcaps in D1 eclipse.<br>
			- Weakened the effect clouds have on eclipse timer tickspeed.<br>
			- Buffed core fragment effects.<br>
			- Reduced space teste effect formula.<br>
			- Changed the formulas of some iridite upgrades.<br>
			- Nerfed space building 3 through 6 effects.<br>
			- Reduced sniper ship damage but improved its accuracy.<br>
			- Reduced stinger ship attack cooldown.<br>
			- Made astral ship's ship level cap boost exclude itself.<br>
			- Nerfed ancient and paradox pylon energy gain.<br>
			- Increased paradox energy factor buyable caps.<br>
			- Nerfed the second infected infinity effect.<br>
			- Nerfed the effect SP has on singularity gain after defeating aleph.<br>
			- Nerfed enhance upgrade "Emotional Enhancer".<br>
			- Changed the effect and cost scaling of check back factors.<br>
			- Reduced the diamondsmith evo and diamond dust reset coin dust requirements by /10.<br>
		<br>Bugfixes:<br>
			- Fixed the screen flashing white when switching between certain layers.<br>
			- Fixed a few cases of the word "otherworldly" being mispelled as "otherworldy".<br>
			- Added a gap between cante perks and tab selection in the cante tab.<br>
			- Added "the" to the jocus layer tooltip.<br>
			- Fixed dark universe reset cheese.<br>
			- Fixed aleph layer UI size inconsistencies.<br>
			- Fixed the punchcard selection cost being displayed when you don't have a legendary punchcard selected.<br>
		<br>

	<h3>v1.13.1 - Akash's Mini-Update I: Negative Diamonds</h3><br>
		Content:<br>
			- Added page 3 of achievements.<br>
			- Added a new evolution pet.<br>
			- Added a new check back layer.<br><br>
		Minor Changes:<br>
			- Changed the styles of achievement page buttons.<br>
			- Added missing achievement icons for page 2.<br>
			- Added a few more savebank buttons (actual saves haven't been added yet).<br>
			- Added the button for page 4 of achievements (again, actual achs haven't been added yet).<br>
			- Made some aesthetic changes to the bios in the hall of celestials.<br>
			- Added some missing jukebox tracks.<br>
			- Added some missing jukebox icons (credit to bumpy for making them).<br>
			- Added perks for defeating Cante (still WIP).<br>
			- Added an entry to the perks for defeating Jocus.<br>
			- Added a gradient to Tav's layer (this was supposed to be in a past version, but wasn't formatted correctly lol)<br><br>
		Bug Fixes:<br>
			- Fixed legendary punchcards having the wrong color backgrounds.<br>
			- Fixed star exploration node B2 having no effect.<br><br>
	<h3>v1.13 - The Novasent Update Part III: Shreds of Fate</h3><br>
		Content:<br>
			- Added Enhance Points<br>
			- Added Cards<br>
			- Added Zar's Dungeon<br>
			- Added Blackjack minigame in Zar's Dungeon<br>
			- Added Zar Bossfight<br>
			- Added blue soul gamemode for bullet hell fights<br>
			- Added a LOT of lore, probably the most emotional lore yet (Hopefully)<br>
			- Added 2 new fighting characters<br>
			- Added ultimate skills for Nav and Dice Five<br>
			- Added 1 new punchcard<br>  
			- Added rare space pets<br>
			- Added radioactive pylon<br>
			- Other stuff I may have forgot<br><br>
		Balancing:<br>
			- Removed UFO printing exploit.<br>
			- Changed a couple few space pet formulas<br>
			- Rebalanced a couple of Dice Space things<br>
			- Rebalanced a couple of Alt-Universe 1 things<br>
			- A bunch of other things I forgot<br><br>
		Bux Fixes:<br>
			- Fixed a bunch of typos<br>
			- Fixed bug where buying max chip researches crashes the game<br>
			- Fixed bug where cutscenes don't pause battles<br>
			- Fixed several rounding and floating-point errors<br>
			- A bunch of other things I forgot.<br><br>
				<h3>v1.12.6 - Bits and Bobs</h3><br>
		Content:<br>
			- Added twigs layer<br>
			- Added 3 new punchcards<br>
			- Added Jocus perks<br>
			- Redid nest milestones<br>
			- Added 2 more aleph upgrades<br><br>
		Minor Changes:<br>
			- Fun layers "Mood Triangle" tab now updates based on the shape<br>
			- Increased SME generator buyable heights to accommodate different browsers<br>
			- BH skill reckless abandon now tells you how it changes the stats<br>
			- Clarified that -D1's "Vast Darkness" upgrade unlocks the buyable in DU1<br>
			- Added text to tell you how much your aleph resources effect nest gain<br><br>
		Balancing:<br>
			- Buffed skill points from later runes<br>
			- Changed reckless abandon to not scale health converted<br>
			- Reduced the cost for Geroa's "Version 2.0" upgrade<br>
			- External hive buffing aleph buyables are no longer reset on nest resets<br>
			- Nerfed nest effect<br>
			- Slightly nerfed nest upgrade 5:2 (previously 4:2)<br><br>
		Bugfixes:<br>
			- Fixed the 7th DU1 space buyable not resetting on DU1 leave<br>
			- Fixed some punchcards not having borders<br><br>
	<h3>v1.12.5 - Battle Bonanza</h3><br>
		Content:<br>
			- Added ??? temple bestowals<br>
			- Added ??? temple rune by-products<br>
			- Added ??? temple rune tiers<br>
			- Added negative depth 1<br>
			- Added new tav's domain layer<br>
			- Added new ship battle perks<br>
			- Added new space battle asteroids<br>
			- Added new space battle celestialites<br>
			- Added blood gems to blood battle<br>
			- Added 5 new buyables to blood layer<br>
			- Added 2 new perks from beating Nox<br>
			- Added 3 more starmetal upgrades<br>
			- Added 5 more eclipse upgrades<br><br>
		Minor Changes:<br>
			- Added an auto-shoot feature to ship battles<br>
			- Added a new singularity upgrade to keep more content on resets<br>
			- Space exploration nodes now change their border color when maxed<br>
			- Made giving up in black heart require pressing the button twice (aka, a confirm click)<br>
			- Clarified the hex realm BI upgrade text<br>
			- Clarified the text on the OTF Keeper<br>
			- Added a disclaimer to checkback buyables that says that costs are based on total xp<br>
			- Clarified that purity respec doesn't reset anything<br>
			- Added a tooltip to the "Multiplied Miracles" purifier that reminds you what the two miracles buff<br>
			- Singularity milestone 7 now autobuys rocket fuel upgrades<br>
			- Added 2 new laboratory currencies that multiply the previous currencies<br>
			- Added 5 new laboratory celestialites<br>
			- Made golden cookies spawned during bullet hell attacks automatically collect themselves<br><br>
		Balancing:<br>
			- Ship battle softcap now scales enemy damage and rewards<br>
			- Changed space battle cost balancing to account for the above change<br>
			- Buffed stinger to deal more damage<br>
			- Buffed base perk chance from 3% -> 5%<br>
			- Buffed depth milestone effects (all end results are floored):<br>
			Depth 2: milestone^1.1<br>
			Depth 3: milestone^1.2<br>
			Depth 4: milestone^1.3<br>
			- Nerfed Major Mu's poison mist attack<br>
			- Added a brief invincibility time at the start of bullet hell attacks<br>
			- Reduced laboratory cooldown from 30m -> 20m<br>
			- Added pet effect softcaps<br>
			- Added a softcap to blood effect<br>
			- Made the first DU1 point softcap start inflating after reaching /1e308<br>
			- Nerfed the last charger milestone<br>
			- Added a softcap to to time cube gain at 1e10,000 timecubes<br>
			- Nerfed shard research 16 (for obvious reasons)<br><br>
		Bug Fixes:<br>
			- Fixed IP challenges not giving rewards on enter/exit if points are above infinity<br>
			- Fixed attack speed perk nerfing attack speed for some ships<br>
			- Fixed ship battles sometimes not loading<br>
			- Improved ship battle buttons (so they actually work somewhat)<br>
			- Fixed movement sometimes "sticking" after perk screen<br>
			- Fixed some star buyables crashing the game if you maxed them<br>
			- Fixed typo in Iridite unlock text<br>
			- Fixed repli-grass mult not showing enough digits<br>
			- Fixed the slot roll cutscene and some cutscene typos<br>
			- Fixed normality buyables showing the purchased amount twice<br>
			- Fixed respeccing power not giving power if above the requirement<br>
			- Fixed number formatting in the current effect of nest upgrade 5:2<br>
			- Fixed typo in paradox pylon factor effects<br>
			- Fixed IP Challenge jukebox song<br>
			- Hopefully fixed the dice space easter egg<br>
			- Fixed being able to gain one extra highest combo<br>
			- Fixed bug where first celestialite spawned can start with the wrong amount of health<br>
			- Fixed some celestialite attacks not working correctly<br>
			- Fixed the 4th rocket core scrap upgrade effect being assigned to the wrong variable<br>
			- Fixed the formatting of some punchcard effects<br>
			- Fixed Spissitude not functioning<br>
			- Fixed being able to spin the wheel of fortune while it is already spinning<br><br>
	<h3>v1.12.2 - Hive QoL Stuff</h3><br>
		Content:<br>
			- Added hive achievements<br>
			- Added flower gilding<br>
			- Added 2 new aleph upgrades<br>
			- Replaced the last SME study marcel upgrade<br><br>
		Minor Changes:<br>
			- Levelable bars now flash when able to be leveled.<br>
			- Import save fails now give an error message in the console.<br>
			- You can now gain tenths of a nest.<br>
			- Fixed coin clip easter egg.<br>
			- Added a pet easter egg.<br><br>
	<h3>v1.12.1 - Bugfixes <small>(and beefixes)</small></h3><br>
	<small><i>[This contains all fixes since v1.12]</i></small><br>
		Content:<br>
			- New attacks for most stagnant synestia celestialites.<br><br>
		Minor Changes:<br>
			- Made Gwa Point gain not show if equal to 0.<br>
			- Aleph has a new perk that improves Tav's Domain Expansion cap increases.<br>
			- Made \"Iridian Boost\" in Stagnant Synestia specify that it ignores softcaps.<br>
			- Improved the text describing Stagnant Synestia's milestone effect.<br>
			- Improved the text describing how to unlock the midnight theme.<br>
			- Added a safety check in case Aleph doesn't do their final attack at -500 HP.<br>
			- Added Aleph's celestial hall text.<br><br>
		Balancing:<br>
			- Heal spell no longer targets full health allies.<br>
			- Added softcaps to gwa temple currencies.<br>
			- Nerfed rebound celestialites.<br>
			- Reduced time to trigger dice space easter egg.<br>
			- Reduced Cante's antimatter requirement.<br>
			- Reduced late game marcel upgrade costs.<br>
			- Buffed Geroa's orbital cannon skill.<br>
			- Nerfed M-03's regen from 10/s->6/s.<br>
			- Buffed Matos' damage from 6->10.<br>
			- Increased timers for bullet hell maze attacks.<br>
			- Black heart shields now decay at 1 every 20s.<br>
			- Shield related skills were buffed to match the previous change.<br>
			- Replaced generator based on normality's passive effect. (It is practically a buff)<br>
			- Decreased the cost of the hex teaser.<br>
			<i>(This changes nothing, you can't buy it even if you reach the cost)</i><br>
			- Added a softcap to oil gain at 1e10,000.<br>
			- Added a softcap to infested infinities effect 1. (at /100)<br>
			- Made the ancient pylon effect softcap notably stronger.<br>
			- Nerfed moonstone's effect on rocket part gain.<br>
			- Buffed the base formula for stars.<br>
			- Decreased the star softcap exponent by -0.1. (Due to fixing the softcap start)<br>
			- Nerfed the first space building.<br><br>
		Bugfixes:<br>
			- Fixed space battle boss-fights crashing the game.<br>
			- Fixed instant cutscene text option skipping the first dialogue.<br>
			- Fixed Vespasians first skill showing up when you don't have them unlocked.<br>
			- Fixed rebound actually making the enemy deal more damage to you <i>lmao</i>.<br>
			- Fixed wheel of fortune being time dependent.<br>
			- Fixed Avon not having their cutscene icon.<br>
			- Fixed Geroa's orbital cannon skill not working.<br>
			- Fixed black heart sometimes messing with particles.<br>
			- Fixed MS-06 calling for the wrong currency.<br>
			- Fixed Celestialite Static Hekaton crashing the game.<br>
			- Fixed grass jump milestone 6 dividing eclipse tickspeed instead of multiplying.<br>
			- Fixed generator based on normality punchcard not unlocking its relevant normality buyable.<br>
			- Fixed some black heart boss cutscenes not pausing black heart.<br>
			- Fixed the aleph fight cutscenes having the wrong requirement code.<br>
			- Fixed nest layer not changing your music.<br>
			- Fixed some black heart character data not being reset properly.<br>
			- Fixed the star softcap start not working properly.<br><br>
	<h3>v1.12 - Aleph Update Pt II: Nested Metal</h3><br>
		Content:<br>
			- Remade Black Heart.<br>
			- Remade Depth 1.<br>
			- Remade Depth 2.<br>
			- Remade Depth 3.<br>
			- Added ??? Temple.<br>
			- Added Matos' Lair.<br>
			- Added Starmetal Studies.<br>
			- Removed Checkback Fighting.<br>
			- Added Stagnant Synestia.<br>
			- Added Depth 4.<br>
			- Added Laboratory.<br>
			- Added Aleph's Chamber.<br>
			- Added Grass Jump.<br>
			- Added Nests.<br>
			- Added the Natural Pylon.<br><br>
		Minor Changes:<br>
			- Added evolution fragment pets missing effect.<br>
			- Added a new legendary pet.<br>
			- Added 2 new BH characters.<br>
			- Added 4 new punchcards.<br>
			- Added a small teaser in hex of power.<br>
			- Added new BH eclipse shop upgrades.<br>
			- Added fun easter egg to Dice Space.<br>
			- Replaced the 2 late game BI upgrades with new starmetal studies.<br><br>
		QoL:<br>
			- Added a performance mode option for dynamic content.<br>
			- Improved jukebox visuals slightly.<br>
			- Improved clarity on what later celestialites unlocked.<br>
			- Slightly changed flower layers UI to allow for more content.<br>
			- Polished the universe pausing UI slightly.<br>
			- Bullet hell content now uses mouse/touch controls, with keyboard as a side option.<br>
			- Clarified the importance of Apathy upgrade VI in the apathy challenge.<br>
			- Made Check Back Shrine and Singularity Pets run offline.<br><br>
		Balancing:<br>
			- Changed star softcap formula to make more sense.<br>
			- Made defeating Iridite also give /1.5 SME generator cooldowns.<br>
			- Added doom softcaps to most Pre-OTF resources.<br>
			- Nerfed ancient pylon energy effects. (for obvious inflationary reasons).<br>
			- Redid AD balancing slightly. (It should be balanced correctly, but I can't 100% confident).<br>
			- Added end game softcaps to anonymity and repli-trees.<br>
			- Changed the effects of the black heart cookie upgrades. (Should still be worth-while)<br>
			- Changed the pricing of legendary pets from fragmentation shop.<br>
			- Very slighly buffed base fragmentation gain.<br>
			- Reduced the scaling of fragmentation buyables.<br>
			- Nerfed the ascension scaling of Nova pets first effect.<br>
			- Nerfed the ascension scaling of Impossible Triangle pets first effect.<br>
			- Nerfed the ascension scaling of Kres and Nav pet effects.<br>
			- Added a new effect to Eclipse to make eclipse cooldown quicker.<br>
			- Added a new effect to Geroa to make their effect more useful.<br>
			- Changed the first singularity pet buyable for each pet to fit the new black heart.<br>
			- Changed the unlock condition for the last 2 booster milestones.<br>
			- Made best booster milestones not be unlocked else where<br>(Though you can't see what it buffs if you haven't unlocked that feature)<br>
			- Added end game softcaps to nectar and pollen.<br>
			- Changed the evolution requirements for wrath cookie to match new black heart resources.<br>
			- Slightly reduced the nerf from the first tree core scrap upgrade.<br>
			- Nerfed the Pre-OTF effect of ancient pylon energy.<br><br>
		Bugfixes:<br>
			- Added a check to hopefully prevent getting softlocked in space battles.<br>
			- Fixed exiting certain areas of the game randomly pausing most of your universes.<br>
			- Fixed many bullet hell bugs (thanks to redoing all the code).<br>
			- Fixed XP button 9 showing up in the UI of button enhancement before being unlocked.<br>
			- Fixed Funify level resets not changing the subtab of grass skips.<br>
			- Fixed PS orb enhancer in CB orbs not functioning.<br>
			- Fixed the tooltip on eclipse's ability tooltip.<br>
			- Fixed Fragmentation buyable 7 not functioning.<br>
			- Fixed a bug that causes newer saves to crash when entering blood layer.<br>
			- Fixed the text of some punchcards being formatted wrong.<br>
			- Fixed a typo in the blessing reset usage text.<br>
			- Fixed cocoon milestone 14 not functioning.<br>
			- Fixed a bug making Tav Domain's domain expander not switch domain subtabs.<br>
			- Fixed Singularity upgrade XIX not working with auto singularity set to amount.<br>
			- Fixed Zar sometimes forgetting to let you into dice space after finishing the unlocks.<br>
			- Made booster dice speed toggle be disabled while in IC5 to prevent confusion.<br>
			- Fixed tab layout's UI background not working while in portrait mode.<br>
			- Fixed displayed space pet xp gain not matching actual xp gain.<br>
			- Fixed the BI-Cante savebank page not working due to incorrect ID calls.<br><br>
	<h3>v1.Gwa - The Gwaleph Update <small>[APRIL FOOLS]</small></h3><br>
		Content:<br>
			- Opened the door to true gwa-ness<br><br>
	<h3>v1.11 - The Novasent Update Part II: Blood and Gambling</h3><br>
		Content:<br>
			- Added 10 new punchcards, including one legendary punchcard.<br>
			- Added Vaporizer.<br>
			- Added Blood.<br>
			- Added a Secret Bossfight.<br>
			- Added Dice Space.<br>
			- Added Zar, the Celestial of Chance.<br>
			- Added Coin Flip.<br>
			- Added Wheel of Fortune.<br>
			- Added Slot Machine.<br>
			- Added Check Back Shrine.<br>
			- Added Ascension Shards.<br>
			- Added a Miniboss.<br>
			- Added Ancient, Paradox, and Temporal Fragment Pylons.<br>
			- Added 2 ships.<br>
			- More stuff I don't remember.<br><br>
	    QoL:<br>
			- Did I add QoL this update? I don't remember.<br><br>
		Balancing:<br>
			- Balanced a couple possible inflation zones.<br><br>
			- A lot of things I don't remember.<br><br>
		Bugfixes:<br>
			- A lot of things I don't remember<br><br>
	<h3>v1.10.7 - Bug Hotfix</h3><br>
		Bugfixes:<br>
			- Fixed star gain not working until after first rocket launch<br>
			- Fixed a ton of CB Fighting bugs/crashes<br>
			- Fixed Iridite click cooldown bugs<br>
			- Fixed sell all pets<br>
			- Fixed typo on hex shadow pet button tooltip<br>
			- Fixed wrong name on nectar epsilon upgrades<br>
			- (Maybe) Fixed buy max compressions<br>
			- Fixed singularity resets not working properly before milestone 6<br>
			- Fixed being able to softlock yourself by turning on IP auto before having IP Challenge 4 and the big crunch skip milestone<br>
			- Fixed dice buyable autobuy sometimes spending currency (which ends up crashing the game when at the start of an infinity)<br>
			- Made planet estimation formula also calculate the chance for the remainder to be successful<br>
			- Fixed multiple instances of upgrades/milestones saying they keep CB content on singularity<br><br>
	<h3>v1.10.6 - Checklist Update Pt.2</h3><br>
		Content:<br>
			- Added 3 new themes.<br>
			- Added an unlockable toggle feature for themes. (Vague due to spoilers)<br>
			- Added a new node layout.<br>
			- Added an instant cutscene text setting.<br>
			- Redid the cutscene viewer in Origin.<br><br>
		Balancing:<br>
			- Improved base hex power formula, and made the old one start after 10 base power gain as a softcap.<br><br>
		Bugfixes:<br>
			- (Hopefully) fixed AD node not showing up on some browsers.<br>
			- Fixed the border around buy-max in star dimensions not adapting when having all star dimensions.<br>
			- Fixed buy max for Tav Domain's Compression buyables.<br>
			- Fixed the post-iridite cutscene.<br>
			- Fixed dice point effect being able to become NaN.<br>
			- Fixed the text of 'Shard Research IV' saying it buffed offerings instead of CRC.<br>
			- Fixed tab layouts background when in portrait mode.<br><br>
	<h3>v1.10.5 - Checklist Update</h3><br>
		Content:<br>
			- Redid the visuals of the options menu.<br>
			- Fixed up themes to change the color of your UI. More will be released in the future.<br>
			- Added a jukebox in settings, which allows you to play any song you have seen in-game.<br>
			- Revamped check back fragmentation.<br>
			- Slightly revamped singularity epic pet layers.<br>
			- Revamped the visuals of core fragments.<br>
			- Added a new layer to tav's domain that never resets.<br>
			- Added 3 new pets.<br>
			- Revamped the stinger ship to only use mouse/touch controls.<br><br>
		QoL:<br>
			- Added the ability to hold click on flowers to pick them.<br>
			- Added the ability to hold click on flower bars to speed them up.<br><br>
		Bugfixes:<br>
			- Fixed attack speed not working with unarmed ship.<br>
			- Removed the reverse break infinity note in BI (Not applicable now).<br>
			- Fixed 'Eclipse Shard Value Increaser' not rounding the cost.<br>
			- Fixed space buyables accidentally saying they cost space.<br>
			- Fixed dice roll text sometimes not being rounded.<br>
			- Fixed wrath cookie evolution being unaccessible.<br>
			- Fixed star evo accidentally requiring 5 Teste levels.<br>
			- Fixed Vex:32 throwing up console errors.<br>
			- Fixed most nectar upgrades spelling it as 'nector'.<br>
			- Fixed a bug when entering dark universe on a newer save.<br>
			- Added checks in CB-Fighting to prevent index from going negative.<br>
			- Plus many bug fixes from hotfixes before this update.<br><br>
		Backend:<br>
			- Moved save storage from local storage to IndexedDB.<br>
			<small>(Shouldn't cause any issues, and even if it does you still have your old save in local storage)</small><br>
			- Changed auto-pausing to save previous pause state.<br>
			- Reworked the backend for the cutscene system.<br>
			<small>(Unfortunately means that viewed cutscenes are reset, shouldn't happen again)</small><br><br>

	<h3>v1.10 - Aleph Update Part I: The Hive</h3><br>
		Content:<br>
			- Added a new universe, The Hive.<br>
			- Revamped Tav's Domain into a mini universe all contained in one layer.<br>
			- Revamped Grass layer.<br>
			- Revamped Repli-Grass layer.<br>
			- Replaced IC8 challenge with an antimatter themed challenge.<br>
			- Replaced Cante puzzles with Cante trials.<br>
			- Revamped MrRedShark layer into Button Enhancement layer.<br>
			- Revamped Insane Face layer into Daily Orbs layer.<br>
			- Added 3 new pet evolutions.<br>
			- Revamped pet shop to properly support bulk pet buying.<br>
			- Added a new ship.<br>
			- Added pet ascensions.<br>
			- Added space pet ascensions.<br>
			- Added 2 singularity milestones.<br>
			- Added achievements. (Still WIP, only 2 pages currently)<br><br>
		QoL:<br>
			- Reduced star exploration time requirements.<br>
			- Made certain effect texts show more decimal digits.<br>
			- Removed sacrificing, you now purchase automation through button enhancement layer.<br>
			- Changed the name of pet buttons to crate buttons to prevent confusion.<br>
			- CB alerts now show up as popups.<br>
			- You can now individually disable milestone, achievement, and misc popups.<br>
			- Improved Starmetal Essence visuals.<br>
			- Improved Cante core visuals.<br>
			- Improved Halter with more options.<br>
			- Added a faster booster dice toggle, unlocked through an achievement.<br>
			- Added softcap warnings to the 'Buys another die' buyable.<br>
			- Changed dice roll text to make the roll range more clear.<br>
			- Added a rocket fuel upgrade that gives +1% grasshoppers per second.<br>
			- Added 2 rocket fuel upgrades while in IC6 to make it less painful to beat.<br>
			- Revamped AD automation to be visually better, more performant, and cheaper to upgrade.<br>
			- Added infinity challenge completion warnings to the U2 icon.<br><br>
		Balancing:<br>
			- Reworked Star Exploration effects, and added a 100 visit effect cap.<br>
			- Added a 50 level cap to ships.<br>
			- Nerfed most space buildings.<br>
			- Changed Fun Upgrade 2 to be based on perk points.<br>
			- Gave Fear challenge a x10 singularity point reward.<br>
			- Improved pet point gain from buttons with longer cooldowns.<br>
			- Buffed legendary summon rewards.<br>
			- Added CB XP button evolution shard chance improvement buffs throughout the game.<br>
			- Added crate roll chance buffs throughout the game.<br>
			- Most pet formulas modified to support pet ascensions.<br>
			- Some pet effects are changed to be exponent buffs.<br>
			- Pet evolutions are now capped at 10 levels.<br>
			- Added a softcap to Might E:3.<br>
			- Buffed 2nd refinement effects slightly.<br>
			- Moved Refinement 12 milestone to Refinement 6.<br>
			- New Refinement 12 milestone makes hex point gain based on highest celestial points.<br>
			- Made Refinement 84 milestones effect a native feature of blessing automation.<br>
			- New Refinement 84 milestone gives +1% Blessings per second (excluding RC1).<br>
			- Added a level cap of 99 to cores.<br>
			- Made infinity resets before infinity 5 reset AD resources instead of purchases.<br>
			- Replaced Kres/Nav/Sel Upgrade II (as they didn't even do anything).<br>
			- Added an emergency softcap to antimatter at 1e100,000.<br>
			- Removed broken infinities, replaced by a new resource in Tav's Domain.<br>
			- Break negative infinity is now unlocked through Tav's Domain instead of Voidgwa.<br>
			- Added softcaps to some inflation prone BI upgrades.<br>
			- 'Chances' above 100% count for a chance to get multiple of that reward.<br>
			- Changed 10,000 charge milestone to instead buff infinities.<br>
			- Replaced Infinity 10,000 milestone with one that keeps Pre-OTF buyables on infinity reset.<br>
			- Changed some crystal and OTF mastery buyables to match the Tav's Domain changes.<br>
			- Changed rocket fuel timer formulas to be more friendly to early game.<br><br>
		Bugfixes:<br>
			- Fixed Star Exploration node C1 not being accessible.<br>
			- Fixed skipping time in CB Fighting not giving eclipse drain damage.<br>
			- Fixed being able to auto-click cookie while not hovering over it.<br>
			(I did add a way to gain similar functionality through gameplay)<br>
			- Fixed Dark Rank's 3rd Softcap not functioning correctly.<br>
			- Fixed certain buttons that switch universes setting your universe to nonexistant values.<br>
			- Fixed header text in the Celestial Hall.<br>
			- Fixed the Z-Jinx inflation bug. (yippee)<br>
			- Fixed Sacrifice layer's Alert upgrade being able to nerf sacred energy gain.<br>
			- Fixed grass studies container not properly changing height depending on unlocked studies.<br><br>
		Performance:<br>
			- Remade Grass and Repli-Grass as they were very lag prone.<br>
			- Apparently the moving grass from repli-grass never properly deleted itself, so that is fixed.<br>
			- Made titles, descriptions, images, css styles, etc. not load via tmp, and instead load when layer is active.<br>
			This is a notable improvement to performance :)<br>
			- Made universes be disabled if you haven't reached their first unlock spot.<br>
			- These changes could cause some uncaught bugs, so please report any bugs.<br><br>

	<h3>v1.9 - The Novasent Update Part I: Iridite</h3><br>
		Content:<br>
			- Fully rewrote the cutscenes.<br>
			- Added Core Fragments.<br>
			- Added Starmetal Essence.<br>
			- Added Check Back's fighting system.<br>
			- Added Star Exploration.<br>
			- Added Iridite, the Astral Celestial.<br>
			- Added Space Battle.<br>
			- Added 6 ships.<br>
			- Added Iridite's bossfight.<br>
			- Added Space Energy.<br>
			- Added Space Buildings.<br>
			- Added a new legendary pet.<br><br>
	    QoL:<br>
			- Fully revamped the cutscene system.<br><br>
		Balancing:<br>
			- A lot of things I don't remember.<br><br>
		Bugfixes:<br>
			- A lot of things I don't remember<br><br>
	<h3>v1.8.5 - Epic Pet Revamp Part 1</h3><br>
		Content:<br>
			- Cookie pet has been completely revamped.<br>
			- 3 new pet evolutions.<br>
			- Added universe pausing, which is included with halter.<br>
			- Added new late game hex of power mights.<br><br>
		Balancing:<br>
			- Added a new prestige upgrade that slightly buffs factor base.<br>
			- Squared "Basic Multiplier" mod buyable's effect.<br>
			- Reduced infinity milestone requirements.<br>
			- Re-arranged early Tav upgrades to improve progression.<br>
			- Added a +1 NIP buff to Tav's 2nd upgrade to speed up early Tav.<br>
			- Buffed base blessing gain formula.<br>
			- Made some hex of power mights cheaper.<br>
			- Moved around the unlockable realm mights to improve progression.<br>
			- Made hex of vex only reset curse content.<br>
			- Buffed RE-4 to compensate for RE-5 no longer buffing hex points.<br>
			- Nerfed base singularity pet costs by 10 fragments.<br>
			- Added a matos buyable that buffs eclipse based on SP.<br><br>
		Bugfixes:<br>
			- Fixed Point Factor 7 applying its buff twice.<br>
			- Redid the CB offline code to hopefully prevent bugs.<br>
			- Hopefully fixed pent autobuying in IC4.<br>
			- Fixed fear challenge not disabling itself on singularity resets.<br>
			- Fixed "Sel Boost" matos buyable buffing eclipse.<br>
			- Fixed kept celestialite combo value not being floored.<br>
			- Fixed best depth 2 combo's 2nd effect not being shown when unlocked.<br>
			- Fixed eclipse feature accidentally being unlocked without having the pet.<br>
			- Fixed eclipse timer being affected by CB Tickspeed.<br>
			- Fixed star dust buyables having unreachable caps.<br><br>
	<h3>v1.8.3 - Hex Hotfix 3</h3><br>
		Qol:<br>
			- Added tooltips on features that work outside of hex<br>
			- Made mobile universe buttons slightly wider<br>
			- Made messages in black heart not flashbang you<br>
			- Added tooltips to the celestialite type symbols<br><br>
		Balancing:<br>
			- Added a hardcap to death realm challenge's curse buff<br>
			- Added a softcap after 6 realm challenge clears. (not that strong of a softcap though)<br><br>
		Bugfixes:<br>
			- Removed player.navTab since we don't use it and some people were getting crashes due to its value corrupting.<br>
			(Potentially also a very small performance improvement, but I doubt it is in any way noticeable)<br>
			- Fixed funify unlock upgrade not autobuying.<br>
			- Fixed singularity autocrunch not setting if set to time.<br>
			- Fixed one of the cante puzzle questions.<br>
			- Fixed a jinx softcap not working.<br><br>
	<h3>v1.8.2 - Hex Hotfix 2</h3><br>
		Qol:<br>
			- Changed the Uni-bar to scroll instead of using pages.<br>
			- Removed eclipse cooldown, cause why would you want that.<br>
			- Added legendary pet summon pity.<br><br>
		Balancing:<br>
			- Lowered realm essence upgrade cost scaling.<br>
			- Made jinx automation be unlocked earlier into hex.<br>
			- Slightly buffed unlockable singularity effect.<br>
			- Improved legendary pet summon odds.<br>
			- Improved legendary gem gain from RNG rolls.<br>
			- Improved pet point gain from summoning altar.<br><br>
		Bugfixes:<br>
			- Added more crash prevention.<br>
			- Fixed break infinity not requiring an OTF slot after unlocking singularity.<br>
			- Fixed checkback buyable cost formatting.<br><br>
		Typos:<br>
			- Fixed fear being called anger.<br>
			- Fixed some hex softcaps being called softlocks.<br><br>
	<h3>v1.8.1 - Hex Hotfix 1</h3><br>
		Bugfixes:<br>
			- Boons now trigger a hold tick on click<br>
			- Fixed pet points and XPBoost being formatted incorrectly<br>
			- Fixed edge-cases on save transfers<br><br>
	<h2>v1.8 - The Hexing Revamp</h2><br>
		Content:<br>
			- Added Universe α: Hex.<br>
			- Revamped the UI.<br>
			(If you have any ideas on how to further improve it, suggest changes in the discord!)<br>
			- Remade singularity core content.<br>
			- Remade core scrap content.<br>
			- Improved pollinator content.<br>
			- Improved punchcard content.<br>
			- Added a new punchcard.<br>
			- Added a new eclipse black heart skill.<br><br>
		Balancing:<br>
			- Removed IP/NIP factors, realm mods, and realm essence.<br>
			(These features were massive inflators, yet were quick and boring in functionality)<br>
			- Point gain is more gradual now throughout singularity.<br>
			- IP values are now lower, but more meaningful.<br>
			- Mods now has buyables that buff AD and NIP, to keep them being meaningful later.<br>
			- Pollinator values are no longer inflated.<br>
			- Pollinator no longer greatly buffs golden grass and mods.<br>
			- Pent milestones are now more spread out.<br>
			- No longer unlock an extra OTF slot in singularity, instead permanently unlock hex.<br>
			- Through the core revamp, all cores are now important in their own ways.<br>
			- Made mutant spider be unlocked later in the game, to prevent confusion.<br>
			- Buffed mutant spider effects, since it is now unlocked later in the game.<br><br>
		Qol:<br>
			- Core scrap automation can be unlocked from a starmetal alloy upgrade.<br>
			- Added a starmetal alloy upgrade that multiplies DCP to improve early D1.<br>
			- Added a dimboost reserve buyable to Tav.<br>
			- Moved keeping 10 Tetr to Pent 5 milestone.<br>
			- Changed all resource text to improve readability.<br>
			- Probably more, I can't remember it all.<br><br>
		Bugfixes:<br>
			- Too many to even count.<br><br>

	<h3>v1.7 - The Singularity Update Part III: Matos</h3><br>
		Content:<br>
			- Added Matos.<br>
			- Added Black Heart depths 1, 2, and 3.<br>
			- Added the Matos bossfight.<br>
			- Added Alt-Uni 2.<br>
			- Added Rockets.<br>
			- Added Stars.<br>
			- Added Planets.<br>
			- Added Eclipse, the first legendary pet.<br>
			- Added Eclipse's ability in DU1.<br>
			- Added 3 new punchards.<br>
			- Added 4 playable characters in the Black Heart.<br>
			- A good amount of lore.<br>
			- A lot of new music made by yours truly.<br><br>
		Balancing:<br>
			- A bit of balancing here and there, made the game easier.<br><br>
		Qol:<br>
			- I lost track lmao.<br><br>
		Bugfixes:<br>
			- Fixed the darn AU1 bug.<br>
			- I lost track lmao.<br><br>

	<h3>v1.6.1 - Bug Fixes and Balancing</h3><br>
	(Contains all the hotfixes from the past week)<br>
		Content:<br>
			- Added the pent punchcard.<br>
			- Added 10 new pent milestones.<br>
			- Added 2 new charger milestones.<br>
			- Added a new singularity milestone.<br>
			- Added new booster dice effects.<br><br>
		Balancing:<br>
			- Improved the balancing of punchcards.<br>
			- Added softcaps to punchcard effects.<br>
			- Changed the effect of dark grass.<br>
			- Added softcaps to D1 resources, and a second dark point softcap at 1.79e308.<br>
			- Added softcaps to Pre-OTF U1 resources, and balanced the game accordingly.<br>
			- Buffed antimatters effect and NIP's base formula to account for antimatter deflation.<br>
			- Limited point gain to a max of 9.99e309 when not in break infinity. (RIP hex cheese).<br>
			- Buffed grass-skip 40 milestone to account for weaker linkers due to U1 softcaps.<br>
			- Nerfed singularity upgrade 7 to fit with the new balancing of U1.<br>
			- Replaced singularity upgrade 6 due to previous use being no longer applicable.<br>
			- Made point singularity core's second effect not work above 1e100,000 points.<br>
			- Buffed point scrap buyable booster, cause lol.<br><br>
		Qol:<br>
			- Added "Keep pre-singularity check back content on reset" to singularity milestone 4.<br>
			- Added "Keep 10 Tetr on reset" to infinity milestone 6.<br>
			- Made infinity milestone 6 work with singularity milestone 2.<br><br>
		Bugfixes:<br>
			- Fixed potential crashes when loading cores.<br>
			- Fixed being able to obtain some pent milestones without visually unlocking them.<br>
			- Fixed max pent giving one less then intended.<br>
			- Fixed a bug with early infinity resets post singularity.<br>
			- Fixed Tetr automation (through a milestone perk that keeps Tetr).<br>
			- Fixed XP booster dice effect having the wrong cap.<br>
			- Fixed alt-rank point button allowing you to click it for zero points.<br>
			- Fixed antimatter's softcap, causing tons of deflation.<br>
			- Fixed layout bug when check back is the only unlocked U1 layer.<br>
			- Fixed UFO pet point button.<br>
			- Fixed Check Back pity req. buyable being broken.<br>
			- Fixed pet automation not working offline.<br>
			- Fixed booster dice giving the wrong pet.<br>
			- Fixed evolutions purchase code.<br>
			- Fixed evolutions being unlocked without having unlocked the relevent pet.<br>
			- Fixed weird Tetr code.<br>
			- Fixed rocket fuel's third effect not working.<br>
			- Fixed Cante's IC puzzle being broken due to max pent.<br>
			- Fixed export to clipboard (Yipee).<br>
			- Fixed Fear challenge accidentally disabling automation unlocked by grass-skip.<br>
			- Fixed unlocks for Tetr and Tetr Points.<br>
			- Fixed ranks not displaying properly.<br>
			- Fixed singularity epic pets not porting from old update properly.<br>
			- Fixed singularity epic pet shop buyables not displaying properly.<br>
			- Fixed singularity fragmentation not working properly.<br><br>
	<h3>v1.6 - The Polishing Update</h3><br>
		Content:<br>
			- Added the first 4 parts of the in-game Savebank.<br>
			- Added 4 new Grass-Skip milestones.<br><br>
		Balancing:<br>
			- Nerfed U3 Upgrade 7. (It also didn't function previously, so actually a buff)<br>
			- Grass Square Pet's special button effect now scales with level.<br>
			- Voidgwa pet effects are buffed.<br>
			- Base Pet Shop prices changed slightly. (Not the scaling though)<br>
			- Fragmentation slightly buffed (More buttons, longer timers)<br>
			- Added the ability to sacrifice epic fragments.<br>
			- Made singularity no longer reset highest Check Back level.<br>
			- No longer get stuck in Cantepocalypse after singularity.<br>
			- Made IP Challenge 7 unlock after reaching Check Back level 100.<br>
			- Slightly nerfed Realm Essence to counteract accidental buff from fixing pre-OTF multiplier order.<br>
			- Replaced Antimatter Dimensions Upgrade 3, as it creates massive amounts of confusion, and slows down progression.<br><br>
		Bugfixes:<br>
			- Fixed the sidebar appearing while the game is loading.<br>
			- Fixed U3 Upgrade 5 not working with Oil layer.<br>
			- Fixed Repli-Grass Generator not working correctly when Repli-Grass is unfocused.<br>
			- Fixed incorrect ordering of Pre-OTF multipliers when post singularity.<br>
			- Fixed Check Back's effect being disabled.<br>
			- Voidgwa pet effect now works.<br>
			- Fixed D20 pet's 1st effect.<br>
			- Fixed some offline Check Back timers.<br>
			- Fixed singularity not resetting XP properly.<br>
			- Made singularity properly kick you out of challenges.<br>
			- Fixed scrap core toggle.<br>
			- Fixed being able to process a null singularity core.<br>
			- Fixed Dragon pet upgrade 2 not working.<br>
			- Fixed U3 Milestone 3 not automating galaxy dust.<br>
			- Fixed Cantepocalypse trigger.<br>
			- Fixed Halter and OTF not having the correct background.<br>
			- Fixed certain dice effects gain formulas being broken.<br>
			- Fixed U3 Upgrade 6 not working on some resets.<br>
			- Fixed being able to gain Infinity Milestones without having unlocked them.<br>
			- Fixed U1 Upgrade order and Realm Essence upgrade not showing.<br>
			- Fixed Funify's Fear challenge not working properly.<br>
			- Fixed being able to enter halt values that are less then 1.<br><br>
		Qol:<br>
			- Added rigged booster dice.<br>
			- Added new Break Infinity NIP Upgrade, which replaces the previous arbitrary requirement to improve IP formula.<br>
			- Added keep cante cores to U3 milestone 8<br>
			- Added U3 Upgrade 3, which unlocks a Challenge Dice upgrade and keeps T2 dice effects.<br>
			- Made U3 Milestone 7 keep RBI toggle.<br>
			- Added a U1 upgrade that improves Pent automation.<br>
			- Added a Funify upgrade that unlocks bulk grass-skip.<br>
			- Added claim all buttons to applicable check back pages.<br>
			- Added toggle alert buttons to applicable check back pages.<br><br>
		Visual Enhancements:<br>
			- Visually remade almost all buyables.<br>
			- Visually remade Check Back layer.<br>
			- Combined Pet Shop and Epic Fragmentation layers into Check Back.<br>
			- Visually touched up all evolution layers.<br>
			- Visually remade Dice's Booster Dice tab.<br>
			- Visually remade Rocket Fuel.<br>
			- Improved the Settings menu.<br>
			- Touched up most other layers.<br><br>
		Typos & Text Changes:<br>
			- Improved AU1 Upgrade 8s description.<br>
			- Clarified that Antimatter Singularity Core effects ignore softcap.<br>
			- Clarified that U3 Milestone 2 unlocks a Break Infinity upgrade.<br>
			- Clarified that U3 Milestone 5 removes ALL realm mod requirements.<br>
			- Removed mention of U3 Milestone 5 unlocking radiation milestones. (as it doesn't)<br>
			- Changed the wording of U3 Milestone 7.<br>
			- Fixed extra 'and' in U3 Milestone 9.<br>
			- Fixed Break Infinity upgrade numbering.<br>
			- Clarified what Break Infinity upgrades 13 and 17 do.<br>
			- Clarified that Charger Milestone 2 ignores softcaps.<br>
			- Clarified that IP Upgrade (4, 3) ignores softcaps.<br>
			- Better clarified current status of OTF options.<br>
			- Clarified that Dream Realm Mod Buyable 1 ignores softcaps.<br>
			- Fixed Realm Mod Halter Boost's tab not having updated text.<br>
			- Clarified that NIP Upgrade 4 unlocks new IP Upgrades.<br><br>

	<h3>v1.5 - The Singularity Update Part II: Starmetal and Darkness</h3><br>
		<br>
		<br>
		<br>
		Content:<br>
		- Added Starmetal Alloy.<br>
		- Added Core Priming, a feature that allows cores to be upgraded.<br>
		- Added Dark Universe 1.<br>
		- Added The Light Extractor.<br>
		- Added Dark Ranks.<br>
		- Added Dark Prestige.<br>
		- Added Dark Generators.<br>
		- Added Dark Grass.<br>
		- Added Normality.<br>
		- Added 15 new punchcards.<br>
		- Added 2 new rare pets.<br>
		- Added 3 new epic pets.<br>
		- Added Legendary Gems.<br>
		- Added a lot of lore.<br>
		Balancing: Balanced some singularity core stuff.<br>
		Bugfixes: Lost track yet again<br>
		QoL: Lost track yet again<br><br>
	<h3>v1.4 - The Singularity Update Part I: Cores</h3><br>
		<br>
		<br>
		<br>
		Content:<br>
		- Added Singularity, the next large prestige layer.<br>
		- Added Singularity Cores. (The Core Assember, and the Core Processor)<br>
		- Added Radiation.<br>
		- Added Singularity Dimensions.<br>
		- Added Core Scraps.<br>
		- Added Realm Essence.<br>
		- Added the Factory.<br>
		- Added a new celestial: Jocus, the Celestial of Fun.<br>
		- Added two new pet evolutions.<br>
		- Added pet crate automation.<br>
		- Added a buncha new lore. (check out the lore tabs)<br>
		- Added some new music.<br>
		- Added ???. (new universe?)<br>
		Balancing: Changes to pet shop prices, XPBoost, and Realm Mods.<br>
		Bugfixes: I lost track again lmao<br>
		QoL: I lost track again lmao<br><br>

	<h3>v1.3 - The Layout Update - with QoL</h3><br>
		Content:<br>
			- Added the Sidebar Layout.<br>
			- Added the Pollinators Layer.<br><br>
		Bugfixes:<br>
			- Fixed Grass Skip not resetting the last anonymity upgrade.<br>
			- Fixed Repli-Trees softcap system not functioning correctly.<br>
			- Fixed Portal bar being very slightly inaccurate.<br>
			- Fixed Dragon buttons not giving the correct shard.<br>
			- Fixed Automation buyables not being autobought correctly.<br><br>
		Typos:<br>
			- Fixed multiple instances of "replicanti points" being incorrectly typed as just "replicanti".<br>
			- Fixed Repli-Grass buyable 1's description accidentally saying it multiplied repli-leaf instead of repli-grass.<br>
			- Fixed Dragon button alerts not showing the correct shard chance.<br>
			- Fixed Alternate Infinity production text not correctly showing on all "Infinities" tabs.<br>
			- Fixed upgrade names in IP Challenge 6 being incorrectly numbered.<br>
			- Fixed Cookie upgrades 1 and 2's effects being mislabeled as "based on dragon points".<br><br>
		QoL:<br>
			- Check Back now runs offline with no offline cap.<br>
			- Automation Shards can trigger once while offline. (Gives use to last buttons)<br>
			- Added a pity system to Check Back shards.<br>
			- Improved the rates of Dice and Drippy Ufo pet.<br>
			- Made Oil a bit brighter to improve contrast.<br>
			- Added import/export file.<br>
			- Added a new infinity milestone that keeps Universe 1 upgrades.<br>
			- Revamped the look of Tav's dimension power tab.<br>
			- Added new option in Tav Autobuy.<br>
			- Added the option to autocrunch based on time.<br>
			- Added Paragon Shards to the pet shop, unlocked at level 3,000.<br>
			- Added buttons to scroll through the epic shops when in tree-layout.<br><br>
		Balancing:<br>
			- Added caps to most uni 1 buyables to prevent lag from automation.<br><br>
		Refactoring:<br>
			- Antimatter Dimensions code refactored to fix uncountable bugs.<br>
			- Infinity Dimensions code refactored to fix uncountable bugs.<br>
			- Grass code refactored to improve framerate. (Thanks Tsanth)<br><br>
		???:<br>
			- Continued work on the buyable code rework, layers improved this patch are hex, grass, AD, and ID.<br>
			- As I said last patch, this also means the buy max buttons on those layers are subtab specific now.<br><br>

	<h3>v1.2.1 - Softcaps and Inflation Squashing</h3><br>
		Bugfixes:<br>
			- Fixed Oil buy max buttons not loading correctly.<br>
			- Fixed Dice rolling with one less side then intended.<br>
			- Fixed tooltip on the first XP Boost button.<br>
			- Fixed many visual bugs with Grass Upgrade 11.<br>
			- Hopefully fixed the challenge completion bug this time. Maybe.<br>
			- Fixed inflation bug caused by TAV debuff upgrade 1 working outside of the challenge.<br>
			- Added check to revert any inflation from a previously fixed TAV debuff inflation bug.<br>
			- Fixed method to spam rocket fuel XP button.<br>
			- Fixed Grass Factor unlock text showing even when having all grass factors unlocked.<br>
			- Thanks to buyable code rework, fixed multiple bugs related to grasshopper buyable cap.<br>
			- Fixed Prestige Points on reset text showing at 250,000 points instead of 100,000 points.<br>
			- Fixed Clock Evolution tooltip not showing.<br><br>
		Typos:<br>
			- Fixed OTF Mastery buyable 'Alternate Infinity Mastery Multiplier' having a misspelt effect.<br>
			- Fixed Tav Domain's Stop Conversions button being misspelt as 'Converions'.<br>
			- Fixed Pent Milestone 3 misspelling Currently as 'Currenty'.<br>
			- Fixed Pent Milestone 4 saying that mods are under trees, when they aren't.<br>
			- Fixed Clock Evolution's special feature having misspelt upgrade names.<br>
			- Fixed Drippy Ufo Evolution tooltip misspelling Moonstone as 'moontstone'.<br><br>
		QoL:<br>
			- Booster Dice can no longer roll the current boosted effect.<br>
			- Re-added shop alerts and the alert toggle, because options are nice.<br>
			- You can now gain mastery points with break infinity.<br>
			- Changed Challenge 7's recommendation to prevent confusion.<br><br>
		Balancing:<br>
			- Added slight softcaps to both Check Back Level and Check Back XP Boost when you reach levels 10,000 and 100,000.<br>
			- Reduced the base cost of Dice Buyable 'DP Multiplier' from 6,000 to 2,000.<br>
			- Locked Rocket Fuel OTF behind having your first infinity.<br>
			- Severely decreased Cante challenge upgrade costs.<br><br>
		???:<br>
			- Begun work on buyable code rework, current layers done are: Ranks, Factors, Prestige, Trees, Grasshoppers.<br>
			- Since of this, all buy max buttons on those layers are subtab specific and not controlled by the main variable.<br>
			- There was sadly not enough time to get to all layers, so hopefully more work on this can be done later.<br><br>

	<h3>v1.2 - The Pet Update Part II: Epic Pets!!! :)</h3><br>
		Content:<br>
			- Added 3 new epic pets!!! (They are hard to get so good luck)<br>
			- Added 2 new pet crates.<br>
			- Added 2 new common pets.<br>
			- Added 2 new uncommon pets.<br>
			- Added 2 new rare pets.<br>
			- Added epic pet fragments.<br>
			- Added a pet shop expansion.<br>
			- New song for check back by 150percent!!!<br><br>
		Bugfixes: I lost track lmao<br><br>
		QoL: I lost track again lmao<br><br>

	<h3>v1.1.2 - Even More Bugfixes</h3><br>
	 	Bugfixes:<br>
   			- Fixed Cante Quiz Questions breaking if the answer is negative.<br>
     		- Fixed Realm Mod images not loading.<br>
       		- Made IP Challenges 1 and 3 reset OTF when entering to prevent being able to bring in unavailable OTFs.<br>
	 		- Fixed IP Challenge 5 resetting OTF whenever the Booster Dice auto-crunches.<br>
   			- Fixed the "You will unlock something" message for Level 1500 only showing up on the XPBoost tab.<br>
     		- Fixed the Evolution tab showing the level 250 evolutions when your current Level was 250 when it should be your highest Level.<br>
       		- Fixed IP Challenges not clearing if the crunch() function isn't ran fast enough.<br>
	 		- Fixed Cante Puzzle 1 upgrades being available when you haven't unlocked Cante Puzzles.<br>
	 		- Fixed incorrect formatting of the last changelog.<br><br>
   		QoL:<br>
			- Added Buy Max buttons above all buyables that were missing them. (Which was most of them.)<br>
     		- Fixed typos.<br>
       		- Specified Celestial Points in the Cante Quiz to prevent confusion.<br>
       		- Added a note to the bottom of IP challenges after you break infinity that it works in all challenges.<br><br>
     	Balancing:<br>
       		- Nerfed Rocket Fuel Button Cooldown Abilities effect from /1.5 -> /1.2.<br>
	 		- Doubled Rocket Fuel Button Cooldown Abilities duration.<br>
   			- Increased the amount of Grasshop Check Back Study II Upgrades you can buy from 20 -> 50.<br>
   			- Decreased the cost scaling of Grasshop Check Back Study II Upgrades to account for the increased cap.<br>
     		- Buffed the Daily XP Reward from the Insane Face evolution. (Decreased base, but now effected by multipliers)<br>
       		- Buffed the chances to gain paragon shards from XPBoosting. (B1 5% -> 10%, B2 20% -> 25%)<br><br>

	<h3>v1.1.1 - Tons of Bugfixes</h3><br>
	 	Bugfixes:<br>
   		- Fixed Big Crunch not working properly.<br>
     		- Added Galaxy Limit to prevent antimatter inflation bug.<br>
       		- Barred entry on challenge 8 after completion due to inflation bug.<br>
	 	- Added a minimum value to the XP rocket fuel effect to prevent exploitation.<br>
     		- Fixed manual Booster Dice not giving challenge points if you own the dice pet evolution.<br>
       		- Fixed hex, rage, and blank mod resets all accidentally resetting the last 4 dice effects.<br>
	 	- Fixed star pet evolution buyable costs not being rounded.<br>
   		- Fixed bug where buying dice pet evolution checked for current dice points instead of highest.<br>
     		- Fixed cutscene 8 also playing cutscene 10.<br>
       		- Fixed challenge 1 not automatically crunching when reaching infinite celestial points.<br><br>
       		QoL:<br>
	 	- Added an alert toggle to the pet shop.<br>
   		- Reworked the leveling system to allow for bulk leveling.<br><br>
   		Balancing:<br>
     		- Nerfed the scaling of Nova's second effect.<br>
       		- Changed the Check Back buyable cost to be based on total XP instead of current level.<br><br>
	<h3>v1.1 - The Pet Update Part I - With Bugfixes</h3><br>
		Content:<br>
		- Added 3 new pet evolutions, for spider, clock, and drippy ufo.<br>
		- Added 3 new features to go with the evolutions: advanced halter, shard buttons and moonstone.<br><br>
		Bugfixes:<br>
		- Fixed volume slider not working properly.<br>
		- Multiple NaN bugs.<br>
		- Fixed grass spawning incorrectly on tab switches.<br>
		- Fixed many negative number issues.<br>
		- Fixed bug where pop-ups would stack over each other.<br>
		- Fixed big crunch screen bug.<br>
		- Fixed latin1 character range export bug.<br><br>
		QoL:<br>
		- Fixed typos.<br>
		- Added factor and rank total mult text.<br>
		- Improved pet visuals.<br>
		- Added a "max all" button for antimatter dimensions.<br>
		- Made Tav's Domain a separate layer.<br>
		Balancing:<br>
		- Rocket Fuel no longer resets pent milestones.<br>
		- Buffed grass, rocket fuel, and ranks.<br>
		- Changed some pet evolution requirements.<br>
		- Made some challenges easier.<br><br>

	<h3>v1.0</h3><br>
		- Added Universe 1, Universe 2, and Alternate Universe 1.<br>
		- Added Ranks, Tiers, Tetrs, Pents, Factors, Prestige, Trees, Grass, Grasshop, and Code Experience.<br>
		- Added Check Back.<br>
		- Added Pets.<br>
		- Added Dice, Rocket Fuel, Hex and Realm Mods.<br>
		- Added Infinity Points, Antimatter Dimensions, Break Infinity, and OTF Mastery.<br>
		- Added Steel, Crystals, Time Reversal, and Rage Power.<br>
		- Added Alternate Ranks, Perks, Anonymity, Repli-Trees, Repli-Grass, Grass-Skip, and Oil.<br>
		- Added 2 Celestials: Tav and Cante.<br>
		- Added cutscenes.<br>
		- <button style="background:transparent;border: 0px;color:var(--textColor)" onclick="if(options.debug){options.debug=false}else{options.debug=true}">Removed Herobrine</button>.
		`

let winText = `Congratulations! You have completed the entirety of Celestial Incremental for now...`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = [
	"blowUpEverything", "startCutscene1","startCutscene2", "startCutscene3", "rankReset",
	"tierReset", "tetrReset", "prestigeReset",
	"pentReset", "grasshopReset", "codeExperienceReset",
	"levelToXP", "xpToLevel", "levelup", "petButton1", "petButton2",
	"resetPrices", "addDiceEffect", "diceRoll", "evoCutscenes", "rocketFuelReset",
	"rocketFuelAbility", "petButton3","bigCrunch", "startCutscene4", "startCutscene5",
	"dimBoostReset", "startCutscene6", "galaxyReset", "startCutscene7", "startCutscene8",
	"petButton4", "hexReq", "hexGain",
	"startCutscene9", "startCutscene10", "startCutscene11","crunch", "startCutscene12",
	"startCutscene13", "startCutscene14", "negativeInfinityReset", "reverseCrunch",
	"startCutscene15", "startCutscene16", "startCutscene17", "startCutscene18", "breakInfinities",
	"domainReset", "gainAutomationShard", "sacrificeCommonPet", "sacrificeAllCommonPet", "sacrificeUncommonPet",
	"sacrificeAllUncommonPet", "sacrificeRarePet", "sacrificeAllRarePet", "steelieReset", "crystalReset",
	"replicantiMultiply", "gainCanteCore", "replicantiPointMultiply", "repliLeavesMultiply", "updateSoftcap",
	"grassSkipReset", "oilReset", "convertRememberanceCore", "startCutsceneDice",
	"startCutsceneRocketFuel", "startCutsceneHex", "startRealmModCutscene",
	"petButton5", "petButton6", "refreshBanner", "commonPetBanner", "uncommonPetBanner",
	"rarePetBanner", "singularityReset", "instantProduction", "startCutscene19", "startCutscene20",
	"startCutscene21", "startCutscene22", "startCutscene23", "startCutscene24", "funifyReset",
	"normalityReset", "startCutscene25", "startCutscene26", "startCutscene27", "startCutscene28",
	"startCutscene29", "scrapCore", "starmetalReset", "starmetalResetAgain", "generatorReset",
	"generateSelection", "addGrass", "petButton7", "evoBanner", "paragonBanner",
	"gemReset", "ordinalDisplay", "powerBase", "powerReset", "coreXPCalc",
	"generateCelestialite", "lootCelestialite", "startCutscene30", "startCutscene31", "startCutscene32",
	"startCutscene33", "startCutscene34", "resetFightCooldown", "starReset", "legendarySummon",
	"generatePhase1Attack", "generatePhase2Attack", "startCutscene35", "startCutscene36", "startCutscene37",
	"startCutscene38", "startCutscene39", "cookieClick", "generateFlower", "generateMult", "flowerClick",
	"selectCelestialites", "petDeath", "celestialiteDeath", "petAbility", "celestialiteAbility",
	"arriveAtStar", "spaceEnergyReset", "coinFlip", "randomizeSegments", "spinWheel", "spinSlots", "evaluateRewards",
	"slotReset", "enhanceReset", "cardReset", "cardDraw", "startGame", "endGame", "resetCreation", "timeRadiationReset", "spaceRadiationReset",
	"diamondDustReset",
	"hopeEssenceReset", "rageEssenceReset",
	"mindRadiationReset", "heartRadiationReset", "hopeRageLevelReset",
	"openChest",
	"checkAchs",
	"levelableButtonStyle",
	"prismReset", "blueshiftReset", "starlightReset", "timeCapsuleReset", "createMultiverseMapConnection", "createClickableConnection",
	"makeProject", "makeLightWell", "makePrismFountain", "makeWellFountain", "makeStarlightFountain", "getTimeReq", "getTimeCapsuleReq", "getTimeSpeed", "lightGain",
]

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	return false
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(1)
	return gain
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
	//bools
	startedGame: false,
	buyMax: false,

	//meta stuff
	gain: new Decimal(0),
	universe: "U1",
	musuniverse: "U1",
	hideMenu: true,
}}

// Display extra things at the top of the page
var displayThings = [
]

// Determines when the game "ends"
function isEndgame() {
	return player.points.gte(new Decimal("e280000000"))
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(3600) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
	if (oldVersion == "1.3" || oldVersion == "1.2.1" || oldVersion == "1.2" || oldVersion == "1.1.2" || oldVersion == "1.1.1" || oldVersion == "1.1" || oldVersion == "1.0") {
		// Fix dimension content
		if (oldVersion != "1.3") {
			setBuyableAmount("ad", 2, player.ad.dimBoostAmount)
			setBuyableAmount("ad", 3, player.ad.galaxyAmount)
			setBuyableAmount("id", 1, player.id.dimensionUnlockAmount)
			setBuyableAmount("id", 11, player.id.dimensionsPurchased[0])
			setBuyableAmount("id", 12, player.id.dimensionsPurchased[1])
			setBuyableAmount("id", 13, player.id.dimensionsPurchased[2])
			setBuyableAmount("id", 14, player.id.dimensionsPurchased[3])
			setBuyableAmount("id", 15, player.id.dimensionsPurchased[4])
			setBuyableAmount("id", 16, player.id.dimensionsPurchased[5])
			setBuyableAmount("id", 17, player.id.dimensionsPurchased[6])
			setBuyableAmount("id", 18, player.id.dimensionsPurchased[7])
		}
		// Prevent old save factor buyables from being over cap
		for (let i = 1; i < 9; i++) {
			if (getBuyableAmount("f", i).gt(2500)) setBuyableAmount("f", i, 2500)
        }
		for (let i = 11; i < 20; i++) {
			if (getBuyableAmount("f", i).gt(2500)) setBuyableAmount("f", i, 2500)
        }
		for (let i = 21; i < 30; i++) {
            if (getBuyableAmount("f", i).gt(2500)) setBuyableAmount("f", i, 2500)
        }
        for (let i = 31; i < 37; i++) {
            if (getBuyableAmount("f", i).gt(2500)) setBuyableAmount("f", i, 2500)
        }

		// Prevent old save tree buyables from being over cap
		if (getBuyableAmount("t", 11).gt(5000)) setBuyableAmount("t", 11, 5000)
		if (getBuyableAmount("t", 12).gt(1000)) setBuyableAmount("t", 12, 1000)
		if (getBuyableAmount("t", 13).gt(5000)) setBuyableAmount("t", 13, 5000)
		for (let i = 14; i < 19; i++) {
			if (getBuyableAmount("t", i).gt(1000)) setBuyableAmount("t", i, 1000)
		}

		// Prevent old save grass buyables from being over cap
		if (getBuyableAmount("g", 11).gt(1000)) setBuyableAmount("g", 11, 1000)
		if (getBuyableAmount("g", 12).gt(200)) setBuyableAmount("g", 12, 200)
		if (getBuyableAmount("g", 13).gt(5)) setBuyableAmount("g", 13, 5)
		if (getBuyableAmount("g", 14).gt(1000)) setBuyableAmount("g", 14, 1000)
		if (getBuyableAmount("g", 15).gt(1000)) setBuyableAmount("g", 15, 1000)
		if (getBuyableAmount("g", 16).gt(1000)) setBuyableAmount("g", 16, 1000)

		// Fix Pet Content
		for (let i = 0; i < player.cb.commonPetAmounts.length; i++) {
			setLevelableAmount("pet", i+101, player.cb.commonPetLevels[i]);
			setLevelableXP("pet", i+101, player.cb.commonPetAmounts[i]);
		}
		for (let i = 0; i < player.cb.uncommonPetAmounts.length; i++) {
			setLevelableAmount("pet", i+201, player.cb.uncommonPetLevels[i]);
			setLevelableXP("pet", i+201, player.cb.uncommonPetAmounts[i]);
		}
		for (let i = 0; i < player.cb.rarePetAmounts.length; i++) {
			setLevelableAmount("pet", i+301, player.cb.rarePetLevels[i]);
			setLevelableXP("pet", i+301, player.cb.rarePetAmounts[i]);
		}
		for (let i = 0; i < 3; i++) {
			setLevelableAmount("pet", i+401, player.cb.epicPetLevels[i]);
			setLevelableXP("pet", i+401, player.cb.epicPetFragments[i]);
		}
		setLevelableAmount("pet", 404, player.cb.epicPetLevels[3])
		setLevelableAmount("pet", 405, player.cb.epicPetLevels[4])
		setLevelableAmount("pet", 406, player.cb.epicPetLevels[5])
		player.pet.singularityFragments = new Decimal(player.cb.epicPetFragments[3])
		
		player.pet.lastDicePetRoll = new Decimal(player.cb.lastDicePetRoll)
		player.pet.highestDicePetCombo = new Decimal(player.cb.highestDicePetCombo)
		player.pet.dicePetCombo = new Decimal(player.cb.dicePetCombo)
		player.pet.dicePetPointsGain = new Decimal(player.cb.dicePetPointsGain)

		setLevelableAmount("pet", 1103, player.cb.evolvedLevels[0])
		setLevelableAmount("pet", 1204, player.cb.evolvedLevels[1])
		setLevelableAmount("pet", 1203, player.cb.evolvedLevels[2])
		setLevelableAmount("pet", 1101, player.cb.evolvedLevels[3])
		setLevelableAmount("pet", 1202, player.cb.evolvedLevels[4])
		setLevelableAmount("pet", 1302, player.cb.evolvedLevels[5])
		setLevelableAmount("pet", 1106, player.cb.evolvedLevels[6])
		setLevelableAmount("pet", 1303, player.cb.evolvedLevels[7])
		setLevelableAmount("pet", 1206, player.cb.evolvedLevels[8])
		setLevelableAmount("pet", 1104, player.cb.evolvedLevels[9])
		setLevelableAmount("pet", 1205, player.cb.evolvedLevels[10])

		if (typeof player.d.diceEffects[14] == "object") {
			if (player.d.diceEffects[14].gt(100)) player.d.diceEffects[14] = new Decimal(100)
		}
		if (typeof player.rf.abilityEffects[7] == "object") {
			if (player.rf.abilityEffects[7].gt(1000)) player.rf.abilityEffects[7] = new Decimal(1000)
		}

		return
	}
	if (oldVersion < 161) {
		if (player.points.gt("1e100000")) {
			layers.bigc.crunch()
		}
		if (player.ad.antimatter.gt(player.ad.antimatterPerSecond.mul(1e100))) {
			layers.ta.negativeInfinityReset()
		}
	}
	if (oldVersion < 180) {
		if (typeof player.d.diceEffects[13] == "object") {
			if (player.d.diceEffects[13].gt(10000)) player.d.diceEffects[13] = new Decimal(10000)
		}
		if (typeof player.d.diceEffects[14] == "object") {
			if (player.d.diceEffects[14].gt(100)) player.d.diceEffects[14] = new Decimal(100)
		}
		if (player.rf.abilityEffects[7].gt(1000)) player.rf.abilityEffects[7] = new Decimal(1000)
		if (player.id.infinityPower.gte(1e300)) player.id.infinityPower = new Decimal(1e300)
		if (player.sd.singularityPower.gte(1e300)) player.sd.singularityPower = new Decimal(1e300)
		if (player.m.mods.gte(1e100)) player.m.mods = new Decimal(1e100)
		if (player.pol.pollinators.gte(1e100)) player.pol.pollinators = new Decimal(1e100)
		if (player.cb.level.gte(100000)) player.cb.level = new Decimal(100000)
		if (player.cb.highestLevel.gte(100000)) player.cb.level = new Decimal(100000)
		if (player.cb.XPBoost.gte(100000)) player.cb.XPBoost = new Decimal(100000)
		if (player.cb.xp.gte(50000000)) player.cb.xp = new Decimal(50000000)
		if (player.cb.totalxp.gte(2.23e12)) player.cb.totalxp = new Decimal(2.23e12)
		if (!player.pet.singularityFragments) player.pet.singularityFragments = new Decimal(0)
		player.pet.highestDicePetCombo = new Decimal(player.pet.highestDicePetCombo)
		player.cb.evolutionShards = new Decimal(player.cb.evolutionShards).floor()
		player.cb.paragonShards = new Decimal(player.cb.paragonShards).floor()
		if (player.re != undefined) {
			player.hrm.realmEssence = new Decimal(player.re.halterEssence)
			player.hrm.totalRealmEssence = new Decimal(player.re.halterEssence)
		}
		for (let prop in player.ip.buyables) {
			if (getBuyableAmount("ip", prop).gt(layers.ip.buyables[prop].purchaseLimit())) setBuyableAmount("ip", prop, layers.ip.buyables[prop].purchaseLimit())
		}
		for (let prop in player.id.buyables) {
			if (getBuyableAmount("id", prop).gt(layers.id.buyables[prop].purchaseLimit())) setBuyableAmount("id", prop, layers.id.buyables[prop].purchaseLimit())
		}
		for (let prop in player.om.buyables) {
			if (getBuyableAmount("om", prop).gt(layers.om.buyables[prop].purchaseLimit())) setBuyableAmount("om", prop, layers.om.buyables[prop].purchaseLimit())
		}
		for (let prop in player.ca.buyables) {
			if (getBuyableAmount("ca", prop).gt(layers.ca.buyables[prop].purchaseLimit())) setBuyableAmount("ca", prop, layers.ca.buyables[prop].purchaseLimit())
		}
		for (let prop in player.fu.buyables) {
			if (getBuyableAmount("fu", prop).gt(layers.fu.buyables[prop].purchaseLimit())) setBuyableAmount("fu", prop, layers.fu.buyables[prop].purchaseLimit())
		}
		setBuyableAmount("sma", 12, new Decimal(getBuyableAmount("sma", 12).mul(2)))

		if (player.le.punchcardsXP != undefined) {
			setLevelableXP("pu", 101, new Decimal(player.le.punchcardsXP[0]))
			setLevelableXP("pu", 201, new Decimal(player.le.punchcardsXP[1]))
			setLevelableXP("pu", 102, new Decimal(player.le.punchcardsXP[2]))
			setLevelableXP("pu", 103, new Decimal(player.le.punchcardsXP[3]))
			setLevelableXP("pu", 104, new Decimal(player.le.punchcardsXP[4]))
			setLevelableXP("pu", 105, new Decimal(player.le.punchcardsXP[5]))
			setLevelableXP("pu", 202, new Decimal(player.le.punchcardsXP[6]))
			setLevelableXP("pu", 106, new Decimal(player.le.punchcardsXP[7]))
			setLevelableXP("pu", 107, new Decimal(player.le.punchcardsXP[8]))
			setLevelableXP("pu", 203, new Decimal(player.le.punchcardsXP[9]))
			setLevelableXP("pu", 204, new Decimal(player.le.punchcardsXP[10]))
			setLevelableXP("pu", 108, new Decimal(player.le.punchcardsXP[11]))
			setLevelableXP("pu", 205, new Decimal(player.le.punchcardsXP[12]))
			setLevelableXP("pu", 206, new Decimal(player.le.punchcardsXP[13]))
			setLevelableXP("pu", 301, new Decimal(player.le.punchcardsXP[14]))
			setLevelableXP("pu", 302, new Decimal(player.le.punchcardsXP[15]))
			setLevelableXP("pu", 207, new Decimal(player.le.punchcardsXP[16]))
			setLevelableXP("pu", 109, new Decimal(player.le.punchcardsXP[17]))
			setLevelableXP("pu", 303, new Decimal(player.le.punchcardsXP[18]))
			setLevelableXP("pu", 304, new Decimal(player.le.punchcardsXP[19]))

			setLevelableAmount("pu", 101, new Decimal(player.le.punchcardsLevels[0]).sub(1).min(10))
			setLevelableAmount("pu", 201, new Decimal(player.le.punchcardsLevels[1]).sub(1).min(10))
			setLevelableAmount("pu", 102, new Decimal(player.le.punchcardsLevels[2]).sub(1).min(10))
			setLevelableAmount("pu", 103, new Decimal(player.le.punchcardsLevels[3]).sub(1).min(10))
			setLevelableAmount("pu", 104, new Decimal(player.le.punchcardsLevels[4]).sub(1).min(10))
			setLevelableAmount("pu", 105, new Decimal(player.le.punchcardsLevels[5]).sub(1).min(10))
			setLevelableAmount("pu", 202, new Decimal(player.le.punchcardsLevels[6]).sub(1).min(10))
			setLevelableAmount("pu", 106, new Decimal(player.le.punchcardsLevels[7]).sub(1).min(10))
			setLevelableAmount("pu", 107, new Decimal(player.le.punchcardsLevels[8]).sub(1).min(10))
			setLevelableAmount("pu", 203, new Decimal(player.le.punchcardsLevels[9]).sub(1).min(10))
			setLevelableAmount("pu", 204, new Decimal(player.le.punchcardsLevels[10]).sub(1).min(10))
			setLevelableAmount("pu", 108, new Decimal(player.le.punchcardsLevels[11]).sub(1).min(10))
			setLevelableAmount("pu", 205, new Decimal(player.le.punchcardsLevels[12]).sub(1).min(10))
			setLevelableAmount("pu", 206, new Decimal(player.le.punchcardsLevels[13]).sub(1).min(10))
			setLevelableAmount("pu", 301, new Decimal(player.le.punchcardsLevels[14]).sub(1).min(10))
			setLevelableAmount("pu", 302, new Decimal(player.le.punchcardsLevels[15]).sub(1).min(10))
			setLevelableAmount("pu", 207, new Decimal(player.le.punchcardsLevels[16]).sub(1).min(10))
			setLevelableAmount("pu", 109, new Decimal(player.le.punchcardsLevels[17]).sub(1).min(10))
			setLevelableAmount("pu", 303, new Decimal(player.le.punchcardsLevels[18]).sub(1).min(10))
			setLevelableAmount("pu", 304, new Decimal(player.le.punchcardsLevels[19]).sub(1).min(10))
		}
		
		
		player.cs.scraps.point.amount = new Decimal(player.cs.resourceCoreScraps[0]).abs()
		player.cs.scraps.factor.amount = new Decimal(player.cs.resourceCoreScraps[1]).abs()
		player.cs.scraps.prestige.amount = new Decimal(player.cs.resourceCoreScraps[2]).abs()
		player.cs.scraps.tree.amount = new Decimal(player.cs.resourceCoreScraps[3]).abs()
		player.cs.scraps.grass.amount = new Decimal(player.cs.resourceCoreScraps[4]).abs()
		player.cs.scraps.grasshopper.amount = new Decimal(player.cs.resourceCoreScraps[5]).abs()
		player.cs.scraps.code.amount = new Decimal(player.cs.resourceCoreScraps[6]).abs()
		player.cs.scraps.dice.amount = new Decimal(player.cs.resourceCoreScraps[7]).abs()
		player.cs.scraps.rocket.amount = new Decimal(player.cs.resourceCoreScraps[8]).abs()
		player.cs.scraps.antimatter.amount = new Decimal(player.cs.resourceCoreScraps[9]).abs()
		player.cs.scraps.infinity.amount = new Decimal(player.cs.resourceCoreScraps[10]).abs()
		player.cs.scraps.checkback.amount = new Decimal(player.cs.paragonScraps).abs()
	}

	if (oldVersion < 185) {
		if (!player.cp.cantepocalypseActive) {
			player.universe = "U1"
		} else {
			player.universe = "A1"
		}
		setBuyableAmount("ep2", 11, new Decimal(0))
		setBuyableAmount("ep2", 12, new Decimal(0))
		setBuyableAmount("ep2", 13, new Decimal(0))
	}

	if (oldVersion < 190) {
		if (player.hbl.boosterLevels) {
			for (let i = 0; i < player.hbl.boosterLevels.length; i++) {
				player.hbl.boosters[i].level = new Decimal(player.hbl.boosterLevels[i])
				player.hbl.boosters[i].xp = new Decimal(player.hbl.boosterXP[i])
			}
		}
		if (player.tad.activeChallenge) player.tad.activeChallenge = null
		if (player.cap.cantepocalypseUnlock) player.ca.cantepocalypseUnlock = player.cap.cantepocalypseUnlock
		if (player.hpu.purifier) {
			for (let i = 0; i < player.hpu.purifier.length; i++) {
				player.hpu.purifiers[i].amount = new Decimal(player.hpu.purifier[i])
			}
		}
		for (let i in player.d.boosterEffects) {
			player.d.boosterEffects[i] = new Decimal(player.d.diceEffects[i])
		}
		for (let i in player.tad.buyables) {
            player.tad.buyables[i] = new Decimal(0)
        }
		for (let i in player.pet.levelables) {
			if (player.pet.levelables[i][0].gt(10)) player.pet.levelables[i][0] = new Decimal(10)
		}
		for (let i in player.ir.levelables) {
			if (player.ir.levelables[i][0].gt(50)) player.ir.levelables[i][0] = new Decimal(50)
		}
		player.ev2.buyables[101] = new Decimal(player.ev2.buyables[13])
		player.ev2.buyables[102] = new Decimal(player.ev2.buyables[14])
		player.ev2.buyables[111] = new Decimal(player.ev2.buyables[15])
		player.ev2.buyables[112] = new Decimal(player.ev2.buyables[16])
		player.ev2.buyables[121] = new Decimal(player.ev2.buyables[17])
		player.ev2.buyables[122] = new Decimal(player.ev2.buyables[18])
		player.ev2.buyables[131] = new Decimal(player.ev2.buyables[11])
		player.ev2.buyables[132] = new Decimal(player.ev2.buyables[12])
		player.ev2.buyables[141] = new Decimal(player.ev2.buyables[21])
		player.ev2.buyables[142] = new Decimal(player.ev2.buyables[22])
		player.ev2.buyables[151] = new Decimal(player.ev2.buyables[23])
		player.ev2.buyables[152] = new Decimal(player.ev2.buyables[24])
		player.ev2.buyables[161] = new Decimal(player.ev2.buyables[25])
		player.ev2.buyables[162] = new Decimal(player.ev2.buyables[26])
		player.ev2.buyables[171] = new Decimal(player.ev2.buyables[27])
		player.ev2.buyables[172] = new Decimal(player.ev2.buyables[28])
		// REFUNDS
		if (typeof player.cb.totalAutomationShards != "undefined") {
			player.cb.petPoints = player.cb.petPoints.add(new Decimal(player.cb.totalAutomationShards).pow(0.5).mul(20000))
        	doPopup("none", "+" + formatWhole(new Decimal(player.cb.totalAutomationShards).pow(0.5).mul(20000)) + " pet points!", "REFUND", 5, "#A2D800", "resources/petPoint.png")
		}
		let evoRefund = new Decimal(0)
		if (getBuyableAmount("cb", 21)) evoRefund = evoRefund.add(Decimal.sumGeometricSeries(getBuyableAmount("cb", 21), 6, 1.5, 0).floor())
		if (getBuyableAmount("ev4", 11)) evoRefund = evoRefund.add(Decimal.sumGeometricSeries(getBuyableAmount("ev4", 11), 1, 1.2, 0).floor())
		if (evoRefund.gt(0)) {
			player.cb.evolutionShards = player.cb.evolutionShards.add(evoRefund)
    		doPopup("none", "+" + formatWhole(evoRefund) + " Evolution Shard!", "REFUND", 5, "#d487fd", "resources/evoShard.png")
		}
		let paraRefund = new Decimal(0)
		if (getBuyableAmount("ev4", 12)) paraRefund = paraRefund.add(Decimal.sumGeometricSeries(getBuyableAmount("ev4", 12), 1, 1.1, 0).floor())
		if (paraRefund.gt(0)) {
			player.cb.paragonShards = player.cb.paragonShards.add(paraRefund)
            doPopup("none", "+" + formatWhole(paraRefund) + " Paragon Shard!", "REFUND", 5, "#4c64ff", "resources/paragonShard.png")
		}
	}
	if (oldVersion < 190.1) {
		if (options.theme == "aqua") options.theme = "default"
		if (player.c.cutscenes) {
			player.c.cutscenes = {}
			if (player.ca.unlockedCante) player.c.cutscenes["U2-Tav-End"] = 2
		}
		if (player.ep3) {
			player.sp.kresPoints = new Decimal(player.ep3.kresPoints)
			player.sp.navPoints = new Decimal(player.ep4.navPoints)
			player.sp.selPoints = new Decimal(player.ep5.selPoints)

			player.sp.buyables[11] = new Decimal(player.ep3.buyables[11])
			player.sp.buyables[12] = new Decimal(player.ep3.buyables[2])
			player.sp.buyables[14] = new Decimal(player.ep3.buyables[12])
			player.sp.buyables[15] = new Decimal(player.ep3.buyables[13])
			player.sp.buyables[21] = new Decimal(player.ep4.buyables[11])
			player.sp.buyables[22] = new Decimal(player.ep4.buyables[1])
			player.sp.buyables[24] = new Decimal(player.ep4.buyables[12])
			player.sp.buyables[25] = new Decimal(player.ep4.buyables[13])
			player.sp.buyables[31] = new Decimal(player.ep5.buyables[11])
			player.sp.buyables[32] = new Decimal(player.ep5.buyables[3])
			player.sp.buyables[34] = new Decimal(player.ep5.buyables[12])
			player.sp.buyables[35] = new Decimal(player.ep5.buyables[13])
		}
	}
	if (oldVersion < 190.2) {
		if (player.tab == "ba") player.tab = "i"
		// Matos Variables
		if (player.ma.matosDefeated) player.matosLair.milestone[25] = 1
		if (player.ma.matosUnlock) {
			player.bh.unlockConditions.done = player.ma.matosUnlock
			if (player.bh.unlockConditions.done) player.subtabs["bh"]["stuff"] = "party"
		}
		if (player.ma.matosUnlockConditions) {
			player.bh.unlockConditions.core = player.ma.matosUnlockConditions[0]
			player.bh.unlockConditions.level = player.ma.matosUnlockConditions[1]
			player.bh.unlockConditions.replicanti = player.ma.matosUnlockConditions[2]
			player.bh.unlockConditions.points = player.ma.matosUnlockConditions[3]
		}
		player.depth1.gloomingUmbrite = new Decimal(player.ma.commonMatosFragments).floor()
		player.depth1.dimUmbrite = Decimal.pow(player.ma.commonMatosFragments, 0.7).floor()
		player.depth2.faintUmbrite = new Decimal(player.ma.rareMatosFragments).floor()
		player.depth2.clearUmbrite = Decimal.pow(player.ma.rareMatosFragments, 0.7).floor()
		player.depth3.vividUmbrite = new Decimal(player.ma.epicMatosFragments).floor()
		player.depth3.lustrousUmbrite = Decimal.pow(player.ma.epicMatosFragments, 0.7).floor()
		player.bh.darkEssence = Decimal.pow(player.ma.legendaryMatosFragments, 1.5).floor()
		// Depth 1
		player.depth1.highestCombo = new Decimal(player.ma.bestComboDepth1).min(250)
		for (let i in player.depth1.milestone) {
			if (player.depth1.highestCombo.gte(i)) player.depth1.milestone[i] = 1
		}
		if (hasUpgrade("ma", 11)) player.depth1.upgrades.push(1)
		if (hasUpgrade("ma", 12)) player.depth1.upgrades.push(2)
		if (hasUpgrade("ma", 13)) player.depth1.upgrades.push(3)
		if (hasUpgrade("ma", 19)) player.depth1.upgrades.push(5)
		if (hasUpgrade("ma", 14)) player.depth1.upgrades.push(6)
		player.depth1.buyables[1] = new Decimal(player.ma.buyables[14]).div(5).floor()
		player.depth1.buyables[2] = new Decimal(player.ma.buyables[21]).div(5).floor()
		player.depth1.buyables[3] = new Decimal(player.ma.buyables[24]).div(10).floor()
		player.depth1.buyables[4] = new Decimal(player.ma.buyables[33])

		// Depth 2
		player.depth2.highestCombo = new Decimal(player.ma.bestComboDepth2).min(250)
		for (let i in player.depth2.milestone) {
			if (player.depth2.highestCombo.gte(i)) player.depth2.milestone[i] = 1
		}
		if (hasUpgrade("ma", 23)) player.depth2.upgrades.push(1)
		if (hasUpgrade("ma", 24)) player.depth2.upgrades.push(2)
		if (hasUpgrade("ma", 25)) player.depth2.upgrades.push(3)
		if (hasUpgrade("ma", 22)) player.depth2.upgrades.push(5)
		if (hasUpgrade("ma", 21)) player.depth2.upgrades.push(6)
		player.depth2.buyables[1] = new Decimal(player.ma.buyables[15]).div(5).floor()
		player.depth2.buyables[3] = new Decimal(player.ma.buyables[32]).div(2.5).floor()
		player.depth2.buyables[4] = new Decimal(player.ma.buyables[23]).div(10).floor()

		// Depth 3
		player.depth3.highestCombo = new Decimal(player.ma.bestComboDepth3).min(250)
		for (let i in player.depth3.milestone) {
			if (player.depth3.highestCombo.gte(i)) player.depth3.milestone[i] = 1
		}
		if (hasUpgrade("ma", 29)) player.depth3.upgrades.push(5)
		if (hasUpgrade("ma", 30)) player.depth3.upgrades.push(6)
		player.depth3.buyables[1] = new Decimal(player.ma.buyables[16]).div(5).floor()
		player.depth3.buyables[2] = new Decimal(player.ma.buyables[17]).div(5).floor().min(20)
		player.depth3.buyables[3] = new Decimal(player.ma.buyables[31]).div(2.5).floor()
		player.depth3.buyables[4] = new Decimal(player.ma.buyables[34])

		// CB Fighting
		if (player.fi) {
			player.stagnantSynestia.temporalDust = new Decimal(player.fi.temporalDust).floor()
			player.stagnantSynestia.temporalShard = new Decimal(player.fi.temporalShards).floor()
			player.stagnantSynestia.highestCombo = new Decimal(player.fi.tier1BestWave).min(100)
			for (let i in player.stagnantSynestia.milestone) {
				if (player.stagnantSynestia.highestCombo.gte(i)) player.stagnantSynestia.milestone[i] = 1
			}
			if (hasUpgrade("fi", 13)) player.stagnantSynestia.upgrades.push(5)
			if (hasMilestone("fi", 103)) player.stagnantSynestia.upgrades.push(6)
		}
		if (hasUpgrade("ev8", 23)) player.ev8.upgrades.push(25)

		// AD BALANCING
		if (player.cs && player.cs.scraps.antimatter.effect.gte(1)) player.cs.scraps.antimatter.effect = new Decimal(0)
	}
	if (oldVersion < 190.21) player.m.buyables[15] = Decimal.min(player.m.buyables[15], 50)
	if (oldVersion < 190.25) {
		if (player.sme.buyables[135]) player.darkTemple.buyables[1005] = new Decimal(player.sme.buyables[135])
		if (player.sme.buyables[136]) player.darkTemple.buyables[1007] = new Decimal(player.sme.buyables[136])
	}
	if (oldVersion < 11400) {

		if (player.s.singularities.gt(1e9)) player.s.singularities = new Decimal(player.s.singularities).div(1e9).log(10).add(1).mul(1e9);
		if (player.s.singularityPoints.gt("1e7500")) player.s.singularityPoints = new Decimal(player.s.singularityPoints).div("1e7500").pow(0.1).mul("1e7500");
		if (player.s.highestSingularityPoints.gt("1e7500")) player.s.highestSingularityPoints = new Decimal(player.s.highestSingularityPoints).div("1e7500").pow(0.1).mul("1e7500");
		if (player.in.infinityPoints.gt("1e100000")) player.in.infinityPoints = new Decimal(player.in.infinityPoints).div("1e100000").pow(0.1).mul("1e100000");
		if (player.in.infinities.gt("1e250")) player.in.infinities = new Decimal(player.in.infinities).div("1e250").pow(0.1).mul("1e250");
		if (player.gh.steel.gt("1e25000")) player.gh.steel = new Decimal(player.gh.steel).div("1e25000").pow(0.1).mul("1e25000");
		if (player.rf.rocketFuel.gt("1e50000")) player.rf.rocketFuel = new Decimal(player.rf.rocketFuel).div("1e50000").pow(0.1).mul("1e50000");
		if (player.au2.stars.gt(1e40)) player.au2.stars = new Decimal(player.au2.stars).div(1e40).log(10).add(1).mul(1e40);
		if (player.ir.spaceRock.gt(1e9)) player.ir.spaceRock = new Decimal(player.ir.spaceRock).div(1e9).log(10).add(1).mul(1e9);
		if (player.ir.spaceGem.gt(1e5)) player.ir.spaceGem = new Decimal(player.ir.spaceGem).div(1e5).log(10).add(1).mul(1e5);
		if (player.i.pylonEnergy.gt(1e36)) player.i.pylonEnergy = new Decimal(player.i.pylonEnergy).div(1e36).log(10).add(1).mul(1e36);
		if (player.in.pylonEnergy.gt(1e240)) player.in.pylonEnergy = new Decimal(player.in.pylonEnergy).div(1e240).log(10).add(1).mul(1e240);
		player.ep1.buyables[11] = new Decimal(player.ep1.buyables[11]).mul(4).ceil()
		player.ep1.buyables[12] = new Decimal(player.ep1.buyables[12]).mul(0.4).ceil()
		player.ep1.buyables[13] = new Decimal(player.ep1.buyables[13]).mul(0.2).ceil()

		if (player.ir.iriditeDefeated) {
			player.spaceZone1.highestLevel = new Decimal(20)
			player.spaceZone2.highestLevel = new Decimal(20)
			player.iriditeZone.highestLevel = new Decimal(20)
		}
		if (player.bl.noxDefeated && player.bl.upgrades.indexOf(11) == -1) {
			player.bl.upgrades.push(11)
			player.bloodZone1.highestLevel = new Decimal(20)
		}

		if (player.cs.scraps.point.amount.gt(1e27)) player.cs.scraps.point.amount = new Decimal(player.cs.scraps.point.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.factor.amount.gt(1e27)) player.cs.scraps.factor.amount = new Decimal(player.cs.scraps.factor.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.prestige.amount.gt(1e27)) player.cs.scraps.prestige.amount = new Decimal(player.cs.scraps.prestige.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.tree.amount.gt(1e27)) player.cs.scraps.tree.amount = new Decimal(player.cs.scraps.tree.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.grass.amount.gt(1e27)) player.cs.scraps.grass.amount = new Decimal(player.cs.scraps.grass.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.grasshopper.amount.gt(1e27)) player.cs.scraps.grasshopper.amount = new Decimal(player.cs.scraps.grasshopper.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.code.amount.gt(1e27)) player.cs.scraps.code.amount = new Decimal(player.cs.scraps.code.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.dice.amount.gt(1e27)) player.cs.scraps.dice.amount = new Decimal(player.cs.scraps.dice.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.rocket.amount.gt(1e27)) player.cs.scraps.rocket.amount = new Decimal(player.cs.scraps.rocket.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.antimatter.amount.gt(1e27)) player.cs.scraps.antimatter.amount = new Decimal(player.cs.scraps.antimatter.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.infinity.amount.gt(1e27)) player.cs.scraps.infinity.amount = new Decimal(player.cs.scraps.infinity.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.checkback.amount.gt(1e27)) player.cs.scraps.checkback.amount = new Decimal(player.cs.scraps.checkback.amount).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.radioactive.amount.gt(1e27)) player.cs.scraps.radioactive.amount = new Decimal(player.cs.scraps.radioactive.amount).div(1e27).log(10).add(1).mul(1e27);

		if (player.cs.scraps.point.gain.gt(1e27)) player.cs.scraps.point.gain = new Decimal(player.cs.scraps.point.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.factor.gain.gt(1e27)) player.cs.scraps.factor.gain = new Decimal(player.cs.scraps.factor.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.prestige.gain.gt(1e27)) player.cs.scraps.prestige.gain = new Decimal(player.cs.scraps.prestige.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.tree.gain.gt(1e27)) player.cs.scraps.tree.gain = new Decimal(player.cs.scraps.tree.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.grass.gain.gt(1e27)) player.cs.scraps.grass.gain = new Decimal(player.cs.scraps.grass.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.grasshopper.gain.gt(1e27)) player.cs.scraps.grasshopper.gain = new Decimal(player.cs.scraps.grasshopper.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.code.gain.gt(1e27)) player.cs.scraps.code.gain = new Decimal(player.cs.scraps.code.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.dice.gain.gt(1e27)) player.cs.scraps.dice.gain = new Decimal(player.cs.scraps.dice.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.rocket.gain.gt(1e27)) player.cs.scraps.rocket.gain = new Decimal(player.cs.scraps.rocket.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.antimatter.gain.gt(1e27)) player.cs.scraps.antimatter.gain = new Decimal(player.cs.scraps.antimatter.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.infinity.gain.gt(1e27)) player.cs.scraps.infinity.gain = new Decimal(player.cs.scraps.infinity.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.checkback.gain.gt(1e27)) player.cs.scraps.checkback.gain = new Decimal(player.cs.scraps.checkback.gain).div(1e27).log(10).add(1).mul(1e27);
		if (player.cs.scraps.radioactive.gain.gt(1e27)) player.cs.scraps.radioactive.gain = new Decimal(player.cs.scraps.radioactive.gain).div(1e27).log(10).add(1).mul(1e27);
		
		if (player.ir.levelables[1][0].gt(55)) player.ir.levelables[1][0] = new Decimal(55);
		if (player.ir.levelables[2][0].gt(55)) player.ir.levelables[2][0] = new Decimal(55);
		if (player.ir.levelables[3][0].gt(55)) player.ir.levelables[3][0] = new Decimal(55);
		if (player.ir.levelables[4][0].gt(55)) player.ir.levelables[4][0] = new Decimal(55);
		if (player.ir.levelables[5][0].gt(55)) player.ir.levelables[5][0] = new Decimal(55);
		if (player.ir.levelables[6][0].gt(55)) player.ir.levelables[6][0] = new Decimal(55);
		if (player.ir.levelables[7][0].gt(55)) player.ir.levelables[7][0] = new Decimal(55);
		if (player.ir.levelables[8][0].gt(50)) player.ir.levelables[8][0] = new Decimal(50);
		if (player.ir.levelables[9][0].gt(55)) player.ir.levelables[9][0] = new Decimal(55);
		for (let i = player.ir.upgrades.length - 1; i >= 0; i--) {
			if (typeof player.ir.upgrades[i] === "string") player.ir.upgrades.splice(i, 1);
			if (player.ir.upgrades[i] === null) player.ir.upgrades.splice(i, 1);
		}

		player.bl.buyables[11] =  new Decimal(player.bl.buyables[11]).mul(0.4).ceil()
		player.bl.buyables[12] =  new Decimal(player.bl.buyables[12]).mul(0.2).ceil()
		player.bl.buyables[13] =  new Decimal(player.bl.buyables[13]).mul(0.4).ceil()
		player.bl.buyables[14] =  new Decimal(player.bl.buyables[14]).mul(0.4).ceil()
		player.bl.buyables[15] =  new Decimal(player.bl.buyables[34]).mul(40/25).ceil()
		player.bl.buyables[16] =  new Decimal(player.bl.buyables[11]).mul(0.4).ceil()

		player.bl.buyables[101] = new Decimal(player.bl.buyables[31]).mul(30/50).ceil()
		player.bl.buyables[102] = new Decimal(player.bl.buyables[32]).mul(30/50).ceil()
		player.bl.buyables[103] = new Decimal(player.bl.buyables[33]).mul(30/25).ceil()

		player.cbs.buyables[101] = new Decimal(player.cbs.buyables[21])
		player.cbs.buyables[102] = new Decimal(player.cbs.buyables[22])
		player.cbs.buyables[103] = new Decimal(player.cbs.buyables[23])
		player.cbs.buyables[21] = new Decimal(0)
		player.cbs.buyables[22] = new Decimal(0)
		player.cbs.buyables[23] = new Decimal(0)
	}
	if (oldVersion < 11401) {
		player.sdim.starPower = new Decimal(player.st.starPower)
		player.sdim.dimensionAmounts = player.st.dimensionAmounts
		player.sdim.dimensionsTimer = player.st.dimensionsTimer
		player.sdim.dimensionsTimerMax = player.st.dimensionsTimerMax
		player.sdim.dimensionsGain = player.st.dimensionsGain
		player.sdim.dimensionPower = player.st.dimensionPower
		player.sdim.dimensionPowerEffects = player.st.dimensionPowerEffects
		player.sdim.dimensionPowerPerSecond = player.st.dimensionPowerPerSecond
		player.sdim.dimMax = player.st.dimMax
		player.sdim.buyables[1] = new Decimal(player.st.buyables[1])
		player.sdim.buyables[11] = new Decimal(player.st.buyables[11])
		player.sdim.buyables[12] = new Decimal(player.st.buyables[12])
		player.sdim.buyables[13] = new Decimal(player.st.buyables[13])
		player.sdim.buyables[14] = new Decimal(player.st.buyables[14])
		player.sdim.buyables[15] = new Decimal(player.st.buyables[15])
		player.sdim.buyables[16] = new Decimal(player.st.buyables[16])
		player.sdim.buyables[17] = new Decimal(player.st.buyables[17])
		player.sdim.buyables[18] = new Decimal(player.st.buyables[18])

		player.spet.levelables = player.st.levelables
	}
}

function fixOldNaN(oldVersion) {
	if (oldVersion < 190.26 && player && player.en && Decimal.eq(player.en.enhancerLevels[0], NaN)) {
		cleanseUniverse("A1")
		window.location.reload();
	}
}
