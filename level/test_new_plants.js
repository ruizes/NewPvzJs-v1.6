oS.Init({
    PName: [oSunFlower, oPeashooter, oExplosionPea, oSunMine, oCorrosivePumpkin, oWallNut, oCherryBomb],
    ZName: [oZombie, oZombie2, oZombie3, oConeheadZombie, oBucketheadZombie],
    PicArr: ["images/interface/background1.jpg", "images/interface/ZombieNoteSmall.png", "images/interface/ZombieNote1.png"],
    backgroundImage: "images/interface/background1.jpg",
    CanSelectCard: 1,
    LevelName: "新植物测试关卡",
    LvlEName: "test_new_plants",
    LargeWaveFlag: {
        10 : $("imgFlag3"),
        20 : $("imgFlag2"),
        30 : $("imgFlag1")
    },
    SunNum: 1500,
    StartGame: function() {
        StopMusic();
        PlayMusic(oS.LoadMusic = "The Beginning");
        SetVisible($("tdShovel"), $("dFlagMeter"), $("dTop"));
        oS.InitLawnMower();
        PrepareGrowPlants(function() {
            BeginCool();
            oP.AddZombiesFlag();
            SetVisible($("dFlagMeterContent"))
        })
    }
},
{
    AZ: [[oZombie, 3, 1], [oZombie2, 2, 5], [oZombie3, 2, 8], [oConeheadZombie, 3, 10], [oBucketheadZombie, 2, 15]],
    FlagNum: 20,
    FlagToSumNum: {
        a1: [3, 5, 9, 10, 13, 15, 19, 20],
        a2: [1, 2, 3, 6, 4, 5, 10, 15]
    },
    FlagToMonitor: {
        9 : [ShowLargeWave, 0],
        19 : [ShowFinalWaveday, 0]
    },
    FlagToEnd: function() {
        NewImg("imgSF", "images/interface/ZombieNoteSmall.png", "left:667px;top:220px", EDAll, {
            onclick: function() {
                PlayAudio("winmusic");
                SetHidden($("PointerUD"));
                (SetStyle(this, {
                    width: "613px",
                    height: "399px",
                    left: "193px",
                    top: "100px"
                })).src = "images/interface/ZombieNote1.png";
                this.onclick = function() {
                    SelectModal(10)
                }
            }
        });
        NewImg("PointerUD", "images/interface/PointerDown.gif", "top:185px;left:676px", EDAll)
    }
});
