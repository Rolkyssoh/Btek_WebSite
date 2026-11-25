# shot.ps1 — capture d'écran d'une page du site via Edge headless piloté en CDP.
# Compatible avec l'environnement d'exécution (navigateur lancé par PowerShell,
# capture faite par Playwright qui se connecte au port de débogage).
param(
  [Parameter(Mandatory = $true)][string]$Url,
  [Parameter(Mandatory = $true)][string]$Out,
  [int]$Width = 1440,
  [int]$Height = 900,
  [switch]$Full,
  [int]$Wait = 600,
  [int]$Port = 9333
)

$ErrorActionPreference = 'Stop'
$root = "D:\DeepSeek_Harness"
$nodeExe = "C:\Users\Hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
$captureJs = Join-Path $root "browser-tools\capture.js"

$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe" }
if (-not (Test-Path $edge)) { throw "Microsoft Edge introuvable." }

$outDir = Split-Path -Parent $Out
if ($outDir -and -not (Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }
$Out = [System.IO.Path]::GetFullPath($Out)

$profile = Join-Path $root "afc_review\shots-profile"
if (-not (Test-Path $profile)) { New-Item -ItemType Directory -Force -Path $profile | Out-Null }

$edgeArgs = @(
  '--headless=new',
  "--remote-debugging-port=$Port",
  "--user-data-dir=$profile",
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-gpu',
  '--disable-dev-shm-usage',
  '--hide-scrollbars',
  '--force-color-profile=srgb',
  "--window-size=$Width,$Height",
  'about:blank'
)

$proc = Start-Process -FilePath $edge -ArgumentList $edgeArgs -PassThru -WindowStyle Hidden

$deadline = (Get-Date).AddSeconds(40)
$up = $false
while ((Get-Date) -lt $deadline) {
  try {
    $null = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/json/version" -UseBasicParsing -TimeoutSec 2
    $up = $true
    break
  } catch { Start-Sleep -Milliseconds 400 }
}

if (-not $up) {
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  throw "Le port de débogage $Port n'a jamais répondu."
}

$code = 1
try {
  $nodeArgs = @($captureJs, $Url, $Out, '--width', "$Width", '--height', "$Height", '--port', "$Port", '--wait', "$Wait")
  if ($Full) { $nodeArgs += '--full' }
  & $nodeExe @nodeArgs
  $code = $LASTEXITCODE
} finally {
  Get-CimInstance Win32_Process -Filter "ParentProcessId=$($proc.Id)" -ErrorAction SilentlyContinue |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
exit $code
