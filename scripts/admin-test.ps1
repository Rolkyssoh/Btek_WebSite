$ErrorActionPreference = 'Stop'
$root = "D:\DeepSeek_Harness"
$nodeExe = "C:\Users\Hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
$script = "D:\DeepSeek_Harness\af-consulting-next\scripts\admin-test.mjs"

$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (-not (Test-Path $edge)) { $edge = "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe" }

$profile = Join-Path $root "afc_review\edge-profile-admin"
if (-not (Test-Path $profile)) { New-Item -ItemType Directory -Force -Path $profile | Out-Null }

$proc = Start-Process -FilePath $edge -ArgumentList @(
  '--headless=new', "--remote-debugging-port=9337", "--user-data-dir=$profile",
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1440,1000', 'about:blank'
) -PassThru -WindowStyle Hidden

$deadline = (Get-Date).AddSeconds(45)
$up = $false
while ((Get-Date) -lt $deadline) {
  try {
    $null = Invoke-WebRequest -Uri "http://127.0.0.1:9337/json/version" -UseBasicParsing -TimeoutSec 2
    $up = $true
    break
  } catch { Start-Sleep -Milliseconds 400 }
}
if (-not $up) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue; throw "Le port de débogage 9337 n'a jamais répondu." }

$code = 1
try {
  $env:NODE_PATH = Join-Path $root "browser-tools\node_modules"
  & $nodeExe $script $args[0] 9337
  $code = $LASTEXITCODE
} finally {
  Get-CimInstance Win32_Process -Filter "ParentProcessId=$($proc.Id)" -ErrorAction SilentlyContinue |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
exit $code
