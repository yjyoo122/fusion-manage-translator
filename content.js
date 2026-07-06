/* Fusion Manage Global Demo Switcher – Content Script
 * Runs in all frames matching https://*.autodeskplm360.net/*
 * Translates UI labels only. Never writes to Fusion Manage.
 * Never calls external translation APIs.
 */

'use strict';

// ─── Glossaries ──────────────────────────────────────────────────────────────

const GLOSSARY_JA = {
  "Dashboard": "ダッシュボード",
  "Workspaces": "ワークスペース",
  "Advanced Tools": "高度なツール",
  "Search": "検索",
  "Search for...": "検索...",
  "Only in this workspace": "このワークスペース内のみ",
  "PLM Roles": "PLMロール",
  "PLM Settings": "PLM設定",
  "Home": "ホーム",
  "PROJECTS": "プロジェクト",
  "Change Orders": "変更指示",
  "Change Order": "変更指示",
  "Default View": "デフォルトビュー",
  "Create new view": "新規ビューを作成",
  "Sort alphabetically A-Z": "アルファベット順 A-Z",
  "Sort alphabetically Z-A": "アルファベット順 Z-A",
  "Compact View": "コンパクト表示",
  "Export as Excel": "Excelとしてエクスポート",
  "Filters": "フィルター",
  "Columns": "列",
  "Attachments": "添付ファイル",
  "Affected Items": "影響対象アイテム",
  "Task Planning": "タスク計画",
  "Schedule": "スケジュール",
  "Approval Workflow": "承認ワークフロー",
  "Workflow Notifications": "ワークフロー通知",
  "References": "参照",
  "Change Log": "変更ログ",
  "More +": "その他 +",
  "Save": "保存",
  "Cancel": "キャンセル",
  "Edit": "編集",
  "Close": "閉じる",
  "Full View": "全体表示",
  "Bookmark Item": "アイテムをブックマーク",
  "Add Comment": "コメントを追加",
  "Add optional comment.": "任意のコメントを追加します。",
  "Item is bookmarked on the Dashboard.": "アイテムはダッシュボードにブックマークされています。",
  "Previous item": "前のアイテム",
  "Next item": "次のアイテム",
  "Workflow actions": "ワークフローアクション",
  "No workflow actions available": "利用可能なワークフローアクションはありません",
  "A workflow action does not exist for this item": "このアイテムに利用可能なワークフローアクションはありません",
  "Locked": "ロック済み",
  "Item Descriptor": "アイテム記述子",
  "Progress": "進捗",
  "Current State": "現在のステータス",
  "Flag": "フラグ",
  "Duration (days)": "期間（日）",
  "Priority": "優先度",
  "Number": "番号",
  "Title": "タイトル",
  "Description": "説明",
  "Summary": "サマリー",
  "Details": "詳細",
  "Stakeholders": "関係者",
  "Status": "ステータス",
  "Owner": "所有者",
  "Owner and Change Summary": "所有者と変更サマリー",
  "Date Time": "日時",
  "Changed By": "変更者",
  "Action": "アクション",
  "Workflow Action": "ワークフローアクション",
  "Edit Item": "アイテム編集",
  "Edit Linked Item": "リンクアイテム編集",
  "Add Linked Item": "リンクアイテム追加",
  "CCB Completion Date": "CCB完了日",
  "Step": "ステップ",
  "Approved By": "承認者",
  "Completion Date": "完了日",
  "Remaining Approvers": "残りの承認者",
  "Stock Quantity": "在庫数量",
  "Make or Buy": "内製／外製",
  "Total Effort Actual": "実績工数合計",
  "Total Effort Planned": "計画工数合計",
  "CCB Review Rounds": "CCBレビュー回数",
  "CCB Start Date": "CCB開始日",
  "Fast Track": "ファストトラック",
  "Copied Tasks From Template": "テンプレートからコピーされたタスク",
  "Coordinator": "コーディネーター",
  "Required Approvers": "必須承認者",
  "Start Date": "開始日",
  "Preparation": "準備",
  "Implemented": "実装済み",
  "Released": "リリース済み",
  "Perform Change": "変更実行",
  "Results Review": "結果レビュー",
  "Change Control Board Review": "変更管理委員会レビュー",
  "Components": "部品/製品",
  "Bill of Materials": "部品表",
  "Properties": "プロパティ",
  "View": "表示",
  "Change Relationships": "変更の関連アイテム",
  "Relationships": "関連付け",
  "Design": "設計",
  "Item Number": "アイテム番号",
  "Part Descriptor": "部品記述子",
  "Thumbnail": "サムネイル",
  "Created on": "作成日",
  "Last modified on": "最終更新日",
  "By": "ユーザー",
  "Change Summary": "変更サマリー",
  "Additional Owners": "追加所有者",
  "No Additional Owners": "追加所有者なし",
    "General": "一般",
  "Manage": "管理",
  "Component": "部品/製品",
  "Physical": "物理",
  "Custom Properties": "カスタムプロパティ",
  "Material Name": "材料名",
  "Production": "生産",
  "Released": "リリース済み",
  "All Confirmed": "すべて確認済み",
  "Last Action": "最終アクション",
  "Date of Last Action": "最終アクション日",
  "Performed By": "実行者",
  "Created On": "作成日",
  "Created By": "作成者",
  "Direction Type": "方向タイプ",
  "Direct Attachments": "直接添付ファイル",
  "Related Attachments": "関連添付ファイル",
  "Upload": "アップロード",
  "Download": "ダウンロード",
  "Bulk Download": "一括ダウンロード",
  "Display folders at the top": "フォルダを上部に表示",
  "File Name": "ファイル名",
  "Ver.": "バージョン",
  "Type": "タイプ",
  "Size": "サイズ",
  "Markup": "マークアップ",
  "Last Updated": "最終更新日",
  "By User": "ユーザー",
  "No related attachments on the item.": "このアイテムに関連添付ファイルはありません。",
  "Part Number": "部品番号",
  "Category": "カテゴリ",
  "Estimated Cost": "見積コスト",
  "Manufacturer": "製造元",
  "Manufacturer Part Number": "メーカー部品番号",
  "Note 1": "注記 1",
  "Note 2": "注記 2",
  "Note 3": "注記 3",
  "Package Type": "パッケージタイプ",
  "Stock Number": "在庫番号",
  "Unit of Measure": "単位",
  "Vendor": "ベンダー",
  "Cost Center": "コストセンター",
  "Designer": "設計者",
  "Engineer": "エンジニア",
  "Product Line": "製品ライン",
  "Author": "作成者",
  "Company": "会社",
  "Keywords": "キーワード",
  "Manager": "マネージャー",
  "Conflict Minerals Compliant": "紛争鉱物対応",
  "ERP Number": "ERP番号",
  "Labor Cost": "労務費",
  "Quality Engineer - Checked By": "品質エンジニア - 確認者",
  "REACH Compliant": "REACH対応",
  "RoHS Compliant": "RoHS対応",
  "Shared Link to 2D Drawing": "2D図面への共有リンク",
  "Shared Link to 3D Model": "3Dモデルへの共有リンク",
  "Lifecycle": "ライフサイクル",
  "Release Letter": "リリース文字",
  "Asset URN": "アセットURN",
  "Product URN": "製品URN",
  "Space Collection ID": "スペースコレクションID",
  "Created by": "作成者",
  "Created By": "作成者",
  "Last Modified by": "最終更新者",
  "Last Modified By": "最終更新者",
  "Last Modified on": "最終更新日",
  "Last Modified On": "最終更新日",
  "Effectivity": "有効性",
  "Is Latest Version": "最新バージョン",
  "Is Working Version": "作業バージョン",
  "Version Number": "バージョン番号",
  "Version Timestamp": "バージョンタイムスタンプ",
  "Last Action": "最終アクション",
  "Last Action by": "最終アクション実行者",
  "Last Action By": "最終アクション実行者",
  "Last Action Date & Time": "最終アクション日時",
  "Lifecycle Transition": "ライフサイクル遷移",
  "Workflow Item": "ワークフローアイテム",
  "Workflow Item Owner": "ワークフローアイテム所有者",
  "Attachment Status": "添付ファイルステータス",
  "Attachment Title": "添付ファイルタイトル",
  "File Type": "ファイルタイプ",
  "File Size": "ファイルサイズ",
  "Last Checked In by": "最終チェックイン者",
  "Last Checked In By": "最終チェックイン者",
  "Timestamp": "タイムスタンプ",
  "Version": "バージョン",
  "Related Item": "関連アイテム",
  "Related Workspace": "関連ワークスペース",
  "Relationship Type": "関連付けタイプ",
  "Requirements Management": "要件管理",
  "New Product Introduction": "新製品導入",
  "Product Portfolio Management": "製品ポートフォリオ管理",
  "Design and Engineering": "設計・エンジニアリング",
  "Change Management": "変更管理",
  "Quality Management": "品質管理",
  "Advanced Quality Management": "高度な品質管理",
  "Supplier Collaboration": "サプライヤーコラボレーション",
  "Implementation Tracker": "実装トラッカー",
  "Reference & Templates": "参照とテンプレート",
  "Document Management": "ドキュメント管理",
  "Ideas": "アイデア",
  "Requirements": "要件",
  "Requirement Specifications": "要件仕様",
  "Requirement Approvals": "要件承認",
  "Requirement Validations": "要件検証",

  "Projects": "プロジェクト",
  "Project Phases": "プロジェクトフェーズ",
  "Project Tasks": "プロジェクトタスク",
  "People": "ユーザー",
  "Teams": "チーム",

  "Products": "製品",
  "Product Lines": "製品ライン",
  "Product Categories": "製品カテゴリ",
  "Portfolios": "ポートフォリオ",
  "Checklists": "チェックリスト",

  "Drawings": "図面",
  "Design Reviews": "設計レビュー",
  "Design Review Tasks": "設計レビュータスク",

  "Change Requests": "変更要求",
  "Change Tasks": "変更タスク",
  "Problem Reports": "問題レポート",

  "Quality Inspections": "品質検査 (Quality Inspections)",
  "Quality Inspection Plans": "品質検査計画 (Quality Inspection Plans)",
  "Non Conformances": "不適合 (Non-Comformances)",
  "Corrective / Preventative Actions": "是正/予防措置",
  "Return Merchandise Authorization": "返品承認",
  "Claims": "クレーム",

  "Suppliers": "サプライヤー",
  "Audits": "監査",
  "Supplier Corrective Action Request": "サプライヤー是正処置要求",
  "Supplier Packages": "サプライヤーパッケージ",
  "Supplier Deliverables": "サプライヤー成果物",
  "Supplier Proposals": "サプライヤー提案",

  "Documents": "ドキュメント",
  "DCO - Approval Lists": "DCO - 承認リスト",
  "Document Change Order": "文書変更指示",

  "Change Approval Templates": "変更承認テンプレート",
  "Checklist Templates": "チェックリストテンプレート",
  "Project Templates": "プロジェクトテンプレート",
  "Supplier Package Templates": "サプライヤーパッケージテンプレート",

  "Fast track submission to CCB is only possible if there are no entries in Task Planning tab": "タスク計画タブにエントリがない場合のみ、CCBへのファストトラック提出が可能です",

  "Start": "開始",
  "Preparation": "準備",
  "Submit to CCB (Fast Track)": "CCBへ提出 (ファストトラック)",
  "Initiate Tasks": "タスク開始",
  "Update Tasks": "タスク更新",
  "Perform Change": "変更実施",
  "Tasks Completed": "タスク完了",
  "Results Review": "結果レビュー",
  "Submit to CCB": "CCBへ提出",
  "Change Control Board Review": "変更管理委員会レビュー",
  "Approve": "承認",
  "Final Approval": "最終承認",
  "Confirm": "確認",
  "Released": "リリース済み",
  "All Confirmed": "すべて確認済み",
  "Implemented": "実装済み",
  "Request External Review": "外部レビューを依頼",
  "External Review": "外部レビュー",
  "External Approval Received": "外部承認受領",
  "External Rejection Received": "外部却下受領",
  "Initiate Additional Tasks": "追加タスク開始",
  "Return / Reject": "差し戻し / 却下",
  "Cancel": "キャンセル",
  "Cancelled": "キャンセル済み",

  "The step Released will be skipped if there are no Confirmation users defined (neither required nor additional)": "確認ユーザーが定義されていない場合（必須ユーザーも追加ユーザーもない場合）、リリース済みステップはスキップされます",

  "If Customer Approval is required per details of the Change Order, this status becomes mandatory after final CCB approval is done. In this case, the selected lifecycle changes will not be applied to the affected items before completion of this review.": "変更指示の詳細に基づき顧客承認が必要な場合、最終CCB承認後にこのステータスが必須になります。この場合、このレビューが完了するまで、選択されたライフサイクル変更は影響を受けるアイテムに適用されません。",

  "When Change Orders get cancelled, any related Change Task still being in work will be cancelled as well. Cancellation is possible for the process owner in the initial status and for the Change Coordinator before the CCB review": "変更指示がキャンセルされると、作業中の関連する変更タスクもキャンセルされます。キャンセルは、初期ステータスではプロセス所有者が、CCBレビュー前では変更コーディネーターが実行できます",

  "Engineering Project Templates": "プロジェクトテンプレート",
  
"Project Template": "テンプレート詳細",
"Template Activities": "テンプレートタスク",
"Template Activities (0)": "テンプレートタスク (0)",
"Template Tasks": "テンプレートタスク",
"Template Files": "テンプレートファイル",
"Header": "詳細",
"Project Team Members": "プロジェクトチームメンバー",
"Milestones": "マイルストーン",
"When Milestones Finish": "マイルストーン完了時",
"Name": "名前",
"Assignee": "担当者",
"Offset (days)": "オフセット（日数）",
"Offset to Finish (days)": "完了前倒し（日数）",
"Auto Start": "自動スタート",
"Depends On": "依存元",
"Start After": "開始後",
"Finish Until": "完了期限",
"Priority": "優先度",
"Team": "チーム",
"Users": "ユーザー",
"Reviewer": "レビュアー",
"Project Management": "プロジェクト管理",
"Mechanical Engineering": "機械設計",
"Quality Management": "品質管理",
"Process Engineering": "プロセスエンジニアリング",
"Purchasing": "購買",
"Edit": "編集",
"Add": "追加",
"Remove": "削除",
"Change Owner": "所有者を変更",
"Edit Additional Owners": "追加所有者を編集",
"No Additional Owners": "追加所有者なし",
"Direct Attachments": "添付ファイル",
"Related Attachments": "関連添付ファイル",
"No related attachments on the item.": "このアイテムに関連添付ファイルはありません。",
"Upload": "アップロード",
"Bulk Download": "一括ダウンロード",
"Display folders at the top": "フォルダを上部に表示",
"File Name": "ファイル名",
"Title": "タイトル",
"Version": "バージョン",
"Type": "タイプ",
"Size": "サイズ",
"Markup": "マークアップ",
"Last Updated": "最終更新日",
"User": "ユーザー",
"Description": "説明",
"Disable to enable updates": "更新を有効にするため差し戻し",
"Set Inactive": "非アクティブに設定",
"Set Active": "アクティブに設定",
"Create": "作成",
"Definition": "定義",
"Active": "アクティブ",
"Inactive": "非アクティブ",
"WORKFLOW HISTORY": "ワークフロー履歴",
"Import Tool": "インポートツール",
"All transitions are only possible for the (additional) template owners": "すべての遷移は（追加）テンプレート所有者のみ実行できます",
"A template can only be selected for new projects if it is in status Active": "テンプレートはステータスが「アクティブ」の場合にのみ新規プロジェクトで選択できます",
"Predefine responsibility of your project by mapping the activities' teams to the given users. This default still can be changed in context of each project.": "活動のチームを指定ユーザーに割り当て、プロジェクトの担当体制を事前に定義します。この初期設定は各プロジェクト内で変更できます。",
"The offsets are used to set the planned completion dates of your project milestones automatically. Enable Auto Start for the activities that should be started automatically at project start.": "オフセットにより、プロジェクトマイルストーンの予定完了日を自動的に設定します。プロジェクト開始時に自動で開始する必要がある活動には「自動スタート」を有効にします。",
"Start all activities for the next milestone and/or any activity that follows the completed milestone (which includes the kickoff)": "完了したマイルストーンの次のマイルストーン、および完了したマイルストーンに続く活動（キックオフを含む）をすべて開始します",





"Engineering Projects": "エンジニアリングプロジェクト (Engineering Projects)",
"Engineering Project": "エンジニアリングプロジェクト (Engineering Projects)",
"Files": "ファイル",
"Gantt": "ガント（スケジュール）",
"In Work": "作業中",

"Template": "テンプレート",
"Schedule From": "スケジュール基準",
"Kickoff Date": "キックオフ日",
"Timeline": "タイムライン",
"Kickoff (Project Start Date)": "キックオフ（プロジェクト開始日）",

"Project Schedule": "プロジェクトスケジュール",
"Use the Planned Completion dates at project creation to define your project schedule. Later adjustments can be performed at any time using the Gantt tab.": "プロジェクト作成時の予定完了日を使用して、プロジェクトスケジュールを定義します。後からガントタブでいつでも調整できます。",
"Activities": "タスク",
"Planned Completion": "予定完了日",
"Expected Completion": "見込み完了日",
"Actual Completion": "実績完了日",
"Duration": "期間",
"Actual Efforts (h)": "実績工数 (h)",

"KPIs": "KPI",
"Status Report": "ステータスレポート",
"Next Milestone": "次のマイルストーン",
"Next Milestone Date": "次のマイルストーン日",
"Last Plan Update": "直近の更新日",
"Last Plan Update Comment": "直近の計画更新コメント",
"Last Plan Update Comments": "直近の計画更新コメント",
"Total Duration (d)": "合計期間（日）",
"Total Effort (h)": "合計工数 (h)",
"Automatic KPIs": "KPI 自動表示",

"Scope": "スコープ",
"Business Unit": "事業部門",
"Industry": "業種",
"Customer": "顧客",
"Product": "製品",

"Project Members": "プロジェクトメンバー",
"Set the members of this project to get tasks assigned automatically by assigned team": "割り当てチームに基づいてタスクが自動割り当てされるよう、このプロジェクトのメンバーを設定します。",

"Key Deliverables": "主要成果物",
"Reference": "参照",
"Comments": "コメント",
"Specification": "仕様書",
"Feasibility Study": "実現可能性調査",
"Design FMEA": "設計FMEA",
"Activity Contents": "タスク成果物",

"Resources": "リソース",
"Feasibility": "実現可能性",
"Risks": "リスク",
"Current Status": "現在のステータス",
"Status Comments": "ステータスコメント",

"Workflow Comments": "ワークフローコメント",
"Closure": "プロジェクト完了処理",
"M5 Plan Deviation": "M5 計画との差異",
"Lessons Learned": "改善点・反省点",
"Template Update Proposal": "テンプレート更新提案",
"Help improving project execution by capturing relevant information upon project closure (Lessons Learned are required)": "プロジェクト終了時に関連情報を記録することで、プロジェクト実行の改善に役立てます（反省点の入力は必須です）。",

"Title/Item": "タイトル / アイテム",
"Start Date": "開始日",
"End Date": "終了日",
"Predecessor": "先行タスク (手前のタスク)",
"Progress %": "進捗率 %",
"Status": "ステータス",

"Days": "日",
"Weeks": "週",
"Months": "月",
"Quarters": "四半期",
"Years": "年",
"Auto-Fit": "自動調整",

"Submit for Approval": "承認申請",
"Approval": "承認",
"Return": "差し戻し",
"Planning": "計画中",
"Begin": "開始",
"Finish": "完了",
"Capture Lessons Learned": "改善点・反省点を記録",
"Completed": "完了",
"Close": "終了",
"Cancel Project": "プロジェクトをキャンセル",
"Update Schedule & Send Notifications": "スケジュールを更新して通知を送信",

"If users have project approval permission, they can begin projects directly. Otherwise, they must submit the project for approval first. All users with project approval role then can approve the given project.": "プロジェクト承認権限を持つユーザーは、プロジェクトを直接開始できます。それ以外の場合は、先にプロジェクトを承認申請する必要があります。その後、プロジェクト承認ロールを持つすべてのユーザーが対象プロジェクトを承認できます。",
"When projects get cancelled, the project and all activities will be archived automatically and team members will be notified.": "プロジェクトがキャンセルされると、プロジェクトおよびすべてのタスクは自動的にアーカイブされ、チームメンバーに通知されます。",

"Item": "アイテム",
"Workspace": "ワークスペース",
"Current State": "現在のステータス",
"Direction Type": "同期方向タイプ",

"Add Project Item": "プロジェクトアイテムを追加",
"Add Relationship": "関連付けを追加",
"Workflow action": "ワークフローアクション",
"Workflow action: Start": "ワークフローアクション：開始",
"Create Item": "アイテム作成",
"This item was created as specific revision": "このアイテムは特定リビジョンとして作成されました",
"Relationship added to item:": "アイテムに関連付けが追加されました：",

"Archive": "アーカイブ",
"Clone": "複製",
"Create New Item": "新規アイテムを作成",

"Gantt Chart:": "ガントチャート：",
"Time Scale:": "タイムスケール：",
"Week": "週",

"Uni-Directional": "単方向",
"Uni-directional": "単方向",
"Bi-Directional": "双方向",
"Bi-directional": "双方向",







"Engineering Project Activities": "プロジェクトタスク",
"Project Activity": "タスク詳細",
"Sub Tasks": "サブタスク",
"Workflow": "ワークフロー",
"Workflow Notifications": "ワークフロー通知",
"Effort": "工数",

"Project Number": "プロジェクト番号",
"ID": "ID",
"Due Date": "期限",
"Activity Type": "タスクタイプ",
"Parent Activity": "親タスク",

"Assignment": "割り当て",
"Team Members": "チームメンバー",
"Additional Assignees": "追加担当者",

"Days Remaining": "残り日数",
"Flag": "フラグ (優先度)",
"Progress": "進捗",
"Last Update": "直近の更新日",
"Last Comment": "最終コメント",
"Real Time Status": "リアルタイムステータス",

"Planned": "予定",
"Expected Dates": "見込み完了日",
"Actual Dates": "実績",
"Plan Deviation": "計画との差異",
"In Plan": "計画内",
"Related Milestones": "関連マイルストーン",
"Duration [days]": "期間（日数）",

"Workflow Comments History": "ワークフローコメント履歴",
"Comments Log": "コメントログ",
"Others": "その他",
"Percent Complete": "完了率",
"Total Effort": "合計工数",

"Planning": "計画中",
"Requested": "依頼済み",
"On Hold": "保留中",
"Review": "レビュー",

"Submit to team": "チームへ提出",
"Set on hold": "保留に設定",
"Set On Hold": "保留に設定",
"Accept": "受諾",
"Accept & Continue": "受諾して続行",
"Submit for Review": "レビューへ提出",

"Set Progress 10%": "進捗を10%に設定",
"Set Progress 20%": "進捗を20%に設定",
"Set Progress 25%": "進捗を25%に設定",
"Set Progress 40%": "進捗を40%に設定",
"Set Progress 50%": "進捗を50%に設定",
"Set Progress 60%": "進捗を60%に設定",
"Set Progress 75%": "進捗を75%に設定",
"Set Progress 80%": "進捗を80%に設定",
"Set Progress 90%": "進捗を90%に設定",

"Single activities cannot be submitted. They get submitted to the team during Project start or Milestone start and also during Project / Milestone schedule updates": "単独のタスクは提出できません。タスクはプロジェクト開始時、マイルストーン開始時、およびプロジェクト／マイルストーンのスケジュール更新時にチームへ提出されます。",

"Event Type": "イベントタイプ",
"Notification Event": "通知イベント",
"Groups To Notify On Workflow Action": "ワークフローアクション時に通知するグループ",
"Users To Notify On Workflow Action": "ワークフローアクション時に通知するユーザー",

"Date": "日付",
"Effort (hours)": "工数（時間）",
"Comment": "コメント",
"Total": "合計",

"All team members will be asked to accept the activity after Submit. Once the first member accepts, the activity will be assigned to this user and removed from the other members' list.": "提出後、すべてのチームメンバーにタスクの受諾が求められます。最初のメンバーが受諾すると、このタスクはそのユーザーに割り当てられ、他のメンバーのリストから削除されます。",
"References to Project and Parent Activity are set automatically during project start or schedule updates initiated by the Project Manager": "プロジェクトおよび親タスクへの参照は、プロジェクト開始時、またはプロジェクトマネージャーが開始したスケジュール更新時に自動設定されます。",





"Change Order Number": "変更指示番号",
"Approved (Closed)": "承認済み（クローズ）",
"Due Dates": "期限",
"Due Dates (0)": "期限 (0)",
"Approvers": "承認者",
"Reason for Change": "変更理由",
"Reviewers": "レビュー担当者",
"Reviewed By": "レビュー実施者",
"Remaining Reviewers": "残りのレビュー担当者",
"Statistics": "統計",
"Approval Path": "承認ルート",
"Time to Completion": "完了までの時間",
"Time to Completion (Hours)": "完了までの時間（Hour）",
"Time to Completion (Days)": "完了までの日数",
"Month Completed": "完了月",
"Year Completed": "完了年",

"Fast Track Approval": "クイックリリース（承認バイパス）",
"Bypass Review & Approve": "レビューを省略して承認",
"Initiate": "開始",
"Open": "オープン",
"Submit to Work": "作業を開始",
"Work": "作業中",
"Submit to Review": "承認レビューに提出",
"Approve & Close": "承認してクローズ",
"Cancel Change": "変更をキャンセル",
"Withdraw to Open": "差し戻し",
"Fast Track to Review": "承認レビューに提出",
"Return to Open": "差し戻し",





"Product Ideation": "製品アイデア管理",
"Product Development": "製品開発",
"Innovation Projects": "イノベーションプロジェクト",
"Items": "部品表・アイテム",

"Innovation Deliverables": "イノベーション成果物",
"Sprint Activities": "スプリントタスク",
"Quick Releases": "クイックリリース",
"Manufacturer P/N": "メーカー P/N",
"Spare Parts Requests": "予備部品 (スペアパーツ) リクエスト",
"Approval Lists": "承認リスト (Approval)",

"Product Categories": "製品カテゴリ",
"Product Category": "製品カテゴリ",
"New Products": "新製品",

"Image": "画像",
"Product Catalog Images": "製品カタログ画像",
"Product Catalog Definition": "製品カタログ定義",
"English": "英語",
"Spanish": "スペイン語",
"French": "フランス語",
"German": "ドイツ語",
"Marketing Name": "マーケティング名",
"Marketing Text": "マーケティングメッセージ",

"Product Year": "年式",
"Class": "クラス",
"Planned Start of Sales": "販売開始予定日",
"Volume": "生産台数 (Volume)",
"ASP": "平均販売単価 (ASP)",
"Revenue": "売上 (Revenue)",
"Days Left": "残日数",
"Average:": "平均:",
"Total:": "合計:",






"New": "新規",
"Proposal": "提案",
"Submit": "提出",
"Product Selection": "製品選定",
"Start Development": "開発開始",
"Initiate Product Launch": "製品ローンチ開始",
"Product Launch": "製品ローンチ",
"Launch Product Sales": "製品販売開始",
"Sales": "販売",
"End Product Sales": "製品販売終了",
"Maintenance": "保守 (Maintenance)",
"Set EOL": "EOLに設定",
"End of Life": "販売終了 (EOL)",

"Checklists may be defined for the key states. Only if all checks in the given checklist are confirmed, the product can proceed in its lifecycle. If a checklist is required for the current status, one can open it with the given button in the Product tab.": "主要ステータスに対してチェックリストを定義できます。指定されたチェックリストのすべてのチェックが確認された場合のみ、製品はライフサイクルを進めることができます。現在のステータスでチェックリストが必要な場合は、製品タブの該当ボタンから開くことができます。",

"Product Variants": "製品バリエーション",

"Sequence": "シーケンス (Sequence)",
"Target Review Date": "レビュー予定日",
"Design Data": "設計データ",
"Reviewers and Review Findings": "レビュー担当者とレビュー所見",
"Pending Reviewers": "レビュー待ち担当者",
"Requirements": "要件",
"Issues": "課題 (Issues)",
"Concerns": "懸念事項 (Concerns)",
"Alternatives": "代替案 (Alternatives)",
"Deficiencies": "不備 (Deficiencies)",
"Review Images": "レビュー画像",

"Review Closing": "プロジェクト総括レビュー",
"Required Confirmation": "必須確認",
"Distribution List": "配布リスト (Distribution List)",
"Followup Review": "フォローアップレビュー",
"Followup Review Date": "フォローアップレビュー日",

"Confirmation Status": "確認ステータス",
"Pending Confirmations": "未確認",
"Confirmation Date": "確認日",

"Rework": "手戻り",
"Rework Required": "手戻り要否",
"Related Tasks": "関連タスク",
"Pending Tasks": "未完了タスク",
"Rework Details": "手戻り詳細",

"Related Reviews": "関連レビュー",
"Preceding Design Review": "前回の設計レビュー",
"Followup Design Review": "フォローアップ設計レビュー",
"Link": "リンク",
"Rework Tasks Count": "手戻りタスク数",

"Actual Review Date": "実績レビュー日",
"Review Date Deviation": "レビュー日の差異",

"Design Review": "設計レビュー",
"Design Review (Details)": "設計レビュー詳細",
"Affected Items": "影響対象アイテム",
"Attachments": "添付ファイル",
"Tasks Planning": "タスク計画",
"Tasks Schedule": "タスクスケジュール",
"Milestones": "マイルストーン",

"Assign to Coordinator": "担当者に割り当て",
"Begin Review": "レビュー開始",
"In Progress": "進行中",
"Close Review": "レビューをクローズ",
"Confirmation": "確認",
"Finish review (no rework)": "レビュー完了 (手戻りなし)",
"Finish review and start rework": "レビュー完了後、手戻り開始",
"All tasks completed": "すべてのタスク完了",

"Reviewers and Coordinator to optionally capture corrective tasks in the \"Task Planning\" tab to derive Design Review Tasks for rework": "レビュー担当者とコーディネーターは、必要に応じて「タスク計画」タブで是正タスクを記録し、手戻り用の設計レビュータスクを作成できます。",
"All selected Confirmations have to confirm the Design Review findings and tasks planned. If no Confirmations are defined, this step will be skipped automatically.": "選択されたすべての確認者は、設計レビューの所見と計画されたタスクを確認する必要があります。確認者が定義されていない場合、このステップは自動的にスキップされます。",
"Design Review is Completed when all Design Review tasks are completed or if no corrective tasks have been defined.": "すべての設計レビュータスクが完了した場合、または是正タスクが定義されていない場合、設計レビューは完了になります。",

"Pending": "保留中",
"Set Complete": "完了に設定",
"Complete": "完了",

"Disabled": "無効",
"Enable": "有効化",
"Enabled": "有効",
"Disable for update": "更新のため差し戻し",







"Product Name Prefix": "製品名-Prefix",
"If a prefix is defined, it will be reused for generating the numbers for new related products": "プレフィックスが定義されている場合、新しく関連付けられる製品の番号生成に再利用されます。",

"Product Lifecycle Defaults": "製品ライフサイクル初期値",
"Development Start": "開発開始",
"Start of Sales": "販売開始",
"End of Sales": "販売終了",
"Milestone Offset (d)": "マイルストーンオフセット (日)",
"Required Approver": "必須承認者",

"Milestones & Checklists": "マイルストーン & チェックリスト",
"Related Data & Processes": "関連データ & プロセス",
"Product Assessment": "製品評価",
"Product Marketing": "製品マーケティング",
"Sustainability": "サステナビリティ",

"Process Template": "チェックリストテンプレート (Checklist Template)",
"Business Objectives": "ビジネス目標",
"Key Requirements": "主要要件 (Key Requirements)",
"Product Class": "製品クラス (Product Class)",
"Real Time KPIs": "リアルタイム KPI",

"Planned Date": "予定日",
"Actual Date": "実績日",
"Duration (days)": "期間 (日)",
"Checklists": "チェックリスト",

"Idea": "アイデア",
"Requirement": "要件",
"NPI Project": "NPI プロジェクト",
"Engineering BOM": "Engineering BOM (EBOM)",
"Manufacturing BOM": "Manufacturing BOM (MBOM)",

"Assessment": "評価",
"Innovation (25%)": "革新性 (25%)",
"Strategic Value (10%)": "戦略的価値 (10%)",
"Competitiveness (10%)": "競争力 (10%)",

"First Year Plan": "初年度計画",
"Actuals": "実績 (Actuals)",
"Difference": "差異",
"Achievements": "達成状況",
"Retail ASP ($)": "小売 ASP ($)",
"Product Cost ($)": "製品コスト ($)",
"Gross Margin (%)": "粗利率 Gross Margin (%)",

"Carbon Emissions": "炭素排出量",
"Recycling Percentage": "リサイクル率",
"Plastic Waste": "プラスチック廃棄物",
"Sustainability Certificates": "サステナビリティ証明書",
"Impact Per Unit": "単位あたり影響 (Impact Per Unit)",

"Workflow State": "ワークフローステータス",
"Milestone Event": "マイルストーンイベント",
"Target Date": "目標日",
"+/- Days From Target Date": "目標日からの差異日数 (+/-)",
"Warning Days Before": "事前アラート日数",
"Workflow Progress (%)": "ワークフロー進捗 (%)",

"Region": "地域",
"Target Launch": "目標ローンチ",
"BOM": "BOM",
"NPI": "NPI",






"Where Used": "使用先",
"Manufacturing Instructions": "製造手順書",
"Sourcing": "調達",
"Icon": "アイコン",
"Actions": "アクション",
"Open in Vault": "Vault で開く",
"Open in Vault Thin Client": "Vault Thin Client で開く",

"PDM Data": "PDM データ",
"Technical Details": "技術詳細 (Technical Details)",
"Classification": "分類",
"Classification Summary": "分類サマリー",
"Procurement": "調達",
"Sourcing Summary": "調達サマリー",
"Manufacturing BOM (MBOM)": "製造 BOM (MBOM)",
"Quality Inspection": "品質検査",
"Compliance": "コンプライアンス",
"Other": "その他",

"Revision": "リビジョン",
"Revision Notes": "リビジョン備考",
"File Revision / Version": "ファイルリビジョン / バージョン",
"File Format": "ファイル形式",
"Location": "場所",
"Responsible Designer": "担当設計者 (Responsible Designer)",
"Last Modification Date": "直近更新日",
"Vault Name": "Vault 名",
"Category Glyph": "カテゴリ記号 (Category Glyph)",
"Primary File": "プライマリファイル",
"Detail": "詳細",

"Unit": "単位",
"Material": "材料",
"Weight": "重量",
"Spare Wear Part": "予備消耗部品 (Spare Wear Part)",
"Length": "長さ",
"Width": "幅",
"Height": "高さ",
"Dimensions (LxWxH)": "寸法 (LxWxH)",

"Top Level Class": "トップレベル分類",
"Class Path": "分類ルート",
"Class Name": "分類クラス名",
"Classification Properties": "分類プロパティ",

"Make": "内製",
"Long Lead Time": "長納期",
"Pending Packages": "保留中パッケージ (Pending Packages)",
"Has Pending Packages": "保留中パッケージあり",
"Maker P/N": "製造元 P/N",
"Country": "国",
"Reference MPN": "参照 MPN",
"Additional MPNs": "追加 MPN",
"Serial Number": "シリアル番号",

"Min": "最小",
"Default Quote": "デフォルト見積",
"Max": "最大",
"Potential Savings": "見込み削減額",
"Potential Savings (%)": "見込み削減率 (%)",
"Graph": "グラフ",
"Unit Cost": "単価",
"Lead Time (d)": "リードタイム (日)",

"EBOM": "EBOM",
"MBOM": "MBOM",
"Last MBOM Sync": "直近 MBOM 同期",
"Last MBOM User": "直近 MBOM ユーザー",
"Transformation": "変換 (Transformation)",
"Process Code": "プロセスコード",
"End Item": "最終品目",
"Matches MBOM": "MBOM と一致",
"Ignore in MBOM": "MBOM で無視",
"Options": "オプション",

"Inspection Required": "検査要否 (Inspection Required)",
"Inspection Plans": "検査計画 (Inspection Plans)",
"Latest Inspection": "最新検査 (Latest Inspection)",
"Latest QI Result": "最新 QI 結果 (Latest QI Result)",
"QI Flag": "QI フラグ",
"Measured Weight": "測定重量",
"Non-Conformances": "不適合 (Non-Conformances)",

"RoHS": "RoHS",
"REACH": "REACH",
"Conflict Minerals": "紛争鉱物",
"Unknown": "不明",
"ERP Cost": "ERP コスト",
"ERP Link": "ERP リンク",

"BOM Fields": "BOM フィールド",
"Quantity": "数量",
"Revision Pinning": "リビジョン固定",
"Units": "単位",
"BOM Make or Buy": "BOM 内製/外製",
"Est. Total Cost": "見積総コスト",
"Is EBOM Item": "EBOM アイテム",
"Lead Time": "リードタイム",
"Lead Time Max": "最大リードタイム",
"Lead Time Min": "最小リードタイム",
"Maximum Recycling Percentage [%]": "最大リサイクル率 [%]",
"Minimum Recycling Percentage [%]": "最小リサイクル率 [%]",
"Ref Des": "参照符号 (Ref Des)",
"Row Order": "行順",
"Source": "ソース",
"Total Carbon Emissions [grams]": "総炭素排出量 [grams]",
"Total Cost": "総コスト",
"Total Cost Max": "最大総コスト",
"Total Cost Min": "最小総コスト",
"Total Measured Weight [kilograms]": "総測定重量 [kilograms]",
"Total Plastic Waste [grams]": "総プラスチック廃棄物 [grams]",
"Total Potential Carbon Savings [grams]": "潜在的炭素削減量合計 [grams]",
"Total Weight [kilograms]": "総重量 [kilograms]",

"Instructions": "指示",
"Duration (s)": "期間 (s)",
"Repetitions": "繰り返し回数",
"Tools": "ツール",
"Last MPN Sync": "直近 MPN 同期",
"MPN": "MPN",
"MPN ID": "MPN ID",
"Unreleased": "未リリース",







"Quality Inspection Plans": "品質検査計画 (Quality Inspection Plans)",
"QIP Details": "品質検査計画詳細 (QIP Details)",
"Measurements": "測定",
"Sampling Process": "サンプリングプロセス",
"Images & Photos": "画像・写真",

"Inspection Type": "検査タイプ",
"Inspected Item": "検査対象アイテム",
"Notes": "ノート",
"Lot Size": "ロットサイズ (lot size)",
"AQL": "AQL",
"Inspection Level": "検査基準",
"Sampling Method": "サンプリング方法",
"Sample Size Code": "サンプルサイズコード",
"Samples Size": "サンプルサイズ",
"Sample Size": "サンプルサイズ",
"Maximum Failures": "最大不合格数",
"Remarks": "備考",

"Average": "平均",
"Measurement Device": "測定機器",
"Nominal": "基準値",
"Tol (-)": "公差 (-)",
"Tol (+)": "公差 (+)",

"In Use": "使用中",
"Approve for Use": "使用承認",
"Set Obsolete": "廃止に設定",
"Obsolete": "廃止",









"Non-Conformances": "不適合 (Non-Conformances)",
"Non Conformance": "不適合詳細",
"Severity": "重大度 (Severity)",
"Non-Conforming Item": "不適合対象アイテム",
"Related Supplier": "関連サプライヤー",
"Order Number": "注文番号",
"Originated By": "起票者 (Originated By)",
"Spawned By": "派生元",

"Business Impact": "ビジネス影響",
"Containment Action": "暫定処置 (Containment Action)",
"Initiate CAPA": "CAPA を開始",
"Disposition": "処置判定 (Disposition)",
"Disposition Approver": "処置判定承認者",
"Disposition Notes": "処置判定ノート",

"Creation": "作成",
"Completed By": "完了者",
"Closing": "クローズ処理",
"Closing Date": "クローズ日",
"Related CAPA": "関連 CAPA",

"Identification In Progress": "特定作業中",
"Under Review": "レビュー中",
"Disposition In Progress": "処置判定中",
"CAPA In Progress": "CAPA 実施中",
"CAPA Complete": "CAPA 完了",
"Closed": "クローズ済み",

"Submit For Review": "レビューに提出",
"Approve for Disposition": "処置判定を承認",
"Reminder notifications are sent every 3 days automatically 5 times. After 20 days, the process is returned automatically.": "リマインダー通知は3日ごとに自動送信され、最大5回送信されます。20日後、プロセスは自動的に差し戻されます。",






"CAPA": "是正・予防処置 (CAPA)",
"Corrective Action": "是正処置 (Corrective Action)",
"Preventive Action": "予防処置 (Preventive Action)",
"Preventative Action": "予防処置 (Preventative Action)",

"Originated": "起票済み (Originated)",
"Definition": "定義 (Define)",
"Measurement": "測定 (Measure)",
"Analysis": "分析 (Analyze)",
"Improvement": "改善 (Improve)",
"Control": "制御 (Control)",
"Closed": "クローズ済み",
"Cancelled": "キャンセル済み",

"Submit": "提出",
"Cancel": "キャンセル",
"Close": "クローズ",

"Proceed to Measurement": "測定フェーズへ進む",
"Proceed to Analysis": "分析フェーズへ進む",
"Proceed to Improvement": "改善フェーズへ進む",
"Proceed to Control": "制御フェーズへ進む",

"Return to Definition": "定義フェーズへ差し戻し",
"Return to Measurement": "測定フェーズへ差し戻し",
"Return to Analysis": "分析フェーズへ差し戻し",
"Return to Improvement": "改善フェーズへ差し戻し",

"CAPA In Progress": "CAPA 対応中",
"CAPA Complete": "CAPA 完了",


};

const GLOSSARY_KO = {
  "Dashboard": "대시보드",
  "Workspaces": "작업공간",
  "Advanced Tools": "고급 도구",
  "Search": "검색",
  "Search for...": "검색...",
  "Only in this workspace": "이 작업공간에서만",
  "PLM Roles": "PLM 역할",
  "PLM Settings": "PLM 설정",
  "Home": "홈",
  "PROJECTS": "프로젝트",
  "Change Orders": "변경 지시",
  "Change Order": "변경 지시",
  "Default View": "기본 보기",
  "Create new view": "새 보기 만들기",
  "Sort alphabetically A-Z": "알파벳순 A-Z 정렬",
  "Sort alphabetically Z-A": "알파벳순 Z-A 정렬",
  "Compact View": "간단히 보기",
  "Export as Excel": "Excel로 내보내기",
  "Filters": "필터",
  "Columns": "열",
  "Attachments": "첨부 파일",
  "Affected Items": "영향받는 항목",
  "Task Planning": "작업 계획",
  "Schedule": "일정",
  "Approval Workflow": "승인 워크플로우",
  "Workflow Notifications": "워크플로우 알림",
  "References": "참조",
  "Change Log": "변경 로그",
  "More +": "더 보기 +",
  "Save": "저장",
  "Cancel": "취소",
  "Edit": "편집",
  "Close": "닫기",
  "Full View": "전체 보기",
  "Bookmark Item": "항목 북마크",
  "Add Comment": "댓글 추가",
  "Add optional comment.": "선택적 댓글을 추가합니다.",
  "Item is bookmarked on the Dashboard.": "항목이 대시보드에 북마크되었습니다.",
  "Previous item": "이전 항목",
  "Next item": "다음 항목",
  "Workflow actions": "워크플로우 작업",
  "No workflow actions available": "사용 가능한 워크플로우 작업이 없습니다",
  "A workflow action does not exist for this item": "이 항목에 사용할 수 있는 워크플로우 작업이 없습니다",
  "Locked": "잠김",
  "Item Descriptor": "항목 설명",
  "Progress": "진행률",
  "Current State": "현재 상태",
  "Flag": "플래그",
  "Duration (days)": "기간(일)",
  "Priority": "우선순위",
  "Number": "번호",
  "Title": "제목",
  "Description": "설명",
  "Summary": "요약",
  "Details": "세부 정보",
  "Stakeholders": "이해관계자",
  "Status": "상태",
  "Owner": "소유자",
  "Owner and Change Summary": "소유자 및 변경 요약",
  "Date Time": "날짜/시간",
  "Changed By": "변경한 사용자",
  "Action": "작업",
  "Workflow Action": "워크플로우 작업",
  "Edit Item": "항목 편집",
  "Edit Linked Item": "연결된 항목 편집",
  "Add Linked Item": "연결된 항목 추가",
  "CCB Completion Date": "CCB 완료일",
  "Step": "단계",
  "Approved By": "승인자",
  "Completion Date": "완료일",
  "Remaining Approvers": "남은 승인자",
  "Stock Quantity": "재고 수량",
  "Make or Buy": "제작/구매",
  "Total Effort Actual": "총 실제 작업량",
  "Total Effort Planned": "총 계획 작업량",
  "CCB Review Rounds": "CCB 검토 횟수",
  "CCB Start Date": "CCB 시작일",
  "Fast Track": "패스트 트랙",
  "Copied Tasks From Template": "템플릿에서 복사된 작업",
  "Coordinator": "코디네이터",
  "Required Approvers": "필수 승인자",
  "Start Date": "시작일",
  "Preparation": "준비",
  "Implemented": "구현됨",
  "Released": "릴리스됨",
  "Perform Change": "변경 수행",
  "Results Review": "결과 검토",
  "Change Control Board Review": "변경관리위원회 검토",
  "Components": "부품/제품",
  "Bill of Materials": "BOM",
  "Properties": "속성",
  "View": "보기",
  "Change Relationships": "변경 관련 항목",
  "Relationships": "관계",
  "Design": "설계",
  "Item Number": "항목 번호",
  "Part Descriptor": "부품 설명",
  "Thumbnail": "썸네일",
  "Created on": "생성일",
  "Last modified on": "마지막 수정일",
  "By": "사용자",
  "Change Summary": "변경 요약",
  "Additional Owners": "추가 소유자",
  "No Additional Owners": "추가 소유자 없음",
  "General": "일반",
  "Manage": "관리",
  "Component": "부품/제품",
  "Physical": "물리적 속성",
  "Custom Properties": "사용자 정의 속성",
  "Material Name": "재질명",
  "Production": "생산",
  "Released": "릴리스됨",
  "All Confirmed": "모두 확인됨",
  "Last Action": "마지막 작업",
  "Date of Last Action": "마지막 작업일",
  "Performed By": "수행자",
  "Created On": "생성일",
  "Created By": "생성자",
  "Direction Type": "방향 유형",
  "Direct Attachments": "직접 첨부 파일",
  "Related Attachments": "관련 첨부 파일",
  "Upload": "업로드",
  "Download": "다운로드",
  "Bulk Download": "일괄 다운로드",
  "Display folders at the top": "폴더를 상단에 표시",
  "File Name": "파일 이름",
  "Ver.": "버전",
  "Type": "유형",
  "Size": "크기",
  "Markup": "마크업",
  "Last Updated": "마지막 업데이트",
  "By User": "사용자",
  "No related attachments on the item.": "이 항목에 관련 첨부 파일이 없습니다.",
  "Part Number": "부품 번호",
  "Category": "카테고리",
  "Estimated Cost": "예상 비용",
  "Manufacturer": "제조사",
  "Manufacturer Part Number": "제조사 부품 번호",
  "Note 1": "비고 1",
  "Note 2": "비고 2",
  "Note 3": "비고 3",
  "Package Type": "패키지 유형",
  "Stock Number": "재고 번호",
  "Unit of Measure": "단위",
  "Vendor": "벤더",
  "Cost Center": "코스트 센터",
  "Designer": "설계자",
  "Engineer": "엔지니어",
  "Product Line": "제품 라인",
  "Author": "작성자",
  "Company": "회사",
  "Keywords": "키워드",
  "Manager": "관리자",
  "Conflict Minerals Compliant": "분쟁 광물 준수",
  "ERP Number": "ERP 번호",
  "Labor Cost": "인건비",
  "Quality Engineer - Checked By": "품질 엔지니어 - 확인자",
  "REACH Compliant": "REACH 준수",
  "RoHS Compliant": "RoHS 준수",
  "Shared Link to 2D Drawing": "2D 도면 공유 링크",
  "Shared Link to 3D Model": "3D 모델 공유 링크",
  "Lifecycle": "라이프사이클",
  "Release Letter": "릴리스 문자",
  "Asset URN": "자산 URN",
  "Product URN": "제품 URN",
  "Space Collection ID": "스페이스 컬렉션 ID",
  "Created by": "생성자",
  "Created By": "생성자",
  "Last Modified by": "마지막 수정자",
  "Last Modified By": "마지막 수정자",
  "Last Modified on": "마지막 수정일",
  "Last Modified On": "마지막 수정일",
  "Effectivity": "유효성",
  "Is Latest Version": "최신 버전 여부",
  "Is Working Version": "작업 버전 여부",
  "Version Number": "버전 번호",
  "Version Timestamp": "버전 타임스탬프",
  "Last Action": "마지막 작업",
  "Last Action by": "마지막 작업 수행자",
  "Last Action By": "마지막 작업 수행자",
  "Last Action Date & Time": "마지막 작업 날짜 및 시간",
  "Lifecycle Transition": "라이프사이클 전환",
  "Workflow Item": "워크플로우 항목",
  "Workflow Item Owner": "워크플로우 항목 소유자",
  "Attachment Status": "첨부 파일 상태",
  "Attachment Title": "첨부 파일 제목",
  "File Type": "파일 유형",
  "File Size": "파일 크기",
  "Last Checked In by": "마지막 체크인 사용자",
  "Last Checked In By": "마지막 체크인 사용자",
  "Timestamp": "타임스탬프",
  "Version": "버전",
  "Related Item": "관련 항목",
  "Related Workspace": "관련 작업공간",
  "Relationship Type": "관계 유형",
  "Requirements Management": "요구사항 관리",
  "New Product Introduction": "신제품 도입",
  "Product Portfolio Management": "제품 포트폴리오 관리",
  "Design and Engineering": "설계 및 엔지니어링",
  "Change Management": "변경 관리",
  "Quality Management": "품질 관리",
  "Advanced Quality Management": "고급 품질 관리",
  "Supplier Collaboration": "공급업체 협업",
  "Implementation Tracker": "구현 추적기",
  "Reference & Templates": "참조 및 템플릿",
  "Document Management": "문서 관리",
  "Ideas": "아이디어",
  "Requirements": "요구사항",
  "Requirement Specifications": "요구사항 사양",
  "Requirement Approvals": "요구사항 승인",
  "Requirement Validations": "요구사항 검증",

  "Projects": "프로젝트",
  "Project Phases": "프로젝트 단계",
  "Project Tasks": "프로젝트 작업",
  "People": "사용자",
  "Teams": "팀",

  "Products": "제품",
  "Product Lines": "제품 라인",
  "Product Categories": "제품 카테고리",
  "Portfolios": "포트폴리오",
  "Checklists": "체크리스트",

  "Drawings": "도면",
  "Design Reviews": "설계 검토",
  "Design Review Tasks": "설계 검토 작업",

  "Change Requests": "변경 요청",
  "Change Tasks": "변경 작업",
  "Problem Reports": "문제 보고서",

  "Quality Inspections": "품질 검사 (Quality Inspections)",
  "Quality Inspection Plans": "품질 검사 계획 (Quality Inspection Plans)",
  "Non Conformances": "부적합 (Non-Comformances)",
  "Corrective / Preventative Actions": "시정/예방 조치",
  "Return Merchandise Authorization": "반품 승인",
  "Claims": "클레임",

  "Suppliers": "공급업체",
  "Audits": "감사",
  "Supplier Corrective Action Request": "공급업체 시정 조치 요청",
  "Supplier Packages": "공급업체 패키지",
  "Supplier Deliverables": "공급업체 산출물",
  "Supplier Proposals": "공급업체 제안",

  "Documents": "문서",
  "DCO - Approval Lists": "DCO - 승인 목록",
  "Document Change Order": "문서 변경 지시",

  "Change Approval Templates": "변경 승인 템플릿",
  "Checklist Templates": "체크리스트 템플릿",
  "Project Templates": "프로젝트 템플릿",
  "Supplier Package Templates": "공급업체 패키지 템플릿",

  "Fast track submission to CCB is only possible if there are no entries in Task Planning tab": "작업 계획 탭에 항목이 없는 경우에만 CCB로 패스트 트랙 제출이 가능합니다",

  "Start": "시작",
  "Preparation": "준비",
  "Submit to CCB (Fast Track)": "CCB에 제출(패스트 트랙)",
  "Initiate Tasks": "작업 시작",
  "Update Tasks": "작업 업데이트",
  "Perform Change": "변경 수행",
  "Tasks Completed": "작업 완료",
  "Results Review": "결과 검토",
  "Submit to CCB": "CCB에 제출",
  "Change Control Board Review": "변경 관리 위원회 검토",
  "Approve": "승인",
  "Final Approval": "최종 승인",
  "Confirm": "확인",
  "Released": "릴리스됨",
  "All Confirmed": "모두 확인됨",
  "Implemented": "구현됨",
  "Request External Review": "외부 검토 요청",
  "External Review": "외부 검토",
  "External Approval Received": "외부 승인 수신",
  "External Rejection Received": "외부 거부 수신",
  "Initiate Additional Tasks": "추가 작업 시작",
  "Return / Reject": "반려 / 거부",
  "Cancel": "취소",
  "Cancelled": "취소됨",

  "The step Released will be skipped if there are no Confirmation users defined (neither required nor additional)": "확인 사용자가 정의되어 있지 않은 경우(필수 사용자와 추가 사용자 모두 없는 경우), 릴리스됨 단계는 건너뜁니다",

  "If Customer Approval is required per details of the Change Order, this status becomes mandatory after final CCB approval is done. In this case, the selected lifecycle changes will not be applied to the affected items before completion of this review.": "변경 지시의 상세 내용에 따라 고객 승인이 필요한 경우, 최종 CCB 승인이 완료된 후 이 상태가 필수가 됩니다. 이 경우 이 검토가 완료되기 전에는 선택된 수명 주기 변경 사항이 영향을 받는 항목에 적용되지 않습니다.",

  "When Change Orders get cancelled, any related Change Task still being in work will be cancelled as well. Cancellation is possible for the process owner in the initial status and for the Change Coordinator before the CCB review": "변경 지시가 취소되면 진행 중인 관련 변경 작업도 함께 취소됩니다. 취소는 초기 상태에서는 프로세스 소유자가, CCB 검토 전에는 변경 코디네이터가 수행할 수 있습니다",
   

  "Engineering Project Templates": "프로젝트 템플릿",
"Project Template": "템플릿 상세",
"Template Activities": "템플릿 작업",
"Template Activities (0)": "템플릿 작업 (0)",
"Template Tasks": "템플릿 작업",
"Template Files": "템플릿 파일",
"Header": "상세",
"Project Team Members": "프로젝트 팀 구성원",
"Milestones": "마일스톤",
"When Milestones Finish": "마일스톤 완료 시",
"Name": "이름",
"Assignee": "담당자",
"Offset (days)": "오프셋(일)",
"Offset to Finish (days)": "완료일 앞당김(일)",
"Auto Start": "자동 시작",
"Depends On": "선행 작업",
"Start After": "시작 후",
"Finish Until": "완료 기한",
"Priority": "우선순위",
"Team": "팀",
"Users": "사용자",
"Reviewer": "검토자",
"Project Management": "프로젝트 관리",
"Mechanical Engineering": "기계 설계",
"Quality Management": "품질 관리",
"Process Engineering": "프로세스 엔지니어링",
"Purchasing": "구매",
"Edit": "편집",
"Add": "추가",
"Remove": "삭제",
"Change Owner": "소유자 변경",
"Edit Additional Owners": "추가 소유자 편집",
"No Additional Owners": "추가 소유자 없음",
"Direct Attachments": "첨부 파일",
"Related Attachments": "관련 첨부 파일",
"No related attachments on the item.": "이 항목에 관련 첨부 파일이 없습니다.",
"Upload": "업로드",
"Bulk Download": "일괄 다운로드",
"Display folders at the top": "폴더를 상단에 표시",
"File Name": "파일명",
"Title": "제목",
"Version": "버전",
"Type": "유형",
"Size": "크기",
"Markup": "마크업",
"Last Updated": "최종 업데이트일",
"User": "사용자",
"Description": "설명",
"Disable to enable updates": "업데이트 가능 상태로 되돌리기",
"Set Inactive": "비활성으로 설정",
"Set Active": "활성으로 설정",
"Create": "생성",
"Definition": "정의",
"Active": "활성",
"Inactive": "비활성",
"WORKFLOW HISTORY": "워크플로우 이력",
"Import Tool": "가져오기 도구",
"All transitions are only possible for the (additional) template owners": "모든 전환은 (추가) 템플릿 소유자만 수행할 수 있습니다",
"A template can only be selected for new projects if it is in status Active": "템플릿은 상태가 활성인 경우에만 새 프로젝트에서 선택할 수 있습니다",
"Predefine responsibility of your project by mapping the activities' teams to the given users. This default still can be changed in context of each project.": "작업의 팀을 지정된 사용자에게 매핑하여 프로젝트의 담당 체계를 사전에 정의합니다. 이 기본값은 각 프로젝트 내에서 변경할 수 있습니다.",
"The offsets are used to set the planned completion dates of your project milestones automatically. Enable Auto Start for the activities that should be started automatically at project start.": "오프셋은 프로젝트 마일스톤의 계획 완료일을 자동으로 설정하는 데 사용됩니다. 프로젝트 시작 시 자동으로 시작해야 하는 작업은 자동 시작을 활성화하세요.",
"Start all activities for the next milestone and/or any activity that follows the completed milestone (which includes the kickoff)": "완료된 마일스톤 다음 마일스톤의 모든 작업 및 완료된 마일스톤 뒤에 이어지는 작업(킥오프 포함)을 모두 시작합니다",
  




"Engineering Projects": "엔지니어링 프로젝트",
"Engineering Project": "프로젝트 상세",
"Files": "파일",
"Gantt": "간트(일정)",
"In Work": "작업 중",

"Template": "템플릿",
"Schedule From": "일정 기준",
"Kickoff Date": "킥오프 일자",
"Timeline": "타임라인",
"Kickoff (Project Start Date)": "킥오프(프로젝트 시작일)",

"Project Schedule": "프로젝트 일정",
"Use the Planned Completion dates at project creation to define your project schedule. Later adjustments can be performed at any time using the Gantt tab.": "프로젝트 생성 시 계획 완료일을 사용하여 프로젝트 일정을 정의합니다. 이후 간트 탭에서 언제든지 조정할 수 있습니다.",
"Activities": "작업",
"Planned Completion": "계획 완료일",
"Expected Completion": "예상 완료일",
"Actual Completion": "실제 완료일",
"Duration": "기간",
"Actual Efforts (h)": "실제 공수 (h)",

"KPIs": "KPI",
"Status Report": "상태 보고서",
"Next Milestone": "다음 마일스톤",
"Next Milestone Date": "다음 마일스톤 일자",
"Last Plan Update": "최근 업데이트일",
"Last Plan Update Comment": "최근 계획 업데이트 의견",
"Last Plan Update Comments": "최근 계획 업데이트 의견",
"Total Duration (d)": "총 기간(일)",
"Total Effort (h)": "총 공수 (h)",
"Automatic KPIs": "KPI 자동 표시",

"Scope": "범위",
"Business Unit": "사업 부문",
"Industry": "업종",
"Customer": "고객",
"Product": "제품",

"Project Members": "프로젝트 구성원",
"Set the members of this project to get tasks assigned automatically by assigned team": "할당된 팀을 기준으로 작업이 자동 배정되도록 이 프로젝트의 구성원을 설정합니다.",

"Key Deliverables": "주요 산출물",
"Reference": "참조",
"Comments": "댓글",
"Specification": "사양서",
"Feasibility Study": "실현 가능성 조사",
"Design FMEA": "설계 FMEA",
"Activity Contents": "작업 산출물",

"Resources": "리소스",
"Feasibility": "실현 가능성",
"Risks": "리스크",
"Current Status": "현재 상태",
"Status Comments": "상태 댓글",

"Workflow Comments": "워크플로우 댓글",
"Closure": "프로젝트 완료 처리",
"M5 Plan Deviation": "M5 계획 대비 차이",
"Lessons Learned": "개선점 및 회고 사항",
"Template Update Proposal": "템플릿 업데이트 제안",
"Help improving project execution by capturing relevant information upon project closure (Lessons Learned are required)": "프로젝트 종료 시 관련 정보를 기록하여 프로젝트 실행 개선에 활용합니다(개선점 및 회고 사항 입력은 필수입니다).",

"Title/Item": "제목 / 항목",
"Start Date": "시작일",
"End Date": "종료일",
"Predecessor": "선행 작업(이전 작업)",
"Progress %": "진행률 %",
"Status": "상태",

"Days": "일",
"Weeks": "주",
"Months": "개월",
"Quarters": "분기",
"Years": "년",
"Auto-Fit": "자동 조정",

"Submit for Approval": "승인 요청",
"Approval": "승인",
"Return": "반려",
"Planning": "계획 중",
"Begin": "시작",
"Finish": "완료",
"Capture Lessons Learned": "개선점 및 회고 사항 기록",
"Completed": "완료",
"Close": "종료",
"Cancel Project": "프로젝트 취소",
"Update Schedule & Send Notifications": "일정 업데이트 및 알림 전송",

"If users have project approval permission, they can begin projects directly. Otherwise, they must submit the project for approval first. All users with project approval role then can approve the given project.": "프로젝트 승인 권한이 있는 사용자는 프로젝트를 바로 시작할 수 있습니다. 그렇지 않은 경우 먼저 프로젝트를 승인 요청해야 합니다. 이후 프로젝트 승인 역할을 가진 모든 사용자가 해당 프로젝트를 승인할 수 있습니다.",
"When projects get cancelled, the project and all activities will be archived automatically and team members will be notified.": "프로젝트가 취소되면 프로젝트와 모든 작업이 자동으로 보관 처리되고 팀 구성원에게 알림이 전송됩니다.",

"Item": "항목",
"Workspace": "작업공간",
"Current State": "현재 상태",
"Direction Type": "동기화 방향 유형",

"Add Project Item": "프로젝트 항목 추가",
"Add Relationship": "관계 추가",
"Workflow action": "워크플로우 액션",
"Workflow action: Start": "워크플로우 액션: 시작",
"Create Item": "항목 생성",
"This item was created as specific revision": "이 항목은 특정 리비전으로 생성되었습니다",
"Relationship added to item:": "항목에 관계가 추가되었습니다:",

"Archive": "보관",
"Clone": "복제",
"Create New Item": "새 항목 생성",

"Gantt Chart:": "간트 차트:",
"Time Scale:": "시간 단위:",

"Uni-Directional": "단방향",
"Uni-directional": "단방향",
"Bi-Directional": "양방향",
"Bi-directional": "양방향",








"Engineering Project Activities": "프로젝트 작업",
"Project Activity": "작업 상세",
"Sub Tasks": "하위 작업",
"Workflow": "워크플로우",
"Workflow Notifications": "워크플로우 알림",
"Effort": "공수",

"Project Number": "프로젝트 번호",
"ID": "ID",
"Due Date": "기한",
"Activity Type": "작업 유형",
"Parent Activity": "상위 작업",

"Assignment": "할당",
"Team Members": "팀 구성원",
"Additional Assignees": "추가 담당자",

"Days Remaining": "남은 일수",
"Flag": "플래그(우선순위)",
"Progress": "진행률",
"Last Update": "최근 업데이트일",
"Last Comment": "최종 댓글",
"Real Time Status": "실시간 상태",

"Planned": "예정",
"Expected Dates": "예상 완료일",
"Actual Dates": "실적",
"Plan Deviation": "계획 대비 차이",
"In Plan": "계획 내",
"Related Milestones": "관련 마일스톤",
"Duration [days]": "기간(일)",

"Workflow Comments History": "워크플로우 댓글 이력",
"Comments Log": "댓글 로그",
"Others": "기타",
"Percent Complete": "완료율",
"Total Effort": "총 공수",

"Planning": "계획 중",
"Requested": "요청됨",
"On Hold": "보류 중",
"Review": "검토",

"Submit to team": "팀에 제출",
"Set on hold": "보류로 설정",
"Set On Hold": "보류로 설정",
"Accept": "수락",
"Accept & Continue": "수락 후 계속",
"Submit for Review": "검토 제출",

"Set Progress 10%": "진행률 10%로 설정",
"Set Progress 20%": "진행률 20%로 설정",
"Set Progress 25%": "진행률 25%로 설정",
"Set Progress 40%": "진행률 40%로 설정",
"Set Progress 50%": "진행률 50%로 설정",
"Set Progress 60%": "진행률 60%로 설정",
"Set Progress 75%": "진행률 75%로 설정",
"Set Progress 80%": "진행률 80%로 설정",
"Set Progress 90%": "진행률 90%로 설정",

"Single activities cannot be submitted. They get submitted to the team during Project start or Milestone start and also during Project / Milestone schedule updates": "단일 작업은 제출할 수 없습니다. 작업은 프로젝트 시작 시, 마일스톤 시작 시, 그리고 프로젝트/마일스톤 일정 업데이트 시 팀에 제출됩니다.",

"Event Type": "이벤트 유형",
"Notification Event": "알림 이벤트",
"Groups To Notify On Workflow Action": "워크플로우 액션 시 알림을 보낼 그룹",
"Users To Notify On Workflow Action": "워크플로우 액션 시 알림을 보낼 사용자",

"Date": "날짜",
"Effort (hours)": "공수(시간)",
"Comment": "댓글",
"Total": "합계",

"All team members will be asked to accept the activity after Submit. Once the first member accepts, the activity will be assigned to this user and removed from the other members' list.": "제출 후 모든 팀 구성원에게 작업 수락이 요청됩니다. 첫 번째 구성원이 수락하면 이 작업은 해당 사용자에게 할당되고 다른 구성원의 목록에서는 제거됩니다.",
"References to Project and Parent Activity are set automatically during project start or schedule updates initiated by the Project Manager": "프로젝트 및 상위 작업에 대한 참조는 프로젝트 시작 시 또는 프로젝트 관리자가 시작한 일정 업데이트 시 자동으로 설정됩니다.",







"Change Order Number": "변경 지시 번호",
"Approved (Closed)": "승인됨(종료)",
"Due Dates": "기한",
"Due Dates (0)": "기한 (0)",
"Approvers": "승인자",
"Reason for Change": "변경 사유",
"Reviewers": "검토 담당자",
"Reviewed By": "검토 완료자",
"Remaining Reviewers": "남은 검토 담당자",
"Statistics": "통계",
"Approval Path": "승인 경로",
"Time to Completion": "완료까지 소요 시간",
"Time to Completion (Hours)": "완료까지 소요 시간(Hour)",
"Time to Completion (Days)": "완료까지 소요 일수",
"Month Completed": "완료 월",
"Year Completed": "완료 연도",

"Fast Track Approval": "빠른 릴리스(승인 우회)",
"Bypass Review & Approve": "검토 생략 후 승인",
"Initiate": "시작",
"Open": "오픈",
"Submit to Work": "작업 시작",
"Work": "작업 중",
"Submit to Review": "승인 검토로 제출",
"Approve & Close": "승인 후 종료",
"Cancel Change": "변경 취소",
"Withdraw to Open": "반려",
"Fast Track to Review": "승인 검토로 제출",
"Return to Open": "반려",






"Product Ideation": "제품 아이디어 관리",
"Product Development": "제품 개발",
"Innovation Projects": "혁신 프로젝트",
"Items": "BOM/아이템",

"Innovation Deliverables": "혁신 산출물",
"Sprint Activities": "스프린트 작업",
"Quick Releases": "빠른 릴리스",
"Manufacturer P/N": "제조사 P/N",
"Spare Parts Requests": "예비 부품 (스페어 파츠) 요청",
"Approval Lists": "승인 목록 (Approval)",

"Product Categories": "제품 카테고리",
"Product Category": "제품 카테고리",
"New Products": "신제품",

"Image": "이미지",
"Product Catalog Images": "제품 카탈로그 이미지",
"Product Catalog Definition": "제품 카탈로그 정의",
"English": "영어",
"Spanish": "스페인어",
"French": "프랑스어",
"German": "독일어",
"Marketing Name": "마케팅 명칭",
"Marketing Text": "마케팅 메시지",

"Product Year": "연식",
"Class": "클래스",
"Planned Start of Sales": "판매 시작 예정일",
"Volume": "생산 대수 (Volume)",
"ASP": "평균 판매 단가 (ASP)",
"Revenue": "매출 (Revenue)",
"Days Left": "남은 일수",
"Average:": "평균:",
"Total:": "합계:",





"New": "신규",
"Proposal": "제안",
"Submit": "제출",
"Product Selection": "제품 선정",
"Start Development": "개발 시작",
"Initiate Product Launch": "제품 출시 시작",
"Product Launch": "제품 출시",
"Launch Product Sales": "제품 판매 시작",
"Sales": "판매",
"End Product Sales": "제품 판매 종료",
"Maintenance": "유지보수 (Maintenance)",
"Set EOL": "EOL로 설정",
"End of Life": "판매 종료 (EOL)",

"Checklists may be defined for the key states. Only if all checks in the given checklist are confirmed, the product can proceed in its lifecycle. If a checklist is required for the current status, one can open it with the given button in the Product tab.": "주요 상태에 대해 체크리스트를 정의할 수 있습니다. 지정된 체크리스트의 모든 항목이 확인된 경우에만 제품은 라이프사이클을 진행할 수 있습니다. 현재 상태에서 체크리스트가 필요한 경우 제품 탭의 해당 버튼에서 열 수 있습니다.",

"Product Variants": "제품 변형",

"Sequence": "시퀀스 (Sequence)",
"Target Review Date": "검토 예정일",
"Design Data": "설계 데이터",
"Reviewers and Review Findings": "검토 담당자 및 검토 소견",
"Pending Reviewers": "검토 대기 담당자",
"Requirements": "요구사항",
"Issues": "이슈 (Issues)",
"Concerns": "우려사항 (Concerns)",
"Alternatives": "대안 (Alternatives)",
"Deficiencies": "미비점 (Deficiencies)",
"Review Images": "검토 이미지",

"Review Closing": "프로젝트 종합 검토",
"Required Confirmation": "필수 확인",
"Distribution List": "배포 목록 (Distribution List)",
"Followup Review": "후속 검토",
"Followup Review Date": "후속 검토일",

"Confirmation Status": "확인 상태",
"Pending Confirmations": "미확인",
"Confirmation Date": "확인일",

"Rework": "재작업",
"Rework Required": "재작업 필요 여부",
"Related Tasks": "관련 작업",
"Pending Tasks": "미완료 작업",
"Rework Details": "재작업 상세",

"Related Reviews": "관련 검토",
"Preceding Design Review": "이전 설계 검토",
"Followup Design Review": "후속 설계 검토",
"Link": "링크",
"Rework Tasks Count": "재작업 작업 수",

"Actual Review Date": "실제 검토일",
"Review Date Deviation": "검토일 차이",

"Design Review": "설계 검토",
"Design Review (Details)": "설계 검토 상세",
"Affected Items": "영향 대상 Item",
"Attachments": "첨부 파일",
"Tasks Planning": "Task 계획",
"Tasks Schedule": "Task 일정",
"Milestones": "마일스톤",

"Assign to Coordinator": "담당자에게 할당",
"Begin Review": "검토 시작",
"In Progress": "진행 중",
"Close Review": "검토 종료",
"Confirmation": "확인",
"Finish review (no rework)": "검토 완료 (재작업 없음)",
"Finish review and start rework": "검토 완료 후 재작업 시작",
"All tasks completed": "모든 작업 완료",

"Reviewers and Coordinator to optionally capture corrective tasks in the \"Task Planning\" tab to derive Design Review Tasks for rework": "검토 담당자와 코디네이터는 필요 시 \"Task 계획\" 탭에서 시정 작업을 기록하여 재작업을 위한 설계 검토 작업을 생성할 수 있습니다.",
"All selected Confirmations have to confirm the Design Review findings and tasks planned. If no Confirmations are defined, this step will be skipped automatically.": "선택된 모든 확인자는 설계 검토 소견과 계획된 작업을 확인해야 합니다. 확인자가 정의되어 있지 않으면 이 단계는 자동으로 건너뜁니다.",
"Design Review is Completed when all Design Review tasks are completed or if no corrective tasks have been defined.": "모든 설계 검토 작업이 완료되었거나 시정 작업이 정의되지 않은 경우 설계 검토는 완료됩니다.",

"Pending": "대기 중",
"Set Complete": "완료로 설정",
"Complete": "완료",

"Disabled": "비활성",
"Enable": "활성화",
"Enabled": "활성",
"Disable for update": "업데이트를 위해 비활성화",








"Product Name Prefix": "제품명-Prefix",
"If a prefix is defined, it will be reused for generating the numbers for new related products": "Prefix가 정의되어 있으면 새로 연결되는 제품의 번호 생성에 재사용됩니다.",

"Product Lifecycle Defaults": "제품 라이프사이클 기본값",
"Development Start": "개발 시작",
"Start of Sales": "판매 시작",
"End of Sales": "판매 종료",
"Milestone Offset (d)": "마일스톤 오프셋 (일)",
"Required Approver": "필수 승인자",

"Milestones & Checklists": "마일스톤 & 체크리스트",
"Related Data & Processes": "관련 데이터 & 프로세스",
"Product Assessment": "제품 평가",
"Product Marketing": "제품 마케팅",
"Sustainability": "지속가능성",

"Process Template": "체크리스트 템플릿 (Checklist Template)",
"Business Objectives": "비즈니스 목표",
"Key Requirements": "주요 요구사항 (Key Requirements)",
"Product Class": "제품 클래스 (Product Class)",
"Real Time KPIs": "실시간 KPI",

"Planned Date": "예정일",
"Actual Date": "실적일",
"Duration (days)": "기간 (일)",
"Checklists": "체크리스트",

"Idea": "아이디어",
"Requirement": "요구사항",
"NPI Project": "NPI 프로젝트",
"Engineering BOM": "Engineering BOM (EBOM)",
"Manufacturing BOM": "Manufacturing BOM (MBOM)",

"Assessment": "평가",
"Innovation (25%)": "혁신성 (25%)",
"Strategic Value (10%)": "전략적 가치 (10%)",
"Competitiveness (10%)": "경쟁력 (10%)",

"First Year Plan": "첫해 계획",
"Actuals": "실적 (Actuals)",
"Difference": "차이",
"Achievements": "달성 현황",
"Retail ASP ($)": "소매 ASP ($)",
"Product Cost ($)": "제품 원가 ($)",
"Gross Margin (%)": "매출총이익률 Gross Margin (%)",

"Carbon Emissions": "탄소 배출량",
"Recycling Percentage": "재활용 비율",
"Plastic Waste": "플라스틱 폐기물",
"Sustainability Certificates": "Sustainability 인증서",
"Impact Per Unit": "단위당 영향 (Impact Per Unit)",

"Workflow State": "워크플로우 상태",
"Milestone Event": "마일스톤 이벤트",
"Target Date": "목표일",
"+/- Days From Target Date": "목표일 대비 차이 일수 (+/-)",
"Warning Days Before": "사전 알림 일수",
"Workflow Progress (%)": "워크플로우 진행률 (%)",

"Region": "지역",
"Target Launch": "목표 출시",
"BOM": "BOM",
"NPI": "NPI",







"Where Used": "사용처",
"Manufacturing Instructions": "제조 절차서",
"Sourcing": "소싱",
"Icon": "아이콘",
"Actions": "작업",
"Open in Vault": "Vault에서 열기",
"Open in Vault Thin Client": "Vault Thin Client에서 열기",

"PDM Data": "PDM 데이터",
"Technical Details": "기술 세부 정보 (Technical Details)",
"Classification": "분류",
"Classification Summary": "분류 요약",
"Procurement": "조달",
"Sourcing Summary": "소싱 요약",
"Manufacturing BOM (MBOM)": "제조 BOM (MBOM)",
"Quality Inspection": "품질 검사",
"Compliance": "컴플라이언스",
"Other": "기타",

"Revision": "리비전",
"Revision Notes": "리비전 노트",
"File Revision / Version": "파일 리비전 / 버전",
"File Format": "파일 형식",
"Location": "위치",
"Responsible Designer": "담당 설계자 (Responsible Designer)",
"Last Modification Date": "최근 업데이트일",
"Vault Name": "Vault 이름",
"Category Glyph": "카테고리 기호 (Category Glyph)",
"Primary File": "기본 파일",
"Detail": "상세",

"Unit": "단위",
"Material": "재질",
"Weight": "무게",
"Spare Wear Part": "예비 소모 부품 (Spare Wear Part)",
"Length": "길이",
"Width": "폭",
"Height": "높이",
"Dimensions (LxWxH)": "치수 (LxWxH)",

"Top Level Class": "최상위 분류",
"Class Path": "분류 경로",
"Class Name": "분류 클래스명",
"Classification Properties": "분류 속성",

"Make": "제작",
"Long Lead Time": "장기 리드타임",
"Pending Packages": "보류 중 패키지 (Pending Packages)",
"Has Pending Packages": "보류 중 패키지 있음",
"Maker P/N": "제조사 P/N",
"Country": "국가",
"Reference MPN": "참조 MPN",
"Additional MPNs": "추가 MPN",
"Serial Number": "시리얼 번호",

"Min": "최소",
"Default Quote": "기본 견적",
"Max": "최대",
"Potential Savings": "예상 절감액",
"Potential Savings (%)": "예상 절감률 (%)",
"Graph": "그래프",
"Unit Cost": "단가",
"Lead Time (d)": "리드타임 (일)",

"EBOM": "EBOM",
"MBOM": "MBOM",
"Last MBOM Sync": "최근 MBOM 동기화",
"Last MBOM User": "최근 MBOM 사용자",
"Transformation": "변환 (Transformation)",
"Process Code": "프로세스 코드",
"End Item": "최종 품목",
"Matches MBOM": "MBOM과 일치",
"Ignore in MBOM": "MBOM에서 제외",
"Options": "옵션",

"Inspection Required": "검사 필요 여부 (Inspection Required)",
"Inspection Plans": "검사 계획 (Inspection Plans)",
"Latest Inspection": "최신 검사 (Latest Inspection)",
"Latest QI Result": "최신 QI 결과 (Latest QI Result)",
"QI Flag": "QI 플래그",
"Measured Weight": "측정 무게",
"Non-Conformances": "부적합 (Non-Conformances)",

"RoHS": "RoHS",
"REACH": "REACH",
"Conflict Minerals": "분쟁 광물",
"Unknown": "알 수 없음",
"ERP Cost": "ERP 비용",
"ERP Link": "ERP 링크",

"BOM Fields": "BOM Field",
"Quantity": "수량",
"Revision Pinning": "리비전 고정",
"Units": "단위",
"BOM Make or Buy": "BOM 제작/구매",
"Est. Total Cost": "예상 총비용",
"Is EBOM Item": "EBOM 항목 여부",
"Lead Time": "리드타임",
"Lead Time Max": "최대 리드타임",
"Lead Time Min": "최소 리드타임",
"Maximum Recycling Percentage [%]": "최대 재활용 비율 [%]",
"Minimum Recycling Percentage [%]": "최소 재활용 비율 [%]",
"Ref Des": "참조 지정자 (Ref Des)",
"Row Order": "행 순서",
"Source": "소스",
"Total Carbon Emissions [grams]": "총 탄소 배출량 [grams]",
"Total Cost": "총 비용",
"Total Cost Max": "최대 총비용",
"Total Cost Min": "최소 총비용",
"Total Measured Weight [kilograms]": "총 측정 무게 [kilograms]",
"Total Plastic Waste [grams]": "총 플라스틱 폐기물 [grams]",
"Total Potential Carbon Savings [grams]": "총 잠재 탄소 절감량 [grams]",
"Total Weight [kilograms]": "총 무게 [kilograms]",

"Instructions": "지시사항",
"Duration (s)": "기간 (s)",
"Repetitions": "반복 횟수",
"Tools": "도구",
"Last MPN Sync": "최근 MPN 동기화",
"MPN": "MPN",
"MPN ID": "MPN ID",
"Unreleased": "미릴리스",







"Quality Inspection Plans": "품질 검사 계획 (Quality Inspection Plans)",
"QIP Details": "품질 검사 계획 상세 (QIP Details)",
"Measurements": "측정",
"Sampling Process": "샘플링 프로세스",
"Images & Photos": "이미지 및 사진",

"Inspection Type": "검사 유형",
"Inspected Item": "검사 대상 아이템",
"Notes": "노트",
"Lot Size": "로트 크기 (lot size)",
"AQL": "AQL",
"Inspection Level": "검사 기준",
"Sampling Method": "샘플링 방법",
"Sample Size Code": "샘플 크기 코드",
"Samples Size": "샘플 크기",
"Sample Size": "샘플 크기",
"Maximum Failures": "최대 불합격 수",
"Remarks": "비고",

"Average": "평균",
"Measurement Device": "측정 장비",
"Nominal": "기준값",
"Tol (-)": "공차 (-)",
"Tol (+)": "공차 (+)",

"In Use": "사용 중",
"Approve for Use": "사용 승인",
"Set Obsolete": "폐기 상태로 설정",
"Obsolete": "폐기됨",







"Non-Conformances": "부적합 (Non-Conformances)",
"Non Conformance": "부적합 상세",
"Severity": "심각도 (Severity)",
"Non-Conforming Item": "부적합 대상 아이템",
"Related Supplier": "관련 공급업체",
"Order Number": "주문 번호",
"Originated By": "기안자 (Originated By)",
"Spawned By": "파생 원본",

"Business Impact": "비즈니스 영향",
"Containment Action": "임시 조치 (Containment Action)",
"Initiate CAPA": "CAPA 시작",
"Disposition": "처분 판정 (Disposition)",
"Disposition Approver": "처분 판정 승인자",
"Disposition Notes": "처분 판정 노트",

"Creation": "생성",
"Completed By": "완료자",
"Closing": "종결 처리",
"Closing Date": "종결일",
"Related CAPA": "관련 CAPA",

"Identification In Progress": "식별 진행 중",
"Under Review": "검토 중",
"Disposition In Progress": "처분 판정 진행 중",
"CAPA In Progress": "CAPA 진행 중",
"CAPA Complete": "CAPA 완료",
"Closed": "종결됨",

"Submit For Review": "검토 제출",
"Approve for Disposition": "처분 판정 승인",
"Reminder notifications are sent every 3 days automatically 5 times. After 20 days, the process is returned automatically.": "리마인더 알림은 3일마다 자동으로 발송되며 최대 5회 발송됩니다. 20일 후에는 프로세스가 자동으로 반려됩니다.",










"CAPA": "시정 및 예방 조치 (CAPA)",
"Corrective Action": "시정 조치 (Corrective Action)",
"Preventive Action": "예방 조치 (Preventive Action)",
"Preventative Action": "예방 조치 (Preventative Action)",

"Originated": "기안됨 (Originated)",
"Definition": "정의 (Define)",
"Measurement": "측정 (Measure)",
"Analysis": "분석 (Analyze)",
"Improvement": "개선 (Improve)",
"Control": "제어 (Control)",
"Closed": "종결됨",
"Cancelled": "취소됨",

"Submit": "제출",
"Cancel": "취소",
"Close": "종결",

"Proceed to Measurement": "측정 단계로 진행",
"Proceed to Analysis": "분석 단계로 진행",
"Proceed to Improvement": "개선 단계로 진행",
"Proceed to Control": "제어 단계로 진행",

"Return to Definition": "정의 단계로 반려",
"Return to Measurement": "측정 단계로 반려",
"Return to Analysis": "분석 단계로 반려",
"Return to Improvement": "개선 단계로 반려",

"CAPA In Progress": "CAPA 대응 중",
"CAPA Complete": "CAPA 완료",





};

const GLOSSARY_DE = {
  "Dashboard": "Dashboard",
  "Workspaces": "Arbeitsbereiche",
  "Advanced Tools": "Erweiterte Werkzeuge",
  "Search": "Suche",
  "Search for...": "Suchen nach...",
  "Only in this workspace": "Nur in diesem Arbeitsbereich",
  "PLM Roles": "PLM-Rollen",
  "PLM Settings": "PLM-Einstellungen",
  "Home": "Startseite",
  "PROJECTS": "PROJEKTE",
  "Change Orders": "Änderungsaufträge",
  "Change Order": "Änderungsauftrag",
  "Default View": "Standardansicht",
  "Create new view": "Neue Ansicht erstellen",
  "Sort alphabetically A-Z": "Alphabetisch A-Z sortieren",
  "Sort alphabetically Z-A": "Alphabetisch Z-A sortieren",
  "Compact View": "Kompakte Ansicht",
  "Export as Excel": "Als Excel exportieren",
  "Filters": "Filter",
  "Columns": "Spalten",
  "Attachments": "Anhänge",
  "Affected Items": "Betroffene Elemente",
  "Task Planning": "Aufgabenplanung",
  "Schedule": "Zeitplan",
  "Approval Workflow": "Genehmigungs-Workflow",
  "Workflow Notifications": "Workflow-Benachrichtigungen",
  "References": "Referenzen",
  "Change Log": "Änderungsprotokoll",
  "More +": "Mehr +",
  "Save": "Speichern",
  "Cancel": "Abbrechen",
  "Edit": "Bearbeiten",
  "Close": "Schließen",
  "Full View": "Vollansicht",
  "Bookmark Item": "Element als Lesezeichen speichern",
  "Add Comment": "Kommentar hinzufügen",
  "Add optional comment.": "Optionalen Kommentar hinzufügen.",
  "Item is bookmarked on the Dashboard.": "Das Element ist auf dem Dashboard als Lesezeichen gespeichert.",
  "Previous item": "Vorheriges Element",
  "Next item": "Nächstes Element",
  "Workflow actions": "Workflow-Aktionen",
  "No workflow actions available": "Keine Workflow-Aktionen verfügbar",
  "A workflow action does not exist for this item": "Für dieses Element ist keine Workflow-Aktion verfügbar",
  "Locked": "Gesperrt",
  "Item Descriptor": "Elementbeschreibung",
  "Progress": "Fortschritt",
  "Current State": "Aktueller Status",
  "Flag": "Kennzeichen",
  "Duration (days)": "Dauer (Tage)",
  "Priority": "Priorität",
  "Number": "Nummer",
  "Title": "Titel",
  "Description": "Beschreibung",
  "Summary": "Zusammenfassung",
  "Details": "Details",
  "Stakeholders": "Beteiligte",
  "Status": "Status",
  "Owner": "Eigentümer",
  "Owner and Change Summary": "Eigentümer und Änderungszusammenfassung",
  "Date Time": "Datum/Uhrzeit",
  "Changed By": "Geändert von",
  "Action": "Aktion",
  "Workflow Action": "Workflow-Aktion",
  "Edit Item": "Element bearbeiten",
  "Edit Linked Item": "Verknüpftes Element bearbeiten",
  "Add Linked Item": "Verknüpftes Element hinzufügen",
  "CCB Completion Date": "CCB-Abschlussdatum",
  "Step": "Schritt",
  "Approved By": "Genehmigt von",
  "Completion Date": "Abschlussdatum",
  "Remaining Approvers": "Verbleibende Genehmiger",
  "Stock Quantity": "Lagerbestand",
  "Make or Buy": "Eigenfertigung oder Zukauf",
  "Total Effort Actual": "Gesamtaufwand Ist",
  "Total Effort Planned": "Gesamtaufwand Plan",
  "CCB Review Rounds": "CCB-Prüfrunden",
  "CCB Start Date": "CCB-Startdatum",
  "Fast Track": "Schnellweg",
  "Copied Tasks From Template": "Aus Vorlage kopierte Aufgaben",
  "Coordinator": "Koordinator",
  "Required Approvers": "Erforderliche Genehmiger",
  "Start Date": "Startdatum",
  "Preparation": "Vorbereitung",
  "Implemented": "Implementiert",
  "Released": "Freigegeben",
  "Perform Change": "Änderung durchführen",
  "Results Review": "Ergebnisprüfung",
  "Change Control Board Review": "Prüfung durch Änderungsgremium",
  "Components": "Komponenten",
  "Bill of Materials": "Stückliste",
  "Properties": "Eigenschaften",
  "View": "Ansicht",
  "Change Relationships": "Änderungsbeziehungen",
  "Relationships": "Beziehungen",
  "Design": "Konstruktion",
  "Item Number": "Elementnummer",
  "Part Descriptor": "Teilebeschreibung",
  "Thumbnail": "Miniaturansicht",
  "Created on": "Erstellt am",
  "Last modified on": "Zuletzt geändert am",
  "By": "Von",
  "Change Summary": "Änderungszusammenfassung",
  "Additional Owners": "Weitere Eigentümer",
  "No Additional Owners": "Keine weiteren Eigentümer",
  "General": "Allgemein",
  "Manage": "Verwalten",
  "Component": "Komponente",
  "Physical": "Physisch",
  "Custom Properties": "Benutzerdefinierte Eigenschaften",
  "Material Name": "Materialname",
  "Production": "Produktion",
  "All Confirmed": "Alle bestätigt",
  "Last Action": "Letzte Aktion",
  "Date of Last Action": "Datum der letzten Aktion",
  "Performed By": "Ausgeführt von",
  "Created On": "Erstellt am",
  "Created By": "Erstellt von",
  "Direction Type": "Richtungstyp",
  "Direct Attachments": "Direkte Anhänge",
  "Related Attachments": "Zugehörige Anhänge",
  "Upload": "Hochladen",
  "Download": "Herunterladen",
  "Bulk Download": "Massen-Download",
  "Display folders at the top": "Ordner oben anzeigen",
  "File Name": "Dateiname",
  "Ver.": "Version",
  "Type": "Typ",
  "Size": "Größe",
  "Markup": "Markup",
  "Last Updated": "Zuletzt aktualisiert",
  "By User": "Durch Benutzer",
  "No related attachments on the item.": "Für dieses Element sind keine zugehörigen Anhänge vorhanden.",
  "Part Number": "Teilenummer",
  "Category": "Kategorie",
  "Estimated Cost": "Geschätzte Kosten",
  "Manufacturer": "Hersteller",
  "Manufacturer Part Number": "Hersteller-Teilenummer",
  "Note 1": "Notiz 1",
  "Note 2": "Notiz 2",
  "Note 3": "Notiz 3",
  "Package Type": "Pakettyp",
  "Stock Number": "Bestandsnummer",
  "Unit of Measure": "Mengeneinheit",
  "Vendor": "Anbieter",
  "Cost Center": "Kostenstelle",
  "Designer": "Konstrukteur",
  "Engineer": "Ingenieur",
  "Product Line": "Produktlinie",
  "Author": "Autor",
  "Company": "Unternehmen",
  "Keywords": "Schlüsselwörter",
  "Manager": "Manager",
  "Conflict Minerals Compliant": "Konfliktmineralien-konform",
  "ERP Number": "ERP-Nummer",
  "Labor Cost": "Arbeitskosten",
  "Quality Engineer - Checked By": "Qualitätsingenieur - geprüft von",
  "REACH Compliant": "REACH-konform",
  "RoHS Compliant": "RoHS-konform",
  "Shared Link to 2D Drawing": "Freigabelink zur 2D-Zeichnung",
  "Shared Link to 3D Model": "Freigabelink zum 3D-Modell",
  "Lifecycle": "Lebenszyklus",
  "Release Letter": "Freigabekennbuchstabe",
  "Asset URN": "Asset-URN",
  "Product URN": "Produkt-URN",
  "Space Collection ID": "Space Collection-ID",
  "Created by": "Erstellt von",
  "Last Modified by": "Zuletzt geändert von",
  "Last Modified By": "Zuletzt geändert von",
  "Last Modified on": "Zuletzt geändert am",
  "Last Modified On": "Zuletzt geändert am",
  "Effectivity": "Gültigkeit",
  "Is Latest Version": "Ist neueste Version",
  "Is Working Version": "Ist Arbeitsversion",
  "Version Number": "Versionsnummer",
  "Version Timestamp": "Versionszeitstempel",
  "Last Action by": "Letzte Aktion von",
  "Last Action By": "Letzte Aktion von",
  "Last Action Date & Time": "Datum und Uhrzeit der letzten Aktion",
  "Lifecycle Transition": "Lebenszyklusübergang",
  "Workflow Item": "Workflow-Element",
  "Workflow Item Owner": "Eigentümer des Workflow-Elements",
  "Attachment Status": "Anhangsstatus",
  "Attachment Title": "Anhangstitel",
  "File Type": "Dateityp",
  "File Size": "Dateigröße",
  "Last Checked In by": "Zuletzt eingecheckt von",
  "Last Checked In By": "Zuletzt eingecheckt von",
  "Timestamp": "Zeitstempel",
  "Version": "Version",
  "Related Item": "Zugehöriges Element",
  "Related Workspace": "Zugehöriger Arbeitsbereich",
  "Relationship Type": "Beziehungstyp",
  "Requirements Management": "Anforderungsmanagement",
  "New Product Introduction": "Neue Produkteinführung",
  "Product Portfolio Management": "Produktportfoliomanagement",
  "Design and Engineering": "Konstruktion und Engineering",
  "Change Management": "Änderungsmanagement",
  "Quality Management": "Qualitätsmanagement",
  "Advanced Quality Management": "Erweitertes Qualitätsmanagement",
  "Supplier Collaboration": "Lieferantenzusammenarbeit",
  "Implementation Tracker": "Implementierungs-Tracker",
  "Reference & Templates": "Referenzen und Vorlagen",
  "Document Management": "Dokumentenmanagement",
  "Ideas": "Ideen",
  "Requirements": "Anforderungen",
  "Requirement Specifications": "Anforderungsspezifikationen",
  "Requirement Approvals": "Anforderungsgenehmigungen",
  "Requirement Validations": "Anforderungsvalidierungen",
  "Projects": "Projekte",
  "Project Phases": "Projektphasen",
  "Project Tasks": "Projektaufgaben",
  "People": "Personen",
  "Teams": "Teams",
  "Products": "Produkte",
  "Product Lines": "Produktlinien",
  "Product Categories": "Produktkategorien",
  "Portfolios": "Portfolios",
  "Checklists": "Checklisten",
  "Drawings": "Zeichnungen",
  "Design Reviews": "Konstruktionsprüfungen",
  "Design Review Tasks": "Konstruktionsprüfungsaufgaben",
  "Change Requests": "Änderungsanträge",
  "Change Tasks": "Änderungsaufgaben",
  "Problem Reports": "Problemberichte",
  "Quality Inspections": "Qualitätsprüfungen",
  "Quality Inspection Plans": "Qualitätsprüfpläne",
  "Non Conformances": "Nichtkonformitäten",
  "Corrective / Preventative Actions": "Korrektur- / Vorbeugemaßnahmen",
  "Return Merchandise Authorization": "Retourenautorisierung",
  "Claims": "Reklamationen",
  "Suppliers": "Lieferanten",
  "Audits": "Audits",
  "Supplier Corrective Action Request": "Lieferanten-Korrekturmaßnahmenanforderung",
  "Supplier Packages": "Lieferantenpakete",
  "Supplier Deliverables": "Lieferantenergebnisse",
  "Supplier Proposals": "Lieferantenvorschläge",
  "Documents": "Dokumente",
  "DCO - Approval Lists": "DCO - Genehmigungslisten",
  "Document Change Order": "Dokumentenänderungsauftrag",
  "Change Approval Templates": "Änderungsgenehmigungsvorlagen",
  "Checklist Templates": "Checklistenvorlagen",
  "Project Templates": "Projektvorlagen",
  "Supplier Package Templates": "Lieferantenpaketvorlagen",
  "Fast track submission to CCB is only possible if there are no entries in Task Planning tab": "Eine Schnellweg-Einreichung an das CCB ist nur möglich, wenn im Tab Aufgabenplanung keine Einträge vorhanden sind",
  "Start": "Starten",
  "Submit to CCB (Fast Track)": "An CCB einreichen (Schnellweg)",
  "Initiate Tasks": "Aufgaben starten",
  "Update Tasks": "Aufgaben aktualisieren",
  "Tasks Completed": "Aufgaben abgeschlossen",
  "Submit to CCB": "An CCB einreichen",
  "Approve": "Genehmigen",
  "Final Approval": "Endgültige Genehmigung",
  "Confirm": "Bestätigen",
  "Request External Review": "Externe Prüfung anfordern",
  "External Review": "Externe Prüfung",
  "External Approval Received": "Externe Genehmigung erhalten",
  "External Rejection Received": "Externe Ablehnung erhalten",
  "Initiate Additional Tasks": "Zusätzliche Aufgaben starten",
  "Return / Reject": "Zurückgeben / ablehnen",
  "Cancelled": "Abgebrochen",
  "The step Released will be skipped if there are no Confirmation users defined (neither required nor additional)": "Der Schritt Freigegeben wird übersprungen, wenn keine Bestätigungsbenutzer definiert sind (weder erforderliche noch zusätzliche)",
  "If Customer Approval is required per details of the Change Order, this status becomes mandatory after final CCB approval is done. In this case, the selected lifecycle changes will not be applied to the affected items before completion of this review.": "Wenn gemäß den Details des Änderungsauftrags eine Kundengenehmigung erforderlich ist, wird dieser Status nach der endgültigen CCB-Genehmigung verpflichtend. In diesem Fall werden die ausgewählten Lebenszyklusänderungen erst nach Abschluss dieser Prüfung auf die betroffenen Elemente angewendet.",
  "When Change Orders get cancelled, any related Change Task still being in work will be cancelled as well. Cancellation is possible for the process owner in the initial status and for the Change Coordinator before the CCB review": "Wenn Änderungsaufträge abgebrochen werden, werden auch alle zugehörigen Änderungsaufgaben, die noch in Bearbeitung sind, abgebrochen. Ein Abbruch ist für den Prozesseigentümer im Anfangsstatus und für den Änderungskoordinator vor der CCB-Prüfung möglich",
  "Engineering Project Templates": "Engineering-Projektvorlagen",
  "Project Template": "Projektvorlage",
  "Template Activities": "Vorlagenaktivitäten",
  "Template Activities (0)": "Vorlagenaktivitäten (0)",
  "Template Tasks": "Vorlagenaufgaben",
  "Template Files": "Vorlagendateien",
  "Header": "Kopfbereich",
  "Project Team Members": "Projektteammitglieder",
  "Milestones": "Meilensteine",
  "When Milestones Finish": "Wenn Meilensteine abgeschlossen sind",
  "Name": "Name",
  "Assignee": "Bearbeiter",
  "Offset (days)": "Versatz (Tage)",
  "Offset to Finish (days)": "Versatz bis Abschluss (Tage)",
  "Auto Start": "Automatischer Start",
  "Depends On": "Abhängig von",
  "Start After": "Start nach",
  "Finish Until": "Abschluss bis",
  "Team": "Team",
  "Users": "Benutzer",
  "Reviewer": "Prüfer",
  "Project Management": "Projektmanagement",
  "Mechanical Engineering": "Maschinenbau",
  "Process Engineering": "Prozesstechnik",
  "Purchasing": "Einkauf",
  "Add": "Hinzufügen",
  "Remove": "Entfernen",
  "Change Owner": "Eigentümer ändern",
  "Edit Additional Owners": "Weitere Eigentümer bearbeiten",
  "User": "Benutzer",
  "Disable to enable updates": "Deaktivieren, um Aktualisierungen zu ermöglichen",
  "Set Inactive": "Auf inaktiv setzen",
  "Set Active": "Auf aktiv setzen",
  "Create": "Erstellen",
  "Definition": "Definition",
  "Active": "Aktiv",
  "Inactive": "Inaktiv",
  "WORKFLOW HISTORY": "WORKFLOW-VERLAUF",
  "Import Tool": "Importwerkzeug",
  "All transitions are only possible for the (additional) template owners": "Alle Übergänge sind nur für die (zusätzlichen) Vorlageneigentümer möglich",
  "A template can only be selected for new projects if it is in status Active": "Eine Vorlage kann nur für neue Projekte ausgewählt werden, wenn sie den Status Aktiv hat",
  "Predefine responsibility of your project by mapping the activities' teams to the given users. This default still can be changed in context of each project.": "Definieren Sie die Verantwortlichkeiten Ihres Projekts vorab, indem Sie die Teams der Aktivitäten den angegebenen Benutzern zuordnen. Diese Vorgabe kann im Kontext jedes Projekts weiterhin geändert werden.",
  "The offsets are used to set the planned completion dates of your project milestones automatically. Enable Auto Start for the activities that should be started automatically at project start.": "Die Versätze werden verwendet, um die geplanten Abschlussdaten Ihrer Projektmeilensteine automatisch festzulegen. Aktivieren Sie Automatischer Start für Aktivitäten, die beim Projektstart automatisch gestartet werden sollen.",
  "Start all activities for the next milestone and/or any activity that follows the completed milestone (which includes the kickoff)": "Alle Aktivitäten für den nächsten Meilenstein und/oder jede Aktivität starten, die auf den abgeschlossenen Meilenstein folgt (einschließlich Kickoff)",
  "Engineering Projects": "Engineering-Projekte",
  "Engineering Project": "Engineering-Projekt",
  "Files": "Dateien",
  "Gantt": "Gantt",
  "In Work": "In Bearbeitung",
  "Template": "Vorlage",
  "Schedule From": "Zeitplan ab",
  "Kickoff Date": "Kickoff-Datum",
  "Timeline": "Zeitachse",
  "Kickoff (Project Start Date)": "Kickoff (Projektstartdatum)",
  "Project Schedule": "Projektzeitplan",
  "Use the Planned Completion dates at project creation to define your project schedule. Later adjustments can be performed at any time using the Gantt tab.": "Verwenden Sie beim Erstellen des Projekts die geplanten Abschlussdaten, um den Projektzeitplan zu definieren. Spätere Anpassungen können jederzeit über den Gantt-Tab vorgenommen werden.",
  "Activities": "Aktivitäten",
  "Planned Completion": "Geplanter Abschluss",
  "Expected Completion": "Erwarteter Abschluss",
  "Actual Completion": "Tatsächlicher Abschluss",
  "Duration": "Dauer",
  "Actual Efforts (h)": "Tatsächlicher Aufwand (h)",
  "KPIs": "KPIs",
  "Status Report": "Statusbericht",
  "Next Milestone": "Nächster Meilenstein",
  "Next Milestone Date": "Datum des nächsten Meilensteins",
  "Last Plan Update": "Letzte Planaktualisierung",
  "Last Plan Update Comment": "Kommentar zur letzten Planaktualisierung",
  "Last Plan Update Comments": "Kommentare zur letzten Planaktualisierung",
  "Total Duration (d)": "Gesamtdauer (d)",
  "Total Effort (h)": "Gesamtaufwand (h)",
  "Automatic KPIs": "Automatische KPIs",
  "Scope": "Umfang",
  "Business Unit": "Geschäftsbereich",
  "Industry": "Branche",
  "Customer": "Kunde",
  "Product": "Produkt",
  "Project Members": "Projektmitglieder",
  "Set the members of this project to get tasks assigned automatically by assigned team": "Legen Sie die Mitglieder dieses Projekts fest, damit Aufgaben automatisch über das zugewiesene Team zugewiesen werden",
  "Key Deliverables": "Wichtige Ergebnisse",
  "Reference": "Referenz",
  "Comments": "Kommentare",
  "Specification": "Spezifikation",
  "Feasibility Study": "Machbarkeitsstudie",
  "Design FMEA": "Design-FMEA",
  "Activity Contents": "Aktivitätsinhalte",
  "Resources": "Ressourcen",
  "Feasibility": "Machbarkeit",
  "Risks": "Risiken",
  "Current Status": "Aktueller Status",
  "Status Comments": "Statuskommentare",
  "Workflow Comments": "Workflow-Kommentare",
  "Closure": "Abschluss",
  "M5 Plan Deviation": "M5-Planabweichung",
  "Lessons Learned": "Erfahrungen",
  "Template Update Proposal": "Vorschlag zur Vorlagenaktualisierung",
  "Help improving project execution by capturing relevant information upon project closure (Lessons Learned are required)": "Verbessern Sie die Projektausführung, indem Sie beim Projektabschluss relevante Informationen erfassen (Erfahrungen sind erforderlich)",
  "Title/Item": "Titel/Element",
  "End Date": "Enddatum",
  "Predecessor": "Vorgänger",
  "Progress %": "Fortschritt %",
  "Days": "Tage",
  "Weeks": "Wochen",
  "Months": "Monate",
  "Quarters": "Quartale",
  "Years": "Jahre",
  "Auto-Fit": "Automatisch anpassen",
  "Submit for Approval": "Zur Genehmigung einreichen",
  "Approval": "Genehmigung",
  "Return": "Zurückgeben",
  "Planning": "Planung",
  "Begin": "Beginnen",
  "Finish": "Beenden",
  "Capture Lessons Learned": "Erfahrungen erfassen",
  "Completed": "Abgeschlossen",
  "Cancel Project": "Projekt abbrechen",
  "Update Schedule & Send Notifications": "Zeitplan aktualisieren und Benachrichtigungen senden",
  "If users have project approval permission, they can begin projects directly. Otherwise, they must submit the project for approval first. All users with project approval role then can approve the given project.": "Wenn Benutzer über die Berechtigung zur Projektgenehmigung verfügen, können sie Projekte direkt beginnen. Andernfalls müssen sie das Projekt zuerst zur Genehmigung einreichen. Alle Benutzer mit der Projektgenehmigungsrolle können das jeweilige Projekt anschließend genehmigen.",
  "When projects get cancelled, the project and all activities will be archived automatically and team members will be notified.": "Wenn Projekte abgebrochen werden, werden das Projekt und alle Aktivitäten automatisch archiviert und die Teammitglieder benachrichtigt.",
  "Item": "Element",
  "Workspace": "Arbeitsbereich",
  "Add Project Item": "Projektelement hinzufügen",
  "Add Relationship": "Beziehung hinzufügen",
  "Workflow action": "Workflow-Aktion",
  "Workflow action: Start": "Workflow-Aktion: Starten",
  "Create Item": "Element erstellen",
  "This item was created as specific revision": "Dieses Element wurde als spezifische Revision erstellt",
  "Relationship added to item:": "Beziehung zu Element hinzugefügt:",
  "Archive": "Archivieren",
  "Clone": "Klonen",
  "Create New Item": "Neues Element erstellen",
  "Gantt Chart:": "Gantt-Diagramm:",
  "Time Scale:": "Zeitskala:",
  "Week": "Woche",
  "Uni-Directional": "Unidirektional",
  "Uni-directional": "Unidirektional",
  "Bi-Directional": "Bidirektional",
  "Bi-directional": "Bidirektional",
  "Engineering Project Activities": "Projektaufgaben",
  "Project Activity": "Projektaktivität",
  "Sub Tasks": "Unteraufgaben",
  "Workflow": "Workflow",
  "Effort": "Aufwand",
  "Project Number": "Projektnummer",
  "ID": "ID",
  "Due Date": "Fälligkeitsdatum",
  "Activity Type": "Aktivitätstyp",
  "Parent Activity": "Übergeordnete Aktivität",
  "Assignment": "Zuweisung",
  "Team Members": "Teammitglieder",
  "Additional Assignees": "Weitere Bearbeiter",
  "Days Remaining": "Verbleibende Tage",
  "Last Update": "Letzte Aktualisierung",
  "Last Comment": "Letzter Kommentar",
  "Real Time Status": "Echtzeitstatus",
  "Planned": "Geplant",
  "Expected Dates": "Erwartete Termine",
  "Actual Dates": "Ist-Termine",
  "Plan Deviation": "Planabweichung",
  "In Plan": "Im Plan",
  "Related Milestones": "Zugehörige Meilensteine",
  "Duration [days]": "Dauer [Tage]",
  "Workflow Comments History": "Verlauf der Workflow-Kommentare",
  "Comments Log": "Kommentarprotokoll",
  "Others": "Sonstige",
  "Percent Complete": "Prozent abgeschlossen",
  "Total Effort": "Gesamtaufwand",
  "Requested": "Angefordert",
  "On Hold": "Zurückgestellt",
  "Review": "Prüfung",
  "Submit to team": "An Team einreichen",
  "Set on hold": "Zurückstellen",
  "Set On Hold": "Zurückstellen",
  "Accept": "Annehmen",
  "Accept & Continue": "Annehmen und fortfahren",
  "Submit for Review": "Zur Prüfung einreichen",
  "Set Progress 10%": "Fortschritt auf 10% setzen",
  "Set Progress 20%": "Fortschritt auf 20% setzen",
  "Set Progress 25%": "Fortschritt auf 25% setzen",
  "Set Progress 40%": "Fortschritt auf 40% setzen",
  "Set Progress 50%": "Fortschritt auf 50% setzen",
  "Set Progress 60%": "Fortschritt auf 60% setzen",
  "Set Progress 75%": "Fortschritt auf 75% setzen",
  "Set Progress 80%": "Fortschritt auf 80% setzen",
  "Set Progress 90%": "Fortschritt auf 90% setzen",
  "Single activities cannot be submitted. They get submitted to the team during Project start or Milestone start and also during Project / Milestone schedule updates": "Einzelne Aktivitäten können nicht eingereicht werden. Sie werden beim Projektstart oder Meilensteinstart sowie bei Aktualisierungen des Projekt- / Meilensteinzeitplans an das Team eingereicht",
  "Event Type": "Ereignistyp",
  "Notification Event": "Benachrichtigungsereignis",
  "Groups To Notify On Workflow Action": "Bei Workflow-Aktion zu benachrichtigende Gruppen",
  "Users To Notify On Workflow Action": "Bei Workflow-Aktion zu benachrichtigende Benutzer",
  "Date": "Datum",
  "Effort (hours)": "Aufwand (Stunden)",
  "Comment": "Kommentar",
  "Total": "Gesamt",
  "All team members will be asked to accept the activity after Submit. Once the first member accepts, the activity will be assigned to this user and removed from the other members' list.": "Alle Teammitglieder werden nach dem Einreichen aufgefordert, die Aktivität anzunehmen. Sobald das erste Mitglied sie annimmt, wird die Aktivität diesem Benutzer zugewiesen und aus der Liste der anderen Mitglieder entfernt.",
  "References to Project and Parent Activity are set automatically during project start or schedule updates initiated by the Project Manager": "Referenzen auf Projekt und übergeordnete Aktivität werden beim Projektstart oder bei vom Projektmanager gestarteten Zeitplanaktualisierungen automatisch gesetzt",
  "Change Order Number": "Änderungsauftragsnummer",
  "Approved (Closed)": "Genehmigt (geschlossen)",
  "Due Dates": "Fälligkeitstermine",
  "Due Dates (0)": "Fälligkeitstermine (0)",
  "Approvers": "Genehmiger",
  "Reason for Change": "Änderungsgrund",
  "Reviewers": "Prüfer",
  "Reviewed By": "Geprüft von",
  "Remaining Reviewers": "Verbleibende Prüfer",
  "Statistics": "Statistiken",
  "Approval Path": "Genehmigungspfad",
  "Time to Completion": "Zeit bis Abschluss",
  "Time to Completion (Hours)": "Zeit bis Abschluss (Stunden)",
  "Time to Completion (Days)": "Zeit bis Abschluss (Tage)",
  "Month Completed": "Abschlussmonat",
  "Year Completed": "Abschlussjahr",
  "Fast Track Approval": "Schnellfreigabe (Genehmigungs-Bypass)",
  "Bypass Review & Approve": "Prüfung überspringen und genehmigen",
  "Initiate": "Einleiten",
  "Open": "Offen",
  "Submit to Work": "Arbeit starten",
  "Work": "Arbeit",
  "Submit to Review": "Zur Genehmigungsprüfung einreichen",
  "Approve & Close": "Genehmigen und schließen",
  "Cancel Change": "Änderung abbrechen",
  "Withdraw to Open": "Zurück auf Offen setzen",
  "Fast Track to Review": "Zur Genehmigungsprüfung einreichen",
  "Return to Open": "Zurück auf Offen setzen",
  "Product Ideation": "Produktideenmanagement",
  "Product Development": "Produktentwicklung",
  "Innovation Projects": "Innovationsprojekte",
  "Items": "Stücklisten und Elemente",
  "Innovation Deliverables": "Innovationsergebnisse",
  "Sprint Activities": "Sprint-Aktivitäten",
  "Quick Releases": "Schnellfreigaben",
  "Manufacturer P/N": "Hersteller-P/N",
  "Spare Parts Requests": "Ersatzteilanforderungen",
  "Approval Lists": "Genehmigungslisten",
  "Product Category": "Produktkategorie",
  "New Products": "Neue Produkte",
  "Image": "Bild",
  "Product Catalog Images": "Produktkatalogbilder",
  "Product Catalog Definition": "Produktkatalogdefinition",
  "English": "Englisch",
  "Spanish": "Spanisch",
  "French": "Französisch",
  "German": "Deutsch",
  "Marketing Name": "Marketingname",
  "Marketing Text": "Marketingtext",
  "Product Year": "Produktjahr",
  "Class": "Klasse",
  "Planned Start of Sales": "Geplanter Verkaufsstart",
  "Volume": "Volumen",
  "ASP": "Durchschnittlicher Verkaufspreis (ASP)",
  "Revenue": "Umsatz",
  "Days Left": "Verbleibende Tage",
  "Average:": "Durchschnitt:",
  "Total:": "Gesamt:",
  "New": "Neu",
  "Proposal": "Vorschlag",
  "Submit": "Einreichen",
  "Product Selection": "Produktauswahl",
  "Start Development": "Entwicklung starten",
  "Initiate Product Launch": "Produkteinführung einleiten",
  "Product Launch": "Produkteinführung",
  "Launch Product Sales": "Produktverkauf starten",
  "Sales": "Verkauf",
  "End Product Sales": "Produktverkauf beenden",
  "Maintenance": "Wartung",
  "Set EOL": "EOL festlegen",
  "End of Life": "Ende des Lebenszyklus (EOL)",
  "Checklists may be defined for the key states. Only if all checks in the given checklist are confirmed, the product can proceed in its lifecycle. If a checklist is required for the current status, one can open it with the given button in the Product tab.": "Für die wichtigsten Status können Checklisten definiert werden. Nur wenn alle Prüfungen in der jeweiligen Checkliste bestätigt sind, kann das Produkt im Lebenszyklus fortfahren. Wenn für den aktuellen Status eine Checkliste erforderlich ist, kann sie über die entsprechende Schaltfläche im Produkt-Tab geöffnet werden.",
  "Product Variants": "Produktvarianten",
  "Sequence": "Sequenz",
  "Target Review Date": "Zieldatum der Prüfung",
  "Design Data": "Konstruktionsdaten",
  "Reviewers and Review Findings": "Prüfer und Prüfergebnisse",
  "Pending Reviewers": "Ausstehende Prüfer",
  "Issues": "Probleme",
  "Concerns": "Bedenken",
  "Alternatives": "Alternativen",
  "Deficiencies": "Mängel",
  "Review Images": "Prüfbilder",
  "Review Closing": "Prüfabschluss",
  "Required Confirmation": "Erforderliche Bestätigung",
  "Distribution List": "Verteilerliste",
  "Followup Review": "Folgeprüfung",
  "Followup Review Date": "Datum der Folgeprüfung",
  "Confirmation Status": "Bestätigungsstatus",
  "Pending Confirmations": "Ausstehende Bestätigungen",
  "Confirmation Date": "Bestätigungsdatum",
  "Rework": "Nacharbeit",
  "Rework Required": "Nacharbeit erforderlich",
  "Related Tasks": "Zugehörige Aufgaben",
  "Pending Tasks": "Ausstehende Aufgaben",
  "Rework Details": "Nacharbeitsdetails",
  "Related Reviews": "Zugehörige Prüfungen",
  "Preceding Design Review": "Vorherige Konstruktionsprüfung",
  "Followup Design Review": "Folge-Konstruktionsprüfung",
  "Link": "Link",
  "Rework Tasks Count": "Anzahl der Nacharbeitsaufgaben",
  "Actual Review Date": "Tatsächliches Prüfdatum",
  "Review Date Deviation": "Abweichung des Prüfdatums",
  "Design Review": "Konstruktionsprüfung",
  "Design Review (Details)": "Konstruktionsprüfung (Details)",
  "Tasks Planning": "Aufgabenplanung",
  "Tasks Schedule": "Aufgabenzeitplan",
  "Assign to Coordinator": "Koordinator zuweisen",
  "Begin Review": "Prüfung beginnen",
  "In Progress": "In Bearbeitung",
  "Close Review": "Prüfung schließen",
  "Confirmation": "Bestätigung",
  "Finish review (no rework)": "Prüfung abschließen (keine Nacharbeit)",
  "Finish review and start rework": "Prüfung abschließen und Nacharbeit starten",
  "All tasks completed": "Alle Aufgaben abgeschlossen",
  "Reviewers and Coordinator to optionally capture corrective tasks in the \"Task Planning\" tab to derive Design Review Tasks for rework": "Prüfer und Koordinator können optional im Tab \"Aufgabenplanung\" Korrekturaufgaben erfassen, um Konstruktionsprüfungsaufgaben für Nacharbeiten abzuleiten",
  "All selected Confirmations have to confirm the Design Review findings and tasks planned. If no Confirmations are defined, this step will be skipped automatically.": "Alle ausgewählten Bestätiger müssen die Ergebnisse der Konstruktionsprüfung und die geplanten Aufgaben bestätigen. Wenn keine Bestätiger definiert sind, wird dieser Schritt automatisch übersprungen.",
  "Design Review is Completed when all Design Review tasks are completed or if no corrective tasks have been defined.": "Die Konstruktionsprüfung ist abgeschlossen, wenn alle Konstruktionsprüfungsaufgaben abgeschlossen sind oder wenn keine Korrekturaufgaben definiert wurden.",
  "Pending": "Ausstehend",
  "Set Complete": "Auf abgeschlossen setzen",
  "Complete": "Abschließen",
  "Disabled": "Deaktiviert",
  "Enable": "Aktivieren",
  "Enabled": "Aktiviert",
  "Disable for update": "Für Aktualisierung deaktivieren",
  "Product Name Prefix": "Produktnamen-Präfix",
  "If a prefix is defined, it will be reused for generating the numbers for new related products": "Wenn ein Präfix definiert ist, wird es zur Nummerngenerierung für neue zugehörige Produkte wiederverwendet",
  "Product Lifecycle Defaults": "Produktlebenszyklus-Standards",
  "Development Start": "Entwicklungsstart",
  "Start of Sales": "Verkaufsstart",
  "End of Sales": "Verkaufsende",
  "Milestone Offset (d)": "Meilensteinversatz (d)",
  "Required Approver": "Erforderlicher Genehmiger",
  "Milestones & Checklists": "Meilensteine und Checklisten",
  "Related Data & Processes": "Zugehörige Daten und Prozesse",
  "Product Assessment": "Produktbewertung",
  "Product Marketing": "Produktmarketing",
  "Sustainability": "Nachhaltigkeit",
  "Process Template": "Prozessvorlage",
  "Business Objectives": "Geschäftsziele",
  "Key Requirements": "Kernanforderungen",
  "Product Class": "Produktklasse",
  "Real Time KPIs": "Echtzeit-KPIs",
  "Planned Date": "Geplantes Datum",
  "Actual Date": "Tatsächliches Datum",
  "Idea": "Idee",
  "Requirement": "Anforderung",
  "NPI Project": "NPI-Projekt",
  "Engineering BOM": "Engineering BOM (EBOM)",
  "Manufacturing BOM": "Manufacturing BOM (MBOM)",
  "Assessment": "Bewertung",
  "Innovation (25%)": "Innovation (25%)",
  "Strategic Value (10%)": "Strategischer Wert (10%)",
  "Competitiveness (10%)": "Wettbewerbsfähigkeit (10%)",
  "First Year Plan": "Plan für das erste Jahr",
  "Actuals": "Ist-Werte",
  "Difference": "Differenz",
  "Achievements": "Zielerreichung",
  "Retail ASP ($)": "Einzelhandels-ASP ($)",
  "Product Cost ($)": "Produktkosten ($)",
  "Gross Margin (%)": "Bruttomarge (%)",
  "Carbon Emissions": "Kohlenstoffemissionen",
  "Recycling Percentage": "Recyclingquote",
  "Plastic Waste": "Kunststoffabfall",
  "Sustainability Certificates": "Nachhaltigkeitszertifikate",
  "Impact Per Unit": "Auswirkung pro Einheit",
  "Workflow State": "Workflow-Status",
  "Milestone Event": "Meilensteinereignis",
  "Target Date": "Zieldatum",
  "+/- Days From Target Date": "+/- Tage vom Zieldatum",
  "Warning Days Before": "Warnungstage vorher",
  "Workflow Progress (%)": "Workflow-Fortschritt (%)",
  "Region": "Region",
  "Target Launch": "Ziel-Launch",
  "BOM": "BOM",
  "NPI": "NPI",






"Where Used": "Wo verwendet",
"Manufacturing Instructions": "Fertigungsanweisungen",
"Sourcing": "Beschaffung",
"Icon": "Symbol",
"Actions": "Aktionen",
"Open in Vault": "In Vault öffnen",
"Open in Vault Thin Client": "Im Vault Thin Client öffnen",

"PDM Data": "PDM-Daten",
"Technical Details": "Technische Details (Technical Details)",
"Classification": "Klassifizierung",
"Classification Summary": "Klassifizierungsübersicht",
"Procurement": "Beschaffung",
"Sourcing Summary": "Beschaffungsübersicht",
"Manufacturing BOM (MBOM)": "Fertigungsstückliste (MBOM)",
"Quality Inspection": "Qualitätsprüfung",
"Compliance": "Compliance",
"Other": "Sonstiges",

"Revision": "Revision",
"Revision Notes": "Revisionsnotizen",
"File Revision / Version": "Dateirevision / Version",
"File Format": "Dateiformat",
"Location": "Speicherort",
"Responsible Designer": "Zuständiger Konstrukteur (Responsible Designer)",
"Last Modification Date": "Letztes Änderungsdatum",
"Vault Name": "Vault-Name",
"Category Glyph": "Kategoriesymbol (Category Glyph)",
"Primary File": "Primärdatei",
"Detail": "Detail",

"Unit": "Einheit",
"Material": "Material",
"Weight": "Gewicht",
"Spare Wear Part": "Ersatz-Verschleißteil (Spare Wear Part)",
"Length": "Länge",
"Width": "Breite",
"Height": "Höhe",
"Dimensions (LxWxH)": "Abmessungen (LxBxH)",

"Top Level Class": "Oberste Klassifizierung",
"Class Path": "Klassifizierungspfad",
"Class Name": "Klassifizierungsname",
"Classification Properties": "Klassifizierungseigenschaften",

"Make": "Eigenfertigung",
"Long Lead Time": "Lange Lieferzeit",
"Pending Packages": "Ausstehende Pakete (Pending Packages)",
"Has Pending Packages": "Hat ausstehende Pakete",
"Maker P/N": "Hersteller-P/N",
"Country": "Land",
"Reference MPN": "Referenz-MPN",
"Additional MPNs": "Zusätzliche MPNs",
"Serial Number": "Seriennummer",

"Min": "Min.",
"Default Quote": "Standardangebot",
"Max": "Max.",
"Potential Savings": "Geschätzte Einsparungen",
"Potential Savings (%)": "Geschätzte Einsparungen (%)",
"Graph": "Diagramm",
"Unit Cost": "Stückkosten",
"Lead Time (d)": "Lieferzeit (Tage)",

"EBOM": "EBOM",
"MBOM": "MBOM",
"Last MBOM Sync": "Letzte MBOM-Synchronisierung",
"Last MBOM User": "Letzter MBOM-Benutzer",
"Transformation": "Umwandlung (Transformation)",
"Process Code": "Prozesscode",
"End Item": "Endelement",
"Matches MBOM": "Entspricht MBOM",
"Ignore in MBOM": "In MBOM ignorieren",
"Options": "Optionen",

"Inspection Required": "Prüfung erforderlich (Inspection Required)",
"Inspection Plans": "Prüfpläne (Inspection Plans)",
"Latest Inspection": "Letzte Prüfung (Latest Inspection)",
"Latest QI Result": "Letztes QI-Ergebnis (Latest QI Result)",
"QI Flag": "QI-Kennzeichen",
"Measured Weight": "Gemessenes Gewicht",
"Non-Conformances": "Nichtkonformitäten",

"RoHS": "RoHS",
"REACH": "REACH",
"Conflict Minerals": "Konfliktmineralien",
"Unknown": "Unbekannt",
"ERP Cost": "ERP-Kosten",
"ERP Link": "ERP-Link",

"BOM Fields": "BOM-Felder",
"Quantity": "Menge",
"Revision Pinning": "Revisionsfixierung",
"Units": "Einheiten",
"BOM Make or Buy": "BOM Eigenfertigung oder Zukauf",
"Est. Total Cost": "Geschätzte Gesamtkosten",
"Is EBOM Item": "Ist EBOM-Element",
"Lead Time": "Lieferzeit",
"Lead Time Max": "Max. Lieferzeit",
"Lead Time Min": "Min. Lieferzeit",
"Maximum Recycling Percentage [%]": "Maximaler Recyclinganteil [%]",
"Minimum Recycling Percentage [%]": "Minimaler Recyclinganteil [%]",
"Ref Des": "Referenzbezeichnung (Ref Des)",
"Row Order": "Zeilenreihenfolge",
"Source": "Quelle",
"Total Carbon Emissions [grams]": "Gesamte Kohlenstoffemissionen [Gramm]",
"Total Cost": "Gesamtkosten",
"Total Cost Max": "Maximale Gesamtkosten",
"Total Cost Min": "Minimale Gesamtkosten",
"Total Measured Weight [kilograms]": "Gesamtes gemessenes Gewicht [Kilogramm]",
"Total Plastic Waste [grams]": "Gesamter Kunststoffabfall [Gramm]",
"Total Potential Carbon Savings [grams]": "Gesamte potenzielle Kohlenstoffeinsparungen [Gramm]",
"Total Weight [kilograms]": "Gesamtgewicht [Kilogramm]",

"Instructions": "Anweisungen",
"Duration (s)": "Dauer (s)",
"Repetitions": "Wiederholungen",
"Tools": "Werkzeuge",
"Last MPN Sync": "Letzte MPN-Synchronisierung",
"MPN": "MPN",
"MPN ID": "MPN-ID",
"Unreleased": "Nicht freigegeben",







"Quality Inspection Plans": "Qualitätsprüfpläne (Quality Inspection Plans)",
"QIP Details": "QIP-Details (QIP Details)",
"Measurements": "Messungen",
"Sampling Process": "Stichprobenprozess",
"Images & Photos": "Bilder und Fotos",

"Inspection Type": "Prüfart",
"Inspected Item": "Geprüftes Element",
"Notes": "Notizen",
"Lot Size": "Losgröße (lot size)",
"AQL": "AQL",
"Inspection Level": "Prüfkriterium",
"Sampling Method": "Stichprobenmethode",
"Sample Size Code": "Stichprobengrößencode",
"Samples Size": "Stichprobengröße",
"Sample Size": "Stichprobengröße",
"Maximum Failures": "Maximale Fehleranzahl",
"Remarks": "Bemerkungen",

"Average": "Durchschnitt",
"Measurement Device": "Messgerät",
"Nominal": "Nennwert",
"Tol (-)": "Tol. (-)",
"Tol (+)": "Tol. (+)",

"In Use": "In Verwendung",
"Approve for Use": "Zur Verwendung freigeben",
"Set Obsolete": "Als obsolet festlegen",
"Obsolete": "Obsolet",








"Non-Conformances": "Nichtkonformitäten (Non-Conformances)",
"Non Conformance": "Nichtkonformitätsdetails",
"Severity": "Schweregrad (Severity)",
"Non-Conforming Item": "Nichtkonformes Element",
"Related Supplier": "Zugehöriger Lieferant",
"Order Number": "Bestellnummer",
"Originated By": "Erstellt von (Originated By)",
"Spawned By": "Abgeleitet von",

"Business Impact": "Geschäftsauswirkung",
"Containment Action": "Vorläufige Maßnahme (Containment Action)",
"Initiate CAPA": "CAPA starten",
"Disposition": "Entscheidung zur Maßnahme (Disposition)",
"Disposition Approver": "Genehmiger der Maßnahme",
"Disposition Notes": "Notizen zur Maßnahme",

"Creation": "Erstellung",
"Completed By": "Abgeschlossen von",
"Closing": "Abschluss",
"Closing Date": "Abschlussdatum",
"Related CAPA": "Zugehörige CAPA",

"Identification In Progress": "Identifikation in Bearbeitung",
"Under Review": "In Prüfung",
"Disposition In Progress": "Maßnahmenentscheidung in Bearbeitung",
"CAPA In Progress": "CAPA in Bearbeitung",
"CAPA Complete": "CAPA abgeschlossen",
"Closed": "Geschlossen",

"Submit For Review": "Zur Prüfung einreichen",
"Approve for Disposition": "Maßnahmenentscheidung genehmigen",
"Reminder notifications are sent every 3 days automatically 5 times. After 20 days, the process is returned automatically.": "Erinnerungsbenachrichtigungen werden alle 3 Tage automatisch bis zu 5 Mal gesendet. Nach 20 Tagen wird der Prozess automatisch zurückgegeben.",









"CAPA": "Korrektur- und Vorbeugungsmaßnahmen (CAPA)",
"Corrective Action": "Korrekturmaßnahme (Corrective Action)",
"Preventive Action": "Vorbeugungsmaßnahme (Preventive Action)",
"Preventative Action": "Vorbeugungsmaßnahme (Preventative Action)",

"Originated": "Angelegt (Originated)",
"Definition": "Definition (Define)",
"Measurement": "Messung (Measure)",
"Analysis": "Analyse (Analyze)",
"Improvement": "Verbesserung (Improve)",
"Control": "Steuerung (Control)",
"Closed": "Geschlossen",
"Cancelled": "Abgebrochen",

"Submit": "Einreichen",
"Cancel": "Abbrechen",
"Close": "Schließen",

"Proceed to Measurement": "Zur Messphase fortfahren",
"Proceed to Analysis": "Zur Analysephase fortfahren",
"Proceed to Improvement": "Zur Verbesserungsphase fortfahren",
"Proceed to Control": "Zur Steuerungsphase fortfahren",

"Return to Definition": "Zur Definitionsphase zurückgeben",
"Return to Measurement": "Zur Messphase zurückgeben",
"Return to Analysis": "Zur Analysephase zurückgeben",
"Return to Improvement": "Zur Verbesserungsphase zurückgeben",

"CAPA In Progress": "CAPA in Bearbeitung",
"CAPA Complete": "CAPA abgeschlossen",




};


// ─── Workflow progress chips – never translate these ─────────────────────────

const PROTECTED_WORKFLOW_CHIPS = new Set(['NEW', 'PERFORM', 'CCB', 'REL']);

// ─── Strong blocklist: CSS selectors whose subtree must never be translated ───

const BLOCKLIST_SELECTORS = [
  '#fmdlo-inline-language-switcher',
  '#fmdlo-inline-language-switcher *',
  'input',
  'textarea',
  '[contenteditable="true"]',
  '.itemviewer-header-row2 h1',
  '.field-selector-truncation.link-field-ws',
  '.plm-item-detail-field-value .plm-paragraph-field',
  '.plm-item-detail-field-value .field-error',
  '.user-profile-summary-link',
  '.plm-user-cell',
  '.picklist-selected-title',
  '.picklist-selected-version',
  '.picklist-not-linked-element',
  '.react-select__option',
  '.react-select__single-value',
  '.react-select__multi-value',
  'view-change-log .changelog-old-value',
  'view-change-log .changelog-new-value',
  'view-change-log td:nth-child(1)',
  'view-change-log td:nth-child(2)',
  'view-change-log .changelog-details-description'
];

// ─── Allowlist: selectors where translation is safe ──────────────────────────

const ALLOWLIST_SELECTORS = [
  // Main / header UI
  '.hamburger-menu-item p',
  '.plm-checkbox-label',
  '#fusion-header-search input[placeholder]',
  '.search-magnifying-glass-container input[placeholder]',
  '.switch-label label',
  '.flyout-item-title',
  '.flyout-item-description',
  '#footer-privacy-policy a',
  '#footer-terms-and-conditions a',
  // Workspace / table UI
  '.htCore thead .header',
  '.views-switcher-content--header button',
  '.views-switcher-item--title-btn button',
  '.workspace-item-counter span',
  '.plm-filter-column p',
  '.plm-export',
  // Breadcrumb / tabs
  '.bread-crumb-wrapper a',
  '#item-tabs a',
  '.df-tab-menu-dropdown a',
  '.df-dropdown-toggle',
  // Item header UI
  '.item-header-workflow-label .itemHeaderText',
  '.item-header-icons .itemHeaderText',
  '.plm-workflow-transition button',
  'button[title]',
  'button[aria-label]',
  // Item Details UI
  '#command-bar-react button',
  '.field-label-value',
  '[name="section-header"] span',
  '.plm-matrix thead th span',
  '.plm-item-detail-matrix-field-row-name',
  // Owner / change summary labels
  '.plm-owner-and-change-summary-content--row--cell--label span',
  '.plm-user-cell--column--date--label',
  '.plm-user-cell--column--user--label',
  // Change Log conservative allowlist
  'view-change-log .htCore thead .header',
  'view-change-log td:nth-child(3) .tooltip-field-ws',
  'view-change-log .changelog-item-label',

  // Generic grid/table header cells and nested header label elements.
  // Headers only — body cells are still protected by BLOCKLIST + heuristics.
  'thead th',
  'thead th span',
  'thead th div',
  '[role="columnheader"]',
  '[role="columnheader"] span',
  '[role="columnheader"] div',
  '.htCore thead th',
  '.htCore thead th span',
  '.htCore thead .header span',
  '.plm-matrix thead th',
  '.ui-grid-header-cell',
  '.ui-grid-header-cell span',
  '.ui-grid-header-cell-label',
  '.slick-header-column',
  '.slick-header-column span',
  '.slick-header-column div',
  '.ag-header-cell',
  '.ag-header-cell span',
  '.ag-header-cell-text',
  '[class*="gantt"] [role="columnheader"]',
  '[class*="gantt"] thead th',
  '[class*="Gantt"] [role="columnheader"]',
  '[class*="Gantt"] thead th'
];

// ─── Workflow map selectors (narrow scope to map area only) ──────────────────

const WORKFLOW_MAP_CONTAINER_SELECTORS = [
  '[data-testid*="workflow"]',
  '[data-testid*="Workflow"]',
  '[class*="workflow"]',
  '[id*="workflow"]',
  '[class*="Workflow"]',
  '[id*="Workflow"]',
  '.workflow-map',
  '.workflowMap',
  '.workflow-container',
  '.workflowContainer'
];

// Workflow-note-like containers (only translated when inside a workflow map container)
const WORKFLOW_NOTE_SELECTORS = [
  '[class*="note"]',
  '[class*="annotation"]',
  '[class*="comment"]',
  '[class*="tooltip"]',
  'foreignObject div',
  'foreignObject span'
];

// ─── Record-data heuristics ───────────────────────────────────────────────────

const RECORD_ID_PATTERN   = /^(CO|DWG|PN|ECO|ECR|WO|PR|CR)-\d+/i;
const DATE_TIME_PATTERN   = /^\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{2,4}|\d{1,2}\s+\w+\s+\d{4}/;
const EMAIL_PATTERN       = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NUMERIC_ONLY        = /^\s*[\d,.\-]+\s*$/;
const ITEM_DESCRIPTOR_SEP = / - /;

// ─── State ────────────────────────────────────────────────────────────────────

let currentLanguage = 'original';
let translatedCount = 0;
let skippedCount    = 0;
let mutationObserver = null;
let debounceTimer    = null;
const DEBOUNCE_MS    = 75;

// Anti-flicker state. The full-page mask is reserved for the initial
// document_start load only. After boot, MutationObserver hides individual
// newly-inserted UI subtrees just long enough to translate them.
const ANTIFLICKER_TIMEOUT_MS    = 1000;
const ANTIFLICKER_OVERLAY_ID    = 'fmdlo-antiflicker-overlay';
const ANTIFLICKER_STYLE_ID      = 'fmdlo-antiflicker-style';
const ANTIFLICKER_ACTIVE_CLASS  = 'fmdlo-antiflicker-active';
const LOCAL_HIDE_CLASS          = 'fmdlo-local-hide';
// Workflow-specific prehide. CSS hides SVG <text> labels inside workflow
// containers UNTIL each label is marked data-fmdlo-workflow-ready="true" by
// translateWorkflowMap. Never hides the workflow panel or the full page.
const WORKFLOW_PREHIDE_CLASS    = 'fmdlo-workflow-prehide';
let _workflowPrehideTimer = null;
let _lastWorkflowPass     = 0;
const WORKFLOW_PASS_MIN_INTERVAL_MS = 100;
// Synchronous mirror of the chrome.storage.sync language. Reading this at
// document_start lets us mask the page BEFORE the async storage callback
// returns — eliminating the window where English UI paints on load.
const FMDLO_LANG_STORAGE_KEY    = 'FMDLO_overlayLanguage';
const INLINE_SWITCHER_ID         = 'fmdlo-inline-language-switcher';
const INLINE_SWITCHER_STYLE_ID   = 'fmdlo-inline-language-switcher-style';
const INLINE_SWITCHER_STORAGE_KEY = 'inlineSwitcherEnabled';
let inlineLanguageSwitcherEnabled = true;
let _antiFlickerTimer   = null;
let _antiFlickerBodyObs = null;

// ─── Edit-mode safety state ──────────────────────────────────────────────────

// React/Angular reconciliation is fragile while an edit form mounts. While
// editDomWriteSuppressedUntil is in the future, the MutationObserver paths
// refuse to call broad applyOverlay / translateWorkflowMap / translateGridHeaderText
// against the edit form subtree and instead defer to a stable-pass scheduler.
let editDomWriteSuppressedUntil = 0;
let lastMutationAt              = 0;
let editStableTimer             = null;
let editModeRenderInProgress    = false;
let editModeLabelPassCompleted  = false;

const EDIT_LABEL_PREHIDE_CLASS  = 'fmdlo-edit-label-prehide';
let editLabelPrehideTimer       = null;

// Short-cache for isAnyFusionEditFormActive — recomputed at most every 100ms.
let _editFormActiveCache = { at: 0, value: false };

// ─── Grid-tab safety state ───────────────────────────────────────────────────

// Active while a Fusion Manage grid tab (#grid-spreadsheet) is rendering.
// While the guard is active, the MutationObserver paths refuse to call broad
// applyOverlay / translateWorkflowMap and instead schedule scheduleGridStablePass.
let gridRenderInProgress  = false;
let gridRenderStartedAt   = 0;
let gridStableTimer       = null;

const GRID_RENDER_GUARD_TIMEOUT_MS = 3000;

// Global view-route suppression is intentionally disabled — leave any
// related helpers gated behind this flag.
const ENABLE_GLOBAL_VIEW_ROUTE_SUPPRESSION = false;

// Edit-mode dedicated label translation is enabled by default.
const ENABLE_EDIT_MODE_LABEL_TRANSLATION = true;

// ─── Debug logging (off by default; flip FMDLO_DEBUG to enable) ──────────────

const FMDLO_DEBUG = false;
function fmdloLog(...args) {
  if (FMDLO_DEBUG) console.log('[FMDLO]', ...args);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function isSupportedOverlayLanguage(lang) {
  return lang === 'ja' || lang === 'ko' || lang === 'de';
}

function getGlossary(lang) {
  if (lang === 'ja') return GLOSSARY_JA;
  if (lang === 'ko') return GLOSSARY_KO;
  if (lang === 'de') return GLOSSARY_DE;
  return null;
}

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Splits "Label (count)" into { base: "Label", suffix: " (count)" }
 * Returns null if no count suffix found.
 */
function splitCountSuffix(text) {
  const m = text.match(/^(.+?)(\s*\([^)]*\))$/);
  if (!m) return null;
  return { base: m[1].trim(), suffix: m[2] };
}

/**
 * Splits "Label: " or "Label:" into { base: "Label", colon: ":", trailing: " ..." }
 * Returns null if no colon pattern found.
 */
function splitColonLabel(text) {
  const m = text.match(/^(.+?)(:\s*[ \s]*)$/);
  if (!m) return null;
  return { base: m[1].trim(), colonAndTrailing: m[2] };
}

function translateExact(text, lang) {
  const glossary = getGlossary(lang);
  if (!glossary) return null;
  const norm = normalizeText(text);
  const translated = glossary[norm];
  // No-op translations such as "BOM" -> "BOM" must be treated as no match.
  // Otherwise the MutationObserver can keep writing the same text value,
  // generating characterData mutations and locking the page main thread.
  if (!translated) return null;
  if (normalizeText(String(translated)) === norm) return null;
  return translated;
}

function translateWithCountPreservation(text, lang) {
  const norm = normalizeText(text);
  const exact = translateExact(norm, lang);
  if (exact) return exact;

  const parts = splitCountSuffix(norm);
  if (parts) {
    const baseTranslation = translateExact(parts.base, lang);
    if (baseTranslation) return baseTranslation + parts.suffix;
  }
  return null;
}

function preserveColonLabelTranslation(text, lang) {
  const norm = normalizeText(text);
  const exact = translateExact(norm, lang);
  if (exact) return exact;

  const parts = splitColonLabel(norm);
  if (parts) {
    const baseTranslation = translateExact(parts.base, lang);
    if (baseTranslation) return baseTranslation + parts.colonAndTrailing;
  }
  return null;
}

// ─── Record-data heuristics ───────────────────────────────────────────────────

function looksLikeRecordData(text) {
  const t = normalizeText(text);
  if (!t) return true;
  if (PROTECTED_WORKFLOW_CHIPS.has(t)) return true;
  if (RECORD_ID_PATTERN.test(t)) return true;
  if (DATE_TIME_PATTERN.test(t)) return true;
  if (EMAIL_PATTERN.test(t)) return true;
  if (NUMERIC_ONLY.test(t)) return true;
  // Long sentences (> 80 chars) outside known UI patterns are likely record data
  if (t.length > 80 && !getGlossary('ja')?.[t]) return true;
  return false;
}

// ─── Blocklist / allowlist checks ────────────────────────────────────────────

let _blocklistCompiledNodes = null;
function getBlocklistNodes() {
  // Returns a Set of all DOM nodes that are currently blocklisted.
  // We recompute each call (cheap enough for targeted use).
  const nodes = new Set();
  for (const sel of BLOCKLIST_SELECTORS) {
    try {
      document.querySelectorAll(sel).forEach(el => {
        nodes.add(el);
        // Also mark all descendant nodes
        el.querySelectorAll('*').forEach(d => nodes.add(d));
      });
    } catch (_) { /* invalid selector in this DOM */ }
  }
  return nodes;
}

// ─── Form-control detection (edit-mode safety) ───────────────────────────────

// Any element matching FORM_CONTROL_SELECTOR is a control whose value or
// rendered child structure is fragile. Translation must never touch it.
const FORM_CONTROL_SELECTOR = [
  'input',
  'textarea',
  'select',
  'option',
  '[contenteditable="true"]',
  '[role="textbox"]',
  '[role="combobox"]',
  '[role="spinbutton"]',
  '[role="listbox"]',
  '[role="option"]',
  '.react-select__control',
  '.react-select__single-value',
  '.react-select__multi-value',
  '.react-select__option',
  '.picklist-selected-title',
  '.picklist-selected-version',
  '.picklist-not-linked-element',
  '[class*="datepicker"]',
  '[class*="date-picker"]',
  '[class*="DatePicker"]'
].join(',');

function isFormControl(el) {
  return !!(el && el.nodeType === Node.ELEMENT_NODE && el.matches && el.matches(FORM_CONTROL_SELECTOR));
}

function isInsideFormControl(el) {
  return !!(el && el.closest && el.closest(FORM_CONTROL_SELECTOR));
}

function containsFormControl(el) {
  return !!(el && el.nodeType === Node.ELEMENT_NODE && el.querySelector && el.querySelector(FORM_CONTROL_SELECTOR));
}

// ─── Grid-body detection (grid-tab safety) ───────────────────────────────────

// Inside #grid-spreadsheet, only the <thead>/.ht_clone_top header area is a
// safe translation target. tbody (Handsontable .ht_master / .wtHolder cells)
// holds free-form record values that must never be translated.
function isInsideGridBody(el) {
  if (!el || !el.closest) return false;
  const grid = el.closest('#grid-spreadsheet');
  if (!grid) return false;
  // Allow header areas explicitly.
  if (el.closest('thead')) return false;
  // Anything else under the spreadsheet is body content.
  if (el.closest('tbody, .ht_master, .wtHolder, .wtHider, .wtSpreader, .htCore tr')) return true;
  return false;
}

// ─── Edit-form detection ─────────────────────────────────────────────────────

function isElementVisible(el) {
  return !!(el && (el.offsetWidth || el.offsetHeight || (el.getClientRects && el.getClientRects().length)));
}

function isGlobalSearchOrToolbarControl(ctrl) {
  if (!ctrl || !ctrl.closest) return false;
  if (ctrl.closest('#fusion-header-search')) return true;
  if (ctrl.closest('.search-magnifying-glass-container')) return true;
  if (ctrl.closest('#fmdlo-inline-language-switcher')) return true;

  const placeholder = (ctrl.getAttribute && (ctrl.getAttribute('placeholder') || '')).toLowerCase();
  const aria = (ctrl.getAttribute && (ctrl.getAttribute('aria-label') || '')).toLowerCase();
  const title = (ctrl.getAttribute && (ctrl.getAttribute('title') || '')).toLowerCase();
  const combined = placeholder + ' ' + aria + ' ' + title;
  if (combined.indexOf('search') !== -1 || combined.indexOf('検索') !== -1 || combined.indexOf('suche') !== -1) return true;

  // Fusion Manage's global search is not always wrapped by #fusion-header-search.
  // Treat controls inside search-named header/toolbar containers as global UI,
  // not as item edit fields.
  try {
    if (ctrl.closest('[class*="search"], [class*="Search"], [id*="search"], [id*="Search"]')) return true;
  } catch (_) {}

  return false;
}

function isFusionUrlEditMode() {
  return /[?&]mode=edit(?:&|$)/.test(location.href);
}

function hasVisibleEditCommitButton(root) {
  const scope = root || document;
  if (!scope || !scope.querySelectorAll) return false;
  const buttons = scope.querySelectorAll('button, [role="button"], a');
  return Array.from(buttons).some(btn => {
    if (!isElementVisible(btn)) return false;
    if (btn.closest && btn.closest('#fmdlo-inline-language-switcher')) return false;
    const text = normalizeText(btn.innerText || btn.textContent || btn.getAttribute('aria-label') || btn.getAttribute('title') || '');
    return text === 'Save' || text === '保存' || text === '저장' || text === 'Speichern' ||
           text === 'Cancel' || text === 'キャンセル' || text === '취소' || text === 'Abbrechen';
  });
}

function isLikelyItemEditControl(ctrl) {
  if (!ctrl || ctrl.nodeType !== Node.ELEMENT_NODE) return false;
  if (!isElementVisible(ctrl)) return false;
  if (isGlobalSearchOrToolbarControl(ctrl)) return false;

  // Prefer concrete item-detail / field-value containers instead of broad
  // [class*=form] matching. Broad form matching can confuse the global search
  // input with an active item edit form, causing language switches to skip the
  // normal applyOverlay pass.
  if (ctrl.closest && ctrl.closest(
    '.plm-item-detail-field-value, .plm-edit-field-value, .plm-field-value, ' +
    '[class*="item-detail"], [class*="itemDetail"], [class*="field-value"], [class*="fieldValue"], ' +
    '#item-details, #item-wrapper, #item-viewer-wrapper'
  )) return true;

  return false;
}

// True when the given subtree looks like a Fusion Manage item edit form
// (contains visible inputs/selects/textareas/comboboxes inside item details,
// section-header, or field/form/edit-class containers — excluding the global
// search box).
function isFusionItemEditFormNode(root) {
  if (!root || root.nodeType !== Node.ELEMENT_NODE) return false;
  if (!root.querySelectorAll) return false;

  // Do not classify ordinary view pages as edit forms. A reliable edit signal
  // must exist first; otherwise the persistent global search input can cause
  // false positives and block normal translation.
  if (!isFusionUrlEditMode() && !hasVisibleEditCommitButton(document)) return false;

  const controls = root.querySelectorAll(
    'input:not([type="hidden"]), textarea, select, [role="textbox"], [role="combobox"], [contenteditable="true"]'
  );

  return Array.from(controls).some(isLikelyItemEditControl);
}

function isAnyFusionEditFormActive(root) {
  const scope = root || document;
  if (!scope || !scope.querySelectorAll) return false;

  // Hard gate: a view-mode item page with a search box is not an edit form.
  if (!isFusionUrlEditMode() && !hasVisibleEditCommitButton(document)) return false;

  const controls = scope.querySelectorAll(
    'input:not([type="hidden"]), textarea, select, [role="textbox"], [role="combobox"], [contenteditable="true"]'
  );

  return Array.from(controls).some(isLikelyItemEditControl);
}

function isAnyFusionEditFormActiveCached(root) {
  const scope = root || document;
  const now = Date.now();
  if (scope === document && now - _editFormActiveCache.at < 100) {
    return _editFormActiveCache.value;
  }
  const value = isAnyFusionEditFormActive(scope);
  if (scope === document) {
    _editFormActiveCache = { at: now, value };
  }
  return value;
}

// ─── Edit DOM-write suppression ──────────────────────────────────────────────

function suppressEditDomWrites(ms) {
  const span = typeof ms === 'number' ? ms : 1800;
  editDomWriteSuppressedUntil = Math.max(editDomWriteSuppressedUntil, Date.now() + span);
  editModeRenderInProgress = true;
  setTimeout(() => {
    if (Date.now() >= editDomWriteSuppressedUntil) {
      editModeRenderInProgress = false;
    }
  }, span);
}

function isEditDomWriteSuppressed() {
  return Date.now() < editDomWriteSuppressedUntil;
}

function noteMutationActivity() {
  lastMutationAt = Date.now();
}

function isDomQuiet(quietMs) {
  const threshold = typeof quietMs === 'number' ? quietMs : 300;
  return Date.now() - lastMutationAt >= threshold;
}

// Temporarily disconnect the MutationObserver around an intentional batch of
// DOM writes performed by the extension itself, so we do not react to our own
// writes. Re-arms the observer in a finally block.
function withObserverPaused(fn) {
  const wasObserving = !!mutationObserver;
  if (mutationObserver) mutationObserver.disconnect();
  try {
    return fn();
  } finally {
    if (wasObserving) observeDomChanges();
  }
}

// Remove any stale .fmdlo-local-hide classes (opacity 0) that may have been
// left on elements when our processing was interrupted mid-flight. This is the
// safety valve that protects against a blank/frozen edit form caused by a
// stuck local-hide rather than React reconciliation racing.
function cleanupStuckLocalHide() {
  try {
    document.querySelectorAll('.' + LOCAL_HIDE_CLASS).forEach(el => {
      if (el && el.classList) el.classList.remove(LOCAL_HIDE_CLASS);
    });
  } catch (_) { /* defensive */ }
}

// Find the closest clickable ancestor (button/anchor/role=button/role=tab/...)
// so the document-level click handler can match an Edit button regardless of
// which inner span/icon was clicked.
function closestClickable(target) {
  if (!target) return null;
  const el = target.nodeType === Node.ELEMENT_NODE ? target : target.parentElement;
  if (!el || !el.closest) return null;
  return el.closest('button, a, [role="button"], [role="tab"], [role="menuitem"], [ng-click], [onclick]');
}

// ─── Skip / allow checks ─────────────────────────────────────────────────────

function shouldSkipElement(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return true;

  // Form-control and form-control descendants are NEVER safe to translate,
  // even if a previous pass marked them data-fmdlo-translated. This must
  // come BEFORE any marker bypass.
  if (isFormControl(el)) return true;
  if (isInsideFormControl(el)) return true;

  // Grid body (Handsontable cells, .ht_master / .wtHolder rows) must never
  // be translated. Only the grid header strip is allowed.
  if (isInsideGridBody(el)) return true;

  // Strong blocklist — picklists, user cells, item descriptors, changelog,
  // etc. The translated-marker must not override these.
  for (const sel of BLOCKLIST_SELECTORS) {
    try {
      if (el.matches && el.matches(sel)) return true;
      if (el.closest && el.closest(sel)) return true;
    } catch (_) { /* skip bad selector */ }
  }

  return false;
}

function isAllowedUiElement(el) {
  for (const sel of ALLOWLIST_SELECTORS) {
    try {
      if (el.matches(sel)) return true;
    } catch (_) { /* skip */ }
  }
  return false;
}

// ─── Element translation ──────────────────────────────────────────────────────

/**
 * Stale-marker recovery. Fusion Manage sometimes reuses a DOM element and
 * writes the original English text back over our translation, leaving the
 * data-fmdlo-translated marker in place. That would block re-translation.
 *
 * If the element is marked translated but its current normalized text still
 * matches an English glossary key (exact / count-preserved / colon-preserved),
 * clear the marker and refresh the stored original. The caller can then
 * translate again.
 *
 * Returns true if the element was found to be stale and was reset.
 */
function maybeClearStaleTranslated(el, lang) {
  if (!el || !el.dataset || el.dataset.fmdloTranslated !== 'true') return false;
  if (!getGlossary(lang)) return false;
  const raw  = el.textContent || '';
  const norm = normalizeText(raw);
  if (!norm) return false;
  if (looksLikeRecordData(norm)) return false;
  const isEnglishKey =
    translateExact(norm, lang) ||
    translateWithCountPreservation(norm, lang) ||
    preserveColonLabelTranslation(norm, lang);
  if (!isEnglishKey) return false;
  delete el.dataset.fmdloTranslated;
  el.dataset.fmdloOriginalText = raw;
  return true;
}


/**
 * Replace visible text while preserving the existing Text node object when
 * possible. This is safer for React-owned Fusion Manage UI than assigning
 * element.textContent, because textContent can delete/recreate child text nodes
 * and can desynchronize React's reconciliation during Edit transitions.
 */
function setElementTextPreservingTextNode(el, translated) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
  const raw = el.textContent || '';
  const leading  = (raw.match(/^\s*/) || [''])[0];
  const trailing = (raw.match(/\s*$/) || [''])[0];
  const replacement = leading + translated + trailing;

  const textNodes = Array.from(el.childNodes).filter(n => n.nodeType === Node.TEXT_NODE);
  if (textNodes.length > 0) {
    textNodes[0].nodeValue = replacement;
    // Preserve node identity for all existing text nodes. If there are extra
    // text nodes, blank them rather than removing them.
    for (let i = 1; i < textNodes.length; i++) textNodes[i].nodeValue = '';
    return true;
  }

  // Fallback only for unusual elements that expose textContent but have no
  // direct text node. Avoid this path in normal PLM item/tabs/field labels.
  el.textContent = replacement;
  return true;
}

function replaceTextNodeValuePreservingWhitespace(node, translated) {
  if (!node || node.nodeType !== Node.TEXT_NODE) return false;
  const raw = node.nodeValue || '';
  const leading  = (raw.match(/^\s*/) || [''])[0];
  const trailing = (raw.match(/\s*$/) || [''])[0];
  node.nodeValue = leading + translated + trailing;
  return true;
}

/**
 * Translates only direct text nodes of an element, leaving child elements intact.
 * This avoids destroying Angular/React-managed child structure.
 */
function translateDirectTextNodes(el, lang) {
  let changed = false;
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    const raw = node.nodeValue || '';
    const norm = normalizeText(raw);
    if (!norm) continue;
    if (looksLikeRecordData(norm)) { skippedCount++; continue; }

    // Try changelog colon label first (e.g. "Approved By: ")
    let translated = preserveColonLabelTranslation(norm, lang);
    if (!translated) translated = translateWithCountPreservation(norm, lang);
    if (!translated) continue;

    // Store original if not yet stored
    if (!el.dataset.fmdloOriginalText) {
      el.dataset.fmdloOriginalText = raw;
    }
    replaceTextNodeValuePreservingWhitespace(node, translated);
    changed = true;
    translatedCount++;
  }
  return changed;
}

function translateElementText(el, lang) {
  if (shouldSkipElement(el)) { skippedCount++; return false; }
  if (!isAllowedUiElement(el)) return false;

  // Already translated in this language session — unless Fusion Manage
  // overwrote our translation with English again (stale-marker recovery).
  if (el.dataset.fmdloTranslated === 'true' && !maybeClearStaleTranslated(el, lang)) return false;

  const hasChildElements = Array.from(el.childNodes).some(n => n.nodeType === Node.ELEMENT_NODE);

  let changed = false;
  if (hasChildElements) {
    // Translate direct text nodes only to protect nested structure
    changed = translateDirectTextNodes(el, lang);
  } else {
    // Leaf element – can replace full textContent safely
    const raw  = el.textContent || '';
    const norm = normalizeText(raw);
    if (!norm) return false;
    if (looksLikeRecordData(norm)) { skippedCount++; return false; }

    let translated = preserveColonLabelTranslation(norm, lang);
    if (!translated) translated = translateWithCountPreservation(norm, lang);
    if (!translated) return false;

    if (!el.dataset.fmdloOriginalText) {
      el.dataset.fmdloOriginalText = raw;
    }
    setElementTextPreservingTextNode(el, translated);
    changed = true;
    translatedCount++;
  }

  if (changed) el.dataset.fmdloTranslated = 'true';
  return changed;
}

function translateAttributes(el, lang) {
  if (shouldSkipElement(el)) return;

  const attrs = ['title', 'aria-label', 'placeholder'];
  for (const attr of attrs) {
    const val = el.getAttribute(attr);
    if (!val) continue;
    const norm = normalizeText(val);
    if (!norm) continue;
    if (looksLikeRecordData(norm)) continue;

    let translated = translateWithCountPreservation(norm, lang);
    if (!translated) continue;

    const storedKey = `fmdloOriginal${attr.charAt(0).toUpperCase() + attr.slice(1).replace(/-([a-z])/g, (_, c) => c.toUpperCase())}`;
    if (!el.dataset[storedKey]) {
      el.dataset[storedKey] = val;
    }
    el.setAttribute(attr, translated);
  }
}

// ─── Workflow map translation ────────────────────────────────────────────────

// HTML inline tags that may safely surround a label text node without
// disqualifying the element from leaf-style HTML label translation.
const WORKFLOW_INLINE_TAGS = new Set([
  'b', 'i', 'em', 'strong', 'br', 'sub', 'sup', 'small', 'mark', 'u'
]);

/**
 * Find workflow map container elements, de-duplicating nested containers
 * so we don't iterate the same subtree twice.
 */
function findWorkflowContainers(root = document) {
  const found = new Set();
  for (const sel of WORKFLOW_MAP_CONTAINER_SELECTORS) {
    try {
      // Include root itself when called with a subtree root that matches.
      if (root && root.matches && root.matches(sel)) found.add(root);
      (root.querySelectorAll ? root.querySelectorAll(sel) : []).forEach(el => found.add(el));
    } catch (_) { /* skip bad selector */ }
  }
  // Keep only the outer-most containers (drop any container that is a
  // descendant of another container). Avoids redundant work.
  return [...found].filter(el => {
    for (const other of found) {
      if (other !== el && other.contains && other.contains(el)) return false;
    }
    return true;
  });
}

/**
 * Translate a leaf SVG <text> or <tspan> – i.e. one whose textContent
 * is a single contiguous string with no further <tspan> grouping to consider.
 * Replaces only on exact glossary match (with colon/count-suffix variants).
 * Preserves original text on data-fmdlo-original-text for restore.
 */
function translateSvgLeafText(el, lang) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
  if (el.dataset && el.dataset.fmdloTranslated === 'true' &&
      !maybeClearStaleTranslated(el, lang)) return false;
  if (shouldSkipElement(el)) return false;

  const raw  = el.textContent || '';
  const norm = normalizeText(raw);
  if (!norm) return false;
  if (looksLikeRecordData(norm)) { skippedCount++; return false; }

  let translated = preserveColonLabelTranslation(norm, lang);
  if (!translated) translated = translateWithCountPreservation(norm, lang);
  if (!translated) return false;

  if (!el.dataset.fmdloOriginalText) {
    el.dataset.fmdloOriginalText = raw;
  }
  setElementTextPreservingTextNode(el, translated);
  el.dataset.fmdloTranslated = 'true';
  translatedCount++;
  return true;
}

/**
 * Try grouped translation of an SVG <text> element whose label is split
 * across multiple <tspan> children (e.g. "Perform" + "Change" → "Perform Change").
 *
 * Behavior:
 *  - Joins all child tspan textContents with a single space, normalized.
 *  - If the joined string matches the glossary, stores each tspan's
 *    original text on the tspan (data-fmdlo-original-text), sets the
 *    first tspan's textContent to the translated label, and clears the
 *    remaining tspans to empty strings.
 *  - x/y/dy attributes on the tspans are untouched (we never re-create nodes).
 *  - Marks the <text> with data-fmdlo-translated="true" and
 *    data-fmdlo-original-text-group="<joined original>".
 *
 * Returns 'group' on success, false if the grouped string does not match
 * (caller may then fall through to per-tspan translation).
 */
function translateSvgGroupedTspans(textEl, tspans, lang) {
  if (tspans.length < 2) return false;

  const parts  = tspans.map(ts => normalizeText(ts.textContent || '')).filter(Boolean);
  if (parts.length < 2) return false;
  const joined = normalizeText(parts.join(' '));
  if (!joined) return false;
  if (looksLikeRecordData(joined)) { skippedCount++; return false; }

  let translated = preserveColonLabelTranslation(joined, lang);
  if (!translated) translated = translateWithCountPreservation(joined, lang);
  if (!translated) return false;

  // Store originals on each tspan so restore can put them back individually.
  for (const ts of tspans) {
    if (!ts.dataset.fmdloOriginalText) {
      ts.dataset.fmdloOriginalText = ts.textContent || '';
    }
  }

  // Replace first tspan with the full translated label, clear the rest.
  tspans[0].textContent = translated;
  for (let i = 1; i < tspans.length; i++) {
    tspans[i].textContent = '';
  }

  // Mark each tspan so leaf passes don't try to re-translate them.
  for (const ts of tspans) {
    ts.dataset.fmdloTranslated = 'true';
  }

  // Mark the <text> with the joined original (debug aid) and translated flag.
  textEl.dataset.fmdloOriginalTextGroup = joined;
  textEl.dataset.fmdloTranslated = 'true';
  translatedCount++;
  return 'group';
}

/**
 * Translate an SVG <text> element.
 * Returns 'group' if grouped tspan path translated, 'leaf' if leaf path
 * translated, false otherwise.
 */
function translateSvgTextElement(textEl, lang) {
  if (!textEl || textEl.nodeType !== Node.ELEMENT_NODE) return false;
  if (textEl.dataset && textEl.dataset.fmdloTranslated === 'true' &&
      !maybeClearStaleTranslated(textEl, lang)) return false;
  if (shouldSkipElement(textEl)) return false;

  // Direct <tspan> children only
  const tspans = Array.from(textEl.children).filter(
    c => ((c.localName || c.tagName || '').toLowerCase()) === 'tspan'
  );

  if (tspans.length >= 2) {
    // Try grouped translation first
    const grouped = translateSvgGroupedTspans(textEl, tspans, lang);
    if (grouped) return 'group';
    // Fall through: maybe each tspan is independently translatable
    let anyLeaf = false;
    for (const ts of tspans) {
      if (translateSvgLeafText(ts, lang)) anyLeaf = true;
    }
    if (anyLeaf) {
      textEl.dataset.fmdloTranslated = 'true';
      return 'leaf';
    }
    return false;
  }

  if (tspans.length === 1) {
    // Translate the single tspan directly
    return translateSvgLeafText(tspans[0], lang) ? 'leaf' : false;
  }

  // No tspan children – translate the <text> textContent as a leaf
  return translateSvgLeafText(textEl, lang) ? 'leaf' : false;
}

/**
 * Translate a workflow-note-like element (yellow note, annotation, tooltip,
 * foreignObject text/div/span). Scoped to inside workflow map containers only.
 */
function translateWorkflowNoteElement(el, lang) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
  if (el.dataset && el.dataset.fmdloTranslated === 'true' &&
      !maybeClearStaleTranslated(el, lang)) return false;
  if (shouldSkipElement(el)) return false;

  const hasChildElements = Array.from(el.childNodes).some(n => n.nodeType === Node.ELEMENT_NODE);

  let changed = false;
  if (hasChildElements) {
    // Mixed children: translate only direct text nodes, preserve nested elements
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const raw  = node.nodeValue || '';
      const norm = normalizeText(raw);
      if (!norm) continue;
      if (looksLikeRecordData(norm)) continue;

      let translated = preserveColonLabelTranslation(norm, lang);
      if (!translated) translated = translateWithCountPreservation(norm, lang);
      if (!translated) continue;

      if (!el.dataset.fmdloOriginalText) {
        el.dataset.fmdloOriginalText = raw;
      }
      replaceTextNodeValuePreservingWhitespace(node, translated);
      changed = true;
      translatedCount++;
    }
  } else {
    const raw  = el.textContent || '';
    const norm = normalizeText(raw);
    if (!norm) return false;
    if (looksLikeRecordData(norm)) { skippedCount++; return false; }

    let translated = preserveColonLabelTranslation(norm, lang);
    if (!translated) translated = translateWithCountPreservation(norm, lang);
    if (!translated) return false;

    if (!el.dataset.fmdloOriginalText) {
      el.dataset.fmdloOriginalText = raw;
    }
    setElementTextPreservingTextNode(el, translated);
    changed = true;
    translatedCount++;
  }

  if (changed && el.dataset) el.dataset.fmdloTranslated = 'true';
  return changed;
}

/**
 * Translate a leaf HTML label (div/span/p/label) found inside a workflow
 * map container. Strict policy:
 *  - element must be a leaf, OR have only simple inline children (b, i, em…)
 *  - normalized text must be an EXACT glossary match
 *  - existing shouldSkipElement / record-data heuristics still apply
 *  - never translates inputs, picklists, user cells, change-log values
 *    (BLOCKLIST_SELECTORS handles these via shouldSkipElement)
 */
function translateWorkflowHtmlLabel(el, lang) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
  if (el.dataset && el.dataset.fmdloTranslated === 'true' &&
      !maybeClearStaleTranslated(el, lang)) return false;
  if (shouldSkipElement(el)) return false;

  // Reject if any child is a non-inline element
  for (const child of el.childNodes) {
    if (child.nodeType !== Node.ELEMENT_NODE) continue;
    const tag = (child.localName || child.tagName || '').toLowerCase();
    if (!WORKFLOW_INLINE_TAGS.has(tag)) return false;
  }

  const raw  = el.textContent || '';
  const norm = normalizeText(raw);
  if (!norm) return false;
  if (looksLikeRecordData(norm)) { skippedCount++; return false; }

  // Strict: only exact glossary match for arbitrary HTML labels
  const translated = translateExact(norm, lang);
  if (!translated) return false;

  if (!el.dataset.fmdloOriginalText) {
    el.dataset.fmdloOriginalText = raw;
  }
  setElementTextPreservingTextNode(el, translated);
  el.dataset.fmdloTranslated = 'true';
  translatedCount++;
  return true;
}

/**
 * Translate text inside Approval Workflow map area only.
 * Coverage:
 *  - SVG <text> with multiple <tspan> children (grouped label)
 *  - SVG <text> as a leaf (single-line label)
 *  - Standalone <tspan> (defensive)
 *  - foreignObject text / div / span
 *  - workflow-note-like containers (yellow notes etc.)
 *  - leaf HTML labels (div/span/p/label) – exact glossary match only
 *
 * Safe by design: scoped to workflow map containers; record-data heuristics
 * and blocklist still apply; record values such as CO-000298, user names,
 * dates, file names, picklist values, change-log values are never touched.
 */
function translateWorkflowMap(root = document, lang = currentLanguage) {
  if (!lang || lang === 'original') return;
  if (!getGlossary(lang)) return;

  const containers = findWorkflowContainers(root);
  if (containers.length === 0) return;

  fmdloLog('workflow containers found:', containers.length);

  let svgScanned           = 0;
  let groupedTranslated    = 0;
  let individualTranslated = 0;

  for (const container of containers) {
    // 1) SVG <text> elements – grouped tspans or leaf text
    let textElements = [];
    try { textElements = container.querySelectorAll('text'); } catch (_) { /* skip */ }
    svgScanned += textElements.length;
    for (const textEl of textElements) {
      const result = translateSvgTextElement(textEl, lang);
      if (result === 'group') groupedTranslated++;
      else if (result === 'leaf') individualTranslated++;
      // Mark workflow-ready regardless of result (translated / not in
      // glossary / record-data protected). Prevents the prehide CSS from
      // leaving any label invisible forever.
      try { textEl.dataset.fmdloWorkflowReady = 'true'; } catch (_) {}
    }

    // 2) Standalone <tspan> safety net (any tspan not yet handled via its parent)
    let tspans = [];
    try { tspans = container.querySelectorAll('tspan'); } catch (_) { /* skip */ }
    svgScanned += tspans.length;
    for (const ts of tspans) {
      if (translateSvgLeafText(ts, lang)) individualTranslated++;
      try { ts.dataset.fmdloWorkflowReady = 'true'; } catch (_) {}
    }

    // 3) foreignObject HTML & SVG-text-in-foreignObject
    let foPieces = [];
    try {
      foPieces = container.querySelectorAll('foreignObject text, foreignObject div, foreignObject span');
    } catch (_) { /* skip */ }
    for (const el of foPieces) {
      if (translateWorkflowNoteElement(el, lang)) individualTranslated++;
    }

    // 4) Workflow note / annotation / tooltip / comment containers
    for (const sel of WORKFLOW_NOTE_SELECTORS) {
      let nodes = [];
      try { nodes = container.querySelectorAll(sel); }
      catch (_) { continue; }
      for (const el of nodes) {
        if (translateWorkflowNoteElement(el, lang)) individualTranslated++;
      }
    }

    // 5) HTML labels (graph-library HTML overlays) – leaf + exact match only
    let htmlLabels = [];
    try { htmlLabels = container.querySelectorAll('div, span, p, label'); } catch (_) { /* skip */ }
    for (const el of htmlLabels) {
      if (translateWorkflowHtmlLabel(el, lang)) individualTranslated++;
    }
  }

  fmdloLog('svg text nodes scanned:', svgScanned);
  fmdloLog('grouped svg labels translated:', groupedTranslated);
  fmdloLog('individual workflow labels translated:', individualTranslated);
}

// ─── Workflow map delayed-retry scheduler ───────────────────────────────────

let _workflowPassTimers = [];

function clearWorkflowPassTimers() {
  for (const id of _workflowPassTimers) clearTimeout(id);
  _workflowPassTimers = [];
}

/**
 * Run translateWorkflowMap immediately and again at 300/1000/2000 ms.
 * Each delayed pass aborts if the language has changed under it.
 * Used after a language switch and on boot so lazy-rendered workflow
 * maps are caught without waiting for an unrelated mutation.
 */
function scheduleWorkflowMapPasses(lang) {
  if (!lang || lang === 'original') return;
  if (!getGlossary(lang)) return;

  clearWorkflowPassTimers();
  translateWorkflowMap(document, lang);
  for (const delay of [300, 1000, 2000]) {
    const id = setTimeout(() => {
      if (currentLanguage === lang) translateWorkflowMap(document, lang);
    }, delay);
    _workflowPassTimers.push(id);
  }
}

// ─── Restore ──────────────────────────────────────────────────────────────────

function restoreElement(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return;

  if (el.dataset.fmdloOriginalText !== undefined) {
    // If the element was a leaf, textContent replacement was used
    const hasChildElements = Array.from(el.childNodes).some(n => n.nodeType === Node.ELEMENT_NODE);
    if (!hasChildElements) {
      setElementTextPreservingTextNode(el, el.dataset.fmdloOriginalText);
    } else {
      // Restore direct text nodes
      for (const node of Array.from(el.childNodes)) {
        if (node.nodeType === Node.TEXT_NODE && el.dataset.fmdloOriginalText) {
          node.nodeValue = el.dataset.fmdloOriginalText;
          break;
        }
      }
    }
    delete el.dataset.fmdloOriginalText;
  }

  if (el.dataset.fmdloOriginalTitle !== undefined) {
    el.setAttribute('title', el.dataset.fmdloOriginalTitle);
    delete el.dataset.fmdloOriginalTitle;
  }

  if (el.dataset.fmdloOriginalAriaLabel !== undefined) {
    el.setAttribute('aria-label', el.dataset.fmdloOriginalAriaLabel);
    delete el.dataset.fmdloOriginalAriaLabel;
  }

  if (el.dataset.fmdloOriginalPlaceholder !== undefined) {
    el.setAttribute('placeholder', el.dataset.fmdloOriginalPlaceholder);
    delete el.dataset.fmdloOriginalPlaceholder;
  }

  // Grouped-tspan parent marker (no text content to restore on the <text>
  // itself – the tspans restore themselves via data-fmdlo-original-text).
  if (el.dataset.fmdloOriginalTextGroup !== undefined) {
    delete el.dataset.fmdloOriginalTextGroup;
  }

  // Workflow-ready marker: clear so a future ja/ko/de switch re-marks each
  // label only after its translation pass completes.
  if (el.dataset.fmdloWorkflowReady !== undefined) {
    delete el.dataset.fmdloWorkflowReady;
  }

  delete el.dataset.fmdloTranslated;
}

// ─── Edit-mode label prehide + dedicated label translation ───────────────────
//
// Edit forms reuse the same DOM nodes Fusion Manage's React/Angular renderer
// is reconciling. Broad applyOverlay (which sets textContent on parents that
// own form controls) races that reconciliation and can blank fields. The
// edit-mode pipeline is intentionally narrower: it only walks safe-label
// elements, only mutates their direct text nodes after the DOM is quiet,
// and runs inside withObserverPaused so we never react to our own writes.

function armEditLabelPrehide(timeoutMs) {
  if (!isSupportedOverlayLanguage(currentLanguage)) return;
  injectAntiFlickerStyles();
  if (document.documentElement) {
    document.documentElement.classList.add(EDIT_LABEL_PREHIDE_CLASS);
  }
  if (editLabelPrehideTimer) clearTimeout(editLabelPrehideTimer);
  editLabelPrehideTimer = setTimeout(
    disarmEditLabelPrehide,
    typeof timeoutMs === 'number' ? timeoutMs : 1500
  );
}

function disarmEditLabelPrehide() {
  if (document.documentElement) {
    document.documentElement.classList.remove(EDIT_LABEL_PREHIDE_CLASS);
  }
  if (editLabelPrehideTimer) {
    clearTimeout(editLabelPrehideTimer);
    editLabelPrehideTimer = null;
  }
}

// Narrow set of selectors that the edit-mode pipeline is allowed to translate.
// Each entry is a *label* element — never an input/select/textarea/field-value
// container. isSafeEditModeLabelElement adds the form-control protections.
const EDIT_MODE_SAFE_LABEL_SELECTORS = [
  '.field-label-value',
  '.plm-item-detail-field-label',
  '.plm-field-label',
  '.form-label',
  'label',
  '[name="section-header"] span',
  '[name="section-header"]',
  '#item-tabs a',
  '#item-tabs a span',
  '#item-tabs button',
  '#item-tabs button span',
  'thead th',
  'thead th span',
  '[role="columnheader"]',
  '[role="columnheader"] span'
];

function isSafeEditModeLabelElement(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
  if (isFormControl(el)) return false;
  if (isInsideFormControl(el)) return false;
  if (containsFormControl(el)) return false;
  if (!matchesAny(el, EDIT_MODE_SAFE_LABEL_SELECTORS)) return false;
  return true;
}

// Tracks the original text of every text node the edit-mode pipeline rewrote,
// so language switching can restore exactly what was there before — without
// disturbing surrounding React-managed children.
const editModeOriginalTextNodes   = new WeakMap();
const editModeTranslatedTextNodes = new Set();

function translateEditModeLabelElement(el, lang) {
  if (!isSupportedOverlayLanguage(lang)) return false;
  if (!isSafeEditModeLabelElement(el)) return false;

  const walker = document.createTreeWalker(
    el,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (isFormControl(parent)) return NodeFilter.FILTER_REJECT;
        if (isInsideFormControl(parent)) return NodeFilter.FILTER_REJECT;
        if (containsFormControl(parent)) return NodeFilter.FILTER_REJECT;
        const raw = node.nodeValue || '';
        const norm = normalizeText(raw);
        if (!norm) return NodeFilter.FILTER_REJECT;
        if (looksLikeRecordData(norm)) return NodeFilter.FILTER_REJECT;
        const translated =
          preserveColonLabelTranslation(norm, lang) ||
          translateWithCountPreservation(norm, lang) ||
          translateExact(norm, lang);
        return translated ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    }
  );

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  let changed = false;
  nodes.forEach(node => {
    const raw  = node.nodeValue || '';
    const norm = normalizeText(raw);
    const translated =
      preserveColonLabelTranslation(norm, lang) ||
      translateWithCountPreservation(norm, lang) ||
      translateExact(norm, lang);
    if (!translated || translated === norm) return;

    if (!editModeOriginalTextNodes.has(node)) {
      editModeOriginalTextNodes.set(node, raw);
    }
    editModeTranslatedTextNodes.add(node);

    const leading  = (raw.match(/^\s*/) || [''])[0];
    const trailing = (raw.match(/\s*$/) || [''])[0];
    node.nodeValue = leading + translated + trailing;
    changed = true;
    translatedCount++;
  });

  return changed;
}

function restoreEditModeLabelTranslations(root) {
  const scope = root || document;
  const toClear = [];
  editModeTranslatedTextNodes.forEach(node => {
    try {
      if (!node || !node.parentElement) {
        toClear.push(node);
        return;
      }
      if (scope !== document && !scope.contains(node.parentElement)) return;
      const original = editModeOriginalTextNodes.get(node);
      if (typeof original === 'string') {
        node.nodeValue = original;
      }
      toClear.push(node);
    } catch (_) {
      toClear.push(node);
    }
  });
  toClear.forEach(node => {
    editModeTranslatedTextNodes.delete(node);
    editModeOriginalTextNodes.delete(node);
  });
}

function applyEditModeLabelTranslations(root, lang) {
  cleanupStuckLocalHide();
  if (!ENABLE_EDIT_MODE_LABEL_TRANSLATION) return;
  const _lang = lang || currentLanguage;
  if (!isSupportedOverlayLanguage(_lang)) return;

  const scope = root || document;
  const elements = new Set();

  EDIT_MODE_SAFE_LABEL_SELECTORS.forEach(sel => {
    try {
      if (scope.matches && scope.matches(sel)) elements.add(scope);
      if (scope.querySelectorAll) {
        scope.querySelectorAll(sel).forEach(el => elements.add(el));
      }
    } catch (_) { /* skip bad selector */ }
  });

  elements.forEach(el => {
    translateEditModeLabelElement(el, _lang);
  });

  cleanupStuckLocalHide();
}

function scheduleEditModeFastLabelPass(root, lang) {
  const _root = root || document;
  const _lang = lang || currentLanguage;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (_lang !== currentLanguage) return;
        if (!isSupportedOverlayLanguage(_lang)) return;
        if (!isAnyFusionEditFormActiveCached()) return;
        if (!isDomQuiet(200)) return;
        try {
          withObserverPaused(() => {
            applyEditModeLabelTranslations(_root, _lang);
            cleanupStuckLocalHide();
          });
          editModeLabelPassCompleted = true;
          disarmEditLabelPrehide();
        } catch (err) {
          console.warn('[FMDLO] Fast edit-mode label pass failed.', err);
          cleanupStuckLocalHide();
        }
      }, 200);
    });
  });
}

function scheduleEditModeStableLabelPass(root, lang) {
  const _root = root || document;
  const _lang = lang || currentLanguage;
  if (editStableTimer) clearTimeout(editStableTimer);

  editStableTimer = setTimeout(() => {
    if (_lang !== currentLanguage) return;
    if (!isSupportedOverlayLanguage(_lang)) {
      disarmEditLabelPrehide();
      return;
    }
    if (!isDomQuiet(300)) {
      scheduleEditModeStableLabelPass(_root, _lang);
      return;
    }

    // Clear suppression so a regular MutationObserver pass can resume after
    // the stable label pass completes — but only after we run the safe
    // translation batch under withObserverPaused.
    editDomWriteSuppressedUntil = 0;
    editModeRenderInProgress    = false;

    try {
      withObserverPaused(() => {
        applyEditModeLabelTranslations(_root, _lang);
        cleanupStuckLocalHide();
      });
      editModeLabelPassCompleted = true;
    } catch (err) {
      console.warn('[FMDLO] Edit-mode label translation failed.', err);
      cleanupStuckLocalHide();
    } finally {
      disarmEditLabelPrehide();
    }
  }, 450);
}

// ─── Grid-tab (#grid-spreadsheet) protection pipeline ────────────────────────
//
// Fusion Manage grid tabs render through a Handsontable-like component that
// can be stalled if the extension rewrites text content while the grid is
// laying out. This pipeline runs only when:
//   - a grid tab is being clicked, OR
//   - the grid Add button is being clicked, OR
//   - applyOverlay is finishing a normal pass over an already-loaded grid.
//
// It intentionally translates only the tab labels, command buttons, and the
// header strip inside #grid-spreadsheet. Body / cell values are never touched.

function armGridRenderGuard(timeoutMs) {
  gridRenderInProgress = true;
  gridRenderStartedAt  = Date.now();
  const span = typeof timeoutMs === 'number' ? timeoutMs : GRID_RENDER_GUARD_TIMEOUT_MS;
  setTimeout(() => {
    if (Date.now() - gridRenderStartedAt >= span) {
      gridRenderInProgress = false;
    }
  }, span);
}

function isGridRenderGuardActive() {
  return gridRenderInProgress &&
    Date.now() - gridRenderStartedAt < GRID_RENDER_GUARD_TIMEOUT_MS;
}

// Exact grid loading check. Uses ONLY #spreadsheetLoader visibility and
// #grid-spreadsheet vis-hidden state — never generic .progress /
// [role="progressbar"] indicators, which exist elsewhere in the app and
// would falsely trip this check.
function isGridSpreadsheetLoading() {
  const loader = document.querySelector('#spreadsheetLoader');
  const grid   = document.querySelector('#grid-spreadsheet');

  const loaderVisible =
    !!loader &&
    !loader.classList.contains('vis-hidden') &&
    !!(loader.offsetWidth || loader.offsetHeight || loader.getClientRects().length);

  const gridHidden =
    !!grid &&
    grid.classList.contains('vis-hidden');

  return loaderVisible || gridHidden;
}

function isGridSpreadsheetReady() {
  const grid = document.querySelector('#grid-spreadsheet');
  return !!grid &&
    !grid.classList.contains('vis-hidden') &&
    !!(grid.offsetWidth || grid.offsetHeight || grid.getClientRects().length) &&
    !isGridSpreadsheetLoading();
}

function isInsideGridSpreadsheet(el) {
  if (!el || !el.closest) return false;
  try {
    return !!el.closest('#grid-spreadsheet, #spreadsheetLoader, spreadsheet');
  } catch (_) {
    return false;
  }
}

function isGridSpreadsheetRenderNode(node) {
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return false;
  try {
    if (node.matches && node.matches('#grid-spreadsheet, #spreadsheetLoader, spreadsheet')) return true;
    if (node.closest && node.closest('#grid-spreadsheet, #spreadsheetLoader, spreadsheet')) return true;
    if (node.querySelector && node.querySelector('#grid-spreadsheet, #spreadsheetLoader, spreadsheet')) return true;
  } catch (_) {}
  return false;
}

// Identifies a click on a Fusion Manage item grid tab. The grid tab is the
// #item-tabs anchor whose href points at /items/grid. We climb up to 6
// ancestors so a click on the inner label/icon still matches.
function isGridTabClickTarget(target) {
  let cur = target && target.nodeType === Node.ELEMENT_NODE
    ? target
    : (target && target.parentElement);

  for (let depth = 0; depth < 6 && cur; depth++, cur = cur.parentElement) {
    try {
      if (
        cur.matches &&
        cur.matches('#item-tabs a[role="tab"][href*="/items/grid"], #item-tabs a[href*="/items/grid"], [role="tab"][href*="/items/grid"]')
      ) {
        return cur;
      }
    } catch (_) { /* skip bad selector */ }
  }
  return null;
}

// Identifies a click on the stable grid Add button (#grid-add-button).
function isGridAddButtonClickTarget(target) {
  const el = target && target.nodeType === Node.ELEMENT_NODE
    ? target
    : (target && target.parentElement);
  if (!el || !el.closest) return false;
  return !!el.closest('#grid-add-button');
}

// Schedule a stable pass once the grid has finished its render. Polls
// isGridSpreadsheetLoading and isDomQuiet but only as long as the guard
// timeout window is open. When stable, runs only the three narrow grid
// translators inside withObserverPaused.
function scheduleGridStablePass(root, lang) {
  const _root = root || document;
  const _lang = lang || currentLanguage;
  if (gridStableTimer) clearTimeout(gridStableTimer);

  gridStableTimer = setTimeout(() => {
    if (_lang !== currentLanguage || _lang === 'original') {
      gridRenderInProgress = false;
      return;
    }

    const elapsed = Date.now() - gridRenderStartedAt;

    if (isGridSpreadsheetLoading()) {
      // While the spreadsheet loader is visible or the grid itself is hidden,
      // do not write into any Handsontable DOM. Keep polling for a generous
      // window; after that, release the guard but still skip grid header writes
      // so Fusion Manage can finish or fail on its own without our interference.
      if (elapsed < GRID_RENDER_GUARD_TIMEOUT_MS) {
        scheduleGridStablePass(_root, _lang);
      } else {
        gridRenderInProgress = false;
      }
      return;
    }

    if (!isDomQuiet(250) && elapsed < GRID_RENDER_GUARD_TIMEOUT_MS) {
      scheduleGridStablePass(_root, _lang);
      return;
    }

    try {
      withObserverPaused(() => {
        translateGridTabLabels(document, _lang);
        translateGridCommandButtons(document, _lang);
        if (isGridSpreadsheetReady()) translateGridSpreadsheetHeaders(document, _lang);
        cleanupStuckLocalHide();
      });
    } catch (err) {
      console.warn('[FMDLO] Grid stable pass failed.', err);
      cleanupStuckLocalHide();
    } finally {
      gridRenderInProgress = false;
    }
  }, 250);
}

// Translate Fusion Manage item tab labels — including the grid tab. Reuses
// the broader translateElementText + translateAttributes pipeline because
// these are leaf <a>/<span> elements with no nested form controls. Count
// suffix preservation (e.g. "Template Activities (0)") is handled inside
// translateElementText via translateWithCountPreservation.
function translateGridTabLabels(root, lang) {
  if (!isSupportedOverlayLanguage(lang)) return;
  const scope = root || document;

  const selectors = [
    '#item-tabs a[role="tab"]',
    '#item-tabs a',
    '.df-tab-menu-dropdown a'
  ];
  const elements = new Set();
  selectors.forEach(sel => {
    try {
      scope.querySelectorAll(sel).forEach(el => elements.add(el));
    } catch (_) { /* skip */ }
  });

  elements.forEach(el => {
    if (shouldSkipElement(el)) return;
    if (containsFormControl(el)) return;
    const text = normalizeText(el.textContent || '');
    if (!text) return;
    if (looksLikeRecordData(text)) return;
    translateElementText(el, lang);
    translateAttributes(el, lang);
  });
}

// Translate the grid command-bar buttons (Add / Edit / Remove / others).
// Stable IDs are preferred; #command-bar button catches any unlabeled
// siblings without straying into the grid body.
function translateGridCommandButtons(root, lang) {
  if (!isSupportedOverlayLanguage(lang)) return;
  const scope = root || document;

  const selectors = [
    '#grid-add-button',
    '#grid-edit-button',
    '#grid-remove-button',
    '#command-bar button'
  ];
  const elements = new Set();
  selectors.forEach(sel => {
    try {
      scope.querySelectorAll(sel).forEach(el => elements.add(el));
    } catch (_) { /* skip */ }
  });

  elements.forEach(el => {
    if (shouldSkipElement(el)) return;
    if (containsFormControl(el)) return;
    translateElementText(el, lang);
    translateAttributes(el, lang);
  });
}

// Translate the grid header strip inside #grid-spreadsheet only. NEVER walks
// outside the spreadsheet, so the Handsontable body is intentionally
// untouched. Prefers translating descendant .header text nodes over
// rewriting the entire <th> (which can own nested grid controls).
function translateGridSpreadsheetHeaders(root, lang) {
  if (!isSupportedOverlayLanguage(lang)) return;
  const grid = document.querySelector('#grid-spreadsheet');
  if (!grid) return;
  if (!isGridSpreadsheetReady()) return;

  const selectors = [
    '#grid-spreadsheet .htCore thead .header',
    '#grid-spreadsheet .htCore thead th',
    '#grid-spreadsheet .ht_clone_top .header',
    '#grid-spreadsheet .ht_clone_top th'
  ];

  const elements = new Set();
  selectors.forEach(sel => {
    try {
      document.querySelectorAll(sel).forEach(el => elements.add(el));
    } catch (_) { /* skip */ }
  });

  elements.forEach(el => {
    if (shouldSkipElement(el)) return;
    if (containsFormControl(el)) return;

    const text  = normalizeText(el.textContent || '');
    const title = normalizeText(el.getAttribute('title') || '');
    const candidate = text || title;
    if (!candidate) return; // skip blank select-row header
    if (looksLikeRecordData(candidate)) return;

    const translated =
      preserveColonLabelTranslation(candidate, lang) ||
      translateWithCountPreservation(candidate, lang) ||
      translateExact(candidate, lang);
    if (!translated || translated === candidate) return;

    if (!el.dataset.fmdloOriginalText) {
      el.dataset.fmdloOriginalText = el.textContent || '';
    }
    if (!el.dataset.fmdloOriginalTitle && el.hasAttribute('title')) {
      el.dataset.fmdloOriginalTitle = el.getAttribute('title') || '';
    }

    // For a .header element we can safely replace its text content. For a
    // <th> that may own nested controls, only translate its descendant
    // .header element if one exists and contains no form control.
    if (el.classList.contains('header')) {
      setElementTextPreservingTextNode(el, translated);
    } else {
      const header = el.querySelector('.header');
      if (header && !containsFormControl(header)) {
        if (!header.dataset.fmdloOriginalText) {
          header.dataset.fmdloOriginalText = header.textContent || '';
        }
        setElementTextPreservingTextNode(header, translated);
      }
    }

    if (el.hasAttribute('title')) {
      el.setAttribute('title', translated);
    }
    el.dataset.fmdloTranslated = 'true';
    translatedCount++;
  });
}

// ─── Grid / table header translation ─────────────────────────────────────────

// Selectors that identify a header CELL (not the whole header strip).
// Used to scope text-node walking so we never touch body rows.
const GRID_HEADER_CELL_SELECTORS = [
  'thead th',
  '[role="columnheader"]',
  '.htCore thead th',
  '.htCore thead .header',
  '.plm-matrix thead th',
  '.ui-grid-header-cell',
  '.slick-header-column',
  '.ag-header-cell',
  '[class*="gantt"] thead th',
  '[class*="Gantt"] thead th',
  '[class*="gantt"] [role="columnheader"]',
  '[class*="Gantt"] [role="columnheader"]'
];

// Selectors that identify either a header CELL or the header STRIP. Used by
// findNearestTranslationRoot to climb out of a deeply-nested header label
// (span/div inside the header cell) to the closest meaningful header root.
const GRID_HEADER_ROOT_SELECTORS = [
  'th',
  'thead',
  '[role="columnheader"]',
  '.htCore thead .header',
  '.ui-grid-header-cell',
  '.slick-header-column',
  '.ag-header-cell',
  '.ui-grid-header',
  '.slick-header',
  '.ag-header'
];

// Selectors that identify a tab label root. Used by findNearestTranslationRoot
// so a text mutation inside a tab label translates the whole tab label, not
// just the bare text node's immediate parent (which is often an inert span).
const TAB_LABEL_ROOT_SELECTORS = [
  '#item-tabs a',
  '.df-tab-menu-dropdown a',
  '.df-dropdown-toggle',
  '[role="tab"]',
  '.bread-crumb-wrapper a'
];

/**
 * Parameterized header translation for Gantt time-scale labels.
 *
 * Behavior:
 *  - Week N → ja: 第N週, ko: keep English Week N, de: Woche N (per spec).
 *  - Day N  → ja: 第N日, ko: keep English Day N, de: Tag N (per spec).
 *
 * Only invoked from grid-header translation context — never applied to
 * arbitrary record values.
 */
function translateParameterizedGridHeader(text, lang) {
  if (!text) return null;
  let m = text.match(/^Week\s+(\d+)$/);
  if (m) {
    if (lang === 'ja') return '第' + m[1] + '週';
    if (lang === 'ko') return null; // keep English Week N in Korean; do not write no-op text
    if (lang === 'de') return 'Woche ' + m[1];
  }
  m = text.match(/^Day\s+(\d+)$/);
  if (m) {
    if (lang === 'ja') return '第' + m[1] + '日';
    if (lang === 'ko') return null; // keep English Day N in Korean; do not write no-op text
    if (lang === 'de') return 'Tag ' + m[1];
  }
  return null;
}

/**
 * Translate a single text node inside a known header cell. Applies the
 * standard glossary lookups plus the parameterized Week/Day rule, and
 * marks the parent element so restore can revert it. Skips empty,
 * record-like, and blocklisted parents.
 */
function translateHeaderTextNode(textNode, lang) {
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return false;
  const parent = textNode.parentElement;
  if (!parent) return false;
  if (shouldSkipElement(parent)) return false;

  const raw  = textNode.nodeValue || '';
  const norm = normalizeText(raw);
  if (!norm) return false;
  // Record-data heuristics still apply: dates, numbers, IDs, emails are
  // never translated even when they appear inside a header subtree.
  if (looksLikeRecordData(norm)) return false;

  let translated = translateExact(norm, lang);
  if (!translated) translated = preserveColonLabelTranslation(norm, lang);
  if (!translated) translated = translateWithCountPreservation(norm, lang);
  if (!translated) translated = translateParameterizedGridHeader(norm, lang);
  if (!translated) return false;

  if (!parent.dataset.fmdloOriginalText) {
    parent.dataset.fmdloOriginalText = raw;
  }
  textNode.nodeValue = raw.replace(norm, translated);
  parent.dataset.fmdloTranslated = 'true';
  translatedCount++;
  return true;
}

/**
 * Find every header CELL under root and translate each text node inside it.
 *
 * Needed because translateElementText() only walks DIRECT text nodes when an
 * element has child elements. Grid frameworks (Handsontable, AG Grid,
 * SlickGrid, ui-grid, the Gantt grid) routinely wrap header text in nested
 * spans/divs, so the direct-text-only path misses them. This helper walks
 * the full text-node tree inside header cells only — never body rows —
 * and applies the same translation policy used elsewhere.
 *
 * Safe by design:
 *  - Only header cells are entered. Body rows are never touched.
 *  - shouldSkipElement / BLOCKLIST_SELECTORS still apply on each text node's
 *    parent, so picklists, user cells, links, and changelog values stay safe.
 *  - looksLikeRecordData filters out anything that looks like an item ID,
 *    date, number, email, etc., so Gantt activity labels such as
 *    "EP-0005 - M1 - Concept" are never translated even if they accidentally
 *    appear inside a header subtree.
 */
function translateGridHeaderText(root, lang) {
  if (!lang || lang === 'original') return;
  if (!getGlossary(lang)) return;
  const scope = root || document;

  const cells = new Set();
  for (const sel of GRID_HEADER_CELL_SELECTORS) {
    try {
      if (scope.matches && scope.matches(sel)) cells.add(scope);
      if (scope.querySelectorAll) {
        scope.querySelectorAll(sel).forEach(el => cells.add(el));
      }
    } catch (_) { /* skip bad selector for this DOM */ }
  }
  if (cells.size === 0) return;

  for (const cell of cells) {
    if (!cell || cell.nodeType !== Node.ELEMENT_NODE) continue;
    if (isInsideGridSpreadsheet(cell) && !isGridSpreadsheetReady()) continue;
    if (shouldSkipElement(cell)) continue;
    // Walk every text node under this header cell.
    let walker;
    try {
      walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, null);
    } catch (_) { continue; }
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);
    for (const tn of textNodes) {
      translateHeaderTextNode(tn, lang);
    }
  }
}

// ─── Relationship Direction Type values (narrow body-cell allowance) ─────────

// Body cells are normally never translated. The Direction Type column in the
// Relationships tab is the sole exception: it holds a small fixed set of
// system relationship-direction tokens, not free-form record data.

const DIRECTION_TYPE_VALUES_JA = {
  'Uni-Directional': '単方向',
  'Uni-directional': '単方向',
  'Bi-Directional': '双方向',
  'Bi-directional': '双方向'
};
const DIRECTION_TYPE_VALUES_KO = {
  'Uni-Directional': '단방향',
  'Uni-directional': '단방향',
  'Bi-Directional': '양방향',
  'Bi-directional': '양방향'
};
const DIRECTION_TYPE_VALUES_DE = {
  'Uni-Directional': 'Unidirektional',
  'Uni-directional': 'Unidirektional',
  'Bi-Directional': 'Bidirektional',
  'Bi-directional': 'Bidirektional'
};

// Header labels (English + already-translated) that mark a column as the
// Direction Type column. Used to locate the column by index in each table.
const DIRECTION_TYPE_HEADER_LABELS = new Set([
  'Direction Type',
  // JA glossary entries from this file:
  '同期方向タイプ',
  '方向タイプ',
  // KO glossary entries from this file:
  '동기화 방향 유형',
  '방향 유형',
  // DE glossary entries from this file:
  'Richtungstyp'
]);

function getDirectionTypeMap(lang) {
  if (lang === 'ja') return DIRECTION_TYPE_VALUES_JA;
  if (lang === 'ko') return DIRECTION_TYPE_VALUES_KO;
  if (lang === 'de') return DIRECTION_TYPE_VALUES_DE;
  return null;
}

/**
 * Translate Direction Type body-cell values inside tables/grids that have a
 * Direction Type header column. Only the four exact allowed strings are
 * translated. All other body cell content is left untouched — relationship
 * Item, Workspace, Current State row values, descriptors, dates, users, and
 * descriptions are never touched here.
 */
function translateRelationshipDirectionTypes(root, lang) {
  const valueMap = getDirectionTypeMap(lang);
  if (!valueMap) return;
  const scope = root || document;

  // Collect candidate tables/grids inside (or matching) the scope.
  const tables = new Set();
  const TABLE_SEL = 'table, [role="table"], [role="grid"], [role="treegrid"]';
  try {
    if (scope.matches && scope.matches(TABLE_SEL)) tables.add(scope);
    if (scope.querySelectorAll) {
      scope.querySelectorAll(TABLE_SEL).forEach(t => tables.add(t));
    }
    // The scope may itself be a header cell inside a table — climb up so we
    // still process that table even when applyOverlay was called with a
    // narrow root such as a single <th>.
    if (scope.closest) {
      const parent = scope.closest(TABLE_SEL);
      if (parent) tables.add(parent);
    }
  } catch (_) { /* skip */ }
  if (tables.size === 0) return;

  for (const table of tables) {
    // Find header cells in this table, in DOM order, to determine the
    // Direction Type column index.
    let headerCells = [];
    try {
      headerCells = Array.from(
        table.querySelectorAll('thead th, [role="columnheader"]')
      );
    } catch (_) { continue; }
    if (headerCells.length === 0) continue;

    let directionTypeColIndex = -1;
    for (let i = 0; i < headerCells.length; i++) {
      const norm = normalizeText(headerCells[i].textContent || '');
      if (DIRECTION_TYPE_HEADER_LABELS.has(norm)) {
        directionTypeColIndex = i;
        break;
      }
    }
    if (directionTypeColIndex === -1) continue;

    // Walk body rows. Cells at index === directionTypeColIndex are the only
    // body cells whose text we consider for translation.
    let rows = [];
    try {
      rows = Array.from(
        table.querySelectorAll('tbody tr, [role="row"]')
      );
    } catch (_) { continue; }
    for (const row of rows) {
      // Skip header rows (a row containing any header cell).
      let isHeaderRow = false;
      try {
        isHeaderRow = !!row.querySelector('th, [role="columnheader"]');
      } catch (_) {}
      if (isHeaderRow) continue;

      let cells = [];
      try {
        cells = Array.from(
          row.querySelectorAll('td, [role="cell"], [role="gridcell"]')
        );
      } catch (_) { continue; }
      if (cells.length <= directionTypeColIndex) continue;
      const cell = cells[directionTypeColIndex];
      if (!cell || shouldSkipElement(cell)) continue;

      // Walk text nodes inside this cell. Translate ONLY when the normalized
      // text is an exact, allow-listed Direction Type token. Everything else
      // is left untouched.
      let walker;
      try {
        walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, null);
      } catch (_) { continue; }
      let tn;
      while ((tn = walker.nextNode())) {
        const parent = tn.parentElement;
        if (!parent) continue;
        if (shouldSkipElement(parent)) continue;
        const raw  = tn.nodeValue || '';
        const norm = normalizeText(raw);
        if (!norm) continue;
        const translated = valueMap[norm];
        if (!translated) continue;
        if (!parent.dataset.fmdloOriginalText) {
          parent.dataset.fmdloOriginalText = raw;
        }
        tn.nodeValue = raw.replace(norm, translated);
        parent.dataset.fmdloTranslated = 'true';
        translatedCount++;
      }
    }
  }
}

// ─── Find nearest meaningful translation root ────────────────────────────────

/**
 * Given an element (typically the parent of a mutated text node), return the
 * smallest ancestor that is a meaningful translation root:
 *   1) the element itself if it is allow-listed
 *   2) the closest grid header cell / header strip
 *   3) the closest tab label root
 *   4) the first allow-listed ancestor within 6 hops
 *   5) the element itself as a last resort (only if not blocklisted)
 *
 * This lets processCharacterDataMutation translate the WHOLE header (or tab
 * label) when only one child text node changed, instead of translating just
 * the immediate parent span — which is why grid headers were previously
 * translating only on tab teardown.
 */
function findNearestTranslationRoot(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return el;

  // 1) Already an allowed UI element — translate it directly.
  if (isAllowedUiElement(el)) return el;

  // 2) Inside a grid/table header? Return the closest header root.
  for (const sel of GRID_HEADER_ROOT_SELECTORS) {
    try {
      const m = el.closest && el.closest(sel);
      if (m) return m;
    } catch (_) { /* skip bad selector */ }
  }

  // 3) Inside a tab label? Return the closest tab root.
  for (const sel of TAB_LABEL_ROOT_SELECTORS) {
    try {
      const m = el.closest && el.closest(sel);
      if (m) return m;
    } catch (_) { /* skip bad selector */ }
  }

  // 4) Climb up to 6 parent levels, return first allow-listed ancestor.
  let cur = el;
  for (let i = 0; i < 6 && cur; i++) {
    if (cur.nodeType === Node.ELEMENT_NODE && isAllowedUiElement(cur)) return cur;
    cur = cur.parentElement;
  }

  // 5) Fallback to el itself only when it is safe to translate.
  if (!shouldSkipElement(el)) return el;
  return el;
}

// ─── Overlay apply / restore ──────────────────────────────────────────────────

function applyOverlay(lang, root) {
  if (lang === 'original') { restoreOverlay(); return; }
  const glossary = getGlossary(lang);
  if (!glossary) return;

  const scope = root || document;

  for (const sel of ALLOWLIST_SELECTORS) {
    let elements = [];
    try {
      // Include the scope root itself when it matches (so subtree translation
      // covers the inserted node, not just its descendants).
      if (scope.matches && scope.matches(sel)) elements.push(scope);
      if (scope.querySelectorAll) {
        for (const el of scope.querySelectorAll(sel)) elements.push(el);
      }
    } catch (_) { continue; }

    for (const el of elements) {
      // For placeholder-only selectors (input), only translate attributes
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        translateAttributes(el, lang);
        continue;
      }
      translateElementText(el, lang);
      translateAttributes(el, lang);
    }
  }

  // Grid/table headers: walk nested text nodes inside each header cell so
  // labels rendered in inner span/div elements (Handsontable, AG Grid,
  // SlickGrid, ui-grid, the Gantt grid) translate while the tab is active,
  // not on tab teardown. Body rows are NOT touched here.
  translateGridHeaderText(scope, lang);

  // Relationships > Direction Type column: narrow body-cell allowance for
  // the four system relationship-direction tokens only. Item / Workspace /
  // Current State row values, descriptions, dates, users, etc. stay safe.
  translateRelationshipDirectionTypes(scope, lang);

  // Approval Workflow map (SVG labels + yellow notes). Safe area only.
  translateWorkflowMap(scope, lang);

  // Already-loaded grid: translate the header strip inside #grid-spreadsheet
  // so headers render in the active language without waiting for a click
  // guard. Body / cell values are intentionally skipped here — that is the
  // whole point of having a scoped grid-header translator.
  translateGridSpreadsheetHeaders(scope, lang);
}

function restoreOverlay() {
  const translated = document.querySelectorAll('[data-fmdlo-translated="true"]');
  for (const el of translated) {
    restoreElement(el);
  }
  // Also restore elements that had only attribute translations
  const attrTranslated = document.querySelectorAll('[data-fmdlo-original-title],[data-fmdlo-original-aria-label],[data-fmdlo-original-placeholder]');
  for (const el of attrTranslated) {
    restoreElement(el);
  }
  // And any workflow nodes that only have data-fmdlo-original-text (defensive)
  const textOnly = document.querySelectorAll('[data-fmdlo-original-text]');
  for (const el of textOnly) {
    restoreElement(el);
  }
  translatedCount = 0;
  skippedCount    = 0;
}

// ─── MutationObserver ─────────────────────────────────────────────────────────

// ─── Local anti-flicker (per-subtree hide-translate-reveal) ──────────────────

// Containers worth fading while we translate. Pulled together at boot so
// every selector that could be a translation target is also a hide target.
const LOCAL_HIDE_SELECTORS = [
  '[role="dialog"]',
  '[role="menu"]',
  '[role="tabpanel"]',
  '[class*="dropdown"]',
  '[class*="flyout"]',
  '[class*="modal"]',
  '[class*="workflow"]',
  '[id*="workflow"]',
  '#item-tabs',
  '#command-bar-react',
  '[name="section-header"]',
  '.field-label-value',
  '.htCore thead',
  'view-change-log',

  // Grid/table header containers. Only the header strip fades while we
  // translate it — the full Gantt panel and Relationships tab body never fade.
  'thead',
  '[role="rowgroup"] [role="columnheader"]',
  '[role="columnheader"]',
  '.ui-grid-header',
  '.slick-header',
  '.ag-header',
  '[class*="gantt"] thead',
  '[class*="Gantt"] thead'
];

// "Known small containers" — when one of these contains other candidates we
// prefer to hide the parent as a unit (rather than its individual children),
// so a tab/dropdown/modal/workflow swap fades coherently.
const SMALL_CONTAINER_SELECTORS = [
  '[role="dialog"]',
  '[role="menu"]',
  '[role="tabpanel"]',
  '[class*="dropdown"]',
  '[class*="flyout"]',
  '[class*="modal"]',
  '[class*="workflow"]',
  '[id*="workflow"]',
  // Grid/table header strips — fade as a unit, not their individual cells.
  'thead',
  '.ui-grid-header',
  '.slick-header',
  '.ag-header'
];

// Hard floor: never fade the app shell. Even if a node otherwise matches,
// these are too coarse and would blank the page.
const LOCAL_HIDE_FORBIDDEN_SELECTORS = [
  'html', 'body', '#root', '#content', '#wrapper',
  '[id*="root"]', '[id*="app-root"]', '[class*="app-shell"]'
];

// All selectors a node is allowed to MATCH to qualify as a hide candidate.
// Built once: LOCAL_HIDE + ALLOWLIST (actual translation targets) +
// WORKFLOW_MAP_CONTAINER (so workflow maps fade while we translate the SVG).
const LOCAL_HIDE_CANDIDATE_SELECTORS = LOCAL_HIDE_SELECTORS
  .concat(ALLOWLIST_SELECTORS)
  .concat(WORKFLOW_MAP_CONTAINER_SELECTORS);

function matchesAny(el, selectors) {
  if (!el || !el.matches) return false;
  for (const sel of selectors) {
    try { if (el.matches(sel)) return true; } catch (_) {}
  }
  return false;
}

function isLocalHideForbidden(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return true;
  if (el === document.body || el === document.documentElement) return true;
  if (matchesAny(el, LOCAL_HIDE_FORBIDDEN_SELECTORS)) return true;
  // Blocklist: input/textarea/contenteditable/picklist/user cells/title/
  // descriptor/changelog — same protections used for translation.
  if (shouldSkipElement(el)) return true;
  return false;
}

/**
 * Walk root and its descendants, return the list of nodes worth fading
 * during translation. Filter rules:
 *   - root itself can be a candidate if it matches a candidate selector
 *   - descendants matching any candidate selector are included
 *   - forbidden selectors (app shell, inputs, picklists…) are excluded
 *   - if any ancestor candidate is a "known small container", drop the
 *     descendant — the parent fades as a unit
 *   - otherwise prefer the smaller child: a non-small-container parent
 *     that contains another remaining candidate is dropped
 */
function collectLocalHideCandidates(root) {
  if (!root || root.nodeType !== Node.ELEMENT_NODE) return [];
  if (isLocalHideForbidden(root) && !matchesAny(root, SMALL_CONTAINER_SELECTORS)) {
    // root is forbidden, but descendants may still qualify
  }
  const set = new Set();
  function maybeAdd(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return;
    if (isLocalHideForbidden(el)) return;
    set.add(el);
  }
  if (matchesAny(root, LOCAL_HIDE_CANDIDATE_SELECTORS)) maybeAdd(root);
  for (const sel of LOCAL_HIDE_CANDIDATE_SELECTORS) {
    try {
      const found = root.querySelectorAll(sel);
      for (const el of found) maybeAdd(el);
    } catch (_) { /* skip invalid selector */ }
  }
  if (set.size === 0) return [];

  const arr = [...set];
  // Pass 1: drop any candidate that has an ancestor candidate which is a
  // known small container (parent handles the fade).
  const afterPass1 = arr.filter(el => {
    for (const other of arr) {
      if (other === el) continue;
      if (other.contains && other.contains(el) &&
          matchesAny(other, SMALL_CONTAINER_SELECTORS)) {
        return false;
      }
    }
    return true;
  });
  // Pass 2: among the survivors, prefer smaller children — drop a non-small
  // parent that still contains another survivor.
  const afterPass2 = afterPass1.filter(el => {
    if (matchesAny(el, SMALL_CONTAINER_SELECTORS)) return true;
    for (const other of afterPass1) {
      if (other === el) continue;
      if (el.contains && el.contains(other)) return false;
    }
    return true;
  });
  return afterPass2;
}

function hideCandidates(candidates) {
  for (const el of candidates) {
    if (el && el.classList) el.classList.add(LOCAL_HIDE_CLASS);
  }
}

function revealCandidates(candidates) {
  for (const el of candidates) {
    if (el && el.classList) el.classList.remove(LOCAL_HIDE_CLASS);
  }
}

function translateSubtree(node, lang) {
  if (!node || !lang || lang === 'original') return;
  applyOverlay(lang, node);
}

/**
 * Synchronous fast path for a newly-inserted subtree:
 *   1. Collect candidates (root + descendants).
 *   2. Add fmdlo-local-hide.
 *   3. applyOverlay + translateWorkflowMap on the subtree (synchronous).
 *   4. Remove fmdlo-local-hide.
 * Then schedule two follow-up subtree passes at 50ms/200ms WITHOUT re-hiding,
 * to catch any text that renders slightly later.
 */
function processAddedNode(node) {
  if (currentLanguage === 'original') return;
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return;

  noteMutationActivity();

  // Grid render guard: while a Fusion Manage grid tab is rendering, NEVER
  // run broad translation against incoming subtrees. Also catch grid render
  // nodes directly, because Fusion Manage may lazy-mount #grid-spreadsheet
  // without the click hook seeing a standard anchor click.
  if (isGridRenderGuardActive() || isGridSpreadsheetRenderNode(node) || isGridSpreadsheetLoading()) {
    if (!isGridRenderGuardActive()) armGridRenderGuard(GRID_RENDER_GUARD_TIMEOUT_MS);
    scheduleGridStablePass(document, currentLanguage);
    return;
  }

  // Edit-form safety: if the inserted node is (or contains) a Fusion Manage
  // item edit form, do NOT run broad applyOverlay against it. Broad
  // translation here races React/Angular reconciliation and can blank the
  // form. Use the dedicated edit-mode label pipeline instead.
  if (isFusionItemEditFormNode(node) || containsFormControl(node)) {
    cleanupStuckLocalHide();
    suppressEditDomWrites(1500);
    if (!editModeLabelPassCompleted) {
      armEditLabelPrehide(1500);
      scheduleEditModeFastLabelPass(document, currentLanguage);
    }
    scheduleEditModeStableLabelPass(document, currentLanguage);
    return;
  }

  const candidates = collectLocalHideCandidates(node);
  hideCandidates(candidates);

  applyOverlay(currentLanguage, node);            // also runs translateWorkflowMap(node)
  translateWorkflowMap(node, currentLanguage);    // explicit per spec (idempotent)

  revealCandidates(candidates);

  // Top-up passes — late renders inside the subtree still get translated.
  setTimeout(() => {
    if (node.isConnected) {
      applyOverlay(currentLanguage, node);
      translateWorkflowMap(node, currentLanguage);
    }
  }, 50);
  setTimeout(() => {
    if (node.isConnected) {
      applyOverlay(currentLanguage, node);
      translateWorkflowMap(node, currentLanguage);
    }
  }, 200);
}

/**
 * A text node had its nodeValue replaced (Fusion Manage often does this when
 * re-using an existing DOM element). Translate the parent element's subtree
 * immediately. Stale-marker recovery (maybeClearStaleTranslated) handles the
 * case where the parent was already marked translated.
 */
function processCharacterDataMutation(textNode) {
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;
  const parent = textNode.parentElement;
  if (!parent) return;

  noteMutationActivity();

  // Never react to typing / form editing / picklist / changelog / user cell
  // / item descriptor / record-value areas — shouldSkipElement enforces this.
  if (shouldSkipElement(parent)) return;

  // Grid render guard: skip broad work, schedule a stable pass.
  if (isGridRenderGuardActive() || isInsideGridSpreadsheet(parent) || isGridSpreadsheetLoading()) {
    if (!isGridRenderGuardActive()) armGridRenderGuard(GRID_RENDER_GUARD_TIMEOUT_MS);
    scheduleGridStablePass(document, currentLanguage);
    return;
  }

  // Edit-mode safety: if we are inside an active edit form, do not call
  // applyOverlay / translateGridHeaderText / translateWorkflowMap directly
  // — defer to the stable edit-mode label pass.
  if (isEditDomWriteSuppressed()) {
    scheduleEditModeStableLabelPass(document, currentLanguage);
    return;
  }
  if (isAnyFusionEditFormActiveCached()) {
    const insideEditForm = parent.closest(
      '#item-details, #item-wrapper, #item-viewer-wrapper, [name="section-header"]'
    );
    if (insideEditForm) {
      scheduleEditModeStableLabelPass(document, currentLanguage);
      return;
    }
  }

  // Climb to the nearest meaningful translation root. For grid headers, this
  // returns the closest <th>/[role="columnheader"]/header strip so we
  // translate the WHOLE header, not just the bare text node's immediate
  // span — the previous behavior is what caused the split-second header
  // translation only on tab teardown.
  const root = findNearestTranslationRoot(parent);
  applyOverlay(currentLanguage, root);
  translateGridHeaderText(root, currentLanguage);
  translateWorkflowMap(root, currentLanguage);
}

// ─── MutationObserver ─────────────────────────────────────────────────────────

function observeDomChanges() {
  if (mutationObserver) mutationObserver.disconnect();

  mutationObserver = new MutationObserver(mutations => {
    if (currentLanguage === 'original') return;

    noteMutationActivity();

    for (const m of mutations) {
      if (m.type === 'characterData') {
        processCharacterDataMutation(m.target);
        continue;
      }
      if (!m.addedNodes || !m.addedNodes.length) continue;
      for (const node of m.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        // Workflow-specific path: arm prehide CSS + scheduled
        // translateWorkflowMap retries. Runs synchronously inside the
        // MutationObserver callback so the prehide class is on <html>
        // before the browser paints the new SVG labels.
        if (isAddedNodeWorkflowRelated(node)) {
          runWorkflowCoveredPass(document, currentLanguage);
        }
        processAddedNode(node);
      }
    }

    // Backup debounced full pass: catches anything the per-subtree path
    // missed (deep attribute edits, cross-subtree reflows). The first
    // translation already ran synchronously above, so this is just a safety
    // net — DEBOUNCE_MS is short so even the safety net is fast.
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      // Grid render guard: defer broad translation to the stable grid pass.
      if (isGridRenderGuardActive() || isGridSpreadsheetLoading()) {
        if (!isGridRenderGuardActive()) armGridRenderGuard(GRID_RENDER_GUARD_TIMEOUT_MS);
        scheduleGridStablePass(document, currentLanguage);
        return;
      }
      // Edit-mode safety: while an edit form is active or DOM writes are
      // suppressed, the broad applyOverlay must not run.
      if (isEditDomWriteSuppressed() || isAnyFusionEditFormActiveCached()) {
        scheduleEditModeStableLabelPass(document, currentLanguage);
        return;
      }
      applyOverlay(currentLanguage);
    }, DEBOUNCE_MS);
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
}


// ─── Inline language switcher ────────────────────────────────────────────────

const INLINE_LANGUAGE_OPTIONS = [
  { lang: 'original', label: 'Original', iconClass: 'fmdlo-flag-original', shortLabel: 'ABC' },
  { lang: 'ja',       label: '日本語',   iconClass: 'fmdlo-flag-jp',       shortLabel: 'JP'  },
  { lang: 'ko',       label: '한국어',   iconClass: 'fmdlo-flag-ko',       shortLabel: 'KR'  },
  { lang: 'de',       label: 'Deutsch', iconClass: 'fmdlo-flag-de',       shortLabel: 'DE'  }
];

let inlineLanguageSwitcherOutsideHandlerInstalled = false;
let inlineLanguageSwitcherPositionTimer = null;
let inlineLanguageSwitcherResizeHandlerInstalled = false;

function injectInlineLanguageSwitcherStyles() {
  if (window !== window.top) return;
  if (document.getElementById(INLINE_SWITCHER_STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = INLINE_SWITCHER_STYLE_ID;
  style.textContent =
    '#' + INLINE_SWITCHER_ID + ' {' +
      'position: fixed;' +
      'top: 7px;' +
      'left: 620px;' +
      'width: 188px;' +
      'display: block;' +
      'z-index: 2147482500;' +
      'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;' +
      'font-size: 12px;' +
      'line-height: 1;' +
      'color: #172431;' +
      'user-select: none;' +
      'pointer-events: auto;' +
      'box-sizing: border-box;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' * {' +
      'box-sizing: border-box;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-switcher-trigger {' +
      'width: 100%;' +
      'height: 34px;' +
      'display: flex;' +
      'align-items: center;' +
      'gap: 8px;' +
      'padding: 0 10px;' +
      'border: 1px solid rgba(139,154,168,0.72);' +
      'border-radius: 10px;' +
      'background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(241,246,250,0.96));' +
      'box-shadow: 0 3px 10px rgba(20,31,44,0.18), inset 0 1px 0 rgba(255,255,255,0.86);' +
      'color: #172431;' +
      'cursor: pointer;' +
      'font: inherit;' +
      'white-space: nowrap;' +
      'transition: border-color 0.14s ease, box-shadow 0.14s ease, transform 0.14s ease, background 0.14s ease;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-switcher-trigger:hover {' +
      'border-color: rgba(6,150,215,0.9);' +
      'box-shadow: 0 4px 14px rgba(6,150,215,0.20), 0 2px 8px rgba(20,31,44,0.14), inset 0 1px 0 rgba(255,255,255,0.9);' +
      'background: linear-gradient(180deg, #ffffff, #eef8fd);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + '.open .fmdlo-switcher-trigger {' +
      'border-color: #0696d7;' +
      'box-shadow: 0 0 0 2px rgba(6,150,215,0.18), 0 5px 16px rgba(20,31,44,0.18);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-trigger-kicker {' +
      'font-size: 9px;' +
      'font-weight: 800;' +
      'letter-spacing: 0.08em;' +
      'text-transform: uppercase;' +
      'color: #65727f;' +
      'padding-right: 2px;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-trigger-current {' +
      'min-width: 0;' +
      'display: flex;' +
      'align-items: center;' +
      'gap: 6px;' +
      'flex: 1 1 auto;' +
      'font-weight: 700;' +
      'color: #14283a;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-trigger-label {' +
      'overflow: hidden;' +
      'text-overflow: ellipsis;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-chevron {' +
      'width: 7px;' +
      'height: 7px;' +
      'border-right: 2px solid #52606b;' +
      'border-bottom: 2px solid #52606b;' +
      'transform: rotate(45deg) translateY(-1px);' +
      'transition: transform 0.16s ease;' +
      'flex: 0 0 auto;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + '.open .fmdlo-chevron {' +
      'transform: rotate(225deg) translate(-2px,-1px);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-menu {' +
      'position: absolute;' +
      'top: 40px;' +
      'left: 0;' +
      'width: 100%;' +
      'padding: 6px;' +
      'display: none;' +
      'gap: 4px;' +
      'background: rgba(255,255,255,0.98);' +
      'border: 1px solid rgba(139,154,168,0.68);' +
      'border-radius: 12px;' +
      'box-shadow: 0 12px 28px rgba(12,24,36,0.23), inset 0 1px 0 rgba(255,255,255,0.85);' +
      'backdrop-filter: blur(8px);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + '.open .fmdlo-menu {' +
      'display: grid;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-inline-btn {' +
      'height: 34px;' +
      'width: 100%;' +
      'display: flex;' +
      'align-items: center;' +
      'justify-content: flex-start;' +
      'gap: 8px;' +
      'padding: 0 9px;' +
      'background: transparent;' +
      'border: 1px solid transparent;' +
      'border-radius: 8px;' +
      'color: #1f2f3d;' +
      'cursor: pointer;' +
      'font: inherit;' +
      'font-weight: 650;' +
      'white-space: nowrap;' +
      'transition: background 0.12s ease, border-color 0.12s ease, color 0.12s ease;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-inline-btn:hover {' +
      'background: #eef8fd;' +
      'border-color: rgba(6,150,215,0.32);' +
      'color: #044f73;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-inline-btn.selected {' +
      'background: linear-gradient(135deg,#0696d7,#0672a6);' +
      'border-color: #0585bd;' +
      'color: #ffffff;' +
      'box-shadow: inset 0 1px 0 rgba(255,255,255,0.23);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-inline-label {' +
      'flex: 1 1 auto;' +
      'text-align: left;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-check {' +
      'width: 14px;' +
      'height: 14px;' +
      'border-radius: 999px;' +
      'display: inline-flex;' +
      'align-items: center;' +
      'justify-content: center;' +
      'font-size: 10px;' +
      'font-weight: 900;' +
      'opacity: 0;' +
      'color: inherit;' +
      'flex: 0 0 auto;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-inline-btn.selected .fmdlo-check {' +
      'opacity: 1;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-flag {' +
      'width: 20px;' +
      'height: 13px;' +
      'display: inline-block;' +
      'position: relative;' +
      'flex: 0 0 auto;' +
      'overflow: hidden;' +
      'border-radius: 3px;' +
      'border: 1px solid rgba(0,0,0,0.22);' +
      'background: #ffffff;' +
      'box-shadow: inset 0 0 0 1px rgba(255,255,255,0.26);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-flag-original {' +
      'display: inline-flex;' +
      'align-items: center;' +
      'justify-content: center;' +
      'background: linear-gradient(135deg,#e8f7ff,#ffffff);' +
      'color: #0477aa;' +
      'font-size: 7px;' +
      'font-weight: 900;' +
      'letter-spacing: -0.04em;' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-flag-original::before {' +
      'content: "ABC";' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-flag-jp::after {' +
      'content: "";' +
      'position: absolute;' +
      'width: 6px;' +
      'height: 6px;' +
      'border-radius: 50%;' +
      'background: #bc002d;' +
      'left: 50%;' +
      'top: 50%;' +
      'transform: translate(-50%,-50%);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-flag-de {' +
      'background: linear-gradient(to bottom,#000000 0 33.333%,#dd0000 33.333% 66.666%,#ffce00 66.666% 100%);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-flag-ko::before {' +
      'content: "";' +
      'position: absolute;' +
      'left: 50%;' +
      'top: 50%;' +
      'width: 7px;' +
      'height: 7px;' +
      'border-radius: 50%;' +
      'transform: translate(-50%,-50%) rotate(-35deg);' +
      'background: linear-gradient(to bottom,#cd2e3a 0 50%,#0047a0 50% 100%);' +
    '}' +
    '#' + INLINE_SWITCHER_ID + ' .fmdlo-flag-ko::after {' +
      'content: "";' +
      'position: absolute;' +
      'inset: 1px;' +
      'background:' +
        'linear-gradient(#111,#111) 1px 1px/4px 1px no-repeat,' +
        'linear-gradient(#111,#111) 1px 3px/4px 1px no-repeat,' +
        'linear-gradient(#111,#111) 15px 8px/4px 1px no-repeat,' +
        'linear-gradient(#111,#111) 15px 10px/4px 1px no-repeat;' +
    '}' +
    '@media (max-width: 1120px) {' +
      '#' + INLINE_SWITCHER_ID + ' {' +
        'left: 520px;' +
        'width: 162px;' +
      '}' +
      '#' + INLINE_SWITCHER_ID + ' .fmdlo-trigger-kicker {' +
        'display: none;' +
      '}' +
    '}';

  (document.head || document.documentElement).appendChild(style);
}


function findFusionHeaderSearchBox() {
  const selectors = [
    '#fusion-header-search',
    '#fusion-header-search input',
    '.search-magnifying-glass-container',
    '.search-magnifying-glass-container input',
    'input[placeholder="Search for..."]',
    'input[placeholder*="Search"]',
    'input[placeholder*="検索"]',
    'input[placeholder*="Suche"]',
    '[class*="search"] input',
    '[class*="Search"] input',
    '[id*="search"] input',
    '[id*="Search"] input'
  ];

  for (const selector of selectors) {
    let nodes = [];
    try {
      nodes = Array.from(document.querySelectorAll(selector));
    } catch (_) {
      nodes = [];
    }

    for (const node of nodes) {
      if (!node || !isElementVisible(node)) continue;
      const rect = node.getBoundingClientRect();
      // Fusion Manage global search lives in the top header. Ignore search-like
      // controls inside record content, grids, dialogs, or lower page sections.
      if (rect.top < -4 || rect.top > 70) continue;
      if (rect.width < 120 || rect.height < 20) continue;
      return node;
    }
  }

  return null;
}

function positionInlineLanguageSwitcher() {
  if (window !== window.top) return;
  const switcher = document.getElementById(INLINE_SWITCHER_ID);
  if (!switcher) return;

  const searchBox = findFusionHeaderSearchBox();
  const switcherWidth = Math.ceil(switcher.getBoundingClientRect().width || 188);
  const switcherHeight = Math.ceil(switcher.getBoundingClientRect().height || 34);

  if (searchBox) {
    const rect = searchBox.getBoundingClientRect();

    // Place the switcher in the open header space to the LEFT of the search
    // cluster, not immediately adjacent to the search input. Fusion-connected
    // tenants can render a Process / Hub pill directly beside the search box;
    // keeping this extra reserved gap avoids covering that native control.
    const compactGap = 14;
    const preferredReservedGap = 220;
    const minLeft = 360;
    const maxLeft = Math.max(minLeft, Math.floor(window.innerWidth - switcherWidth - 16));
    const preferredLeft = Math.floor(rect.left - switcherWidth - preferredReservedGap);
    const adjacentLeft = Math.floor(rect.left - switcherWidth - compactGap);
    const targetLeft = preferredLeft >= minLeft
      ? Math.min(maxLeft, preferredLeft)
      : Math.max(minLeft, Math.min(maxLeft, adjacentLeft));
    const targetTop = Math.max(6, Math.floor(rect.top + ((rect.height - switcherHeight) / 2)));
    switcher.style.left = targetLeft + 'px';
    switcher.style.top = targetTop + 'px';
    switcher.style.right = 'auto';
    return;
  }

  // Safe fallback when the header search has not mounted yet. This approximates
  // the reserved-gap position and is corrected on the next search-detected pass.
  switcher.style.left = Math.min(Math.max(360, Math.floor(window.innerWidth * 0.34)), Math.max(360, window.innerWidth - switcherWidth - 16)) + 'px';
  switcher.style.top = '7px';
  switcher.style.right = 'auto';
}

function scheduleInlineLanguageSwitcherPosition() {
  if (window !== window.top) return;
  if (inlineLanguageSwitcherPositionTimer) {
    clearTimeout(inlineLanguageSwitcherPositionTimer);
  }
  inlineLanguageSwitcherPositionTimer = setTimeout(() => {
    inlineLanguageSwitcherPositionTimer = null;
    positionInlineLanguageSwitcher();
  }, 50);
}

function scheduleInlineLanguageSwitcherPositionPasses() {
  scheduleInlineLanguageSwitcherPosition();
  [150, 400, 900, 1600].forEach(ms => {
    setTimeout(scheduleInlineLanguageSwitcherPosition, ms);
  });
}

function updateInlineLanguageSwitcherActive(lang) {
  if (window !== window.top) return;
  const switcher = document.getElementById(INLINE_SWITCHER_ID);
  if (!switcher) return;

  const activeOpt = INLINE_LANGUAGE_OPTIONS.find(opt => opt.lang === lang) || INLINE_LANGUAGE_OPTIONS[0];
  const triggerFlag = switcher.querySelector('.fmdlo-trigger-flag');
  const triggerLabel = switcher.querySelector('.fmdlo-trigger-label');
  if (triggerFlag) triggerFlag.className = 'fmdlo-flag fmdlo-trigger-flag ' + activeOpt.iconClass;
  if (triggerLabel) triggerLabel.textContent = activeOpt.label;

  switcher.querySelectorAll('.fmdlo-inline-btn').forEach(btn => {
    const selected = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('selected', selected);
    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
  });
  scheduleInlineLanguageSwitcherPosition();
}

function closeInlineLanguageSwitcher() {
  const switcher = document.getElementById(INLINE_SWITCHER_ID);
  if (!switcher) return;
  switcher.classList.remove('open');
  const trigger = switcher.querySelector('.fmdlo-switcher-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function toggleInlineLanguageSwitcher() {
  const switcher = document.getElementById(INLINE_SWITCHER_ID);
  if (!switcher) return;
  const willOpen = !switcher.classList.contains('open');
  switcher.classList.toggle('open', willOpen);
  const trigger = switcher.querySelector('.fmdlo-switcher-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  scheduleInlineLanguageSwitcherPosition();
}

function removeInlineLanguageSwitcher() {
  if (window !== window.top) return;
  const switcher = document.getElementById(INLINE_SWITCHER_ID);
  if (switcher && switcher.parentNode) switcher.parentNode.removeChild(switcher);
}

function setInlineLanguageSwitcherEnabled(enabled, persist) {
  if (window !== window.top) return;
  inlineLanguageSwitcherEnabled = enabled !== false;
  if (persist === true && chrome && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.set({ [INLINE_SWITCHER_STORAGE_KEY]: inlineLanguageSwitcherEnabled });
  }
  if (inlineLanguageSwitcherEnabled) {
    installInlineLanguageSwitcher();
  } else {
    removeInlineLanguageSwitcher();
  }
}

function installInlineLanguageSwitcher() {
  if (window !== window.top) return;
  if (!document.body) return;
  if (!inlineLanguageSwitcherEnabled) {
    removeInlineLanguageSwitcher();
    return;
  }

  injectInlineLanguageSwitcherStyles();

  let switcher = document.getElementById(INLINE_SWITCHER_ID);
  if (!switcher) {
    switcher = document.createElement('div');
    switcher.id = INLINE_SWITCHER_ID;
    switcher.setAttribute('data-fmdlo-ui', 'language-switcher');
    switcher.setAttribute('aria-label', 'Fusion Manage global demo language switcher');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'fmdlo-switcher-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('title', 'Change demo language');

    const kicker = document.createElement('span');
    kicker.className = 'fmdlo-trigger-kicker';
    kicker.textContent = 'Language';

    const current = document.createElement('span');
    current.className = 'fmdlo-trigger-current';

    const flag = document.createElement('span');
    flag.className = 'fmdlo-flag fmdlo-trigger-flag fmdlo-flag-original';
    flag.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.className = 'fmdlo-trigger-label';
    label.textContent = 'Original';

    const chevron = document.createElement('span');
    chevron.className = 'fmdlo-chevron';
    chevron.setAttribute('aria-hidden', 'true');

    current.appendChild(flag);
    current.appendChild(label);
    trigger.appendChild(kicker);
    trigger.appendChild(current);
    trigger.appendChild(chevron);
    trigger.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      toggleInlineLanguageSwitcher();
    });

    const menu = document.createElement('div');
    menu.className = 'fmdlo-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Demo language options');

    INLINE_LANGUAGE_OPTIONS.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fmdlo-inline-btn';
      btn.setAttribute('data-lang', opt.lang);
      btn.setAttribute('title', opt.label);
      btn.setAttribute('aria-label', opt.label);
      btn.setAttribute('role', 'option');

      const flag = document.createElement('span');
      flag.className = 'fmdlo-flag ' + opt.iconClass;
      flag.setAttribute('aria-hidden', 'true');

      const label = document.createElement('span');
      label.className = 'fmdlo-inline-label';
      label.textContent = opt.label;

      const check = document.createElement('span');
      check.className = 'fmdlo-check';
      check.textContent = '✓';
      check.setAttribute('aria-hidden', 'true');

      btn.appendChild(flag);
      btn.appendChild(label);
      btn.appendChild(check);
      btn.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        const lang = btn.getAttribute('data-lang') || 'original';
        closeInlineLanguageSwitcher();
        if (typeof window.__FMDLO_setLanguage === 'function') {
          window.__FMDLO_setLanguage(lang, true);
        }
      });

      menu.appendChild(btn);
    });

    switcher.appendChild(trigger);
    switcher.appendChild(menu);
  }

  if (switcher.parentNode !== document.body) {
    document.body.appendChild(switcher);
  }

  scheduleInlineLanguageSwitcherPositionPasses();

  if (!inlineLanguageSwitcherResizeHandlerInstalled) {
    inlineLanguageSwitcherResizeHandlerInstalled = true;
    window.addEventListener('resize', scheduleInlineLanguageSwitcherPosition, { passive: true });
  }

  if (!inlineLanguageSwitcherOutsideHandlerInstalled) {
    inlineLanguageSwitcherOutsideHandlerInstalled = true;
    document.addEventListener('pointerdown', event => {
      const switcher = document.getElementById(INLINE_SWITCHER_ID);
      if (!switcher || switcher.contains(event.target)) return;
      closeInlineLanguageSwitcher();
    }, true);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeInlineLanguageSwitcher();
    }, true);
  }

  updateInlineLanguageSwitcherActive(currentLanguage);
}

// ─── Public API exposed to popup via scripting.executeScript ─────────────────

window.__FMDLO_getState = function () {
  return {
    active: true,
    language: currentLanguage,
    translatedCount,
    skippedCount,
    inlineSwitcherEnabled: inlineLanguageSwitcherEnabled !== false,
    frameType: window === window.top ? 'top' : 'child-frame',
    href: location.href
  };
};

window.__FMDLO_setInlineSwitcherEnabled = function (enabled) {
  setInlineLanguageSwitcherEnabled(enabled !== false, true);
  return inlineLanguageSwitcherEnabled !== false;
};

window.__FMDLO_setLanguage = function (lang, forceApply) {
  lang = normalizeLang(lang);
  const shouldForceApply = forceApply === true;
  if (lang === currentLanguage && !shouldForceApply) return;
  currentLanguage = lang;
  _editFormActiveCache = { at: 0, value: false };
  updateInlineLanguageSwitcherActive(lang);
  translatedCount = 0;
  skippedCount    = 0;

  // Defensive — if the popup is invoked before boot finishes injecting
  // styles (rare), make sure .fmdlo-local-hide exists. No full-page mask
  // is shown here.
  injectAntiFlickerStyles();

  if (lang === 'original') {
    // Cancel any pending workflow-map passes from the previous language.
    clearWorkflowPassTimers();
    // Cancel any pending edit / grid stable passes.
    if (editStableTimer) { clearTimeout(editStableTimer); editStableTimer = null; }
    if (gridStableTimer) { clearTimeout(gridStableTimer); gridStableTimer = null; }
    gridRenderInProgress       = false;
    editDomWriteSuppressedUntil = 0;
    editModeRenderInProgress    = false;
    editModeLabelPassCompleted  = false;
    // Restore edit-mode label rewrites first so direct text-node restores
    // happen before broader restoreOverlay walks data-fmdloOriginalText.
    withObserverPaused(() => {
      restoreEditModeLabelTranslations(document);
      restoreOverlay();
      cleanupStuckLocalHide();
    });
    disarmEditLabelPrehide();
    // Any active anti-flicker overlay / workflow prehide must not block
    // the restored English UI.
    removeAntiFlickerOverlay();
    disarmWorkflowPrehide();
  } else {
    // Restore-then-apply guarantees JA->KO / KO->JA does not double-translate.
    withObserverPaused(() => {
      restoreEditModeLabelTranslations(document);
      restoreOverlay();
    });

    if (isAnyFusionEditFormActiveCached()) {
      // Use the edit-mode stable pass — broad applyOverlay is unsafe in an
      // active edit form.
      armEditLabelPrehide(1500);
      scheduleEditModeFastLabelPass(document, lang);
      scheduleEditModeStableLabelPass(document, lang);
    } else if (document.querySelector('#grid-spreadsheet, #spreadsheetLoader, spreadsheet')) {
      // Page is on, or is entering, a grid tab. Do not run broad applyOverlay
      // while the spreadsheet is loading; it can race Handsontable. Translate
      // only safe outer UI now and let the stable pass handle headers later.
      armGridRenderGuard(GRID_RENDER_GUARD_TIMEOUT_MS);
      withObserverPaused(() => {
        translateGridTabLabels(document, lang);
        translateGridCommandButtons(document, lang);
        if (isGridSpreadsheetReady()) translateGridSpreadsheetHeaders(document, lang);
        cleanupStuckLocalHide();
      });
      if (!isGridSpreadsheetLoading()) applyOverlay(lang);
      scheduleGridStablePass(document, lang);
    } else {
      applyOverlay(lang);
    }

    // The workflow map may render after a delay (lazy tab content, SVG
    // layout pass). Run repeat passes at 300/1000/2000 ms so first-visit
    // and tab-switch cases catch up without waiting for an unrelated mutation.
    scheduleWorkflowMapPasses(lang);

    // Same-language clicks and SPA timing races can leave a page partially
    // untranslated. Re-run normal view passes after the next render ticks.
    // Edit forms and grid renders are protected by their existing guards.
    setTimeout(() => {
      if (currentLanguage === lang && !isAnyFusionEditFormActiveCached() && !isGridRenderGuardActive() && !isGridSpreadsheetLoading()) applyOverlay(lang);
    }, 100);
    setTimeout(() => {
      if (currentLanguage === lang && !isAnyFusionEditFormActiveCached() && !isGridRenderGuardActive() && !isGridSpreadsheetLoading()) applyOverlay(lang);
    }, 350);
  }

  chrome.storage.sync.set({ overlayLanguage: lang });
  // Mirror synchronously to localStorage so the next document_start in this
  // tab (and any other tab on this origin) can hide the page before its own
  // chrome.storage callback returns.
  writeLangMirror(lang);
};

// ─── Anti-flicker overlay (document_start anti-FOUC) ─────────────────────────

function injectAntiFlickerStyles() {
  if (document.getElementById(ANTIFLICKER_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = ANTIFLICKER_STYLE_ID;
  // The body-hiding rule eliminates the frame between "overlay missing" and
  // "English UI visible". The overlay node itself is excluded so it remains
  // visible while the rest of the page is masked.
  style.textContent =
    // Full-page mask is used ONLY during initial boot. Body children are
    // hidden via CSS so even the briefest paint before the overlay attaches
    // is masked; the overlay node itself is excluded so it stays visible.
    'html.' + ANTIFLICKER_ACTIVE_CLASS + ' body > *:not(#' + ANTIFLICKER_OVERLAY_ID + ') {' +
      'visibility: hidden !important;' +
    '}' +
    '#' + ANTIFLICKER_OVERLAY_ID + ' {' +
      'position: fixed;' +
      'inset: 0;' +
      'background: #ffffff;' +
      'z-index: 2147483647;' +
      'opacity: 1;' +
      'transition: opacity 0.18s ease-out;' +
      'pointer-events: auto;' +
      'visibility: visible !important;' +
    '}' +
    '#' + ANTIFLICKER_OVERLAY_ID + '.fmdlo-fade-out {' +
      'opacity: 0;' +
      'pointer-events: none;' +
    '}' +
    // Local anti-flicker: fade individual newly-inserted subtrees while we
    // translate them. opacity (not display) avoids any layout shift, and is
    // applied to small UI containers only — never to the app shell.
    '.' + LOCAL_HIDE_CLASS + ' {' +
      'opacity: 0 !important;' +
      'transition: opacity 0.12s ease-out;' +
    '}' +
    // Workflow prehide — hides ONLY individual SVG <text> labels inside
    // workflow containers, only while they are not yet processed. Once
    // translateWorkflowMap marks a label data-fmdlo-workflow-ready="true",
    // the :not() selector stops matching and the label is visible again.
    // The whole workflow panel and the page itself are never hidden.
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [class*="workflow"] svg text:not([data-fmdlo-workflow-ready="true"]),' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [class*="Workflow"] svg text:not([data-fmdlo-workflow-ready="true"]),' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [id*="workflow"] svg text:not([data-fmdlo-workflow-ready="true"]),' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [id*="Workflow"] svg text:not([data-fmdlo-workflow-ready="true"]),' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' .workflow-map svg text:not([data-fmdlo-workflow-ready="true"]),' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' .workflowMap svg text:not([data-fmdlo-workflow-ready="true"]) {' +
      'opacity: 0 !important;' +
    '}' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [class*="workflow"] svg tspan,' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [class*="Workflow"] svg tspan,' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [id*="workflow"] svg tspan,' +
    'html.' + WORKFLOW_PREHIDE_CLASS + ' [id*="Workflow"] svg tspan {' +
      'opacity: inherit !important;' +
    '}' +
    // Edit-mode label prehide. Hides ONLY labels — never inputs, selects,
    // textareas, picklists, date pickers, field-value containers, tab
    // panels, modal bodies, or any parent that owns a form control. This
    // is the narrow safety net that keeps form fields visible/usable while
    // the dedicated edit-mode label translator catches up.
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' .field-label-value,' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' .plm-item-detail-field-label,' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' .plm-field-label,' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' .form-label,' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' label,' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' [name="section-header"] span,' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' [name="section-header"],' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' thead th,' +
    'html.' + EDIT_LABEL_PREHIDE_CLASS + ' [role="columnheader"] {' +
      'opacity: 0 !important;' +
    '}';
  (document.head || document.documentElement).appendChild(style);
}

function ensureAntiFlickerOverlayMounted() {
  const host = document.body || document.documentElement;
  if (!host) return null;
  let overlay = document.getElementById(ANTIFLICKER_OVERLAY_ID);
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = ANTIFLICKER_OVERLAY_ID;
    // Intentionally blank — a subtle neutral fade, no demo-breaking message.
  }
  if (overlay.parentNode !== host) {
    host.appendChild(overlay);
  }
  // If we attached to documentElement because body wasn't ready, watch for
  // body and reparent so it stacks normally with page content.
  if (!document.body && !_antiFlickerBodyObs) {
    _antiFlickerBodyObs = new MutationObserver(() => {
      if (!document.body) return;
      _antiFlickerBodyObs.disconnect();
      _antiFlickerBodyObs = null;
      const live = document.getElementById(ANTIFLICKER_OVERLAY_ID);
      if (live && live.parentNode !== document.body) {
        document.body.appendChild(live);
      }
    });
    _antiFlickerBodyObs.observe(document.documentElement, { childList: true, subtree: true });
  }
  return overlay;
}

function showAntiFlickerOverlay(timeoutMs) {
  injectAntiFlickerStyles();
  // The class is what synchronously hides body children via CSS. Add it
  // BEFORE mounting the overlay so even the briefest paint between body
  // parse and overlay attach is masked.
  if (document.documentElement) {
    document.documentElement.classList.add(ANTIFLICKER_ACTIVE_CLASS);
  }
  const overlay = ensureAntiFlickerOverlayMounted();
  if (overlay) overlay.classList.remove('fmdlo-fade-out');
  if (_antiFlickerTimer) clearTimeout(_antiFlickerTimer);
  _antiFlickerTimer = setTimeout(
    removeAntiFlickerOverlay,
    typeof timeoutMs === 'number' ? timeoutMs : ANTIFLICKER_TIMEOUT_MS
  );
}

function removeAntiFlickerOverlay() {
  if (_antiFlickerTimer) {
    clearTimeout(_antiFlickerTimer);
    _antiFlickerTimer = null;
  }
  if (_antiFlickerBodyObs) {
    _antiFlickerBodyObs.disconnect();
    _antiFlickerBodyObs = null;
  }
  // Drop the hiding class as we start the fade so the (translated) page
  // is visible behind the fading overlay rather than appearing only after
  // the overlay node is removed.
  if (document.documentElement) {
    document.documentElement.classList.remove(ANTIFLICKER_ACTIVE_CLASS);
  }
  const overlay = document.getElementById(ANTIFLICKER_OVERLAY_ID);
  if (!overlay) return;
  overlay.classList.add('fmdlo-fade-out');
  setTimeout(() => {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
  }, 220);
}

// ─── Initial-load staged translation passes ──────────────────────────────────

/**
 * Used only at initial document_start boot. Runs a translation pass
 * immediately and again at 50/200/450 ms while the startup mask is still up,
 * then fades the mask out. After this completes, ongoing DOM changes are
 * handled by the MutationObserver's local-hide path — no full-page mask.
 */
function runInitialTranslationPasses(lang) {
  if (!isSupportedOverlayLanguage(lang)) return;
  applyOverlay(lang);
  scheduleWorkflowMapPasses(lang);
  setTimeout(() => { if (currentLanguage === lang) applyOverlay(lang); }, 50);
  setTimeout(() => { if (currentLanguage === lang) applyOverlay(lang); }, 200);
  setTimeout(() => {
    if (currentLanguage === lang) applyOverlay(lang);
    removeAntiFlickerOverlay();
  }, 450);
}

// ─── Workflow-specific anti-flicker ──────────────────────────────────────────

// Workflow container selectors used for both "is this added node workflow
// related?" detection and the prehide CSS targets. Kept narrow on purpose.
const WORKFLOW_DETECT_SELECTORS = [
  '[class*="workflow"]',
  '[class*="Workflow"]',
  '[id*="workflow"]',
  '[id*="Workflow"]',
  '.workflow-map',
  '.workflowMap'
];
const WORKFLOW_DETECT_SELECTOR_STR = WORKFLOW_DETECT_SELECTORS.join(',');

function armWorkflowPrehide(timeoutMs) {
  if (!isSupportedOverlayLanguage(currentLanguage)) return;
  if (!document.documentElement) return;
  document.documentElement.classList.add(WORKFLOW_PREHIDE_CLASS);
  if (_workflowPrehideTimer) clearTimeout(_workflowPrehideTimer);
  _workflowPrehideTimer = setTimeout(
    disarmWorkflowPrehide,
    typeof timeoutMs === 'number' ? timeoutMs : 1000
  );
}

function disarmWorkflowPrehide() {
  if (_workflowPrehideTimer) {
    clearTimeout(_workflowPrehideTimer);
    _workflowPrehideTimer = null;
  }
  if (document.documentElement) {
    document.documentElement.classList.remove(WORKFLOW_PREHIDE_CLASS);
  }
}

/**
 * Workflow-only "covered" pass. Arms the prehide CSS for ~1s, runs
 * translateWorkflowMap immediately and again at 50/200/350 ms, then disarms.
 * Throttled — repeated triggers within WORKFLOW_PASS_MIN_INTERVAL_MS just
 * re-arm the prehide timer without queuing more passes.
 */
function runWorkflowCoveredPass(root, lang) {
  const _lang = lang || currentLanguage;
  if (!isSupportedOverlayLanguage(_lang)) return;
  const _root = root || document;

  const now = Date.now();
  if (now - _lastWorkflowPass < WORKFLOW_PASS_MIN_INTERVAL_MS) {
    // Refresh prehide timer; existing scheduled passes still pending.
    armWorkflowPrehide(1000);
    return;
  }
  _lastWorkflowPass = now;

  armWorkflowPrehide(1000);
  translateWorkflowMap(_root, _lang);
  setTimeout(() => {
    if (currentLanguage === _lang) translateWorkflowMap(_root, _lang);
  }, 50);
  setTimeout(() => {
    if (currentLanguage === _lang) translateWorkflowMap(_root, _lang);
  }, 200);
  setTimeout(() => {
    if (currentLanguage === _lang) translateWorkflowMap(_root, _lang);
    disarmWorkflowPrehide();
  }, 350);
}

function isAddedNodeWorkflowRelated(node) {
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return false;
  try {
    if (node.matches && node.matches(WORKFLOW_DETECT_SELECTOR_STR)) return true;
    if (node.closest && node.closest(WORKFLOW_DETECT_SELECTOR_STR)) return true;
    if (node.querySelector && node.querySelector(WORKFLOW_DETECT_SELECTOR_STR)) return true;
  } catch (_) {}
  // SVG primitives inside a workflow container ancestor.
  const tag = (node.localName || node.tagName || '').toLowerCase();
  if (tag === 'svg' || tag === 'text' || tag === 'tspan') {
    try {
      if (node.closest && node.closest(WORKFLOW_DETECT_SELECTOR_STR)) return true;
    } catch (_) {}
  }
  return false;
}

function _readAttrLower(el, name) {
  if (!el || !el.getAttribute) return '';
  const v = el.getAttribute(name);
  return v ? v.toLowerCase() : '';
}

function _readClassLower(el) {
  const cn = el && el.className;
  if (typeof cn === 'string') return cn.toLowerCase();
  if (cn && typeof cn.baseVal === 'string') return cn.baseVal.toLowerCase();
  return '';
}

function isWorkflowIndicator(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
  if ((el.id || '').toLowerCase().includes('workflow')) return true;
  if (_readClassLower(el).includes('workflow')) return true;
  if (_readAttrLower(el, 'title').includes('workflow')) return true;
  if (_readAttrLower(el, 'aria-label').includes('workflow')) return true;
  if (_readAttrLower(el, 'href').includes('workflow')) return true;
  if (_readAttrLower(el, 'data-testid').includes('workflow')) return true;

  // textContent check is restricted to small clickable elements only — never
  // read textContent of large containers (would be costly and noisy).
  const tag = el.tagName;
  if (tag === 'A' || tag === 'BUTTON' || tag === 'SPAN' || tag === 'LI' || tag === 'LABEL') {
    const text = (el.textContent || '').toLowerCase().trim();
    if (text.length < 80 && (text.indexOf('approval workflow') !== -1 || text.indexOf('genehmigungs-workflow') !== -1)) return true;
  }
  return false;
}

/**
 * Narrow capture-phase pointerdown hook. Arms the workflow prehide CSS only
 * when the clicked element clearly relates to workflow navigation. Does not
 * arm anything for general menu/tab/item clicks.
 */
function maybeArmWorkflowPrehide(e) {
  if (!isSupportedOverlayLanguage(currentLanguage)) return;
  let el = e && e.target;
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return;
  for (let depth = 0; depth < 4 && el; depth++) {
    if (isWorkflowIndicator(el)) {
      runWorkflowCoveredPass(document, currentLanguage);
      return;
    }
    el = el.parentElement;
  }
}

function installWorkflowClickHook() {
  if (document.__fmdloWorkflowHookInstalled) return;
  document.__fmdloWorkflowHookInstalled = true;
  document.addEventListener('pointerdown', maybeArmWorkflowPrehide, true);
}

// ─── Edit-click + grid-click protection hooks ────────────────────────────────

// Capture-phase click handler: when the user clicks an Edit button, arm the
// edit-label prehide CSS, suppress DOM writes briefly, and schedule both the
// fast and the stable edit-mode label passes. Form fields stay visible (we
// only hide labels), so the user can interact while translation catches up.
function maybeHandleEditClick(event) {
  if (!isSupportedOverlayLanguage(currentLanguage)) return;

  const clickable = closestClickable(event.target);
  if (!clickable) return;

  const text = normalizeText(
    clickable.innerText ||
    clickable.textContent ||
    clickable.getAttribute('title') ||
    clickable.getAttribute('aria-label') ||
    ''
  );

  if (text !== 'Edit' && text !== '編集' && text !== '편집' && text !== 'Bearbeiten') return;

  cleanupStuckLocalHide();
  editModeLabelPassCompleted = false;
  armEditLabelPrehide(1500);
  suppressEditDomWrites(1800);
  scheduleEditModeFastLabelPass(document, currentLanguage);
  scheduleEditModeStableLabelPass(document, currentLanguage);
}

// Capture-phase click handler: when the user clicks a grid tab or the grid
// Add button, arm the grid render guard so broad translation defers to the
// grid stable pass. This prevents broad applyOverlay from racing
// Handsontable's render and from blanking #grid-spreadsheet.
function maybeHandleGridTabOrAddClick(event) {
  if (!isSupportedOverlayLanguage(currentLanguage)) return;

  const isGridTab = !!isGridTabClickTarget(event.target);
  const isGridAdd = isGridAddButtonClickTarget(event.target);

  if (!isGridTab && !isGridAdd) return;

  armGridRenderGuard(GRID_RENDER_GUARD_TIMEOUT_MS);
  scheduleGridStablePass(document, currentLanguage);
}

function installEditAndGridClickHooks() {
  if (document.__fmdloEditGridHooksInstalled) return;
  document.__fmdloEditGridHooksInstalled = true;
  document.addEventListener('click', maybeHandleEditClick, true);
  document.addEventListener('click', maybeHandleGridTabOrAddClick, true);
}

// ─── Boot ─────────────────────────────────────────────────────────────────────

function runWhenBodyReady(fn) {
  if (document.body) { fn(); return; }
  document.addEventListener('DOMContentLoaded', fn, { once: true });
}

function normalizeLang(raw) {
  return (isSupportedOverlayLanguage(raw)) ? raw : 'original';
}

function readEarlyLangSync() {
  try { return normalizeLang(localStorage.getItem(FMDLO_LANG_STORAGE_KEY)); }
  catch (_) { return 'original'; }
}

function writeLangMirror(lang) {
  try { localStorage.setItem(FMDLO_LANG_STORAGE_KEY, normalizeLang(lang)); }
  catch (_) { /* localStorage unavailable in some frames */ }
}

if (window === window.top && chrome && chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'sync' || !changes[INLINE_SWITCHER_STORAGE_KEY]) return;
    const nextEnabled = changes[INLINE_SWITCHER_STORAGE_KEY].newValue !== false;
    setInlineLanguageSwitcherEnabled(nextEnabled, false);
  });
}

(function boot() {
  // Always inject the anti-flicker / local-hide stylesheet, regardless of
  // language. The .fmdlo-local-hide rule must exist before any popup-driven
  // language switch attempts to use it.
  injectAntiFlickerStyles();

  // STAGE 1 — SYNCHRONOUS, document_start.
  // Read the localStorage mirror BEFORE any async call so the overlay can be
  // mounted before Fusion Manage paints. The class is what actually hides the
  // body content via CSS; the overlay node is the visual mask on top.
  const earlyLang = readEarlyLangSync();
  if (isSupportedOverlayLanguage(earlyLang)) {
    currentLanguage = earlyLang;
    showAntiFlickerOverlay(ANTIFLICKER_TIMEOUT_MS);
    // Arm workflow prehide synchronously too — covers reloads that land
    // directly on the Approval Workflow tab.
    armWorkflowPrehide(1500);
  }

  // STAGE 2 — chrome.storage.sync is the source of truth.
  chrome.storage.sync.get(['overlayLanguage', INLINE_SWITCHER_STORAGE_KEY], result => {
    const lang = normalizeLang(result && result.overlayLanguage);
    inlineLanguageSwitcherEnabled = !result || result[INLINE_SWITCHER_STORAGE_KEY] !== false;
    currentLanguage = lang;
    writeLangMirror(lang);

    if (lang === 'original') {
      // Storage says original — earlyLang may have been wrong. Drop the
      // overlay immediately and do not run translation.
      removeAntiFlickerOverlay();
      disarmWorkflowPrehide();
    } else if (earlyLang !== lang) {
      // Storage disagreed with the mirror (e.g. first run, or popup-changed
      // in another tab while this tab was closed). Cover now.
      showAntiFlickerOverlay(ANTIFLICKER_TIMEOUT_MS);
      armWorkflowPrehide(1500);
    }

    // STAGE 3 — apply translation as soon as body exists, in staged passes.
    runWhenBodyReady(() => {
      if (!document.body) return;

      if (lang !== 'original') {
        // No single 200ms wait — translate immediately, then again as the
        // SPA renders. The startup mask is still up and is faded out by
        // runInitialTranslationPasses after the final pass.
        runInitialTranslationPasses(lang);
      }
      // After boot, the MutationObserver handles new DOM via local hide of
      // small UI containers only. The workflow click hook adds narrow
      // pointerdown coverage for explicit workflow-tab navigation. The
      // edit/grid click hooks arm the edit-label prehide and the grid
      // render guard when the user clicks Edit / a grid tab / Add.
      observeDomChanges();
      installWorkflowClickHook();
      installEditAndGridClickHooks();
      installInlineLanguageSwitcher();
    });
  });
})();
