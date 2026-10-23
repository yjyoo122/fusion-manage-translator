<p align="center">
  <img src="icons/icon128.png" width="88" alt="">
</p>

<h1 align="center">Fusion Manage Global Demo Switcher</h1>

<p align="center">
  <a href="README.md">English</a> &nbsp;·&nbsp; <a href="README.ja.md">日本語</a> &nbsp;·&nbsp; <b>한국어</b>
</p>

<p align="center">
  <a href="https://github.com/yjyoo122/fusion-manage-translator/releases/latest"><img src="https://img.shields.io/github/v/release/yjyoo122/fusion-manage-translator?label=%EC%B5%9C%EC%8B%A0%20%EB%B2%84%EC%A0%84&color=0696d7" alt="최신 버전"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/%EB%B3%80%EA%B2%BD%20%EC%9D%B4%EB%A0%A5-CHANGELOG-555" alt="변경 이력"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-555" alt="MIT 라이선스"></a>
</p>

**Autodesk Fusion Manage** 화면을 **영어(원문)·일본어·한국어·독일어** 중 원하는 언어로 바로 전환해 주는 Chrome 확장 프로그램입니다. 같은 데모 환경 그대로, 국가와 언어가 다른 고객에게 데모를 진행할 수 있습니다.

바뀌는 것은 화면에 보이는 라벨뿐입니다. Fusion Manage 데이터를 변경·저장·전송하지 않습니다.

<p align="center">
  <img src="docs/images/popup.png" width="300" alt="확장 프로그램 팝업 화면: Original, 일본어, 한국어, 독일어 중 선택">
</p>

## 목차

- [주요 기능](#features)
- [시작하기 전에](#requirements)
- [설치 방법(처음 설치할 때)](#install)
- [사용 방법](#usage)
- [새 버전으로 업데이트](#update)
- [제거](#uninstall)
- [문제 해결](#troubleshooting)
- [개인정보 및 권한](#privacy)
- [버전 이력](#history)

<a id="features"></a>
## 주요 기능

- **클릭 한 번으로 언어 전환** — 툴바 아이콘에서 Original(영어) / 日本語 / 한국어 / Deutsch 중 하나를 선택하면 됩니다.
- **Fusion Manage 화면 안의 언어 메뉴** — Fusion Manage 헤더에 언어 전환 드롭다운을 표시할 수 있어, 데모 도중에도 확장 프로그램을 열지 않고 바로 전환할 수 있습니다. (끌 수도 있습니다.)
- **언어당 1,200개 이상의 Fusion Manage 용어 지원** — 메뉴, 탭, 버튼, 필드 이름, 워크플로 및 프로젝트 관리 화면 등을 번역합니다.
- **데이터는 그대로** — 레코드 번호, 날짜, 이메일 주소, 사용자가 입력한 내용은 번역하지 않으며 건드리지 않습니다.
- **선택한 언어 기억** — 다른 페이지로 이동해도 선택한 언어가 유지됩니다.
- **디버그 정보** — 현재 언어와 번역된 라벨 수를 보여 주어 문제를 파악할 때 도움이 됩니다.
- Fusion Manage 페이지(`https://*.autodeskplm360.net`)에서**만** 동작합니다.

<a id="requirements"></a>
## 시작하기 전에

| 필요한 것 | 참고 |
|---|---|
| **Google Chrome**(또는 Microsoft Edge), Windows 또는 Mac | Edge도 거의 같은 방법으로 설치합니다. [Microsoft Edge를 사용하는 경우](#edge)를 참고하세요. |
| **Fusion Manage 테넌트** 접속 권한 | 주소는 `https://회사명.autodeskplm360.net` 형식입니다. |
| Chrome <b>개발자 모드</b>를 켤 수 있는 환경 | 회사에서 관리하는 PC에서는 막혀 있을 수 있습니다. 스위치가 회색으로 비활성화되어 있다면 [문제 해결](#troubleshooting)을 참고하세요. |
| 약 **5분** | |

> [!NOTE]
> 이 확장 프로그램은 Chrome 웹 스토어에서 배포하지 않습니다. PC에 있는 폴더에서 직접 불러와 설치합니다('압축해제된 확장 프로그램 로드'). 그래서 개발자 모드가 필요하고, 업데이트도 직접 해야 합니다. (1분 정도면 됩니다. [업데이트 방법](#update) 참고)

<a id="install"></a>
## 설치 방법(처음 설치할 때)

### 1단계 — 최신 버전 다운로드

1. <b>[최신 릴리스 페이지](https://github.com/yjyoo122/fusion-manage-translator/releases/latest)</b>를 엽니다.
2. <b>Assets</b>에 있는 **`fusion-manage-translator-vX.Y.Z.zip`** 파일(X.Y.Z는 버전 번호)을 클릭해 다운로드합니다.

> [!TIP]
> `fusion-manage-translator-v….zip` 파일을 받으세요. 'Source code (zip)'도 동작은 하지만, 설명서 등 불필요한 파일이 함께 들어 있고 폴더도 한 단계 더 깊습니다.

### 2단계 — 계속 보관할 폴더에 압축 풀기

1. 다운로드한 ZIP 파일을 마우스 오른쪽 버튼으로 클릭하고 <b>[압축 풀기...]</b>를 선택합니다.
2. 압축을 풀 위치로 지우지 않을 폴더를 지정합니다. 예: **`C:\Tools\FusionManageTranslator`**
   *(Mac: ZIP 파일을 더블클릭해 압축을 푼 뒤, 생성된 폴더를 `문서/FusionManageTranslator` 등으로 옮깁니다.)*
3. 해당 폴더를 열어 **`manifest.json` 파일이 폴더 바로 안에 있는지** 확인합니다. (다른 폴더 안에 한 번 더 들어 있으면 안 됩니다.)

> [!IMPORTANT]
> Chrome은 이 폴더에서 확장 프로그램을 직접 불러옵니다. 설치한 뒤에는 **폴더를 삭제하거나 옮기거나 이름을 바꾸지 마세요.** '다운로드' 폴더에 그대로 두면 정리하다가 지울 수 있으니 피하세요. 폴더가 없어지면 확장 프로그램도 사용할 수 없습니다.

### 3단계 — 확장 프로그램 페이지를 열고 '개발자 모드' 켜기

1. Chrome 주소창에 <b>`chrome://extensions`</b>를 입력하고 Enter 키를 누릅니다.
2. 오른쪽 위의 <b>[개발자 모드]</b>를 켭니다.

<img src="docs/images/ko/step3-developer-mode.png" width="760" alt="chrome://extensions 화면, 오른쪽 위의 개발자 모드 스위치를 빨간 상자로 표시">

### 4단계 — '압축해제된 확장 프로그램 로드'로 폴더 선택

1. 새 버튼 3개가 나타납니다. <b>[압축해제된 확장 프로그램 로드]</b>를 클릭합니다.
2. 창이 열리면 2단계의 폴더(`manifest.json`이 들어 있는 폴더)를 선택하고 <b>[폴더 선택]</b>을 클릭합니다.

<img src="docs/images/ko/step4-load-unpacked.png" width="760" alt="페이지 왼쪽 위의 압축해제된 확장 프로그램 로드 버튼을 빨간 상자로 표시">

### 5단계 — 설치 확인

**Fusion Manage Global Demo Switcher** 카드가 버전 번호와 함께 표시됩니다. 카드 오른쪽 아래의 스위치가 **켜짐(파란색)** 상태인지 확인하세요.

<img src="docs/images/ko/step5-installed.png" width="760" alt="확장 프로그램 페이지에 표시된 Fusion Manage Global Demo Switcher 카드">

> [!NOTE]
> 카드에 표시되는 ID는 PC마다 다릅니다. 정상입니다.

### 6단계 — 툴바에 아이콘 고정

1. 주소창 오른쪽의 **확장 프로그램 아이콘**(퍼즐 조각 🧩)을 클릭합니다.
2. **Fusion Manage Global Demo Switcher** 옆의 **핀** 📌을 클릭합니다.

이제 지구본 아이콘이 툴바에 항상 표시됩니다.

### 7단계 — 사용해 보기

1. Fusion Manage 테넌트를 엽니다. **이미 열려 있었다면 페이지를 새로고침(F5)하세요.** 확장 프로그램은 설치한 뒤에 불러온 페이지에서만 동작합니다.
2. 확장 프로그램 아이콘을 클릭하고 언어를 선택합니다. 화면이 바로 바뀝니다.
3. 영어로 되돌리려면 <b>Original</b>을 선택합니다.

이제 설치가 끝났습니다. 🎉

<a id="edge"></a>
### Microsoft Edge를 사용하는 경우

방법은 Chrome과 거의 같고, 다음 두 가지만 다릅니다.

- `chrome://extensions` 대신 <b>`edge://extensions`</b>를 엽니다.
- Edge에서는 **[개발자 모드]** 스위치가 화면 왼쪽 메뉴에 있습니다. (메뉴가 보이지 않으면 창을 넓혀 보세요.) 켠 다음, Chrome의 '압축해제된 확장 프로그램 로드'에 해당하는 버튼을 클릭합니다.

<a id="usage"></a>
## 사용 방법

| 하고 싶은 작업 | 방법 |
|---|---|
| 표시 언어 바꾸기 | 툴바 아이콘 → **Original / 日本語 / 한국어 / Deutsch** 중 선택. Fusion Manage 헤더의 언어 메뉴에서도 바꿀 수 있습니다. |
| 영어로 되돌리기 | <b>Original</b>을 선택합니다. |
| Fusion Manage 화면 안의 언어 메뉴 숨기기 | 툴바 아이콘 → <b>Show header dropdown</b>을 끕니다. |
| 제대로 동작하는지 확인 | 툴바 아이콘을 열었을 때 상태 표시가 <b>Active on Fusion Manage page</b>인지 확인합니다. <b>Debug info</b>에 번역된 라벨 수가 표시됩니다. |

> [!NOTE]
> 확장 프로그램 팝업 자체는 영어로 표시됩니다.

<a id="update"></a>
## 새 버전으로 업데이트

'압축해제된 확장 프로그램'은 자동으로 업데이트되지 않습니다. 새 버전이 나오면 다음과 같이 업데이트하세요.

1. [최신 릴리스 페이지](https://github.com/yjyoo122/fusion-manage-translator/releases/latest)에서 새 **`fusion-manage-translator-vX.Y.Z.zip`** 파일을 다운로드합니다.
2. <b>2단계에서 사용한 폴더와 같은 폴더</b>에 압축을 풉니다. 같은 이름의 파일을 바꿀지 물으면 <b>파일을 바꾸는(덮어쓰는) 쪽</b>을 선택합니다.
3. <b>`chrome://extensions`</b>를 열고 확장 프로그램 카드의 <b>새로고침 버튼 ↻</b>을 클릭합니다. 카드의 버전 번호가 새 버전으로 바뀝니다.
4. 열려 있는 Fusion Manage 탭을 새로고침(F5)합니다.

<img src="docs/images/ko/update-reload.png" width="420" alt="확장 프로그램 카드의 버전 번호와 새로고침 버튼을 빨간 상자로 표시">

**지금 쓰는 버전 확인:** 카드에 표시된 버전 번호를 이 페이지 맨 위의 '최신 버전' 배지와 비교해 보세요. 버전별 변경 내용은 [변경 이력(CHANGELOG)](CHANGELOG.md)에서 볼 수 있습니다.

> [!TIP]
> Git으로 이 저장소를 클론해 사용 중이라면 1~2단계 대신 해당 폴더에서 `git pull`을 실행한 뒤 새로고침하세요.

<a id="uninstall"></a>
## 제거

1. `chrome://extensions`를 열고 <b>Fusion Manage Global Demo Switcher</b>의 <b>[삭제]</b>를 클릭합니다.
2. 2단계의 폴더를 삭제합니다.

<a id="troubleshooting"></a>
## 문제 해결

| 증상 | 해결 방법 |
|---|---|
| 불러올 때 **manifest 관련 오류**('Manifest file is missing or unreadable' 등)가 표시됨 | 폴더를 잘못 선택했습니다. `manifest.json`이 바로 안에 있는 폴더를 선택하세요. (생각보다 한 단계 아래인 경우가 많습니다.) |
| <b>개발자 모드가 회색으로 비활성화</b>되어 있거나 '조직에서 관리한다'는 표시가 있음 | 회사 IT 정책으로 이런 방식의 확장 프로그램 설치가 제한되어 있습니다. 사용자 쪽에서는 해결할 수 없으니 사내 IT 부서에 문의하세요. |
| **아무것도 번역되지 않음** | ① 주소가 `https://….autodeskplm360.net`인지 확인합니다. ② 페이지를 새로고침(F5)합니다. ③ `chrome://extensions`에서 확장 프로그램 스위치가 켜져 있는지 확인합니다. ④ 아이콘을 클릭해 *Original* 이외의 언어를 선택합니다. |
| **일부 단어가 영어로 남아 있음** | Fusion Manage 기본 용어만 번역합니다. 품목 이름, 설명, 사용자 정의 필드 값 같은 고객 데이터는 일부러 번역하지 않습니다. 테넌트에만 있는 사용자 정의 필드 이름은 아직 용어집에 없을 수 있습니다. |
| 파일을 옮긴 뒤 **확장 프로그램이 사라지거나 오류가 남** | 2단계의 폴더가 이동되었거나 삭제되었습니다. 원래 위치로 되돌리거나, [삭제]한 다음 새 위치로 4단계를 다시 진행하세요. |
| **언어 메뉴가 헤더의 다른 요소를 가림** | 팝업에서 <b>Show header dropdown</b>을 끄고 툴바 아이콘으로 전환하세요. |

그래도 해결되지 않으면 스크린샷과 버전 번호를 첨부해 [Issue를 등록](https://github.com/yjyoo122/fusion-manage-translator/issues)해 주세요.

<a id="privacy"></a>
## 개인정보 및 권한

- 분석이나 추적을 하지 않으며, 번역 서비스와 통신하지도 않습니다. (번역어는 모두 확장 프로그램에 내장되어 있습니다.)
- Fusion Manage 페이지의 텍스트는 화면의 라벨을 바꾸기 위해서만 읽습니다. 데이터를 변경·저장·전송하지 않습니다.

| 권한 | 용도 |
|---|---|
| `storage` | 선택한 언어와 헤더 언어 메뉴 표시 여부를 기억하기 위해 |
| `activeTab`, `scripting` | 툴바 팝업에서 열려 있는 Fusion Manage 탭으로 언어 설정을 전달하기 위해 |
| `https://*.autodeskplm360.net/*` 접근 | 확장 프로그램이 동작하는 유일한 사이트입니다 |

<a id="history"></a>
## 버전 이력

- **[CHANGELOG.md](CHANGELOG.md)** — 버전별 변경 내용
- **[Releases](https://github.com/yjyoo122/fusion-manage-translator/releases)** — 이전 버전을 포함해 모든 버전을 다운로드할 수 있습니다

## 라이선스

[MIT](LICENSE)
