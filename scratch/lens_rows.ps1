Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

Write-Output "Left Lens row by row (X: 380..495):"
for ($y = 480; $y -le 565; $y += 2) {
    # Check if this row has purple
    $purples = 0
    for ($x = 380; $x -le 495; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.B -gt 70 -and $c.B -gt $c.R * 1.2) { $purples++ }
    }
    if ($purples -gt 5) {
        Write-Output "y=$y : purples=$purples"
    }
}
$bmp.Dispose()
