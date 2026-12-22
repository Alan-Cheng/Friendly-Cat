# 友善黑貓搜尋與收錄

正式網域為 https://friendlycat.app/ 。GitHub Pages 的副本也指向這個網域的 canonical URL。

| 網址 | 內容與維護位置 |
| --- | --- |
| / | 地圖查詢。src/index.html 提供初始文字、社群預覽及 WebSite JSON-LD。Angular 啟動後由地圖標題與側欄提供活動名稱和指南連結。 |
| /discounts/ | src/discounts/index.html 為靜態折扣指南，不需要定位、JavaScript 或庫存 API。 |

## 更新活動

比對 [7-ELEVEN i珍食](https://www.7-11.com.tw/event/lovefood/index.aspx) 與 [全家地圖趣](https://nevent.family.com.tw/map/)，同步調整指南的摘要、時段表及範例。庫存與結帳價隨門市及效期改變，不寫入靜態頁。

## 發布檢查

1. 執行 `npm run build`，確認 dist/friendly-time 包含 index.html、discounts/index.html、robots.txt 和 sitemap.xml。部署工作流程另指定輸出目錄。
2. 發布後直接開啟兩個網址，確認指南可從側欄進入，回到地圖的連結可用。確認 /discounts/ 回傳指南而非 Angular 首頁。
3. 在 Google Search Console 提交 https://friendlycat.app/sitemap.xml 並檢查兩個網址的索引狀態。追蹤「i珍食地圖」、「全家友善食光」、「友善時光」及折扣時段查詢的曝光與點擊。

只將獨立內容列入 src/sitemap.xml。舊版地圖、門市參數與回到首頁的路徑共用首頁 canonical。
