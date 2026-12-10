---
title: Install Flecha
description: Install the complete Flecha 0.4.2 toolchain, including the compiler, Longbow, flecha-lsp, runtime, standard library, and editor integrations.
---

Flecha 0.4.2 ships the compiler, Longbow, `flecha-lsp`, runtime, standard
library, VS Code extension, and Neovim plugin as one coordinated toolchain.
Use the tagged release rather than `master` when you need a repeatable install.

[Download Flecha v0.4.2 from GitHub](https://github.com/segfaultcafe/flecha/releases/tag/v0.4.2),
then read the [release and upgrade notes](/docs/reference/release_0_4_0/) for
language changes and the [distribution guide](/docs/reference/distribution/)
for channel status and verification details.

:::caution[Early-stage toolchain]
The language, compiler CLI, and ABI may still change between releases. Pin a
tagged toolchain and regenerate Longbow locks when upgrading.
:::

## Install a release package

Every installation contains `flecha`, `longbow`, and `flecha-lsp`. Release
assets are qualified on Ubuntu 24.04 x86-64, Windows Server 2025 x86-64 with
MSYS2 UCRT64, and macOS 15 on Intel and Apple silicon.

### Linux

On Debian or Ubuntu, download the `.deb` and install it with:

```sh
sudo apt install ./flecha-0.4.2-linux-x86_64.deb
```

On other supported Linux systems, use the checksum-verifying fallback
installer. It selects the matching portable archive and links all three tools
into `~/.local/bin`:

```sh
curl --proto '=https' --tlsv1.2 -fsSLO \
  https://github.com/segfaultcafe/flecha/releases/download/v0.4.2/install.sh
sh install.sh
```

### macOS

The same fallback installer selects the Intel or Apple-silicon archive:

```sh
curl --proto '=https' --tlsv1.2 -fsSLO \
  https://github.com/segfaultcafe/flecha/releases/download/v0.4.2/install.sh
sh install.sh
```

The release requires the matching Xcode command-line tools and macOS SDK for
native linking. The Homebrew formula is promoted from the final release hashes
after the GitHub release completes.

### Windows

Download and run `flecha-0.4.2-windows-x86_64.exe`, or use the portable bundle
through PowerShell:

```powershell
Invoke-WebRequest `
  https://github.com/segfaultcafe/flecha/releases/download/v0.4.2/install.ps1 `
  -OutFile install.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

The v0.4.2 Windows executables and NSIS installer are not Authenticode-signed,
so SmartScreen may show an unrecognized-app warning and managed systems may
block them. Verify the downloaded installer before running it:

```sh
gh attestation verify flecha-0.4.2-windows-x86_64.exe \
  --repo segfaultcafe/flecha
```

Native MSVC and the `windows-msvc` ABI are not supported. The qualified Windows
target is MSYS2 UCRT64 with Clang and the MinGW ABI.

## Package-manager channels

Homebrew, WinGet, MSYS2 UCRT64, the Flecha APT repository, and the AUR
`flecha-bin` package consume the exact GitHub release archives. Their recipes
are promoted only after the release workflow has produced final checksums, so
consult the [distribution guide](/docs/reference/distribution/) before using a
channel command. The shell and PowerShell installers above remain the fallback.

## Verify the installed toolchain

Start a new terminal and confirm that the coordinated tools report 0.4.2:

```sh
flecha --version
longbow --version
command -v flecha-lsp
```

The compiler and Longbow report `0.4.2`. The final command locates
`flecha-lsp`, which is installed beside the compiler and exercised through its
stdio protocol during release qualification.

## Build from source

Source builds require CMake 3.20 or newer, a supported C++23 compiler, LLVM
17–23 development libraries, Ninja or another CMake generator, and Git. See
the [supported toolchains](/docs/reference/toolchains/) for the exact matrix.

```sh
git clone https://github.com/segfaultcafe/flecha.git
cd flecha
make build
```

The build writes `flecha`, `longbow`, and `flecha-lsp` to `build/`. Keep the
three executables from the same build.

```sh
build/flecha --version
build/longbow --version
build/flecha check examples/hello.fl
build/flecha build examples/hello.fl -o build/hello
./build/hello
```

## Editor support

Install `flecha-language-0.4.2.vsix` from the GitHub release in Visual Studio
Code, or copy the bundled Neovim plugin. Both start the matching `flecha-lsp`
automatically and provide diagnostics, hover, definition, references,
completion, rename, and semantic tokens. The extension discovers the compiler
and server as a matching pair, including after a release bundle is relocated.

Follow the [editor installation guide](/docs/reference/editors/) for VSIX
verification, Neovim paths, overrides, tracing, and project discovery.

Continue to [Learn Flecha](/learn/), browse the [runnable examples](/examples/),
or review [what changed in 0.4.2](/releases/).
