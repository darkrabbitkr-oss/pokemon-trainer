(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))l(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const m of n.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function i(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function l(o){if(o.ep)return;o.ep=!0;const n=i(o);fetch(o.href,n)}})();const u={gameTitle:"포켓몬 트레이너 시뮬레이터",shortTitle:"포켓몬 트레이너 시뮬레이터",heroHeadline:"목표·전술·4기술만 지휘하라 — 16개 전용 경기장에서 펼쳐지는 순수 포켓몬 감독 시뮬레이션.",heroDescription:"직접 걷거나 기술을 클릭할 필요 없이, 감독으로서 목표·선발·4기술 배치·터치라인 전술만 지시하면 AI가 4프레임 보행으로 관동·성도 102개 3D 월드(16개 체육관 전용 광폭 경기장 포함)를 누비며 낚시·풀숲 포획·배지 동적 스케일링 체육관전·전설 11종 이벤트까지 스스로 수행합니다.",latestVersion:"v2.7.0",webPlayUrl:"./play/",winExeUrl:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.7.0/Pokemon-Trainer-Simulator-v2.7.0-Setup-x64.exe",winExeFilename:"Pokemon-Trainer-Simulator-v2.7.0-Setup-x64.exe",dmgDirectUrl:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.7.0/Pokemon-Trainer-Simulator-v2.7.0-macOS-arm64.dmg",dmgFilename:"Pokemon-Trainer-Simulator-v2.7.0-macOS-arm64.dmg",gatekeeperCmd:'xattr -cr "/Applications/PokemonTrainerSimulator.app"',legalNotice:"실시간 액션 배틀 시스템 영감 출처: 『포켓몬 레조넌스 (Pokémon Resonance)』 — 개발자 Boying (reso.jhcloud.kr) · © Pokémon / Nintendo / Creatures Inc. / GAME FREAK inc."},me=[{id:"ball-economy-pokemart",pillLabel:"NEW · 배지 연동 마트 & 프리미어볼",pillTone:"gold",title:"배지 0/2/5개 해금 프렌들리숍 · 백화점 특선 특수볼 · 몬스터볼 10개당 프리미어볼 +1",description:"포켓몬센터 무료 볼 리필을 전면 폐지하고, AI 감독이 실제 마을 프렌들리숍·백화점에 걸어 들어가 소지금과 가방 공간으로 직접 보급품을 구매합니다. 배지 수(0/2/5+)에 따라 슈퍼볼·하이퍼볼·회복약이 순차 해금되며 무지개·금빛 백화점에서는 퀵볼·네트볼·다이브볼·다크볼을 취급하고, 몬스터볼 10개 구매마다 프리미어볼 +1 보너스를 제공합니다."},{id:"kurt-apricorn-workshop",pillLabel:"NEW · 강집 규토리 볼 공방 7종",pillTone:"crimson",title:"야외 7색 규토리 채집 · 고동마을 강집 공방 특제 볼 7종 제작 · 스마트 볼 AI",description:"관동·성도 야외 도로와 숲을 걸으며 7색 규토리를 채집하고, 고동마을 강집 공방에서 스피드볼·루어볼·레벨볼·프렌드볼(포획 시 리그 유대감 80+)·러브러브볼·문볼·헤비볼을 무료 제작합니다. 실시간 배틀 스마트 볼 AI가 낚시·스피드·레벨·속성·이로치 상황에 맞춰 최적의 볼을 자동 선택해 전용 컬러 VFX로 투척합니다."},{id:"shiny-wild-league-rewards",pillLabel:"NEW · 이로치 야생 & 리그 마일스톤",pillTone:"gold",title:"1/128 이로치 야생 · 분노의호수 붉은 갸라도스 황금 연출 · 리그 연승/토너먼트 보상",description:"오버월드 야생 심볼에 1/128 확률로 빛나는 이로치 개체가 황금 반짝임과 함께 출현하며 AI 감독이 최우선 추적·포획(치명타 자제 보호)에 돌입합니다. 분노의호수 붉은 갸라도스 전투에서는 상단 ★ 이로치 VS 배지와 황금 발밑 링이 빛나며, 리그 3연승·8강·챔피언 달성 시 프리미어볼·하이퍼볼·규토리·마스터볼 보상을 즉시 수령할 수 있습니다."},{id:"league-season-manager",pillLabel:"16인 포켓몬 리그 시즌 경영",pillTone:"crimson",title:"16명 라이벌 순위 경쟁 · 주간 특훈/컨디션/성격 · 스카우트/트레이드 · 8강 챔피언십 3D 토너먼트",description:"상단 [L] 리그 경영실에서 관동·성도 15명 라이벌과 매주 AI-vs-AI 경기 및 승점·득실 순위를 겨루고, 5종 주간 특훈으로 회피·광선·돌진 숙련도와 컨디션·피로도를 관리하며, 개체별 성격 12종·전투 스타일 5종(균형/인파이터/카이터/회피반격/광선특화)을 실전 실시간 배틀 능력치에 직결시킵니다. 유망주 스카우트·라이벌 트레이드와 8강→4강→결승 3D 경기장 토너먼트 우승(트로피 + ₽30,000)까지 완비했습니다."},{id:"smooth-360-locomotion",pillLabel:"NEW · 360° 부드러운 연속 이동",pillTone:"gold",title:"격자 멈칫거림 완전 제거 · 대각선 스트링풀링 보행 · 배틀 가감속/방향 떨림 방지 물리",description:"오버월드의 1칸 단위 끊김 보행을 폐기하고, 0.32m 장애물 마진을 지키며 대각선으로 부드럽게 이어 걷는 360° 연속 웨이포인트 이동과 파트너 브레드크럼 연속 추종, 통합 unscaledDeltaTime 카메라 스무딩, 타깃 락 히스테리시스를 도입했습니다. 실시간 배틀 역시 속도 감쇠 스티어링과 ±0.45m 거리 데드밴드, 4방향 히스테리시스로 떨림 없는 안정된 움직임을 구현했습니다."},{id:"faker-ai-beam-clash",pillLabel:"페이커급 AI & 광선 맞대결",pillTone:"crimson",title:"약공격 걸어서 회피 · 2.2초 광선 힘겨루기 · 격투게임형 상단 VS 헤더 (레조넌스 영감)",description:"포켓몬 레조넌스(Boying)에서 깊은 영감을 받아 순수 감독 AI 방식으로 재해석했습니다. 수동 조작 없이 AI가 약공격은 회피를 아끼고 걸어서 피하며, 강공격·장판·빔에는 완벽 회피 후 즉시 반격 콤보를 구사하고, 마주 쏜 광선은 2.2초 실시간 맞대결(힘겨루기)로 격돌합니다. 타이틀·설정에 공식 영감 크레딧을 수록했습니다."},{id:"realtime-action-battle",pillLabel:"9종 실시간 기술 아키타입",pillTone:"gold",title:"360° 연속 무빙 · 발사체/직선 빔/바닥 장판 · 퍼펙트 회피 & 공중 스킬 맞대결",description:"정적인 턴제 주고받기에서 탈피해, 양측 포켓몬이 360°로 자유롭게 거리를 재고 카이팅·돌진하며 4기술 실시간 쿨타임으로 싸웁니다. 바닥 AoE 위험 장판 링과 빔 예고선을 보고 회피(2스택) 및 퍼펙트 회피(무적+쿨타임 단축)를 구사하고, 마주 날아온 투사체·빔은 공중에서 스킬 상쇄·압도로 격돌합니다."},{id:"probability-wild-symbol-spawns",pillLabel:"확률 기반 야생 심볼 젠",pillTone:"gold",title:"돌발 인카운터 ZERO · 맵별 출현 확률에 맞춰 야생 포켓몬이 직접 서식·배회",description:"빈 풀숲에서 갑자기 포켓몬이 튀어나오는 기존 랜덤 인카운터를 완전 비활성화했습니다. 관동·성도 각 도로·숲·동굴·연안 수역의 실제 출현 확률표에 맞춰 야생 포켓몬이 풀숲 위로 또렷하게 출현해 서식지를 배회하며, AI 감독이 눈에 보이는 야생 포켓몬을 직접 추적·접근해 몬스터볼 배틀을 펼치고 포획·승리 시 10초 뒤 확률에 맞춰 새 야생 포켓몬이 리젠됩니다."},{id:"hybrid-battle-spectacle",pillLabel:"하이브리드 실전 배틀 연출",pillTone:"gold",title:"필드 몬스터볼 투척 배틀 + 16개 체육관 경기장 18타입 픽셀아트 VFX",description:"야생 조우와 길거리·도로 트레이너전은 그 자리에서 트레이너가 몬스터볼을 던져 포켓몬을 꺼내 싸우고, 16개 체육관전은 전용 광폭 3D 경기장에서 시네마틱하게 펼쳐집니다. 18타입 전용 픽셀아트 기술 이펙트, 양측 포켓몬 돌진·피격 반동·기절 연출, 기술명 중계 컷인, 3D 플로팅 데미지/상성/급소 팝업, 트라우마 카메라 쉐이크 & 히트스톱까지 완비했습니다."},{id:"dedicated-16-gym-arenas",pillLabel:"16개 전용 광폭 경기장",pillTone:"gold",title:"관동 8 · 성도 8 체육관 원작 고증 전용 3D 경기장 & 와이드 중계",description:"블루시티 실내 수영장·회색시티 채석장·검은먹시티 용암 용의 신전·인주시티 영혼 신사·도라지시티 천창 목조 코트 등 관동·성도 16개 체육관마다 전용 광폭 3D 경기장을 완비했습니다. 체육관 도전 시 전용 경기장으로 입장해 상단 중계 배너와 와이드 카메라로 자동 배틀을 관전하고, 종료 후 평점·MVP 정산 뒤 문 앞으로 복귀합니다."},{id:"pure-director-sim",pillLabel:"NEW · 100% 순수 감독 시뮬레이션",pillTone:"crimson",title:"4프레임 실제 보행 · 하단 감독 도크 · AI 자율 배틀 & 터치라인 지시",description:"수동 이동과 직접 기술 클릭을 전면 제거했습니다. 하단 감독 도크에서 목표(자동 리그·레벨업·낚시·풀숲·도감·체육관 지정)와 1×/2×/4× 배속을 지시하면 AI가 실제 4프레임 보행 애니메이션으로 건물 입구 문까지 걸어가 입장하고, 배틀 중에는 터치라인 외침(균형·화력집중·안전교체·포획우선)으로 전술만 조율합니다."},{id:"dynamic-gyms-hm-ai",pillLabel:"NEW · 동적 배지 스케일링 & 비전머신 AI",pillTone:"gold",title:"보유 배지 수 맞춤 16관장 스케일링 · 비전머신 요원 자율 낚시·풀숲 영입",description:"20개 어느 도시에서 출발해도 말이 되도록 보유 지역 배지 수(0~7+)에 맞춰 16관장의 포켓몬 수(2~6마리)·레벨대(Lv.11~53)·진화 단계가 동적 스케일링됩니다. 파도타기·공중날기·풀베기·괴력·폭포오르기는 실제 구사 가능한 포켓몬이 파티에 있어야 작동하며, 없으면 AI가 자동으로 물가 낚시나 풀숲 탐색으로 영입합니다."},{id:"move-loadout-mvp-scout",pillLabel:"NEW · 4기술 배치 · 1클릭 선발 · MVP",pillTone:"crimson",title:"레벨 맞춤 무료 4기술 배치실 · 1클릭 체육관 맞춤 선발 · 경기 평점/MVP",description:"[P] 전술·스쿼드실의 [기술 4칸] 탭에서 현재 레벨 이하 습득 가능 기술을 무료 즉시 장착하면 AI가 다음 전투부터 바로 사용합니다. 또한 다음 체육관 예상 승률 분석과 1클릭 최적 선발 자동편성, 경기 종료 후 S/A/B 전술 등급·MVP(5.0~10.0) 결산 리포트 및 커리어 경기 일지까지 지원합니다."},{id:"all-22-city-npcs",pillLabel:"전 22도시 NPC & 건물 입구 정렬",pillTone:"gold",title:"관동·성도 22도시 주민 NPC 110명+ & 102개 맵 290개 문 진입 정밀 검증",description:"태초마을 엄마·오박사부터 무지개·금빛 백화점 점원, 석영고원·은빛산 간호순까지 전 22도시 110명+ NPC와 고유 대사·선물·미용 서비스를 완비했고, 전 102개 맵 290개 건물 입구 문 좌표를 3D 건물 메시와 1:1 정렬해 실제 문으로 들어가야만 열리도록 엄격 검증했습니다."},{id:"legendary-events-11",pillLabel:"전설 · 환상 11종 이벤트",pillTone:"gold",title:"관동 5종 · 성도 6종 전설 이벤트 & 전설 전용 배틀 BGM 6곡",description:"불탄 탑 삼전설 각성(라이코·앤테이·스이쿤), 방울탑 장로의 무지개빛날개(칠색조), 은빛날개(루기아), 강집의 GS볼(세레비), 무인발전소 썬더·쌍둥이섬 프리져·챔피언로드 파이어·하늘동굴 뮤츠·태초마을 뮤까지 전 11종 이벤트를 전용 배틀곡 6종과 [H] 전설 트래커로 완비했습니다."},{id:"free-career-26-origins",pillLabel:"26트레이너 · 하드코어 · 자동 업데이트",pillTone:"crimson",title:"주인공 11명 + 클래스 15종 · 단일타입 하드코어/너즐록 · 자동 업데이트 확인",description:"레드·그린·리프·심향·금선·크리스·실버 등 26명 트레이너와 벌레 단일·물 단일·격투 단일 등 클래스 하드코어 룰, 너즐록, 커스텀 이름(웹 한글 IME 지원), 251종 도감·육성실(IV/EV·특훈·TM)에 더해 macOS·Windows·WebGL 자동 업데이트 확인 기능까지 기본 탑재했습니다."},{id:"world-102-scenes",pillLabel:"102개 3D 월드 · 사운드 65곡",pillTone:"default",title:"관동 40 · 성도 38 · 실내 8 · 체육관 경기장 16 완결",description:"총 102개 3D 씬, 사운드트랙 65곡·251종 포켓몬 울음소리·16종 체육관 뱃지, 포켓몬 몬스터볼 엠블럼 아이콘, 고해상도(Retina) 자동 메뉴 확대 및 3중 세이브 보호(LocalStorage + IndexedDB + .json 백업)를 완비했습니다."}],J=[{id:"web-play",platformKey:"web",platformLabel:"Web Play",badge:"INSTANT BROWSER",title:"웹에서 바로 플레이 (PC · 모바일 반응형)",version:"v2.7.0",sizeText:"브라우저 즉시 실행",summary:"별도 설치 없이 PC와 스마트폰 브라우저에서 바로 감독 커리어를 즐길 수 있는 웹 버전입니다. 배지 연동 마트·프리미어볼 보너스, 강집 규토리 볼 공방 7종, 이로치 야생/붉은 갸라도스 황금 연출, 16인 포켓몬 리그 시즌 경영, 페이커급 실시간 자율 AI & 광선 맞대결, 3중 영구 저장을 모두 지원합니다.",image:"./media/shot_29_shiny_wild_apricorn_battle.jpg",actionLabel:"▶ 웹에서 바로 플레이",actionHref:"./play/",external:!1,requirement:"PC · iOS · Android 브라우저"},{id:"windows-exe",platformKey:"windows",platformLabel:"Windows EXE",badge:"WINDOWS 64-BIT",title:"Windows 원클릭 설치파일 (.exe)",version:"v2.7.0",sizeText:"119 MB",summary:"압축 해제 없이 실행해 바로 설치·플레이하는 Windows x64 설치파일(Setup.exe)입니다. 배지 연동 마트·강집 규토리 볼 공방·이로치 야생·16인 리그 경영실·사운드트랙 65곡·107개 3D 씬·18타입 실전 배틀 VFX 및 자동 업데이트 확인 기능이 완전 내장되어 있습니다.",image:"./media/shot_27_pokemart_tiered_premier.jpg",actionLabel:"설치파일 (.exe) 받기",actionHref:u.winExeUrl,downloadFilename:u.winExeFilename,external:!1,requirement:"Windows 10 / 11 (x64)"},{id:"macos-dmg",platformKey:"macos",platformLabel:"macOS DMG",badge:"MACOS APPLE SILICON",title:"macOS 설치용 패키지 (.dmg)",version:"v2.7.0",sizeText:"179 MB",summary:"Unity 6 Metal 네이티브 앱번들(PokemonTrainerSimulator.app)과 응용 프로그램 링크가 담긴 macOS 디스크 이미지입니다. 강집 규토리 볼 공방 7종, 배지 연동 백화점·프리미어볼, 이로치 붉은 갸라도스 실시간 배틀, 16인 리그 경영실 및 107개 전 3D 씬을 가장 쾌적하게 즐깁니다.",image:"./media/shot_28_kurt_apricorn_workshop.jpg",actionLabel:"DMG 받기",actionHref:u.dmgDirectUrl,downloadFilename:u.dmgFilename,external:!1,requirement:"macOS 12+ (Apple Silicon)"}],q=[{id:"v27-pokemart-tiered-premier",title:"NEW · 배지 연동 프렌들리숍 · 백화점 특선 특수볼 & 프리미어볼 10+1 보너스",caption:"무지개백화점(배지 5개)에서 해금된 슈퍼볼·하이퍼볼·특수볼(퀵/네트/다이브/다크볼) 진열과 실시간 프리미어볼 진행 바, 몬스터볼 [×10 (+프리미어)] 원클릭 묶음 구매를 지원합니다.",image:"./media/shot_27_pokemart_tiered_premier.jpg"},{id:"v27-kurt-apricorn-workshop",title:"NEW · 고동마을 강집의 규토리 볼 공방 — 7색 규토리 특제 볼 제작",caption:"야외 도로와 숲에서 채집한 7색 규토리를 강집 공방에서 스피드·루어·레벨·프렌드·러브러브·문·헤비볼 7종으로 무료 제작하고 일괄 제작까지 깔끔하게 관리합니다.",image:"./media/shot_28_kurt_apricorn_workshop.jpg"},{id:"v27-shiny-wild-apricorn-battle",title:"NEW · 분노의호수 이로치 붉은 갸라도스 실시간 배틀 & ★ 이로치 황금 연출",caption:"상단 VS 헤더와 필드 머리 위 황금 ★ 이로치 배지, 붉은 갸라도스 스프라이트와 스마트 볼 AI(낚시 루어볼 4.0× 보정)가 어우러진 실시간 액션 배틀입니다.",image:"./media/shot_29_shiny_wild_apricorn_battle.jpg"},{id:"v26-league-standings",title:"[L] 16인 포켓몬 리그 시즌 순위표 · 연승/토너먼트 보상 & 한글 리그 속보",caption:"관동·성도 15명 라이벌 AI 트레이너와 시즌 승점·득실·최근 5전 전적을 겨루며 상위 8강 진출권을 놓고 경쟁합니다. 매주 AI-vs-AI 경기 결과가 한글 속보 피드로 살아 숨 쉽니다.",image:"./media/shot_23_league_standings.jpg"},{id:"v26-training-condition",title:"NEW · 주간 특훈 5종 · 성격/컨디션/피로도 & 개체별 전투 스타일 5종",caption:"스피드·회피 / 화력·광선 / 근접·돌파 / 전술·친밀도 / 휴식 특훈으로 파티 숙련도와 피로도를 관리하고, 각 포켓몬에 균형·인파이터·카이터·회피반격·광선특화 전투 스타일을 부여해 실시간 배틀 능력치에 직결합니다.",image:"./media/shot_24_training_condition.jpg"},{id:"v26-scout-trade",title:"NEW · 유망주 스카우트 시장 (3~5★ 잠재력·숨은 재능) & 라이벌 트레이드",caption:"매주 갱신되는 5명의 유망주 스카우트(숨은 재능 6종 포함)를 영입하거나, 라이벌 감독이 제안하는 전력 보강 트레이드를 PC 박스·파티 후보와 즉시 체결할 수 있습니다.",image:"./media/shot_25_scout_trade.jpg"},{id:"v26-championship-bracket",title:"NEW · 상위 8강 챔피언십 토너먼트 브래킷 & 3D 경기장 직접 출전",caption:"정규 시즌을 통과하거나 4배지 와일드카드로 개막하는 8강→4강→결승 토너먼트 대진표! [▶ 3D 경기장 토너먼트 출전!]을 누르면 라이벌 감독과 실제 3D 스타디움에서 우승 트로피와 상금 ₽30,000을 걸고 격돌합니다.",image:"./media/shot_26_championship_bracket.jpg"},{id:"v25-beam-clash-showdown",title:"실시간 2.2초 광선 맞대결(힘겨루기) & 격투게임형 상단 VS 헤더",caption:"화산 경기장에서 리자몽(파괴광선)과 거북왕(하이드로펌프)의 광선이 정면 충돌해 중앙 백금 구체와 황금 맞대결! 힘겨루기가 벌어지고, 상단 VS 헤더·모멘텀 게이지·발밑 아군/적군 링이 생생하게 연동됩니다.",image:"./media/shot_21_beam_clash.jpg"},{id:"v25-credits-resonance",title:"NEW · 타이틀 화면 크레딧 — 『포켓몬 레조넌스 (Boying)』 영감 출처 수록",caption:"실시간 액션 배틀 시스템의 깊은 영감이 된 『포켓몬 레조넌스 (개발자 Boying · reso.jhcloud.kr)』 및 원작 저작권 고지를 타이틀 크레딧 모달과 환경설정에 정중히 수록했습니다.",image:"./media/shot_22_credits_resonance.jpg"},{id:"v24-realtime-action-battle",title:"NEW · 실시간 액션 배틀 — 직선 빔 · 바닥 AoE 장판 · 회피 & 4기술 쿨타임 HUD",caption:"블루시티 실내 수영장 경기장에서 아쿠스타의 파도타기 직선 빔과 바닥 번개 AoE 위험 장판이 동시에 전개되고, 피카츄가 실시간 회피(◆◇)로 맞서며 하단 4기술 쿨타임 게이지·머리 위 HP/시전바가 생동감 있게 작동합니다.",image:"./media/shot_20_resonance_realtime.jpg"},{id:"v23-wild-symbol-spawns",title:"NEW · 맵별 출현 확률 기반 야생 포켓몬 심볼 스폰 & AI 자율 추적",caption:"관동 1번도로 풀숲 위로 구구(50%)·꼬렛(40%)·캐터피(10%)가 실제 확률표에 맞춰 직접 출현해 배회합니다. 돌발 랜덤 조우 없이 AI 감독이 눈에 보이는 야생 포켓몬을 발견하고 직접 걸어가 필드 몬스터볼 배틀을 개시합니다.",image:"./media/shot_19_wild_spawns.jpg"},{id:"v22-gym-stadium-battle",title:"NEW · 16개 체육관 전용 광폭 3D 경기장 · 18타입 VFX & 기술 컷인 · 3D 데미지 팝업",caption:"회색시티 채석장 코트에서 레드·꼬부기와 웅이·꼬마돌이 몬스터볼 동시 투척으로 개전하고, [물] 꼬부기의 물대포! 컷인과 픽셀아트 물대포 링 VFX, -31 ★ 굉장했다! 3D 데미지 팝업이 생동감 있게 펼쳐집니다.",image:"./media/shot_16_gym_stadium_battle.jpg"},{id:"v22-field-pokeball-battle",title:"NEW · 야생·길거리 트레이너 실시간 필드 몬스터볼 투척 배틀",caption:"맵 전환 없이 현재 필드 위에서 트레이너가 몬스터볼을 던져 포켓몬을 꺼내고, [전기] 피카츄의 스파크! 컷인과 전기 스파크 VFX, -44 ★ 굉장했다! 3D 팝업이 실시간으로 터집니다.",image:"./media/shot_14_field_battle.jpg"},{id:"v21-post-gym-mvp",title:"NEW · 경기 종료 후 전술 등급(S/A/B) & MVP 평점 결산 리포트",caption:"체육관전이 끝나면 스코어·소요 턴·기절 수·획득 배지/상금과 함께 경기 MVP(5.0~10.0)와 출전 포켓몬별 활약 평점이 결산 카드로 표시되며 커리어 경기 일지에 영구 기록됩니다.",image:"./media/shot_17_post_gym_mvp.jpg"},{id:"v21-next-gym-lineup",title:"NEW · [P] 다음 체육관 상성 분석 & 1클릭 최적 선발 자동편성",caption:"배지 스케일링이 적용된 다음 관장을 분석해 예상 승률 게이지를 표시하고, [★ 다음 체육관 맞춤 선발 편성] 클릭 한 번으로 PC 박스 카운터 포켓몬까지 즉시 승격·재배치합니다.",image:"./media/shot_18_next_gym_lineup.jpg"},{id:"v20-director-dock",title:"NEW · 100% 자율 감독 도크 & 오버월드 4프레임 실제 보행",caption:"팔·다리가 실제로 교대하는 4프레임 보행 애니메이션과 하단 감독 커맨드 도크(자동 리그·레벨업·낚시/파도타기·풀숲/공중날기·도감 포획·체육관 지정 · 1×/2×/4× 배속) 화면입니다.",image:"./media/shot_13_director_dock.jpg"},{id:"v20-move-loadout",title:"NEW · [P] 레벨 맞춤 무료 4기술 배치실 (AI 다음 배틀 즉시 반영)",caption:"현재 레벨 이하로 습득 가능한 기술 목록을 한눈에 보고 클릭 한 번으로 4칸 기술을 무료 교체하면, AI가 다음 전투부터 즉시 해당 4기술로 싸웁니다.",image:"./media/shot_15_move_loadout.jpg"},{id:"arena-violet",title:"도라지시티 체육관(비상) 전용 광폭 목조 아트리움 경기장",caption:"개방형 하늘 창문과 다크 오크 바닥, 붉은 팔각 기둥과 민트 대형 배틀 매트를 갖춘 도라지시티 전용 광폭 경기장입니다.",image:"./media/shot_arena_violet.jpg"},{id:"arena-cerulean",title:"블루시티 체육관(이슬) 실내 수영장 해자 경기장",caption:"투명한 수로 해자와 다이빙 아치, 푸른 물결 타일로 원작 블루시티 체육관을 광폭 경기장으로 재현했습니다.",image:"./media/shot_arena_cerulean.jpg"},{id:"arena-blackthorn",title:"검은먹시티 체육관(이향) 용암 해자 & 흑요석 용의 신전 경기장",caption:"붉게 끓는 용암 해자와 황금 테두리 흑요석 코트, 용의 신전 도리이 아치를 갖춘 검은먹시티 최종 관문 경기장입니다.",image:"./media/shot_arena_blackthorn.jpg"},{id:"arena-ecruteak",title:"인주시티 체육관(유빈) 영혼 다리 & 푸른 화로 신사 경기장",caption:"심야 안개 속 푸른 영혼 화로와 암자색 신사 기둥이 어우러진 인주시티 고스트 타입 전용 경기장입니다.",image:"./media/shot_arena_ecruteak.jpg"},{id:"title-launcher",title:"몬스터볼 리그 엠블럼 & 26트레이너 통합 커리어 시작 화면",caption:"레드·그린·리프·심향·금선·크리스·실버·공명 등 주인공 11명과 트레이너 클래스 15종(하드코어 제한/너즐록)을 관동·성도 20도시 어디서나 251종 파트너와 조합해 출발합니다.",image:"./media/shot_00_title.jpg"},{id:"kanto-hof",title:"[H] 관동 8배지 타임라인 · 커리어 체육관 MVP 일지 · 전당등록",caption:"배지 획득 타임라인과 함께 모든 체육관전의 전술 등급·MVP 평점 기록을 누적 열람하고 원클릭으로 리포트를 다시 봅니다.",image:"./media/shot_05_kanto_hof.jpg"},{id:"options-ui",title:"[O] 환경 설정 · 버전 v2.7.0 자동 업데이트 확인 · 파도타기 6종",caption:"사운드·화면 크기·파도타기 탑승 6종·카메라·배틀 속도와 함께 macOS·Windows·WebGL 자동 업데이트 확인 기능을 제공합니다.",image:"./media/shot_07_options.jpg"}],X=[{version:"v2.7.0",date:"2026. 12. 05.",isLatest:!0,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 179 MB",downloads:[{label:"Windows EXE",href:u.winExeUrl,filename:u.winExeFilename,primary:!0},{label:"macOS DMG",href:u.dmgDirectUrl,filename:u.dmgFilename}],highlights:["엄격한 배지 연동 프렌들리숍 & 마트 경제 개편: 초반 몬스터볼 5개 시작 + 포켓몬센터 무료 볼 리필 전면 폐지, AI 감독이 실제 마을 마트(20개 지점)에 직접 걸어 들어가 구매하며, 배지 0/2/5개별 품목 해금·무지개/금빛 백화점 특선 특수볼(퀵/네트/다이브/다크볼)·몬스터볼 10개 구매마다 프리미어볼 +1 보너스 및 파산 시 자력 회생 루프 완비","야외 7색 규토리 채집 & 고동마을 강집 규토리 볼 공방 신설: 관동·성도 야외 도로/숲에서 7색 규토리를 채집해 강집 공방 모달에서 스피드·루어·레벨·프렌드(포획 즉시 유대감 80+)·러브러브·문·헤비볼 7종 제작 및 세이브/로드 완벽 보존","이로치 야생 포켓몬(1/128) & 분노의호수 붉은 갸라도스 + 스마트 볼 AI: 오버월드 황금 반짝임과 AI 최우선 추적·과다딜 자제 보호, 상단 ★ 이로치 VS 배지/황금 발밑 링, 상황별 최적 볼(루어볼 낚시 4×·퀵볼 개막·마스터볼 전설/이로치 전용) 자동 선택 & 7색 규토리 볼 전용 VFX 실장","리그 연승/8강/우승 마일스톤 보상 수령([L] 배너 + 자동 지급) 및 핵심 버그 일괄 수정: 너즐록 전멸 시 은퇴 포켓몬 부활 방지 순서 교정, 마른 땅 낚시 차단, 실내 8강전 복귀·체육관 선택기·하드코어 파티 상한/트레이드 소프트락·파트너 제자리 보행/360° 문 진입 정밀 교정"]},{version:"v2.6.0",date:"2026. 12. 05.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 182 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.6.0/Pokemon-Trainer-Simulator-v2.6.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v2.6.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.6.0/Pokemon-Trainer-Simulator-v2.6.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v2.6.0-macOS-arm64.dmg"}],highlights:["360° 부드러운 연속 이동 전면 개편: 오버월드 1칸 끊김 보행을 폐기하고 대각선 스트링풀링(0.32m 마진)·부드러운 가감속·보행 프레임 연속 유지·파트너 브레드크럼 연속 추종·통합 unscaledDeltaTime 카메라 스무딩·타깃 락 히스테리시스 적용","실시간 배틀 물리 안정화: 속도 감쇠 스티어링·±0.45m 거리 데드밴드·4방향 히스테리시스로 대각선 방향 떨림과 진동 완전 제거","16인 포켓몬 리그 시즌 경영실([L]) 신설: 15명 라이벌 AI 트레이너와 매주 순위·승점·득실 경쟁 및 한글 속보, 주간 특훈 5종, 12종 성격·5단계 컨디션/피로도·개체별 5종 전투 스타일(균형/인파이터/카이터/회피반격/광선특화)이 실제 실시간 배틀 능력치에 직결","스카우트 유망주 시장(3~5★ 잠재력·숨은 재능 6종) · 라이벌 트레이드 제안 · 상위 8강→4강→결승 챔피언십 3D 스타디움 토너먼트(우승 트로피 + ₽30,000) · 원자적 JSON 세이브/로드 완전 보존"]},{version:"v2.5.0",date:"2026. 12. 05.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 179 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.5.0/Pokemon-Trainer-Simulator-v2.5.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v2.5.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.5.0/Pokemon-Trainer-Simulator-v2.5.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v2.5.0-macOS-arm64.dmg"}],highlights:["페이커급 실시간 자율 AI 고도화: 약한 공격은 회피 스택을 아끼고 걸어서 옆으로 회피하며, 강공격·장판·빔에는 ★ 퍼펙트 회피 후 1초 이내 즉시 반격 콤보 연계, 공중날기/구멍파기/다이빙 착지 순간 카운터 대기, 광선 맞대결 정면 응전까지 AI가 스스로 수행","실시간 2.2초 광선·근접 맞대결(힘겨루기) 구현: 마주 쏜 광선이 정면 충돌하면 쌍방 빔과 백금 충돌 구체가 밀고 밀리는 실시간 힘겨루기(상단 모멘텀 게이지 + 중앙 맞대결! 연출) 후 승자가 1.3× 돌파 피해로 폭발","신규 3종 실시간 아키타입(부채꼴 파동·공중/지중 기습·연속 홀드 연사) + 격투게임형 상단 풀폭 VS 헤더(양측 초상화·파티 볼·분절 HP바·발동 기술 배너) 및 포켓몬 발밑 시안/크림슨 팀 링 도입","『포켓몬 레조넌스 (Pokémon Resonance) — 개발자 Boying (reso.jhcloud.kr)』 영감 출처 크레딧을 타이틀 크레딧 모달·환경설정·웹 포털에 공식 수록"]},{version:"v2.4.0",date:"2026. 12. 04.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 180 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.4.0/Pokemon-Trainer-Simulator-v2.4.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v2.4.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.4.0/Pokemon-Trainer-Simulator-v2.4.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v2.4.0-macOS-arm64.dmg"}],highlights:["실시간 액션 배틀 엔진(Real-Time Action Battle) 전면 개편: 정적인 턴제 주고받기 대신 양측 포켓몬이 360° 연속 무빙·거리 조절·카이팅·돌진하며 싸우는 순수 C# 결정론적 실시간 시뮬레이션 엔진 구축(필드 전장 + 16개 체육관 전용 광폭 경기장 전면 적용)","6종 실시간 기술 아키타입 & 3D 텔레그래프 VFX: 근접 돌진·비행 발사체·직선 빔(예고선+에너지 빔)·바닥 AoE 장판(충전 위험 링+폭발 기둥)·자가 버프/회복·상태이상 파동을 18타입 픽셀아트 이펙트로 구현","회피 2스택·퍼펙트 회피 & 공중 스킬 맞대결(상쇄/압도): 위험 발사체·장판을 감지해 잔상을 남기며 회피하며, 직전 회피 시 ★ 퍼펙트 회피!(무적+전 스킬 쿨타임 -1.2초 단축), 마주친 투사체·빔은 공중에서 ◆ 스킬 상쇄 / ★ 스킬 압도로 충돌","실시간 배틀 HUD 신설: 움직이는 양측 포켓몬 머리 위 3D 실시간 HP·시전바·회피 스택(◆◆), 하단 4기술 실시간 쿨타임 게이지(READY/카운트다운/★ 시전 중), 교체 쿨타임 및 터치라인 전술(균형·화력집중·안전교체·포획우선·후퇴지시) 완벽 연동"]},{version:"v2.3.0",date:"2026. 12. 04.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 180 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.3.0/Pokemon-Trainer-Simulator-v2.3.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v2.3.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.3.0/Pokemon-Trainer-Simulator-v2.3.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v2.3.0-macOS-arm64.dmg"}],highlights:["확률 기반 야생 포켓몬 심볼 스폰(젠) 전면 도입: 각 도로·숲·동굴·해상·연안 수역의 실제 출현 확률표(Encounters JSON)에 따라 야생 포켓몬이 풀숲·물 위에 직접 출현(육상 최대 16마리 + 연안 수역 4마리)하며 서식지 반경 3타일 내를 생동감 있게 배회","돌발 랜덤 인카운터 완전 비활성화: 빈 풀숲·동굴·물 위를 걸을 때 갑자기 보이지 않던 야생 포켓몬이 튀어나오지 않도록 기본 설정 변경(심볼 인카운터 100%) 및 풀숲 위 시인성 오프셋 적용으로 구구·꼬렛 등 야생 개체가 또렷하게 보이도록 개선","AI 감독 자율 심볼 추적 & 중복 스프라이트 제거: AI 감독이 눈에 보이는 야생 포켓몬(비전머신 요원·미포획 도감 우선)을 직접 발견해 걸어가 필드 몬스터볼 배틀을 개시하며, 전투 중 원 심볼은 숨김 처리 후 승리/포획 시 10초 뒤 확률 재젠"]},{version:"v2.2.1",date:"2026. 12. 04.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 186 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.1/Pokemon-Trainer-Simulator-v2.2.1-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v2.2.1-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.1/Pokemon-Trainer-Simulator-v2.2.1-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v2.2.1-macOS-arm64.dmg"}],highlights:["오버월드 카메라 과도한 줌인 전면 해소: 기본 시야 거리를 17.0m에서 29.5m로 넓혀 캐릭터와 주변 마을·건물·NPC가 시원하게 한눈에 들어오도록 개선(실내는 23.0m 자동 조정) 및 [O] 환경설정 카메라 시야 3단계(가까이/표준/넓게) 추가","상단 [관동]/[성도] 임의 전환 버튼 및 구버전 캠페인 UI 완전 제거: 현재 캐릭터가 서 있는 실제 지역·도시명(예: 관동 지방 · 태초마을)이 자동 표시되며, 배지·비전머신·소지금·목표가 실제 플레이 데이터와 100% 실시간 동기화되도록 통합","전 맵 파트너 포켓몬 자동 동행 보강 및 타이틀 화면 시작 흐름 단순화"]},{version:"v2.2.0",date:"2026. 12. 04.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 188 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.0/Pokemon-Trainer-Simulator-v2.2.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v2.2.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.0/Pokemon-Trainer-Simulator-v2.2.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v2.2.0-macOS-arm64.dmg"}],highlights:["하이브리드 실전 포켓몬 배틀 연출 대개편: 야생 조우 및 길거리·도로 트레이너전은 해당 맵 위에서 트레이너가 몬스터볼을 포물선으로 투척해 포켓몬을 꺼내 배틀하고, 16개 체육관전은 전용 광폭 3D 경기장에서 시네마틱 연출로 진행","18타입 픽셀아트 전용 기술 VFX & 파티클 엔진 전면 교체: 구형(Sphere) 이펙트를 완전 제거하고 18타입별 멀티 파티클 연출(번개·물대포·화염·잎날·얼음결정·암석낙하·염동력 파동·할퀴기 등)과 상태이상(화상·마비·독·얼음·잠듦)·능력변화(▲/▼)·회복·포획 반짝임·교체 회수 빔 실장","양측 포켓몬 풀 애니메이션 & 타격감 강화: 필드 배틀에서도 아군 포켓몬 돌진·도약·스쿼시/스트레치·피격 점멸·넉백 반동·기절 연출을 완벽 지원하고, 트라우마 기반 카메라 쉐이크(오버월드 0% 줌 불변 유지)와 체육관 급소/약점 임팩트 줌 펄스·안전 히트스톱 적용","중계 컷인 & 3D 플로팅 데미지 팝업 신설: 기술 사용 시 타입 컬러 강조 중계 컷인 배너와 피격 지점 위 3D 투영 플로팅 데미지(-44)·약점(★ 굉장했다!)·급소(★ 급소!)·회복(+32)·능력변화 팝업을 상단 UI와 겹침 없이 선명하게 표시"]},{version:"v2.1.0",date:"2026. 12. 04.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 119 MB / DMG 179 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.1.0/Pokemon-Trainer-Simulator-v2.1.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v2.1.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.1.0/Pokemon-Trainer-Simulator-v2.1.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v2.1.0-macOS-arm64.dmg"}],highlights:["관동·성도 16개 체육관 전용 광폭 3D 경기장 구축: 도라지시티(비상) 광폭 목조 경기장 1:1 실장 + 나머지 15개 체육관(블루 수영장·회색 채석장·검은먹 용암 신전·인주 영혼 신사 등) 원작 고증 전용 3D 경기장 16종 생성 및 입장·와이드 중계·문 앞 복귀 파이프라인 완결","100% 순수 감독(디렉터) 시뮬레이션 전면 개편: 수동 WASD 이동·수동 배틀 클릭·가상 터치 패드 전면 제거, 4프레임 실제 보행 애니메이션 적용, 하단 감독 도크(목표 지시·1×/2×/4× 배속) 및 배틀 중 터치라인 전술 외침(균형·화력집중·안전교체·포획우선) 신설","16개 체육관 배지 수 동적 스케일링 + 비전머신 포켓몬 요건 + 레벨 맞춤 4기술 배치실: 보유 배지 수(0~7+)에 맞춰 관장 포켓몬 2~6마리(Lv.11~53) 동적 조정, 파도타기·공중날기 등 비전머신 요원 미보유 시 AI 자율 낚시·풀숲 포획, [P] 기술 4칸 무료 교체 완비","순수 감독 심화 기능 신설: 체육관전 상단 중계 배너, 경기 종료 후 전술 등급(S/A/B/C)·MVP 평점(5.0~10.0) 결산 카드 및 커리어 경기 일지, [P] 다음 체육관 예상 승률 스카우트 & 1클릭 최적 선발 자동편성 추가","전 102개 맵 290개 건물 입구 문 진입 정밀 감사·교정(115/115 건물 문 3D 메시 정렬 + 실제 문 앞 진입 시에만 열리도록 엄격 가드) + 포켓몬 몬스터볼 리그 아이콘 전면 교체 + macOS·Windows·WebGL 자동 업데이트 확인기 탑재"]},{version:"v1.2.2",date:"2026. 12. 04.",isLatest:!1,platform:"웹(PC·모바일) · Windows .exe · macOS .dmg",sizeText:"EXE 118 MB / DMG 179 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.2/Pokemon-Trainer-Simulator-v1.2.2-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v1.2.2-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.2/Pokemon-Trainer-Simulator-v1.2.2-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v1.2.2-macOS-arm64.dmg"}],highlights:["웹(WebGL) 고해상도(Retina 2x/3x) 메뉴 자동 확대 스케일링 및 모바일 세로·가로 반응형 UI 전면 대응","[O] 환경 설정 메뉴 크기(자동/크게/더 크게) 영구 저장 옵션 추가"]},{version:"v1.2.1",date:"2026. 12. 04.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg",sizeText:"EXE 118 MB / DMG 179 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.1/Pokemon-Trainer-Simulator-v1.2.1-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v1.2.1-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.1/Pokemon-Trainer-Simulator-v1.2.1-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v1.2.1-macOS-arm64.dmg"}],highlights:["관동 11개 도시 · 성도 11개 도시(전 22개 도시) NPC 완전 구현: 각 도시당 5명씩 총 110명의 신규 주민 NPC와 동행 포켓몬을 길막·시야 가림 없는 지점에 배치(태초마을 엄마·오박사·데이지, 상록 할아버지, 회색 박물관 화석연구원, 블루 자전거점 주인, 갈색 낚시 명인·애호가 회장, 무지개·금빛 백화점 점원·할머니 찻집, 노랑 에스퍼 아저씨·흉내쟁이, 석영고원·은빛산 간호순·보급 점원 등)","도시별 특화 인터랙션 4종 정식 지원: 무료 파티 완치(엄마·찻집 할머니·담청 카페·석영고원/은빛산 간호순), 야외 상점 즉시 오픈(백화점·보급 점원), 친밀도 미용 케어(데이지·금빛 지하 미용사), 중복 없는 1회성 아이템 선물(하이퍼볼·만병통치약·자전거·이상한사탕 등, 세이브 영구 기록)","기존 도시 NPC 27종 고유 한국어 대사 전원 보강: 단풍/유빈/수호/목탄 장인/사파리 가이드/자전거 사이클리스트/게임코너 단원 등 기존에 공용 대사를 쓰던 모든 도시 NPC에게 지역 맞춤 대사와 이모트 적용","포털 홈페이지 및 인게임 표기 전면 정비: 불필요한 외부 명칭·문구를 정리하고 포켓몬 트레이너 시뮬레이터 고유의 깔끔한 안내 문구로 통일"]},{version:"v1.2.0",date:"2026. 12. 04.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg",sizeText:"EXE 118 MB / DMG 176 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.0/Pokemon-Trainer-Simulator-v1.2.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v1.2.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.0/Pokemon-Trainer-Simulator-v1.2.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v1.2.0-macOS-arm64.dmg"}],highlights:["관동 · 성도 전설 · 환상 포켓몬 11종 완전 이벤트 시스템 신설: 썬더(10번 도로 무인발전소)·칠색조(인주시티 방울탑 성역)·뮤츠(블루시티 하늘동굴 앞)·뮤(태초마을 남서 숲가)·라이코(37번 도로)·앤테이(38번 도로) 포함 전 11종 완전체 배치","단계별 해금 & 키 아이템 스토리 이벤트 구현: 불탄 탑 유빈·수호 삼전설 각성, 고동마을 강집 [GS볼](세레비), 인주시티 방울탑 장로 [무지개빛날개](칠색조), 금빛 라디오타워 국장/담청 선원 [은빛날개](루기아), 실프컴퍼니 사장/8배지 [마스터볼 ×1] + 배지 자동 해금 이중 루트 지원","전설 전용 배틀 OST 6곡 추가(총 65곡): 칠색조·루기아·라이코·앤테이·스이쿤·고대전설(삼새/뮤츠/뮤/세레비) 각각 전용 배틀곡 자동 재생","전설 연출 · 보스 HUD · 영구 저장 완비: 조우 화면 플래시 + ★ LEGENDARY 배틀 보스 HUD + 포획 시 영구 소멸(격파/도망 시 재방문 재도전) + F5/F9 및 웹 3중 세이브 영구 보존","[H] ★ 전설 이벤트 트래커 탭(키 아이템 칩 + 11종 현황 + 1클릭 공중날기) 및 [M] 관동·성도 타운맵 황금 ★ 전설 마커·지역 정보 카드 신설"]},{version:"v1.1.1",date:"2026. 12. 04.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg",sizeText:"EXE 111 MB / DMG 166 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.1/Pokemon-Trainer-Simulator-v1.1.1-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v1.1.1-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.1/Pokemon-Trainer-Simulator-v1.1.1-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v1.1.1-macOS-arm64.dmg"}],highlights:["타이틀 모드 분리 제거 — [새 커리어 | 이어하기] 단일 통합 UI로 개편: 스토리 출발과 자유 커리어의 경계를 없애고 한 화면에서 주인공·라이벌 11명 + 트레이너 클래스 15종(총 26종)과 관동·성도 20도시·전국 251종 파트너를 자유롭게 조합해 출발","실시간 캐릭터·클래스 설명칸(Dossier Card) 신설: 캐릭터 선택 그리드 바로 아래에 선택된 트레이너의 픽셀 초상화, 조합된 트레이너명(예: 벌레잡이 소년 철수), 역할·하드코어 배지, 간단한 클래스 소개 문구, 초기 특전 및 하드코어 제한 룰을 한눈에 표시","전용 [이어하기] 탭 신설: 저장된 슬롯 개수 배지 표시와 함께 각 슬롯의 저장된 트레이너 픽셀 초상화·이름·하드코어 태그·지역·배지·자금을 깔끔하게 열람"]},{version:"v1.1.0",date:"2026. 12. 04.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg",sizeText:"EXE 111 MB / DMG 168 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.0/Pokemon-Trainer-Simulator-v1.1.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v1.1.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.0/Pokemon-Trainer-Simulator-v1.1.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v1.1.0-macOS-arm64.dmg"}],highlights:["클래스별 하드코어 제한 룰 구현(ON/OFF 가능, 클래스 선택 시 기본 ON): 벌레잡이 소년(벌레 단일 22종), 낚시꾼(물 단일), 태권왕(격투 단일), 등산가(바위·땅), 반바지 꼬마(노말·비행), 미니치마(노말·전기·물·불꽃), 포켓몬 레인저(자연 5속성), 연구원(전기·에스퍼·강철·독+폴리곤), 로켓단원(악·독·고스트+나옹), 엘리트 트레이너·브리더(배틀 회복템 금지 + 주타입 중복 금지), 베테랑 트레이너(파티 4인 제한 + 배틀 회복템 금지)","실전 게임플레이 4중 강제 적용: 파트너 선택 모달 자동 필터링, 야생 배틀 볼 투척 차단(볼 소모 없음), 배틀 중 회복템 차단, PC박스([B]/[P]) 파티 편입 차단","선택형 너즐록(기절 시 영구 은퇴) 챌린지 토글 신설: 전투에서 쓰러진 동료는 PC 추모 박스로 이동하며 포켓몬센터·기력의조각 부활 불가",'트레이너 이름 직접 입력(전체 캐릭터 지원): 데스크톱 직접 입력 + 웹(WebGL) 전용 네이티브 한글 IME 입력 모달 + 랜덤 이름 추천 버튼(클래스 선택 시 "벌레잡이 소년 철수" 표기 자동 조합)',"상단 파트너 독 하드코어 뱃지·커스텀 이름 표시 및 F5/F9·웹 3중 세이브 완벽 영구 보존"]},{version:"v1.0.0",date:"2026. 12. 04.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg",sizeText:"EXE 111 MB / DMG 166 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.0.0/Pokemon-Trainer-Simulator-v1.0.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v1.0.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.0.0/Pokemon-Trainer-Simulator-v1.0.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v1.0.0-macOS-arm64.dmg"}],highlights:["자유 커리어(트레이너 오리진) 신설: 벌레잡이 소년·엘리트 트레이너(남/여)·반바지 꼬마·미니치마·포켓몬 레인저(남/여)·태권왕·낚시꾼·등산가·연구원·베테랑 트레이너·포켓몬 브리더·로켓단원(남/여) 15종 클래스로 관동·성도 20개 도시 아무 곳에서나 출발","관동·성도·하나 주인공 & 라이벌 11명 완비: 레드·그린·리프(관동) · 심향·금선·크리스·실버(성도) · 공명·명희·투지·투희(하나) 한국어 명칭 반영","전국도감 251종 자유 파트너 선택 모달: 클래스별 추천 6종 외 관동 #001~#151 · 성도 #152~#251 전 251종(지역·18타입 필터) 중 원하는 포켓몬 1마리와 클래식 Lv.8 / 도시 적정 레벨로 즉시 출발","실제 4방향 도트 오버월드 외형 교체 + 클래스별 초기 특전(네트볼/하이퍼볼/다크볼/다이브볼/헤비볼 등) + 파트너 독 트레이너 아이덴티티 표시 및 F5/F9·웹 3중 세이브 완벽 영구 보존","크로스 타깃 빌드 안정화(macOS/Windows/WebGL 명시적 타깃 전환) 및 다중 파트너 씬(상록시티 등) 인접 파트너 매칭 보정"]},{version:"v0.99.0",date:"2026. 12. 03.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg",sizeText:"EXE 111 MB / DMG 167 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v0.99.0/Pokemon-Trainer-Simulator-v0.99.0-Setup-x64.exe",filename:"Pokemon-Trainer-Simulator-v0.99.0-Setup-x64.exe"},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v0.99.0/Pokemon-Trainer-Simulator-v0.99.0-macOS-arm64.dmg",filename:"Pokemon-Trainer-Simulator-v0.99.0-macOS-arm64.dmg"}],highlights:["Darkrabbit 웹 즉시 플레이(Unity WebGL) 정식 지원: <38MB 청크 스트리밍 로더, Pretendard 한글 폰트 완전 내장, 사운드트랙·251종 울음소리·효과음 Web Audio 스트리밍, LocalStorage + IndexedDB + .json 3중 세이브 보호","관동·성도 16종 체육관 뱃지 아이콘 전 화면 적용 (상단 HUD · [H] 8배지 타임라인 · [B] 배지함 · [P] 다음 상대 스카우트, 미획득 슬롯 다크 슬레이트 실루엣 자동 표시)","포켓몬 상세 프로필 & 개별 육성실 신설: 6능력치 실능/IV/EV 분포 바, 개별 노력치 특훈(+24 EV), Lv.50+ 은왕관/금왕관 대단한 특훈, 510 EV 리본, 돌/통신/보류 즉시 진화, 지닌 물건 8종, 기술 순서(위/아래)·떠올리기·기술머신(TM) 습득","251종 전국 포켓몬 도감 & 실시간 야생 서식지 레이더([X]) 신설: 지역/포획/타입 필터, 종족값 정렬, 실 울음소리, 클릭형 진화 계통, 78개 지역 인카운터 테이블 기반 실시간 서식지 1클릭 공중날기 이동","실전 3D 필드 배틀 기술 상성 프리뷰(4× 초특효 / 2× 굉장 / 0.5× 반감 / 0× 무효 + 자속) 및 [P] 포켓몬 리그 선발 라인업 보드 · 다음 주요 상대 스카우팅 스트립 완비","전 86개 3D HD-2.5D 씬(관동 40 · 성도 38 · 실프컴퍼니/라디오타워/용의 굴/용의 사당 등 특수 실내 8) + 동굴/숲/수로 바닥 조우 & 필드 야생 포켓몬 25초 자동 리젠 완결"]}],be=[{question:"웹 플레이(WebGL)는 설치 없이 바로 실행되나요? 세이브도 유지되나요?",answer:"네! 상단의 <strong>▶ 웹에서 바로 플레이</strong> 버튼을 누르면 크롬·엣지·사파리·파이어폭스에서 별도 설치 없이 바로 실행됩니다. <code>F5</code> 또는 메뉴에서 저장하면 즉시 <strong>LocalStorage + IndexedDB</strong>에 이중 영구 기록되며, 상단 바의 <strong>⬇ 세이브 백업(.json) / ⬆ 세이브 복원(.json)</strong>으로 파일을 보관하거나 다른 PC로 옮길 수 있습니다."},{question:'Windows에서 SmartScreen("Windows의 PC 보호") 경고가 뜹니다.',answer:"비상업 개인 팬게임이라 유료 코드 서명이 적용되지 않아 최초 실행 시 SmartScreen 창이 뜰 수 있습니다. 창 왼쪽의 <strong>추가 정보</strong> → <strong>실행</strong>을 누르면 관리자 권한 없이 설치되며, 완료 즉시 게임을 바로 실행할 수 있습니다."},{question:'macOS에서 "손상되었기 때문에 열 수 없습니다" 또는 확인되지 않은 개발자 경고가 뜹니다.',answer:'비상업 개인 팬게임 빌드이므로 Apple 공증(Notarization) 대신 애드혹 서명이 적용되어 있습니다. 응용 프로그램 폴더로 옮긴 뒤 아래 터미널 명령을 한 번 실행해 주세요: <code>xattr -cr "/Applications/PokemonTrainerSimulator.app"</code>'},{question:"직접 조작 없이 감독 모드로만 진행되나요? 어떻게 지휘하나요?",answer:"네! <code>v2.0+</code>부터는 100% 순수 감독 시뮬레이션으로 개편되었습니다. 하단 <strong>감독 커맨드 도크</strong>에서 목표(자동 리그·레벨업·낚시·풀숲·도감·체육관 지정)와 <code>1×/2×/4×</code> 배속을 고르고, <code>[P]</code> 전술·스쿼드실에서 <strong>4기술 배치</strong>와 <strong>1클릭 체육관 맞춤 선발</strong>을 지시하면 AI가 4프레임 보행으로 관동·성도 102개 3D 월드와 16개 전용 경기장에서 직접 싸웁니다."},{question:"개체 상세 프로필과 251종 전국 도감은 어떻게 열 수 있나요?",answer:"<code>X</code> 키 또는 상단 바의 <strong>도감</strong>을 누르면 251종 전국 도감과 실시간 야생 서식지 레이더가 열립니다. 개체 상세 프로필(IV/EV·노력치 특훈·왕관 특훈·진화·기술 떠올리기/TM)은 <code>P</code>(전술·스쿼드) 또는 <code>B</code>(파티·가방) 화면에서 각 포켓몬 우측의 <strong>상세</strong> 버튼을 눌러 바로 열 수 있습니다."},{question:"상업적 목적이나 수익 창출이 있는 프로젝트인가요?",answer:"아닙니다. 본 프로젝트는 포켓몬스터 1~2세대(관동·성도)와 HD-2.5D 전략 트레이너 시뮬레이션을 좋아하는 개인이 제작한 100% 비영리·비상업 팬메이드 게임입니다."}];function f(e,t=18,i=""){return`<svg class="icon ${i}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const d={home:(e=18)=>f('<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M9.5 20v-6h5v6" />',e),playSolid:(e=16)=>`<svg class="icon" width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20" /></svg>`,film:(e=18)=>f('<rect x="2" y="4" width="20" height="16" rx="2.5" /><path d="M7 4v16" /><path d="M17 4v16" /><path d="M2 12h20" /><path d="M2 8h5" /><path d="M2 16h5" /><path d="M17 8h5" /><path d="M17 16h5" />',e),grid:(e=18)=>f('<rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />',e),download:(e=18)=>f('<path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />',e),sun:(e=17)=>f('<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="M6.34 17.66l-1.41 1.41" /><path d="M19.07 4.93l-1.41 1.41" />',e),moon:(e=17)=>f('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />',e),monitor:(e=18)=>f('<rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />',e),smartphone:(e=18)=>f('<rect x="6" y="2" width="12" height="20" rx="2" /><path d="M12 18h.01" />',e),globe:(e=18)=>f('<circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />',e),cube:(e=18)=>f('<path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" /><path d="M12 22V12" /><path d="M20.5 7L12 12 3.5 7" />',e),external:(e=15)=>f('<path d="M15 3h6v6" /><path d="M10 14L21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',e),close:(e=18)=>f('<path d="M18 6L6 18" /><path d="M6 6l12 12" />',e),arrowLeft:(e=18)=>f('<path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />',e),arrowRight:(e=18)=>f('<path d="M5 12h14" /><path d="M12 5l7 7-7 7" />',e),chevronDown:(e=16)=>f('<path d="M6 9l6 6 6-6" />',e),copy:(e=15)=>f('<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />',e),check:(e=15)=>f('<path d="M20 6L9 17l-5-5" />',e),menu:(e=20)=>f('<path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />',e),messageSquare:(e=18)=>f('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />',e),gamepad:(e=18)=>f('<rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4" /><path d="M8 10v4" /><circle cx="15.5" cy="11" r="0.9" fill="currentColor" /><circle cx="18" cy="13" r="0.9" fill="currentColor" />',e),refresh:(e=15)=>f('<path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" /><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />',e)},Y="darkrabbitkr-oss/pokemon-trainer",ue=`https://api.github.com/repos/${Y}/issues?state=all&per_page=30`,he=`https://github.com/${Y}/issues/new`,z=`https://github.com/${Y}/issues`,ge="https://github.com/darkrabbitkr-oss/pokemon-trainer/issues",Q="dr-pts-board-cache-v1",ve=6e4,G={notice:{label:"공지",badgeClass:"board-badge-notice"},bug:{label:"버그 제보",badgeClass:"board-badge-bug",prefix:"[버그]",titlePlaceholder:"예: 달맞이산 출구 이동 시 야생 배틀 직후 화면이 멈춤",bodyPlaceholder:"발생한 상황, 재현 순서, 사용 중인 기기/환경을 자세히 적어주세요."},typo:{label:"오타 · 고증",badgeClass:"board-badge-typo",prefix:"[오타/고증]",titlePlaceholder:"예: 원작 포켓몬·기술명·지명(관동/성도) 오타 제보",bodyPlaceholder:"오타가 보이는 화면 위치와 올바른 표기를 알려주세요."},feature:{label:"업데이트 희망",badgeClass:"board-badge-feature",prefix:"[업데이트 희망]",titlePlaceholder:"예: 신규 육성 기능·편의 단축키·도감 필터 제안",bodyPlaceholder:"추가되길 원하는 기능, 배틀·육성 밸런스 의견을 적어주세요."},feedback:{label:"자유 의견",badgeClass:"board-badge-feedback",prefix:"[의견]",titlePlaceholder:"예: 플레이 소감 및 전체적인 의견",bodyPlaceholder:"게임을 즐기며 느낀 점이나 응원의 메시지를 남겨주세요."}},fe=["bug","typo","feature","feedback"];function _(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ee(e){const t=e.trim();return t?_(t).replace(/\r?\n/g,"<br />"):'<span class="board-empty-inline">작성된 본문 내용이 없습니다.</span>'}function te(e){return e==="darkrabbitkr-oss"?"Darkrabbit (개발자)":e||"익명"}function ae(e){if(!e)return"";const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);return t?`${t[1]}. ${t[2]}. ${t[3]}.`:e.slice(0,10)}function ke(e){const t=new Set((Array.isArray(e)?e:[]).map(i=>String((i==null?void 0:i.name)??"").trim().toLowerCase()).filter(Boolean));return t.has("notice")?"notice":t.has("bug")?"bug":t.has("typo")?"typo":t.has("feature")?"feature":"feedback"}function se(e){return[...e].sort((t,i)=>{const l=t.category==="notice"?0:1,o=i.category==="notice"?0:1;if(l!==o)return l-o;const n=t.state==="open"?0:1,m=i.state==="open"?0:1;return n!==m?n-m:i.number-t.number})}async function we(e=!1){if(!e)try{const n=sessionStorage.getItem(Q);if(n){const m=JSON.parse(n);if(m&&typeof m.fetchedAt=="number"&&Array.isArray(m.issues)&&Date.now()-m.fetchedAt<ve)return se(m.issues)}}catch{}const t=await fetch(ue,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub Issues API HTTP ${t.status}`);const i=await t.json(),l=(Array.isArray(i)?i:[]).filter(n=>!n.pull_request&&typeof n.number=="number").map(n=>{var m;return{id:Number(n.id??0),number:Number(n.number??0),title:String(n.title??""),body:String(n.body??""),state:n.state==="closed"?"closed":"open",category:ke(n.labels),author:String(((m=n.user)==null?void 0:m.login)??""),createdAt:String(n.created_at??""),comments:Number(n.comments??0)||0,commentsUrl:String(n.comments_url??""),htmlUrl:String(n.html_url??z)}}),o=se(l);try{sessionStorage.setItem(Q,JSON.stringify({fetchedAt:Date.now(),issues:o}))}catch{}return o}async function ye(e){if(!e)return[];const t=await fetch(e,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`Comments HTTP ${t.status}`);const i=await t.json();return(Array.isArray(i)?i:[]).map(l=>{var o;return{id:Number(l.id??0),author:String(((o=l.user)==null?void 0:o.login)??""),createdAt:String(l.created_at??""),body:String(l.body??"")}})}function Se(e){const t=G[e.category],i=e.title.trim(),l=i.startsWith("[")||!t.prefix?i:`${t.prefix} ${i}`,o=e.body.trim(),n=[`- 카테고리: ${t.label}`,`- 실행 환경: ${e.platform}`,`- 게임 버전: ${e.latestVersion}`,"","### 상세 내용",o||"(내용을 입력해 주세요)"].join(`
`),m=new URLSearchParams({labels:e.category,title:l,body:n});return`${he}?${m.toString()}`}function Ee(e,t){let i=[],l=!0,o=null,n="all",m="bug";const E=new Set,x=new Map,b=new Set,$=new Map;e.innerHTML=`
    <div class="section-header">
      <div>
        <h2 class="section-title">제보 · 의견 게시판</h2>
        <p class="section-desc">버그·오타 제보, 원작 고증 수정, 업데이트 희망 사항을 자유롭게 남겨주세요. 등록된 글과 반영 상태가 실시간으로 표시됩니다.</p>
      </div>
      <div class="board-header-actions">
        <button class="btn-chip btn-chip-secondary" id="board-refresh-btn" type="button">
          ${d.refresh(14)}
          <span>새로고침</span>
        </button>
        <a class="btn-chip btn-chip-secondary" href="${z}" target="_blank" rel="noopener noreferrer">
          <span>GitHub 전체 보기</span>
          ${d.external(13)}
        </a>
      </div>
    </div>

    <div class="board-grid">
      <div class="board-feed-col">
        <div class="filter-pills" id="board-filters" role="group" aria-label="게시판 카테고리 필터"></div>
        <div class="board-status-banner" id="board-status-banner" hidden></div>
        <div class="board-post-list" id="board-post-list" aria-live="polite"></div>
      </div>

      <aside class="board-composer-col" aria-label="새 제보 작성">
        <div class="board-composer-head">
          <h3>새 제보 · 의견 쓰기</h3>
          <p>작성 후 아래 버튼을 누르면 입력한 내용이 그대로 채워진 GitHub 등록 화면이 열립니다.</p>
        </div>

        <form id="board-composer-form" class="board-form" novalidate>
          <div class="board-field">
            <span class="board-label">카테고리</span>
            <div class="board-cat-pills" id="board-composer-cats" role="radiogroup" aria-label="제보 카테고리 선택">
              ${fe.map((p,s)=>`
                  <button
                    type="button"
                    class="board-cat-btn ${s===0?"is-active":""}"
                    data-cat="${p}"
                    role="radio"
                    aria-checked="${s===0?"true":"false"}"
                  >
                    ${G[p].label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="board-field">
            <label class="board-label" for="board-platform">실행 환경 <span class="tabular">(${_(t)})</span></label>
            <select id="board-platform" class="board-input board-select">
              <option value="Web (브라우저)">Web (브라우저)</option>
              <option value="Windows (EXE)">Windows (EXE)</option>
              <option value="macOS (DMG)">macOS (DMG)</option>
              <option value="Android (APK)">Android (APK)</option>
              <option value="기타 / 공통">기타 / 공통</option>
            </select>
          </div>

          <div class="board-field">
            <label class="board-label" for="board-title">제목</label>
            <input
              id="board-title"
              class="board-input"
              type="text"
              maxlength="100"
              required
              placeholder="${_(G.bug.titlePlaceholder)}"
            />
          </div>

          <div class="board-field">
            <label class="board-label" for="board-body">상세 내용</label>
            <textarea
              id="board-body"
              class="board-input board-textarea"
              rows="5"
              maxlength="2000"
              placeholder="${_(G.bug.bodyPlaceholder)}"
            ></textarea>
          </div>

          <p class="board-form-error" id="board-form-error" role="alert" hidden></p>

          <button class="btn-primary board-submit-btn" type="submit">
            ${d.messageSquare(16)}
            <span>GitHub에 글 등록하기</span>
            ${d.external(14)}
          </button>
        </form>

        <div class="board-alt-box">
          <strong>GitHub 계정이 없으신가요?</strong>
          <p>로그인 없이 공식 유튜브 영상 댓글로 제보하셔도 확인 후 게임에 반영합니다.</p>
          <a class="btn-chip btn-chip-secondary" href="${ge}" target="_blank" rel="noopener noreferrer">
            <span>유튜브 댓글로 제보하기 (@Darkrabbit-kr)</span>
            ${d.external(13)}
          </a>
        </div>
      </aside>
    </div>
  `;const h=e.querySelector("#board-filters"),g=e.querySelector("#board-status-banner"),y=e.querySelector("#board-post-list"),P=e.querySelector("#board-refresh-btn"),W=e.querySelector("#board-composer-form"),M=e.querySelector("#board-platform"),S=e.querySelector("#board-title"),D=e.querySelector("#board-body"),A=e.querySelector("#board-form-error"),N=[...e.querySelectorAll("#board-composer-cats .board-cat-btn")];function B(p){return p==="all"?i.length:i.filter(s=>s.category===p).length}function O(){if(!h)return;const p=[{key:"all",label:"전체"},{key:"bug",label:"버그 제보"},{key:"typo",label:"오타 · 고증"},{key:"feature",label:"업데이트 희망"},{key:"feedback",label:"자유 의견"}];h.innerHTML=p.map(s=>`
          <button
            type="button"
            class="filter-btn ${n===s.key?"is-active":""}"
            data-board-filter="${s.key}"
          >
            ${s.label} <span class="tabular">${B(s.key)}</span>
          </button>
        `).join("")}function T(p){if(p.comments===0)return"";if(b.has(p.number))return'<div class="board-comments-state">댓글을 불러오는 중...</div>';const s=$.get(p.number);if(s)return`<div class="board-comments-state">댓글을 불러오지 못했습니다 (${_(s)}). GitHub에서 직접 확인해 주세요.</div>`;const v=x.get(p.number);return!v||v.length===0?"":`
      <div class="board-comments-list">
        <div class="board-comments-heading tabular">댓글 ${v.length}</div>
        ${v.map(a=>`
              <div class="board-comment-item">
                <div class="board-comment-meta">
                  <strong>${_(te(a.author))}</strong>
                  <span class="tabular">${_(ae(a.createdAt))}</span>
                </div>
                <div class="board-comment-body">${ee(a.body)}</div>
              </div>
            `).join("")}
      </div>
    `}function k(){if(!y||!g)return;if(o?(g.hidden=!1,g.innerHTML=`
        <span>게시글 목록을 불러오는 중 일시적인 오류가 발생했습니다 (${_(o)}).</span>
        <a href="${z}" target="_blank" rel="noopener noreferrer">GitHub에서 직접 보기</a>
      `):(g.hidden=!0,g.innerHTML=""),l){y.innerHTML=`
        <div class="board-empty-card">
          <span>게시판 글을 불러오는 중입니다...</span>
        </div>
      `;return}const p=n==="all"?i:i.filter(s=>s.category===n);if(p.length===0){y.innerHTML=`
        <div class="board-empty-card">
          <strong>${n==="all"?"등록된 글이 아직 없습니다.":"선택한 카테고리에 등록된 글이 아직 없습니다."}</strong>
          <p>오른쪽 작성 양식에서 첫 번째 제보나 의견을 남겨보세요!</p>
        </div>
      `;return}y.innerHTML=p.map(s=>{const v=G[s.category],a=E.has(s.number),c=s.category==="notice"?s.state==="closed"?"보관 공지":"필독 공지":s.state==="closed"?"반영 완료":"접수 중",r=s.state==="closed"?"board-state-closed":s.category==="notice"?"board-state-notice":"board-state-open";return`
          <article class="board-post ${s.category==="notice"?"is-notice":""}" data-issue-number="${s.number}">
            <button
              type="button"
              class="board-post-head"
              data-toggle-issue="${s.number}"
              aria-expanded="${a?"true":"false"}"
            >
              <div class="board-post-main">
                <div class="board-post-badges">
                  <span class="board-badge ${v.badgeClass}">${v.label}</span>
                  <span class="board-state ${r}">${c}</span>
                  <span class="board-issue-num tabular">#${s.number}</span>
                </div>
                <h3 class="board-post-title">${_(s.title)}</h3>
                <div class="board-post-meta">
                  <span>${_(te(s.author))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">${_(ae(s.createdAt))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">댓글 ${s.comments}</span>
                </div>
              </div>
              <span class="board-chevron ${a?"is-open":""}">${d.chevronDown(16)}</span>
            </button>
            <div class="board-post-body" ${a?"":"hidden"}>
              <div class="board-post-content">${ee(s.body)}</div>
              ${T(s)}
              <div class="board-post-actions">
                <a class="btn-chip btn-chip-secondary" href="${_(s.htmlUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>GitHub에서 댓글 달기</span>
                  ${d.external(13)}
                </a>
              </div>
            </div>
          </article>
        `}).join("")}async function C(p){if(!(p.comments===0||x.has(p.number)||b.has(p.number))){b.add(p.number),$.delete(p.number),k();try{const s=await ye(p.commentsUrl);x.set(p.number,s)}catch(s){$.set(p.number,s instanceof Error?s.message:"요청 오류")}finally{b.delete(p.number),k()}}}async function I(p=!1){l=!0,o=null,P&&(P.disabled=!0),O(),k();try{i=await we(p)}catch(s){o=s instanceof Error?s.message:"네트워크 오류",i=[]}finally{l=!1,P&&(P.disabled=!1),O(),k()}}h==null||h.addEventListener("click",p=>{const s=p.target.closest("[data-board-filter]");s&&(n=s.dataset.boardFilter||"all",O(),k())}),y==null||y.addEventListener("click",p=>{const s=p.target.closest("[data-toggle-issue]");if(!s)return;const v=Number(s.dataset.toggleIssue);if(Number.isFinite(v))if(E.has(v))E.delete(v),k();else{E.add(v),k();const a=i.find(c=>c.number===v);a&&C(a)}}),P==null||P.addEventListener("click",()=>{x.clear(),I(!0)}),N.forEach(p=>{p.addEventListener("click",()=>{const s=p.dataset.cat;if(!s)return;m=s,N.forEach(a=>{const c=a===p;a.classList.toggle("is-active",c),a.setAttribute("aria-checked",c?"true":"false")});const v=G[s];S&&v.titlePlaceholder&&(S.placeholder=v.titlePlaceholder),D&&v.bodyPlaceholder&&(D.placeholder=v.bodyPlaceholder)})}),W==null||W.addEventListener("submit",p=>{p.preventDefault();const s=(S==null?void 0:S.value.trim())??"",v=(D==null?void 0:D.value.trim())??"",a=(M==null?void 0:M.value)??"Web (브라우저)";if(!s){A&&(A.hidden=!1,A.textContent="제목을 한 줄 이상 입력해 주세요."),S==null||S.focus();return}A&&(A.hidden=!0,A.textContent="");const c=Se({category:m,platform:a,latestVersion:t,title:s,body:v});W.dataset.lastIssueUrl=c,window.open(c,"_blank","noopener,noreferrer")}),I(!1)}const oe="https://script.google.com/macros/s/AKfycbziyN7YxZ6kXw0agxBthZmgL2B3jNIw3G7t-53g3BN75_zsDv1lasvPKf90OJ-13h7N_g/exec",ie="pts_anon_uid_v1",xe="dr-owner-stats",Te=/bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|go-http|facebookexternalhit|twitterbot|discordbot|slackbot|whatsapp|telegrambot|bingpreview|lighthouse|gtmetrix|ahrefs|semrush|yandex|baidu|duckduckbot|applebot|bytespider/i,$e=Date.now();let de=!1,ne=!1;function Le(){if(typeof window>"u"||typeof navigator>"u"||navigator.webdriver===!0)return!0;const e=navigator.userAgent||"";return!!(!e||Te.test(e)||!navigator.languages||navigator.languages.length===0||typeof screen<"u"&&(screen.width<200||screen.height<200))}function Pe(){try{return window.localStorage.getItem(xe)==="1"}catch{return!1}}function Me(){try{let e=window.localStorage.getItem(ie)||"";return/^[a-zA-Z0-9_-]{10,64}$/.test(e)||(e="w_"+(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID().replace(/-/g,"").slice(0,16):(Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,16)),window.localStorage.setItem(ie,e)),e}catch{return"w_"+Math.random().toString(36).slice(2,14)}}function Ae(e,t){const i=`PTS_HUMAN_V1:${e}:${t}`;let l=2166136261;for(let o=0;o<i.length;o++)l^=i.charCodeAt(o),l=Math.imul(l,16777619)>>>0;return l.toString(16).padStart(8,"0")}function _e(){if(ne||typeof window>"u")return;ne=!0;const e=t=>{t.isTrusted&&(de=!0)};window.addEventListener("pointermove",e,{passive:!0,once:!0}),window.addEventListener("pointerdown",e,{passive:!0,once:!0}),window.addEventListener("touchstart",e,{passive:!0,once:!0}),window.addEventListener("keydown",e,{passive:!0,once:!0}),window.addEventListener("scroll",e,{passive:!0,once:!0})}function De(e,t,i="portal",l){if(Le()||Pe()||l&&!l.isTrusted)return!1;const o=Date.now()-$e;if(i==="portal"&&o<500&&!de)return!1;const n=Me(),m=t.replace(/^v/i,""),E=Ae(n,e),x=JSON.stringify({ev:e,uid:n,ver:m,src:i,hp:E});try{if(typeof navigator<"u"&&typeof navigator.sendBeacon=="function"){const b=new Blob([x],{type:"text/plain;charset=utf-8"});if(navigator.sendBeacon(oe,b))return!0}}catch{}try{return fetch(oe,{method:"POST",mode:"no-cors",keepalive:!0,headers:{"Content-Type":"text/plain;charset=utf-8"},body:x}),!0}catch{return!1}}function Oe(e){const t=(e||"").toLowerCase();return t.endsWith(".exe")?"dl_win_exe":t.endsWith(".dmg")?"dl_mac_dmg":t.endsWith(".apk")?"dl_android_apk":null}const H="dr-owner-stats",re="dr-pts-dl-cache-v1",Ie=6e4,We="https://api.github.com/repos/darkrabbitkr-oss/pokemon-trainer/releases?per_page=100";function j(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Be(e){const t=e.toLowerCase();return t.endsWith(".exe")?"Win 설치형":t.endsWith(".dmg")?"macOS DMG":t.endsWith(".apk")?"Android APK":t.endsWith(".zip")?"Win ZIP":e}function Ce(){try{const e=new URL(window.location.href),t=e.searchParams.get("stats");return t==="1"||t==="true"?(localStorage.setItem(H,"1"),e.searchParams.delete("stats"),window.history.replaceState({},"",e.pathname+e.search+e.hash)):(t==="0"||t==="false")&&(localStorage.removeItem(H),e.searchParams.delete("stats"),window.history.replaceState({},"",e.pathname+e.search+e.hash)),localStorage.getItem(H)==="1"}catch{return!1}}function le(e){try{e?localStorage.setItem(H,"1"):localStorage.removeItem(H)}catch{}}function ce(){try{return localStorage.getItem(H)==="1"}catch{return!1}}async function Ne(e=!1){if(!e)try{const h=sessionStorage.getItem(re);if(h){const g=JSON.parse(h);if(g&&typeof g.fetchedAt=="number"&&Date.now()-g.fetchedAt<Ie)return g}}catch{}const t=await fetch(We,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub API HTTP ${t.status}`);const i=await t.json(),l={winSetup:0,macDmg:0,androidApk:0,winZip:0,other:0},o={winSetup:0,macDmg:0,androidApk:0,winZip:0,other:0};let n=0,m=0,E=0,x=!1;const b=(Array.isArray(i)?i:[]).map(h=>{const g=String(h.tag_name??""),y=h.published_at?h.published_at.slice(0,10):"",P=Array.isArray(h.assets)?h.assets:[],W=P.map(B=>Number(B.download_count??0)||0),M=W.length>=2?Math.min(...W):0;let S=0,D=0,A=0;const N=P.map(B=>{const O=String(B.name??""),T=Number(B.download_count??0)||0,k=Math.max(0,T-M),C=T-k;S+=T,D+=k,A+=C,n+=T,m+=k,E+=C;const I=O.toLowerCase();return I.endsWith(".exe")?(l.winSetup+=T,o.winSetup+=k):I.endsWith(".dmg")?(l.macDmg+=T,o.macDmg+=k):I.endsWith(".apk")?(l.androidApk+=T,o.androidApk+=k):I.endsWith(".zip")?(x=!0,l.winZip+=T,o.winZip+=k):(l.other+=T,o.other+=k),{label:Be(O),name:O,count:T,humanCount:k}});return{tag:g,publishedAt:y,total:S,humanTotal:D,botTotal:A,botSweepPerAsset:M,assets:N}}),$={total:n,humanTotal:m,botTotal:E,hasWinZip:x,byPlatform:l,humanByPlatform:o,releases:b,fetchedAt:Date.now()};try{sessionStorage.setItem(re,JSON.stringify($))}catch{}return $}function Ge(e){try{return new Date(e).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}async function Z(e,t,i,l=!1){var o,n,m,E,x;e.hidden=!1,e.innerHTML=`
    <div class="owner-stats-head">
      <div>
        <span class="pill pill-gold">OWNER STATS · 비공개 뷰</span>
        <h3 class="owner-stats-title">실시간 누적 다운로드 현황</h3>
      </div>
      <div class="owner-stats-actions">
        <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
      </div>
    </div>
    <p class="owner-stats-status">GitHub 릴리스 다운로드 집계를 불러오는 중...</p>
  `,(o=e.querySelector("#owner-stats-hide"))==null||o.addEventListener("click",i);try{const b=await Ne(l);if(!ce())return;t&&(t.textContent=`실유저 다운로드 ${b.humanTotal.toLocaleString("ko-KR")}회 (원본 ${b.total.toLocaleString("ko-KR")})`,t.hidden=!1);const $=b.hasWinZip?`
        <div class="owner-kpi-cell">
          <span class="spec-label">Win ZIP</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.winZip.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.winZip.toLocaleString("ko-KR")}</span>
        </div>`:"";e.innerHTML=`
      <div class="owner-stats-head">
        <div>
          <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용 (Alt+Shift+D)</span>
          <h3 class="owner-stats-title">실시간 누적 다운로드 현황 (일괄 봇 스캔 차감)</h3>
          <p class="owner-stats-meta">GitHub Releases 실측 · 멀티 OS 일괄 크롤링(min 공통분 -${b.botTotal.toLocaleString("ko-KR")}회) 제외 실유저 추정 · 갱신 ${j(Ge(b.fetchedAt))}</p>
        </div>
        <div class="owner-stats-actions">
          <button class="btn-chip" id="owner-stats-refresh" type="button">${d.download(13)}<span>새로고침</span></button>
          <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
        </div>
      </div>

      <div class="owner-kpi-grid${b.hasWinZip?"":" owner-kpi-grid-4"}">
        <div class="owner-kpi-cell owner-kpi-total">
          <span class="spec-label">실유저 추정 누적</span>
          <strong class="owner-kpi-val tabular">${b.humanTotal.toLocaleString("ko-KR")}회</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.total.toLocaleString("ko-KR")}회 · 봇 -${b.botTotal.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">Win 설치형</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.winSetup.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.winSetup.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">macOS DMG</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.macDmg.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.macDmg.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">Android APK</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.androidApk.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.androidApk.toLocaleString("ko-KR")}</span>
        </div>${$}
      </div>

      <div class="owner-release-breakdown">
        ${b.releases.map(h=>`
          <div class="owner-rel-row${h.humanTotal>0?" owner-rel-row-active":""}">
            <div class="owner-rel-head">
              <strong class="tabular">${j(h.tag)}</strong>
              <span class="owner-rel-total${h.humanTotal===0?" owner-rel-total-zero":""} tabular">실유저 ${h.humanTotal.toLocaleString("ko-KR")}회</span>
              <span class="owner-rel-raw tabular">(원본 ${h.total.toLocaleString("ko-KR")} · 봇 -${h.botTotal.toLocaleString("ko-KR")})</span>
            </div>
            <div class="owner-rel-chips">
              ${h.assets.map(g=>`<span class="owner-asset-chip${g.humanCount>0?" owner-asset-chip-human":""} tabular" title="${j(g.name)} (GitHub 원본 ${g.count}회, 일괄 봇스캔 -${h.botSweepPerAsset}회)">${j(g.label)} <b>${g.humanCount.toLocaleString("ko-KR")}</b><small>(원본 ${g.count.toLocaleString("ko-KR")})</small></span>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `,(n=e.querySelector("#owner-stats-refresh"))==null||n.addEventListener("click",()=>{Z(e,t,i,!0)}),(m=e.querySelector("#owner-stats-hide"))==null||m.addEventListener("click",i)}catch(b){const $=b instanceof Error?b.message:"요청 실패";e.innerHTML=`
      <div class="owner-stats-head">
        <div>
          <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용</span>
          <h3 class="owner-stats-title">다운로드 통계를 불러오지 못했습니다</h3>
          <p class="owner-stats-meta">${j($)} (잠시 후 새로고침해 주세요)</p>
        </div>
        <div class="owner-stats-actions">
          <button class="btn-chip" id="owner-stats-refresh" type="button">새로고침</button>
          <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
        </div>
      </div>
    `,(E=e.querySelector("#owner-stats-refresh"))==null||E.addEventListener("click",()=>{Z(e,t,i,!0)}),(x=e.querySelector("#owner-stats-hide"))==null||x.addEventListener("click",i)}}const pe="pts-portal-theme";function He(){try{const e=localStorage.getItem(pe);if(e==="light"||e==="dark")return e}catch{}return"dark"}function Re(e){return e==="web"?d.globe(15):e==="windows"||e==="macos"?d.monitor(15):d.cube(15)}function je(){const e=typeof navigator<"u"?navigator.userAgent:"";return/Windows|Win64|WOW64/i.test(e)?{label:"Windows EXE 받기",href:u.winExeUrl,filename:u.winExeFilename}:{label:"macOS DMG 받기",href:u.dmgDirectUrl,filename:u.dmgFilename}}function K(e,t,i={}){const l=i.secondary?"btn-chip btn-chip-secondary":"btn-chip";if(i.downloadFilename)return`<a class="${l}" href="${t}" download="${i.downloadFilename}">${d.download(13)}<span>${e}</span></a>`;const o=i.external?'target="_blank" rel="noopener noreferrer"':"";return`<a class="${l}" href="${t}" ${o}><span>${e}</span>${d.external(13)}</a>`}function Ve(){var O,T,k,C,I,p,s,v;const e=document.getElementById("app");if(!e)return;let t=He(),i="all",l=null,o=!1,n=!1;const m=je();document.documentElement.setAttribute("data-theme",t),e.innerHTML=`
    <header class="mobile-bar">
      <a class="mobile-brand" href="#discover">
        <img src="./media/icon.png" alt="포켓몬 트레이너 시뮬레이터 아이콘" />
        <span>${u.shortTitle}</span>
      </a>
      <div class="mobile-actions">
        <a class="mobile-hub-btn" href="https://darkrabbitkr-oss.github.io/" aria-label="Darkrabbit 메인 허브로 이동">
          ${d.home(15)}
          <span>메인</span>
        </a>
        <button class="icon-btn" id="mobile-theme-btn" type="button" aria-label="테마 전환">
          ${t==="dark"?d.sun(17):d.moon(17)}
        </button>
        <button class="icon-btn" id="mobile-menu-btn" type="button" aria-label="메뉴 열기">
          ${d.menu(19)}
        </button>
      </div>
    </header>

    <div class="portal-shell">
      <aside class="sidebar" id="portal-sidebar" aria-label="주요 탐색">
        <a class="hub-back-link" href="https://darkrabbitkr-oss.github.io/">
          ${d.arrowLeft(14)}
          <span>Darkrabbit 메인 허브</span>
        </a>

        <a class="brand-lockup" href="#discover">
          <img class="brand-icon" src="./media/icon.png" alt="포켓몬 트레이너 시뮬레이터 앱 아이콘" />
          <div class="brand-copy">
            <span class="brand-name">${u.shortTitle}</span>
            <span class="brand-tag">관동·성도 HD-2.5D · 트레이너 육성</span>
          </div>
        </a>

        <nav class="nav-group" id="sidebar-nav">
          <a class="nav-link is-active" href="#discover" data-nav="discover">${d.home(17)}<span>홈 · 소개</span></a>
          <a class="nav-link" href="#systems" data-nav="systems">${d.cube(17)}<span>핵심 시스템</span></a>
          <a class="nav-link" href="#controls" data-nav="controls">${d.gamepad(17)}<span>조작 가이드</span></a>
          <a class="nav-link" href="#editions" data-nav="editions">${d.monitor(17)}<span>플랫폼</span></a>
          <a class="nav-link" href="#preview" data-nav="preview">${d.grid(17)}<span>미리보기</span></a>
          <a class="nav-link" href="#downloads" data-nav="downloads">${d.download(17)}<span>다운로드</span></a>
          <a class="nav-link" href="#board" data-nav="board">${d.messageSquare(17)}<span>제보 · 게시판</span></a>
        </nav>

        <div class="sidebar-spacer"></div>

        <div class="sidebar-actions">
          <a class="repo-link" href="https://darkrabbitkr-oss.github.io/">
            <span class="theme-btn-left">${d.globe(15)}<span>Darkrabbit 게임 목록</span></span>
            ${d.arrowRight(14)}
          </a>
          <button class="theme-btn" id="theme-toggle-btn" type="button">
            <span class="theme-btn-left">
              <span id="theme-icon-slot">${t==="dark"?d.moon(16):d.sun(16)}</span>
              <span id="theme-label-slot">${t==="dark"?"다크 스타디움":"라이트 도감"}</span>
            </span>
            <span class="pill tabular">${u.latestVersion}</span>
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        <nav class="portal-hub-bar" aria-label="Darkrabbit 스튜디오 탐색">
          <div class="hub-bar-left">
            <a class="hub-home-link" href="https://darkrabbitkr-oss.github.io/">
              ${d.arrowLeft(14)}
              <span>Darkrabbit 메인 허브</span>
            </a>
            <span class="hub-bar-sep" aria-hidden="true">/</span>
            <span class="hub-bar-current">${u.gameTitle}</span>
          </div>
          <div class="hub-bar-games">
            <a class="hub-game-tab" href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
            <a class="hub-game-tab" href="https://darkrabbitkr-oss.github.io/onepiece/">원피스 : 위대한 항해</a>
            <span class="hub-game-tab is-active" aria-current="page">포켓몬 트레이너</span>
          </div>
        </nav>

        <section id="discover" class="page-section">
          <div class="hero-card">
            <img class="hero-bg-pixel" src="./media/bg_pokemon_hero.jpg" alt="포켓몬 트레이너 시뮬레이터 황혼 스타디움 키아트" />
            <div class="hero-scrim"></div>
            <div class="hero-inner">
              <div class="hero-badge-row" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                <span class="pill pill-crimson tabular">NEW · ${u.latestVersion}</span>
                <span class="pill pill-gold">관동 40 · 성도 38 · 특수 실내 8</span>
              </div>
              <h1 class="hero-title">${u.heroHeadline}</h1>
              <p class="hero-copy">${u.heroDescription}</p>
              <div class="hero-cta-row">
                <a class="btn-primary" href="${u.webPlayUrl}">
                  ${d.playSolid(14)}
                  <span>웹에서 바로 플레이</span>
                </a>
                <a class="btn-secondary" href="#preview">
                  ${d.grid(15)}
                  <span>인게임 스샷 10장 보기</span>
                </a>
                <a class="btn-secondary" href="#controls">
                  ${d.gamepad(16)}
                  <span>탐험 · 전술 조작 가이드</span>
                </a>
              </div>
            </div>
          </div>

          <div class="app-strip">
            <div class="app-strip-top">
              <div class="app-identity">
                <img class="app-icon-lg" src="./media/icon.png" alt="포켓몬 트레이너 시뮬레이터 아이콘" />
                <div class="app-title-stack">
                  <h2>${u.gameTitle}</h2>
                  <div class="app-meta-line">
                    <span class="pill pill-crimson tabular">${u.latestVersion}</span>
                    <span class="pill pill-gold tabular" id="owner-total-pill" hidden></span>
                    <span>HD-2.5D 관동·성도 86씬 탐험 · 22도시 NPC · 전술/개별 육성실 · 251종 도감 · 전설 11종 이벤트</span>
                  </div>
                </div>
              </div>
              <a class="btn-primary" href="${m.href}" download="${m.filename}">
                ${d.download(16)}
                <span>${m.label}</span>
              </a>
            </div>

            <div class="specs-bar">
              <div class="spec-cell">
                <span class="spec-label">3D HD-2.5D 월드</span>
                <span class="spec-value tabular">관동 40 · 성도 38 · 특수실내 8</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">포켓몬 · 뱃지 · 도감</span>
                <span class="spec-value tabular">251종 전국 도감 · 16종 체육관 뱃지</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">사운드 완전 내장</span>
                <span class="spec-value tabular">사운드트랙 65곡 · 251 울음소리</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">지원 환경 · 세이브</span>
                <span class="spec-value">Web · Win(.exe) · Mac(.dmg)</span>
              </div>
            </div>
          </div>
        </section>

        <section id="systems" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">핵심 시스템 · ${u.latestVersion} 주요 특징</h2>
              <p class="section-desc">관동·성도 86개 3D 월드와 22도시 NPC 탐험, 전략 전술·개별 육성실·251종 도감·전설 11종 이벤트를 하나로 결합했습니다.</p>
            </div>
            <a class="btn-chip" href="#downloads">
              <span>${u.latestVersion} 패치 내역</span>${d.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-pillar-grid">
            ${me.map(a=>`
                <article class="ctrl-pillar-card">
                  <div class="ctrl-pillar-head">
                    <span class="${a.pillTone==="crimson"?"pill pill-crimson":a.pillTone==="gold"?"pill pill-gold":"pill"}">${a.pillLabel}</span>
                    <h3>${a.title}</h3>
                  </div>
                  <p>${a.description}</p>
                </article>
              `).join("")}
          </div>
        </section>

        <section id="controls" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">감독 지휘 · 전술 · 배속 가이드</h2>
              <p class="section-desc">직접 걷거나 기술을 일일이 누를 필요 없이, 감독으로서 목표·선발·4기술·터치라인 전술만 지휘하면 AI가 3D 월드와 16개 체육관 경기장에서 모든 이동·낚시·포획·배틀을 수행합니다.</p>
            </div>
            <a class="btn-chip" href="${u.webPlayUrl}">
              <span>웹에서 바로 체험</span>${d.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-guide-deck">
            <div class="ctrl-keycap-board" aria-label="핵심 감독 지휘 및 포털 단축키">
              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">자율 시뮬레이션 · 배속 · 저장</span>
                <div class="keycap-rows">
                  <div class="keycap-row">
                    <div class="keycap-unit is-gold">
                      <kbd>Space</kbd>
                      <span>일시정지 / 재개</span>
                    </div>
                    <div class="keycap-unit is-crimson">
                      <kbd>1 · 2 · 3</kbd>
                      <span>1× / 2× / 4× 배속</span>
                    </div>
                    <div class="keycap-unit is-cobalt">
                      <kbd>하단 도크</kbd>
                      <span>감독 목표 지시</span>
                    </div>
                  </div>
                  <div class="keycap-row keycap-row-shift">
                    <div class="keycap-unit is-orange">
                      <kbd>터치라인</kbd>
                      <span>배틀 전술 외침</span>
                    </div>
                    <div class="keycap-unit is-emerald">
                      <kbd>F5 / F9</kbd>
                      <span>빠른 저장/로드</span>
                    </div>
                    <div class="keycap-unit is-muted">
                      <kbd>Esc</kbd>
                      <span>일시정지 메뉴</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">전술 · 4기술 · 도감 · 설정 단축키</span>
                <div class="arrow-cluster">
                  <div class="arrow-top">
                    <div class="keycap-unit is-arrow"><kbd>M</kbd><span>타운맵</span></div>
                    <div class="keycap-unit is-arrow"><kbd>P</kbd><span>전술·4기술배치</span></div>
                    <div class="keycap-unit is-arrow"><kbd>X</kbd><span>251 전국 도감</span></div>
                  </div>
                  <div class="arrow-bottom">
                    <div class="keycap-unit is-arrow"><kbd>B</kbd><span>파티·가방·배지</span></div>
                    <div class="keycap-unit is-arrow"><kbd>H</kbd><span>경기 일지·전당</span></div>
                    <div class="keycap-unit is-arrow"><kbd>O</kbd><span>설정·업데이트</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="ctrl-side-compare">
              <div class="ctrl-side-box is-offense">
                <div class="ctrl-side-title">
                  <span class="pill pill-gold">★ 100% 자율 감독 시뮬레이션</span>
                  <strong>AI 실시간 4프레임 보행 · 낚시/풀숲 · 자동 배틀</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>감독 목표 지시</span><span>자동 리그 · 레벨업 훈련 · 낚시(파도타기) · 풀숲(공중날기) · 도감 포획 · 체육관 지정</span></li>
                  <li><span>비전머신 요건</span><span>파티에 해당 기술 가능 포켓몬 필수 — 없으면 AI가 박스 승격 또는 낚시·풀숲 포획</span></li>
                  <li><span>터치라인 외침</span><span>배틀 중 균형 · 화력집중 · 안전교체 · 포획우선 실시간 전술 전환 (야생 후퇴지시)</span></li>
                  <li><span>건물 입구 진입</span><span>102개 전 맵 290개 문 정밀 정렬 — AI가 실제 건물 입구 문까지 걸어가 입장</span></li>
                </ul>
              </div>

              <div class="ctrl-side-box is-defense">
                <div class="ctrl-side-title">
                  <span class="pill pill-crimson">◆ 16개 전용 경기장 · 스쿼드 전략</span>
                  <strong>동적 배지 스케일링 · 4기술 배치 · MVP 평점 리포트</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>16개 광폭 경기장</span><span>관동 8 · 성도 8 체육관마다 원작 고증 전용 3D 경기장에서 와이드 중계 관전</span></li>
                  <li><span>배지 동적 스케일</span><span>보유 배지 수(0~7+)에 맞춰 관장 포켓몬 2~6마리·레벨·진화 단계 자동 조정</span></li>
                  <li><span>4기술 &amp; 최적 선발</span><span>[P] 레벨 이하 기술 무료 즉시 교체 + 1클릭 다음 체육관 맞춤 선발 자동편성</span></li>
                  <li><span>평점 &amp; 자동 업데이트</span><span>경기 종료 후 S/A/B 등급·MVP(5.0~10.0) 결산 &amp; [O] 자동 업데이트 확인 지원</span></li>
                </ul>
              </div>
            </div>

            <div class="ctrl-pad-footnote">
              <span><strong>팁:</strong> <code>[P]</code> 전술·스쿼드실의 <code>기술 4칸</code> 탭에서 레벨에 맞는 기술을 무료로 배치하고, <code>★ 다음 체육관 맞춤 선발 편성</code>을 누르면 AI가 다음 체육관 경기장에서 즉시 해당 전략으로 전투합니다.</span>
            </div>
          </div>
        </section>

        <section id="editions" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">실행 환경별 배포</h2>
              <p class="section-desc">설치 없이 웹 브라우저에서 바로 실행하거나, Windows(.exe) · macOS(.dmg) 네이티브 설치파일을 내려받으세요.</p>
            </div>
            <div class="filter-pills" id="edition-filters" role="group" aria-label="플랫폼 필터">
              <button class="filter-btn is-active" data-filter="all" type="button">전체 <span class="tabular">3</span></button>
              <button class="filter-btn" data-filter="web" type="button">Web</button>
              <button class="filter-btn" data-filter="windows" type="button">Windows</button>
              <button class="filter-btn" data-filter="macos" type="button">macOS</button>
            </div>
          </div>

          <div class="editions-grid" id="editions-grid"></div>
        </section>

        <section id="preview" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">인게임 스크린샷 미리보기 (10종)</h2>
              <p class="section-desc">실제 1600×900 인게임 렌더링 캡처입니다. 클릭하면 큰 화면으로 자세히 볼 수 있습니다.</p>
            </div>
          </div>

          <div class="gallery-grid" id="preview-grid"></div>
        </section>

        <section id="downloads" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">다운로드 및 버전 내역</h2>
              <p class="section-desc">원하는 플랫폼 버튼을 누르면 즉시 다운로드되며, macOS 보안 해제 가이드를 함께 제공합니다.</p>
            </div>
          </div>

          <div class="owner-stats-panel" id="owner-stats-panel" hidden></div>

          <div class="releases-list" id="releases-list"></div>

          <div class="gatekeeper-box">
            <div>
              <div class="spec-label">macOS 최초 실행 시 보안 경고 해제 명령어</div>
              <div class="gatekeeper-code">${u.gatekeeperCmd}</div>
            </div>
            <button class="btn-copy" id="copy-gatekeeper-btn" type="button">
              <span id="copy-icon-slot">${d.copy(15)}</span>
              <span id="copy-label-slot">명령어 복사</span>
            </button>
          </div>

          <div class="faq-list" id="faq-list"></div>
        </section>

        <section id="board" class="page-section">
          <div id="feedback-board-root"></div>
        </section>

        <footer class="portal-footer">
          <div class="footer-legal-box" role="note" aria-label="비영리 팬게임 및 저작권 고지">
            <strong class="footer-legal-title">비영리 팬게임 · 원저작권자 권리 귀속 고지</strong>
            <p class="footer-legal-body">
              본 프로젝트는 수익을 창출하지 않는 비영리·비상업 개인 팬게임이며, 『포켓몬스터(Pokémon)』의 캐릭터·지명·스프라이트·음원 등 모든 저작권 및 지식재산권은 Nintendo, Creatures Inc., GAME FREAK inc. 및 The Pokémon Company에 귀속됩니다. 원저작권자의 요청 시 즉시 배포를 중단·삭제합니다.
            </p>
            <p class="footer-legal-copy">${u.legalNotice}</p>
          </div>
          <div class="footer-bottom-row">
            <span>Darkrabbit Fan Game Archive · Non-Commercial Fan Project</span>
            <div class="footer-links-inline">
              <a href="https://darkrabbitkr-oss.github.io/">Darkrabbit 메인 허브</a>
              <a href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
              <a href="https://darkrabbitkr-oss.github.io/onepiece/">원피스 : 위대한 항해</a>
              <a href="#downloads">최신 빌드 ${u.latestVersion}</a>
            </div>
          </div>
        </footer>
      </main>
    </div>

    <div class="modal-backdrop" id="lightbox-modal" hidden role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="lightbox-title">미리보기</span>
          <button class="modal-close" id="close-lightbox-modal" type="button" aria-label="미리보기 닫기">${d.close(18)}</button>
        </div>
        <div class="lightbox-stage">
          <img id="lightbox-img" src="./media/shot_00_title.jpg" alt="포켓몬 트레이너 시뮬레이터 미리보기" />
          <div class="lightbox-foot">
            <div>
              <div class="theater-caption-title" id="lightbox-cap-title"></div>
              <div class="theater-caption-sub" id="lightbox-cap-desc"></div>
            </div>
            <div class="lightbox-nav">
              <button class="lightbox-btn" id="lightbox-prev" type="button" aria-label="이전 이미지">${d.arrowLeft(17)}</button>
              <button class="lightbox-btn" id="lightbox-next" type="button" aria-label="다음 이미지">${d.arrowRight(17)}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;function E(){const a=document.getElementById("editions-grid");if(!a)return;const c=i==="all"?J:J.filter(r=>r.platformKey===i);a.innerHTML=c.map(r=>`
      <article class="edition-card">
        <div class="edition-media">
          <img src="${r.image}" alt="${r.title}" />
          <div class="edition-media-scrim"></div>
          <span class="edition-media-tag">${Re(r.platformKey)}<span>${r.platformLabel} · ${r.version}</span></span>
        </div>
        <div class="edition-body">
          <h3>${r.title}</h3>
          <p>${r.summary}</p>
          <div class="edition-foot">
            <span class="edition-req">${r.requirement} · ${r.sizeText}</span>
            <div class="edition-actions">
              ${K(r.actionLabel,r.actionHref,{downloadFilename:r.downloadFilename,external:r.external})}
              ${r.secondaryAction?K(r.secondaryAction.label,r.secondaryAction.href,{downloadFilename:r.secondaryAction.downloadFilename,external:r.secondaryAction.external,secondary:!0}):""}
            </div>
          </div>
        </div>
      </article>
    `).join("")}function x(){const a=document.getElementById("preview-grid");a&&(a.innerHTML=q.map((c,r)=>`
      <button class="shot-card" type="button" data-shot-idx="${r}">
        <div class="shot-thumb">
          <img src="${c.image}" alt="${c.title}" loading="lazy" />
        </div>
        <div class="shot-meta">
          <h3>${c.title}</h3>
          <p>${c.caption}</p>
        </div>
      </button>
    `).join(""),a.querySelectorAll("[data-shot-idx]").forEach(c=>{c.addEventListener("click",()=>{const r=Number(c.dataset.shotIdx??"0");h(r)})}))}function b(){const a=document.getElementById("releases-list"),c=document.getElementById("faq-list");if(a&&X.length>0){const r=X[0],w=X.slice(1);a.innerHTML=`
        <article class="release-row release-latest">
          <div class="release-head">
            <div class="release-title-group">
              <span class="release-ver tabular">${r.version}</span>
              <span class="pill pill-crimson">최신 · 권장 다운로드</span>
              <span class="release-sub tabular">${r.platform} · ${r.sizeText} · ${r.date}</span>
            </div>
            <div class="release-downloads">
              ${r.downloads.map(L=>K(L.label,L.href,{downloadFilename:L.filename,secondary:!L.primary})).join("")}
            </div>
          </div>
          <ul class="release-notes">
            ${r.highlights.map(L=>`<li>${L}</li>`).join("")}
          </ul>
        </article>
        ${w.length>0?`
          <details class="past-releases-details">
            <summary>
              <span>이전 업데이트 변경 이력 보기 (${w.length}개 버전)</span>
              ${d.chevronDown(15)}
            </summary>
            <div class="past-releases-list">
              ${w.map(L=>`
                <article class="past-release-row">
                  <div class="release-title-group">
                    <span class="release-ver tabular">${L.version}</span>
                    <span class="release-sub tabular">${L.date}</span>
                  </div>
                  <ul class="release-notes">
                    ${L.highlights.map(V=>`<li>${V}</li>`).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </details>
        `:""}
      `}c&&(c.innerHTML=be.map((r,w)=>`
        <details class="faq-item" ${w===0?"open":""}>
          <summary>
            <span>${r.question}</span>
            ${d.chevronDown(16)}
          </summary>
          <div class="faq-body">${r.answer}</div>
        </details>
      `).join(""))}function $(a){t=a,document.documentElement.setAttribute("data-theme",a);try{localStorage.setItem(pe,a)}catch{}const c=document.getElementById("theme-icon-slot"),r=document.getElementById("theme-label-slot"),w=document.getElementById("mobile-theme-btn");c&&(c.innerHTML=a==="dark"?d.moon(16):d.sun(16)),r&&(r.textContent=a==="dark"?"다크 스타디움":"라이트 도감"),w&&(w.innerHTML=a==="dark"?d.sun(17):d.moon(17))}function h(a){const c=document.getElementById("lightbox-modal"),r=document.getElementById("lightbox-img"),w=document.getElementById("lightbox-cap-title"),L=document.getElementById("lightbox-cap-desc"),V=document.getElementById("lightbox-title");if(!c||!r||!w||!L||!V)return;const F=q.length,U=(a%F+F)%F;l=U;const R=q[U];r.src=R.image,r.alt=R.title,V.textContent=`${U+1} / ${F} · ${R.title}`,w.textContent=R.title,L.textContent=R.caption,c.hidden=!1}function g(){const a=document.getElementById("lightbox-modal");a&&(a.hidden=!0),l=null}(O=document.getElementById("theme-toggle-btn"))==null||O.addEventListener("click",()=>{$(t==="dark"?"light":"dark")}),(T=document.getElementById("mobile-theme-btn"))==null||T.addEventListener("click",()=>{$(t==="dark"?"light":"dark")});const y=document.getElementById("portal-sidebar");(k=document.getElementById("mobile-menu-btn"))==null||k.addEventListener("click",()=>{o=!o,y==null||y.classList.toggle("is-open",o)}),document.querySelectorAll("#sidebar-nav .nav-link").forEach(a=>{a.addEventListener("click",()=>{o=!1,y==null||y.classList.remove("is-open")})}),(C=document.getElementById("close-lightbox-modal"))==null||C.addEventListener("click",g),(I=document.getElementById("lightbox-modal"))==null||I.addEventListener("click",a=>{a.target===a.currentTarget&&g()}),(p=document.getElementById("lightbox-prev"))==null||p.addEventListener("click",()=>{l!==null&&h(l-1)}),(s=document.getElementById("lightbox-next"))==null||s.addEventListener("click",()=>{l!==null&&h(l+1)}),document.addEventListener("keydown",a=>{if(a.altKey&&a.shiftKey&&(a.key==="D"||a.key==="d")){a.preventDefault(),N();return}a.key==="Escape"?g():l!==null&&a.key==="ArrowLeft"?h(l-1):l!==null&&a.key==="ArrowRight"&&h(l+1)}),document.querySelectorAll("#edition-filters .filter-btn").forEach(a=>{a.addEventListener("click",()=>{i=a.dataset.filter??"all",document.querySelectorAll("#edition-filters .filter-btn").forEach(r=>{r.classList.toggle("is-active",r===a)}),E()})}),(v=document.getElementById("copy-gatekeeper-btn"))==null||v.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(u.gatekeeperCmd),n=!0;const a=document.getElementById("copy-icon-slot"),c=document.getElementById("copy-label-slot");a&&(a.innerHTML=d.check(15)),c&&(c.textContent="복사 완료"),setTimeout(()=>{n&&(n=!1,a&&(a.innerHTML=d.copy(15)),c&&(c.textContent="명령어 복사"))},2e3)}catch{}});const P=[...document.querySelectorAll("#sidebar-nav .nav-link")],W=new IntersectionObserver(a=>{for(const c of a)if(c.isIntersecting){const r=c.target.id;P.forEach(w=>w.classList.toggle("is-active",w.dataset.nav===r))}},{rootMargin:"-22% 0px -65% 0px",threshold:.05});["discover","systems","controls","editions","preview","downloads","board"].forEach(a=>{const c=document.getElementById(a);c&&W.observe(c)});const M=document.getElementById("owner-stats-panel"),S=document.getElementById("owner-total-pill");function D(){le(!1),M&&(M.hidden=!0,M.innerHTML=""),S&&(S.hidden=!0,S.textContent="")}function A(a=!1){M&&(le(!0),Z(M,S,D,a))}function N(){ce()?D():A(!0)}E(),x(),b();const B=document.getElementById("feedback-board-root");B&&Ee(B,u.latestVersion),Ce()&&A(!1),_e(),document.addEventListener("click",a=>{if(!a.isTrusted)return;const c=a.target instanceof Element?a.target.closest("a[href]"):null;if(!c)return;const r=c.getAttribute("href")||"",w=Oe(r);w&&De(w,u.latestVersion,"portal",a)})}Ve();
