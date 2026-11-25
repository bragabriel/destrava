// Banco de cartas do Destrava.
// modos: 'date' (casal) e/ou 'roda'. especial: 'vira' | 'todos' | 'desafio'.
// Fonte das perguntas: docs/destrava-doc.md (seção 6).

const AMBOS = ['date', 'roda']
const DATE = ['date']
const RODA = ['roda']

const c = (id, tema, nivel, texto, extra = {}) => ({
  id,
  tema,
  nivel,
  texto,
  modos: extra.modos ?? AMBOS,
  especial: extra.especial,
})

export const CARDS = [
  // Aconchego
  c('A1', 'aconchego', 1, 'Qual cheiro te leva direto pra infância?'),
  c('A2', 'aconchego', 1, 'Me diz uma comida que tem gosto de casa pra você.', { especial: 'todos' }),
  c('A3', 'aconchego', 1, 'Como seria seu domingo perfeito?', { especial: 'vira' }),
  c('A4', 'aconchego', 1, 'Qual foi o presente mais especial que você já ganhou?'),
  c('A5', 'aconchego', 2, 'Que gesto pequeno faz você se sentir cuidado(a)?'),
  c('A6', 'aconchego', 2, 'Qual elogio você recebeu e nunca esqueceu?'),
  c('A7', 'aconchego', 2, 'Quando o dia tá ruim, que lembrança você gosta de revisitar?'),
  c('A8', 'aconchego', 2, 'Quem te acolheu numa fase difícil?'),
  c('A9', 'aconchego', 3, 'Que frase você gostaria de ouvir mais vezes?'),
  c('A10', 'aconchego', 3, 'Se desse pra guardar um momento nosso num potinho, qual seria?', { modos: DATE }),
  c('A11', 'aconchego', 1, 'Imita o jeito de rir de alguém da sua família.', { especial: 'desafio' }),
  c('A12', 'aconchego', 2, 'Fala 3 coisas boas que você reparou em quem tá do seu lado.', { especial: 'desafio' }),

  // Viagens & Lugares
  c('V1', 'viagens', 1, 'Passagem só de ida pra amanhã: pra onde você iria?', { especial: 'vira' }),
  c('V2', 'viagens', 1, 'Praia, montanha ou cidade grande? Por quê?', { especial: 'todos' }),
  c('V3', 'viagens', 1, 'Qual viagem deu tudo errado e hoje virou história boa?'),
  c('V4', 'viagens', 1, 'Você é de roteiro planejado ou de sair andando sem rumo?'),
  c('V5', 'viagens', 1, 'Qual comida de viagem você ainda pensa até hoje?'),
  c('V6', 'viagens', 2, 'Me conta de um lugar que você visitou e pensou "eu moraria aqui".'),
  c('V7', 'viagens', 2, 'Pra onde você levaria alguém que acabou de chegar na sua cidade?'),
  c('V8', 'viagens', 2, 'Qual viagem da infância mais ficou na memória?'),
  c('V9', 'viagens', 2, 'Se a gente tivesse 7 dias e dinheiro sem limite, pra onde iríamos?', { modos: DATE }),
  c('V10', 'viagens', 2, 'Qual lugar você tem medo de nunca conhecer?'),

  // Sonhos & Futuro
  c('S1', 'sonhos', 1, 'Se dinheiro não fosse problema, você trabalharia com o quê?'),
  c('S2', 'sonhos', 1, 'Qual habilidade você queria dominar um dia?', { especial: 'vira' }),
  c('S3', 'sonhos', 1, 'Se você escrevesse um livro, seria sobre o quê?'),
  c('S4', 'sonhos', 2, 'Como você imagina um dia comum seu daqui a 10 anos?'),
  c('S5', 'sonhos', 2, 'O que a criança que você foi acharia da sua vida hoje?'),
  c('S6', 'sonhos', 2, 'Que loucura você faria se tivesse certeza de que daria certo?'),
  c('S7', 'sonhos', 2, 'Qual conquista você já sabe exatamente como vai comemorar?'),
  c('S8', 'sonhos', 3, 'Me conta de um sonho que você deixou de lado, mas que ainda volta na cabeça às vezes.'),
  c('S9', 'sonhos', 3, 'Como você gostaria de ser lembrado(a)?'),
  c('S10', 'sonhos', 3, 'Me conta um sonho que você nunca contou pra ninguém.'),

  // Gostos & Manias
  c('G1', 'gostos', 1, 'Qual mania sua as pessoas acham estranha?'),
  c('G2', 'gostos', 1, 'Fala uma comida que todo mundo ama e você não consegue nem ver na frente.'),
  c('G3', 'gostos', 1, 'Qual música você ouve escondido?', { especial: 'todos' }),
  c('G4', 'gostos', 1, 'Qual filme ou série você já reviu mais vezes do que admite?', { especial: 'vira' }),
  c('G5', 'gostos', 1, 'O que você nunca sai de casa sem?'),
  c('G6', 'gostos', 1, 'Qual sua cor favorita hoje, e ela sempre foi essa?'),
  c('G7', 'gostos', 1, 'Se sua semana fosse um emoji, qual seria?', { especial: 'todos' }),
  c('G8', 'gostos', 1, 'De quem é o show que você iria até sozinho(a)?'),
  c('G9', 'gostos', 1, 'Qual é o seu pedido de sempre?'),
  c('G10', 'gostos', 2, 'Qual opinião impopular você defende sem medo?'),
  c('G11', 'gostos', 1, 'Mostra a última foto da sua galeria e conta a história dela.', { especial: 'desafio' }),
  c('G12', 'gostos', 1, 'Mostra o app que você mais usa e explica por quê.', { especial: 'desafio' }),

  // Profundo
  c('P1', 'profundo', 1, 'Qual medo bobo você ainda não superou?'),
  c('P2', 'profundo', 2, 'Em que você acreditava antes e hoje pensa completamente diferente?'),
  c('P3', 'profundo', 2, 'Do que você se orgulha, mas quase nunca comenta?'),
  c('P4', 'profundo', 2, 'Que conselho você daria pro você de 5 anos atrás?', { especial: 'vira' }),
  c('P5', 'profundo', 2, 'Em que momentos você se sente mais você?'),
  c('P6', 'profundo', 2, 'Qual valor é inegociável pra você?'),
  c('P7', 'profundo', 3, 'Qual foi a decisão mais difícil que você já tomou?'),
  c('P8', 'profundo', 3, 'Quando você está mal, o que gostaria de ouvir, mas quase nunca pede?'),
  c('P9', 'profundo', 3, 'Qual fim de ciclo mais mudou quem você é?'),
  c('P10', 'profundo', 3, 'O que te faz sentir sozinho(a) mesmo cercado(a) de gente?'),

  // Faísca (+16) — só entra se ativado manualmente
  c('F1', 'faisca', 1, 'O que numa pessoa chama sua atenção logo de cara?'),
  c('F2', 'faisca', 1, 'Qual foi a pior cantada que você já deu ou recebeu?', { especial: 'todos' }),
  c('F3', 'faisca', 1, 'Quem foi seu primeiro crush famoso?'),
  c('F4', 'faisca', 1, 'Me conta do maior mico que você já pagou tentando impressionar alguém.'),
  c('F5', 'faisca', 1, 'Como seria um date perfeito pra você?', { especial: 'vira' }),
  c('F6', 'faisca', 2, 'Qual música te deixa no clima na hora?'),
  c('F7', 'faisca', 2, 'Qual foi o beijo mais marcante da sua vida?'),
  c('F8', 'faisca', 3, 'O que eu faço que te deixa sem graça, no bom sentido?', { modos: DATE }),
  c('F9', 'faisca', 3, 'Se tivesse que chamar alguém dessa roda pra um date, quem seria?', { modos: RODA }),
  c('F10', 'faisca', 3, 'Quem aqui tem mais chance de mandar mensagem pro ex hoje?', { modos: RODA, especial: 'todos' }),
]
