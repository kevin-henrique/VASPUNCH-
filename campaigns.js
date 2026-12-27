/* Campaign data is shared by map selection, spawning and the HUD. */
const VaspunchCampaigns = [
  {id:'asfalto',name:'Bonde do Asfalto',enemyName:'CRACKUDOS',bossName:'GENERAL DOS CRACKUDOS',bossHp:520,
    stages:[
      {name:'Rua',background:'vaspunch-cenario.png'},
      {name:'Bairro',background:'vaspunch-cenario-2.png'},
      {name:'Balbina',background:'vaspunch-balbina-abandonada.png',fog:'outdoor'},
      {name:'General dos Crackudos',background:'vaspunch-cenario-3.png'}
    ],enemies:['vaspunch-enemy-crackudo-olive.png','vaspunch-enemy-crackudo-tunic.png','vaspunch-enemy-crackudo-coat.png']},
  {id:'empresa',name:'Empresa • Jabil',enemyName:'EQUIPE JABIL',bossName:'MINEIRO ARROMBADO',bossHp:620,
    stages:[
      {name:'Portaria',background:'vaspunch-empresa-portaria.png'},
      {name:'Linha de produção',background:'vaspunch-empresa-producao.png'},
      {name:'Sala da chefia',background:'vaspunch-empresa-chefia.png'}
    ],enemies:['vaspunch-enemy-jabil-masculino.png','vaspunch-enemy-jabil-feminino.png']},
  {id:'balbina',name:'Balbina abandonada',enemyName:'CRIATURAS DA UBS',bossName:'MÉDICO DISTORCIDO',bossHp:780,
    stages:[
      {name:'Cidade abandonada',background:'vaspunch-balbina-abandonada.png',fog:'outdoor'},
      {name:'UBS Balbina',background:'vaspunch-balbina-ubs.png',fog:'outdoor'},
      {name:'Sala de vacinação',background:'vaspunch-balbina-vacinacao.png',fog:'indoor'}
    ],enemies:['vaspunch-balbina-sem-bracos.png','vaspunch-balbina-enfermeira.png']}
];

// Six poses, in reading order: guard, stride A, stride B, wind-up, punch, hurt.
// Crops and foot anchors are measured from the generated sheets, not guessed from the full image.
const VaspunchCompanyFrames = {
  "boss-mineiro-arrombado": [
    [
      103,
      21,
      287,
      469,
      143,
      468
    ],
    [
      605,
      23,
      307,
      466,
      140,
      465
    ],
    [
      86,
      531,
      336,
      467,
      159,
      466
    ],
    [
      587,
      533,
      354,
      466,
      177,
      465
    ],
    [
      44,
      1056,
      452,
      453,
      172,
      452
    ],
    [
      587,
      1049,
      362,
      463,
      191,
      462
    ]
  ],
  "enemy-jabil-masculino": [
    [
      114,
      9,
      267,
      492,
      133,
      491
    ],
    [
      611,
      11,
      309,
      491,
      151,
      490
    ],
    [
      105,
      523,
      289,
      487,
      154,
      486
    ],
    [
      575,
      534,
      338,
      479,
      169,
      478
    ],
    [
      44,
      1065,
      447,
      461,
      181,
      460
    ],
    [
      604,
      1047,
      329,
      479,
      164,
      478
    ]
  ],
  "enemy-jabil-feminino": [
    [
      133,
      10,
      249,
      490,
      124,
      489
    ],
    [
      600,
      10,
      300,
      492,
      149,
      491
    ],
    [
      96,
      523,
      309,
      490,
      158,
      489
    ],
    [
      589,
      535,
      342,
      475,
      171,
      474
    ],
    [
      47,
      1063,
      449,
      460,
      184,
      459
    ],
    [
      568,
      1049,
      355,
      474,
      202,
      473
    ]
  ]
};
