# VetGuard AI document-synced model update uploader
# This script replaces your GitHub repo contents with the updated app package,
# commits the changes, and pushes to GitHub.

$RepoUrl = Read-Host "Paste your GitHub repo URL"
if ([string]::IsNullOrWhiteSpace($RepoUrl)) {
    $RepoUrl = "https://github.com/Moscolinuxx/vetguard-ai.git"
}

$ZipPath = "$env:USERPROFILE\Downloads\vetguard_ai_doc_synced_model_update.zip"
$WorkDir = "$env:USERPROFILE\Desktop\vetguard-ai-doc-sync-upload"
$RepoDir = "$WorkDir\repo"
$ExtractDir = "$WorkDir\source"
$CommitMessage = "Sync app with project document and update ML model artifact"

Write-Host ""
Write-Host "Starting VetGuard AI document/model sync upload..." -ForegroundColor Cyan

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git is not installed or not available in PATH." -ForegroundColor Red
    Read-Host "Press Enter to close"
    exit
}

if (-not (Test-Path $ZipPath)) {
    Write-Host "Zip file not found:" -ForegroundColor Red
    Write-Host $ZipPath -ForegroundColor Yellow
    Write-Host "Move vetguard_ai_doc_synced_model_update.zip to your Downloads folder and run again."
    Read-Host "Press Enter to close"
    exit
}

if (Test-Path $WorkDir) {
    Remove-Item $WorkDir -Recurse -Force
}

New-Item -ItemType Directory -Path $WorkDir | Out-Null
New-Item -ItemType Directory -Path $ExtractDir | Out-Null

Write-Host "Cloning repository..." -ForegroundColor Yellow
git clone $RepoUrl $RepoDir

if (-not (Test-Path "$RepoDir\.git")) {
    Write-Host "Clone failed. Check your repo URL and GitHub login." -ForegroundColor Red
    Read-Host "Press Enter to close"
    exit
}

Write-Host "Extracting update package..." -ForegroundColor Yellow
Expand-Archive -Path $ZipPath -DestinationPath $ExtractDir -Force

$SourceDir = $ExtractDir
$SubFolder = Get-ChildItem $ExtractDir -Directory | Where-Object {
    (Test-Path "$($_.FullName)\frontend") -and (Test-Path "$($_.FullName)\backend")
} | Select-Object -First 1

if ($SubFolder) {
    $SourceDir = $SubFolder.FullName
}

if (-not (Test-Path "$SourceDir\frontend") -or -not (Test-Path "$SourceDir\backend")) {
    Write-Host "Could not find frontend and backend folders inside the update zip." -ForegroundColor Red
    Read-Host "Press Enter to close"
    exit
}

Write-Host "Replacing repo files..." -ForegroundColor Yellow
Get-ChildItem $RepoDir -Force | Where-Object { $_.Name -ne ".git" } | Remove-Item -Recurse -Force
Copy-Item "$SourceDir\*" $RepoDir -Recurse -Force

Set-Location $RepoDir

Write-Host "Git status:" -ForegroundColor Yellow
git status

Write-Host "Committing..." -ForegroundColor Yellow
git add -A
git commit -m $CommitMessage

Write-Host "Pushing..." -ForegroundColor Yellow
git push origin main

Write-Host ""
Write-Host "Done. The app has been synced with the project document and model artifact." -ForegroundColor Green
Write-Host "Now redeploy Vercel and Render." -ForegroundColor Cyan

Read-Host "Press Enter to close"
