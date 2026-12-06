param(
    [Parameter(Mandatory=$true)][string]$EvidenceDirectory,
    [ValidateSet('input','flow','recovery','gate','accessibility')][string[]]$Groups = @('input','flow','recovery','gate','accessibility'),
    [string]$Serial = 'emulator-5554'
)
$ErrorActionPreference = 'Stop'
$qaRoot = (Resolve-Path (Join-Path $PSScriptRoot '../../..')).Path
$qaPython = Join-Path $env:TEMP 'ai-travel-qa-api37/python/Scripts/python.exe'
if (!(Test-Path -LiteralPath $qaPython)) { throw 'Prepare isolated Python QA toolchain first; see README.' }
$env:PYTHONIOENCODING = 'utf-8'
$env:PYTHONDONTWRITEBYTECODE = '1'
$qaFiles = @{input='native_suite.py';flow='flow_suite.py';recovery='recovery_suite.py';gate='gate_suite.py';accessibility='accessibility_suite.py'}
$qaStamp = Get-Date -Format 'yyyyMMdd-HHmmss'
Push-Location $qaRoot
$qaFailures = @()
try {
    foreach ($qaGroup in $Groups) {
        $qaArguments = @((Join-Path $PSScriptRoot $qaFiles[$qaGroup]), '--evidence', $EvidenceDirectory,
            '--run-name', "native-$qaGroup-$qaStamp", '--serial', $Serial)
        if ($qaGroup -eq 'accessibility') { $qaArguments += @('--adb', (Get-Command adb).Source) }
        & node (Join-Path $PSScriptRoot 'command-log.mjs') $EvidenceDirectory "native-$qaGroup-$qaStamp" $qaRoot $qaPython @qaArguments
        if ($LASTEXITCODE -ne 0) {
            $qaFailures += $qaGroup
            Write-Warning "QA group $qaGroup returned $LASTEXITCODE; retain logs. Independent groups continue."
        }
    }
    if ($qaFailures.Count -gt 0) { throw "Inspect non-passing groups: $($qaFailures -join ', ')" }
} finally { Pop-Location }
