---
title: "OpenAI API 키를 발급받아 LingoTap에서 사용하는 방법"
description: "OpenAI 프로젝트에서 키와 권한을 설정하고 Chrome 확장 프로그램 LingoTap에서 텍스트 모델을 테스트하세요."
category: "tutorials"
published: "2026-12-12"
updated: "2026-12-16"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

기기 내 번역은 무료입니다. Cloud AI(BYOK)는 본인의 API 키를 사용하며 요금이 부과될 수 있습니다.

API 키는 요청이 어느 OpenAI 프로젝트에 속하는지 식별합니다. Platform 계정과 해당 프로젝트에서 키를 만들 권한이 필요합니다.

## 키 발급

1. <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a>에 로그인하고 비용을 처리할 프로젝트로 전환하세요. 프로젝트가 보이지 않으면 관리자에게 문의하세요.
2. API Keys에서 Create new secret key를 누르고 용도를 알아볼 수 있는 이름을 입력하세요.
3. 프로젝트를 확인하세요. Restricted를 선택한다면 모델 목록 조회와 생성 요청(Chat Completions 또는 Responses)을 허용하세요.
4. 전체 키가 보일 때 복사해 비밀번호 관리자에 보관하세요. 값을 잃어버리면 새 키를 발급받으세요.

## 요금 안내

LingoTap은 무료 오픈 소스 Chrome 확장 프로그램입니다. AI 서비스는 API 사용량에 따라 요금을 청구할 수 있습니다. LingoTap은 키를 판매하거나 무료 크레딧을 보장하지 않습니다. OpenAI는 모델이 받는 텍스트와 생성하는 텍스트의 양에 따라 요금을 계산합니다. 모델 가격과 프로젝트 사용량 및 잔액을 확인하세요.

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · 요금 안내</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## LingoTap 설정

1. Chrome 도구 모음에서 확장 프로그램 설정을 열고 OpenAI 선택 후 API 키를 붙여 넣으세요.
2. ‘모델 불러오기’를 누르고 표시된 API 호스트에 대한 접근을 허용하세요. 사용 가능한 텍스트 생성 모델을 선택하세요. 음성 및 임베딩 모델로는 번역할 수 없습니다.
3. ‘번역 테스트’를 눌러 예문을 보내세요. API 요금이 발생할 수 있습니다. 번역 결과를 확인하고 저장한 뒤 번역할 탭을 새로 고치세요.
