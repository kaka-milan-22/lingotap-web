---
title: "Claude API 키를 발급받아 LingoTap에서 사용하는 방법"
description: "Claude Console에서 워크스페이스를 지정해 Anthropic 키를 발급받고 LingoTap에서 번역을 테스트하세요."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

기기 내 번역은 무료입니다. Cloud AI(BYOK)는 본인의 API 키를 사용하며 요금이 부과될 수 있습니다.

Claude API 키는 Anthropic에 보내는 요청을 인증합니다. Claude.ai는 채팅용이며 개발자 권한, 워크스페이스, API 청구는 Claude Console에서 관리합니다.

## 키 발급

1. <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> 계정을 만들거나 로그인하세요. 키를 만들 수 없다면 조직 관리자에게 권한을 요청하세요.
2. API keys에서 Create key를 누르세요. 연결 방식 선택 화면이 나오면 API 키로 계속 진행하고 이름과 만료 기간을 설정하세요.
3. 연결할 계정으로 본인을 선택하고 Scope를 LingoTap에서 사용할 워크스페이스로 한정하세요.
4. 전체 키가 보일 때 복사해 비밀번호 관리자에 보관하세요. 값을 잃어버리면 새 키를 발급받으세요.

## 요금 안내

LingoTap은 무료 오픈 소스 Chrome 확장 프로그램입니다. AI 서비스는 API 사용량에 따라 요금을 청구할 수 있습니다. LingoTap은 키를 판매하거나 무료 크레딧을 보장하지 않습니다. **Claude Pro나 Max에 API 사용량이 포함되나요?** Pro에는 API 크레딧이 포함되지 않습니다. 대상 Max 구독자는 Console 조직을 연결해 월별 API 크레딧을 받을 수 있습니다. 번역 전에 잔액을 확인하세요. API 사용량은 채팅과 별도로 집계됩니다.

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · 요금 안내</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## LingoTap 설정

1. Chrome 도구 모음에서 확장 프로그램 설정을 열고 Claude (Anthropic) 선택 후 API 키를 붙여 넣으세요.
2. ‘모델 불러오기’를 누르고 표시된 API 호스트에 대한 접근을 허용하세요. 사용 가능한 텍스트 생성 모델을 선택하세요. 음성 및 임베딩 모델로는 번역할 수 없습니다.
3. ‘번역 테스트’를 눌러 예문을 보내세요. API 요금이 발생할 수 있습니다. 번역 결과를 확인하고 저장한 뒤 번역할 탭을 새로 고치세요.
