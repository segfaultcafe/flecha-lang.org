---
title: Versões
description: Versões atuais da Flecha e status do projeto.
---

## 0.4.2

Lançada em 10 de dezembro de 2026. A Flecha 0.4.2 restaura a conversão
explícita de um valor de enum para o tipo inteiro exato declarado como base.
Tanto `value.cast<T>` quanto `value as T` são aceitos quando `T` corresponde a esse
tipo; conversões para outros tipos numéricos e de inteiros para enums continuam
rejeitadas.

Os diagnósticos para variantes ausentes de enum e de erro agora também mostram
nomes de tipos do código-fonte em vez de prefixos internos de módulos lógicos
como `$m2$`. A ABI do runtime, API da biblioteca padrão, formato de pacotes e
matriz de plataformas permanecem iguais à 0.4.1.

[Baixe a Flecha v0.4.2 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.4.2)
ou leia as [notas completas — em inglês](/docs/reference/release_0_4_2/).

## 0.4.1

Lançada em 4 de dezembro de 2026. A Flecha 0.4.1 é uma correção focada de
confiabilidade e tooling de release para o toolchain 0.4. Diagnósticos de
declarações duplicadas agora mostram nomes de membros do código-fonte em vez
de prefixos internos de módulos lógicos, e a automação usa o contrato final do
Marketplace com OIDC para publicar exatamente o VSIX qualificado pela versão
do GitHub.

A linguagem, ABI do runtime, API da biblioteca padrão, formato de pacotes e
matriz de plataformas permanecem iguais à 0.4.0. Projetos 0.4 e locks do
Longbow existentes não exigem alterações no código ou no manifesto.

[Baixe a Flecha v0.4.1 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.4.1)
ou leia as [notas completas — em inglês](/docs/reference/release_0_4_1/).

## 0.4.0

Lançada em 30 de novembro de 2026. A Flecha 0.4.0 é a versão de behaviors,
base async, language server e distribuição nativa. Compilador, Longbow,
runtime, biblioteca padrão, `flecha-lsp` e clientes de editor formam um só
toolchain coordenado.

A linguagem e o runtime recebem interfaces somente de assinaturas com
composição, despacho dinâmico que respeita ownership, métodos default e
protected e chamadas variádicas; behaviors tipados com reflexão de campos em
tempo de compilação, requisitos, consultas de tipos, restrições genéricas,
validação e rollback; e execução async single-threaded com escopo, `async
main`, criação e espera verificadas, cancelamento, limpeza e validação de
borrows nos frames gerados. Slices proprietários ganham mutação emprestada
verificada e padrões de tipo. Valores `once func` vazios são permitidos com
crash estruturado na chamada; comprimentos de arrays fixos aceitam constantes
inteiras visíveis; imports selecionados aceitam aliases; e blocos `try ...
peek` podem retornar da função externa.

O `flecha-lsp` incluído oferece diagnósticos, hover, definição, referências,
completion, rename e tokens semânticos. VS Code e Neovim localizam servidor e
compilador como um par. Módulos lógicos de teste ganham acesso unidirecional a
membros privados do módulo de produção; Longbow compila cada módulo de teste
uma vez e transmite resultados concluídos. O runner por subsistema alterado e
os alvos focados da biblioteca padrão agilizam o desenvolvimento local sem
substituir a qualificação completa.

A biblioteca padrão adiciona Base64url estrito com e sem padding, percent
encoding RFC 3986, varints ZigZag com sinal, inspeção de limites e decodificação
reversa UTF-8, caudas IPv4 em IPv6, conversão de dígitos ASCII, leituras
limitadas de streams e registros com buffer, valores UTC civis e conversão
RFC 3339 estrita. Arrays reservados e inicialização em lote ganham um caminho
rápido verificado. A versão também corrige limpeza de proprietários recursivos,
origem de borrows, resultados via interfaces, diagnósticos com nomes do código
e tokens semânticos do receptor implícito de `build`.

A derivação JSON deixa o compilador e passa a ser implementada por behaviors
comuns da biblioteca; `T::fromJson(source)` deve ser migrado para
`json::from<T>(source)`. A distribuição inclui `.deb` para Linux, instalador
NSIS sem assinatura para Windows, arquivos portáteis, instaladores shell e
PowerShell, VSIX verificado, metadados para Homebrew, WinGet, MSYS2, AUR e APT,
checksums SHA-256 e atestações de proveniência de build do GitHub.

[Baixe a Flecha v0.4.0 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.4.0),
leia as [notas completas — em inglês](/docs/reference/release_0_4_0/) ou consulte
o [guia de distribuição — em inglês](/docs/reference/distribution/).

## 0.3.3

Lançada em 15 de novembro de 2026. A Flecha 0.3.3 faz o Longbow avaliar versões
de desenvolvimento derivadas do Git pela versão-base. Assim, builds como
`0.3.3-dev-g<commit>` atendem requisitos compatíveis com `0.3`, sem alterar as
regras normais de prerelease do SemVer.

[Ver v0.3.3 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.3.3).

## 0.3.2

Lançada em 9 de novembro de 2026. A Flecha 0.3.2 introduz o serviço de análise
do compilador usado pelos language servers da Flecha. `flecha analyze --stdio`
mantém buffers versionados do editor em memória, resolve o grafo de pacotes do
Longbow e retorna diagnósticos sintáticos e semânticos do projeto sem modificar
os arquivos no disco.

A versão também limita uma regressão de performance na análise semântica,
preserva origens de empréstimo em resultados de tupla, melhora diagnósticos de
chaves ausentes e usa nomes estáveis do código-fonte para variantes inexistentes.
O [`flecha-lsp` v0.1.0](https://github.com/segfaultcafe/flecha-lsp/releases/tag/v0.1.0),
distribuído separadamente, conecta VS Code, Neovim e outros clientes LSP a esse
analisador.

[Baixe a Flecha v0.3.2 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.3.2)
ou leia as [notas completas — em inglês](/docs/reference/release_0_3_2/).

## 0.3.1

Lançada em 6 de novembro de 2026. A Flecha 0.3.1 corrige o suporte a JSON
derivado pelo compilador para slices proprietários, inclusive slices aninhados
e elementos de estruturas decoradas. Readers gerados preservam ownership e
liberam valores parcialmente decodificados; destinos emprestados geram um
diagnóstico em tempo de compilação.

[Ver v0.3.1 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.3.1)

## 0.3.0

Lançada em 5 de novembro de 2026. Flecha 0.3.0 é a versão voltada à criação de aplicativos: ela traz uma biblioteca padrão portátil muito mais ampla, resolução determinística de pacotes-fonte e fluxos de registro, maior robustez do compilador e qualificação de pacotes instalados de forma limpa em Linux, Windows e nas duas arquiteturas macOS.

Longbow agora resolve dependências recursivas de caminhos, Git fixado e registro com escopo de proprietário em locks determinísticos, com verificação de conteúdo e recompilação offline. O compilador adiciona aliases com escopo de pacote, inferência de argumentos de métodos genéricos, pacotes de encaminhamento e padrões JSON derivados pelo compilador. A biblioteca padrão adiciona APIs de processos, sistema de arquivos, caminhos, tempo, aleatoriedade, DNS, TCP, UDP, I/O com buffer, SHA-2, HMAC, coleções, testes, fixtures e benchmarks.

O arquivo para Windows usa MSYS2 UCRT64 com Clang e ABI MinGW. MSVC nativo e a ABI `windows-msvc` ficam para a correção de toolchain 0.3.1.

[Baixe a v0.3.0 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.3.0) ou leia as [notas completas de lançamento e atualização — em inglês](/docs/reference/release_0_3_0/).

## 0.2.5

Lançada em 27 de outubro de 2026. A Flecha 0.2.5 permite que o Longbow crie e opere em projetos cujos nomes não são identificadores da Flecha, incluindo nomes com espaços e hífens.

`longbow check`, `build`, `run`, `test` e `clean` agora aceitam um diretório de projeto opcional. Nomes de projetos de biblioteca são normalizados para identificadores de módulo válidos da Flecha.

[Ver v0.2.5 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.2.5)

## 0.2.4

Lançada em 25 de outubro de 2026. A Flecha 0.2.4 corrige a seleção de testes em módulos lógicos compostos por vários arquivos-fonte.

`flecha test <arquivo>` agora executa somente os testes declarados no arquivo solicitado, mas continua carregando o módulo lógico de testes completo para declarações compartilhadas, imports e análise semântica. `longbow test` agora executa todo arquivo-fonte que declara um módulo de testes, preservando a cobertura completa do projeto.

[Ver v0.2.4 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.2.4)

## 0.2.3

Lançada em 22 de outubro de 2026. A Flecha 0.2.3 corrige reempréstimos aninhados do receptor nos argumentos de chamadas de métodos. O empréstimo mutável do receptor passa a ser ativado após a avaliação dos argumentos, permitindo reempréstimos compartilhados temporários que produzem valores comuns, como `self->read(self->remaining())`.

Mutações sobrepostas, movimentos e argumentos que mantêm um empréstimo durante a chamada mutável continuam rejeitados.

[Ver v0.2.3 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.2.3)

## 0.2.2

Lançada em 21 de outubro de 2026. A Flecha 0.2.2 corrige a classificação de estado zero para estruturas que contêm proprietários move-only de arrays com tamanho em tempo de execução. Proprietários `*[]T` nulos passam a ser trivialmente zeráveis, permitindo que estruturas equivalentes usem `none` diretamente, inclusive dentro de resultados em tupla, sem enfraquecer a semântica de propriedade move-only.

[Ver v0.2.2 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.2.2)

## 0.2.1

Lançada em 20 de outubro de 2026. A Flecha 0.2.1 corrige o modelo de módulos introduzido na v0.2.0: módulos agora são escopos lógicos formados por declarações em qualquer quantidade de arquivos-fonte, e o nome do arquivo não define mais a identidade do módulo.

Imports selecionam módulos declarados, não arquivos. Cada unidade-fonte mantém seus próprios imports e compartilha declarações com os demais arquivos do mesmo módulo lógico. Módulos distintos importados com o mesmo nome podem se sobrepor: membros exclusivos são resolvidos normalmente, membros ambíguos geram erro no ponto de uso e aliases isolam cada módulo. Testes agora são associados por módulos `<name>_test` declarados, permitindo que vários arquivos com nomes livres contribuam para um único módulo de teste.

O legado `private module` continua aceito com aviso de depreciação. Código novo deve usar `quiver` para visibilidade no mesmo namespace. `export` passa a significar sempre visibilidade pública da declaração, inclusive dentro de um módulo privado legado; a restrição de importação do módulo ainda controla quem pode importá-lo.

[Ver v0.2.1 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.2.1), ler a [correção completa do modelo de módulos — em inglês](/docs/reference/release_0_2_1/) ou consultar o [guia atual de módulos e imports — em inglês](/docs/reference/modules/).

## 0.2.0

Lançada em 20 de outubro de 2026. A Flecha 0.2.0 adiciona valores chamáveis e closures de primeira classe, propriedade explícita de capturas, callables genéricos e de uso único com `once`, `defer` para callables, visibilidade por quiver, testes nativos da linguagem, algoritmos com callbacks, arrays ampliados e APIs mais completas para sistema de arquivos e streams.

[Ver v0.2.0 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.2.0) ou ler as [notas completas da v0.2.0 — em inglês](/docs/reference/release_0_2_0/).

## 0.1.3

Lançada em 19 de outubro de 2026. Esta versão de correção melhora a interoperabilidade entre caracteres e bytes: valores de caractere passam a ser convertidos implicitamente para `u8`, e dados emprestados de strings podem atravessar limites compatíveis de ponteiros para bytes em chamadas externas.

[Ver v0.1.3 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.1.3)

## 0.1.2

Lançada em 17 de outubro de 2026. Esta versão de correção ajusta o reconhecimento de construções triviais de zero, inclusive em estruturas genéricas e aninhadas.

[Ver v0.1.2 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.1.2)

## 0.1.1

Versão de estabilização do primeiro toolchain instalável, com verificações de instalação limpa em Linux, Windows e macOS, melhores diagnósticos do linker e pacotes para editores.

[Ver v0.1.1 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.1.1)

## 0.1.0

Primeira versão marcada da Flecha, estabelecendo o compilador, runtime, biblioteca padrão, empacotamento e superfície inicial da linguagem.

[Ver v0.1.0 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.1.0)

:::caution[Versões em estágio inicial]
Flecha ainda não possui uma linguagem ou ABI estável. Leia as notas de cada versão e fixe versões em projetos reproduzíveis.
:::

## Desenvolvimento atual

Flecha v0.4.2 é a versão marcada mais recente. O branch `master` pode conter
mudanças destinadas a uma versão futura; use a tag quando precisar do contrato
do toolchain 0.4.2.

Consulte a [versão v0.4.2 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.4.2), as [notas completas — em inglês](/docs/reference/release_0_4_2/) ou o [changelog atual no GitHub](https://github.com/segfaultcafe/flecha/blob/master/CHANGELOG.md).
