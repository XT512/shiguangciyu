# =====================================================================
#  拾光词屿 · 时代少年团背单词  一键安装脚本
#  作用：从 GitHub 下载最新版本到 D 盘，并在桌面创建快捷方式
#  用法：右键“使用 PowerShell 运行”，或
#        powershell -ExecutionPolicy Bypass -File install.ps1
#  可选：-Dir "E:\shiguangciyu" 指定安装目录
# =====================================================================
param(
  [string]$Dir = "D:\shiguangciyu"
)

$ErrorActionPreference = "Stop"
$repo  = "XT512/shiguangciyu"
$proxy = "https://gh-proxy.com/https://github.com/$repo"
$zipUrl = "$proxy/archive/refs/heads/main.zip"

function Say($msg) { Write-Host $msg }

Say "== 拾光词屿 安装开始 =="
Say "安装目录：$Dir"

# ---------- 1. 下载 ----------
if ((Test-Path (Join-Path $Dir "index.html"))) {
  Say "检测到已安装，跳过下载（如需覆盖，先删除该目录再运行）"
} else {
  New-Item -ItemType Directory -Force -Path $Dir | Out-Null
  $tmp = Join-Path $env:TEMP "shiguangciyu.zip"
  $unz = Join-Path $env:TEMP "shiguangciyu_unzip"
  if (Test-Path $unz) { Remove-Item -Recurse -Force $unz }
  Say "正在下载（走镜像，国内可直连）..."
  $ok = $false
  try {
    Invoke-WebRequest -Uri $zipUrl -OutFile $tmp -UseBasicParsing
    Expand-Archive -Path $tmp -DestinationPath $unz -Force
    $inner = Get-ChildItem $unz | Select-Object -First 1
    Copy-Item -Path (Join-Path $inner.FullName "*") -Destination $Dir -Recurse -Force
    $ok = $true
    Say "下载完成"
  } catch {
    Say "压缩包方式失败：$($_.Exception.Message)"
  }
  if (-not $ok) {
    if (Get-Command git -ErrorAction SilentlyContinue) {
      Say "改用 git clone ..."
      git clone --depth 1 $proxy $Dir
      $ok = $true
    }
  }
  if (-not $ok) { throw "下载失败，请检查网络后重试" }
}

# ---------- 2. 找浏览器 ----------
$edgeCandidates = @()
if (${env:ProgramFiles(x86)}) { $edgeCandidates += (Join-Path ${env:ProgramFiles(x86)} "Microsoft\Edge\Application\msedge.exe") }
if ($env:ProgramFiles) { $edgeCandidates += (Join-Path $env:ProgramFiles "Microsoft\Edge\Application\msedge.exe") }
if ($env:LOCALAPPDATA) { $edgeCandidates += (Join-Path $env:LOCALAPPDATA "Microsoft\Edge\Application\msedge.exe") }
$edge = $edgeCandidates | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if ($edge) { Say "使用 Edge 应用窗口模式：$edge" } else { Say "未找到 Edge，改用默认浏览器打开" }

# ---------- 3. 创建桌面快捷方式 ----------
$desktop = [Environment]::GetFolderPath("Desktop")
$lnkPath = Join-Path $desktop "拾光词屿.lnk"
$entry = (Join-Path $Dir "index.html") -replace "\\", "/"

$ws = New-Object -ComObject WScript.Shell
$lnk = $ws.CreateShortcut($lnkPath)
$icoFile = Join-Path $Dir "assets\app.ico"
if ($edge) {
  $lnk.TargetPath = $edge
  $lnk.Arguments = "--app=`"file:///$entry`""
  if (Test-Path $icoFile) { $lnk.IconLocation = "$icoFile,0" } else { $lnk.IconLocation = "$edge,0" }
} else {
  $lnk.TargetPath = Join-Path $Dir "index.html"
  if (Test-Path $icoFile) { $lnk.IconLocation = "$icoFile,0" } else { $lnk.IconLocation = "$env:SystemRoot\System32\shell32.dll,1" }
}
$lnk.WorkingDirectory = $Dir
$lnk.Description = "拾光词屿 · 时代少年团背单词"
$lnk.Save()
Say "桌面快捷方式已创建：$lnkPath"

Say ""
Say "== 完成 =="
Say "双击桌面「拾光词屿」即可开始背单词。"
Say "提示：开源版不带成员照片（肖像权原因），头像位置显示姓氏首字。"
