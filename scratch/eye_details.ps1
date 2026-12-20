Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

Write-Output "Left Eye detailed colors (Y=483, 502, 521, 540, 559; X from 360 to 510):"
$ys = @(483, 502, 521, 540, 559)
foreach ($y in $ys) {
    for ($x = 360; $x -le 510; $x += 19) {
        $c = $bmp.GetPixel($x, $y)
        Write-Output ("x={0:D3} y={1:D3} -> R={2:D3} G={3:D3} B={4:D3}" -f $x, $y, $c.R, $c.G, $c.B)
    }
}
$bmp.Dispose()
