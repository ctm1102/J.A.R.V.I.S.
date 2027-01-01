# J.A.R.V.I.S. — MARK I v1.1.1
개인 연구용 AI 데스크톱 시스템의 공개 실행 파일 배포 저장소입니다. 작성 원본과 개인 데이터는 별도 보관합니다.

## Windows 11
빌드 성공 후 Releases에서 LOCAL 또는 CLOUD ZIP을 내려받아 압축을 풀고 JARVIS.exe를 실행하세요. 첫 실행 시 본인의 비밀번호를 등록합니다. 서명되지 않은 실행 파일은 Windows의 경고가 나올 수 있습니다.

Python 3.12 환경에서는 저장소를 다운로드한 뒤 `python -m pip install -r requirements.txt` 및 `python launch.py`로 실행할 수 있습니다. 이 방식에서 로컬 모드는 runtime 폴더에 빈 edition.local 파일을 만드세요. Cloud 모드는 runtime/.env에 본인의 설정을 넣으세요.

## Cloud 설정
EXE 옆에 .env.example을 .env로 복사하고 본인의 Supabase URL과 publishable key를 설정합니다. service_role key를 사용하지 마세요. 백업 동기화에는 사용자가 인증한 계정과 RLS가 설정된 Supabase 백업 테이블이 필요합니다.

## 기능
암호화된 SQLite 연구 자료 및 기억, 비밀번호 인증과 잠금, 기밀 등급, 승인 기반 프로그램 실행, 시스템 상태, 가상 수트, 선택적 로컬 모델 및 암호화 클라우드 백업 지원. 실제 수트나 음성 인식은 아직 연결되지 않았습니다.

## 보안
공개 배포본에는 Python 원본, 개인 프로필, 실제 API 키, 토큰 및 DB를 포함하지 않습니다. 실행용 Python 바이트코드와 EXE는 역분석 가능하며 보안 경계가 아닙니다. 데이터 암호화, 인증, RLS가 실질적인 보호 수단입니다. 개인 설정과 DB를 이 저장소에 올리지 마세요.

## 자동 검증
Windows용 실행 파일 빌드 및 임시 DB 자체 테스트를 GitHub Actions에서 수행합니다. 빌드가 완료되면 Release가 게시됩니다.
