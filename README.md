# Organization dashboard setup

## Setup

Use Node 24 (Node 22.12 or newer also works), npm, Ruby 3.3 or newer, and Bundler. The launcher uses Bash and curl. See the setup instructions for [macOS](#install-on-macos-with-homebrew), [Windows with WSL](#install-on-windows-with-wsl), or [Windows with PowerShell](#install-on-windows-with-powershell). First-time setup downloads dependencies from npm and RubyGems. There is no database, account, environment file, or API key to configure.

Unzip the archive, open `dashboard-switch-starter` in your editor, and run this from a terminal in that folder.

```sh
bash ./start
```

Wait for **Dashboard ready**, then open [the local dashboard](http://127.0.0.1:5179). Confirm Cedar Works shows **8 open alerts** and **103 active devices**. Leave the terminal running. Press Ctrl+C to stop both servers.

Opening `frontend/index.html` directly displays a setup hint. Vite serves the React app and forwards its `/api` requests to Rails on port 3101.

If the launcher reports a version mismatch, select compatible runtimes and check `node --version` and `ruby --version` in the same terminal. On macOS, `/usr/bin/ruby` may be too old. Use a current Ruby installation on your PATH.

### Install on macOS with Homebrew

If you need the required runtimes and already have [Homebrew](https://brew.sh/), run these commands. Node includes npm. macOS provides Bash and curl.

```sh
brew install node@24 ruby@3.3
export PATH="$(brew --prefix node@24)/bin:$(brew --prefix ruby@3.3)/bin:$PATH"
gem install bundler -v 2.5.22 --no-document
```

From the directory containing this README, run `bash ./start` in the same terminal. If you open a new terminal, run the `export PATH` line there before starting the app.

### Install on Windows with WSL

If your existing WSL distro already has compatible versions of Node, npm, Ruby, and Bundler, use its Linux terminal and go straight to extracting the ZIP below. For a fresh setup, open PowerShell as Administrator and install [Ubuntu 26.04 LTS in WSL](https://ubuntu.com/wsl/docs/latest/howto/install-ubuntu-wsl2/).

```powershell
wsl --install -d Ubuntu-26.04
```

Restart Windows if prompted. Then open Ubuntu 26.04 from the Start menu and create a Linux username and password if prompted. In the **Ubuntu terminal**, install the dependencies.

```sh
sudo apt update
sudo apt install -y build-essential ca-certificates curl unzip tzdata nodejs npm ruby ruby-dev bundler
```

Extract the ZIP into your Linux home folder. Replace **YOUR-WINDOWS-USER** with your Windows username, or adjust the path if you saved the ZIP somewhere other than Downloads.

```sh
unzip "/mnt/c/Users/YOUR-WINDOWS-USER/Downloads/dashboard-switch-candidate.zip" -d ~
cd ~/dashboard-switch-starter
bash ./start
```

When you see **Dashboard ready**, open [http://127.0.0.1:5179](http://127.0.0.1:5179) in your Windows browser. Run **explorer.exe .** from the project folder if you want to open it in File Explorer.

### Install on Windows with PowerShell

Use this route on 64-bit x86 Windows. If you need Node or Ruby, download the corresponding installer in PowerShell. The examples use [Node 24](https://nodejs.org/en/blog/release/v24.23.0) and [Ruby 3.3 with Devkit](https://rubyinstaller.org/downloads/archives/).

```powershell
curl.exe --fail --location "https://nodejs.org/dist/v24.23.0/node-v24.23.0-x64.msi" --output "$env:TEMP\dashboard-node-x64.msi"
curl.exe --fail --location "https://github.com/oneclick/rubyinstaller2/releases/download/RubyInstaller-3.3.14-1/rubyinstaller-devkit-3.3.14-1-x64.exe" --output "$env:TEMP\dashboard-ruby-devkit-x64.exe"
```

Open **%TEMP%** in File Explorer and run the installers you downloaded. Enable the option to add Ruby to PATH. If you skipped the MSYS2 setup at the end of the Ruby installer, run **ridk install** and follow the prompts to install the MSYS2 development toolchain. Open a new PowerShell window after installation.

Extract the ZIP with File Explorer. Open two PowerShell terminals in the extracted **dashboard-switch-starter** folder.

**Terminal 1** starts Rails. On a fresh Windows copy, **bundle add** adds the time zone data Rails needs to your local Gemfile and lockfile.

```powershell
Set-Location api
gem install bundler -v 2.5.22 --no-document
bundle add tzinfo-data --skip-install
ridk exec bundle install
bundle exec ruby bin/rails server -b 127.0.0.1 -p 3101
```

**Terminal 2** starts the dashboard.

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd run dev
```

Leave both terminals running. In a third PowerShell window, you can check the API and the dashboard’s connection to it. Both commands should return Cedar Works metrics with **8 open alerts** and **103 active devices**.

```powershell
curl.exe --fail --show-error http://127.0.0.1:3101/api/organizations/cedar/summary
curl.exe --fail --show-error http://127.0.0.1:5179/api/organizations/cedar/summary
```

Open [http://127.0.0.1:5179](http://127.0.0.1:5179) in your browser.

### Start the servers separately on macOS or WSL

**Terminal 1** from the directory containing this README:

```sh
cd api
bundle install
bundle exec ruby bin/rails server -b 127.0.0.1 -p 3101
```

**Terminal 2** from the same starting directory:

```sh
cd frontend
npm ci
npm run dev
```

Keep both terminals running. If the dashboard cannot load, check the Rails terminal and open [the Cedar Works API response](http://127.0.0.1:3101/api/organizations/cedar/summary) directly.
