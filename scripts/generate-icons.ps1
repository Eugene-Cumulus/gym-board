Add-Type -AssemblyName System.Drawing

$outDir = Join-Path $PSScriptRoot "..\icons"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function New-GymBoardIcon {
    param(
        [int]$Size,
        [string]$OutputPath
    )

    $bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    # Pure Black OLED background
    $g.Clear([System.Drawing.Color]::FromArgb(255, 0, 0, 0))

    # Subtle LED dot grid pattern
    $dotBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(22, 255, 255, 255))
    $step = [Math]::Max(8, [int]($Size / 24))
    $dotR = [Math]::Max(1, [int]($Size / 160))
    for ($y = $step; $y -lt $Size; $y += $step) {
        for ($x = $step; $x -lt $Size; $x += $step) {
            $g.FillEllipse($dotBrush, $x, $y, $dotR, $dotR)
        }
    }

    # Outer dark rounded frame + neon green bezel
    $pad = [float]($Size * 0.08)
    $frameSize = [float]($Size - 2 * $pad)
    $penWidth = [Math]::Max(3.0, [float]($Size * 0.028))

    # Glow stroke
    $glowPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(55, 57, 255, 20), ($penWidth * 2.4))
    $g.DrawEllipse($glowPen, $pad, $pad, $frameSize, $frameSize)

    # Dark base ring
    $baseRingPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 28, 34, 42), $penWidth)
    $g.DrawEllipse($baseRingPen, $pad, $pad, $frameSize, $frameSize)

    # Neon green active timer arc (270 degrees)
    $neonGreen = [System.Drawing.Color]::FromArgb(255, 57, 255, 20)
    $arcPen = New-Object System.Drawing.Pen($neonGreen, $penWidth)
    $arcPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $arcPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    $g.DrawArc($arcPen, $pad, $pad, $frameSize, $frameSize, -90, 265)

    # Digital Timer Digits "01:30" centered
    $fontSize = [float]($Size * 0.215)
    $font = New-Object System.Drawing.Font("Consolas", $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $textRect = New-Object System.Drawing.RectangleF(0, ($Size * 0.24), $Size, ($Size * 0.34))
    $textGlowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(70, 57, 255, 20))
    $g.DrawString("01:30", $font, $textGlowBrush, ($textRect.X + $Size/2), ($textRect.Y + $textRect.Height/2 + $Size*0.008), $sf)

    $textBrush = New-Object System.Drawing.SolidBrush($neonGreen)
    $g.DrawString("01:30", $font, $textBrush, ($Size / 2), ($Size * 0.43), $sf)

    # Amber Signboard Pill & Barbell Accent at Bottom
    $amber = [System.Drawing.Color]::FromArgb(255, 255, 176, 0)
    $amberBrush = New-Object System.Drawing.SolidBrush($amber)
    $amberDimBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(38, 255, 176, 0))
    $amberPen = New-Object System.Drawing.Pen($amber, [Math]::Max(2.0, [float]($Size * 0.012)))

    $barW = [float]($Size * 0.50)
    $barH = [float]($Size * 0.145)
    $barX = [float](($Size - $barW) / 2)
    $barY = [float]($Size * 0.60)
    $g.FillRectangle($amberDimBrush, $barX, $barY, $barW, $barH)
    $g.DrawRectangle($amberPen, $barX, $barY, $barW, $barH)

    # Label inside signboard strip: "GYM BOARD"
    $subFont = New-Object System.Drawing.Font("Consolas", [float]($Size * 0.072), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $g.DrawString("GYM BOARD", $subFont, $amberBrush, ($Size / 2), ($barY + $barH / 2 + 1), $sf)

    # Tiny AWAKE dot at top center
    $dotSize = [float]($Size * 0.048)
    $g.FillEllipse($textBrush, (($Size - $dotSize) / 2), ($Size * 0.19), $dotSize, $dotSize)

    $bmp.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)

    $dotBrush.Dispose()
    $glowPen.Dispose()
    $baseRingPen.Dispose()
    $arcPen.Dispose()
    $font.Dispose()
    $subFont.Dispose()
    $sf.Dispose()
    $textGlowBrush.Dispose()
    $textBrush.Dispose()
    $amberBrush.Dispose()
    $amberDimBrush.Dispose()
    $amberPen.Dispose()
    $g.Dispose()
    $bmp.Dispose()
}

New-GymBoardIcon -Size 512 -OutputPath (Join-Path $outDir "icon-512.png")
New-GymBoardIcon -Size 192 -OutputPath (Join-Path $outDir "icon-192.png")
New-GymBoardIcon -Size 180 -OutputPath (Join-Path $outDir "apple-touch-icon.png")

Get-ChildItem $outDir | Select-Object Name, Length
