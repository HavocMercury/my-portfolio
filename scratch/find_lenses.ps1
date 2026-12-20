Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

# Find bounding box of purple pixels (Blue > 70 and Blue > Red * 1.3)
$minX = $bmp.Width; $maxX = 0
$minY = $bmp.Height; $maxY = 0

$purplePixels = @()

for ($y = 440; $y -le 580; $y++) {
    for ($x = 340; $x -le 690; $x++) {
        $c = $bmp.GetPixel($x, $y)
        # Check if purplish lens pixel
        if ($c.B -gt 70 -and $c.B -gt ($c.R * 1.2) -and $c.B -gt ($c.G * 1.2)) {
            $purplePixels += [PSCustomObject]@{ X = $x; Y = $y; R = $c.R; G = $c.G; B = $c.B }
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Output "Purple bounds: X: $minX .. $maxX (W=$($maxX-$minX+1)), Y: $minY .. $maxY (H=$($maxY-$minY+1))"

# Check left lens vs right lens (split around x=515)
$leftLens = $purplePixels | Where-Object { $_.X -lt 515 }
$rightLens = $purplePixels | Where-Object { $_.X -gt 515 }

$lMinX = ($leftLens | Measure-Object -Property X -Minimum).Minimum
$lMaxX = ($leftLens | Measure-Object -Property X -Maximum).Maximum
$lMinY = ($leftLens | Measure-Object -Property Y -Minimum).Minimum
$lMaxY = ($leftLens | Measure-Object -Property Y -Maximum).Maximum

$rMinX = ($rightLens | Measure-Object -Property X -Minimum).Minimum
$rMaxX = ($rightLens | Measure-Object -Property X -Maximum).Maximum
$rMinY = ($rightLens | Measure-Object -Property Y -Minimum).Minimum
$rMaxY = ($rightLens | Measure-Object -Property Y -Maximum).Maximum

Write-Output "Left Lens: X: $lMinX..$lMaxX, Y: $lMinY..$lMaxY"
Write-Output "Right Lens: X: $rMinX..$rMaxX, Y: $rMinY..$rMaxY"

$bmp.Dispose()
