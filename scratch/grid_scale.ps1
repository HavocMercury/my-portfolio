Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

# Count horizontal pixel transitions along y=510
$transitions = @()
$prevColor = $bmp.GetPixel(0, 510)
for ($x = 1; $x -lt $bmp.Width; $x++) {
    $c = $bmp.GetPixel($x, 510)
    $diff = [Math]::Abs($c.R - $prevColor.R) + [Math]::Abs($c.G - $prevColor.G) + [Math]::Abs($c.B - $prevColor.B)
    if ($diff -gt 60) {
        $transitions += $x
        $prevColor = $c
    }
}
Write-Output "Horizontal transitions at y=510: $($transitions -join ', ')"

# Differences between adjacent transitions
$diffs = @()
for ($i = 1; $i -lt $transitions.Count; $i++) {
    $diffs += ($transitions[$i] - $transitions[$i-1])
}
Write-Output "Transition distances: $($diffs -join ', ')"

$bmp.Dispose()
