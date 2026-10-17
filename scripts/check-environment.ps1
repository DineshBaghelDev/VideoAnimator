$ErrorActionPreference = "SilentlyContinue"

function Test-Tool($Name) {
  $command = Get-Command $Name
  if ($null -eq $command) {
    Write-Output ("[missing] " + $Name)
    return
  }

  Write-Output ("[ok]      " + $Name + " -> " + $command.Source)
}

Write-Output "VideoAnimator environment"
Write-Output "-------------------------"
Test-Tool "node"
Test-Tool "npm"
Test-Tool "git"
Test-Tool "ffmpeg"
Test-Tool "python"
Test-Tool "uv"

Write-Output ""
Write-Output "GPU check"
Write-Output "---------"
if ($null -ne (Get-Command nvidia-smi)) {
  Write-Output "[ok]      nvidia-smi is available"
} else {
  Write-Output "[info]    nvidia-smi not found; CPU/AMD/Intel setup may still work with supported backends."
}
