Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap((Join-Path (Get-Location) "public\avatar.jpg"))

# Count vertical pixel transitions along x=450
$transitions = @()
$prevColor = $bmp.GetPixel(450, 0)
for ($y = 1; $y -lt $bmp.Height; $y++) {
    $c = $bmp.GetPixel(450, $y)
    $diff = [Math]::Abs($c.R - $prevColor.R) + [Math]::Abs($c.G - $prevColor.G) + [Math]::Abs($c.B - $prevColor.B)
    if ($diff -gt 60) {
        $transitions += $y
        $prevColor = $c
    }
}
Write-Output "Vertical transitions at x=450: $($transitions -join ', ')"

$diffs = @()
for ($i = 1; $i -lt $transitions.Count; $i++) {
    $diffs += ($transitions[$i] - $transitions[$i-1])
}
Write-Output "Transition distances Y: $($diffs -join ', ')"

$bmp.Dispose()
