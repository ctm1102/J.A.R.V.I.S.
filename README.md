# J.A.R.V.I.S. — WEB MARK II
[웹 자비스 실행](https://ctm1102.github.io/J.A.R.V.I.S./) · [Windows MARK I 실행 파일](https://github.com/ctm1102/J.A.R.V.I.S./releases/tag/v1.1.1)

Web 2.0.0: 암호화된 사용자 금고, 대화 콘솔, 프로젝트 문서, 기억, 일정, 음성 입출력 지원(브라우저 의존), 가상 수트, Supabase Auth와 암호화 백업. 최초 실행 시 10자 이상 비밀번호를 등록하세요. 실제 생성형 AI는 사용자가 설치한 Ollama 모델을 연결할 때 작동합니다. 규칙 엔진은 명령, 계산 및 계획을 처리합니다. 서버 규칙 엔진은 Supabase 인증이 필요합니다. 음성 인식 제공자에게 음성이 전달될 수 있습니다.

Cloud: Supabase Dashboard의 Project API Keys에서 publishable key를 복사하여 설정 화면에 입력하세요. 실제 키나 개인 데이터는 저장소에 포함되지 않습니다. 이메일 인증 및 로그인 후 암호화 백업을 업로드하거나 복원할 수 있습니다. 웹 금고와 데스크톱 금고는 형식이 다르며 자동 동기화되지 않습니다.

Ollama: 설치 후 원하는 모델을 준비하고 OLLAMA_ORIGINS 환경변수에 https://ctm1102.github.io 를 허용한 뒤 Ollama를 재시작하고 모델 이름을 지정하세요. 네트워크에 Ollama를 노출하지 마세요.

보안: 로컬 AES-GCM/PBKDF2, 로그인 실패 제한, 자동 잠금 및 앱 내 기밀 접근 제한, 클라우드 RLS. 로컬 접근 제한은 브라우저 및 장치 관리자의 우회를 완벽히 막지 못합니다. 공개 웹 UI 코드는 브라우저에 전달되므로 볼 수 있으며 서버 엔진 소스와 비밀 키는 공개하지 않습니다. Windows 원본 Python 소스는 별도 보관하며 이전 배포는 유지됩니다. 실제 장치 제어 기능은 웹에서 실행하지 않습니다.
