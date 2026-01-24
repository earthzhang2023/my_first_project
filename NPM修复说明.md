# NPM命令找不到 - 修复指南

## 问题诊断
根据检查，您的系统中找不到npm命令。这通常意味着Node.js没有安装或未正确配置PATH环境变量。

## 解决方案

### 方案1：安装Node.js（推荐）

1. **下载Node.js**
   - 访问：https://nodejs.org/
   - 下载LTS版本（长期支持版，推荐）

2. **安装Node.js**
   - 运行下载的安装程序
   - **重要**：安装时确保勾选 "Add to PATH" 选项
   - 按照安装向导完成安装

3. **验证安装**
   - 关闭当前终端/IDE
   - 重新打开终端/IDE
   - 运行以下命令验证：
     ```bash
     node --version
     npm --version
     ```

### 方案2：如果已安装但PATH未配置

如果Node.js已安装但npm命令仍不可用，请按以下步骤添加PATH：

#### Windows 10/11 手动配置PATH：

1. 按 `Win + R`，输入 `sysdm.cpl`，回车
2. 点击"高级"选项卡
3. 点击"环境变量"按钮
4. 在"系统变量"中找到 `Path` 变量
5. 点击"编辑"
6. 点击"新建"，添加以下路径（根据实际安装位置选择）：
   ```
   C:\Program Files\nodejs
   ```
   或
   ```
   C:\Program Files (x86)\nodejs
   ```
   或
   ```
   %APPDATA%\npm
   ```
7. 点击"确定"保存所有更改
8. **重启IDE或重新打开终端**

### 方案3：使用脚本自动修复

运行项目中的 `fix-npm.ps1` 脚本：
```powershell
powershell -ExecutionPolicy Bypass -File fix-npm.ps1
```

## 快速检查命令

在PowerShell中运行以下命令检查：

```powershell
# 检查node是否安装
where.exe node

# 检查npm是否安装
where.exe npm

# 检查PATH环境变量
$env:PATH -split ';' | Select-String -Pattern 'node'
```

## 常见安装路径

Node.js通常安装在以下位置之一：
- `C:\Program Files\nodejs`
- `C:\Program Files (x86)\nodejs`
- `%LOCALAPPDATA%\Programs\nodejs` (用户安装)
- `%APPDATA%\npm` (npm全局包路径)

## 注意事项

- 安装Node.js后，必须**重启终端或IDE**才能识别新的PATH设置
- 如果使用管理员权限安装，可能需要管理员权限运行终端
- 建议使用LTS版本，更稳定
