$sourceDir = "assets\microgreens"
$targetDir = "assets\herbs"

# Create target directory if it doesn't exist
if (-not (Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force
}

# Define mapping of source files to target files
$fileMapping = @{
    "Adzuki_Red_Bean.PNG" = "adzuki_bean.png"
    "alfaalfa.PNG" = "alfalfa.png"
    "arugula.PNG" = "arugula.png"
    "Asian_micro_mix.PNG" = "asian_micro_mix.png"
    "Basil.PNG" = "basil.png"
    "Beet_bulls_blood.PNG" = "beet_bulls_blood.png"
    "Beet_Red.PNG" = "beet_red.png"
    "buckwheat.PNG" = "buckwheat.png"
    "Dill_Dakota.PNG" = "dill_dakota.png"
    "dunn_pea.PNG" = "dunn_pea.png"
    "Fenugreek.PNG" = "fenugreek.png"
    "Kale_Red_Russian.PNG" = "kale_red_russian.png"
    "Kolhrabi.PNG" = "kohlrabi.png"
    "Komatsuna.PNG" = "komatsuna.png"
    "Lemon_Balm.PNG" = "lemon_balm.png"
    "Lentils.PNG" = "lentils.png"
    "Lupine.PNG" = "lupine.png"
    "Marigold_Beauty.PNG" = "marigold_beauty.png"
    "Melon_Cantaloupe.PNG" = "melon_cantaloupe.png"
    "Mizuna_Green.PNG" = "mizuna_green.png"
    "Mung_Bean.PNG" = "mung_bean.png"
    "Mustard_Red_Giant.PNG" = "mustard_red_giant.png"
    "PopCorn.PNG" = "popcorn.png"
    "Radish_Daikon.PNG" = "radish_daikon.png"
    "Radish_Red_Rambo.PNG" = "radish_red_rambo.png"
    "Red_Amaranth.png" = "red_amaranth.png"
    "Sorrel_Red_Veined.PNG" = "sorrel_red_veined.png"
    "Sunflower_Big.PNG" = "sunflower_big.png"
    "Turnip.PNG" = "turnip.png"
}

# Copy and rename files
foreach ($sourceFile in $fileMapping.Keys) {
    $sourcePath = Join-Path $sourceDir $sourceFile
    $targetPath = Join-Path $targetDir $fileMapping[$sourceFile]
    
    if (Test-Path $sourcePath) {
        Write-Host "Copying $sourcePath to $targetPath"
        Copy-Item -Path $sourcePath -Destination $targetPath -Force
    } else {
        Write-Host "Source file not found: $sourcePath"
    }
}

Write-Host "All files have been copied and renamed."
