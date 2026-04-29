var ZombieMode = {
    PlayerZombie: null,
    PlayerHP: 270,
    MaxHP: 270,
    DodgeCount: 5,
    MaxDodge: 5,
    IsDodging: false,
    DodgeCooldown: 0,
    Score: 0,
    GameOver: false,
    GameWon: false,
    Plants: [],
    Projectiles: [],
    Rows: 5,
    Cols: 9,
    PlayerRow: 2,
    PlayerCol: 8,
    PlayerX: 0,
    PlayerY: 0,
    MoveSpeed: 5,
    BrainEaten: false,
    UI: {},
    GameLoop: null,
    SpawnTimer: 0,
    Wave: 1
};

InitZombieMode = function() {
    ZombieMode.PlayerHP = 270;
    ZombieMode.DodgeCount = 5;
    ZombieMode.Score = 0;
    ZombieMode.GameOver = false;
    ZombieMode.GameWon = false;
    ZombieMode.Plants = [];
    ZombieMode.Projectiles = [];
    ZombieMode.PlayerRow = 2;
    ZombieMode.PlayerCol = 8;
    ZombieMode.IsDodging = false;
    ZombieMode.DodgeCooldown = 0;
    ZombieMode.BrainEaten = false;
    ZombieMode.Wave = 1;
    ZombieMode.SpawnTimer = 0;
    
    CreateZombieModeUI();
    SpawnInitialPlants();
    BindZombieModeControls();
    StartZombieGameLoop();
};

CreateZombieModeUI = function() {
    var uiHTML = '<div id="ZombieModeUI" style="position:absolute;top:10px;left:50%;margin-left:-400px;width:800px;height:60px;z-index:300;">' +
        '<div style="position:absolute;left:20px;top:10px;width:200px;">' +
            '<div style="font-size:14px;font-weight:bold;color:#FFF;font-family:Yahei Mono;text-shadow:1px 1px 2px #000;">生命值</div>' +
            '<div style="width:180px;height:20px;background:#333;border:2px solid #666;border-radius:10px;margin-top:5px;">' +
                '<div id="ZombieHPBar" style="width:100%;height:100%;background:linear-gradient(to right,#F00,#FF0);border-radius:8px;"></div>' +
            '</div>' +
            '<div id="ZombieHPText" style="font-size:12px;color:#FFF;margin-top:2px;">270 / 270</div>' +
        '</div>' +
        '<div style="position:absolute;left:240px;top:10px;width:150px;">' +
            '<div style="font-size:14px;font-weight:bold;color:#0FF;font-family:Yahei Mono;text-shadow:1px 1px 2px #000;">闪避次数</div>' +
            '<div id="ZombieDodgeText" style="font-size:24px;font-weight:bold;color:#0FF;margin-top:5px;">5 / 5</div>' +
        '</div>' +
        '<div style="position:absolute;left:420px;top:10px;width:150px;">' +
            '<div style="font-size:14px;font-weight:bold;color:#FF0;font-family:Yahei Mono;text-shadow:1px 1px 2px #000;">分数</div>' +
            '<div id="ZombieScoreText" style="font-size:24px;font-weight:bold;color:#FF0;margin-top:5px;">0</div>' +
        '</div>' +
        '<div style="position:absolute;right:20px;top:10px;width:180px;">' +
            '<div style="font-size:12px;color:#AAA;font-family:Yahei Mono;">操作说明：</div>' +
            '<div style="font-size:11px;color:#CCC;font-family:Yahei Mono;margin-top:3px;">方向键/WASD - 移动</div>' +
            '<div style="font-size:11px;color:#CCC;font-family:Yahei Mono;">空格键 - 闪避</div>' +
            '<div style="font-size:11px;color:#CCC;font-family:Yahei Mono;">目标：吃掉左边的脑子！</div>' +
        '</div>' +
    '</div>';
    
    EDAll.innerHTML += uiHTML;
    ZombieMode.UI.HPBar = $("ZombieHPBar");
    ZombieMode.UI.HPText = $("ZombieHPText");
    ZombieMode.UI.DodgeText = $("ZombieDodgeText");
    ZombieMode.UI.ScoreText = $("ZombieScoreText");
};

UpdateZombieModeUI = function() {
    var hpPercent = (ZombieMode.PlayerHP / ZombieMode.MaxHP) * 100;
    if (ZombieMode.UI.HPBar) {
        ZombieMode.UI.HPBar.style.width = hpPercent + "%";
        if (hpPercent > 50) {
            ZombieMode.UI.HPBar.style.background = "linear-gradient(to right,#0F0,#0FF)";
        } else if (hpPercent > 25) {
            ZombieMode.UI.HPBar.style.background = "linear-gradient(to right,#FF0,#F80)";
        } else {
            ZombieMode.UI.HPBar.style.background = "linear-gradient(to right,#F00,#F80)";
        }
    }
    if (ZombieMode.UI.HPText) {
        ZombieMode.UI.HPText.innerHTML = ZombieMode.PlayerHP + " / " + ZombieMode.MaxHP;
    }
    if (ZombieMode.UI.DodgeText) {
        ZombieMode.UI.DodgeText.innerHTML = ZombieMode.DodgeCount + " / " + ZombieMode.MaxDodge;
        if (ZombieMode.DodgeCount <= 0) {
            ZombieMode.UI.DodgeText.style.color = "#F00";
        } else {
            ZombieMode.UI.DodgeText.style.color = "#0FF";
        }
    }
    if (ZombieMode.UI.ScoreText) {
        ZombieMode.UI.ScoreText.innerHTML = ZombieMode.Score;
    }
};

SpawnInitialPlants = function() {
    var plantTypes = [
        { type: "Peashooter", row: 0, col: 2 },
        { type: "Peashooter", row: 1, col: 3 },
        { type: "Peashooter", row: 2, col: 2 },
        { type: "Peashooter", row: 3, col: 3 },
        { type: "Peashooter", row: 4, col: 2 },
        { type: "WallNut", row: 0, col: 4 },
        { type: "WallNut", row: 2, col: 5 },
        { type: "WallNut", row: 4, col: 4 },
        { type: "SnowPea", row: 1, col: 5 },
        { type: "SnowPea", row: 3, col: 5 }
    ];
    
    for (var i = 0; i < plantTypes.length; i++) {
        SpawnPlant(plantTypes[i].type, plantTypes[i].row, plantTypes[i].col);
    }
    
    CreatePlayerZombie();
    CreateBrain();
};

SpawnPlant = function(type, row, col) {
    var plant = {
        type: type,
        row: row,
        col: col,
        HP: type === "WallNut" ? 4000 : 300,
        MaxHP: type === "WallNut" ? 4000 : 300,
        AttackCooldown: 0,
        AttackRate: type === "WallNut" ? 0 : 100,
        Damage: type === "SnowPea" ? 20 : 20,
        Element: null,
        id: "ZModePlant_" + row + "_" + col
    };
    
    var x = GetX(col);
    var y = GetY(row + 1);
    
    var plantHTML = '<div id="' + plant.id + '" style="position:absolute;left:' + x + 'px;top:' + (y - 70) + 'px;z-index:' + (3 * (row + 1) + 2) + ';">';
    
    if (type === "Peashooter") {
        plantHTML += '<img src="images/Plants/Peashooter/0.gif" style="width:70px;height:80px;">';
    } else if (type === "SnowPea") {
        plantHTML += '<img src="images/Plants/SnowPea/0.gif" style="width:70px;height:80px;">';
    } else if (type === "WallNut") {
        plantHTML += '<img src="images/Plants/WallNut/0.gif" style="width:70px;height:80px;">';
    }
    
    plantHTML += '</div>';
    
    EDAll.innerHTML += plantHTML;
    plant.Element = $(plant.id);
    
    ZombieMode.Plants.push(plant);
};

CreatePlayerZombie = function() {
    var row = ZombieMode.PlayerRow;
    var col = ZombieMode.PlayerCol;
    ZombieMode.PlayerX = GetX(col);
    ZombieMode.PlayerY = GetY(row + 1);
    
    var zombieHTML = '<div id="PlayerZombie" style="position:absolute;left:' + ZombieMode.PlayerX + 'px;top:' + (ZombieMode.PlayerY - 100) + 'px;z-index:250;">' +
        '<img id="PlayerZombieBody" src="images/Zombies/Zombie/Zombie.gif" style="width:120px;height:130px;">' +
    '</div>';
    
    EDAll.innerHTML += zombieHTML;
    ZombieMode.PlayerZombie = $("PlayerZombie");
    
    UpdatePlayerPosition();
};

CreateBrain = function() {
    var brainHTML = '<div id="ZombieModeBrain" style="position:absolute;left:30px;top:250px;z-index:200;cursor:pointer;">' +
        '<img src="images/interface/brain.png" style="width:80px;height:80px;opacity:0.9;">' +
        '<div style="position:absolute;top:85px;left:0;width:80px;text-align:center;font-size:12px;color:#FF0;font-weight:bold;font-family:Yahei Mono;text-shadow:1px 1px 2px #000;">目标</div>' +
    '</div>';
    
    EDAll.innerHTML += brainHTML;
};

UpdatePlayerPosition = function() {
    if (ZombieMode.PlayerZombie) {
        var row = ZombieMode.PlayerRow;
        var zIndex = 3 * (row + 1) + 10;
        
        ZombieMode.PlayerZombie.style.left = ZombieMode.PlayerX + "px";
        ZombieMode.PlayerZombie.style.top = (ZombieMode.PlayerY - 100) + "px";
        ZombieMode.PlayerZombie.style.zIndex = zIndex;
        
        if (ZombieMode.IsDodging) {
            ZombieMode.PlayerZombie.style.opacity = "0.5";
        } else {
            ZombieMode.PlayerZombie.style.opacity = "1";
        }
    }
};

BindZombieModeControls = function() {
    document.onkeydown = function(e) {
        if (ZombieMode.GameOver || ZombieMode.GameWon) return;
        
        e = e || window.event;
        var keyCode = e.keyCode;
        
        var moved = false;
        var newRow = ZombieMode.PlayerRow;
        var newCol = ZombieMode.PlayerCol;
        
        switch(keyCode) {
            case 37:
            case 65:
                newCol = Math.max(0, ZombieMode.PlayerCol - 1);
                moved = true;
                break;
            case 38:
            case 87:
                newRow = Math.max(0, ZombieMode.PlayerRow - 1);
                moved = true;
                break;
            case 39:
            case 68:
                newCol = Math.min(8, ZombieMode.PlayerCol + 1);
                moved = true;
                break;
            case 40:
            case 83:
                newRow = Math.min(4, ZombieMode.PlayerRow + 1);
                moved = true;
                break;
            case 32:
                PlayerDodge();
                e.preventDefault();
                return;
        }
        
        if (moved) {
            if (newRow !== ZombieMode.PlayerRow) {
                ZombieMode.PlayerRow = newRow;
                ZombieMode.PlayerY = GetY(newRow + 1);
            }
            if (newCol !== ZombieMode.PlayerCol) {
                ZombieMode.PlayerCol = newCol;
                ZombieMode.PlayerX = GetX(newCol);
            }
            
            CheckPlantCollision();
            CheckBrainCollision();
            UpdatePlayerPosition();
        }
    };
};

PlayerDodge = function() {
    if (ZombieMode.DodgeCount <= 0 || ZombieMode.IsDodging || ZombieMode.DodgeCooldown > 0) {
        return;
    }
    
    ZombieMode.DodgeCount--;
    ZombieMode.IsDodging = true;
    ZombieMode.DodgeCooldown = 60;
    
    PlayAudio("tap");
    
    oSym.addTask(30, function() {
        ZombieMode.IsDodging = false;
        UpdatePlayerPosition();
    }, []);
    
    UpdatePlayerPosition();
    UpdateZombieModeUI();
};

CheckPlantCollision = function() {
    var playerCol = ZombieMode.PlayerCol;
    var playerRow = ZombieMode.PlayerRow;
    
    for (var i = ZombieMode.Plants.length - 1; i >= 0; i--) {
        var plant = ZombieMode.Plants[i];
        if (plant.row === playerRow && plant.col === playerCol) {
            plant.HP -= 50;
            ZombieMode.Score += 10;
            PlayAudio("chompsoft");
            
            if (plant.HP <= 0) {
                if (plant.Element) {
                    ClearChild(plant.Element);
                }
                ZombieMode.Plants.splice(i, 1);
                ZombieMode.Score += 100;
                PlayAudio("chomp");
            }
            UpdateZombieModeUI();
        }
    }
};

CheckBrainCollision = function() {
    if (ZombieMode.PlayerCol <= 0) {
        ZombieMode.BrainEaten = true;
        ZombieMode.GameWon = true;
        ZombieModeWin();
    }
};

StartZombieGameLoop = function() {
    ZombieMode.GameLoop = setInterval(ZombieGameUpdate, 16);
};

ZombieGameUpdate = function() {
    if (ZombieMode.GameOver || ZombieMode.GameWon) {
        return;
    }
    
    if (ZombieMode.DodgeCooldown > 0) {
        ZombieMode.DodgeCooldown--;
    }
    
    ZombieMode.SpawnTimer++;
    if (ZombieMode.SpawnTimer > 600) {
        ZombieMode.SpawnTimer = 0;
        SpawnAdditionalPlant();
    }
    
    for (var i = 0; i < ZombieMode.Plants.length; i++) {
        var plant = ZombieMode.Plants[i];
        
        if (plant.type !== "WallNut") {
            plant.AttackCooldown++;
            
            if (plant.AttackCooldown >= plant.AttackRate) {
                if (plant.row === ZombieMode.PlayerRow && plant.col < ZombieMode.PlayerCol) {
                    plant.AttackCooldown = 0;
                    FireProjectile(plant);
                }
            }
        }
    }
    
    UpdateProjectiles();
    CheckProjectileCollision();
};

SpawnAdditionalPlant = function() {
    var availableRows = [0, 1, 2, 3, 4];
    var availableCols = [1, 2, 3, 4, 5, 6];
    
    var occupiedPositions = {};
    for (var i = 0; i < ZombieMode.Plants.length; i++) {
        var p = ZombieMode.Plants[i];
        occupiedPositions[p.row + "_" + p.col] = true;
    }
    
    var attempts = 0;
    while (attempts < 20) {
        var row = availableRows[Math.floor(Math.random() * availableRows.length)];
        var col = availableCols[Math.floor(Math.random() * availableCols.length)];
        
        if (!occupiedPositions[row + "_" + col]) {
            var plantTypes = ["Peashooter", "Peashooter", "SnowPea"];
            var type = plantTypes[Math.floor(Math.random() * plantTypes.length)];
            SpawnPlant(type, row, col);
            return;
        }
        attempts++;
    }
};

FireProjectile = function(plant) {
    var x = GetX(plant.col) + 50;
    var y = GetY(plant.row + 1) - 40;
    
    var proj = {
        id: "ZModeProj_" + Math.random().toString(36).substr(2, 9),
        x: x,
        y: y,
        row: plant.row,
        speed: 8,
        damage: plant.Damage,
        isSnow: plant.type === "SnowPea",
        Element: null
    };
    
    var projHTML = '<div id="' + proj.id + '" style="position:absolute;left:' + proj.x + 'px;top:' + proj.y + 'px;z-index:' + (3 * (plant.row + 1) + 5) + ';">';
    
    if (proj.isSnow) {
        projHTML += '<img src="images/Plants/Peashooter/PB-10.gif" style="width:25px;height:25px;filter:hue-rotate(180deg);">';
    } else {
        projHTML += '<img src="images/Plants/Peashooter/PB00.gif" style="width:25px;height:25px;">';
    }
    
    projHTML += '</div>';
    
    EDAll.innerHTML += projHTML;
    proj.Element = $(proj.id);
    
    ZombieMode.Projectiles.push(proj);
};

UpdateProjectiles = function() {
    for (var i = ZombieMode.Projectiles.length - 1; i >= 0; i--) {
        var proj = ZombieMode.Projectiles[i];
        proj.x += proj.speed;
        
        if (proj.Element) {
            proj.Element.style.left = proj.x + "px";
        }
        
        if (proj.x > 900) {
            if (proj.Element) {
                ClearChild(proj.Element);
            }
            ZombieMode.Projectiles.splice(i, 1);
        }
    }
};

CheckProjectileCollision = function() {
    var playerX = ZombieMode.PlayerX;
    var playerRow = ZombieMode.PlayerRow;
    var playerLeft = playerX + 30;
    var playerRight = playerX + 90;
    
    for (var i = ZombieMode.Projectiles.length - 1; i >= 0; i--) {
        var proj = ZombieMode.Projectiles[i];
        
        if (proj.row === playerRow) {
            if (proj.x >= playerLeft && proj.x <= playerRight) {
                if (!ZombieMode.IsDodging) {
                    ZombieMode.PlayerHP -= proj.damage;
                    PlayAudio("bleep");
                    
                    if (ZombieMode.PlayerHP <= 0) {
                        ZombieMode.PlayerHP = 0;
                        ZombieModeGameOver();
                    }
                    
                    UpdateZombieModeUI();
                }
                
                if (proj.Element) {
                    ClearChild(proj.Element);
                }
                ZombieMode.Projectiles.splice(i, 1);
            }
        }
    }
};

ZombieModeGameOver = function() {
    ZombieMode.GameOver = true;
    clearInterval(ZombieMode.GameLoop);
    
    PlayAudio("scream");
    
    var gameOverHTML = '<div id="ZombieModeGameOver" style="position:absolute;top:0;left:0;width:900px;height:600px;background:rgba(0,0,0,0.7);z-index:500;text-align:center;">' +
        '<div style="position:absolute;top:150px;left:50%;margin-left:-250px;width:500px;">' +
            '<div style="font-size:48px;font-weight:bold;color:#F00;font-family:方正卡通简体;margin-bottom:30px;">游戏失败！</div>' +
            '<div style="font-size:24px;color:#FFF;font-family:Yahei Mono;margin-bottom:20px;">你的僵尸被植物消灭了...</div>' +
            '<div style="font-size:20px;color:#FF0;font-family:Yahei Mono;margin-bottom:40px;">最终得分: ' + ZombieMode.Score + '</div>' +
            '<div id="ZombieModeRetryBtn" style="display:inline-block;padding:15px 40px;background:linear-gradient(to bottom,#8F431B,#602D11);border:3px solid #4E250C;border-radius:5px;cursor:pointer;font-size:20px;font-weight:bold;color:#FC6;font-family:幼圆;">重新开始</div>' +
            '<div style="margin-top:20px;"></div>' +
            '<div id="ZombieModeBackBtn" style="display:inline-block;padding:15px 40px;background:linear-gradient(to bottom,#404364,#202344);border:3px solid #686788;border-radius:5px;cursor:pointer;font-size:20px;font-weight:bold;color:#0F0;font-family:幼圆;">返回菜单</div>' +
        '</div>' +
    '</div>';
    
    EDAll.innerHTML += gameOverHTML;
    
    var retryBtn = $("ZombieModeRetryBtn");
    var backBtn = $("ZombieModeBackBtn");
    
    if (retryBtn) {
        retryBtn.onclick = function() {
            PlayAudio("buttonclick");
            ClearChild($("ZombieModeGameOver"));
            ResetZombieMode();
        };
    }
    
    if (backBtn) {
        backBtn.onclick = function() {
            PlayAudio("buttonclick");
            clearInterval(ZombieMode.GameLoop);
            SelectModal(0);
        };
    }
};

ZombieModeWin = function() {
    ZombieMode.GameWon = true;
    clearInterval(ZombieMode.GameLoop);
    
    PlayAudio("evillaugh");
    ZombieMode.Score += 500;
    
    var winHTML = '<div id="ZombieModeWin" style="position:absolute;top:0;left:0;width:900px;height:600px;background:rgba(0,0,0,0.7);z-index:500;text-align:center;">' +
        '<div style="position:absolute;top:120px;left:50%;margin-left:-300px;width:600px;">' +
            '<div style="font-size:64px;font-weight:bold;color:#0F0;font-family:方正卡通简体;margin-bottom:20px;text-shadow:3px 3px 6px #000;">脑子被吃掉了！</div>' +
            '<div style="font-size:28px;color:#0FF;font-family:Yahei Mono;margin-bottom:15px;">恭喜你成功入侵了房子！</div>' +
            '<div style="font-size:48px;color:#FF0;font-family:Yahei Mono;margin-bottom:40px;">得分: ' + ZombieMode.Score + '</div>' +
            '<div id="ZombieModeWinNextBtn" style="display:inline-block;padding:15px 40px;background:linear-gradient(to bottom,#8F431B,#602D11);border:3px solid #4E250C;border-radius:5px;cursor:pointer;font-size:20px;font-weight:bold;color:#FC6;font-family:幼圆;margin-right:20px;">再玩一次</div>' +
            '<div id="ZombieModeWinBackBtn" style="display:inline-block;padding:15px 40px;background:linear-gradient(to bottom,#404364,#202344);border:3px solid #686788;border-radius:5px;cursor:pointer;font-size:20px;font-weight:bold;color:#0F0;font-family:幼圆;">返回菜单</div>' +
        '</div>' +
    '</div>';
    
    EDAll.innerHTML += winHTML;
    
    var nextBtn = $("ZombieModeWinNextBtn");
    var backBtn = $("ZombieModeWinBackBtn");
    
    if (nextBtn) {
        nextBtn.onclick = function() {
            PlayAudio("buttonclick");
            ClearChild($("ZombieModeWin"));
            ResetZombieMode();
        };
    }
    
    if (backBtn) {
        backBtn.onclick = function() {
            PlayAudio("buttonclick");
            SelectModal(0);
        };
    }
};

ResetZombieMode = function() {
    for (var i = 0; i < ZombieMode.Plants.length; i++) {
        if (ZombieMode.Plants[i].Element) {
            ClearChild(ZombieMode.Plants[i].Element);
        }
    }
    for (var i = 0; i < ZombieMode.Projectiles.length; i++) {
        if (ZombieMode.Projectiles[i].Element) {
            ClearChild(ZombieMode.Projectiles[i].Element);
        }
    }
    
    if (ZombieMode.PlayerZombie) {
        ClearChild(ZombieMode.PlayerZombie);
    }
    if ($("ZombieModeBrain")) {
        ClearChild($("ZombieModeBrain"));
    }
    if ($("ZombieModeUI")) {
        ClearChild($("ZombieModeUI"));
    }
    
    InitZombieMode();
};

oS.Init({
    PName: [oPeashooter, oSunFlower, oWallNut, oSnowPea],
    ZName: [oZombie],
    PicArr: function() {
        var b = 32,
        a = "images/interface/";
        return [ShadowPNG, a + "Sun.gif", a + "ZombieHand.png", a + "OptionsMenuback" + b + ".png", a + "OptionsBackButton" + b + ".png", a + "Sunflower_trophy" + b + ".png", a + "Surface.png", a + "Help.png", a + "SelectorScreen_WoodSign3_" + b + ".png", a + "SelectorScreen_WoodSign2_" + b + ".png", a + "SelectorScreen_WoodSign1_" + b + ".png", a + "SelectorScreenSurvival_" + b + ".png", a + "SelectorScreen_Almanac_" + b + ".png", a + "Logo.png", b + "LawnCleaner.png", a + "ZombiesWon.png", a + "LargeWave.gif", a + "FinalWave.gif", a + "PrepareGrowPlants.png", a + "PointerUP.gif", a + "PointerDown.gif", a + "Shovel.png", a + "SunBack.png", a + "ShovelBack.png", a + "GrowSoil.gif", a + "GrowSpray.gif", a + "SeedChooser_Background.png", a + "Button.png", a + "Almanac_IndexBack.jpg", a + "Almanac_IndexButton.png", a + "Almanac_CloseButton.png", a + "Almanac_PlantBack.jpg", a + "Almanac_PlantCard.png", a + "Almanac_ZombieBack.jpg", a + "Almanac_ZombieCard.png", a + "ZombiesWon.png", a + "AwardScreen_Back.jpg", a + "trophy.png", a + "splash.png", a + "brain.png", a + "SelectorScreen_Shadow_Adventure.png", a + "SelectorScreen_Shadow_Survival.png", a + "SelectorScreen_Shadow_Challenge.png", "images/interface/Almanac_Ground.jpg", a + "Almanac_ZombieWindow2.png", a + "Challenge_Background.jpg", a + "Challenge.png", a + "BZ.png", a + "PoolCleaner.png", a + "plantshadow32.png", a + "Dave2.gif", a + "Dave.gif", a + "Dave3.gif", a + "SelectorScreenChallenges_32.png", a + "SelectorScreenStartAdventure_32.png", a + "version.png", a + "TowerEntrance.png", a + "Tombstone_mounds.png", a + "Tombstones.png",
        "images/Plants/Peashooter/0.gif",
        "images/Plants/SnowPea/0.gif",
        "images/Plants/WallNut/0.gif",
        "images/Zombies/Zombie/Zombie.gif",
        "images/Plants/Peashooter/PB00.gif",
        "images/Plants/Peashooter/PB-10.gif"]
    } (),
    LevelName: "僵尸模式",
    LevelEName: "ZombieMode",
    ShowScroll: 0,
    LoadMusic: "The Beginning",
    StartGameMusic: "UraniwaNi",
    AudioArr: ["losemusic", "winmusic", "groan2", "scream", "awooga", "plantsgarden", "groan1", "groan3", "groan4", "groan5", "groan6", "scream", "siren", "readysetplant", "hugewave", "finalwave", "plant1", "plant2", "plant_water", "seedlift", "points", "buttonclick", "gravebutton", "pause", "shovel", "bleep", "chomp", "chompsoft", "tap", "evillaugh"],
    backgroundImage: "images/interface/background1.jpg",
    LF: [0, 1, 1, 1, 1, 1],
    CanSelectCard: 0,
    SunNum: 9999,
    InitLawnMower: function() {},
    LoadAccess: function(a) {
        EBody = document.body;
        EElement = document.documentElement;
        EDAll.scrollLeft = 0;
        
        var modeTitle = NewEle("ZombieModeTitle", "div", "position:absolute;top:50px;left:50%;margin-left:-300px;width:600px;text-align:center;z-index:200;", {}, EDAll);
        modeTitle.innerHTML = '<div style="font-size:36px;font-weight:bold;color:#0F0;font-family:方正卡通简体;text-shadow:2px 2px 4px #000;margin-bottom:10px;">僵尸模式</div>' +
            '<div style="font-size:16px;color:#FFF;font-family:Yahei Mono;text-shadow:1px 1px 2px #000;">使用方向键或WASD移动，空格键闪避。目标：吃掉左边的脑子！</div>';
        
        oSym.addTask(50, function() {
            ClearChild(modeTitle);
            InitZombieMode();
        }, []);
        
        a(0);
    },
    StartGame: function() {
        SetVisible($("dFlagMeter"));
        innerText($("sFlagMeterTitleF"), "僵尸模式");
        innerText($("dFlagMeterTitleB"), "僵尸模式");
    }
});
