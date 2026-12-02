Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile((Resolve-Path 'muzej/research/issue17/p267-work/s24.jpg'))
$w=$src.Width; $h=$src.Height
function Crop($name,$x,$y,$cw,$ch){
  $cw=[Math]::Min($cw,$w-$x); $ch=[Math]::Min($ch,$h-$y)
  $bmp=New-Object System.Drawing.Bitmap($cw,$ch)
  $g=[System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($src,(New-Object System.Drawing.Rectangle(0,0,$cw,$ch)),(New-Object System.Drawing.Rectangle($x,$y,$cw,$ch)),[System.Drawing.GraphicsUnit]::Pixel)
  $out="muzej/research/issue17/p267-work/$name"
  $bmp.Save($out,[System.Drawing.Imaging.ImageFormat]::Jpeg)
  $g.Dispose(); $bmp.Dispose()
  Write-Output "$name $cw x $ch"
}
Crop 'dates.jpg' 0 0 260 $h
Crop 'left.jpg' 0 0 ([int]($w/2)) $h
Crop 'right.jpg' ([int]($w/2)) 0 ($w-[int]($w/2)) $h
Crop 'stripA.jpg' 0 0 $w 520
Crop 'stripB.jpg' 0 450 $w 520
Crop 'stripC.jpg' 0 900 $w ($h-900)
Crop 'top.jpg' 0 0 $w 350
$src.Dispose()