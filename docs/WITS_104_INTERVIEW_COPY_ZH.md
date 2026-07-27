# WITS / 104 / Interview Copy

## WITS

### 專案名稱

TRACE Hybrid AI Runtime｜本機 LLM 與 VPS Brain

### 專案描述（150–220 字）

TRACE Hybrid AI Runtime 是我規劃並維運的混合式 AI 執行環境，將 owner-operated Linux 主機上的 CPU 本機模型、VPS Brain／Control Plane、雲端模型路由、健康檢查與人工核准流程分層整合。現行證據已驗證本機 qwen、遠端 TaiwanLLM、指定 provider 路由及區塊鏈節點共存；OpenClaw 傳輸與預設 fallback 仍為降級狀態，公開說明保留完整限制。

### 實作方式（250–400 字）

我將系統拆成 Owner Console、本機 AI 節點、遠端 Brain／Control Plane、雲端 provider 與獨立 blockchain validator。本機 Linux 主機以 Ollama 提供 qwen3:4b 私有 CPU inference；遠端以 llama.cpp 服務 TaiwanLLM 7B，並運行 LangGraph、provider registry 與 gateway。驗證時分別測試模型清單、中文生成、指定 provider、fallback 與 chain continuity；Google route 成功，預設路由遇到 provider 額度錯誤後未完成 fallback，因此標記 degraded。模型推論期間區塊仍前進，證明隔離程序可短時間共存，但不作長期壓測或零中斷主張。採 owner-led、AI-assisted；我負責需求、安全邊界、驗證、整合審查與發布判斷。

## 104

### 專案名稱

TRACE Hybrid AI Runtime｜本機 LLM 與多模型路由

### 專案期間

2026/05～迄今

### 專案說明（120–220 字）

規劃混合式 AI runtime，整合 owner-operated Linux 本機模型、VPS Brain／Control Plane、TaiwanLLM、雲端 provider routing、health check 與人工核准。實測本機及遠端中文生成、指定 provider route 與區塊鏈節點共存，並保留 fallback 與 OpenClaw transport 的降級狀態。

### 工作內容（120–220 字）

負責節點角色、需求、安全邊界、模型服務、路由策略、systemd 維運與驗證設計；以 Ollama、llama.cpp、LangGraph 與 provider gateway 建立 local／remote／cloud 分層。分別檢查模型、router、fallback、RPC 與 block continuity，避免用 process active 取代端到端健康證據。

### 作品連結

https://github.com/0xChrisSKR/trace-hybrid-ai-runtime-showcase

## Evidence-backed Skills

- Local LLM Deployment
- Hybrid AI Runtime
- Linux
- Ollama / llama.cpp Model Serving
- AI Provider Routing
- systemd
- Private Network Boundary
- VPS Operations
- Health Checks / Degraded Modes
- Blockchain Node Operations

不列為現行能力：GPU Inference、健康的自動 fallback、健康的 OpenClaw end-to-end local route、VPS Brain 上的 Nginx／Docker runtime、目前 Mac runtime。

## 30 秒面試說明

TRACE Hybrid AI Runtime 是我把本機模型、VPS Brain 和雲端 provider 做成分層系統的實作。本機節點跑 CPU qwen，遠端節點跑 TaiwanLLM、LangGraph routing 和 gateway，另外保留人工核准與 evidence boundary。我不是只看服務有沒有 active，而是分開測模型、指定 provider、fallback 和 blockchain continuity。目前指定 provider 與兩個本機模型可用，但 OpenClaw transport 和預設 fallback 仍需要修。

## 3 分鐘面試說明

這個專案要解決的不是「裝一個模型」，而是如何讓 owner 在本機、VPS 與雲端模型之間有清楚的控制與失敗邊界。我把架構分成 Owner Console、I9 local AI node、VPS Brain／Control Plane、cloud providers，以及完全獨立的 blockchain validator。Owner Console 負責設定、審查與核准；本機節點提供私有 CPU inference；遠端 Brain 負責 application、orchestration、provider registry 和 gateway。

本機端以 Ollama 跑 qwen3:4b Q4_K_M，遠端以 llama.cpp 跑 TaiwanLLM 7B，兩邊都重新驗證中文生成。Provider routing 也不是只看設定檔：我用指定 Google provider 的 request 驗證實際模型回應，接著用預設路由測失敗情境，發現 xAI 額度錯誤後 fallback 沒有接手。因此我只說 explicit routing 已驗證，不說 automatic fallback healthy。

I9 同時也是 private experimental chain 的 validator，所以我另外確認程序、權限與 RPC 邊界，並在模型推論時觀察區塊仍持續前進；最近 100 個 header 也沒有 gap 或 parent mismatch。不過這只是 bounded test，不是長時間壓測。現在最重要的修復是 default fallback、I5 Gateway/tunnel，以及把會洩漏 private endpoint 的 status response 換成 allowlisted public schema。這套工作的價值在於我能把 runtime、provider、security、verification 和 current failure 放在同一個可管理系統裡，而不是把所有 active process 都當成健康。
