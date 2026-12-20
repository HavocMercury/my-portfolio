Add-Type -AssemblyName System.Drawing
$b = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))
$png = New-Object System.Drawing.Bitmap($b.Width, $b.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

for ($y = 0; $y -lt $b.Height; $y++) {
    for ($x = 0; $x -lt $b.Width; $x++) {
        $c = $b.GetPixel($x, $y)
        # Background is white (R > 240, G > 240, B > 240)
        if ($c.R -gt 240 -and $c.G -gt 240 -and $c.B -gt 240) {
            $png.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
        } else {
            $png.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $c.R, $c.G, $c.B))
        }
    }
}

$png.Save((Join-Path (Get-Location) "public\avatar_transparent.png"), [System.Drawing.Imaging.ImageFormat]::Png)
Write-Output "Saved avatar_transparent.png successfully!"
$b.Dispose()
$png.Dispose()
