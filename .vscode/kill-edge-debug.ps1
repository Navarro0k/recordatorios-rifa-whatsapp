# Prepara el perfil de depuración de Edge antes de cada F5.
#
# 1) Cierra cualquier Microsoft Edge que siga vivo con el perfil de depuración de este proyecto.
#    Si ese proceso queda abierto (sesión anterior no cerrada, "inicio rápido" de Edge…), la nueva
#    sesión se engancha al Edge ya existente, que no expone el puerto de depuración, y VS Code
#    muestra "Unable to launch browser: Unable to attach to browser".
# 2) Borra el "lockfile" del perfil si quedó huérfano, para que Edge/VS Code no crean que ya hay
#    un navegador corriendo con ese perfil.
$profileMarker = 'edge-debug-profile'
$profilePath = Join-Path $PSScriptRoot '.edge-debug-profile'

Get-CimInstance Win32_Process |
    Where-Object { $_.Name -eq 'msedge.exe' -and $_.CommandLine -match $profileMarker } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }

Start-Sleep -Milliseconds 400

$lockFile = Join-Path $profilePath 'lockfile'
if (Test-Path $lockFile) {
    try { Remove-Item $lockFile -Force -ErrorAction Stop } catch {}
}

exit 0
