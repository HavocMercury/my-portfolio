Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

Write-Output "Left Lens (X: 380..494, Y: 482..561):"
# Sample every 5 pixels
for ($y = 480; $y -le 565; $y += 5) {
    $line = ""
    for ($x = 380; $x -le 495; $x += 5) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.B -gt 150 -and $c.R -gt 100) { $line += "W" } # white/glint
        elseif ($c.B -gt 80) { $line += "P" } # purple lens
        elseif ($c.R -lt 40 -and $c.G -lt 40 -and $c.B -lt 40) { $line += "B" } # black frame
        else { $line += "." }
    }
    Write-Output ("y={0:D3}: {1}" -f $y, $line)
}

Write-Output "Right Lens (X: 550..670, Y: 482..561):"
for ($y = 480; $y -le 565; $y += 5) {
    $line = ""
    for ($x = 550; $x -le 670; $x += 5) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.B -gt 150 -and $c.R -gt 100) { $line += "W" }
        elseif ($c.B -gt 80) { $line += "P" }
        elseif ($c.R -lt 40 -and $c.G -lt 40 -and $c.B -lt 40) { $line += "B" }
        else { $line += "." }
    }
    Write-Output ("y={0:D3}: {1}" -f $y, $line)
}

$bmp.Dispose()
