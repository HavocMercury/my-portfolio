Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

Write-Output "Left Lens (X: 380..495, Y: 482..561):"
# Sample each 19x19 pixel block
$xs = @(385, 404, 423, 442, 461, 480)
$ys = @(488, 507, 526, 545)

foreach ($y in $ys) {
    $row = ""
    foreach ($x in $xs) {
        $c = $bmp.GetPixel($x, $y)
        # Glint: high B and high R
        if ($c.B -gt 150 -and $c.R -gt 90) { $row += "[GLINT]" }
        elseif ($c.B -gt 100) { $row += "[PURP ]" }
        elseif ($c.R -lt 40 -and $c.B -lt 40) { $row += "[FRAME]" }
        else { $row += "[OTHER]" }
    }
    Write-Output ("Y={0:D3}: {1}" -f $y, $row)
}

Write-Output "`nRight Lens (X: 555..670, Y: 482..561):"
$rxs = @(557, 576, 595, 614, 633, 652)
foreach ($y in $ys) {
    $row = ""
    foreach ($x in $rxs) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.B -gt 150 -and $c.R -gt 90) { $row += "[GLINT]" }
        elseif ($c.B -gt 100) { $row += "[PURP ]" }
        elseif ($c.R -lt 40 -and $c.B -lt 40) { $row += "[FRAME]" }
        else { $row += "[OTHER]" }
    }
    Write-Output ("Y={0:D3}: {1}" -f $y, $row)
}

$bmp.Dispose()
