param(
  [Parameter(Mandatory=$true)][string]$Path,
  [string]$Out = "ocr.json"
)

Add-Type -AssemblyName System.Runtime.WindowsRuntime

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
})[0]

function Await($WinRtTask, $ResultType) {
  $asTask = $asTaskGeneric.MakeGenericMethod($ResultType)
  $netTask = $asTask.Invoke($null, @($WinRtTask))
  $netTask.Wait(-1) | Out-Null
  $netTask.Result
}

[Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapDecoder, Windows.Storage, ContentType = WindowsRuntime] | Out-Null
[Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime] | Out-Null

$full = (Resolve-Path $Path).Path
$file = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($full)) ([Windows.Storage.StorageFile])
$stream = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
$decoder = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
$bitmap = Await ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])

$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
if (-not $engine) { Write-Error "No OCR engine available"; exit 1 }

$result = Await ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])

$lines = @()
foreach ($line in $result.Lines) {
  $words = @()
  foreach ($w in $line.Words) {
    $words += [pscustomobject]@{
      text = $w.Text
      x = [math]::Round($w.BoundingRect.X, 1)
      y = [math]::Round($w.BoundingRect.Y, 1)
      w = [math]::Round($w.BoundingRect.Width, 1)
      h = [math]::Round($w.BoundingRect.Height, 1)
    }
  }
  $first = $words[0]
  $last = $words[-1]
  $lines += [pscustomobject]@{
    text = ($words | ForEach-Object { $_.text }) -join ' '
    x = $first.x
    y = $first.y
    x2 = [math]::Round($last.x + $last.w, 1)
    y2 = [math]::Round(($words | ForEach-Object { $_.y + $_.h } | Measure-Object -Maximum).Maximum, 1)
    words = $words
  }
}

$payload = [pscustomobject]@{ image = $full; width = $bitmap.PixelWidth; height = $bitmap.PixelHeight; lines = $lines }
$payload | ConvertTo-Json -Depth 6 | Set-Content -Path $Out -Encoding utf8
Write-Output ("lines: " + $lines.Count + " -> " + $Out)
