window.fangcunCases = [
  {
    "id": "hotel-suite",
    "title": "样例酒店 · 餐区家具报价",
    "customer": "演示客户 A",
    "deadline": "演示交付日",
    "customer_messages": [
      "餐区需要两把浅灰橡木餐椅和一张直径 1 米的圆桌，请分项报价。"
    ],
    "items": [
      {
        "id": "demo-chair-01",
        "name": "橡木餐椅",
        "sku": "DEMO-CHAIR-01",
        "spec": "480×530×820 mm",
        "quantity": 2,
        "unit_count": 2,
        "unit": "把",
        "unit_price": 380,
        "status": "matched",
        "status_label": "规格与价格已人工确认",
        "confidence": 100,
        "evidence": "合成产品目录 · DEMO-CHAIR-01",
        "candidates": [],
        "pricing_method": "按件",
        "calculation": "2 把 × ¥380",
        "pricing_review_required": false
      },
      {
        "id": "demo-table-01",
        "name": "圆形餐桌",
        "sku": "DEMO-TABLE-01",
        "spec": "直径 1000 mm",
        "quantity": 1,
        "unit_count": 1,
        "unit": "张",
        "unit_price": 1180,
        "status": "matched",
        "status_label": "规格与价格已人工确认",
        "confidence": 100,
        "evidence": "合成产品目录 · DEMO-TABLE-01",
        "candidates": [],
        "pricing_method": "按件",
        "calculation": "1 张 × ¥1180",
        "pricing_review_required": false
      }
    ],
    "total": 1940.0,
    "version": "FC-DEMO-A-V1",
    "requestPath": "./assets/requests/hotel-suite.txt",
    "exportPath": "./assets/worksheets/hotel-suite.xlsx"
  },
  {
    "id": "studio-lighting",
    "title": "样例工作室 · 照明报价",
    "customer": "演示客户 B",
    "deadline": "演示交付日",
    "customer_messages": [
      "入口墙面需要三盏磨砂玻璃壁灯，尺寸约 180×200 mm。"
    ],
    "items": [
      {
        "id": "demo-lamp-01",
        "name": "壁灯",
        "sku": "DEMO-LAMP-01",
        "spec": "180×200 mm",
        "quantity": 3,
        "unit_count": 3,
        "unit": "盏",
        "unit_price": 260,
        "status": "matched",
        "status_label": "规格与价格已人工确认",
        "confidence": 100,
        "evidence": "合成产品目录 · DEMO-LAMP-01",
        "candidates": [],
        "pricing_method": "按件",
        "calculation": "3 盏 × ¥260",
        "pricing_review_required": false
      }
    ],
    "total": 780.0,
    "version": "FC-DEMO-B-V1",
    "requestPath": "./assets/requests/studio-lighting.txt",
    "exportPath": "./assets/worksheets/studio-lighting.xlsx"
  }
];
