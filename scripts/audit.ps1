# audit.ps1 — lance Edge headless puis exécute l'audit axe-core (WCAG 2.2 AA)
# et les mesures de performance de laboratoire (LCP, CLS, TBT).
param(
  [string]$Url = "http://127.0.0.1:3100",
  [int]$Port = 9336
)

$ErrorActionPreference = 'Stop'
$root = "D:\DeepSeek_Harness"
$nodeExe = "C:\Users\Hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
$script = "D:\DeepSeek_Harness\af-consulting-next\scripts\audit-a11y.mjs"

$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe" }

$profile = Join-Path $root "afc_review\edge-profile-audit"
if (-not (Test-Path $profile)) { New-Item -ItemType Directory -Force -Path $profile | Out-Null }

$proc = Start-Process -FilePath $edge -ArgumentList @(
  '--headless=new', "--remote-debugging-port=$Port", "--user-data-dir=$profile",
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1440,900', 'about:blank'
) -PassThru -WindowStyle Hidden

$deadline = (Get-Date).AddSeconds(45)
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
  $env:NODE_PATH = Join-Path $root "browser-tools\node_modules"
  & $nodeExe $script $Url $Port
  $code = $LASTEXITCODE
} finally {
  Get-CimInstance Win32_Process -Filter "ParentProcessId=$($proc.Id)" -ErrorAction SilentlyContinue |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
exit $code
