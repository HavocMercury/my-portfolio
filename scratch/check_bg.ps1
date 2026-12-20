Add-Type -AssemblyName System.Drawing
$b = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))
$tl = $b.GetPixel(10, 10)
Write-Output ("Top-left corner: {0},{1},{2}" -f $tl.R, $tl.G, $tl.B)

# Count non-white pixels
$nonWhite = 0
$white = 0
for ($y = 0; $y -lt $b.Height; $y += 20) {
    for ($x = 0; $x -lt $b.Width; $x += 20) {
        $c = $b.GetPixel($x, $y)
        if ($c.R -gt 240 -and $c.G -gt 240 -and $c.B -gt 240) {
            $white++
        } else {
            $nonWhite++
        }
    }
}
Write-Output ("White blocks: {0}, Non-white blocks: {1}" -f $white, $nonWhite)
$b.Dispose()
