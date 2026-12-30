const COLOR_META = {
  vermelha: { label: 'Vermelha', time: '0 min', hex: '#dc2626' },
  laranja:  { label: 'Laranja',  time: '10 min', hex: '#ea580c' },
  amarela:  { label: 'Amarela',  time: '60 min', hex: '#ca8a04' },
  verde:    { label: 'Verde',    time: '120 min', hex: '#16a34a' },
  azul:     { label: 'Azul',     time: '240 min', hex: '#2563eb' }
};

const SPECIALTY_META = {
  adulto:           { label: 'Adulto / Geral' },
  trauma_violencia: { label: 'Trauma & Violência' },
  obstetricia:      { label: 'Obstetrícia' },
  cardiaca:         { label: 'Cardíaca' },
  neurologica:      { label: 'Neurológica' },
  idoso:            { label: 'Idoso' },
  pediatria:        { label: 'Pediatria' },
  saude_familia:    { label: 'Saúde da Família' },
  psiquiatria:      { label: 'Psiquiatria' }
};

const LEVEL_CONFIG = {
  1: { name: 'N1 — Acadêmico', time: 180, showFlags: true,  highlightVitals: true,  mult: 1.0 },
  2: { name: 'N2 — Júnior',    time: 180, showFlags: false, highlightVitals: true,  mult: 1.25 },
  3: { name: 'N3 — Sênior',    time: 180, showFlags: false, highlightVitals: false, mult: 1.5 }
};

const CASE_BANKS = {
  geral: [
    {
      id: 'carlos',
      name: 'Carlos Eduardo',
      age: 58,
      arrival: 'Chegada há 1 min',
      complaint: 'Dor torácica opressiva irradiada para MSE',
      correct: 'vermelha',
      discriminator: 'Dor precordial com comprometimento hemodinâmico/respiratório (risco imediato de vida — IAM / Síndrome Coronariana Aguda).',
      initialMessage: 'Enfermeira, tá apertando muito o meu peito… parece um peso subindo pro braço esquerdo. Tô suando frio.',
      avatar: { skin: '#d8a47f', hair: '#3b2f2f', shirt: '#1e3a8a', mood: 'pain', sweat: true },
      questions: [
        { q: 'Quando começou?', a: 'Faz uns 20 minutos, enquanto eu subia a escada. Não melhora parado.' },
        { q: 'Tem falta de ar?', a: 'Sim… sinto um aperto pra puxar o ar e um enjoo forte.' },
        { q: 'Já teve isso antes?', a: 'Não assim. Só tenho pressão alta e tomo losartana às vezes.' }
      ],
      vitals: [
        { name: 'PA', value: '88/54 mmHg', level: 'high' },
        { name: 'FC', value: '122 bpm', level: 'high' },
        { name: 'FR', value: '28 irpm', level: 'high' },
        { name: 'SpO₂', value: '91%', level: 'high' },
        { name: 'Temp', value: '36,4 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '9 / 10', level: 'high' },
        { name: 'Glicemia', value: '142 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '14', level: 'warn' }
      ],
      flags: [
        { text: 'Sudorese fria', critical: true },
        { text: 'Palidez cutânea', critical: true },
        { text: 'Hipotensão', critical: true }
      ],
      history: {
        comorbidities: 'Hipertensão arterial sistêmica, tabagismo (30 anos-maço), dislipidemia.',
        allergies: 'Nega alergias medicamentosas.',
        meds: 'Losartana 50 mg/dia (adesão irregular).',
        onset: 'Início súbito há ~20 min ao esforço leve, progressivo e sem melhora ao repouso.',
        exam: 'Regular estado geral, diaforético, extremidades frias, pulso fino e rápido, ausculta cardíaca taquicárdica.'
      },
      conductOptions: [
        { id: 'c1', text: 'Encaminhar imediatamente à Sala Vermelha / Emergência', correct: true },
        { id: 'c2', text: 'Realizar ECG de 12 derivações em até 10 min', correct: true },
        { id: 'c3', text: 'Monitorização multiparamétrica + acesso venoso calibroso', correct: true },
        { id: 'c4', text: 'Orientar aguardar na recepção sentado', correct: false }
      ]
    },
    {
      id: 'maria',
      name: 'Maria Helena',
      age: 67,
      arrival: 'Chegada há 3 min',
      complaint: 'Dispneia aguda moderada a grave (chiado)',
      correct: 'laranja',
      discriminator: 'Muito Urgente — desconforto respiratório importante (SpO₂ 90% em ar ambiente, fala entrecortada), porém hemodinamicamente estável no momento.',
      initialMessage: 'Estou… muito cansada… pra respirar. O chiado começou hoje cedo e não cedeu com a bombinha.',
      avatar: { skin: '#c99778', hair: '#94a3b8', shirt: '#0369a1', mood: 'tired', sweat: true },
      questions: [
        { q: 'Usou a bombinha?', a: 'Usei… duas vezes há uma hora… não aliviou quase nada.' },
        { q: 'Teve febre ou tosse?', a: 'Tosse seca… sem febre.' },
        { q: 'Consegue falar frases?', a: 'Só… frases curtas… me canso rápido.' }
      ],
      vitals: [
        { name: 'PA', value: '148/86 mmHg', level: 'warn' },
        { name: 'FC', value: '112 bpm', level: 'warn' },
        { name: 'FR', value: '27 irpm', level: 'high' },
        { name: 'SpO₂', value: '90%', level: 'high' },
        { name: 'Temp', value: '36,9 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '2 / 10', level: 'ok' },
        { name: 'Glicemia', value: '118 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' }
      ],
      flags: [
        { text: 'Sibilos audíveis', critical: true },
        { text: 'Fala entrecortada', critical: true }
      ],
      history: {
        comorbidities: 'Asma persistente moderada, hipotireoidismo.',
        allergies: 'Dipirona (urticária).',
        meds: 'Budesonida/formoterol inalatório, levotiroxina 50 mcg.',
        onset: 'Piora progressiva da dispneia há 6 horas, sem resposta ao resgate domiciliar.',
        exam: 'Lúcida, orientada, taquipneica, uso leve de musculatura acessória, sibilos difusos expiratórios.'
      },
      conductOptions: [
        { id: 'c1', text: 'Posicionar em Fowler (cabeceira elevada 45°–60°)', correct: true },
        { id: 'c2', text: 'Instalar oxigenoterapia titulada (alvo SpO₂ 92–96%)', correct: true },
        { id: 'c3', text: 'Priorizar avaliação médica imediata (≤ 10 min)', correct: true },
        { id: 'c4', text: 'Liberar para UBS de referência', correct: false }
      ]
    },
    {
      id: 'lucas',
      name: 'Lucas Mendes',
      age: 28,
      arrival: 'Chegada há 6 min',
      complaint: 'Febre alta e dor abdominal moderada',
      correct: 'amarela',
      discriminator: 'Urgente — dor moderada (EVA 6/10) e febre de 38,8 °C com taquicardia leve, sem sinais de choque ou instabilidade respiratória.',
      initialMessage: 'Tô com febre alta desde ontem e uma dor chata no lado direito da barriga que piorou hoje.',
      avatar: { skin: '#e5b899', hair: '#27272a', shirt: '#0f766e', mood: 'mild', sweat: true },
      questions: [
        { q: 'Onde dói mais?', a: 'Começou perto do umbigo e agora desceu pro lado direito.' },
        { q: 'Teve vômito ou diarreia?', a: 'Vomitei uma vez hoje cedo e perdi totalmente a fome.' },
        { q: 'Tomou antitérmico?', a: 'Tomei paracetamol há 4 horas, mas a febre voltou.' }
      ],
      vitals: [
        { name: 'PA', value: '118/74 mmHg', level: 'ok' },
        { name: 'FC', value: '104 bpm', level: 'warn' },
        { name: 'FR', value: '20 irpm', level: 'ok' },
        { name: 'SpO₂', value: '98%', level: 'ok' },
        { name: 'Temp', value: '38,8 °C', level: 'high' },
        { name: 'EVA (Dor)', value: '6 / 10', level: 'warn' },
        { name: 'Glicemia', value: '96 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' }
      ],
      flags: [
        { text: 'Febre alta', critical: false },
        { text: 'Dor em FID', critical: false }
      ],
      history: {
        comorbidities: 'Nega doenças crônicas.',
        allergies: 'Nega alergias.',
        meds: 'Nenhum medicamento de uso contínuo.',
        onset: 'Quadro iniciado há 24h com febre, hiporexia e migração da dor para fossa ilíaca direita.',
        exam: 'Consciente, orientado, hidratado, abdome levemente doloroso à palpação em FID.'
      },
      conductOptions: [
        { id: 'c1', text: 'Reavaliar sinais vitais e dor periodicamente', correct: true },
        { id: 'c2', text: 'Manter em jejum até avaliação médica (suspeita cirúrgica)', correct: true },
        { id: 'c3', text: 'Encaminhar para Sala Vermelha imediatamente', correct: false },
        { id: 'c4', text: 'Registrar escala de dor e evolução da temperatura', correct: true }
      ]
    },
    {
      id: 'ana',
      name: 'Ana Beatriz',
      age: 34,
      arrival: 'Chegada há 10 min',
      complaint: 'Entorse leve de tornozelo direito',
      correct: 'verde',
      discriminator: 'Pouco Urgente — dor leve (EVA 3/10), evento agudo menor, sinais vitais estáveis, sem deformidade ou déficit neurovascular.',
      initialMessage: 'Virei o pé descendo da calçada agora pouco. Tá um pouco inchado e doendo leve quando piso.',
      avatar: { skin: '#b57b5b', hair: '#1c1917', shirt: '#4f46e5', mood: 'mild', sweat: false },
      questions: [
        { q: 'Consegue apoiar o pé?', a: 'Consigo, mas incomoda um pouco pra caminhar normal.' },
        { q: 'Sentiu formigamento?', a: 'Não, os dedos estão normais e quentinhos.' },
        { q: 'Bateu a cabeça?', a: 'Não, só torci o tornozelo mesmo.' }
      ],
      vitals: [
        { name: 'PA', value: '122/78 mmHg', level: 'ok' },
        { name: 'FC', value: '78 bpm', level: 'ok' },
        { name: 'FR', value: '16 irpm', level: 'ok' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '36,5 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '3 / 10', level: 'ok' },
        { name: 'Glicemia', value: '92 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' }
      ],
      flags: [
        { text: 'Edema discreto', critical: false },
        { text: 'Perfusão preservada', critical: false }
      ],
      history: {
        comorbidities: 'Nega comorbidades.',
        allergies: 'Nega alergias.',
        meds: 'Anticoncepcional oral.',
        onset: 'Entorse por inversão há cerca de 40 min.',
        exam: 'Bom estado geral, edema discreto em maléolo lateral direito, sem deformidade óssea ou hematomas extensos.'
      },
      conductOptions: [
        { id: 'c1', text: 'Orientar repouso, elevação do membro e compressa fria local', correct: true },
        { id: 'c2', text: 'Classificar para atendimento em até 120 min', correct: true },
        { id: 'c3', text: 'Acionar equipe de parada cardiorrespiratória', correct: false },
        { id: 'c4', text: 'Checar perfusão periférica e mobilidade dos dedos', correct: true }
      ]
    },
    {
      id: 'joao',
      name: 'João Batista',
      age: 45,
      arrival: 'Chegada há 15 min',
      complaint: 'Renovação de receita de uso contínuo',
      correct: 'azul',
      discriminator: 'Não Urgente — demanda administrativa/crônica sem queixa aguda e com sinais vitais completamente normais.',
      initialMessage: 'Bom dia! Vim só renovar minha receita do remédio da pressão porque o posto perto de casa estava sem médico hoje.',
      avatar: { skin: '#e6bfa0', hair: '#4b5563', shirt: '#334155', mood: 'calm', sweat: false },
      questions: [
        { q: 'Está sentindo algo agora?', a: 'Não, tô me sentindo ótimo! Zero dor, zero tontura.' },
        { q: 'Ainda tem medicação?', a: 'Tenho comprimido para mais 4 dias, só vim garantir.' },
        { q: 'Alguma alteração na PA?', a: 'Aferi ontem e deu 12 por 8 certinho.' }
      ],
      vitals: [
        { name: 'PA', value: '124/80 mmHg', level: 'ok' },
        { name: 'FC', value: '72 bpm', level: 'ok' },
        { name: 'FR', value: '14 irpm', level: 'ok' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '36,3 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '0 / 10', level: 'ok' },
        { name: 'Glicemia', value: '94 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' }
      ],
      flags: [
        { text: 'Assintomático', critical: false },
        { text: 'Demanda de UBS', critical: false }
      ],
      history: {
        comorbidities: 'Hipertensão arterial controlada.',
        allergies: 'Nega alergias.',
        meds: 'Enalapril 10 mg/dia.',
        onset: 'Sem queixa aguda. Busca renovação de receita de rotina.',
        exam: 'Bom estado geral, corado, hidratado, eupneico em ar ambiente, sem alterações.'
      },
      conductOptions: [
        { id: 'c1', text: 'Orientar fluxo da Atenção Primária (UBS) para renovações futuras', correct: true },
        { id: 'c2', text: 'Acolher e informar tempo estimado de atendimento (até 240 min)', correct: true },
        { id: 'c3', text: 'Realizar ECG de emergência', correct: false },
        { id: 'c4', text: 'Registrar aferição normal dos sinais vitais', correct: true }
      ]
    },
    {
      id: 'fernanda',
      name: 'Fernanda Costa',
      age: 23,
      arrival: 'Chegada há 4 min',
      complaint: 'Cefaleia intensa súbita + fotofobia',
      correct: 'laranja',
      discriminator: 'Muito Urgente — dor intensa de início súbito (EVA 9/10) associada a fotofobia e febre, sinal de alerta para meningite ou evento neurológico.',
      initialMessage: 'Minha cabeça tá explodindo… começou de repente hoje de manhã e a luz da sala tá doendo demais nos meus olhos.',
      avatar: { skin: '#f0cbb0', hair: '#5c3a21', shirt: '#7c2d12', mood: 'pain', sweat: true },
      questions: [
        { q: 'Já teve enxaqueca?', a: 'Nunca desse jeito… essa dor veio muito forte de uma vez.' },
        { q: 'Sente o pescoço duro?', a: 'Sim, dói bastante pra abaixar o queixo no peito.' },
        { q: 'Teve febre?', a: 'Tive calafrios hoje cedo e medi 38,5 em casa.' }
      ],
      vitals: [
        { name: 'PA', value: '132/82 mmHg', level: 'ok' },
        { name: 'FC', value: '108 bpm', level: 'warn' },
        { name: 'FR', value: '22 irpm', level: 'warn' },
        { name: 'SpO₂', value: '97%', level: 'ok' },
        { name: 'Temp', value: '38,6 °C', level: 'high' },
        { name: 'EVA (Dor)', value: '9 / 10', level: 'high' },
        { name: 'Glicemia', value: '101 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' }
      ],
      flags: [
        { text: 'Fotofobia', critical: true },
        { text: 'Rigidez de nuca', critical: true },
        { text: 'Febre', critical: false }
      ],
      history: {
        comorbidities: 'Nega comorbidades prévias.',
        allergies: 'Nega alergias conhecidas.',
        meds: 'Nenhum.',
        onset: 'Cefaleia holocraniana súbita há 3 horas, acompanhada de náusea, febre e fotofobia.',
        exam: 'Lúcida, orientada, desconforto à luz, dor à flexão cervical.'
      },
      conductOptions: [
        { id: 'c1', text: 'Aplicar precaução para gotículas (máscara cirúrgica na paciente)', correct: true },
        { id: 'c2', text: 'Priorizar atendimento médico em até 10 min', correct: true },
        { id: 'c3', text: 'Reduzir estímulo luminoso enquanto aguarda avaliação', correct: true },
        { id: 'c4', text: 'Classificar como azul e orientar analgésico em casa', correct: false }
      ]
    }
  ],

  obstetricia: [
    {
      id: 'obs1',
      name: 'Camila Rocha',
      age: 31,
      arrival: 'Chegada há 1 min',
      complaint: 'Gestante 34s — PA 172/114, escotomas e cefaleia intensa',
      correct: 'vermelha',
      discriminator: 'Emergência Obstétrica — iminência de eclâmpsia (PA ≥ 160/110 + sintomas neurológicos: escotomas e cefaleia refratária).',
      initialMessage: 'Tô com 34 semanas… minha cabeça tá latejando muito e estou vendo pontinhos brilhantes piscando.',
      avatar: { skin: '#d6a481', hair: '#292524', shirt: '#be185d', mood: 'pain', sweat: true },
      questions: [
        { q: 'Tem dor na boca do estômago?', a: 'Sim, um aperto bem forte em cima da barriga.' },
        { q: 'O bebê está mexendo?', a: 'Senti mexer mais devagar hoje à tarde.' },
        { q: 'Já tinha pressão alta?', a: 'Só subiu depois de 28 semanas.' }
      ],
      vitals: [
        { name: 'PA', value: '172/114 mmHg', level: 'high' },
        { name: 'FC', value: '110 bpm', level: 'warn' },
        { name: 'FR', value: '24 irpm', level: 'warn' },
        { name: 'SpO₂', value: '96%', level: 'ok' },
        { name: 'Temp', value: '36,6 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '8 / 10', level: 'high' },
        { name: 'BCF', value: '148 bpm', level: 'ok' },
        { name: 'IG', value: '34 sem', level: 'warn' }
      ],
      flags: [
        { text: 'Iminência de Eclâmpsia', critical: true },
        { text: 'Escotomas', critical: true }
      ],
      history: {
        comorbidities: 'Pré-eclâmpsia em acompanhamento de alto risco.',
        allergies: 'Nega alergias.',
        meds: 'Metildopa 500 mg 8/8h.',
        onset: 'Cefaleia e alterações visuais iniciadas há 40 min.',
        exam: 'Edema de face e MMII 3+/4+, hiperreflexia, dor epigástrica.'
      },
      conductOptions: [
        { id: 'c1', text: 'Encaminhar imediatamente à Sala de Emergência Obstétrica', correct: true },
        { id: 'c2', text: 'Posicionar em decúbito lateral esquerdo e monitorar PA/BCF', correct: true },
        { id: 'c3', text: 'Acesso venoso calibroso para preparo de sulfato de magnésio', correct: true },
        { id: 'c4', text: 'Orientar aguardar na recepção por 60 min', correct: false }
      ]
    },
    {
      id: 'obs2',
      name: 'Juliana Alves',
      age: 26,
      arrival: 'Chegada há 3 min',
      complaint: 'Gestante 29s — sangramento vaginal vivo moderado',
      correct: 'laranja',
      discriminator: 'Muito Urgente — sangramento vaginal no 3º trimestre (suspeita de placenta prévia / DPP), risco materno-fetal elevado.',
      initialMessage: 'Enfermeira, comecei a sangrar vermelho vivo agora pouco, não foi muito, mas fiquei apavorada.',
      avatar: { skin: '#b57b5b', hair: '#1c1917', shirt: '#9d174d', mood: 'tired', sweat: true },
      questions: [
        { q: 'Sente a barriga dura ou dor?', a: 'Uma cólica leve, mas não está muito dura.' },
        { q: 'Fez esforço ou relação?', a: 'Não, eu estava deitada assistindo TV.' },
        { q: 'Sente o bebê mexer?', a: 'Sim, ele mexeu agora no caminho.' }
      ],
      vitals: [
        { name: 'PA', value: '108/68 mmHg', level: 'warn' },
        { name: 'FC', value: '104 bpm', level: 'warn' },
        { name: 'FR', value: '20 irpm', level: 'ok' },
        { name: 'SpO₂', value: '98%', level: 'ok' },
        { name: 'Temp', value: '36,5 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '4 / 10', level: 'warn' },
        { name: 'BCF', value: '142 bpm', level: 'ok' },
        { name: 'IG', value: '29 sem', level: 'warn' }
      ],
      flags: [
        { text: 'Sangramento 3º tri', critical: true },
        { text: 'Risco placentário', critical: true }
      ],
      history: {
        comorbidities: 'Cesárea prévia há 3 anos.',
        allergies: 'Nega alergias.',
        meds: 'Ácido fólico e sulfato ferroso.',
        onset: 'Sangramento vaginal indolor de início há 30 min.',
        exam: 'Lúcida, ansiosa, útero normotônico, absorvente com sangramento vermelho vivo moderado.'
      },
      conductOptions: [
        { id: 'c1', text: 'NÃO realizar toque vaginal antes de ultrassonografia', correct: true },
        { id: 'c2', text: 'Priorizar avaliação médica obstétrica em até 10 min', correct: true },
        { id: 'c3', text: 'Monitorar sinais vitais, sangramento e BCF', correct: true },
        { id: 'c4', text: 'Liberar para casa com orientação de repouso', correct: false }
      ]
    },
    {
      id: 'obs3',
      name: 'Patrícia Lima',
      age: 22,
      arrival: 'Chegada há 8 min',
      complaint: 'Gestante 11s — náuseas e vômitos persistentes',
      correct: 'amarela',
      discriminator: 'Urgente — múltiplos episódios de vômitos com sinais leves de desidratação, estável hemodinamicamente.',
      initialMessage: 'Desde ontem tudo que eu como ou bebo eu vomito. Tô bem fraca e com a boca muito seca.',
      avatar: { skin: '#e8c0a2', hair: '#451a03', shirt: '#7e22ce', mood: 'mild', sweat: false },
      questions: [
        { q: 'Quantas vezes vomitou?', a: 'Umas 6 vezes desde ontem à noite.' },
        { q: 'Consegue urinar?', a: 'Urinei pouco hoje e saiu bem amarelinha.' },
        { q: 'Teve febre ou sangramento?', a: 'Não, nenhum dos dois.' }
      ],
      vitals: [
        { name: 'PA', value: '104/66 mmHg', level: 'ok' },
        { name: 'FC', value: '102 bpm', level: 'warn' },
        { name: 'FR', value: '18 irpm', level: 'ok' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '36,7 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '2 / 10', level: 'ok' },
        { name: 'Glicemia', value: '76 mg/dL', level: 'warn' },
        { name: 'IG', value: '11 sem', level: 'ok' }
      ],
      flags: [
        { text: 'Desidratação leve', critical: false },
        { text: 'Vômitos repetidos', critical: false }
      ],
      history: {
        comorbidities: 'Primigesta, sem comorbidades.',
        allergies: 'Nega alergias.',
        meds: 'Ácido fólico.',
        onset: 'Piora de náuseas/vômitos nas últimas 24h.',
        exam: 'Mucosas secas, leve taquicardia, orientada.'
      },
      conductOptions: [
        { id: 'c1', text: 'Reavaliar sinais vitais e glicemia capilar', correct: true },
        { id: 'c2', text: 'Avaliar grau de hidratação e diurese', correct: true },
        { id: 'c3', text: 'Encaminhar para Sala Vermelha imediata', correct: false },
        { id: 'c4', text: 'Registrar peso e frequência de vômitos', correct: true }
      ]
    },
    {
      id: 'obs4',
      name: 'Renata Souza',
      age: 29,
      arrival: 'Chegada há 12 min',
      complaint: 'Gestante 20s — dúvidas sobre resultado de exame de rotina',
      correct: 'azul',
      discriminator: 'Não Urgente — demanda de pré-natal ambulatorial, assintomática e estável.',
      initialMessage: 'Oi! Fiz meus exames de sangue do pré-natal e vim mostrar aqui porque só tenho consulta no posto semana que vem.',
      avatar: { skin: '#f0cbb0', hair: '#5c3a21', shirt: '#0f766e', mood: 'calm', sweat: false },
      questions: [
        { q: 'Está sentindo alguma dor?', a: 'Não, nada! Estou super bem.' },
        { q: 'Algum sangramento ou perda de líquido?', a: 'Não, nadinha.' }
      ],
      vitals: [
        { name: 'PA', value: '114/72 mmHg', level: 'ok' },
        { name: 'FC', value: '78 bpm', level: 'ok' },
        { name: 'FR', value: '16 irpm', level: 'ok' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '36,4 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '0 / 10', level: 'ok' },
        { name: 'BCF', value: '146 bpm', level: 'ok' },
        { name: 'IG', value: '20 sem', level: 'ok' }
      ],
      flags: [
        { text: 'Assintomática', critical: false },
        { text: 'Rotina pré-natal', critical: false }
      ],
      history: {
        comorbidities: 'Pré-natal de risco habitual.',
        allergies: 'Nega alergias.',
        meds: 'Polivitamínico gestacional.',
        onset: 'Sem queixas agudas.',
        exam: 'Bom estado geral, corada, hidratada.'
      },
      conductOptions: [
        { id: 'c1', text: 'Acolher e orientar retorno à UBS para seguimento do pré-natal', correct: true },
        { id: 'c2', text: 'Informar tempo de espera (até 240 min)', correct: true },
        { id: 'c3', text: 'Iniciar sulfato de magnésio', correct: false }
      ]
    }
  ],

  idoso: [
    {
      id: 'ido1',
      name: 'Seu Antônio',
      age: 79,
      arrival: 'Chegada há 1 min',
      complaint: 'Fraqueza súbita em braço direito e fala arrastada',
      correct: 'vermelha',
      discriminator: 'Emergência Neurológica — déficit motor focal agudo e disartria (suspeita de AVC dentro da janela terapêutica).',
      initialMessage: 'A… a boca dele entortou do nada e ele não consegue levantar o braço direito… começou agora há 20 minutos!',
      avatar: { skin: '#c99778', hair: '#cbd5e1', shirt: '#1e3a8a', mood: 'pain', sweat: true },
      questions: [
        { q: 'Hora exata que estava bem?', a: 'Às 13h00 ele estava conversando normal, às 13h10 começou.' },
        { q: 'Ele usa anticoagulante?', a: 'Toma AAS e remédio pra pressão todo dia.' }
      ],
      vitals: [
        { name: 'PA', value: '188/102 mmHg', level: 'high' },
        { name: 'FC', value: '96 bpm', level: 'warn' },
        { name: 'FR', value: '20 irpm', level: 'ok' },
        { name: 'SpO₂', value: '95%', level: 'ok' },
        { name: 'Temp', value: '36,6 °C', level: 'ok' },
        { name: 'Glicemia', value: '112 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '13', level: 'warn' },
        { name: 'EVA (Dor)', value: '0 / 10', level: 'ok' }
      ],
      flags: [
        { text: 'Déficit motor súbito', critical: true },
        { text: 'Janela de AVC', critical: true }
      ],
      history: {
        comorbidities: 'Hipertensão arterial, fibrilação atrial.',
        allergies: 'Nega alergias.',
        meds: 'Losartana, AAS 100 mg.',
        onset: 'Início súbito há 20 minutos.',
        exam: 'Desvio de rima labial à esquerda, hemiparesia direita, disartria.'
      },
      conductOptions: [
        { id: 'c1', text: 'Acionar protocolo AVC / Sala Vermelha imediatamente', correct: true },
        { id: 'c2', text: 'Confirmar hora exata da última vez visto bem (LKW)', correct: true },
        { id: 'c3', text: 'Checar glicemia capilar imediata', correct: true },
        { id: 'c4', text: 'Aguardar na recepção até completar 1 hora', correct: false }
      ]
    },
    {
      id: 'ido2',
      name: 'Dona Tereza',
      age: 82,
      arrival: 'Chegada há 4 min',
      complaint: 'Confusão mental aguda e sonolência',
      correct: 'laranja',
      discriminator: 'Muito Urgente — alteração aguda do nível de consciência (delirium) com taquicardia e hipotensão limítrofe (suspeita de sepse no idoso).',
      initialMessage: 'Ela sempre é bem lúcida, mas hoje acordou muito confusa, sonolenta e falando coisas sem sentido.',
      avatar: { skin: '#e5b899', hair: '#e2e8f0', shirt: '#6b21a8', mood: 'tired', sweat: true },
      questions: [
        { q: 'Teve febre?', a: 'Não teve febre, só ficou bem mole e fria.' },
        { q: 'Mudou a urina?', a: 'A urina está com cheiro muito forte há 2 dias.' }
      ],
      vitals: [
        { name: 'PA', value: '94/58 mmHg', level: 'high' },
        { name: 'FC', value: '114 bpm', level: 'high' },
        { name: 'FR', value: '24 irpm', level: 'warn' },
        { name: 'SpO₂', value: '93%', level: 'warn' },
        { name: 'Temp', value: '35,8 °C', level: 'warn' },
        { name: 'Glicemia', value: '126 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '13', level: 'warn' },
        { name: 'EVA (Dor)', value: '1 / 10', level: 'ok' }
      ],
      flags: [
        { text: 'Delirium agudo', critical: true },
        { text: 'Suspeita de Sepse', critical: true }
      ],
      history: {
        comorbidities: 'Diabetes tipo 2, insuficiência renal crônica leve.',
        allergies: 'Nega alergias.',
        meds: 'Metformina, enalapril.',
        onset: 'Sonolência e confusão mental iniciadas há 8 horas.',
        exam: 'Desorientada no tempo/espaço, perfusão lentificada (TEC 4s).'
      },
      conductOptions: [
        { id: 'c1', text: 'Abrir protocolo de Sepse (avaliação médica ≤ 10 min)', correct: true },
        { id: 'c2', text: 'Monitorização de sinais vitais + acesso venoso', correct: true },
        { id: 'c3', text: 'Avaliar glicemia capilar e nível de consciência', correct: true },
        { id: 'c4', text: 'Dar alta por não ter febre', correct: false }
      ]
    },
    {
      id: 'ido3',
      name: 'Sr. Roberto',
      age: 74,
      arrival: 'Chegada há 8 min',
      complaint: 'Dor lombar moderada após agachar no jardim',
      correct: 'amarela',
      discriminator: 'Urgente — dor moderada (EVA 6/10) em paciente idoso sem déficit neurológico nem instabilidade.',
      initialMessage: 'Fui pegar um vaso no quintal ontem e travou minhas costas. Dói quando levanto.',
      avatar: { skin: '#d8a47f', hair: '#94a3b8', shirt: '#0f766e', mood: 'mild', sweat: false },
      questions: [
        { q: 'Perdeu força nas pernas?', a: 'Não, ando normal, só travado.' },
        { q: 'Bateu a cabeça?', a: 'Não caí nem bati nada.' }
      ],
      vitals: [
        { name: 'PA', value: '138/82 mmHg', level: 'ok' },
        { name: 'FC', value: '84 bpm', level: 'ok' },
        { name: 'FR', value: '18 irpm', level: 'ok' },
        { name: 'SpO₂', value: '97%', level: 'ok' },
        { name: 'Temp', value: '36,4 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '6 / 10', level: 'warn' },
        { name: 'Glicemia', value: '108 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' }
      ],
      flags: [
        { text: 'Dor moderada', critical: false },
        { text: 'Sem déficit motor', critical: false }
      ],
      history: {
        comorbidities: 'Artrose lombar, hipertensão controlada.',
        allergies: 'Nega alergias.',
        meds: 'Losartana 50 mg.',
        onset: 'Dor mecânica após esforço há 18 horas.',
        exam: 'Deambula com leve desconforto, força preservada em MMII.'
      },
      conductOptions: [
        { id: 'c1', text: 'Prevenir risco de queda durante espera (cadeira de rodas/apoio)', correct: true },
        { id: 'c2', text: 'Registrar escala de dor EVA e sinais vitais', correct: true },
        { id: 'c3', text: 'Encaminhar para Sala Vermelha', correct: false }
      ]
    },
    {
      id: 'ido4',
      name: 'Dona Lúcia',
      age: 71,
      arrival: 'Chegada há 14 min',
      complaint: 'Esquecimento leve e pedido de troca de receita',
      correct: 'verde',
      discriminator: 'Pouco Urgente — queixa crônica sem sinal agudo, sinais vitais normais; idosa hígida com acompanhante.',
      initialMessage: 'Vim pedir pra trocar a marca do meu colírio e aproveitar pra medir minha pressão, meu olho está um pouco seco.',
      avatar: { skin: '#b57b5b', hair: '#cbd5e1', shirt: '#334155', mood: 'calm', sweat: false },
      questions: [
        { q: 'Está com dor no olho ou baixa visão?', a: 'Não, só um ressecamento leve mesmo.' }
      ],
      vitals: [
        { name: 'PA', value: '130/78 mmHg', level: 'ok' },
        { name: 'FC', value: '74 bpm', level: 'ok' },
        { name: 'FR', value: '16 irpm', level: 'ok' },
        { name: 'SpO₂', value: '98%', level: 'ok' },
        { name: 'Temp', value: '36,3 °C', level: 'ok' },
        { name: 'EVA (Dor)', value: '1 / 10', level: 'ok' },
        { name: 'Glicemia', value: '98 mg/dL', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' }
      ],
      flags: [
        { text: 'Baixa complexidade', critical: false }
      ],
      history: {
        comorbidities: 'Glaucoma controlado.',
        allergies: 'Nega alergias.',
        meds: 'Timolol colírio.',
        onset: 'Queixa ocular leve há 5 dias.',
        exam: 'Lúcida, orientada, sem hiperemia ocular importante.'
      },
      conductOptions: [
        { id: 'c1', text: 'Classificar conforme prioridade e acomodar confortavelmente', correct: true },
        { id: 'c2', text: 'Orientar seguimento com oftalmologista ambulatorial', correct: true },
        { id: 'c3', text: 'Iniciar protocolo de AVC', correct: false }
      ]
    }
  ],

  pediatria: [
    {
      id: 'ped1',
      name: 'Enzo (8 meses)',
      age: '8 meses',
      arrival: 'Chegada há 1 min',
      complaint: 'Esforço respiratório intenso e cianose labial',
      correct: 'vermelha',
      discriminator: 'Emergência Pediátrica — insuficiência respiratória grave (SpO₂ 86%, cianose perioral, gemência).',
      initialMessage: 'Ele está muito cansadinho, as costelas estão afundando e a boquinha ficou roxa quando chorou!',
      avatar: { skin: '#f0cbb0', hair: '#3b2f2f', shirt: '#0284c7', mood: 'pain', sweat: true },
      questions: [
        { q: 'Conseguiu mamar?', a: 'Não conseguiu mamar desde cedo, só geme.' },
        { q: 'Está resfriado?', a: 'Começou com nariz escorrendo há 3 dias.' }
      ],
      vitals: [
        { name: 'FC', value: '178 bpm', level: 'high' },
        { name: 'FR', value: '64 irpm', level: 'high' },
        { name: 'SpO₂', value: '86%', level: 'high' },
        { name: 'Temp', value: '37,9 °C', level: 'warn' },
        { name: 'Glasgow', value: '13', level: 'warn' },
        { name: 'PA', value: 'n/a (lact.)', level: 'ok' },
        { name: 'Glicemia', value: '84 mg/dL', level: 'ok' },
        { name: 'Dor (FLACC)', value: '6 / 10', level: 'warn' }
      ],
      flags: [
        { text: 'Cianose perioral', critical: true },
        { text: 'Tiragem grave', critical: true }
      ],
      history: {
        comorbidities: 'Nascido a termo, sem doenças prévias.',
        allergies: 'Nega alergias.',
        meds: 'Nenhum.',
        onset: 'Piora rápida do padrão respiratório nas últimas 2 horas.',
        exam: 'Gemência, batimento de asa de nariz, tiragem subcostal e intercostal acentuada.'
      },
      conductOptions: [
        { id: 'c1', text: 'Encaminhar imediatamente à Sala de Emergência Pediátrica', correct: true },
        { id: 'c2', text: 'Iniciar oxigenoterapia imediata com monitorização contínua', correct: true },
        { id: 'c3', text: 'Aguardar consulta na recepção pediátrica', correct: false }
      ]
    },
    {
      id: 'ped2',
      name: 'Sofia (4 anos)',
      age: 4,
      arrival: 'Chegada há 3 min',
      complaint: 'Febre alta 39,5 °C e manchas arroxeadas na pele',
      correct: 'laranja',
      discriminator: 'Muito Urgente — febre alta em criança associada a exantema petequial/não clareável (sinal de alerta para doença meningocócica).',
      initialMessage: 'Ela está queimando de febre e apareceram essas pintinhas roxas que não somem quando aperto o dedo!',
      avatar: { skin: '#d8a47f', hair: '#1c1917', shirt: '#db2777', mood: 'tired', sweat: true },
      questions: [
        { q: 'Está sonolenta?', a: 'Mais quietinha e chorosa que o normal.' },
        { q: 'As manchas aumentaram?', a: 'Sim, começaram na perna e já foram pro braço.' }
      ],
      vitals: [
        { name: 'FC', value: '142 bpm', level: 'high' },
        { name: 'FR', value: '30 irpm', level: 'warn' },
        { name: 'SpO₂', value: '96%', level: 'ok' },
        { name: 'Temp', value: '39,5 °C', level: 'high' },
        { name: 'Glasgow', value: '14', level: 'warn' },
        { name: 'Glicemia', value: '92 mg/dL', level: 'ok' },
        { name: 'PA', value: '96/60 mmHg', level: 'ok' },
        { name: 'Dor', value: '5 / 10', level: 'warn' }
      ],
      flags: [
        { text: 'Petéquias', critical: true },
        { text: 'Febre alta', critical: true }
      ],
      history: {
        comorbidities: 'Vacinação em atraso.',
        allergies: 'Nega alergias.',
        meds: 'Dipirona há 3h sem melhora.',
        onset: 'Febre há 12h e surgimento de petéquias há 2h.',
        exam: 'Prostrada, petéquias em MMII que não desaparecem à digitopressão.'
      },
      conductOptions: [
        { id: 'c1', text: 'Isolamento de gotículas imediato (máscara cirúrgica)', correct: true },
        { id: 'c2', text: 'Priorizar atendimento médico em até 10 min', correct: true },
        { id: 'c3', text: 'Orientar retorno em 48h se persistir a febre', correct: false }
      ]
    },
    {
      id: 'ped3',
      name: 'Miguel (7 anos)',
      age: 7,
      arrival: 'Chegada há 7 min',
      complaint: 'Dor de ouvido moderada e febre baixa',
      correct: 'amarela',
      discriminator: 'Urgente — dor aguda moderada (EVA 6/10) em criança hidratada, sem sinais de alarme respiratório ou neurológico.',
      initialMessage: 'Mãe, meu ouvido direito tá doendo muito desde de madrugada!',
      avatar: { skin: '#e5b899', hair: '#27272a', shirt: '#16a34a', mood: 'mild', sweat: false },
      questions: [
        { q: 'Saiu secreção do ouvido?', a: 'Não, só está reclamando bastante da dor.' },
        { q: 'Está comendo e bebendo?', a: 'Tomou suco agora pouco normal.' }
      ],
      vitals: [
        { name: 'FC', value: '104 bpm', level: 'ok' },
        { name: 'FR', value: '22 irpm', level: 'ok' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '37,8 °C', level: 'warn' },
        { name: 'Glasgow', value: '15', level: 'ok' },
        { name: 'Glicemia', value: '90 mg/dL', level: 'ok' },
        { name: 'PA', value: '102/64 mmHg', level: 'ok' },
        { name: 'Dor', value: '6 / 10', level: 'warn' }
      ],
      flags: [
        { text: 'Otalgia moderada', critical: false }
      ],
      history: {
        comorbidities: 'Nega doenças crônicas.',
        allergies: 'Nega alergias.',
        meds: 'Nenhum.',
        onset: 'Otalgia direita iniciada há 6 horas.',
        exam: 'Ativo, hidratado, sem desconforto respiratório.'
      },
      conductOptions: [
        { id: 'c1', text: 'Registrar peso atual para cálculo de medicação pediátrica', correct: true },
        { id: 'c2', text: 'Reavaliar dor e temperatura durante espera', correct: true },
        { id: 'c3', text: 'Iniciar isolamento respiratório', correct: false }
      ]
    },
    {
      id: 'ped4',
      name: 'Helena (6 anos)',
      age: 6,
      arrival: 'Chegada há 12 min',
      complaint: 'Coriza clara e tosse leve há 3 dias',
      correct: 'verde',
      discriminator: 'Pouco Urgente — síndrome gripal leve, afebril, eupneica e ativa.',
      initialMessage: 'Ela só está com o nariz escorrendo e uma tossinha seca, mas brincando normalmente.',
      avatar: { skin: '#b57b5b', hair: '#1c1917', shirt: '#f59e0b', mood: 'calm', sweat: false },
      questions: [
        { q: 'Teve febre?', a: 'Não teve nenhuma febre.' },
        { q: 'Cansaço pra brincar?', a: 'Não, continua correndo pela casa.' }
      ],
      vitals: [
        { name: 'FC', value: '94 bpm', level: 'ok' },
        { name: 'FR', value: '20 irpm', level: 'ok' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '36,6 °C', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' },
        { name: 'Glicemia', value: '88 mg/dL', level: 'ok' },
        { name: 'PA', value: '100/62 mmHg', level: 'ok' },
        { name: 'Dor', value: '0 / 10', level: 'ok' }
      ],
      flags: [
        { text: 'Quadro leve', critical: false }
      ],
      history: {
        comorbidities: 'Saudável.',
        allergies: 'Nega alergias.',
        meds: 'Lavagem nasal com SF 0,9%.',
        onset: 'Rinorreia clara há 3 dias.',
        exam: 'Corada, hidratada, eupneica, bom estado geral.'
      },
      conductOptions: [
        { id: 'c1', text: 'Orientar hidratação oral e lavagem nasal', correct: true },
        { id: 'c2', text: 'Orientar sinais de alerta respiratórios aos pais', correct: true },
        { id: 'c3', text: 'Encaminhar para Sala Vermelha', correct: false }
      ]
    }
  ],

  psiquiatria: [
    {
      id: 'psi1',
      name: 'Rafael Nunes',
      age: 29,
      arrival: 'Chegada há 1 min',
      complaint: 'Ideação suicida aguda com plano e tentativa recente',
      correct: 'vermelha',
      discriminator: 'Emergência Psiquiátrica — risco imediato de morte / autoagressão grave com tentativa recente.',
      initialMessage: 'Eu não quero mais viver… acabei de tomar vários comprimidos e só me trouxeram aqui porque me acharam.',
      avatar: { skin: '#d8a47f', hair: '#27272a', shirt: '#334155', mood: 'pain', sweat: true },
      questions: [
        { q: 'Quais comprimidos tomou?', a: 'Uma cartela inteira de remédio pra dormir há 40 min.' },
        { q: 'Está com tontura?', a: 'Sim… muito sono e tudo girando.' }
      ],
      vitals: [
        { name: 'PA', value: '96/60 mmHg', level: 'warn' },
        { name: 'FC', value: '112 bpm', level: 'warn' },
        { name: 'FR', value: '11 irpm', level: 'high' },
        { name: 'SpO₂', value: '91%', level: 'high' },
        { name: 'Temp', value: '36,2 °C', level: 'ok' },
        { name: 'Glasgow', value: '12', level: 'high' },
        { name: 'Glicemia', value: '98 mg/dL', level: 'ok' },
        { name: 'Risco', value: 'IMEDIATO', level: 'high' }
      ],
      flags: [
        { text: 'Intoxicação exógena', critical: true },
        { text: 'Risco de suicídio', critical: true }
      ],
      history: {
        comorbidities: 'Depressão maior grave.',
        allergies: 'Nega alergias.',
        meds: 'Clonazepam, sertralina.',
        onset: 'Ingesta medicamentosa intencional há ~40 min.',
        exam: 'Sonolento, bradipneico, pupilas mióticas, risco de rebaixamento.'
      },
      conductOptions: [
        { id: 'c1', text: 'Encaminhar imediatamente à Sala Vermelha para suporte ventilatório', correct: true },
        { id: 'c2', text: 'Manter vigilância contínua (nunca deixar sozinho)', correct: true },
        { id: 'c3', text: 'Afastar objetos perfurocortantes/riscos do leito', correct: true },
        { id: 'c4', text: 'Orientar aguardar na sala de espera externa', correct: false }
      ]
    },
    {
      id: 'psi2',
      name: 'Marcelo Dias',
      age: 37,
      arrival: 'Chegada há 3 min',
      complaint: 'Agitação psicomotora intensa e discurso desorganizado',
      correct: 'laranja',
      discriminator: 'Muito Urgente — agitação psicomotora aguda com risco potencial para si ou para terceiros, necessitando manejo em até 10 min.',
      initialMessage: 'Saiam de perto! Vocês estão me vigiando! Não quero sentar, ninguém vai me segurar aqui!',
      avatar: { skin: '#b57b5b', hair: '#1c1917', shirt: '#7c2d12', mood: 'pain', sweat: true },
      questions: [
        { q: 'Usou alguma substância?', a: 'A esposa relatou que parou a medicação há 2 semanas.' },
        { q: 'Está dormindo?', a: 'Não dorme há 3 noites seguidas.' }
      ],
      vitals: [
        { name: 'PA', value: '154/92 mmHg', level: 'warn' },
        { name: 'FC', value: '118 bpm', level: 'high' },
        { name: 'FR', value: '24 irpm', level: 'warn' },
        { name: 'SpO₂', value: '97%', level: 'ok' },
        { name: 'Temp', value: '36,9 °C', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' },
        { name: 'Glicemia', value: '108 mg/dL', level: 'ok' },
        { name: 'Risco', value: 'ALTO', level: 'high' }
      ],
      flags: [
        { text: 'Agitação aguda', critical: true },
        { text: 'Risco a terceiros', critical: true }
      ],
      history: {
        comorbidities: 'Transtorno afetivo bipolar.',
        allergies: 'Haloperidol (distonia).',
        meds: 'Lítio (suspendeu por conta própria).',
        onset: 'Escalando em agitação e irritabilidade há 24h.',
        exam: 'Logorreico, taquicárdico, recusa contato próximo.'
      },
      conductOptions: [
        { id: 'c1', text: 'Realizar manejo verbal calmo em ambiente seguro e sem estímulos', correct: true },
        { id: 'c2', text: 'Priorizar avaliação médica imediata (≤ 10 min)', correct: true },
        { id: 'c3', text: 'Registrar alergia a haloperidol no prontuário', correct: true },
        { id: 'c4', text: 'Confrontar verbalmente para que fique quieto', correct: false }
      ]
    },
    {
      id: 'psi3',
      name: 'Beatriz Oliveira',
      age: 25,
      arrival: 'Chegada há 7 min',
      complaint: 'Crise de ansiedade / palpitações e medo intenso',
      correct: 'amarela',
      discriminator: 'Urgente — crise de ansiedade aguda com taquicardia e hiperventilação leve, consciente e cooperativa.',
      initialMessage: 'Meu coração tá disparado e acho que vou desmaiar, não consigo relaxar desde que discuti no trabalho.',
      avatar: { skin: '#e5b899', hair: '#451a03', shirt: '#4f46e5', mood: 'tired', sweat: true },
      questions: [
        { q: 'Tem dor no peito irradiando?', a: 'Não, só um aperto leve junto com a tremedeira.' },
        { q: 'Já teve crise parecida?', a: 'Sim, duas vezes esse ano.' }
      ],
      vitals: [
        { name: 'PA', value: '132/84 mmHg', level: 'ok' },
        { name: 'FC', value: '108 bpm', level: 'warn' },
        { name: 'FR', value: '24 irpm', level: 'warn' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '36,5 °C', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' },
        { name: 'Glicemia', value: '96 mg/dL', level: 'ok' },
        { name: 'EVA (Dor)', value: '2 / 10', level: 'ok' }
      ],
      flags: [
        { text: 'Hiperventilação leve', critical: false }
      ],
      history: {
        comorbidities: 'Transtorno de ansiedade generalizada.',
        allergies: 'Nega alergias.',
        meds: 'Escitalopram 10 mg.',
        onset: 'Início há 40 min após estressor agudo.',
        exam: 'Tremor fino de extremidades, orientada, cooperativa.'
      },
      conductOptions: [
        { id: 'c1', text: 'Acolher em ambiente calmo e guiar respiração lenta', correct: true },
        { id: 'c2', text: 'Excluir causas orgânicas com aferição completa de SSVV', correct: true },
        { id: 'c3', text: 'Deixar a paciente sem orientação', correct: false }
      ]
    },
    {
      id: 'psi4',
      name: 'Paulo Henrique',
      age: 41,
      arrival: 'Chegada há 15 min',
      complaint: 'Insônia leve e pedido de encaminhamento ao CAPS',
      correct: 'azul',
      discriminator: 'Não Urgente — demanda crônica de saúde mental sem risco de auto/heteroagressão.',
      initialMessage: 'Faz um mês que tô dormindo mal e queria um encaminhamento pro psicólogo ou CAPS.',
      avatar: { skin: '#e6bfa0', hair: '#4b5563', shirt: '#0f766e', mood: 'calm', sweat: false },
      questions: [
        { q: 'Pensamentos de se machucar?', a: 'Não, nenhum. Só queria dormir melhor mesmo.' }
      ],
      vitals: [
        { name: 'PA', value: '122/78 mmHg', level: 'ok' },
        { name: 'FC', value: '74 bpm', level: 'ok' },
        { name: 'FR', value: '16 irpm', level: 'ok' },
        { name: 'SpO₂', value: '99%', level: 'ok' },
        { name: 'Temp', value: '36,4 °C', level: 'ok' },
        { name: 'Glasgow', value: '15', level: 'ok' },
        { name: 'Glicemia', value: '94 mg/dL', level: 'ok' },
        { name: 'Risco', value: 'BAIXO', level: 'ok' }
      ],
      flags: [
        { text: 'Demanda ambulatorial', critical: false }
      ],
      history: {
        comorbidities: 'Nega comorbidades.',
        allergies: 'Nega alergias.',
        meds: 'Nenhum.',
        onset: 'Insônia inicial leve há 30 dias.',
        exam: 'Calmo, orientado, discurso coerente, sem sofrimento agudo.'
      },
      conductOptions: [
        { id: 'c1', text: 'Orientar fluxo de acolhimento na UBS / CAPS', correct: true },
        { id: 'c2', text: 'Acolher com escuta qualificada', correct: true },
        { id: 'c3', text: 'Aplicar contenção física', correct: false }
      ]
    }
  ]
};

// Sector mapping (reuses existing high-fidelity clinical cases into specific sectors)
CASE_BANKS.adulto = [CASE_BANKS.geral[2], CASE_BANKS.geral[3]];
CASE_BANKS.cardiaca = [CASE_BANKS.geral[0], CASE_BANKS.geral[1]];
CASE_BANKS.neurologica = [CASE_BANKS.geral[5], CASE_BANKS.idoso[0]];
CASE_BANKS.saude_familia = [CASE_BANKS.geral[4], CASE_BANKS.obstetricia[3]];

if (typeof CASE_BANKS_DATA !== 'undefined') {
  Object.keys(CASE_BANKS_DATA).forEach((k) => {
    CASE_BANKS[k] = CASE_BANKS_DATA[k];
  });
}

let state = {
  selectedSectors: ['adulto'],
  deck: [],
  level: 1,
  index: 0,
  score: 0,
  timer: 45,
  intervalId: null,
  selectedConducts: new Set(),
  results: [],
  startTime: 0
};

const el = (id) => document.getElementById(id);
const activeCases = () => state.deck;
const levelCfg = () => LEVEL_CONFIG[state.level] || LEVEL_CONFIG[3];

function getTargetPatientCount() {
  const inp = el('input-patient-count');
  const val = inp ? parseInt(inp.value, 10) : 5;
  return Number.isNaN(val) ? 5 : Math.min(200, Math.max(5, val));
}

function buildDeck() {
  const seen = new Set();
  const pool = [];
  state.selectedSectors.forEach((sec) => {
    (CASE_BANKS[sec] || []).forEach((item) => {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        pool.push(item);
      }
    });
  });
  const base = pool.length ? pool : [...CASE_BANKS.geral];
  const target = getTargetPatientCount();
  const deck = [];
  for (let i = 0; i < target; i++) {
    deck.push(base[i % base.length]);
  }
  state.deck = deck;
}

function getSelectedLabel() {
  if (state.selectedSectors.length === 1) {
    return SPECIALTY_META[state.selectedSectors[0]].label;
  }
  return `${state.selectedSectors.length} Setores`;
}

function renderPatientSVG(a) {
  const browPath =
    a.mood === 'pain'
      ? 'M68 82 Q80 74 92 84 M108 84 Q120 74 132 82'
      : a.mood === 'tired'
      ? 'M68 85 Q80 79 92 86 M108 86 Q120 79 132 85'
      : 'M68 80 Q80 76 92 80 M108 80 Q120 76 132 80';

  const mouthPath =
    a.mood === 'pain'
      ? 'M82 126 Q100 116 118 126'
      : a.mood === 'tired'
      ? 'M84 125 Q100 120 116 125'
      : a.mood === 'mild'
      ? 'M85 123 Q100 121 115 123'
      : 'M82 119 Q100 132 118 119';

  const sweatDrops = a.sweat
    ? `<path d="M136 74 Q141 82 136 86 Q131 82 136 74 Z" fill="#38bdf8" opacity="0.85"/>
       <path d="M64 80 Q68 86 64 90 Q60 86 64 80 Z" fill="#38bdf8" opacity="0.75"/>`
    : '';

  return `
    <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustração clínica do paciente">
      <rect width="200" height="220" fill="#e2e8f0"/>
      <circle cx="100" cy="100" r="82" fill="#f8fafc"/>
      <path d="M26 220 Q34 152 100 152 Q166 152 174 220 Z" fill="${a.shirt}"/>
      <path d="M84 152 L100 176 L116 152 Z" fill="#f8fafc" opacity="0.85"/>
      <rect x="86" y="132" width="28" height="30" rx="10" fill="${a.skin}"/>
      <ellipse cx="100" cy="86" rx="46" ry="48" fill="${a.hair}"/>
      <ellipse cx="100" cy="96" rx="40" ry="46" fill="${a.skin}"/>
      <circle cx="59" cy="100" r="7" fill="${a.skin}"/>
      <circle cx="141" cy="100" r="7" fill="${a.skin}"/>
      <path d="M60 86 Q62 46 100 44 Q138 46 140 86 Q128 62 100 62 Q72 62 60 86 Z" fill="${a.hair}"/>
      <path d="${browPath}" stroke="#27272a" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="82" cy="94" r="3.5" fill="#1e293b"/>
      <circle cx="118" cy="94" r="3.5" fill="#1e293b"/>
      <path d="M100 96 L97 110 Q100 113 104 110" stroke="#92400e" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.45"/>
      <path d="${mouthPath}" stroke="#7c2d12" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${sweatDrops}
    </svg>
  `;
}

function appendBubble(sender, text, type) {
  const box = el('chat-messages');
  const div = document.createElement('div');
  div.className = `bubble bubble-${type}`;
  div.innerHTML = `<span class="bubble-sender">${sender}</span>${text}`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function switchTab(tabName) {
  document.querySelectorAll('.pc-tab').forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.tab-content').forEach((panel) => {
    const active = panel.id === `panel-${tabName}`;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });
}

function updateTimerUI() {
  const timerEl = el('hud-timer');
  const box = el('hud-timer-box');
  const mins = Math.floor(state.timer / 60);
  const secs = String(state.timer % 60).padStart(2, '0');
  timerEl.textContent = `${mins}:${secs}`;
  box.classList.remove('warning', 'danger');
  if (state.timer <= 20) box.classList.add('danger');
  else if (state.timer <= 45) box.classList.add('warning');
}

function startTimer() {
  clearInterval(state.intervalId);
  state.timer = levelCfg().time;
  state.startTime = Date.now();
  updateTimerUI();
  state.intervalId = setInterval(() => {
    state.timer -= 1;
    updateTimerUI();
    if (state.timer <= 0) {
      clearInterval(state.intervalId);
      handleClassification(null);
    }
  }, 1000);
}

function loadCase(idx) {
  const cases = activeCases();
  const c = cases[idx];
  const cfg = levelCfg();

  state.selectedConducts = new Set();
  el('conduct-count').textContent = '0';
  el('hud-specialty').textContent = getSelectedLabel();
  el('hud-level').textContent = `N${state.level}`;
  el('hud-progress').textContent = `${idx + 1} / ${cases.length}`;
  el('hud-score').textContent = state.score;

  const ageText = typeof c.age === 'number' ? `${c.age} anos` : c.age;
  el('patient-name').textContent = `${c.name}, ${ageText}`;
  el('patient-arrival').textContent = c.arrival;
  el('patient-avatar').innerHTML = renderPatientSVG(c.avatar);

  el('chat-messages').innerHTML = '';
  appendBubble(c.name, c.initialMessage, 'patient');

  const qBox = el('chat-questions');
  qBox.innerHTML = '';
  c.questions.forEach((item) => {
    const btn = document.createElement('button');
    btn.className = 'q-chip';
    btn.textContent = item.q;
    btn.addEventListener('click', () => {
      btn.disabled = true;
      appendBubble('Enfermagem', item.q, 'nurse');
      setTimeout(() => appendBubble(c.name, item.a, 'patient'), 250);
    });
    qBox.appendChild(btn);
  });

  el('chief-complaint-text').textContent = c.complaint;

  const vitalsGrid = el('vitals-grid');
  vitalsGrid.innerHTML = c.vitals
    .map((v) => {
      const cls = cfg.highlightVitals
        ? v.level === 'high'
          ? 'alert-high'
          : v.level === 'warn'
          ? 'alert-warn'
          : ''
        : '';
      return `
      <div class="vital-card ${cls}">
        <div class="vital-name">${v.name}</div>
        <div class="vital-value">${v.value}</div>
      </div>`;
    })
    .join('');

  const flagsEl = el('clinical-flags');
  if (cfg.showFlags) {
    flagsEl.innerHTML = c.flags
      .map((f) => `<span class="flag-chip ${f.critical ? 'critical' : ''}">${f.text}</span>`)
      .join('');
  } else {
    flagsEl.innerHTML = `<span class="flag-chip">Modo Nível ${state.level}: pistas automáticas ocultas</span>`;
  }

  el('hist-comorbidities').textContent = c.history.comorbidities;
  el('hist-allergies').textContent = c.history.allergies;
  if (el('vital-comorbidities')) el('vital-comorbidities').textContent = c.history.comorbidities;
  if (el('vital-allergies')) el('vital-allergies').textContent = c.history.allergies;
  el('hist-meds').textContent = c.history.meds;
  el('hist-onset').textContent = c.history.onset;
  el('hist-exam').textContent = c.history.exam;

  const conductList = el('conduct-list');
  conductList.innerHTML = '';
  c.conductOptions.forEach((opt) => {
    const label = document.createElement('label');
    label.className = 'conduct-item';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = opt.id;
    cb.addEventListener('change', () => {
      if (cb.checked) state.selectedConducts.add(opt.id);
      else state.selectedConducts.delete(opt.id);
      el('conduct-count').textContent = state.selectedConducts.size;
    });
    label.appendChild(cb);
    label.appendChild(document.createTextNode(opt.text));
    conductList.appendChild(label);
  });

  switchTab('vitals');
  startTimer();
}

function handleClassification(chosenColor) {
  clearInterval(state.intervalId);
  const cases = activeCases();
  const c = cases[state.index];
  const cfg = levelCfg();
  const elapsed = Math.min(cfg.time, Math.round((Date.now() - state.startTime) / 1000));
  const isCorrect = chosenColor === c.correct;

  let conductPts = 0;
  c.conductOptions.forEach((opt) => {
    if (opt.correct && state.selectedConducts.has(opt.id)) conductPts += 20;
  });

  const timeBonus = isCorrect ? Math.max(0, state.timer * 2) : 0;
  const roundPts = Math.round(((isCorrect ? 100 : 0) + timeBonus + conductPts) * cfg.mult);
  state.score += roundPts;
  el('hud-score').textContent = state.score;

  state.results.push({
    name: c.name,
    complaint: c.complaint,
    discriminator: c.discriminator,
    correctColor: c.correct,
    chosenColor,
    isCorrect,
    elapsed,
    roundPts
  });

  const badge = el('fb-badge');
  badge.className = `fb-badge ${isCorrect ? 'ok' : 'err'}`;
  badge.textContent = chosenColor === null ? 'TEMPO ESGOTADO' : isCorrect ? 'ACERTO' : 'REVISAR';

  el('fb-title').textContent = isCorrect
    ? `Excelente! Pulseira ${COLOR_META[c.correct].label} (+${roundPts} pts)`
    : `Pulseira esperada: ${COLOR_META[c.correct].label} (${COLOR_META[c.correct].time})`;

  el('fb-summary').textContent =
    chosenColor === null
      ? `O relógio zerou antes da classificação. Multiplicador N${state.level}: ${cfg.mult}x.`
      : isCorrect
      ? `Classificado em ${elapsed}s • Bônus de tempo +${timeBonus} • Condutas +${conductPts} • Multiplicador ${cfg.mult}x.`
      : `Você escolheu ${COLOR_META[chosenColor].label}. Veja o discriminador clínico abaixo.`;

  el('fb-rationale').textContent = c.discriminator;
  el('fb-conducts').innerHTML = c.conductOptions
    .filter((o) => o.correct)
    .map((o) => `<li>${o.text}</li>`)
    .join('');

  el('btn-next').textContent =
    state.index + 1 < cases.length ? 'Próximo Paciente →' : 'Ver Resultado do Plantão';
  el('feedback-modal').hidden = false;
}

function showResults() {
  const cases = activeCases();
  el('screen-game').hidden = true;
  el('hud-stats').hidden = true;
  el('screen-results').hidden = false;

  const hits = state.results.filter((r) => r.isCorrect).length;
  const avgTime = Math.round(
    state.results.reduce((acc, r) => acc + r.elapsed, 0) / state.results.length
  );

  el('results-headline').textContent =
    hits === cases.length
      ? `${getSelectedLabel()} • ${levelCfg().name}: Gabarito!`
      : `${getSelectedLabel()} • ${levelCfg().name} concluído`;

  el('res-score').textContent = state.score;
  el('res-accuracy').textContent = `${hits}/${cases.length}`;
  el('res-time').textContent = `${avgTime}s`;

  const nextBtn = el('btn-next-level');
  if (state.level < 3) {
    nextBtn.hidden = false;
    nextBtn.textContent = `Avançar para Nível ${state.level + 1} (modo mais difícil) →`;
  } else {
    nextBtn.hidden = true;
  }

  el('results-review').innerHTML = state.results
    .map((r) => {
      const target = COLOR_META[r.correctColor];
      const chosen = r.chosenColor ? COLOR_META[r.chosenColor].label : 'Tempo esgotado';
      return `
        <div class="review-row">
          <div>
            <strong>${r.name}</strong>
            <small>Sua escolha: ${chosen} • Esperada: ${target.label}</small>
          </div>
          <span class="mono" style="color:${r.isCorrect ? '#16a34a' : '#dc2626'};font-weight:700;">
            ${r.isCorrect ? '✓' : '✕'} +${r.roundPts}
          </span>
        </div>`;
    })
    .join('');
}

function syncSectorUI() {
  const checked = Array.from(document.querySelectorAll('.spec-check:checked')).map((i) => i.value);
  state.selectedSectors = checked;
  document.querySelectorAll('.spec-card').forEach((card) => {
    const cb = card.querySelector('.spec-check');
    card.classList.toggle('active', cb.checked);
  });
  buildDeck();
  const startBtn = el('btn-start');
  if (checked.length === 0) {
    startBtn.disabled = true;
    startBtn.textContent = 'Marque pelo menos 1 setor';
  } else {
    startBtn.disabled = false;
    startBtn.textContent = `Iniciar Plantão (${state.deck.length} pacientes) — Nível 1`;
  }
}

function startGame(targetLevel = state.level) {
  if (!state.selectedSectors.length) return;
  buildDeck();
  state.level = targetLevel;
  state.index = 0;
  state.score = 0;
  state.selectedConducts = new Set();
  state.results = [];
  el('screen-start').hidden = true;
  el('screen-results').hidden = true;
  el('screen-game').hidden = false;
  el('hud-stats').hidden = false;
  loadCase(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Multi-select checkboxes
document.querySelectorAll('.spec-check').forEach((cb) => {
  cb.addEventListener('change', syncSectorUI);
});

el('btn-select-all').addEventListener('click', () => {
  const checks = Array.from(document.querySelectorAll('.spec-check'));
  const allChecked = checks.every((c) => c.checked);
  checks.forEach((c) => (c.checked = !allChecked));
  el('btn-select-all').textContent = allChecked ? 'Marcar todos' : 'Desmarcar todos';
  syncSectorUI();
});

// Event bindings
el('btn-start').addEventListener('click', () => startGame(1));
el('btn-restart').addEventListener('click', () => startGame(state.level));
el('btn-next-level').addEventListener('click', () => startGame(Math.min(3, state.level + 1)));
el('btn-menu').addEventListener('click', () => {
  clearInterval(state.intervalId);
  el('screen-results').hidden = true;
  el('hud-stats').hidden = true;
  el('screen-start').hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
el('btn-next').addEventListener('click', () => {
  el('feedback-modal').hidden = true;
  if (state.index + 1 < activeCases().length) {
    state.index += 1;
    loadCase(state.index);
  } else {
    showResults();
  }
});

document.querySelectorAll('.pc-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('.band-btn').forEach((btn) => {
  btn.addEventListener('click', () => handleClassification(btn.dataset.color));
});

syncSectorUI();

const copyPixBtn = el('btn-copy-pix');
if (copyPixBtn) {
  copyPixBtn.addEventListener('click', async () => {
    const key = el('pix-key').textContent.trim();
    try {
      await navigator.clipboard.writeText(key);
    } catch (_) {}
    copyPixBtn.textContent = 'Pix copiado! 💛';
    setTimeout(() => {
      copyPixBtn.textContent = 'Copiar Pix';
    }, 2200);
  });
}

const countInp = el('input-patient-count');
if (countInp) { countInp.addEventListener('input', syncSectorUI); }

const rfForm = el('form-results-feedback');
if (rfForm) {
  rfForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userName = el('rf-name').value.trim();
    const userEmail = el('rf-email').value.trim();
    const hits = state.results.filter((r) => r.isCorrect).length;
    const total = state.results.length || 1;
    const pct = Math.round((hits / total) * 100);
    const missed = state.results.filter((r) => !r.isCorrect);

    let tip = '';
    if (pct >= 90) {
      tip = 'Excelente domínio dos discriminadores de Manchester! Continue praticando no próximo nível para consolidar a agilidade.';
    } else if (pct >= 60) {
      tip = 'Bom desempenho! Vale revisar os sinais vitais alterados e as perguntas rápidas no chat para diferenciar Laranja x Amarela com mais segurança.';
    } else {
      tip = 'Ótimo começo! Foque primeiro nos sinais de risco imediato (via aérea, SpO₂ < 92%, hipotensão, dor intensa e alterações neurológicas) antes de atribuir a pulseira.';
    }

    const missedText = missed.length
      ? missed
          .map((m, i) => {
            const chosenLbl = m.chosenColor ? COLOR_META[m.chosenColor].label : 'Tempo esgotado';
            const expectedLbl = COLOR_META[m.correctColor].label;
            return (
              (i + 1) + '. ' + m.name + ' (' + (m.complaint || 'Queixa clínica') + ')\n' +
              '   • Sua escolha: ' + chosenLbl + ' | Esperada: ' + expectedLbl + '\n' +
              '   • Por quê: ' + (m.discriminator || 'Rever discriminadores clínicos do Protocolo de Manchester.')
            );
          })
          .join('\n\n')
      : 'Nenhum erro — gabarito completo! Parabéns pelo raciocínio clínico!';

    const missedHtml = missed.length
      ? '<ul style="margin:6px 0 8px 16px; padding:0;">' +
        missed
          .map((m) => {
            const chosenLbl = m.chosenColor ? COLOR_META[m.chosenColor].label : 'Tempo esgotado';
            const expectedLbl = COLOR_META[m.correctColor].label;
            return (
              '<li style="margin-bottom:8px;">' +
              '<strong>' + m.name + '</strong> — <em>' + (m.complaint || '') + '</em><br/>' +
              'Sua escolha: <strong>' + chosenLbl + '</strong> • Esperada: <strong>' + expectedLbl + '</strong><br/>' +
              '<span><strong>Explicação:</strong> ' + (m.discriminator || 'Rever discriminadores clínicos.') + '</span>' +
              '</li>'
            );
          })
          .join('') +
        '</ul>'
      : '<p style="margin:4px 0;">Nenhum erro — gabarito completo! 🎉</p>';

    const subject = encodeURIComponent('Meu resultado — Simulador de Triagem de Manchester (Curso Heros)');
    const body = encodeURIComponent(
      'Olá, ' + userName + '!\n\n' +
      'Pontuação: ' + state.score + ' pts\n' +
      'Acertos: ' + hits + '/' + total + ' (' + pct + '%)\n\n' +
      'FEEDBACK GERAL:\n' + tip + '\n\n' +
      'REVISÃO DETALHADA DOS ERROS:\n' + missedText + '\n\n' +
      'Apoie o projeto via Pix: 6b5f0742-540c-4895-bf3c-496ab88f7b6d\n' +
      '(AMANDA GABRIEL PIMENTEL — Site Educacional da Amanda Pimentel)'
    );

    const out = el('rf-output');
    out.hidden = false;
    out.innerHTML =
      '<strong>Feedback gerado para ' + userName + ' (' + userEmail + '):</strong><br/>' +
      'Pontuação: <strong>' + state.score + ' pts</strong> • Acertos: <strong>' + hits + '/' + total + ' (' + pct + '%)</strong><br/>' +
      '<strong>Dica de melhoria:</strong> ' + tip + '<br/>' +
      '<strong>Revisão detalhada dos erros:</strong>' + missedHtml +
      '<a href="mailto:' + encodeURIComponent(userEmail) + '?subject=' + subject + '&body=' + body + '">Abrir este relatório no meu aplicativo de e-mail →</a>';
  });
}

const copyPixResBtn = el('btn-copy-pix-results');
if (copyPixResBtn) {
  copyPixResBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('6b5f0742-540c-4895-bf3c-496ab88f7b6d');
    } catch (_) {}
    copyPixResBtn.textContent = 'Pix copiado! 💛';
    setTimeout(() => { copyPixResBtn.textContent = 'Copiar Pix'; }, 2200);
  });
}

// Camada dissuasória de proteção de direitos autorais (Amanda Gabriel — Curso Heros)
(function () {
  document.addEventListener('contextmenu', (e) => {
    if (!e.target.closest('input, textarea')) e.preventDefault();
  });
  document.addEventListener('copy', (e) => {
    if (!e.target.closest('input, textarea, .pix-key')) e.preventDefault();
  });
  document.addEventListener('cut', (e) => {
    if (!e.target.closest('input, textarea')) e.preventDefault();
  });
  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    const blocked =
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (e.ctrlKey && (key === 'u' || key === 's'));
    if (blocked) {
      e.preventDefault();
    }
  });
})();

// Protocolos clínicos rápidos na triagem
const PROTOCOL_INFO = {
  sepse: {
    label: 'Sepse',
    text: 'Protocolo de Sepse aberto: priorizar avaliação médica imediata, monitorização de SSVV, acesso venoso, coleta de lactato/hemoculturas conforme protocolo institucional e preparo de antimicrobiano na 1ª hora.'
  },
  iam: {
    label: 'IAM',
    text: 'Protocolo de IAM aberto: encaminhar para sala de emergência/monitorização, realizar ECG de 12 derivações em até 10 minutos, acesso venoso periférico e checar contraindicações para antiagregação.'
  },
  pneumonia: {
    label: 'Pneumonia',
    text: 'Protocolo de Pneumonia aberto: avaliar SpO₂, frequência respiratória e sinais de gravidade (CURB-65/alerta séptico), oxigenoterapia se SpO₂ < 92–94% e sinalizar avaliação médica prioritária.'
  },
  violencia_sexual: {
    label: 'Violência Sexual',
    text: 'Protocolo de Violência Sexual aberto: acolhimento imediato em sala privativa (sigilo absoluto), avaliar janela < 72h para profilaxia PEP HIV/IST e anticoncepção de emergência, acionar serviço social e realizar notificação compulsória.'
  }
};

let activeProtocol = null;

function resetProtocolUI() {
  activeProtocol = null;
  document.querySelectorAll('.proto-btn').forEach((b) => b.classList.remove('active'));
  const st = el('protocol-status');
  const sum = el('protocol-summary');
  if (st) st.textContent = 'Nenhum protocolo aberto';
  if (sum) {
    sum.hidden = true;
    sum.textContent = '';
  }
}

document.querySelectorAll('.proto-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.proto;
    if (activeProtocol === key) {
      resetProtocolUI();
      return;
    }
    activeProtocol = key;
    document.querySelectorAll('.proto-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.proto === key);
    });
    const info = PROTOCOL_INFO[key];
    const st = el('protocol-status');
    const sum = el('protocol-summary');
    if (st) st.textContent = 'Protocolo aberto: ' + info.label;
    if (sum) {
      sum.hidden = false;
      sum.textContent = info.text;
    }
  });
});

// Reset protocol selection whenever a new case is loaded
const _origLoadCase = loadCase;
loadCase = function (idx) {
  resetProtocolUI();
  return _origLoadCase(idx);
};

const backHomeBtn = el('btn-back-home');
if (backHomeBtn) {
  backHomeBtn.addEventListener('click', () => {
    clearInterval(state.intervalId);
    if (typeof resetProtocolUI === 'function') resetProtocolUI();
    el('feedback-modal').hidden = true;
    el('screen-game').hidden = true;
    el('screen-results').hidden = true;
    el('hud-stats').hidden = true;
    el('screen-start').hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Expansão vertical do card pix-support-card
const togglePixBtn = el('btn-toggle-pix');
const pixExpandable = el('pix-expandable');
if (togglePixBtn && pixExpandable) {
  const supportCard = togglePixBtn.closest('.pix-support-card');
  togglePixBtn.addEventListener('click', () => {
    const isExpanded = supportCard.classList.toggle('expanded');
    togglePixBtn.setAttribute('aria-expanded', String(isExpanded));
    pixExpandable.setAttribute('aria-hidden', String(!isExpanded));
    togglePixBtn.textContent = isExpanded ? '✕ Fechar Pix' : '☕ Apoie este projeto';
  });
}

const copyPixInlineBtn = el('btn-copy-pix-inline');
if (copyPixInlineBtn) {
  copyPixInlineBtn.addEventListener('click', async () => {
    const key = el('pix-key-inline').textContent.trim();
    try {
      await navigator.clipboard.writeText(key);
    } catch (_) {}
    copyPixInlineBtn.textContent = 'Chave Pix copiada! 💛';
    setTimeout(() => {
      copyPixInlineBtn.textContent = 'Copiar Chave Pix';
    }, 2400);
  });
}

// Sistema de Áudio (Web Audio API — zero arquivos externos)
const SoundEngine = {
  ctx: null,
  enabled: true,
  ambienceTimer: null,
  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  playMonitorBeep() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.014, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  },
  startAmbience() {
    if (this.ambienceTimer || !this.enabled) return;
    this.ensureContext();
    this.playMonitorBeep();
    this.ambienceTimer = setInterval(() => {
      if (this.enabled && !document.hidden) this.playMonitorBeep();
    }, 1500);
  },
  stopAmbience() {
    if (this.ambienceTimer) {
      clearInterval(this.ambienceTimer);
      this.ambienceTimer = null;
    }
  },
  playCorrect() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6 (alegre/animado)
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  },
  playWrong() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [329.63, 311.13, 277.18]; // E4 D#4 C#4 (descendente/triste)
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.2;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.1, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }
};

// Inicia o som ambiente bem baixinho na primeira interação do usuário
document.addEventListener('pointerdown', () => {
  if (SoundEngine.enabled) SoundEngine.startAmbience();
}, { once: true });

const soundToggleBtn = el('btn-sound-toggle');
if (soundToggleBtn) {
  soundToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    SoundEngine.enabled = !SoundEngine.enabled;
    soundToggleBtn.classList.toggle('muted', !SoundEngine.enabled);
    soundToggleBtn.setAttribute('aria-pressed', String(SoundEngine.enabled));
    soundToggleBtn.textContent = SoundEngine.enabled ? '🔊 Som' : '🔇 Mudo';
    if (SoundEngine.enabled) SoundEngine.startAmbience();
    else SoundEngine.stopAmbience();
  });
}

// Dispara som animado no acerto ou som triste no erro
const _origHandleClassification = handleClassification;
handleClassification = function (chosenColor) {
  const cases = activeCases();
  const c = cases[state.index];
  const ok = c && chosenColor === c.correct;
  const res = _origHandleClassification(chosenColor);
  if (ok) SoundEngine.playCorrect();
  else SoundEngine.playWrong();
  return res;
};
