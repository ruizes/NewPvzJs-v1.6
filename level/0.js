StartPlantMode = function() {
    oS.GameMode = "plant";
    SelectModal(0);
};

StartZombieMode = function() {
    oS.GameMode = "zombie";
    SelectModal("ZombieMode");
};

ShowModeSelect = function() {
    SetBlock($("dModeSelect"));
    SetNone($("dSurface"));
};

HideModeSelect = function() {
    SetNone($("dModeSelect"));
};

oS.Init({
    PicArr: function() {
        var b = 32,
        a = "images/interface/";
        return [ShadowPNG, a + "Sun.gif", a + "ZombieHand.png", a + "OptionsMenuback" + b + ".png", a + "OptionsBackButton" + b + ".png", a + "Sunflower_trophy" + b + ".png", a + "Surface.png", a + "Help.png", a + "SelectorScreen_WoodSign3_" + b + ".png", a + "SelectorScreen_WoodSign2_" + b + ".png", a + "SelectorScreen_WoodSign1_" + b + ".png", a + "SelectorScreenSurvival_" + b + ".png", a + "SelectorScreen_Almanac_" + b + ".png", a + "Logo.png", b + "LawnCleaner.png", a + "ZombiesWon.png", a + "LargeWave.gif", a + "FinalWave.gif", a + "PrepareGrowPlants.png", a + "PointerUP.gif", a + "PointerDown.gif", a + "Shovel.png", a + "SunBack.png", a + "ShovelBack.png", a + "GrowSoil.gif", a + "GrowSpray.gif", a + "SeedChooser_Background.png", a + "Button.png", a + "Almanac_IndexBack.jpg", a + "Almanac_IndexButton.png", a + "Almanac_CloseButton.png", a + "Almanac_PlantBack.jpg", a + "Almanac_PlantCard.png", a + "Almanac_ZombieBack.jpg", a + "Almanac_ZombieCard.png", a + "ZombiesWon.png", a + "AwardScreen_Back.jpg", a + "trophy.png", a + "splash.png", a + "brain.png", a + "SelectorScreen_Shadow_Adventure.png", a + "SelectorScreen_Shadow_Survival.png", a + "SelectorScreen_Shadow_Challenge.png", "images/interface/Almanac_Ground.jpg", a + "Almanac_ZombieWindow2.png", a + "Challenge_Background.jpg", a + "Challenge.png", a + "BZ.png", a + "PoolCleaner.png", a + "plantshadow32.png", a + "Dave2.gif", a + "Dave.gif", a + "Dave3.gif", a + "SelectorScreenChallenges_32.png", a + "SelectorScreenStartAdventure_32.png", a + "version.png", a + "TowerEntrance.png", a + "Tombstone_mounds.png", a + "Tombstones.png"]
    } (),
    LevelName: "游戏初始界面",
    LevelEName: 0,
    ShowScroll: 1,
    LoadMusic: "The Beginning",
    StartGameMusic: "The Beginning",
    AudioArr: ["losemusic", "winmusic", "groan2", "scream", "awooga", "plantsgarden", "groan1", "groan3", "groan4", "groan5", "groan6", "scream", "siren", "readysetplant", "hugewave", "finalwave", "plant1", "plant2", "plant_water", "seedlift", "points", "buttonclick", "gravebutton", "pause", "shovel", "bleep", "chomp", "chompsoft", "tap", "crazydaveshort1", "crazydavelong1", "crazydavelong2", "crazydavelong3"],
    backgroundImage: "images/interface/logo1.png",
    LoadAccess: function(a) {
        NewEle(0, "div", "width:225px;height:44px;margin:550px 0 0 694px;position:absolute;z-index:1;background:url(images/interface/version.png)", 0, $("tGround"));
        EBody = document.body;
        EElement = document.documentElement;
        EDAll.scrollLeft = 0;
        EDAll.innerHTML += WordUTF8;
        
        var modeSelectHTML = '<div id="dModeSelect" class="WindowFrame" style="display:none;z-index:300;background:url(images/interface/background1.jpg) no-repeat;">' +
            '<div style="position:absolute;top:100px;left:50%;margin-left:-300px;width:600px;height:400px;text-align:center;">' +
            '<div style="font-size:36px;font-weight:bold;color:#FFF;margin-bottom:60px;font-family:方正卡通简体;text-shadow:2px 2px 4px #000;">选择游戏模式</div>' +
            '<div id="btnPlantMode" style="position:absolute;left:50px;top:150px;width:200px;height:150px;cursor:pointer;background:url(images/interface/Challenge.png) no-repeat center;background-size:cover;border-radius:10px;box-shadow:0 4px 8px rgba(0,0,0,0.5);" onmouseover="this.style.transform=\'scale(1.05)\'" onmouseout="this.style.transform=\'scale(1)\'">' +
            '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:24px;font-weight:bold;color:#FC6;font-family:方正卡通简体;text-shadow:1px 1px 2px #000;">植物模式</div>' +
            '<div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);font-size:12px;color:#FFF;font-family:Yahei Mono;">种植植物，防御僵尸</div>' +
            '</div>' +
            '<div id="btnZombieMode" style="position:absolute;right:50px;top:150px;width:200px;height:150px;cursor:pointer;background:url(images/interface/Challenge.png) no-repeat center;background-size:cover;border-radius:10px;box-shadow:0 4px 8px rgba(0,0,0,0.5);" onmouseover="this.style.transform=\'scale(1.05)\'" onmouseout="this.style.transform=\'scale(1)\'">' +
            '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:24px;font-weight:bold;color:#0F0;font-family:方正卡通简体;text-shadow:1px 1px 2px #000;">僵尸模式</div>' +
            '<div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);font-size:12px;color:#FFF;font-family:Yahei Mono;">控制僵尸，吃掉脑子</div>' +
            '</div>' +
            '<div style="position:absolute;bottom:30px;left:50%;transform:translateX(-50%);font-size:14px;color:#AAA;font-family:Yahei Mono;">点击选择开始游戏</div>' +
            '</div></div>';
        
        EDAll.innerHTML += modeSelectHTML;
        
        NewAudio({
            source: "evillaugh"
        }); (function() {
            var b = $("JSProcess"),
            c = $("dProcess2");
            if (b) {
                ($User.Browser.IE ? b.onreadystatechange = function() {
                    b.readyState == "loaded" && ClearChild(b)
                }: b.onload = function() {
                    ClearChild(b)
                },
                b.onerror = function() {
                    ClearChild(this)
                },
                b.src = "" + Math.random());
            }
        })();
        $("dServer") && SetBlock($("dServer"));
        
        oSym.addTask(100, function() {
            var btnPlant = $("btnPlantMode");
            var btnZombie = $("btnZombieMode");
            if (btnPlant) {
                btnPlant.onclick = function() {
                    PlayAudio("buttonclick");
                    StartPlantMode();
                };
            }
            if (btnZombie) {
                btnZombie.onclick = function() {
                    PlayAudio("buttonclick");
                    StartZombieMode();
                };
            }
            ShowModeSelect();
        }, []);
    }
});