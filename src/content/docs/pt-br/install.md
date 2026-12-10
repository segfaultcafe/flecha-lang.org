---
title: Instalar a Flecha
description: Instale o toolchain completo da Flecha 0.4.2, incluindo compilador, Longbow, flecha-lsp, runtime, biblioteca padrão e integrações com editores.
---

A Flecha 0.4.2 distribui o compilador, Longbow, `flecha-lsp`, runtime,
biblioteca padrão, extensão do VS Code e plugin do Neovim como um só toolchain
coordenado. Use a versão marcada, e não `master`, quando precisar de uma
instalação reproduzível.

[Baixe a Flecha v0.4.2 no GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.4.2),
leia as [notas de lançamento e atualização — em inglês](/docs/reference/release_0_4_0/)
e consulte o [guia de distribuição — em inglês](/docs/reference/distribution/)
para conhecer o estado dos canais e as formas de verificação.

:::caution[Toolchain em estágio inicial]
A linguagem, a CLI do compilador e a ABI ainda podem mudar entre versões. Fixe
uma versão marcada e regenere os locks do Longbow ao atualizar.
:::

## Instalar um pacote da versão

Toda instalação contém `flecha`, `longbow` e `flecha-lsp`. Os arquivos são
qualificados no Ubuntu 24.04 x86-64, Windows Server 2025 x86-64 com MSYS2
UCRT64 e macOS 15 em Intel e Apple silicon.

### Linux

No Debian ou Ubuntu, baixe o pacote `.deb` e instale-o com:

```sh
sudo apt install ./flecha-0.4.2-linux-x86_64.deb
```

Nos demais sistemas Linux compatíveis, use o instalador alternativo que
verifica checksums e cria links para as três ferramentas em `~/.local/bin`:

```sh
curl --proto '=https' --tlsv1.2 -fsSLO \
  https://github.com/segfaultcafe/flecha/releases/download/v0.4.2/install.sh
sh install.sh
```

### macOS

O mesmo instalador escolhe o arquivo para Intel ou Apple silicon:

```sh
curl --proto '=https' --tlsv1.2 -fsSLO \
  https://github.com/segfaultcafe/flecha/releases/download/v0.4.2/install.sh
sh install.sh
```

A geração de executáveis nativos requer as ferramentas de linha de comando do
Xcode e o SDK correspondente. A fórmula Homebrew será promovida a partir dos
hashes finais depois que a versão no GitHub estiver concluída.

### Windows

Baixe e execute `flecha-0.4.2-windows-x86_64.exe` ou use o pacote portátil via
PowerShell:

```powershell
Invoke-WebRequest `
  https://github.com/segfaultcafe/flecha/releases/download/v0.4.2/install.ps1 `
  -OutFile install.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

Os executáveis e o instalador NSIS da v0.4.2 não têm assinatura Authenticode.
O SmartScreen pode exibir um aviso de aplicativo desconhecido, e ambientes
gerenciados podem bloqueá-los. Verifique o instalador antes de executá-lo:

```sh
gh attestation verify flecha-0.4.2-windows-x86_64.exe \
  --repo segfaultcafe/flecha
```

MSVC nativo e a ABI `windows-msvc` não são compatíveis. O alvo Windows
qualificado usa MSYS2 UCRT64, Clang e a ABI MinGW.

## Canais de gerenciadores de pacotes

Homebrew, WinGet, MSYS2 UCRT64, o repositório APT da Flecha e o pacote
`flecha-bin` do AUR consomem exatamente os arquivos da versão no GitHub. As
receitas só são promovidas depois que o workflow produz os checksums finais;
consulte o [guia de distribuição — em inglês](/docs/reference/distribution/)
antes de usar um comando de canal. Os instaladores shell e PowerShell acima
continuam sendo a alternativa universal.

## Verificar o toolchain instalado

Abra um novo terminal e confira as ferramentas coordenadas:

```sh
flecha --version
longbow --version
command -v flecha-lsp
```

O compilador e o Longbow devem informar `0.4.2`. O comando final localiza o
`flecha-lsp`, instalado ao lado do compilador e exercitado por seu protocolo
stdio durante a qualificação da versão.

## Compilar do código-fonte

A compilação exige CMake 3.20 ou mais recente, um compilador C++23 compatível,
bibliotecas de desenvolvimento do LLVM 17–23, Ninja ou outro gerador CMake e
Git. Consulte a [matriz de toolchains — em inglês](/docs/reference/toolchains/).

```sh
git clone https://github.com/segfaultcafe/flecha.git
cd flecha
make build
```

A compilação grava `flecha`, `longbow` e `flecha-lsp` em `build/`. Mantenha os
três executáveis da mesma compilação.

```sh
build/flecha --version
build/longbow --version
build/flecha check examples/hello.fl
build/flecha build examples/hello.fl -o build/hello
./build/hello
```

## Suporte a editores

Instale `flecha-language-0.4.2.vsix` no VS Code ou copie o plugin do Neovim
incluído no pacote. Ambos iniciam o `flecha-lsp` correspondente e oferecem
diagnósticos, hover, definição, referências, completion, rename e tokens
semânticos. A extensão localiza compilador e servidor como um par, inclusive
depois que o pacote é movido.

Consulte o [guia de editores — em inglês](/docs/reference/editors/) para
verificação do VSIX, caminhos do Neovim, overrides, tracing e descoberta de
projetos. Depois, continue em [Aprender Flecha](/pt-br/learn/) ou veja
[o que mudou na 0.4.2](/pt-br/releases/).
