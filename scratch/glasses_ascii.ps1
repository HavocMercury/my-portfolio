Add-Type -AssemblyName System.Drawing
$b = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))
Write-Output "   X: 385 404 423 442 461 480 499 518 537 556 575 594 613 632 651 670"
for ($y = 482; $y -le 565; $y += 19) {
    $s = ""
    for ($x = 385; $x -le 670; $x += 19) {
        $c = $b.GetPixel($x, $y)
        if ($c.B -gt 150 -and $c.R -gt 90) { $s += " *  " } # White glint
        elseif ($c.B -gt 90 -and $c.B -gt ($c.R * 1.2)) { $s += " P  " } # Purple lens
        elseif ($c.R -lt 45 -and $c.G -lt 45 -and $c.B -lt 45) { $s += " #  " } # Dark frame
        else { $s += " .  " } # Skin or other
    }
    Write-Output ("Y={0:D3}: {1}" -f $y, $s)
}
$b.Dispose()
