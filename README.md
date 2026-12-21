# 農業用水管理系統

## 完整程式 clone 與 Windows 更新程式

此儲存庫同時保存網站程式（docs/public/server/src）與完整 Windows 更新工具（desktop）。GitHub Pages 維持使用 docs；desktop 包含本機排程、手動 BAT、資料同步、Python 發布流程、測試及接手文件，不需要 Apps Script。

```powershell
git clone https://github.com/wushinhuei/groundwater-well-management.git
cd groundwater-well-management\desktop
.\Setup.cmd
.\Configure-Local.cmd
```

依序閱讀 [桌面版 README](desktop/README.md)、[檔案清冊](desktop/檔案清冊.md)、[接手 AGENTS](desktop/AGENTS.md)。水利署登入、Google 服務帳號及 GitHub gh 登入必須在新 PC 自行設定。clone 不會帶走密碼、金鑰、登入 cookie 或私人原始資料。

目前正式資料由 `D:\地下水井管理系統` 讀取，井籍及抽水主檔先同步 Google Drive，再由 PC 從 Drive 產製 GitHub 網站資料。詳見 desktop/README.md；原始文件及憑證不納入公開 Git。PDF／電費整批備份尚未實作。

舊 automation/apps-script 為歷史程式，不是 desktop 的必要相依；切換正式排程時須停用既有舊觸發器，避免同時寫入。實站登入、排程與發布尚待驗收，不能以 clone 或單元測試成功代表全部完成。


雲端網頁版地下水井管理系統第一版。系統提供公開查詢、GIS 井點圖台、井籍明細、現場照片顯示，以及管理端井籍維護流程。

## 功能

- 公開查詢：依行政區、工作站別、狀態篩選井籍。
- GIS 圖台：顯示井點位置，點選井點可查看井籍摘要。
- 井籍明細：顯示地址、座標系統、井深、管徑、水權資料、完工日期等欄位。
- 現場照片：公開明細右側顯示現場照片。
- 水權狀：可由井籍卡片開啟水權狀 PDF。
- 歷史抽水紀錄：在井籍明細查看臺中及苗栗水權的歷年每月抽水量，並區分未填報與填報值 0。
- 後台管理：管理人員可登入新增、編輯、停用井籍並上傳附件。

## 本機啟動

```powershell
npm start
```

或使用 Codex 內建 Node.js：

```powershell
& "C:\Users\a0802\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" server.js
```

啟動後開啟：

```text
http://localhost:4173/
```

## 後台登入

預設帳號密碼僅供本機測試：

```text
帳號：admin
密碼：admin123
```

正式環境請改用環境變數設定：

```text
ADMIN_USER
ADMIN_PASSWORD
```

## 測試

```powershell
npm test
```

## 資料安全

正式井籍資料、現場照片、水權狀 PDF、整理輸出檔，以及含內網路徑的匯入工具，預設不放入 GitHub。這些資料應存放在內部伺服器、資料庫或受控物件儲存空間。


## 地下水與地面水整合入口

GitHub Pages 首頁 `docs/index.html` 可切換地下水與地面水。地下水頁面 `docs/groundwater.html` 沿用既有 `docs/data` 同步資料；地面水首頁包含 41 筆水權、41 筆定位及歷史引水紀錄，水權狀位於 `docs/surface-water/pdf`。

115/12/17 已逐筆核對地面水期限：17 筆與現有掃描檔一致，24 筆使用較新目錄期限但新版證件待補或號碼待確認；石壁坑圳掃描號碼 30116579 與目錄 10116579 不同，保留掃描號碼。依當日採用期限有 7 筆即將到期。

匯出工具保留整合首頁，原地下水模板輸出至 `groundwater.html`。經資料擁有者明確授權，原始 Excel、Word、電費資料、水權狀與核對資料一併收錄於完整專案 Release 壓縮包。登入憑證、密碼、session 及本機私密設定不包含在內。


## 完整專案資料下載

完整包包含可直接開啟的 `本機網頁/index.htm`、網頁附件、地下水與地面水原始文件、核對資料及本次網站程式快照。地圖底圖仍需連網。

[完整專案 Release](https://github.com/wushinhuei/groundwater-well-management/releases/tag/full-project-20261221)（發布完成後可下載）。檔案清冊見 `project-archive/manifest.json`；壓縮包內亦附 SHA-256 清冊。原始文件保留原貌，核對後的網頁期限與原始舊表可能不同，請參考核對報告。


2026-12-21 補入詹厝園圳（30121792）定位：WGS84 / EPSG:4326 東經 120.6980、北緯 24.1009（依使用者最新指定）。完整專案 Release 已同步納入詹厝園圳與大突寮圳的最新 WGS84 座標。

2026-12-21 修正大突寮圳（30121791）定位：WGS84 / EPSG:4326 東經 120.6968、北緯 24.1107，依使用者提供截圖。

2026-12-21 大里圳涼益圳支線、五張犁圳（30122439）及大里圳阿嘧哩圳、涼傘樹圳支線（30121790）共用 TWD97 / EPSG:3826 座標 X=219451.41、Y=2669420.28。完整包已同步納入本次共用座標。

2026-12-21 已補齊並逐頁核對上述兩筆大里圳新版水權狀，期限均為 114/03/01～119/02/28。發狀日期分別為 114/06/11、114/04/07；每月核定引水量及灌溉面積與既有資料一致。舊核對報告保留歷史狀態，目前尚有 22 筆新版證件待補或號碼待確認。完整包已同步納入兩份新版水權狀及核對資料。

2026-12-21 補入后里圳示範發電廠（10112203）TWD97 / EPSG:3826 座標 X=221758.51、Y=2690975.30，41 筆水權均已有定位。本次座標尚未納入完整包快照。
