window.PW_DATA={
  "game": "PALE WAVES TENNIS",
  "costumeLevelRange": [
    1,
    8
  ],
  "costumeLevelRangeOverrides": {
    "ガンタンク": [
      1,
      10
    ]
  },
  "costumeTypeConstraintsOverrides": {
    "ガンタンク": {
      "リーチ": [
        7,
        10
      ],
      "パワー": [
        1,
        10
      ],
      "スピード": [
        1,
        10
      ],
      "コントロール": [
        1,
        10
      ]
    }
  },
  "costumePointBudget": 20,
  "costumePointBudgetOverrides": {
    "ガンタンク": 22
  },
  "racketEquipmentForbidden": [
    "ガンタンク"
  ],
  "pointCostRule": "level + (nonSpecialty ? max(0, level - 6) : 0)",
  "pointCostRuleOverrides": {
    "ガンタンク": "level"
  },
  "specialties": {
    "アタッカー": "パワー",
    "ディフェンダー": "リーチ",
    "スピーダー": "スピード",
    "テクニッカー": "コントロール",
    "オールラウンド": null
  },
  "racketConsumesPoints": false,
  "racketBonus": 1,
  "matchingBonusAmount": 1,
  "baselineLevel": 5,
  "baselinePerformanceMultiplier": 1,
  "levelPerformanceCurve": {
    "reachMultipliers": [0.7, 0.775, 0.85, 0.925, 1.0, 1.075, 1.15, 1.225, 1.3, 1.375],
    "multipliers": [
      0.6,
      0.7,
      0.8,
      0.9,
      1.0,
      1.1,
      1.2,
      1.3,
      1.4,
      1.5
    ],
    "powerMultipliers": [
      0.8,
      0.85,
      0.9,
      0.95,
      1.0,
      1.05,
      1.1,
      1.15,
      1.2,
      1.25
    ],
    "controlTrimDegrees": [
      8,
      7,
      6,
      5,
      4,
      3.2,
      2.4,
      1.6,
      0.8,
      0
    ],
    "sliceTurnDegrees": [
      0,
      5,
      10,
      15,
      20,
      25,
      30,
      35,
      40,
      45
    ]
  },
  "matchingRule": "exactCostumeRacketPair",
  "effectiveLevelCap": 10,
  "typeConstraintsApplyTo": "baseCostume",
  "typeConstraints": {
    "アタッカー": {
      "リーチ": [
        1,
        8
      ],
      "パワー": [
        7,
        8
      ],
      "スピード": [
        1,
        8
      ],
      "コントロール": [
        1,
        8
      ]
    },
    "ディフェンダー": {
      "リーチ": [
        7,
        8
      ],
      "パワー": [
        1,
        8
      ],
      "スピード": [
        1,
        8
      ],
      "コントロール": [
        1,
        8
      ]
    },
    "スピーダー": {
      "リーチ": [
        1,
        8
      ],
      "パワー": [
        1,
        8
      ],
      "スピード": [
        7,
        8
      ],
      "コントロール": [
        1,
        8
      ]
    },
    "テクニッカー": {
      "リーチ": [
        1,
        8
      ],
      "パワー": [
        1,
        8
      ],
      "スピード": [
        1,
        8
      ],
      "コントロール": [
        7,
        8
      ]
    },
    "オールラウンド": {
      "リーチ": [
        4,
        8
      ],
      "パワー": [
        4,
        8
      ],
      "スピード": [
        4,
        8
      ],
      "コントロール": [
        4,
        8
      ]
    }
  },
  "effectiveLevelFormula": "costume.canEquipRacket === false ? base : min(9, base + (racket && selectedAbility === racket.bonus ? 1 : 0) + (racket && costume.name === racket.matchingCostume && selectedAbility === racket.matchingBonus ? 1 : 0))",
  "costumes": [
    {
      "name": "ロックモンスター",
      "type": "アタッカー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 6,
        "パワー": 8,
        "スピード": 4,
        "コントロール": 2
      },
      "heightMeters": 1.72688
    },
    {
      "name": "雷獣の鎧",
      "type": "アタッカー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 3,
        "パワー": 8,
        "スピード": 7,
        "コントロール": 1
      },
      "heightMeters": 1.72688
    },
    {
      "name": "パワードアーマー",
      "type": "アタッカー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 3,
        "パワー": 8,
        "スピード": 1,
        "コントロール": 7
      },
      "heightMeters": 1.72688
    },
    {
      "name": "天守閣",
      "type": "ディフェンダー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 8,
        "パワー": 4,
        "スピード": 2,
        "コントロール": 6
      },
      "heightMeters": 1.72688
    },
    {
      "name": "琉球鎧",
      "type": "ディフェンダー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 8,
        "パワー": 3,
        "スピード": 5,
        "コントロール": 4
      },
      "heightMeters": 1.72688
    },
    {
      "name": "ガンタンク",
      "type": "ディフェンダー",
      "pointBudget": 22,
      "canEquipRacket": false,
      "baseLevelCap": 10,
      "effectiveLevelCap": 10,
      "pointsSpent": 22,
      "valid": true,
      "levels": {
        "リーチ": 9,
        "パワー": 9,
        "スピード": 2,
        "コントロール": 2
      },
      "heightMeters": 1.72688
    },
    {
      "name": "ソリッドアーマー",
      "type": "スピーダー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 5,
        "パワー": 2,
        "スピード": 8,
        "コントロール": 5
      },
      "heightMeters": 1.72688
    },
    {
      "name": "スペースシャトル",
      "type": "スピーダー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 2,
        "パワー": 4,
        "スピード": 8,
        "コントロール": 6
      },
      "heightMeters": 1.72688
    },
    {
      "name": "イヌワシのアーマー",
      "type": "スピーダー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 6,
        "パワー": 4,
        "スピード": 8,
        "コントロール": 2
      },
      "heightMeters": 1.72688
    },
    {
      "name": "ブラウン管",
      "type": "テクニッカー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 7,
        "パワー": 1,
        "スピード": 4,
        "コントロール": 7
      },
      "heightMeters": 1.72688
    },
    {
      "name": "キツネの毛皮",
      "type": "テクニッカー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 4,
        "パワー": 2,
        "スピード": 6,
        "コントロール": 8
      },
      "heightMeters": 1.72688
    },
    {
      "name": "ゼンマイ仕掛け",
      "type": "テクニッカー",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 4,
        "パワー": 6,
        "スピード": 2,
        "コントロール": 8
      },
      "heightMeters": 1.72688
    },
    {
      "name": "テニスウェア",
      "type": "オールラウンド",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 4,
        "パワー": 4,
        "スピード": 6,
        "コントロール": 6
      },
      "heightMeters": 1.72688
    },
    {
      "name": "コモン",
      "type": "オールラウンド",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 5,
        "パワー": 5,
        "スピード": 5,
        "コントロール": 5
      },
      "heightMeters": 1.72688
    },
    {
      "name": "とある配管工",
      "type": "オールラウンド",
      "pointBudget": 20,
      "canEquipRacket": true,
      "baseLevelCap": 8,
      "effectiveLevelCap": 10,
      "pointsSpent": 20,
      "valid": true,
      "levels": {
        "リーチ": 4,
        "パワー": 7,
        "スピード": 4,
        "コントロール": 4
      },
      "heightMeters": 1.72688
    }
  ],
  "rackets": [
    {
      "name": "ロックアーム",
      "type": "アタッカー",
      "matchingCostume": "ロックモンスター",
      "bonus": "パワー",
      "amount": 1,
      "matchingBonus": "パワー",
      "matchingAmount": 1
    },
    {
      "name": "雷獣の拳",
      "type": "アタッカー",
      "matchingCostume": "雷獣の鎧",
      "bonus": "コントロール",
      "amount": 1,
      "matchingBonus": "スピード",
      "matchingAmount": 1
    },
    {
      "name": "パワードフィスト",
      "type": "アタッカー",
      "matchingCostume": "パワードアーマー",
      "bonus": "パワー",
      "amount": 1,
      "matchingBonus": "コントロール",
      "matchingAmount": 1
    },
    {
      "name": "城門",
      "type": "ディフェンダー",
      "matchingCostume": "天守閣",
      "bonus": "リーチ",
      "amount": 1,
      "matchingBonus": "リーチ",
      "matchingAmount": 1
    },
    {
      "name": "広形銅剣",
      "type": "ディフェンダー",
      "matchingCostume": "琉球鎧",
      "bonus": "スピード",
      "amount": 1,
      "matchingBonus": "コントロール",
      "matchingAmount": 1
    },
    {
      "name": "小型ナイフ",
      "type": "スピーダー",
      "matchingCostume": "ソリッドアーマー",
      "bonus": "パワー",
      "amount": 1,
      "matchingBonus": "スピード",
      "matchingAmount": 1
    },
    {
      "name": "ソーラーシステム",
      "type": "スピーダー",
      "matchingCostume": "スペースシャトル",
      "bonus": "スピード",
      "amount": 1,
      "matchingBonus": "コントロール",
      "matchingAmount": 1
    },
    {
      "name": "鷹の爪",
      "type": "スピーダー",
      "matchingCostume": "イヌワシのアーマー",
      "bonus": "スピード",
      "amount": 1,
      "matchingBonus": "スピード",
      "matchingAmount": 1
    },
    {
      "name": "ビームブレード",
      "type": "テクニッカー",
      "matchingCostume": "ブラウン管",
      "bonus": "スピード",
      "amount": 1,
      "matchingBonus": "コントロール",
      "matchingAmount": 1
    },
    {
      "name": "木の葉のブレード",
      "type": "テクニッカー",
      "matchingCostume": "キツネの毛皮",
      "bonus": "コントロール",
      "amount": 1,
      "matchingBonus": "コントロール",
      "matchingAmount": 1
    },
    {
      "name": "ギアエンジン",
      "type": "テクニッカー",
      "matchingCostume": "ゼンマイ仕掛け",
      "bonus": "パワー",
      "amount": 1,
      "matchingBonus": "スピード",
      "matchingAmount": 1
    },
    {
      "name": "アルミラケット",
      "type": "オールラウンド",
      "matchingCostume": "テニスウェア",
      "bonus": "コントロール",
      "amount": 1,
      "matchingBonus": "スピード",
      "matchingAmount": 1
    },
    {
      "name": "ラケット",
      "type": "オールラウンド",
      "matchingCostume": "コモン",
      "bonus": "リーチ",
      "amount": 1,
      "matchingBonus": "パワー",
      "matchingAmount": 1
    },
    {
      "name": "とある配管工のラケット",
      "type": "オールラウンド",
      "matchingCostume": "とある配管工",
      "bonus": "リーチ",
      "amount": 1,
      "matchingBonus": "パワー",
      "matchingAmount": 1
    }
  ],
  "economy": {
    "cost": 10,
    "win": 2,
    "loss": 1,
    "starterCostume": "コモン",
    "starterRacket": "ラケット",
    "initialCoins": 0,
    "duplicates": "none; uniform among unowned"
  },
  "spin_physics_update": {
    "scope": "rally flat drive slice only",
    "gravity_game_units": 14,
    "magnus_vertical_acceleration_per_spin": 4.2,
    "spin_flat_drive_slice": [
      0,
      1,
      -0.65
    ],
    "charge_spin_multiplier": 1.25,
    "linear_drag": 0.12,
    "restitution": 0.76,
    "friction": 0.55,
    "spin_surface_speed": 12,
    "limitations": "constant vertical Magnus approximation, linear drag before first bounce only, prescribed slice arc, no persistent spin after bounce; game time scaling retained; not real-world calibrated; fixed drive bounce height superseded for these strokes; actual gameplay untested"
  },
  "distinct_spin_prototype": "基本3球種の回転個性試作：重力9.81、線形抵抗、球種別ネット目標1.28/1.14/1.02m、最高点目標1.60/1.35/1.15m（打点が高い場合を除く）。反発は共通摩擦0.55、反発0.75、残留回転による第1反発後の近似加速度。反発高1.6m安全制限あり。ネット失敗あり。通常/チャージ基準球速はドライブ100/150、フラット120/130、スライス85/105。実機未検証。",
  "heightReach": {
    "method": "Head body_core mesh top, model mount 1.6 × player 1.25 / court scale 2; origin ground; excludes decorations",
    "averageMeters": 1.72688,
    "extensionMeters": 0.35,
    "tankExtensionMeters": 0.35,
    "heightsMeters": {
      "ロックモンスター": 1.72688,
      "雷獣の鎧": 1.72688,
      "パワードアーマー": 1.72688,
      "天守閣": 1.72688,
      "琉球鎧": 1.72688,
      "ガンタンク": 1.72688,
      "ソリッドアーマー": 1.72688,
      "スペースシャトル": 1.72688,
      "イヌワシのアーマー": 1.72688,
      "ブラウン管": 1.72688,
      "キツネの毛皮": 1.72688,
      "ゼンマイ仕掛け": 1.72688,
      "テニスウェア": 1.72688,
      "コモン": 1.72688,
      "とある配管工": 1.72688
    },
    "apexRatios": {
      "drive": 1,
      "flat": 0.85,
      "slice": 0.7
    },
    "note": "All current core heads identical. No invented height differences. Extension provisional. High contact may exceed target apex; smash unchanged."
  },
  "tactical_shot_update": {
    "chargedDriveLandingInsideBaselineM": 1,
    "flatExtraTrimEachSideDegrees": {
      "normal": 2.5,
      "charged": 5
    },
    "scope": "successful rally strokes, excludes forced weak lob, serve, volley, smash",
    "roles": {
      "drive": "depth",
      "slice": "width",
      "flat": "attack",
      "lob": "push back",
      "drop": "pull forward"
    },
    "verification": "syntax and archive integrity only; gameplay untested"
  },
  "smashHeight": {
    "minimumExclusiveMeters": 1.72688,
    "maximumInclusiveMeters": 2.78,
    "allRallyShots": true,
    "ascendingAndDescending": true,
    "beforeAndAfterBounce": true,
    "serveExcluded": true,
    "prediction": "first eligible sampled position on receiving side before second bounce; existing world bounds; not a guarantee of player arrival",
    "horizontalHitMeters": 0.8,
    "button": "flat"
  },
  "chargedDriveNetSmash": {
    "apexTargetMeters": 2.05,
    "targetHeightAtPointMeters": 1.76,
    "targetPointFromNetMeters": 0.8,
    "maxDistanceFromNetMeters": 4,
    "beforeBounceOnly": true,
    "note": "Height constraints may prevent smash window depending on contact; no artificial ring."
  },
  "naturalMerge": {
    "method": "piecewise concave quadratic in longitudinal distance; matching height and slope at net",
    "netHeights": {
      "drive": 1.65,
      "chargedDrive": 1.79,
      "flat": 1.4,
      "slice": 1.18,
      "drop": 1.7,
      "lob": "3/6"
    },
    "scope": "normal rally strokes; excludes serve, volley, smash, forced chance and net miss",
    "limitations": "high contact relaxes slope or falls back; target depth changes reference; pre-net apex may exceed target; full gameplay untested"
  },
  "lowNetRule": {
    "distanceMeters": 2,
    "heightMeters": 0.914,
    "blocked": [
      "drive",
      "slice",
      "flat"
    ],
    "allowed": [
      "lob",
      "drop"
    ],
    "chargeIndependent": true,
    "note": "Ball contact position, strict height below net; all rally hit types except smash. Existing lob/drop matchup and reach checks retained. No automatic short return."
  },
  "matchupUpdate": {
    "same": "neutral except flat counter",
    "counterSpeed": 1.1,
    "counterDriveBounceHeight": 1.2,
    "counterSliceExtraDegrees": 10,
    "wrongSpeed": 0.85,
    "knockbackMeters": [
      1,
      3
    ],
    "knockbackSeconds": [
      0.15,
      0.45
    ],
    "recoverySeconds": 0.5,
    "strongFloat": "drive reference net height 1.79m; netSmash restriction; fallback if merge infeasible",
    "smashIncoming": "flat counter; strong penalty"
  },
  "smashTimingUpdate": {
    "driveRangeTarget": [
      0.8,
      4
    ],
    "counterRangeTarget": [
      0.8,
      5
    ],
    "bufferSeconds": 0.15,
    "ringReachability": true,
    "powerSpeedPreserved": true,
    "counterFlight": "single quadratic in time; spin horizontal retained",
    "limitations": "targets not guaranteed for all contacts; no live gameplay test; apex may exceed previous cap; buffer on release"
  },
  "smashExpanded": {
    "driveApexTarget": 2.05,
    "counterApexTarget": 2.25,
    "driveRangeMax": 4,
    "counterRangeMax": 5,
    "minimumHeight": 1.72688,
    "horizontalReach": 0.8,
    "bufferSeconds": 0.15,
    "method": "single concave quadratic in flight time; apex derived from contact and target height; net clearance may raise apex; no additional speed reduction; apex location not independently forced",
    "verification": "syntax and ZIP integrity only; live gameplay not tested"
  },
  "smashAreaDisplay": {
    "display": "rounded capsule segments along remaining reachable predicted ball path",
    "radiusMeters": 0.8,
    "predictionStep": 0.02,
    "removesPassedSamples": true,
    "visualOnly": true,
    "limitations": "Approximate reachable corridor; rounded ends extend beyond sample centers; WebGL runtime untested."
  },
  "smashAreaIndependent": {
    "displayIndependentOfPlayer": true,
    "displayRadiusMeters": 0.8,
    "bandsSeconds": {
      "current": 0.02,
      "upcoming": 0.15,
      "future": "over .15"
    },
    "actualHitAndBufferUnchanged": true,
    "limitations": "Rounded segments overlap; per-frame geometry allocation retained; no live WebGL test. Current color is ball timing only, not personal eligibility."
  },
  "smashEndpointDisplay": {
    "gradient": "darkest at last predicted point",
    "finalCircleDiameterMeters": 1.6,
    "visualOnlyShrinkMs": 100,
    "playerIndependent": true,
    "verification": "syntax and archive only; curved segment joins and runtime untested"
  },
  "smashBracketDisplay": {
    "shape": "square",
    "length": 7,
    "width": 14,
    "hook": 4,
    "cut": 3,
    "thickness": 3.5,
    "gap": 5,
    "highlightIncrease": 50,
    "highlightColor": "#e01864",
    "waitingOpacity": 32,
    "metersPerUnit": 0.1,
    "visualScale": 0.30,
    "visualSubdivisions": 3,
    "visualRatios": {
      "early2": 0.8,
      "early1": 0.9,
      "just": 1,
      "late1": 0.9,
      "waiting": 0.8
    },
    "playerIndependent": true,
    "fixed": true,
    "passedRemoved": true,
    "glow": false,
    "gradient": false,
    "endpointCircle": false,
    "notes": "v19: fixed individual marker time cells; rolling bands of three per rank (just centered on current cell); equal longitudinal envelope for all ranks, nominal pitch 0.465m and gap 0.15m, terminal runs fitted, just thicker and wider only; 30% scale (v22, twice v21); isolated point one marker; no change to power or reach"
  },
  "smashInput": {
    "radiusMeters": 0.8,
    "legacyPredictionGate": false,
    "earlyMarkers": [
      {
        "rank": 1,
        "color": "#d75485",
        "speedMultiplier": 0.75
      },
      {
        "rank": 2,
        "color": "#d78da9",
        "speedMultiplier": 0.5
      }
    ],
    "reservation": "fixed marker time window; must remain within actual radius and eligible height; cancel on ball change, expiry or dive; knockback does not cancel, but blocks contact",
    "gradient": "discrete color steps, no within-marker gradient",
    "runtimeVerified": false
  },
  "smashTimingLate": {
    "early2": 0.5,
    "early1": 0.75,
    "just": 1,
    "late1": 0.5,
    "appliesTo": [
      "ballSpeed",
      "knockbackDistance"
    ],
    "lateWindow": "previous fixed cell, duration equal to its traversal time; current ball within 0.8m, player within 0.8m of previous center; above ground and <=2.78m, no second bounce; current cell takes priority",
    "lateColor": "#99536e",
    "lateOpacity": 0.42,
    "hardening": "unchanged",
    "runtimeVerified": false
  },
  "smashShotChoice": {
    "flat": "smash with existing timing",
    "driveSlice": "existing ordinary volley path",
    "lobDrop": "existing lob/drop path",
    "heightException": "non-flat uses current smashNow eligibility instead of normal vertical reach limit; outside it existing rules remain",
    "cancelBufferOnNonFlatPress": true,
    "validation": "syntax and archive only; real match untested"
  },
  "repeatShotPenalty": {
    "perPlayer": true,
    "angleTrimEachEndDegreesPerRepeat": 1,
    "speedKmhPerRepeat": 2,
    "centerBlendPerRepeat": 0.05,
    "centerBlendCap": 0.8,
    "minimumSpeedFraction": 0.35,
    "reset": "different successful shot or serve",
    "serveExcluded": true,
    "exceptions": "forced net miss and short chance lob keep target; dive resets to drive; normal volley counts selected shot; smash separate",
    "status": "syntax checked; runtime untested"
  },
  "volleyLanding": {
    "sideMargin": 1,
    "serviceMargin": 1,
    "netMargin": 0.5,
    "depthMeters": [
      0.5,
      5.4
    ],
    "serviceHalfWidth": 4.115,
    "targetWidthMeters": 6.23,
    "applies": "ordinary volley, normal and charged, human and CPU; lob/drop/smash excluded",
    "repeat": "shrink toward service-zone center, angle trim each side; speed penalty unchanged",
    "status": "syntax and geometry checked; runtime untested"
  },
  "naturalVolleyFallback": {
    "netClearanceMeters": 0.964,
    "minimumNetMargin": 0.5,
    "sideMargin": 1,
    "serviceMargin": 1,
    "method": "Search deeper landing targets using unchanged natural volley flight time; fallback to selected stroke if no safe target. Power time scaling preserves path. Lob/drop/smash and low-net rule unchanged.",
    "limitations": "Preflight target replaces random volley landing error; search uses 100 depth samples and 20 bisection steps; no full runtime test."
  },
  "shotLandingDepth": {
    "drive": [
      7,
      11
    ],
    "flat": [
      6.5,
      10
    ],
    "slice": [
      5.5,
      9
    ],
    "lob": [
      10,
      11.5
    ],
    "drop": [
      2.8,
      2
    ],
    "smash": [
      8,
      10.5
    ]
  },
  "volleyShotTypes": {
    "type": "selected shot retained for all volleys",
    "flightTimeBaseSeconds": {
      "drive": 0.75,
      "flat": 0.65,
      "slice": 0.85
    },
    "gravity": "9.81 + spin*4.2; charge spin x1.25",
    "slice": "existing angle, arc net crossing checked",
    "lobDrop": "existing special trajectory and depth",
    "bounce": "existing per-shot non-drag bounce profiles",
    "verification": "syntax and archive; gameplay untested"
  },
  "serveShotTypes": {
    "allowed": [
      "drive",
      "flat",
      "slice"
    ],
    "input": "existing shot buttons; first press toss, second press selects serve; lob/drop rejected",
    "baseFlightSeconds": {
      "drive": 1.3,
      "flat": 0.95,
      "slice": 1.15
    },
    "timing": "existing timing and random serve error retained",
    "slice": "existing control-dependent arc",
    "verification": "syntax only; gameplay untested",
    "legacyServePhysics": "unchanged, including existing serve net and service-box validation bypass"
  },
  "bounceDistanceUpdate": {
    "superseded": true,
    "replacement": "bounceFinal"
  },
  "bounceFinal": {
    "distance": {
      "drive": [
        11,
        11
      ],
      "flat": [
        8,
        8
      ],
      "slice": [
        5,
        5
      ],
      "lob": [
        2.63,
        5.05
      ],
      "drop": [
        0.69,
        0.44
      ]
    },
    "height": {
      "drive": [
        1.36,
        1.64
      ],
      "flat": [
        0.85,
        1.0625
      ],
      "slice": [
        0.5,
        0.5
      ]
    },
    "spinEffect": 0.6666666666666666,
    "peakCap": 0.8,
    "lobPeakRatio": 0.6666666666666666,
    "dropHeight": [
      0.4,
      0.25
    ],
    "lobHorizontalRetention": 0.72,
    "dropHorizontalRetention": 0.25,
    "note": "First bounce only, target distance fixed for each mode as in approved demo; retain legacy horizontal velocity except spin blend and lob/drop demo retention; vertical gravity and launch velocity fitted to distance and height. Serve launch unchanged."
  },
  "serveTiming": {
    "tossPeak": 3.175446428571429,
    "minimum": {
      "drive": 0.7,
      "flat": 0.85,
      "slice": 0.75
    },
    "speed": {
      "drive": 140,
      "flat": 165,
      "slice": 125
    },
    "positionDepth": 12.8,
    "trimDegrees": 2.5,
    "netClearance": 0.964,
    "faultOnlyToss": true,
    "sliceExponent": 3
  },
  "actionUpdate": {
    "reverseSeconds": 0.06,
    "whiffSwingSeconds": 0.5,
    "whiffRecoverySeconds": 0.12,
    "scope": "rally; both human and CPU; no queued input during whiff; auto dive retains contact checks"
  },
  "cpuRandomEquipment": {
    "costume": "uniform independent draw from all 15 costumes",
    "racket": "uniform independent draw from all 14 rackets when allowed",
    "tank": "no racket",
    "scope": "each CPU including doubles partner, once at match creation; duplicates allowed; independent of player ownership and difficulty",
    "bonuses": "existing eq() including matching bonus",
    "human": "unchanged",
    "verification": "exhaustive 197 combinations via actual pick and eq functions; syntax and ZIP checks; no live WebGL test",
    "superseded": true
  },
  "cpuTypes": {
    "appearance": [
      "コモン",
      "ラケット"
    ],
    "profiles": [
      {
        "name": "アタッカー",
        "levels": {
          "リーチ": 5,
          "パワー": 8,
          "スピード": 4,
          "コントロール": 5
        },
        "weights": [
          45,
          40,
          8,
          4,
          3
        ],
        "charge": 0.65,
        "serve": [
          5,
          4,
          1
        ]
      },
      {
        "name": "ディフェンダー",
        "levels": {
          "リーチ": 8,
          "パワー": 4,
          "スピード": 4,
          "コントロール": 6
        },
        "weights": [
          30,
          25,
          30,
          10,
          5
        ],
        "charge": 0.18,
        "serve": [
          5,
          2,
          3
        ]
      },
      {
        "name": "スピーダー",
        "levels": {
          "リーチ": 5,
          "パワー": 1,
          "スピード": 8,
          "コントロール": 8
        },
        "weights": [
          12,
          8,
          15,
          35,
          30
        ],
        "charge": 0.05,
        "serve": [
          4,
          2,
          4
        ]
      },
      {
        "name": "テクニッカー",
        "levels": {
          "リーチ": 4,
          "パワー": 4,
          "スピード": 4,
          "コントロール": 10
        },
        "weights": [
          12,
          10,
          40,
          10,
          28
        ],
        "charge": 0.22,
        "serve": [
          2,
          2,
          6
        ]
      },
      {
        "name": "オールラウンド",
        "levels": {
          "リーチ": 6,
          "パワー": 5,
          "スピード": 5,
          "コントロール": 6
        },
        "weights": [
          20,
          20,
          20,
          20,
          20
        ],
        "charge": 0.3,
        "serve": [
          4,
          3,
          3
        ]
      }
    ],
    "role": "server/receiver back; partners front; fixed per point",
    "weightsOrder": [
      "drive",
      "flat",
      "slice",
      "lob",
      "drop"
    ],
    "serveOrder": [
      "drive",
      "flat",
      "slice"
    ],
    "difficultyChargeFactors": [
      0.6,
      0.8,
      1
    ],
    "defenderHome": {
      "back": 14,
      "front": 1.5
    },
    "status": "implemented; browser gameplay untested"
  }
};
