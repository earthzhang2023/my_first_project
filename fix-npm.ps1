# NPM修复脚本
# 此脚本用于诊断和修复npm命令找不到的问题

Write-Host "正在检查Node.js和npm的安装状态..." -ForegroundColor Cyan

# 检查常见安装位置
$commonPaths = @(
    "$env:ProgramFiles\nodejs",
    "${env:ProgramFiles(x86)}\nodejs",
    "$env:LOCALAPPDATA\Programs\nodejs",
    "$env:APPDATA\npm"
)

$nodeFound = $false
$npmPath = $null

# 检查PATH环境变量中的node
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCommand) {
    try {
        $nodeVersion = node --version 2>$null
        if ($nodeVersion) {
            Write-Host "✓ 找到Node.js: $nodeVersion" -ForegroundColor Green
            $nodeFound = $true
        }
    } catch {
        Write-Host "✗ 在PATH中找不到node命令" -ForegroundColor Yellow
    }
} else {
    Write-Host "✗ 在PATH中找不到node命令" -ForegroundColor Yellow
}

# 检查常见安装路径
foreach ($path in $commonPaths) {
    if (Test-Path $path) {
        $npmExe = Join-Path $path "npm.cmd"
        if (Test-Path $npmExe) {
            Write-Host "✓ 在以下路径找到npm: $path" -ForegroundColor Green
            $npmPath = $path
            $nodeFound = $true
            break
        }
    }
}

if (-not $nodeFound) {
    Write-Host "`n未找到Node.js安装！" -ForegroundColor Red
    Write-Host "请按照以下步骤安装Node.js:" -ForegroundColor Yellow
    Write-Host "1. 访问 https://nodejs.org/" -ForegroundColor White
    Write-Host "2. 下载并安装LTS版本（推荐）" -ForegroundColor White
    Write-Host "3. 安装时确保勾选 'Add to PATH' 选项" -ForegroundColor White
    Write-Host "4. 安装完成后，重新打开终端或重启IDE" -ForegroundColor White
    
    # 尝试打开Node.js下载页面
    $response = Read-Host "`n是否要打开Node.js下载页面？(Y/N)"
    if ($response -eq 'Y' -or $response -eq 'y') {
        Start-Process "https://nodejs.org/"
    }
    exit 1
}

# 如果找到npm但不在PATH中
if ($npmPath -and -not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "`n检测到npm已安装，但不在PATH环境变量中" -ForegroundColor Yellow
    Write-Host "npm路径: $npmPath" -ForegroundColor White
    
    $addToPath = Read-Host "是否要将此路径添加到当前会话的PATH？(Y/N)"
    if ($addToPath -eq 'Y' -or $addToPath -eq 'y') {
        $env:PATH = "$npmPath;$env:PATH"
        Write-Host "已临时添加到PATH（仅当前会话有效）" -ForegroundColor Green
        
        # 测试npm
        try {
            $npmVersion = npm --version
            Write-Host "✓ npm现在可用，版本: $npmVersion" -ForegroundColor Green
        } catch {
            Write-Host "✗ npm仍然不可用" -ForegroundColor Red
        }
    }
    
    Write-Host "`n要永久修复，请执行以下操作之一:" -ForegroundColor Yellow
    Write-Host "1. 重新安装Node.js并确保勾选 'Add to PATH'" -ForegroundColor White
    Write-Host "2. 手动将 $npmPath 添加到系统PATH环境变量" -ForegroundColor White
    Write-Host "   - 打开系统环境变量设置" -ForegroundColor White
    Write-Host "   - 编辑Path变量，添加上述路径" -ForegroundColor White
}

# 如果一切正常
$npmCommand = Get-Command npm -ErrorAction SilentlyContinue
if ($npmCommand) {
    $npmVersion = npm --version 2>$null
    if ($npmVersion) {
        $nodeVersion = node --version 2>$null
        Write-Host "`n✓ npm工作正常！" -ForegroundColor Green
        if ($nodeVersion) {
            Write-Host "Node.js版本: $nodeVersion" -ForegroundColor White
        }
        Write-Host "npm版本: $npmVersion" -ForegroundColor White
    } else {
        Write-Host "✗ npm命令有问题" -ForegroundColor Red
    }
}

Write-Host "`n诊断完成！" -ForegroundColor Cyan
