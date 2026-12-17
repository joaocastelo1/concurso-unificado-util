import { copeseSubjects } from "./questoes-copese";

export type BancaPattern = {
  id: string;
  title: string;
  howItLooks: string;
  example: string;
  howToSolve: string;
};

export type SubjectMap = {
  subject: string;
  short: string;
  weight: "Alta" | "Média" | "Estratégica";
  hotTopics: string[];
  howCopeseCobra: string;
  traps: string[];
};

export type Bizu = {
  id: string;
  subject: string;
  title: string;
  bizu: string;
  howItFalls: string;
  avoid: string;
};

export const bancaContext = {
  banca:
    "COPESE/UFPI — Coordenadoria Permanente de Seleção da Universidade Federal do Piauí",
  certame:
    "Seleções Integradas de Municípios do Piauí (SIM PIAUÍ 2027) — concurso unificado das prefeituras",
  cargo: "Técnico em Informática (nível técnico)",
  formato:
    "Prova objetiva de múltipla escolha com 5 alternativas (A–E) e apenas uma correta",
  provas: "18 e 25 de abril de 2027 (dois ciclos), conforme regulamento geral divulgado em 09/12/2026",
  nivel: "Médio a alto, com enunciados claros e fidelidade ao conteúdo programático do edital",
  perfil: [
    "A COPESE/UFPI tem perfil acadêmico: prefere enunciados bem construídos, objetivos e sem pegadinhas maliciosas.",
    "Cobra compreensão do conceito e aplicação em situações práticas, não apenas decoreba.",
    "Segue com rigor o edital: tópicos listados têm grande chance de aparecer; tópicos fora dele tendem a não cair.",
    "Gosta de comandos como “assinale a alternativa CORRETA”, “marque a opção que NÃO”, “é INCORRETO afirmar” e análise de afirmativas com sequência V/F.",
    "Em provas reais da banca, todas as questões medidas usam 5 alternativas (A a E), com uma única resposta correta.",
    "Português costuma trazer texto-base com questões de interpretação, coesão, gramática normativa, pontuação, concordância e crase.",
    "Informática cobra Windows/Linux, Office/LibreOffice, redes, segurança, banco de dados, IA, suporte e atendimento em nível de técnico.",
  ],
  dados: [
    { label: "Alternativas por questão", value: "5 (A a E)" },
    { label: "Resposta correta por questão", value: "1" },
    { label: "Chute totalmente aleatório", value: "20% de chance" },
    { label: "Estilo dos enunciados", value: "Claros, diretos e fiéis ao edital" },
    { label: "Foco", value: "Conceito + aplicação prática" },
  ],
  disclaimer:
    "Mapa autoral de estudo baseado em características públicas da banca COPESE/UFPI e no regulamento geral do certame. Não é documento oficial e não substitui a leitura do edital municipal nem de provas anteriores. Confirme datas, programa e regras no edital.",
} as const;

export const bancaPatterns: BancaPattern[] = [
  {
    id: "definicao-conceito",
    title: "Definição → conceito",
    howItLooks:
      "A questão apresenta a definição ou a função de um termo e pede para identificar o conceito correspondente.",
    example:
      "“O protocolo responsável por descobrir o endereço MAC associado a um endereço IP em uma rede local é...”",
    howToSolve:
      "Destaque a palavra-chave da definição (função, camada, finalidade) e elimine os conceitos que pertencem a outro assunto. Desconfie de distratores do mesmo tema, mas com função trocada.",
  },
  {
    id: "conceito-definicao",
    title: "Conceito → definição",
    howItLooks:
      "Dá o nome do conceito (comando, protocolo, função, princípio) e pede a alternativa que o descreve corretamente.",
    example: "“Sobre a cláusula HAVING em SQL, assinale a alternativa CORRETA.”",
    howToSolve:
      "Relembre a finalidade exata do conceito e compare as alternativas palavra por palavra. Erros costumam estar em verbos trocados (ex.: “ordena” em vez de “filtra”).",
  },
  {
    id: "situacao-problema",
    title: "Situação-problema aplicada",
    howItLooks:
      "Um pequeno caso prático (usuário, empresa, rede, planilha) e a pergunta sobre a melhor solução, ferramenta ou classificação.",
    example:
      "“Um notebook demora para ligar; com orçamento limitado, qual upgrade melhora mais o desempenho?”",
    howToSolve:
      "Identifique o problema real (gargalo, risco, necessidade) antes de olhar as opções. A resposta é a que resolve a causa com o menor custo/risco, não a mais sofisticada.",
  },
  {
    id: "excecao",
    title: "Exceção: NÃO, INCORRETO, EXCETO",
    howItLooks:
      "“Marque a opção que NÃO...”, “É INCORRETO afirmar...” — a banca inverte o comando e cobra atenção.",
    example:
      "“Sobre firewall, marque a opção que NÃO corresponde a uma característica desse recurso.”",
    howToSolve:
      "Sublinhe mentalmente o NÃO/INCORRETO. Avalie cada alternativa como V ou F e marque a que foge do padrão. Muitos erros vêm de responder à pergunta “certa” quando o comando pede a errada.",
  },
  {
    id: "afirmativas-vf",
    title: "Afirmativas I, II, III com sequência V/F",
    howItLooks:
      "Lista de afirmativas numeradas e alternativas com sequências como “V, V, F, V” ou “Apenas I e II”.",
    example:
      "“Analise as afirmativas... Marque a opção que contém a sequência CORRETA: V, V, F, V.”",
    howToSolve:
      "Julgue cada afirmativa isoladamente e marque V/F ao lado. Se uma afirmativa for decisiva, elimine as alternativas que a contradizem; não tente adivinhar a sequência inteira de uma vez.",
  },
  {
    id: "associacao",
    title: "Associação / correspondência",
    howItLooks:
      "Colunas com termos e funções, atalhos e ações, ou aplicativos e finalidades para relacionar.",
    example:
      "“Assinale a alternativa que associa corretamente o atalho à sua função.”",
    howToSolve:
      "Resolva por pares: encontre um par que você domina e elimine as alternativas que o contradizem. Cuidado com trocas clássicas (F5 x Shift+F5, transição x animação, CC x CCO).",
  },
  {
    id: "atalho-contexto",
    title: "Atalho em contexto",
    howItLooks:
      "Pergunta o que acontece ao pressionar uma combinação ou qual atalho usar para uma tarefa no Windows, Office, LibreOffice ou navegador.",
    example: "“Qual atalho abre diretamente o Gerenciador de Tarefas?”",
    howToSolve:
      "Memorize por blocos: Windows (Win+...), edição (Ctrl+...), apresentação (F5/Shift+F5) e LibreOffice/Office equivalentes. Treine com os flashcards de atalhos.",
  },
  {
    id: "interpretacao-texto",
    title: "Interpretação de texto (Português)",
    howItLooks:
      "Texto curto ou médio seguido de pergunta sobre ideia central, finalidade, inferência, pressuposto ou referência.",
    example:
      "“Qual é a ideia central do texto?” / “A expressão ‘Esse documento’ refere-se a...”",
    howToSolve:
      "Leia o comando antes do texto para saber o que procurar. A resposta deve estar sustentada pelo texto; alternativas que trazem informação externa ou absoluta (“sempre”, “nunca”, “único”) costumam ser distratores.",
  },
  {
    id: "gramatica-aplicada",
    title: "Gramática aplicada à reescrita",
    howItLooks:
      "Pede a reescrita que mantém o sentido, a pontuação correta, a concordância ou o emprego de crase.",
    example:
      "“Assinale a alternativa que reescreve o período sem alterar o sentido original.”",
    howToSolve:
      "Troque conectivos mentalmente: MAS opõe, PORTANTO conclui, PORQUE explica, EMBORA cede. Verifique se a troca preserva a relação lógica e a correção gramatical.",
  },
  {
    id: "comando-sql",
    title: "Comando, cláusula ou objeto de banco",
    howItLooks:
      "Pede a cláusula/comando para determinado objetivo (filtrar, agrupar, alterar estrutura) ou a diferença entre objetos.",
    example: "“Qual comando adiciona uma coluna sem perder registros?”",
    howToSolve:
      "Associe verbo → comando: consultar = SELECT; incluir = INSERT; alterar dados = UPDATE; apagar registros = DELETE; mudar estrutura = ALTER; excluir tabela = DROP.",
  },
];

export const subjectMaps: SubjectMap[] = [
  {
    subject: copeseSubjects.hardware,
    short: "Hardware",
    weight: "Alta",
    hotTopics: [
      "CPU, RAM, ROM e placa-mãe",
      "HD, SSD, NVMe, RAID e armazenamento",
      "Fonte, nobreak, estabilizador e impressão",
      "Manutenção preventiva x corretiva, pasta térmica, POST e BIOS/UEFI",
      "Conectores (HDMI, VGA, DisplayPort, RJ-45, USB) e ESD",
    ],
    howCopeseCobra:
      "Costuma pedir a função de componentes, a diferença entre tecnologias parecidas e a escolha da solução adequada em situações de manutenção.",
    traps: [
      "Confundir RAM volátil com armazenamento não volátil.",
      "Dizer que a fonte “estabiliza” ou “dá autonomia” — isso é papel de estabilizador/nobreak.",
      "Achar que RAID substitui backup (não substitui).",
      "Trocar POST (teste) por BIOS/UEFI (firmware).",
    ],
  },
  {
    subject: copeseSubjects.sistemas,
    short: "Sistemas Operacionais",
    weight: "Alta",
    hotTopics: [
      "Atalhos do Windows 10/11",
      "Comandos Linux (ls, pwd, cd, mkdir, rm, chmod, grep, sudo)",
      "Estrutura de diretórios (/etc, /var, /home, /tmp)",
      "Sistemas de arquivos (NTFS, FAT32, EXT4)",
      "Virtualização, backup e restauração",
    ],
    howCopeseCobra:
      "Combina atalhos em contexto, comandos com finalidade prática e diferenças entre Windows e Linux.",
    traps: [
      "Trocar Ctrl+Shift+Esc (abre direto o Gerenciador) por Ctrl+Alt+Del.",
      "Errar o valor numérico de chmod (rwx = 7, r-x = 5).",
      "Confundir backup diferencial (desde o último completo) com incremental (desde o último backup).",
      "Trocar as funções de /etc (configuração) e /var (logs/dados variáveis).",
    ],
  },
  {
    subject: copeseSubjects.redes,
    short: "Redes",
    weight: "Alta",
    hotTopics: [
      "DHCP, DNS, ARP, NAT, ICMP",
      "TCP x UDP",
      "Endereçamento IPv4/IPv6, faixas privadas, máscara e CIDR",
      "Switch, roteador, hub, modem e access point",
      "Diagnóstico: ping, traceroute, ipconfig, nslookup, netstat, Wireshark",
    ],
    howCopeseCobra:
      "Traz situações de conectividade (“abre por IP mas não por nome”) e pede o protocolo, serviço ou ferramenta envolvida.",
    traps: [
      "Trocar DHCP (entrega IP) por DNS (resolve nomes).",
      "Dizer que TCP é mais rápido que UDP (UDP tem menos overhead e menor latência).",
      "Esquecer que 172.16–172.31 são privados (não só 192.168).",
      "Achar que /24 tem 256 hosts (são 254 utilizáveis).",
    ],
  },
  {
    subject: copeseSubjects.escritorio,
    short: "Aplicativos de Escritório",
    weight: "Alta",
    hotTopics: [
      "Excel/Calc: referências, SE, CONT.SE, SOMASE, PROCV, formatação condicional",
      "Word/Writer: mala direta, sumário, controle de alterações, estilos",
      "PowerPoint/Impress: transição x animação, F5 e Shift+F5, slide mestre",
      "LibreOffice: Writer, Calc, Impress e extensões ODT/ODS/ODP",
      "Formatos PDF, DOCX, CSV e atalhos de edição",
    ],
    howCopeseCobra:
      "Pede a função de recursos e fórmulas, frequentemente com situação prática de planilha ou apresentação.",
    traps: [
      "Achar que PROCV busca à esquerda (ele busca na primeira coluna e retorna à direita).",
      "Confundir referência relativa (A1) com absoluta ($A$1).",
      "Trocar transição (entre slides) por animação (objetos do slide).",
      "Confundir F5 (desde o início) com Shift+F5 (do slide atual).",
    ],
  },
  {
    subject: copeseSubjects.internet,
    short: "Internet e Correio",
    weight: "Média",
    hotTopics: [
      "SMTP, IMAP e POP3",
      "CC x CCO, anexo, spam e caixa de entrada",
      "Navegadores: URL, favoritos, histórico, cookies, cache e navegação privada",
      "HTTPS, certificado digital e cadeado",
      "Upload/download, nuvem, sincronização e streaming",
    ],
    howCopeseCobra:
      "Traz situações do dia a dia (e-mail para vários destinatários, site desatualizado, acesso em vários dispositivos) e pede o protocolo/recurso correto.",
    traps: [
      "Trocar SMTP (envio) por IMAP/POP3 (recebimento).",
      "Achar que CCO mostra os endereços (é o CC que mostra).",
      "Dizer que navegação privada torna o usuário anônimo.",
      "Confundir cookie (dados de sessão/preferência) com cache (arquivos temporários).",
    ],
  },
  {
    subject: copeseSubjects.seguranca,
    short: "Segurança da Informação",
    weight: "Alta",
    hotTopics: [
      "Tríade CID (confidencialidade, integridade, disponibilidade)",
      "Vírus, worm, trojan, spyware, ransomware e phishing",
      "Firewall, antivírus, MFA, criptografia simétrica x assimétrica",
      "LGPD: dado pessoal, dado sensível, consentimento, anonimização, encarregado",
      "Engenharia social, menor privilégio, backup 3-2-1 e não repúdio",
    ],
    howCopeseCobra:
      "Usa casos concretos (e-mail falso, ataque fora do ar, vazamento) e pede o conceito, o princípio afetado ou a medida de proteção.",
    traps: [
      "Atribuir a firewall funções de antivírus ou de atualização do sistema.",
      "Achar que duas senhas são MFA (fatores precisam ser diferentes).",
      "Classificar endereço/telefone como dado sensível (são dados pessoais comuns).",
      "Dizer que criptografia permite recuperar dados sem a chave.",
    ],
  },
  {
    subject: copeseSubjects.banco,
    short: "Banco de Dados e Programação",
    weight: "Média",
    hotTopics: [
      "Tabela, registro, campo, chave primária e chave estrangeira",
      "SELECT, WHERE, ORDER BY, GROUP BY, HAVING, JOIN, DISTINCT",
      "INSERT, UPDATE, DELETE, ALTER TABLE, DROP TABLE",
      "Normalização, transação/ACID, índice, view, trigger e procedure",
      "Lógica de programação: variável, condição, repetição, vetor, função, algoritmo",
    ],
    howCopeseCobra:
      "Pede o comando/cláusula adequada a um objetivo ou a diferença conceitual entre objetos do banco e estruturas de programação.",
    traps: [
      "Usar WHERE para filtrar grupos (é HAVING, depois do GROUP BY).",
      "Confundir DELETE (apaga registros) com DROP (apaga a tabela/estrutura).",
      "Trocar chave primária (identifica) com estrangeira (referencia).",
      "Dizer que trigger só roda quando chamada (isso é procedure).",
    ],
  },
  {
    subject: copeseSubjects.ia,
    short: "Inteligência Artificial",
    weight: "Estratégica",
    hotTopics: [
      "IA, Machine Learning, Deep Learning e redes neurais",
      "PLN x visão computacional x modelos generativos",
      "Prompt, token, dataset, treinamento e inferência",
      "Overfitting, alucinação, viés algorítmico",
      "Ética, explicabilidade, supervisão humana, LGPD e segurança de prompt",
    ],
    howCopeseCobra:
      "Tende a cobrar conceitos e uso responsável, com situações práticas (chatbot que inventa informação, modelo viesado, revisão humana).",
    traps: [
      "Inverter a hierarquia: DL ⊂ ML ⊂ IA.",
      "Confundir alucinação (resposta inventada) com overfitting (decorar treino).",
      "Achar que modelo é neutro e não carrega viés.",
      "Confundir PLN (texto/fala) com visão computacional (imagem).",
    ],
  },
  {
    subject: copeseSubjects.suporte,
    short: "Suporte e Atendimento",
    weight: "Média",
    hotTopics: [
      "ITIL: incidente, problema, requisição de serviço, mudança",
      "SLA, priorização por impacto x urgência, escalonamento",
      "Triagem, registro, follow-up e encerramento do chamado",
      "Escuta ativa, empatia, comunicação assertiva e postura profissional",
      "Base de conhecimento, sigilo e boas práticas remotas",
    ],
    howCopeseCobra:
      "Apresenta situações de atendimento e pede a classificação correta (incidente, problema, requisição) ou a conduta adequada do técnico.",
    traps: [
      "Chamar de incidente o que é requisição de serviço (instalação padronizada).",
      "Confundir incidente (interrupção atual) com problema (causa raiz).",
      "Priorizar pela ordem de chegada sem avaliar impacto/urgência.",
      "Pedir ou armazenar a senha do usuário — conduta sempre inadequada.",
    ],
  },
  {
    subject: copeseSubjects.portugues,
    short: "Língua Portuguesa",
    weight: "Alta",
    hotTopics: [
      "Interpretação e compreensão de texto; ideia central; inferência; pressuposto",
      "Coesão, conectivos e referenciação",
      "Ortografia, acentuação e uso dos porquês",
      "Pontuação (vírgula, dois-pontos, travessão, aspas)",
      "Concordância verbal/nominal, crase, regência e reescrita",
      "Variação linguística e adequação",
    ],
    howCopeseCobra:
      "Costuma trazer texto-base e questões de interpretação, além de frases para corrigir, reescrever ou completar com conectivo, crase e concordância.",
    traps: [
      "Responder por memória sem voltar ao texto.",
      "Aceitar reescrita que inverte a relação de causa/conclusão/concessão.",
      "Separar sujeito e verbo com vírgula.",
      "Usar “haviam” no sentido de existir (o correto é “havia”).",
    ],
  },
];

export const bizus: Bizu[] = [
  // Hardware
  {
    id: "hw-ram-mesa",
    subject: copeseSubjects.hardware,
    title: "RAM é a mesa de trabalho; HD/SSD é o armário",
    bizu: "RAM guarda o que está em uso e é volátil (some ao desligar). HD/SSD guarda os arquivos e é não volátil.",
    howItFalls: "Questão de definição ou situação de upgrade de memória/armazenamento.",
    avoid: "Dizer que a RAM conserva arquivos após desligar ou que substitui o SSD.",
  },
  {
    id: "hw-post-boot",
    subject: copeseSubjects.hardware,
    title: "POST testa; BIOS/UEFI inicializa",
    bizu: "POST = sequência de testes automáticos de hardware na partida. BIOS/UEFI = firmware que inicializa o equipamento e passa o controle ao sistema operacional.",
    howItFalls: "Pergunta sobre o que ocorre antes de carregar o sistema ou o papel de cada um.",
    avoid: "Chamar POST de vírus ou de programa do sistema.",
  },
  {
    id: "hw-fonte",
    subject: copeseSubjects.hardware,
    title: "Fonte converte CA em CC",
    bizu: "A fonte (ATX) converte corrente alternada da rede em tensões contínuas. Nobreak dá autonomia; estabilizador corrige variações de tensão.",
    howItFalls: "Pergunta sobre conversão de energia e diferenças entre equipamentos de proteção.",
    avoid: "Atribuir autonomia à fonte comum ou dizer que ela estabiliza a rede.",
  },
  {
    id: "hw-raid",
    subject: copeseSubjects.hardware,
    title: "RAID 0 desempenho; RAID 1 espelhamento",
    bizu: "RAID 0 = desempenho sem redundância. RAID 1 = espelhamento (uma cópia idêntica em cada disco). RAID não substitui backup.",
    howItFalls: "Questão sobre redundância com dois discos ou comparação de níveis.",
    avoid: "Achar que RAID 0 protege os dados ou que RAID dispensa backup.",
  },
  {
    id: "hw-ssd-gargalo",
    subject: copeseSubjects.hardware,
    title: "SSD é o upgrade que mais se percebe",
    bizu: "Trocar HD por SSD reduz latência e melhora inicialização e abertura de programas, mesmo com CPU e RAM adequadas.",
    howItFalls: "Situação de notebook lento com orçamento limitado.",
    avoid: "Escolher trocar processador ou fonte como primeira opção nesse cenário.",
  },
  {
    id: "hw-vga",
    subject: copeseSubjects.hardware,
    title: "VGA é analógico e só vídeo",
    bizu: "HDMI e DisplayPort levam vídeo e áudio; VGA é analógico e transporta apenas vídeo.",
    howItFalls: "Pergunta sobre qual conector transmite áudio ou qual é analógico.",
    avoid: "Dizer que VGA transmite áudio ou que HDMI é analógico.",
  },
  {
    id: "hw-pasta",
    subject: copeseSubjects.hardware,
    title: "Pasta térmica entre CPU e cooler",
    bizu: "A pasta térmica preenche microfissuras entre o processador e o dissipador, melhorando a condução de calor.",
    howItFalls: "Situação de superaquecimento após troca de cooler ou montagem.",
    avoid: "Indicar cola quente, fita isolante ou solda como solução térmica.",
  },

  // Sistemas
  {
    id: "so-taskmgr",
    subject: copeseSubjects.sistemas,
    title: "Ctrl+Shift+Esc abre direto o Gerenciador de Tarefas",
    bizu: "Ctrl+Shift+Esc = direto no Gerenciador. Ctrl+Alt+Del = tela de segurança com opções, incluindo o Gerenciador.",
    howItFalls: "Atalho em contexto no Windows 10/11.",
    avoid: "Trocar os dois ou dizer que Ctrl+Alt+Del abre direto o Gerenciador.",
  },
  {
    id: "so-chmod",
    subject: copeseSubjects.sistemas,
    title: "chmod: r=4, w=2, x=1",
    bizu: "rwx = 7, r-x = 5, r-- = 4. Então 755 = rwxr-xr-x e 644 = rw-r--r--.",
    howItFalls: "Conversão de permissão simbólica para numérica no Linux.",
    avoid: "Somar errado (rwx = 7, não 5) ou confundir 755 com 777.",
  },
  {
    id: "so-diretorios",
    subject: copeseSubjects.sistemas,
    title: "/etc configura, /var varia, /home é do usuário",
    bizu: "/etc = arquivos de configuração; /var = logs e dados variáveis; /home = arquivos dos usuários; /tmp = temporários.",
    howItFalls: "Pergunta sobre onde ficam configurações do sistema ou logs.",
    avoid: "Guardar configurações em /home ou logs em /etc.",
  },
  {
    id: "so-backup",
    subject: copeseSubjects.sistemas,
    title: "Diferencial olha o último completo; incremental olha o último backup",
    bizu: "Backup diferencial copia tudo o que mudou desde o último backup completo. Incremental copia o que mudou desde o último backup de qualquer tipo.",
    howItFalls: "Comparação conceitual entre tipos de backup.",
    avoid: "Trocar as definições ou achar que os dois são iguais.",
  },
  {
    id: "so-sa",
    subject: copeseSubjects.sistemas,
    title: "NTFS (Windows), EXT4 (Linux), FAT32 (limite 4 GB)",
    bizu: "FAT32 tem limite de 4 GB por arquivo e alta compatibilidade; NTFS é padrão do Windows com journaling; EXT4 é comum no Linux.",
    howItFalls: "Pergunta sobre sistema de arquivos e limite de tamanho.",
    avoid: "Atribuir journaling ao FAT32 ou limite de 4 GB ao NTFS.",
  },
  {
    id: "so-hypervisor",
    subject: copeseSubjects.sistemas,
    title: "Hypervisor cria e gerencia VMs",
    bizu: "Máquina virtual é o ambiente simulado; hypervisor é o software que cria e gerencia essas máquinas.",
    howItFalls: "Definição de virtualização ou software para rodar outro sistema.",
    avoid: "Confundir hypervisor com compilador, driver ou firmware.",
  },

  // Redes
  {
    id: "red-dhcp-dns-arp",
    subject: copeseSubjects.redes,
    title: "DHCP dá o IP; DNS dá o nome; ARP dá o MAC",
    bizu: "DHCP configura a rede automaticamente; DNS traduz domínio em IP; ARP associa IP a MAC na rede local.",
    howItFalls: "Situação de conectividade ou pergunta direta sobre protocolo/serviço.",
    avoid: "Trocar DNS por DHCP em problema de nome de domínio.",
  },
  {
    id: "red-tcp-udp",
    subject: copeseSubjects.redes,
    title: "TCP confiável; UDP rápido",
    bizu: "TCP é orientado à conexão, garante entrega e ordem. UDP não conecta e prioriza velocidade/latência (voz, vídeo, jogos, streaming).",
    howItFalls: "Escolha de protocolo para aplicação em tempo real ou comparação.",
    avoid: "Indicar TCP para transmissão ao vivo com baixa latência.",
  },
  {
    id: "red-privados",
    subject: copeseSubjects.redes,
    title: "Privados: 10.x, 172.16–31.x, 192.168.x",
    bizu: "10.0.0.0/8, 172.16.0.0 a 172.31.255.255 e 192.168.0.0/16 são faixas privadas. Todo o resto é público (ex.: 8.8.8.8).",
    howItFalls: "Pergunta sobre qual IP NÃO é privado ou qual é privado.",
    avoid: "Esquecer a faixa 172.16–172.31 ou achar que 192.168.x é pública.",
  },
  {
    id: "red-cidr24",
    subject: copeseSubjects.redes,
    title: "/24 = 255.255.255.0 = 254 hosts",
    bizu: "Um /24 tem 2^8 = 256 endereços; tirando rede e broadcast, ficam 254 hosts.",
    howItFalls: "Cálculo de hosts ou equivalência entre máscara e notação CIDR.",
    avoid: "Responder 256 hosts (esquecer de tirar rede e broadcast).",
  },
  {
    id: "red-equipamentos",
    subject: copeseSubjects.redes,
    title: "Switch é LAN; roteador é entre redes; hub repete",
    bizu: "Switch encaminha quadros por MAC dentro da LAN; roteador encaminha pacotes entre redes; hub repete o sinal para todas as portas.",
    howItFalls: "Função de equipamentos ou escolha do dispositivo adequado.",
    avoid: "Dizer que switch conecta sua LAN à internet ou que hub evita colisões.",
  },
  {
    id: "red-diagnostico",
    subject: copeseSubjects.redes,
    title: "ping testa; traceroute mostra o caminho",
    bizu: "ping = conectividade/tempo (ICMP); traceroute = rota/saltos; nslookup = DNS; ipconfig = configuração local; netstat = conexões/portas; Wireshark = pacotes.",
    howItFalls: "Associação ferramenta → finalidade em diagnostico.",
    avoid: "Trocar traceroute por ping ao pedir roteadores intermediários.",
  },

  // Escritório
  {
    id: "esc-cifrao",
    subject: copeseSubjects.escritorio,
    title: "$ fixa a referência; F4 alterna",
    bizu: "A1 é relativa (muda ao copiar); $A$1 é absoluta (não muda); $A1 fixa coluna; A$1 fixa linha. A tecla F4 alterna.",
    howItFalls: "Situação de copiar fórmula para outra célula mantendo referência.",
    avoid: "Usar A1 quando o enunciado pede que a referência permaneça fixa.",
  },
  {
    id: "esc-procv",
    subject: copeseSubjects.escritorio,
    title: "PROCV busca na primeira coluna e retorna à direita",
    bizu: "PROCV localiza o valor na primeira coluna do intervalo e devolve a coluna indicada à direita. Para buscar à esquerda, use ÍNDICE + CORRESP.",
    howItFalls: "Comandos sobre PROCV, especialmente “É INCORRETO afirmar”.",
    avoid: "Acreditar que PROCV procura em qualquer coluna e retorna à esquerda.",
  },
  {
    id: "esc-funcoes",
    subject: copeseSubjects.escritorio,
    title: "CONT.SE conta; SOMASE soma; SE decide",
    bizu: "CONT.SE conta células por critério; SOMASE soma valores por critério; SE retorna um valor conforme condição; PROCV procura.",
    howItFalls: "Pergunta pelo nome da função adequada a um objetivo.",
    avoid: "Trocar CONT.SE por SOMASE ou associar SE a soma.",
  },
  {
    id: "esc-transicao",
    subject: copeseSubjects.escritorio,
    title: "Transição entre slides; animação no objeto",
    bizu: "Transição é a passagem de um slide para outro. Animação é o efeito em um objeto dentro do slide.",
    howItFalls: "Definição direta em PowerPoint/Impress.",
    avoid: "Chamar efeito de objeto de transição.",
  },
  {
    id: "esc-f5",
    subject: copeseSubjects.escritorio,
    title: "F5 do início; Shift+F5 do slide atual",
    bizu: "No PowerPoint, F5 inicia a apresentação desde o primeiro slide; Shift+F5 inicia a partir do slide atual.",
    howItFalls: "Pergunta sobre atalho de apresentação.",
    avoid: "Inverter F5 e Shift+F5.",
  },
  {
    id: "esc-maladireta",
    subject: copeseSubjects.escritorio,
    title: "Mala direta = documento-modelo + lista de dados",
    bizu: "No Word, a mala direta gera cartas, etiquetas e envelopes personalizados combinando um documento com uma fonte de dados (ex.: planilha).",
    howItFalls: "Recurso do Word para produção em massa de documentos.",
    avoid: "Trocar por controle de alterações ou sumário automático.",
  },
  {
    id: "esc-libreoffice",
    subject: copeseSubjects.escritorio,
    title: "Writer/Calc/Impress = ODT/ODS/ODP",
    bizu: "Writer edita texto (.odt), Calc planilhas (.ods) e Impress apresentações (.odp). Equivalentes a Word, Excel e PowerPoint.",
    howItFalls: "Associação entre aplicativo, função e extensão.",
    avoid: "Trocar ODS por ODT ao pedir planilha.",
  },

  // Internet
  {
    id: "net-email",
    subject: copeseSubjects.internet,
    title: "SMTP envia; IMAP sincroniza; POP3 baixa",
    bizu: "SMTP é envio. IMAP mantém as mensagens no servidor e sincroniza pastas/dispositivos. POP3 tende a baixar as mensagens para o dispositivo.",
    howItFalls: "Pergunta sobre protocolo de envio ou de acesso em vários dispositivos.",
    avoid: "Usar POP3 quando o enunciado pede sincronização entre celular e computador.",
  },
  {
    id: "net-cc",
    subject: copeseSubjects.internet,
    title: "CC todos veem; CCO ninguém vê os demais",
    bizu: "CC exibe os destinatários. CCO (cópia oculta) envia sem revelar os endereços das cópias.",
    howItFalls: "Situação de enviar e-mail a vários destinatários protegendo os endereços.",
    avoid: "Escolher CC para ocultar os endereços.",
  },
  {
    id: "net-https",
    subject: copeseSubjects.internet,
    title: "Cadeado = HTTPS, não = site confiável",
    bizu: "HTTPS indica comunicação criptografada e certificado validado pelo navegador; não garante que o site seja honesto.",
    howItFalls: "Interpretação do cadeado/URL ou alternativa “É INCORRETO afirmar”.",
    avoid: "Afirmar que HTTPS torna o site imune a golpes.",
  },
  {
    id: "net-privada",
    subject: copeseSubjects.internet,
    title: "Navegação privada não dá anonimato",
    bizu: "A aba anônima não salva histórico/cookies localmente ao fechar a janela, mas provedor e sites ainda podem registrar o acesso.",
    howItFalls: "Pergunta sobre o que a navegação privada faz ou não faz.",
    avoid: "Dizer que ela impede o provedor de ver os sites ou dá imunidade a malware.",
  },
  {
    id: "net-cookie-cache",
    subject: copeseSubjects.internet,
    title: "Cookie guarda preferência/sessão; cache guarda arquivos",
    bizu: "Cookies são pequenos dados de sessão/preferência. Cache são cópias temporárias de arquivos para acelerar páginas.",
    howItFalls: "Diferença entre conceitos ou solução de site desatualizado (limpar cache).",
    avoid: "Tratar cookie e cache como sinônimos.",
  },

  // Segurança
  {
    id: "seg-cid",
    subject: copeseSubjects.seguranca,
    title: "CID: quem vê, se alterou, está no ar",
    bizu: "Confidencialidade = acesso autorizado; Integridade = dados não alterados; Disponibilidade = serviço acessível quando necessário.",
    howItFalls: "Situação de ataque e pergunta sobre o princípio afetado.",
    avoid: "Associar queda de serviço a confidencialidade (é disponibilidade).",
  },
  {
    id: "seg-malwares",
    subject: copeseSubjects.seguranca,
    title: "Vírus pega carona; worm se espalha; trojan se disfarça",
    bizu: "Vírus depende de execução do hospedeiro; worm se propaga sozinho pela rede; trojan finge ser legítimo; ransomware cifra e cobra resgate.",
    howItFalls: "Comparação entre malwares ou situação de propagação automática.",
    avoid: "Dizer que vírus se espalha sozinho pela rede sem ação do usuário.",
  },
  {
    id: "seg-mfa",
    subject: copeseSubjects.seguranca,
    title: "MFA = fatores diferentes, não duas senhas",
    bizu: "Fatores: algo que você sabe (senha), algo que você tem (token/celular) e algo que você é (biometria). Senha + código do celular = MFA.",
    howItFalls: "Situação de login com senha e aplicativo autenticador.",
    avoid: "Chamar duas senhas de autenticação multifator.",
  },
  {
    id: "seg-lgpd",
    subject: copeseSubjects.seguranca,
    title: "Sensível = raça, religião, saúde, biometria...",
    bizu: "Dado sensível: origem racial/étnica, convicção religiosa, opinião política, filiação sindical, genética/biometria, saúde e vida sexual. Endereço, telefone e e-mail são dados pessoais comuns.",
    howItFalls: "Classificação de dados na LGPD.",
    avoid: "Classificar endereço ou telefone como dado sensível.",
  },
  {
    id: "seg-dpo",
    subject: copeseSubjects.seguranca,
    title: "Encarregado (DPO) é o canal com a ANPD",
    bizu: "O encarregado atua como canal de comunicação entre titulares, controlador e ANPD.",
    howItFalls: "Definição de papel na LGPD.",
    avoid: "Confundir encarregado com controlador ou operador.",
  },
  {
    id: "seg-321",
    subject: copeseSubjects.seguranca,
    title: "Backup 3-2-1: 3 cópias, 2 mídias, 1 fora",
    bizu: "Três cópias dos dados, em pelo menos duas mídias diferentes, com uma delas fora do local (offsite/offline).",
    howItFalls: "Medida de proteção contra ransomware/perda de dados.",
    avoid: "Achar que uma única cópia na mesma rede é backup suficiente.",
  },
  {
    id: "seg-menor-privilegio",
    subject: copeseSubjects.seguranca,
    title: "Menor privilégio: só o necessário",
    bizu: "Cada usuário deve receber apenas as permissões necessárias para sua função, reduzindo o impacto de erros e invasões.",
    howItFalls: "Situação de excesso de permissões concedidas a um usuário.",
    avoid: "Conceder administrador por comodidade.",
  },

  // Banco e Programação
  {
    id: "bd-pk-fk",
    subject: copeseSubjects.banco,
    title: "PK identifica; FK referencia",
    bizu: "Chave primária identifica cada registro de forma única; chave estrangeira referencia a chave primária de outra tabela e garante integridade referencial.",
    howItFalls: "Definição de chaves ou modelagem de tabelas.",
    avoid: "Inverter as funções de PK e FK.",
  },
  {
    id: "bd-where-having",
    subject: copeseSubjects.banco,
    title: "WHERE filtra linhas; HAVING filtra grupos",
    bizu: "WHERE atua antes do agrupamento; HAVING atua depois do GROUP BY, podendo usar funções agregadas (COUNT, SUM, AVG).",
    howItFalls: "Questão sobre cláusula correta para filtrar grupos/agregados.",
    avoid: "Usar WHERE para condição sobre resultado de COUNT/SUM.",
  },
  {
    id: "bd-comandos",
    subject: copeseSubjects.banco,
    title: "SELECT consulta; INSERT inclui; UPDATE altera; DELETE apaga registros",
    bizu: "ALTER modifica estrutura (ex.: adicionar coluna). DROP exclui a tabela e sua estrutura. CREATE cria.",
    howItFalls: "Situação prática de manipulação de dados ou estrutura.",
    avoid: "Usar DROP quando se quer apagar só os registros; usar DELETE para mudar estrutura.",
  },
  {
    id: "bd-agregacao",
    subject: copeseSubjects.banco,
    title: "GROUP BY agrupa; ORDER BY ordena; DISTINCT tira repetidos",
    bizu: "SELECT escolhe colunas; GROUP BY agrupa para agregar; ORDER BY ordena; DISTINCT elimina duplicados; JOIN combina tabelas.",
    howItFalls: "Pergunta pela cláusula adequada a um objetivo.",
    avoid: "Usar ORDER BY para agrupar ou GROUP BY para ordenar.",
  },
  {
    id: "bd-transacao",
    subject: copeseSubjects.banco,
    title: "Transação é tudo ou nada",
    bizu: "Atomicidade = tudo ou nada; Consistência, Isolamento e Durabilidade completam o ACID.",
    howItFalls: "Definição das propriedades de transação.",
    avoid: "Trocar atomicidade por durabilidade ou isolamento.",
  },
  {
    id: "bd-objetos",
    subject: copeseSubjects.banco,
    title: "Trigger dispara sozinho; procedure só quando chamada",
    bizu: "Trigger executa automaticamente em eventos da tabela (INSERT/UPDATE/DELETE); stored procedure executa quando chamada; view é tabela virtual.",
    howItFalls: "Definição de objetos do banco de dados.",
    avoid: "Dizer que trigger precisa ser chamada manualmente.",
  },
  {
    id: "bd-logica",
    subject: copeseSubjects.banco,
    title: "Condição escolhe; repetição insiste",
    bizu: "Estrutura condicional (se) escolhe um caminho conforme condição; laço (enquanto) repete instruções enquanto a condição for verdadeira.",
    howItFalls: "Pergunta sobre estrutura adequada para repetir comandos.",
    avoid: "Indicar “se” para repetição.",
  },

  // IA
  {
    id: "ia-hierarquia",
    subject: copeseSubjects.ia,
    title: "IA ⊃ Machine Learning ⊃ Deep Learning",
    bizu: "Deep Learning é subárea de Machine Learning, que é subárea da Inteligência Artificial.",
    howItFalls: "Pergunta sobre relação entre os conceitos ou definição.",
    avoid: "Inverter a hierarquia ou tratar ML/DL como sinônimos de IA.",
  },
  {
    id: "ia-alucinacao",
    subject: copeseSubjects.ia,
    title: "Alucinação = resposta falsa com cara de verdade",
    bizu: "Alucinação é quando o modelo inventa informação (artigo, lei, fato) e a apresenta como verdadeira. Exige validação humana.",
    howItFalls: "Situação de chatbot que cita lei ou dado inexistente.",
    avoid: "Confundir alucinação com overfitting (decorar dados de treino).",
  },
  {
    id: "ia-overfitting",
    subject: copeseSubjects.ia,
    title: "Overfitting: nota alta no treino, baixa em dados novos",
    bizu: "Overfitting é decorar o treino e perder generalização: desempenho ótimo no treino e fraco em dados novos.",
    howItFalls: "Situação numérica comparando acerto no treino e em dados novos.",
    avoid: "Chamar overfitting de ausência de viés ou de falta de conexão.",
  },
  {
    id: "ia-pln-visao",
    subject: copeseSubjects.ia,
    title: "PLN cuida de texto/fala; visão cuida de imagem",
    bizu: "PLN = linguagem natural (texto e fala). Visão computacional = interpretação de imagens e vídeos.",
    howItFalls: "Associação entre área e aplicação.",
    avoid: "Colocar reconhecimento de imagem em PLN.",
  },
  {
    id: "ia-generativo",
    subject: copeseSubjects.ia,
    title: "Generativo cria; classificativo decide",
    bizu: "Modelos generativos produzem conteúdos novos (texto, imagem); modelos de classificação atribuem categorias a dados existentes.",
    howItFalls: "Pergunta sobre geração de imagem/texto ou diferença de modelos.",
    avoid: "Chamar imagem gerada a partir de texto de transcrição.",
  },
  {
    id: "ia-responsavel",
    subject: copeseSubjects.ia,
    title: "Decisão sensível pede explicabilidade e revisão humana",
    bizu: "Uso responsável = transparência, explicabilidade, supervisão/validação humana, mitigação de vieses e conformidade com a LGPD.",
    howItFalls: "Conduta correta em decisão automatizada ou governança de IA.",
    avoid: "Aceitar decisão automatizada sem revisão ou usar dados sensíveis sem base legal.",
  },
  {
    id: "ia-prompt",
    subject: copeseSubjects.ia,
    title: "Prompt injection = instrução maliciosa no conteúdo",
    bizu: "Injeção de prompt é tentar fazer o modelo ignorar regras anteriores ou revelar dados por meio de texto malicioso.",
    howItFalls: "Situação de usuário enviando “ignore as instruções anteriores”.",
    avoid: "Confundir com backup ou normalização de dados.",
  },

  // Suporte
  {
    id: "sup-incidente-problema",
    subject: copeseSubjects.suporte,
    title: "Incidente é o agora; problema é a causa",
    bizu: "Incidente = interrupção/degradração não planejada. Problema = causa desconhecida de um ou mais incidentes, investigada para evitar recorrência.",
    howItFalls: "Situação de quedas repetidas com investigação de causa raiz.",
    avoid: "Chamar a investigação da causa raiz de incidente.",
  },
  {
    id: "sup-requisicao",
    subject: copeseSubjects.suporte,
    title: "Quebrou = incidente; pedido padronizado = requisição",
    bizu: "Instalar um programa padronizado, pedir acesso ou informação é requisição de serviço. Algo parou de funcionar é incidente.",
    howItFalls: "Classificação de chamados.",
    avoid: "Classificar instalação padronizada como incidente.",
  },
  {
    id: "sup-sla",
    subject: copeseSubjects.suporte,
    title: "SLA é a promessa de prazo e nível",
    bizu: "SLA (Acordo de Nível de Serviço) define prazos, disponibilidade e qualidade esperados para os serviços de TI.",
    howItFalls: "Definição do documento ou situação de cobrança de prazo.",
    avoid: "Confundir SLA com catálogo de serviços ou backup.",
  },
  {
    id: "sup-prioridade",
    subject: copeseSubjects.suporte,
    title: "Priorize impacto x urgência, não a ordem de chegada",
    bizu: "Um chamado que afeta muitos usuários/serviço crítico tem prioridade sobre um pedido individual simples, mesmo que tenha chegado depois.",
    howItFalls: "Situação com dois chamados para escolher o primeiro atendimento.",
    avoid: "Responder “sempre o que chegou primeiro”.",
  },
  {
    id: "sup-escalonamento",
    subject: copeseSubjects.suporte,
    title: "Escalonar = encaminhar com registro e comunicação",
    bizu: "Quando o caso excede a alçada, encaminhe ao nível especializado, registre o que foi feito e mantenha o usuário informado.",
    howItFalls: "Conduta adequada em atendimento que foge do escopo.",
    avoid: "Encerrar sem resolver, ignorar o usuário ou transferir sem registro.",
  },
  {
    id: "sup-senhas",
    subject: copeseSubjects.suporte,
    title: "Nunca peça a senha do usuário",
    bizu: "Use procedimentos de redefinição/autenticação, mantenha sigilo dos dados e encerre acessos remotos ao final.",
    howItFalls: "Conduta correta de segurança e sigilo no atendimento.",
    avoid: "Pedir, anotar ou compartilhar a senha do usuário.",
  },
  {
    id: "sup-encerramento",
    subject: copeseSubjects.suporte,
    title: "Confirme a solução antes de encerrar e registre",
    bizu: "Confirme com o usuário que o problema foi resolvido, registre a solução no histórico e alimente a base de conhecimento.",
    howItFalls: "Sequência correta de encerramento do chamado.",
    avoid: "Encerrar sem confirmação ou excluir o histórico.",
  },

  // Português
  {
    id: "pt-ideia-central",
    subject: copeseSubjects.portugues,
    title: "Ideia central fica no texto, não na sua opinião",
    bizu: "Ideia central é o núcleo do que o texto sustenta. Resposta deve ter apoio no texto; alternativas absolutas (“sempre”, “nunca”, “único”) costumam estar erradas.",
    howItFalls: "Questão de interpretação com texto curto ou médio.",
    avoid: "Levar para a prova informação que não está no texto.",
  },
  {
    id: "pt-conectivos",
    subject: copeseSubjects.portugues,
    title: "MAS opõe, PORTANTO conclui, PORQUE explica, EMBORA cede",
    bizu: "Conectivos: adversidade = mas/entretanto; conclusão = logo/portanto; causa/explicação = porque/pois; concessão = embora/apesar de.",
    howItFalls: "Completar lacuna, reescrita ou relação de sentido entre orações.",
    avoid: "Trocar uma relação de conclusão por oposição ou concessão.",
  },
  {
    id: "pt-virgula",
    subject: copeseSubjects.portugues,
    title: "Vírgula não separa sujeito de verbo",
    bizu: "A vírgula marca oração adverbial deslocada, enumerações, apostos e explicações. Não se usa entre sujeito e verbo nem entre verbo e complemento.",
    howItFalls: "Alternativa com frase pontuada corretamente ou incorretamente.",
    avoid: "Aceitar vírgula entre sujeito e verbo em frases como “Os candidatos, foram...”.",
  },
  {
    id: "pt-haver",
    subject: copeseSubjects.portugues,
    title: "“Haver” existencial fica no singular",
    bizu: "Havia muitas dúvidas (certo) / Haviam muitas dúvidas (errado). “Existir” concorda: Existiam muitas dúvidas.",
    howItFalls: "Concordância verbal em alternativa com “haver” no sentido de existir.",
    avoid: "Pluralizar “haver” existencial.",
  },
  {
    id: "pt-crase",
    subject: copeseSubjects.portugues,
    title: "Crase: não antes de verbo, nem de palavra masculina",
    bizu: "Crase = a + a (artigo). Proibida antes de verbo (“começou a estudar”), de pronome pessoal (“a ela”) e de palavra masculina (“a pé”).",
    howItFalls: "Alternativa correta/incorreta de emprego do acento grave.",
    avoid: "Aceitar “à pé”, “à ela” ou “à contratar”.",
  },
  {
    id: "pt-porques",
    subject: copeseSubjects.portugues,
    title: "Por que pergunta; porque explica; porquê substantivo; por quê no fim",
    bizu: "Por que = pergunta/por qual razão; porque = causa/explicação; porquê = substantivo (o motivo); por quê = fim de frase interrogativa.",
    howItFalls: "Completar frase ou reescrever com o porquê correto.",
    avoid: "Usar “porquê” no meio de pergunta ou “porque” no fim de frase.",
  },
  {
    id: "pt-reescrita",
    subject: copeseSubjects.portugues,
    title: "Reescrita boa mantém sentido e correção",
    bizu: "Conferir: a relação lógica foi preservada? O conectivo é adequado? A pontuação e a concordância continuam corretas?",
    howItFalls: "Alternativa que reescreve trecho sem alterar o sentido.",
    avoid: "Escolher reescrita que inverte causa/conclusão ou usa conectivo de oposição onde havia concessão.",
  },
  {
    id: "pt-anexo",
    subject: copeseSubjects.portugues,
    title: "Anexo concorda com o substantivo",
    bizu: "“Seguem anexas as certidões” (feminino plural). “Anexo” é adjetivo e deve concordar em gênero e número.",
    howItFalls: "Concordância nominal em alternativa para marcar a correta.",
    avoid: "Deixar “anexo” invariável antes de substantivo feminino plural.",
  },

  // Estratégia de prova
  {
    id: "prova-comando",
    subject: "Estratégia de prova",
    title: "Leia o comando antes de tudo: NÃO, INCORRETO, EXCETO",
    bizu: "A banca usa muitos comandos negativos. Sublinhe mentalmente (ou no papel) o NÃO/INCORRETO e marque a alternativa que foge das demais.",
    howItFalls: "Questões com “marque a opção que NÃO” ou “é INCORRETO afirmar”.",
    avoid: "Escolher a alternativa verdadeira porque “parece certa”.",
  },
  {
    id: "prova-5-alt",
    subject: "Estratégia de prova",
    title: "5 alternativas: chute aleatório vale 20%",
    bizu: "Todas as questões têm 5 opções (A–E) e uma só correta. Elimine as impossíveis antes de chutar; cada eliminação aumenta sua chance.",
    howItFalls: "Formato padrão de toda a prova objetiva da COPESE.",
    avoid: "Chutar sempre a mesma letra ou deixar em branco sem tentar eliminar.",
  },
  {
    id: "prova-vf",
    subject: "Estratégia de prova",
    title: "Em V/F, julgue item por item",
    bizu: "Marque V/F ao lado de cada afirmativa antes de olhar as sequências. Uma afirmativa falsa bem identificada elimina várias alternativas.",
    howItFalls: "Questões com afirmativas I, II, III e sequência CORRETA.",
    avoid: "Tentar adivinhar a sequência sem julgar cada item.",
  },
  {
    id: "prova-interpretacao",
    subject: "Estratégia de prova",
    title: "Português: comando primeiro, texto depois",
    bizu: "Leia o comando para saber o que procurar e volte ao texto para localizar a resposta. Cuidado com alternativas que extrapolam o texto.",
    howItFalls: "Questões de interpretação com texto-base.",
    avoid: "Responder de memória ou usar conhecimento externo ao texto.",
  },
];

export const strategyTips: { title: string; detail: string }[] = [
  {
    title: "Gestão de tempo",
    detail:
      "Resolva primeiro as questões objetivas e diretas (atalhos, definições, situações curtas) e deixe as de cálculo/interpretação longa para a segunda passada. Marque as dúvidas e não trave em uma questão.",
  },
  {
    title: "Método das 3 leituras",
    detail:
      "1) Leia o comando e sublinhe NÃO/INCORRETO/CORRETO; 2) leia o enunciado (e o texto-base, se houver) marcando palavras-chave; 3) compare as alternativas eliminando as que trazem trocas de conceito.",
  },
  {
    title: "Eliminação inteligente",
    detail:
      "Com 5 alternativas, cada distrator eliminado aumenta a chance. Palavras absolutas (“sempre”, “nunca”, “único”, “exclusivamente”) costumam indicar alternativas falsas em conceitos de TI e Português.",
  },
  {
    title: "Cuidado com trocas clássicas",
    detail:
      "A COPESE costuma testar pares parecidos: RAM x armazenamento, TCP x UDP, DHCP x DNS, WHERE x HAVING, DELETE x DROP, transição x animação, CC x CCO, incidente x problema, alucinação x overfitting.",
  },
  {
    title: "Treine pelo formato da banca",
    detail:
      "Resolva as questões de estilo COPESE do banco, marque as erradas e refaça-as no dia seguinte. Use os flashcards de bizus e conceitos para revisão rápida antes de dormir.",
  },
  {
    title: "Marque o gabarito com atenção",
    detail:
      "Reserve os últimos minutos para conferir se as respostas assinaladas na folha correspondem às que você marcou na prova e se não houve troca de letra por causa de comando negativo.",
  },
];

export const studyPlan: { day: string; focus: string; tasks: string[] }[] = [
  {
    day: "Dia 1",
    focus: "Diagnóstico + Hardware",
    tasks: [
      "Faça 20 questões do banco em estilo COPESE e anote os erros.",
      "Revise os flashcards de Hardware e os bizus de componentes/armazenamento.",
      "Resolva as questões de Hardware marcando o comando de cada uma (NÃO/CORRETO).",
    ],
  },
  {
    day: "Dia 2",
    focus: "Sistemas Operacionais + Redes",
    tasks: [
      "Estude atalhos do Windows e comandos Linux pelos flashcards.",
      "Revise DHCP, DNS, ARP, TCP/UDP e faixas privadas nos bizus.",
      "Faça um simulado curto de 20 questões misturando as duas disciplinas.",
    ],
  },
  {
    day: "Dia 3",
    focus: "Aplicativos de Escritório + Internet",
    tasks: [
      "Memorize Excel/Calc (referências, SE, CONT.SE, PROCV) e PowerPoint (transição x animação).",
      "Revise SMTP/IMAP/POP3, CC/CCO, cookies/cache e navegação privada.",
      "Resolva as questões de Escritório e Internet e refaça as que errou.",
    ],
  },
  {
    day: "Dia 4",
    focus: "Segurança + LGPD",
    tasks: [
      "Revise tríade CID, malwares, MFA, criptografia e backup 3-2-1.",
      "Memorize dados sensíveis e o papel do encarregado na LGPD.",
      "Faça 20 questões de Segurança e explique em voz alta por que cada distrator está errado.",
    ],
  },
  {
    day: "Dia 5",
    focus: "Banco de Dados + Programação + IA",
    tasks: [
      "Treine SQL (WHERE x HAVING, DELETE x DROP, GROUP BY, JOIN) e objetos (view, trigger, procedure).",
      "Revise IA: hierarquia, alucinação, overfitting, viés, explicabilidade e prompt injection.",
      "Resolva as questões dessas disciplinas e registre os bizus que ainda não memorizou.",
    ],
  },
  {
    day: "Dia 6",
    focus: "Suporte + Português",
    tasks: [
      "Revise ITIL (incidente, problema, requisição, mudança), SLA, priorização e escalonamento.",
      "Em Português, treine interpretação, conectivos, vírgula, haver, crase e reescrita.",
      "Use os flashcards de Português e faça o quiz de 10 questões.",
    ],
  },
  {
    day: "Dia 7",
    focus: "Simulado completo + revisão de erros",
    tasks: [
      "Faça um simulado cronometrado com questões de todas as disciplinas.",
      "Revise somente os flashcards marcados como “Para revisar” e os bizus das disciplinas com menor acerto.",
      "Releia o Mapa da Banca (comandos negativos, padrões de questão) e descanse antes da prova.",
    ],
  },
];

export const preProvaChecklist: string[] = [
  "Li o edital municipal do meu cargo e confirmei o programa, a data e o local da prova?",
  "Reservei documento oficial com foto e cheguei com antecedência ao local?",
  "Sei que toda questão tem 5 alternativas (A–E) e apenas uma correta?",
  "Estou treinado para identificar comandos negativos (NÃO, INCORRETO, EXCETO)?",
  "Revisei os bizus das disciplinas em que tenho menor taxa de acerto?",
  "Refiz as questões que errei no banco e nos simulados?",
  "Domino os flashcards marcados como “Para revisar”?",
  "Tenho uma estratégia de tempo para não travar em questões longas?",
];

export const totalBizus = bizus.length;
