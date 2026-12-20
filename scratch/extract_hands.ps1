Add-Type -AssemblyName System.Drawing
$imgPath = 'C:\Users\aryar\.gemini\antigravity\brain\df3f6167-f58d-4480-82dc-856cd2987ffc\.user_uploaded\media_1797708045332_0466508c.png'
$bmp = [System.Drawing.Bitmap]::FromFile($imgPath)
$w = $bmp.Width
$h = $bmp.Height

$stepX = [Math]::Max(1, [Math]::Floor($w / 180))
$stepY = [Math]::Max(1, [Math]::Floor($h / 68))

$leftPts = New-Object System.Collections.Generic.List[string]
$rightPts = New-Object System.Collections.Generic.List[string]

$splitX = [Math]::Floor($w * 0.522)

for ($y = 0; $y -lt $h; $y += $stepY) {
  for ($x = 0; $x -lt $w; $x += $stepX) {
    # Average a 5x5 neighborhood so we don't hit white gaps between source ASCII glyphs
    $sumB = 0.0
    $sumBlue = 0.0
    $cnt = 0
    for ($dy = -2; $dy -le 2; $dy++) {
      $sy = $y + $dy
      if ($sy -lt 0 -or $sy -ge $h) { continue }
      for ($dx = -2; $dx -le 2; $dx++) {
        $sx = $x + $dx
        if ($sx -lt 0 -or $sx -ge $w) { continue }
        $c = $bmp.GetPixel($sx, $sy)
        if ($c.A -lt 40) { continue }
        $sumB += ($c.R + $c.G + $c.B) / 3.0
        $sumBlue += ($c.B - $c.R)
        $cnt++
      }
    }
    if ($cnt -eq 0) { continue }
    $brightness = $sumB / $cnt
    $blueness = $sumBlue / $cnt
    if ($brightness -lt 242 -and $blueness -gt 6) {
      $intensity = [Math]::Round([Math]::Min(1.0, (245.0 - $brightness) / 110.0), 2)
      if ($intensity -gt 0.06) {
        if ($x -lt $splitX) {
          $nx = [Math]::Round($x / $splitX, 4)
          $ny = [Math]::Round($y / $h, 4)
          $leftPts.Add("[$nx,$ny,$intensity]")
        } else {
          $nx = [Math]::Round(($x - $splitX) / ($w - $splitX), 4)
          $ny = [Math]::Round($y / $h, 4)
          $rightPts.Add("[$nx,$ny,$intensity]")
        }
      }
    }
  }
}

$bmp.Dispose()

$out = @"
// Auto-generated from uploaded Creation of Adam ASCII hands image
// Each point is [normX (0..1), normY (0..1), intensity (0..1)]
export type HandPoint = [number, number, number];

export const LEFT_HAND_POINTS: HandPoint[] = [
  $($leftPts -join ",")
];

export const RIGHT_HAND_POINTS: HandPoint[] = [
  $($rightPts -join ",")
];
"@

$outPath = Join-Path (Get-Location) "src\hands-data.ts"
[System.IO.File]::WriteAllText($outPath, $out)
Write-Output "Wrote $($leftPts.Count) left points and $($rightPts.Count) right points to $outPath"
