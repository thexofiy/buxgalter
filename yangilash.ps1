# Yangiliklarni rasmiy manbalardan oladi: lex.uz (qonunchilik) va cbu.uz (valyuta kursi).
# Windows PowerShell 5.1 va PowerShell 7 (GitHub) da ishlaydi. Fayl ataylab faqat ASCII belgilarda yozilgan.
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$data = Join-Path $PSScriptRoot 'data'
$arxiv = Join-Path $data 'yangiliklar.json'
$jsFayl = Join-Path $data 'yangiliklar.js'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$ua = 'Mozilla/5.0 (compatible; BuxgalterSayt/1.0)'
$inv = [Globalization.CultureInfo]::InvariantCulture

# Bo'limlar. Tartib muhim: birinchi mos kelgani olinadi. "." - o' va g' dagi belgi o'rniga.
$bolimlar = @(
    @('Buxgalteriya', 'buxgalter|moliyaviy hisobot|MHMS|BHMS|budjet hisobi|auditor|hisob siyosati|schyotlar rejasi|hisobvaraqlar rejasi'),
    @('Soliq', 'soliq|aksiz'),
    @('Bojxona', 'bojxona'),
    @('Ish haqi va pensiya', '\bish haqi|mehnatga haq|pensiya|bazaviy hisoblash|nafaqa|mehnat shartnoma|mehnat daftar'),
    @('Bank va valyuta', 'valyuta|bank karta|naqd pul|to.lov tizim|hisob-kitob'),
    @('Tadbirkorlik', 'tadbirkor|yakka tartibdagi|mas.uliyati cheklangan'),
    @('Budjet', 'davlat budjeti')
)

function Get-Fayl($url) {
    $tmp = [IO.Path]::GetTempFileName()
    for ($i = 1; ; $i++) {
        try {
            Invoke-WebRequest -Uri $url -OutFile $tmp -UseBasicParsing -UserAgent $ua -TimeoutSec 60
            return $tmp
        } catch {
            if ($i -ge 3) { throw }
            Start-Sleep -Seconds (10 * $i)
        }
    }
}

# Avvalgi arxivni o'qish
$hammasi = @{}
$kurslar = @()
$eskiVaqt = $null
if (Test-Path $arxiv) {
    $eski = [IO.File]::ReadAllText($arxiv, [Text.Encoding]::UTF8) | ConvertFrom-Json
    foreach ($y in $eski.yangiliklar) { if ($y) { $hammasi[$y.havola] = $y } }
    $kurslar = @($eski.kurslar | Where-Object { $_ })
    $eskiVaqt = $eski.tekshirilgan
}

$xatolar = @()
$qoshildi = 0

# 1) lex.uz rasmiy RSS
try {
    $tmp = Get-Fayl 'https://lex.uz/uz/rss'
    $xml = New-Object System.Xml.XmlDocument
    $xml.Load($tmp)
    $items = @($xml.SelectNodes('/rss/channel/item'))
    if ($items.Count -eq 0) { throw 'RSS bo''sh qaytdi' }
    foreach ($it in $items) {
        $sarlavha = $it.SelectSingleNode('title').InnerText.Trim()
        $tavsif = $it.SelectSingleNode('description').InnerText.Trim()
        $link = $it.SelectSingleNode('link').InnerText.Trim()
        if ($link -notmatch '^/(uz/)?docs/-?\d+$') { continue }

        $bolim = $null
        foreach ($b in $bolimlar) { if ($sarlavha -match $b[1]) { $bolim = $b[0]; break } }
        if (-not $bolim -and $tavsif -match 'soliq qo') { $bolim = 'Soliq' }
        if (-not $bolim -and $tavsif -match 'Bojxona qo') { $bolim = 'Bojxona' }
        if (-not $bolim) { continue }

        $havola = 'https://lex.uz' + $link
        $sana = [DateTimeOffset]::Parse($it.SelectSingleNode('pubDate').InnerText, $inv).ToString('yyyy-MM-dd', $inv)
        $kuchga = ''
        if ($tavsif -match 'Kuchga kirish sanasi\s+(\d{2}\.\d{2}\.\d{4})') { $kuchga = $Matches[1] }
        $organ = ($tavsif -split ' \S{3}\. ')[0]
        if ($organ.Length -gt 200) { $organ = $organ.Substring(0, 200) }

        if (-not $hammasi.ContainsKey($havola)) { $qoshildi++ }
        $hammasi[$havola] = [pscustomobject]@{
            sarlavha = $sarlavha; havola = $havola; sana = $sana; kuchga = $kuchga
            organ = $organ; bolim = $bolim; manba = 'lex.uz'
        }
    }
} catch {
    $xatolar += "lex.uz: $($_.Exception.Message)"
}

# 2) Markaziy bank valyuta kurslari
try {
    $tmp = Get-Fayl 'https://cbu.uz/uz/arkhiv-kursov-valyut/json/'
    $javob = [IO.File]::ReadAllText($tmp, [Text.Encoding]::UTF8) | ConvertFrom-Json
    $yangi = @(foreach ($k in $javob) {
        if (@('USD', 'EUR', 'RUB') -contains $k.Ccy) {
            [pscustomobject]@{ kod = $k.Ccy; kurs = $k.Rate; farq = $k.Diff; sana = $k.Date }
        }
    })
    if ($yangi.Count -eq 0) { throw 'kurslar topilmadi' }
    $kurslar = $yangi
} catch {
    $xatolar += "cbu.uz: $($_.Exception.Message)"
}

# Saqlash (eng yangisi tepada, ko'pi bilan 1000 ta)
$royxat = @($hammasi.Values | Sort-Object -Property @{Expression = 'sana'; Descending = $true}, @{Expression = 'havola'; Descending = $true} | Select-Object -First 1000)
$lexOk = -not ($xatolar | Where-Object { $_ -like 'lex.uz*' })
$vaqt = if ($lexOk) { [DateTime]::UtcNow.ToString('yyyy-MM-ddTHH:mm:ssZ', $inv) } else { $eskiVaqt }

$natija = [pscustomobject]@{ tekshirilgan = $vaqt; kurslar = @($kurslar); yangiliklar = @($royxat) }
$json = ConvertTo-Json -InputObject $natija -Depth 5
[IO.File]::WriteAllText($arxiv, $json, $utf8)
[IO.File]::WriteAllText($jsFayl, "window.MALUMOT = $json;`n", $utf8)

Write-Output "Jami: $($royxat.Count) ta yangilik, shundan yangi: $qoshildi"
if ($xatolar.Count -gt 0) {
    $xatolar | ForEach-Object { Write-Output "XATO - $_" }
    exit 1
}
