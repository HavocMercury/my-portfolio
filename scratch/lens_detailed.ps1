Add-Type -AssemblyName System.Drawing
$b = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))
Write-Output "Left Lens (X: 380..495, Y: 480..560):"
for ($y = 485; $y -le 560; $y += 5) {
    $row = ""
    for ($x = 380; $x -le 495; $x += 5) {
        $c = $b.GetPixel($x, $y)
        if ($c.B -gt 150 -and $c.R -gt 90) { $row += "*" }
        elseif ($c.B -gt 80 -and $c.B -gt $c.R * 1.2) { $row += "P" }
        elseif ($c.R -lt 40 -and $c.G -lt 40 -and $c.B -lt 40) { $row += "#" }
        else { $row += "." }
    }
    Write-Output ("Y={0:D3}: {1}" -f $y, $row)
}
Write-Output "`nRight Lens (X: 550..670, Y: 480..560):"
for ($y = 485; $y -le 560; $y += 5) {
    $row = ""
    for ($x = 550; $x -le 670; $x += 5) {
        $c = $b.GetPixel($x, $y)
        if ($c.B -gt 150 -and $c.R -gt 90) { $row += "*" }
        elseif ($c.B -gt 80 -and $c.B -gt $c.R * 1.2) { $row += "P" }
        elseif ($c.R -lt 40 -and $c.G -lt 40 -and $c.B -lt 40) { $row += "#" }
        else { $row += "." }
    }
    Write-Output ("Y={0:D3}: {1}" -f $y, $row)
}
$b.Dispose()
