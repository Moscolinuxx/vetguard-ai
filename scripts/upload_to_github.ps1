$RepoUrl = Read-Host "Paste your EMPTY GitHub repo URL"
$ProjectDir = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectDir
if (Test-Path ".git") { Remove-Item ".git" -Recurse -Force }
git init
git branch -M main
git remote add origin $RepoUrl
git add -A
git commit -m "Initial commit: VetGuard AI final deploy-ready app"
git push -u origin main --force
Read-Host "Done. Press Enter to close"
