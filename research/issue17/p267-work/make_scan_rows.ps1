param([int]$Scan)
Add-Type -AssemblyName System.Drawing
$path = "muzej/research/issue17/p267-work/s$($Scan.ToString('00')).jpg"
$src = [System.Drawing.Image]::FromFile((Resolve-Path $path))
$w=$src.Width; $h=$src.Height
function Crop($name,$x,$y,$cw,$ch){
  $cw=[Math]::Min($cw,$w-$x); $ch=[Math]::Min($ch,$h-$y)
  if($cw -le 0 -or $ch -le 0){return}
  $bmp=New-Object System.Drawing.Bitmap($cw,$ch)
  $g=[System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($src,(New-Object System.Drawing.Rectangle(0,0,$cw,$ch)),(New-Object System.Drawing.Rectangle($x,$y,$cw,$ch)),[System.Drawing.GraphicsUnit]::Pixel)
  $out="muzej/research/issue17/p267-work/s$($Scan.ToString('00'))_$name"
  $bmp.Save($out,[System.Drawing.Imaging.ImageFormat]::Jpeg)
  $g.Dispose(); $bmp.Dispose()
}
$mid=[int]($w/2)
$y0=140; $bandH=170
for($i=0;$i -lt 8;$i++){ $y=$y0+$i*$bandH; Crop ("L_r$($i+1).jpg") 0 $y $mid $bandH }
for($i=0;$i -lt 8;$i++){ $y=$y0+$i*$bandH; Crop ("R_r$($i+1).jpg") $mid $y ($w-$mid) $bandH }
Crop 'dates_top.jpg' 0 140 300 700
Crop 'dates_bot.jpg' 0 800 300 700
$src.Dispose()
Write-Output "ok $Scan $w x $h"