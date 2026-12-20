Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

Write-Output "Finding pixel grid block size..."
# Measure widths of contiguous color blocks on row 485
$curColor = ""
$curLen = 0
$lensY = 510
for ($x = 370; $x -le 680; $x++) {
    $c = $bmp.GetPixel($x, $lensY)
    $key = ("{0}_{1}_{2}" -f [Math]::Round($c.R/15), [Math]::Round($c.G/15), [Math]::Round($c.B/15))
    if ($key -ne $curColor) {
        if ($curLen -gt 5) {
            Write-Output "X=$($x - $curLen) to $x (len=$curLen): R=$($c.R) G=$($c.G) B=$($c.B)"
        }
        $curColor = $key
        $curLen = 1
    } else {
        $curLen++
    }
}
$bmp.Dispose()
