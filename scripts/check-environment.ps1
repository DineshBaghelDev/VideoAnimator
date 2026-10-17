$ErrorActionPreference = "SilentlyContinue"

function Test-Tool($Name, $Args) {
  $command = Get-Command $Name
  if ($null -eq $command) {
    Write-Output ("[missing] " + $Name)
    return
  }

  $version = & $Name @Args 2>$null | Select-Object -First 1
  Write-Output ("[ok]      " + $Name + " " + $version)
}

Write-Output "VideoAnimator environment"
Write-Output "-------------------------"
Test-Tool "node" @("--version")
Test-Tool "npm" @("--version")
Test-Tool "git" @("--version")
Test-Tool "ffmpeg" @("-version")
Test-Tool "python" @("--version")
Test-Tool "uv" @("--version")
Test-Tool "blender" @("--version")
Test-Tool "kdenlive" @("--version")

Write-Output ""
Write-Output "GPU check"
Write-Output "---------"
if (Get-Command nvidia-smi) {
  nvidia-smi --query-gpu=name,memory.total --format=csv,noheader
} else {
  Write-Output "[info]    nvidia-smi not found; CPU/AMD/Intel setup may still work with supported backends."
}
