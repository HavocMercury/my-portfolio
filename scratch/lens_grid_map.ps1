Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

Write-Output "Left Eye Area (Y: 460 to 570, X: 370 to 500):"
for ($y = 465; $y -le 570; $y += 19) {
    $row = ""
    for ($x = 375; $x -le 500; $x += 19) {
        $c = $bmp.GetPixel($x, $y)
        # Classify: Frame (very dark), Lens Purple (mid purple), Glint (bright white/cyan/lavender), Skin (orange/brown)
        if ($c.R -gt 150 -and $c.G -gt 150 -and $c.B -gt 180) { $row += "[W]" }
        elseif ($c.B -gt 120 -and $c.R -lt 100) { $row += "[P]" }
        elseif ($c.B -gt 60 -and $c.R -lt 70) { $row += "[p]" }
        elseif ($c.R -lt 50 -and $c.G -lt 50 -and $c.B -lt 50) { $row += "[#]" }
        else { $row += "[.]" }
    }
    Write-Output ("y={0:D3}: {1}" -f $y, $row)
}

Write-Output "`nRight Eye Area (Y: 460 to 570, X: 540 to 670):"
for ($y = 465; $y -le 570; $y += 19) {
    $row = ""
    for ($x = 540; $x -le 670; $x += 19) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -gt 150 -and $c.G -gt 150 -and $c.B -gt 180) { $row += "[W]" }
        elseif ($c.B -gt 120 -and $c.R -lt 100) { $row += "[P]" }
        elseif ($c.B -gt 60 -and $c.R -lt 70) { $row += "[p]" }
        elseif ($c.R -lt 50 -and $c.G -lt 50 -and $c.B -lt 50) { $row += "[#]" }
        else { $row += "[.]" }
    }
    Write-Output ("y={0:D3}: {1}" -f $y, $row)
}

$bmp.Dispose()
