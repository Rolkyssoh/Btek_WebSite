# screens.ps1 — lance Edge headless une fois puis capture une liste de pages.
# Le lancement du navigateur passe par PowerShell ; la capture parle au port CDP.
param(
  [Parameter(Mandatory = $true)][string]$Config,
  [int]$Port = 9333
)

$ErrorActionPreference = 'Stop'
$root = "D:\DeepSeek_Harness"
$nodeExe = "C:\Users\Hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
$captureScript = "D:\DeepSeek_Harness\af-consulting-next\scripts\screens.mjs"

$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe" }
if (-not (Test-Path $edge)) { throw "Microsoft Edge introuvable." }

$configPath = [System.IO.Path]::GetFullPath($Config)
$configData = Get-Content $configPath -Raw | ConvertFrom-Json
$configData | Add-Member -NotePropertyName port -NotePropertyValue $Port -Force
$effectiveConfig = [System.IO.Path]::ChangeExtension($configPath, 'effective.json')
$configData | ConvertTo-Json -Depth 8 | Set-Content -Encoding utf8 $effectiveConfig

$profile = Join-Path $root "afc_review\edge-profile-capture"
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
  '--disable-background-networking',
  '--window-size=1440,900',
  'about:blank'
)

$proc = Start-Process -FilePath $edge -ArgumentList $edgeArgs -PassThru -WindowStyle Hidden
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
  & $nodeExe $captureScript $effectiveConfig
  $code = $LASTEXITCODE
} finally {
  Get-CimInstance Win32_Process -Filter "ParentProcessId=$($proc.Id)" -ErrorAction SilentlyContinue |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
exit $code
