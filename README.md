# LWC Debug Tool

Salesforce LWC（Lightning Web Components）の動作確認・デバッグを効率化するための開発支援ツールです。

動的コンポーネント実行・Modalテスト・LMS（Lightning Message Service）検証を、UIベースで簡単に行えます。

---

## ✨ Features

* 🔧 **ConfigベースでLWCを動的実行**
* 🪟 **LightningModalの呼び出し & 戻り値確認**
* 📡 **LMSのPublish / SubscribeをUIで操作**
* 🧪 **PayloadをJSONで自由に編集・検証**
* 🧾 **リアルタイムログ表示**
* 🚨 **Error Boundaryによるエラー捕捉**

---

## 🧩 Architecture

```
config.js
   ↓
lwcDebugTool（UI制御）
   ↓
lwcDebugToolBoundary（実行・LMS・エラーハンドリング）
```

---

## 🚀 Getting Started

### 1. コンポーネントをデプロイ

本リポジトリをSalesforce orgにデプロイしてください。

### 2. App Builderで配置

`lwcDebugTool` を Lightning App Page に配置します。

### 3. 設定を指定

プロパティに以下を設定：

* **Config Name**：使用する設定名（例：`config1`）
* **Default Open Section Name**：初期表示するセクション名

---

## ⚙️ Configuration

`config.js` に検証したいコンポーネントを定義します。

```js
import { createComponentDef } from './utils.js';
import SAMPLEMESSAGECHANNEL from '@salesforce/messageChannel/SampleMessageChannel__c';
import MyModal from 'c/myModal';
import MyComponent from 'c/myComponent';

export default {
  config1: [
    createComponentDef(
      { MyModal },
      {
        argument: '{ "size": "medium" }'
      }
    ),
    createComponentDef(
      { MyComponent },
      {
        channels: [
          {
            channel: { SAMPLEMESSAGECHANNEL },
            payload: '{ "recordId": null }'
          }
        ]
      }
    )
  ]
};
```

---

## 🪟 Modal Testing

* 「open」ボタンでModalを起動
* argumentをJSONで指定可能
* 戻り値はpayloadとして表示

---

## 📡 LMS Testing

* PayloadをJSONで編集
* 「publish」ボタンで送信
* Subscribe結果はログとして表示

---

## ⚠️ Notes

* JSON入力は正しい形式で記述してください
* 無効なJSONはエラーとしてログに出力されます
* 動的コンポーネントは `lightning__dynamicComponent` が必要です

---

## 💡 Use Cases

* 新規LWCの単体動作確認
* Modalの入出力テスト
* LMSの通信検証
* UIなしコンポーネントの動作確認

---

## 🛠 Future Improvements (Optional)

* JSON Schema Validation対応
* Propsの動的バインディング
* ログの永続化
* UI改善（Diff表示など）

---

## 📄 License

MIT

---

## 🙌 Author

Built for practical development workflows in Salesforce projects.
