Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))
Write-Output "Image size: $($bmp.Width) x $($bmp.Height)"

# Sample horizontal slice across middle of glasses (y around 480 to 550)
for ($y = 450; $y -le 570; $y += 20) {
    for ($x = 350; $x -le 650; $x += 30) {
        $c = $bmp.GetPixel($x, $y)
        Write-Output "x=$x y=$y : R=$($c.R) G=$($c.G) B=$($c.B)"
    }
}
$bmp.Dispose()
