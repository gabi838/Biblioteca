// ============================================================================
// SISTEMA CENTRAL DA BIBLIOTECA MUNICIPAL "PROFESSOR MELLO CANÇADO"
// Gerencia Usuários, Acervo, Empréstimos, Devoluções, Reservas e Renovações
// ============================================================================

const STORAGE_KEYS = {
  INIT: "biblioteca_mello_init_v1",
  USUARIOS: "usuarios_biblioteca",
  LOGADO: "usuario_logado_atual",
  LIVROS: "biblioteca_acervo_unificado",
  EMPRESTIMOS: "biblioteca_emprestimos",
  RESERVAS: "biblioteca_reservas"
};

function inicializarSistema() {
  if (localStorage.getItem(STORAGE_KEYS.INIT)) return;

  // 1. Usuários iniciais (Admin + Usuário Modelo Ariel123)
  const usuariosIniciais = [
    {
      id: "usr-admin",
      nome: "Administradora",
      usuario: "admin",
      email: "admin@biblioteca.parademinas.mg.gov.br",
      senha: "1234",
      cargo: "admin",
      cpf: "000.000.000-00",
      nascimento: "1985-05-10",
      responsavel: "",
      celular: "(37) 3231-7700",
      cep: "35660-000",
      rua: "Praça Torquato de Almeida",
      numero: "26",
      bairro: "Centro",
      cidade: "Pará de Minas",
      uf: "MG"
    },
    {
      id: "usr-ariel",
      nome: "Ariel Silva",
      usuario: "ariel123",
      email: "ariel.silva@email.com",
      senha: "1596",
      cargo: "usuario",
      cpf: "123.456.789-09",
      nascimento: "2001-08-15",
      responsavel: "",
      celular: "(37) 99876-5432",
      cep: "35660-010",
      rua: "Rua Benedito Valadares",
      numero: "142",
      bairro: "Centro",
      cidade: "Pará de Minas",
      uf: "MG",
      resp_cpf: "",
      resp_tel: "",
      parentesco: ""
    }
  ];

  // 2. Acervo inicial (15 livros do catálogo)
  const livrosIniciais = [
    { id: "LIV-001", titulo: "A Paciente Silenciosa", autor: "Alex Michaelides", editora: "Record", genero: "Suspense", faixaEtaria: "16", cor: "1e293b", capa: "https://covers.openlibrary.org/b/isbn/9788501116437-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-002", titulo: "Verity", autor: "Colleen Hoover", editora: "Galera", genero: "Thriller", faixaEtaria: "18", cor: "7f1d1d", capa: "https://covers.openlibrary.org/b/isbn/9788501117847-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-003", titulo: "Para Todos os Garotos que Já Amei", autor: "Jenny Han", editora: "Intrínseca", genero: "Romance", faixaEtaria: "12", cor: "be185d", capa: "https://covers.openlibrary.org/b/isbn/9788580577266-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-004", titulo: "A Menina que Roubava Livros", autor: "Markus Zusak", editora: "Intrínseca", genero: "Drama", faixaEtaria: "14", cor: "0369a1", capa: "https://covers.openlibrary.org/b/isbn/9788598078175-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-005", titulo: "1984", autor: "George Orwell", editora: "Companhia das Letras", genero: "Ficção Científica", faixaEtaria: "14", cor: "b45309", capa: "https://covers.openlibrary.org/b/isbn/9788535914849-L.jpg", disponivel: false, emprestadoPara: "Ariel Silva" },
    { id: "LIV-006", titulo: "É Assim que Acaba", autor: "Colleen Hoover", editora: "Galera", genero: "Romance", faixaEtaria: "16", cor: "9d174d", capa: "https://covers.openlibrary.org/b/isbn/9788501112514-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-007", titulo: "A Cabana", autor: "William P. Young", editora: "Arqueiro", genero: "Ficção", faixaEtaria: "14", cor: "15803d", capa: "https://covers.openlibrary.org/b/isbn/9788599296363-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-008", titulo: "Todas as Suas (Im)Perfeições", autor: "Colleen Hoover", editora: "Galera", genero: "Romance", faixaEtaria: "16", cor: "4338ca", capa: "https://covers.openlibrary.org/b/isbn/9788501117687-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-009", titulo: "Jogos Vorazes", autor: "Suzanne Collins", editora: "Rocco", genero: "Aventura", faixaEtaria: "12", cor: "064e3b", capa: "https://covers.openlibrary.org/b/isbn/9788579800245-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-010", titulo: "A Revolução dos Bichos", autor: "George Orwell", editora: "Companhia das Letras", genero: "Sátira", faixaEtaria: "12", cor: "c2410c", capa: "https://covers.openlibrary.org/b/isbn/9788535909555-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-011", titulo: "É Assim que Começa", autor: "Colleen Hoover", editora: "Galera", genero: "Romance", faixaEtaria: "16", cor: "0284c7", capa: "https://covers.openlibrary.org/b/isbn/9786559811397-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-012", titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", editora: "Agir", genero: "Infantojuvenil", faixaEtaria: "0", cor: "4d7c0f", capa: "https://covers.openlibrary.org/b/isbn/9788522005239-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-013", titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", editora: "Rocco", genero: "Fantasia", faixaEtaria: "10", cor: "1d4ed8", capa: "https://covers.openlibrary.org/b/isbn/9788532530783-L.jpg", disponivel: false, emprestadoPara: "Ariel Silva" },
    { id: "LIV-014", titulo: "A Culpa é das Estrelas", autor: "John Green", editora: "Intrínseca", genero: "Romance", faixaEtaria: "12", cor: "6d28d9", capa: "https://covers.openlibrary.org/b/isbn/9788580572261-L.jpg", disponivel: true, emprestadoPara: "" },
    { id: "LIV-015", titulo: "Dom Casmurro", autor: "Machado de Assis", editora: "Principis", genero: "Clássico", faixaEtaria: "14", cor: "991b1b", capa: "https://covers.openlibrary.org/b/isbn/9788525406262-L.jpg", disponivel: true, emprestadoPara: "" }
  ];

  // 3. Histórico de empréstimos de Ariel123 (livros já devolvidos, atraso histórico, e 2 ativos)
  const emprestimosIniciais = [
    {
      id: "EMP-101",
      usuarioLogin: "ariel123",
      usuarioNome: "Ariel Silva",
      usuarioContato: "ariel.silva@email.com",
      livroId: "LIV-015",
      livroTitulo: "Dom Casmurro",
      livroAutor: "Machado de Assis",
      dataEmprestimo: "2026-09-10",
      dataPrevistaDevolucao: "2026-09-24",
      dataDevolucaoReal: "2026-09-23",
      status: "Devolvido",
      houveAtraso: false,
      diasAtraso: 0,
      renovacoes: 0,
      historicoRenovacoes: []
    },
    {
      id: "EMP-102",
      usuarioLogin: "ariel123",
      usuarioNome: "Ariel Silva",
      usuarioContato: "ariel.silva@email.com",
      livroId: "LIV-012",
      livroTitulo: "O Pequeno Príncipe",
      livroAutor: "Antoine de Saint-Exupéry",
      dataEmprestimo: "2026-10-05",
      dataPrevistaDevolucao: "2026-10-26",
      dataDevolucaoReal: "2026-10-29",
      status: "Devolvido",
      houveAtraso: true,
      diasAtraso: 3,
      renovacoes: 1,
      historicoRenovacoes: [
        { data: "2026-10-18", diasAdicionados: 7, novaData: "2026-10-26" }
      ]
    },
    {
      id: "EMP-103",
      usuarioLogin: "ariel123",
      usuarioNome: "Ariel Silva",
      usuarioContato: "ariel.silva@email.com",
      livroId: "LIV-005",
      livroTitulo: "1984",
      livroAutor: "George Orwell",
      dataEmprestimo: "2026-12-01",
      dataPrevistaDevolucao: "2026-12-15",
      dataDevolucaoReal: null,
      status: "No Prazo",
      houveAtraso: false,
      diasAtraso: 0,
      renovacoes: 1,
      historicoRenovacoes: [
        { data: "2026-12-08", diasAdicionados: 7, novaData: "2026-12-15" }
      ]
    },
    {
      id: "EMP-104",
      usuarioLogin: "ariel123",
      usuarioNome: "Ariel Silva",
      usuarioContato: "ariel.silva@email.com",
      livroId: "LIV-013",
      livroTitulo: "Harry Potter e a Pedra Filosofal",
      livroAutor: "J.K. Rowling",
      dataEmprestimo: "2026-11-20",
      dataPrevistaDevolucao: "2026-12-04",
      dataDevolucaoReal: null,
      status: "Atrasado",
      houveAtraso: true,
      diasAtraso: 6,
      renovacoes: 0,
      historicoRenovacoes: []
    }
  ];

  // 4. Reservas iniciais
  const reservasIniciais = [
    {
      id: "RES-201",
      usuarioLogin: "ariel123",
      usuarioNome: "Ariel Silva",
      usuarioContato: "ariel.silva@email.com",
      livroId: "LIV-001",
      livroTitulo: "A Paciente Silenciosa",
      livroAutor: "Alex Michaelides",
      dataReserva: "2026-12-09",
      status: "Ativa"
    }
  ];

  localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuariosIniciais));
  localStorage.setItem(STORAGE_KEYS.LIVROS, JSON.stringify(livrosIniciais));
  localStorage.setItem(STORAGE_KEYS.EMPRESTIMOS, JSON.stringify(emprestimosIniciais));
  localStorage.setItem(STORAGE_KEYS.RESERVAS, JSON.stringify(reservasIniciais));
  localStorage.setItem(STORAGE_KEYS.INIT, "true");
}

// Getters e Setters
function getUsuarios() {
  inicializarSistema();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USUARIOS) || "[]");
}
function saveUsuarios(lista) {
  localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(lista));
}

function getUsuarioLogado() {
  inicializarSistema();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGADO) || "null");
}
function setUsuarioLogado(u) {
  if (u) {
    localStorage.setItem(STORAGE_KEYS.LOGADO, JSON.stringify(u));
  } else {
    localStorage.removeItem(STORAGE_KEYS.LOGADO);
  }
}

function getLivros() {
  inicializarSistema();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.LIVROS) || "[]");
}
function saveLivros(lista) {
  localStorage.setItem(STORAGE_KEYS.LIVROS, JSON.stringify(lista));
}

function getEmprestimos() {
  inicializarSistema();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.EMPRESTIMOS) || "[]");
}
function saveEmprestimos(lista) {
  localStorage.setItem(STORAGE_KEYS.EMPRESTIMOS, JSON.stringify(lista));
}

function getReservas() {
  inicializarSistema();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.RESERVAS) || "[]");
}
function saveReservas(lista) {
  localStorage.setItem(STORAGE_KEYS.RESERVAS, JSON.stringify(lista));
}

// Utilitários de Data
function hojeISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function somarDiasISO(dataStr, dias) {
  const base = dataStr ? new Date(dataStr + "T12:00:00") : new Date();
  base.setDate(base.getDate() + Number(dias));
  const yyyy = base.getFullYear();
  const mm = String(base.getMonth() + 1).padStart(2, "0");
  const dd = String(base.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function formatarDataBR(dataISO) {
  if (!dataISO) return "-";
  const partes = dataISO.split("-");
  if (partes.length !== 3) return dataISO;
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// Ações de Negócio Sincronizadas
function registrarNovoEmprestimo({ usuarioLogin, usuarioNome, usuarioContato, livroId, diasPrazo = 14 }) {
  const livros = getLivros();
  const livro = livros.find(l => l.id === livroId || l.titulo.toLowerCase() === String(livroId).toLowerCase());
  if (!livro) return { ok: false, msg: "Livro não encontrado no acervo." };
  if (!livro.disponivel) return { ok: false, msg: `O livro "${livro.titulo}" já está emprestado para ${livro.emprestadoPara}.` };

  const usuarios = getUsuarios();
  const usr = usuarios.find(u =>
    (usuarioLogin && u.usuario.toLowerCase() === usuarioLogin.toLowerCase()) ||
    (usuarioNome && u.nome.toLowerCase() === usuarioNome.toLowerCase())
  );

  const nomeFinal = usr ? usr.nome : usuarioNome;
  const loginFinal = usr ? usr.usuario : (usuarioLogin || nomeFinal.toLowerCase().replace(/\s+/g, ""));
  const contatoFinal = usr ? (usr.email || usr.celular) : (usuarioContato || "-");

  livro.disponivel = false;
  livro.emprestadoPara = nomeFinal;
  saveLivros(livros);

  const emprestimos = getEmprestimos();
  const dataEmp = hojeISO();
  const dataPrev = somarDiasISO(dataEmp, diasPrazo);

  const novoEmp = {
    id: "EMP-" + (100 + emprestimos.length + 1),
    usuarioLogin: loginFinal,
    usuarioNome: nomeFinal,
    usuarioContato: contatoFinal,
    livroId: livro.id,
    livroTitulo: livro.titulo,
    livroAutor: livro.autor,
    dataEmprestimo: dataEmp,
    dataPrevistaDevolucao: dataPrev,
    dataDevolucaoReal: null,
    status: "No Prazo",
    houveAtraso: false,
    diasAtraso: 0,
    renovacoes: 0,
    historicoRenovacoes: []
  };

  emprestimos.push(novoEmp);
  saveEmprestimos(emprestimos);

  return { ok: true, emprestimo: novoEmp, livro };
}

function registrarDevolucao(emprestimoId) {
  const emprestimos = getEmprestimos();
  const emp = emprestimos.find(e => e.id === emprestimoId);
  if (!emp) return { ok: false, msg: "Empréstimo não encontrado." };
  if (emp.status === "Devolvido") return { ok: false, msg: "Este livro já foi devolvido." };

  const hoje = hojeISO();
  emp.dataDevolucaoReal = hoje;
  if (hoje > emp.dataPrevistaDevolucao) {
    emp.houveAtraso = true;
    const diff = Math.ceil((new Date(hoje) - new Date(emp.dataPrevistaDevolucao)) / (1000 * 60 * 60 * 24));
    emp.diasAtraso = Math.max(1, diff);
  }
  emp.status = "Devolvido";
  saveEmprestimos(emprestimos);

  const livros = getLivros();
  const livro = livros.find(l => l.id === emp.livroId || l.titulo === emp.livroTitulo);
  if (livro) {
    livro.disponivel = true;
    livro.emprestadoPara = "";
    saveLivros(livros);
  }

  return { ok: true, emprestimo: emp };
}

function registrarRenovacao(emprestimoId, diasExtras = 7) {
  const emprestimos = getEmprestimos();
  const emp = emprestimos.find(e => e.id === emprestimoId);
  if (!emp) return { ok: false, msg: "Empréstimo não encontrado." };
  if (emp.status === "Devolvido") return { ok: false, msg: "Não é possível renovar um livro já devolvido." };

  const novaData = somarDiasISO(emp.dataPrevistaDevolucao, diasExtras);
  emp.dataPrevistaDevolucao = novaData;
  emp.status = "No Prazo";
  emp.renovacoes = (emp.renovacoes || 0) + 1;
  emp.historicoRenovacoes = emp.historicoRenovacoes || [];
  emp.historicoRenovacoes.push({
    data: hojeISO(),
    diasAdicionados: Number(diasExtras),
    novaData
  });

  saveEmprestimos(emprestimos);
  return { ok: true, emprestimo: emp };
}

function registrarReserva({ usuarioLogin, usuarioNome, usuarioContato, livroId }) {
  const livros = getLivros();
  const livro = livros.find(l => l.id === livroId || l.titulo.toLowerCase() === String(livroId).toLowerCase());
  if (!livro) return { ok: false, msg: "Livro não encontrado." };

  const usuarios = getUsuarios();
  const usr = usuarios.find(u =>
    (usuarioLogin && u.usuario.toLowerCase() === usuarioLogin.toLowerCase()) ||
    (usuarioNome && u.nome.toLowerCase() === usuarioNome.toLowerCase())
  );

  const reservas = getReservas();
  const novaRes = {
    id: "RES-" + (200 + reservas.length + 1),
    usuarioLogin: usr ? usr.usuario : (usuarioLogin || "visitante"),
    usuarioNome: usr ? usr.nome : usuarioNome,
    usuarioContato: usr ? (usr.email || usr.celular) : usuarioContato,
    livroId: livro.id,
    livroTitulo: livro.titulo,
    livroAutor: livro.autor,
    dataReserva: hojeISO(),
    status: "Ativa"
  };

  reservas.push(novaRes);
  saveReservas(reservas);
  return { ok: true, reserva: novaRes };
}

function sairDoSistema() {
  setUsuarioLogado(null);
  window.location.href = "pag01.html";
}

function exigirLogin(cargoEsperado) {
  inicializarSistema();
  const u = getUsuarioLogado();
  if (!u) {
    window.location.href = "pag01.html";
    return null;
  }
  if (cargoEsperado && u.cargo !== cargoEsperado) {
    window.location.href = u.cargo === "admin" ? "verCadastroUsuario.html" : "pag05.html";
    return null;
  }
  return u;
}

// Renderiza o menu padrão do Usuário ou Admin para manter tudo interligado
function renderizarMenuLateral(containerSelector, ativoArquivo, isAdmin = false) {
  const el = document.querySelector(containerSelector);
  if (!el) return;

  if (isAdmin) {
    el.innerHTML = `
      <h2>Menu Admin</h2>
      <ul>
        <li><a href="verCadastroUsuario.html" class="${ativoArquivo === 'verCadastroUsuario.html' ? 'ativo' : ''}">Ver cadastro</a></li>
        <li><a href="cadastrarUsuario.html" class="${ativoArquivo === 'cadastrarUsuario.html' ? 'ativo' : ''}">Cadastrar usuários</a></li>
        <li><a href="cadastrolivros.html" class="${ativoArquivo === 'cadastrolivros.html' ? 'ativo' : ''}">Cadastrar livro(s)</a></li>
        <li><a href="buscarLivrosAdmin.html" class="${ativoArquivo === 'buscarLivrosAdmin.html' ? 'ativo' : ''}">Buscar livro(s)</a></li>
        <li><a href="reserva2.html" class="${ativoArquivo === 'reserva2.html' ? 'ativo' : ''}">Reservar livro(s)</a></li>
        <li><a href="verificar2.html" class="${ativoArquivo === 'verificar2.html' ? 'ativo' : ''}">Ver reserva de livro(s)</a></li>
        <li><a href="dataDevoluçaõ2.html" class="${ativoArquivo === 'dataDevoluçaõ2.html' ? 'ativo' : ''}">Verificar data de devolução</a></li>
        <li><a href="renovar2.html" class="${ativoArquivo === 'renovar2.html' ? 'ativo' : ''}">Renovar livro</a></li>
        <li><a href="#" onclick="sairDoSistema(); return false;" >Sair</a></li>
      </ul>
    `;
  } else {
    el.innerHTML = `
      <h2>Menu principal</h2>
      <ul>
        <li><a href="meuCadastro.html" class="${ativoArquivo === 'meuCadastro.html' ? 'ativo' : ''}">Ver cadastro</a></li>
        <li><a href="quemsomos.html" class="${ativoArquivo === 'quemsomos.html' ? 'ativo' : ''}">Quem somos</a></li>
        <li><a href="pag05.html" class="${ativoArquivo === 'pag05.html' ? 'ativo' : ''}">Buscar livro(s)</a></li>
        <li><a href="reserva.html" class="${ativoArquivo === 'reserva.html' ? 'ativo' : ''}">Reservar livro(s)</a></li>
        <li><a href="dataDevolução.html" class="${ativoArquivo === 'dataDevolução.html' ? 'ativo' : ''}">Verificar data de devolução</a></li>
        <li><a href="renovar.html" class="${ativoArquivo === 'renovar.html' ? 'ativo' : ''}">Renovar livro</a></li>
        <li><a href="comoBuscarSeuLivro.html" class="${ativoArquivo === 'comoBuscarSeuLivro.html' ? 'ativo' : ''}">Empréstimo de livro(s) físico(s)</a></li>
        <li><a href="#" onclick="sairDoSistema(); return false;" >Sair</a></li>
      </ul>
    `;
  }
}

inicializarSistema();
