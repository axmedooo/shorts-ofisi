@echo off
rem Shorts Ofisi yerel arsiv: panodaki yeni gunleri bu klasore kaydeder ve 3D ofisi gunceller.
cd /d C:\Users\ahmet\shorts-ofisi
if not exist loglar mkdir loglar
if not exist tmp mkdir tmp
if not exist gunler mkdir gunler
echo ===== %date% %time% >> loglar\yerel-gorev.log
C:\Users\ahmet\.local\bin\claude.exe -p --model claude-sonnet-5-5 --allowedTools "mcp__claude_ai_Claude_Docs__read,mcp__claude_ai_Claude_Docs__guide,Read,Edit(C:\Users\ahmet\shorts-ofisi\**),Bash(node:*),Bash(ls:*)" < yerel-gorev.md >> loglar\yerel-gorev.log 2>&1
rem Kullanici istegi: ofis guncellenince GitHub'daki site de guncellensin.
node build.js >> loglar\yerel-gorev.log 2>&1
git add gunler index.html docs >> loglar\yerel-gorev.log 2>&1
git diff --cached --quiet || (git commit -q -m "Daily archive %date%" >> loglar\yerel-gorev.log 2>&1 && git push -q >> loglar\yerel-gorev.log 2>&1)
