# Jalankan FigCraft Desktop dengan Control Port 7979 untuk Live MCP Attach
Write-Host "Membuka FigCraft Desktop (Live Control Port: 7979)..." -ForegroundColor Cyan
Start-Process -FilePath "C:\Program Files\ArtCraft\FigCraft\figcraft.exe" -ArgumentList "--control", "7979"
Write-Host "FigCraft aktif! MCP server 'figcraft-live' siap terhubung ke port 7979." -ForegroundColor Green
