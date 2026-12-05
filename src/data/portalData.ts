export interface PortalActionLink {
  label: string;
  href: string;
  downloadFilename?: string;
  external?: boolean;
}

export interface PortalEdition {
  id: string;
  platformKey: 'web' | 'windows' | 'macos';
  platformLabel: string;
  badge: string;
  title: string;
  version: string;
  sizeText: string;
  summary: string;
  image: string;
  actionLabel: string;
  actionHref: string;
  downloadFilename?: string;
  secondaryAction?: PortalActionLink;
  external: boolean;
  requirement: string;
}

export interface PortalPreviewShot {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface PortalReleaseDownload {
  label: string;
  href: string;
  filename: string;
  primary?: boolean;
}

export interface PortalRelease {
  version: string;
  date: string;
  isLatest: boolean;
  platform: string;
  sizeText: string;
  downloads: PortalReleaseDownload[];
  highlights: string[];
}

export interface PortalFaq {
  question: string;
  answer: string;
}

export interface PortalSystemCard {
  id: string;
  pillLabel: string;
  pillTone: 'gold' | 'crimson' | 'default';
  title: string;
  description: string;
}

export const PORTAL_META = {
  gameTitle: '포켓몬 트레이너 시뮬레이터',
  shortTitle: '포켓몬 트레이너 시뮬레이터',
  heroHeadline: '목표·전술·4기술만 지휘하라 — 16개 전용 경기장에서 펼쳐지는 순수 포켓몬 감독 시뮬레이션.',
  heroDescription:
    '직접 걷거나 기술을 클릭할 필요 없이, 감독으로서 목표·선발·4기술 배치·터치라인 전술만 지시하면 AI가 4프레임 보행으로 관동·성도 102개 3D 월드(16개 체육관 전용 광폭 경기장 포함)를 누비며 낚시·풀숲 포획·배지 동적 스케일링 체육관전·전설 11종 이벤트까지 스스로 수행합니다.',
  latestVersion: 'v2.7.0',
  webPlayUrl: './play/',
  winExeUrl:
    'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.7.0/Pokemon-Trainer-Simulator-v2.7.0-Setup-x64.exe',
  winExeFilename: 'Pokemon-Trainer-Simulator-v2.7.0-Setup-x64.exe',
  dmgDirectUrl:
    'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.7.0/Pokemon-Trainer-Simulator-v2.7.0-macOS-arm64.dmg',
  dmgFilename: 'Pokemon-Trainer-Simulator-v2.7.0-macOS-arm64.dmg',
  gatekeeperCmd: 'xattr -cr "/Applications/PokemonTrainerSimulator.app"',
  legalNotice:
    '실시간 액션 배틀 시스템 영감 출처: 『포켓몬 레조넌스 (Pokémon Resonance)』 — 개발자 Boying (reso.jhcloud.kr) · © Pokémon / Nintendo / Creatures Inc. / GAME FREAK inc.',
};

export const PORTAL_SYSTEMS: PortalSystemCard[] = [
  {
    id: 'ball-economy-pokemart',
    pillLabel: 'NEW · 배지 연동 마트 & 프리미어볼',
    pillTone: 'gold',
    title: '배지 0/2/5개 해금 프렌들리숍 · 백화점 특선 특수볼 · 몬스터볼 10개당 프리미어볼 +1',
    description:
      '포켓몬센터 무료 볼 리필을 전면 폐지하고, AI 감독이 실제 마을 프렌들리숍·백화점에 걸어 들어가 소지금과 가방 공간으로 직접 보급품을 구매합니다. 배지 수(0/2/5+)에 따라 슈퍼볼·하이퍼볼·회복약이 순차 해금되며 무지개·금빛 백화점에서는 퀵볼·네트볼·다이브볼·다크볼을 취급하고, 몬스터볼 10개 구매마다 프리미어볼 +1 보너스를 제공합니다.',
  },
  {
    id: 'kurt-apricorn-workshop',
    pillLabel: 'NEW · 강집 규토리 볼 공방 7종',
    pillTone: 'crimson',
    title: '야외 7색 규토리 채집 · 고동마을 강집 공방 특제 볼 7종 제작 · 스마트 볼 AI',
    description:
      '관동·성도 야외 도로와 숲을 걸으며 7색 규토리를 채집하고, 고동마을 강집 공방에서 스피드볼·루어볼·레벨볼·프렌드볼(포획 시 리그 유대감 80+)·러브러브볼·문볼·헤비볼을 무료 제작합니다. 실시간 배틀 스마트 볼 AI가 낚시·스피드·레벨·속성·이로치 상황에 맞춰 최적의 볼을 자동 선택해 전용 컬러 VFX로 투척합니다.',
  },
  {
    id: 'shiny-wild-league-rewards',
    pillLabel: 'NEW · 이로치 야생 & 리그 마일스톤',
    pillTone: 'gold',
    title: '1/128 이로치 야생 · 분노의호수 붉은 갸라도스 황금 연출 · 리그 연승/토너먼트 보상',
    description:
      '오버월드 야생 심볼에 1/128 확률로 빛나는 이로치 개체가 황금 반짝임과 함께 출현하며 AI 감독이 최우선 추적·포획(치명타 자제 보호)에 돌입합니다. 분노의호수 붉은 갸라도스 전투에서는 상단 ★ 이로치 VS 배지와 황금 발밑 링이 빛나며, 리그 3연승·8강·챔피언 달성 시 프리미어볼·하이퍼볼·규토리·마스터볼 보상을 즉시 수령할 수 있습니다.',
  },
  {
    id: 'league-season-manager',
    pillLabel: '16인 포켓몬 리그 시즌 경영',
    pillTone: 'crimson',
    title: '16명 라이벌 순위 경쟁 · 주간 특훈/컨디션/성격 · 스카우트/트레이드 · 8강 챔피언십 3D 토너먼트',
    description:
      '상단 [L] 리그 경영실에서 관동·성도 15명 라이벌과 매주 AI-vs-AI 경기 및 승점·득실 순위를 겨루고, 5종 주간 특훈으로 회피·광선·돌진 숙련도와 컨디션·피로도를 관리하며, 개체별 성격 12종·전투 스타일 5종(균형/인파이터/카이터/회피반격/광선특화)을 실전 실시간 배틀 능력치에 직결시킵니다. 유망주 스카우트·라이벌 트레이드와 8강→4강→결승 3D 경기장 토너먼트 우승(트로피 + ₽30,000)까지 완비했습니다.',
  },
  {
    id: 'smooth-360-locomotion',
    pillLabel: 'NEW · 360° 부드러운 연속 이동',
    pillTone: 'gold',
    title: '격자 멈칫거림 완전 제거 · 대각선 스트링풀링 보행 · 배틀 가감속/방향 떨림 방지 물리',
    description:
      '오버월드의 1칸 단위 끊김 보행을 폐기하고, 0.32m 장애물 마진을 지키며 대각선으로 부드럽게 이어 걷는 360° 연속 웨이포인트 이동과 파트너 브레드크럼 연속 추종, 통합 unscaledDeltaTime 카메라 스무딩, 타깃 락 히스테리시스를 도입했습니다. 실시간 배틀 역시 속도 감쇠 스티어링과 ±0.45m 거리 데드밴드, 4방향 히스테리시스로 떨림 없는 안정된 움직임을 구현했습니다.',
  },
  {
    id: 'faker-ai-beam-clash',
    pillLabel: '페이커급 AI & 광선 맞대결',
    pillTone: 'crimson',
    title: '약공격 걸어서 회피 · 2.2초 광선 힘겨루기 · 격투게임형 상단 VS 헤더 (레조넌스 영감)',
    description:
      '포켓몬 레조넌스(Boying)에서 깊은 영감을 받아 순수 감독 AI 방식으로 재해석했습니다. 수동 조작 없이 AI가 약공격은 회피를 아끼고 걸어서 피하며, 강공격·장판·빔에는 완벽 회피 후 즉시 반격 콤보를 구사하고, 마주 쏜 광선은 2.2초 실시간 맞대결(힘겨루기)로 격돌합니다. 타이틀·설정에 공식 영감 크레딧을 수록했습니다.',
  },
  {
    id: 'realtime-action-battle',
    pillLabel: '9종 실시간 기술 아키타입',
    pillTone: 'gold',
    title: '360° 연속 무빙 · 발사체/직선 빔/바닥 장판 · 퍼펙트 회피 & 공중 스킬 맞대결',
    description:
      '정적인 턴제 주고받기에서 탈피해, 양측 포켓몬이 360°로 자유롭게 거리를 재고 카이팅·돌진하며 4기술 실시간 쿨타임으로 싸웁니다. 바닥 AoE 위험 장판 링과 빔 예고선을 보고 회피(2스택) 및 퍼펙트 회피(무적+쿨타임 단축)를 구사하고, 마주 날아온 투사체·빔은 공중에서 스킬 상쇄·압도로 격돌합니다.',
  },
  {
    id: 'probability-wild-symbol-spawns',
    pillLabel: '확률 기반 야생 심볼 젠',
    pillTone: 'gold',
    title: '돌발 인카운터 ZERO · 맵별 출현 확률에 맞춰 야생 포켓몬이 직접 서식·배회',
    description:
      '빈 풀숲에서 갑자기 포켓몬이 튀어나오는 기존 랜덤 인카운터를 완전 비활성화했습니다. 관동·성도 각 도로·숲·동굴·연안 수역의 실제 출현 확률표에 맞춰 야생 포켓몬이 풀숲 위로 또렷하게 출현해 서식지를 배회하며, AI 감독이 눈에 보이는 야생 포켓몬을 직접 추적·접근해 몬스터볼 배틀을 펼치고 포획·승리 시 10초 뒤 확률에 맞춰 새 야생 포켓몬이 리젠됩니다.',
  },
  {
    id: 'hybrid-battle-spectacle',
    pillLabel: '하이브리드 실전 배틀 연출',
    pillTone: 'gold',
    title: '필드 몬스터볼 투척 배틀 + 16개 체육관 경기장 18타입 픽셀아트 VFX',
    description:
      '야생 조우와 길거리·도로 트레이너전은 그 자리에서 트레이너가 몬스터볼을 던져 포켓몬을 꺼내 싸우고, 16개 체육관전은 전용 광폭 3D 경기장에서 시네마틱하게 펼쳐집니다. 18타입 전용 픽셀아트 기술 이펙트, 양측 포켓몬 돌진·피격 반동·기절 연출, 기술명 중계 컷인, 3D 플로팅 데미지/상성/급소 팝업, 트라우마 카메라 쉐이크 & 히트스톱까지 완비했습니다.',
  },
  {
    id: 'dedicated-16-gym-arenas',
    pillLabel: '16개 전용 광폭 경기장',
    pillTone: 'gold',
    title: '관동 8 · 성도 8 체육관 원작 고증 전용 3D 경기장 & 와이드 중계',
    description:
      '블루시티 실내 수영장·회색시티 채석장·검은먹시티 용암 용의 신전·인주시티 영혼 신사·도라지시티 천창 목조 코트 등 관동·성도 16개 체육관마다 전용 광폭 3D 경기장을 완비했습니다. 체육관 도전 시 전용 경기장으로 입장해 상단 중계 배너와 와이드 카메라로 자동 배틀을 관전하고, 종료 후 평점·MVP 정산 뒤 문 앞으로 복귀합니다.',
  },
  {
    id: 'pure-director-sim',
    pillLabel: 'NEW · 100% 순수 감독 시뮬레이션',
    pillTone: 'crimson',
    title: '4프레임 실제 보행 · 하단 감독 도크 · AI 자율 배틀 & 터치라인 지시',
    description:
      '수동 이동과 직접 기술 클릭을 전면 제거했습니다. 하단 감독 도크에서 목표(자동 리그·레벨업·낚시·풀숲·도감·체육관 지정)와 1×/2×/4× 배속을 지시하면 AI가 실제 4프레임 보행 애니메이션으로 건물 입구 문까지 걸어가 입장하고, 배틀 중에는 터치라인 외침(균형·화력집중·안전교체·포획우선)으로 전술만 조율합니다.',
  },
  {
    id: 'dynamic-gyms-hm-ai',
    pillLabel: 'NEW · 동적 배지 스케일링 & 비전머신 AI',
    pillTone: 'gold',
    title: '보유 배지 수 맞춤 16관장 스케일링 · 비전머신 요원 자율 낚시·풀숲 영입',
    description:
      '20개 어느 도시에서 출발해도 말이 되도록 보유 지역 배지 수(0~7+)에 맞춰 16관장의 포켓몬 수(2~6마리)·레벨대(Lv.11~53)·진화 단계가 동적 스케일링됩니다. 파도타기·공중날기·풀베기·괴력·폭포오르기는 실제 구사 가능한 포켓몬이 파티에 있어야 작동하며, 없으면 AI가 자동으로 물가 낚시나 풀숲 탐색으로 영입합니다.',
  },
  {
    id: 'move-loadout-mvp-scout',
    pillLabel: 'NEW · 4기술 배치 · 1클릭 선발 · MVP',
    pillTone: 'crimson',
    title: '레벨 맞춤 무료 4기술 배치실 · 1클릭 체육관 맞춤 선발 · 경기 평점/MVP',
    description:
      '[P] 전술·스쿼드실의 [기술 4칸] 탭에서 현재 레벨 이하 습득 가능 기술을 무료 즉시 장착하면 AI가 다음 전투부터 바로 사용합니다. 또한 다음 체육관 예상 승률 분석과 1클릭 최적 선발 자동편성, 경기 종료 후 S/A/B 전술 등급·MVP(5.0~10.0) 결산 리포트 및 커리어 경기 일지까지 지원합니다.',
  },
  {
    id: 'all-22-city-npcs',
    pillLabel: '전 22도시 NPC & 건물 입구 정렬',
    pillTone: 'gold',
    title: '관동·성도 22도시 주민 NPC 110명+ & 102개 맵 290개 문 진입 정밀 검증',
    description:
      '태초마을 엄마·오박사부터 무지개·금빛 백화점 점원, 석영고원·은빛산 간호순까지 전 22도시 110명+ NPC와 고유 대사·선물·미용 서비스를 완비했고, 전 102개 맵 290개 건물 입구 문 좌표를 3D 건물 메시와 1:1 정렬해 실제 문으로 들어가야만 열리도록 엄격 검증했습니다.',
  },
  {
    id: 'legendary-events-11',
    pillLabel: '전설 · 환상 11종 이벤트',
    pillTone: 'gold',
    title: '관동 5종 · 성도 6종 전설 이벤트 & 전설 전용 배틀 BGM 6곡',
    description:
      '불탄 탑 삼전설 각성(라이코·앤테이·스이쿤), 방울탑 장로의 무지개빛날개(칠색조), 은빛날개(루기아), 강집의 GS볼(세레비), 무인발전소 썬더·쌍둥이섬 프리져·챔피언로드 파이어·하늘동굴 뮤츠·태초마을 뮤까지 전 11종 이벤트를 전용 배틀곡 6종과 [H] 전설 트래커로 완비했습니다.',
  },
  {
    id: 'free-career-26-origins',
    pillLabel: '26트레이너 · 하드코어 · 자동 업데이트',
    pillTone: 'crimson',
    title: '주인공 11명 + 클래스 15종 · 단일타입 하드코어/너즐록 · 자동 업데이트 확인',
    description:
      '레드·그린·리프·심향·금선·크리스·실버 등 26명 트레이너와 벌레 단일·물 단일·격투 단일 등 클래스 하드코어 룰, 너즐록, 커스텀 이름(웹 한글 IME 지원), 251종 도감·육성실(IV/EV·특훈·TM)에 더해 macOS·Windows·WebGL 자동 업데이트 확인 기능까지 기본 탑재했습니다.',
  },
  {
    id: 'world-102-scenes',
    pillLabel: '102개 3D 월드 · 사운드 65곡',
    pillTone: 'default',
    title: '관동 40 · 성도 38 · 실내 8 · 체육관 경기장 16 완결',
    description:
      '총 102개 3D 씬, 사운드트랙 65곡·251종 포켓몬 울음소리·16종 체육관 뱃지, 포켓몬 몬스터볼 엠블럼 아이콘, 고해상도(Retina) 자동 메뉴 확대 및 3중 세이브 보호(LocalStorage + IndexedDB + .json 백업)를 완비했습니다.',
  },
];

export const PORTAL_EDITIONS: PortalEdition[] = [
  {
    id: 'web-play',
    platformKey: 'web',
    platformLabel: 'Web Play',
    badge: 'INSTANT BROWSER',
    title: '웹에서 바로 플레이 (PC · 모바일 반응형)',
    version: 'v2.7.0',
    sizeText: '브라우저 즉시 실행',
    summary:
      '별도 설치 없이 PC와 스마트폰 브라우저에서 바로 감독 커리어를 즐길 수 있는 웹 버전입니다. 배지 연동 마트·프리미어볼 보너스, 강집 규토리 볼 공방 7종, 이로치 야생/붉은 갸라도스 황금 연출, 16인 포켓몬 리그 시즌 경영, 페이커급 실시간 자율 AI & 광선 맞대결, 3중 영구 저장을 모두 지원합니다.',
    image: './media/shot_29_shiny_wild_apricorn_battle.jpg',
    actionLabel: '▶ 웹에서 바로 플레이',
    actionHref: './play/',
    external: false,
    requirement: 'PC · iOS · Android 브라우저',
  },
  {
    id: 'windows-exe',
    platformKey: 'windows',
    platformLabel: 'Windows EXE',
    badge: 'WINDOWS 64-BIT',
    title: 'Windows 원클릭 설치파일 (.exe)',
    version: 'v2.7.0',
    sizeText: '119 MB',
    summary:
      '압축 해제 없이 실행해 바로 설치·플레이하는 Windows x64 설치파일(Setup.exe)입니다. 배지 연동 마트·강집 규토리 볼 공방·이로치 야생·16인 리그 경영실·사운드트랙 65곡·107개 3D 씬·18타입 실전 배틀 VFX 및 자동 업데이트 확인 기능이 완전 내장되어 있습니다.',
    image: './media/shot_27_pokemart_tiered_premier.jpg',
    actionLabel: '설치파일 (.exe) 받기',
    actionHref: PORTAL_META.winExeUrl,
    downloadFilename: PORTAL_META.winExeFilename,
    external: false,
    requirement: 'Windows 10 / 11 (x64)',
  },
  {
    id: 'macos-dmg',
    platformKey: 'macos',
    platformLabel: 'macOS DMG',
    badge: 'MACOS APPLE SILICON',
    title: 'macOS 설치용 패키지 (.dmg)',
    version: 'v2.7.0',
    sizeText: '179 MB',
    summary:
      'Unity 6 Metal 네이티브 앱번들(PokemonTrainerSimulator.app)과 응용 프로그램 링크가 담긴 macOS 디스크 이미지입니다. 강집 규토리 볼 공방 7종, 배지 연동 백화점·프리미어볼, 이로치 붉은 갸라도스 실시간 배틀, 16인 리그 경영실 및 107개 전 3D 씬을 가장 쾌적하게 즐깁니다.',
    image: './media/shot_28_kurt_apricorn_workshop.jpg',
    actionLabel: 'DMG 받기',
    actionHref: PORTAL_META.dmgDirectUrl,
    downloadFilename: PORTAL_META.dmgFilename,
    external: false,
    requirement: 'macOS 12+ (Apple Silicon)',
  },
];

export const PORTAL_PREVIEWS: PortalPreviewShot[] = [
  {
    id: 'v27-pokemart-tiered-premier',
    title: 'NEW · 배지 연동 프렌들리숍 · 백화점 특선 특수볼 & 프리미어볼 10+1 보너스',
    caption:
      '무지개백화점(배지 5개)에서 해금된 슈퍼볼·하이퍼볼·특수볼(퀵/네트/다이브/다크볼) 진열과 실시간 프리미어볼 진행 바, 몬스터볼 [×10 (+프리미어)] 원클릭 묶음 구매를 지원합니다.',
    image: './media/shot_27_pokemart_tiered_premier.jpg',
  },
  {
    id: 'v27-kurt-apricorn-workshop',
    title: 'NEW · 고동마을 강집의 규토리 볼 공방 — 7색 규토리 특제 볼 제작',
    caption:
      '야외 도로와 숲에서 채집한 7색 규토리를 강집 공방에서 스피드·루어·레벨·프렌드·러브러브·문·헤비볼 7종으로 무료 제작하고 일괄 제작까지 깔끔하게 관리합니다.',
    image: './media/shot_28_kurt_apricorn_workshop.jpg',
  },
  {
    id: 'v27-shiny-wild-apricorn-battle',
    title: 'NEW · 분노의호수 이로치 붉은 갸라도스 실시간 배틀 & ★ 이로치 황금 연출',
    caption:
      '상단 VS 헤더와 필드 머리 위 황금 ★ 이로치 배지, 붉은 갸라도스 스프라이트와 스마트 볼 AI(낚시 루어볼 4.0× 보정)가 어우러진 실시간 액션 배틀입니다.',
    image: './media/shot_29_shiny_wild_apricorn_battle.jpg',
  },
  {
    id: 'v26-league-standings',
    title: '[L] 16인 포켓몬 리그 시즌 순위표 · 연승/토너먼트 보상 & 한글 리그 속보',
    caption:
      '관동·성도 15명 라이벌 AI 트레이너와 시즌 승점·득실·최근 5전 전적을 겨루며 상위 8강 진출권을 놓고 경쟁합니다. 매주 AI-vs-AI 경기 결과가 한글 속보 피드로 살아 숨 쉽니다.',
    image: './media/shot_23_league_standings.jpg',
  },
  {
    id: 'v26-training-condition',
    title: 'NEW · 주간 특훈 5종 · 성격/컨디션/피로도 & 개체별 전투 스타일 5종',
    caption:
      '스피드·회피 / 화력·광선 / 근접·돌파 / 전술·친밀도 / 휴식 특훈으로 파티 숙련도와 피로도를 관리하고, 각 포켓몬에 균형·인파이터·카이터·회피반격·광선특화 전투 스타일을 부여해 실시간 배틀 능력치에 직결합니다.',
    image: './media/shot_24_training_condition.jpg',
  },
  {
    id: 'v26-scout-trade',
    title: 'NEW · 유망주 스카우트 시장 (3~5★ 잠재력·숨은 재능) & 라이벌 트레이드',
    caption:
      '매주 갱신되는 5명의 유망주 스카우트(숨은 재능 6종 포함)를 영입하거나, 라이벌 감독이 제안하는 전력 보강 트레이드를 PC 박스·파티 후보와 즉시 체결할 수 있습니다.',
    image: './media/shot_25_scout_trade.jpg',
  },
  {
    id: 'v26-championship-bracket',
    title: 'NEW · 상위 8강 챔피언십 토너먼트 브래킷 & 3D 경기장 직접 출전',
    caption:
      '정규 시즌을 통과하거나 4배지 와일드카드로 개막하는 8강→4강→결승 토너먼트 대진표! [▶ 3D 경기장 토너먼트 출전!]을 누르면 라이벌 감독과 실제 3D 스타디움에서 우승 트로피와 상금 ₽30,000을 걸고 격돌합니다.',
    image: './media/shot_26_championship_bracket.jpg',
  },
  {
    id: 'v25-beam-clash-showdown',
    title: '실시간 2.2초 광선 맞대결(힘겨루기) & 격투게임형 상단 VS 헤더',
    caption:
      '화산 경기장에서 리자몽(파괴광선)과 거북왕(하이드로펌프)의 광선이 정면 충돌해 중앙 백금 구체와 황금 맞대결! 힘겨루기가 벌어지고, 상단 VS 헤더·모멘텀 게이지·발밑 아군/적군 링이 생생하게 연동됩니다.',
    image: './media/shot_21_beam_clash.jpg',
  },
  {
    id: 'v25-credits-resonance',
    title: 'NEW · 타이틀 화면 크레딧 — 『포켓몬 레조넌스 (Boying)』 영감 출처 수록',
    caption:
      '실시간 액션 배틀 시스템의 깊은 영감이 된 『포켓몬 레조넌스 (개발자 Boying · reso.jhcloud.kr)』 및 원작 저작권 고지를 타이틀 크레딧 모달과 환경설정에 정중히 수록했습니다.',
    image: './media/shot_22_credits_resonance.jpg',
  },
  {
    id: 'v24-realtime-action-battle',
    title: 'NEW · 실시간 액션 배틀 — 직선 빔 · 바닥 AoE 장판 · 회피 & 4기술 쿨타임 HUD',
    caption:
      '블루시티 실내 수영장 경기장에서 아쿠스타의 파도타기 직선 빔과 바닥 번개 AoE 위험 장판이 동시에 전개되고, 피카츄가 실시간 회피(◆◇)로 맞서며 하단 4기술 쿨타임 게이지·머리 위 HP/시전바가 생동감 있게 작동합니다.',
    image: './media/shot_20_resonance_realtime.jpg',
  },
  {
    id: 'v23-wild-symbol-spawns',
    title: 'NEW · 맵별 출현 확률 기반 야생 포켓몬 심볼 스폰 & AI 자율 추적',
    caption:
      '관동 1번도로 풀숲 위로 구구(50%)·꼬렛(40%)·캐터피(10%)가 실제 확률표에 맞춰 직접 출현해 배회합니다. 돌발 랜덤 조우 없이 AI 감독이 눈에 보이는 야생 포켓몬을 발견하고 직접 걸어가 필드 몬스터볼 배틀을 개시합니다.',
    image: './media/shot_19_wild_spawns.jpg',
  },
  {
    id: 'v22-gym-stadium-battle',
    title: 'NEW · 16개 체육관 전용 광폭 3D 경기장 · 18타입 VFX & 기술 컷인 · 3D 데미지 팝업',
    caption:
      '회색시티 채석장 코트에서 레드·꼬부기와 웅이·꼬마돌이 몬스터볼 동시 투척으로 개전하고, [물] 꼬부기의 물대포! 컷인과 픽셀아트 물대포 링 VFX, -31 ★ 굉장했다! 3D 데미지 팝업이 생동감 있게 펼쳐집니다.',
    image: './media/shot_16_gym_stadium_battle.jpg',
  },
  {
    id: 'v22-field-pokeball-battle',
    title: 'NEW · 야생·길거리 트레이너 실시간 필드 몬스터볼 투척 배틀',
    caption:
      '맵 전환 없이 현재 필드 위에서 트레이너가 몬스터볼을 던져 포켓몬을 꺼내고, [전기] 피카츄의 스파크! 컷인과 전기 스파크 VFX, -44 ★ 굉장했다! 3D 팝업이 실시간으로 터집니다.',
    image: './media/shot_14_field_battle.jpg',
  },
  {
    id: 'v21-post-gym-mvp',
    title: 'NEW · 경기 종료 후 전술 등급(S/A/B) & MVP 평점 결산 리포트',
    caption:
      '체육관전이 끝나면 스코어·소요 턴·기절 수·획득 배지/상금과 함께 경기 MVP(5.0~10.0)와 출전 포켓몬별 활약 평점이 결산 카드로 표시되며 커리어 경기 일지에 영구 기록됩니다.',
    image: './media/shot_17_post_gym_mvp.jpg',
  },
  {
    id: 'v21-next-gym-lineup',
    title: 'NEW · [P] 다음 체육관 상성 분석 & 1클릭 최적 선발 자동편성',
    caption:
      '배지 스케일링이 적용된 다음 관장을 분석해 예상 승률 게이지를 표시하고, [★ 다음 체육관 맞춤 선발 편성] 클릭 한 번으로 PC 박스 카운터 포켓몬까지 즉시 승격·재배치합니다.',
    image: './media/shot_18_next_gym_lineup.jpg',
  },
  {
    id: 'v20-director-dock',
    title: 'NEW · 100% 자율 감독 도크 & 오버월드 4프레임 실제 보행',
    caption:
      '팔·다리가 실제로 교대하는 4프레임 보행 애니메이션과 하단 감독 커맨드 도크(자동 리그·레벨업·낚시/파도타기·풀숲/공중날기·도감 포획·체육관 지정 · 1×/2×/4× 배속) 화면입니다.',
    image: './media/shot_13_director_dock.jpg',
  },
  {
    id: 'v20-move-loadout',
    title: 'NEW · [P] 레벨 맞춤 무료 4기술 배치실 (AI 다음 배틀 즉시 반영)',
    caption:
      '현재 레벨 이하로 습득 가능한 기술 목록을 한눈에 보고 클릭 한 번으로 4칸 기술을 무료 교체하면, AI가 다음 전투부터 즉시 해당 4기술로 싸웁니다.',
    image: './media/shot_15_move_loadout.jpg',
  },
  {
    id: 'arena-violet',
    title: '도라지시티 체육관(비상) 전용 광폭 목조 아트리움 경기장',
    caption:
      '개방형 하늘 창문과 다크 오크 바닥, 붉은 팔각 기둥과 민트 대형 배틀 매트를 갖춘 도라지시티 전용 광폭 경기장입니다.',
    image: './media/shot_arena_violet.jpg',
  },
  {
    id: 'arena-cerulean',
    title: '블루시티 체육관(이슬) 실내 수영장 해자 경기장',
    caption:
      '투명한 수로 해자와 다이빙 아치, 푸른 물결 타일로 원작 블루시티 체육관을 광폭 경기장으로 재현했습니다.',
    image: './media/shot_arena_cerulean.jpg',
  },
  {
    id: 'arena-blackthorn',
    title: '검은먹시티 체육관(이향) 용암 해자 & 흑요석 용의 신전 경기장',
    caption:
      '붉게 끓는 용암 해자와 황금 테두리 흑요석 코트, 용의 신전 도리이 아치를 갖춘 검은먹시티 최종 관문 경기장입니다.',
    image: './media/shot_arena_blackthorn.jpg',
  },
  {
    id: 'arena-ecruteak',
    title: '인주시티 체육관(유빈) 영혼 다리 & 푸른 화로 신사 경기장',
    caption:
      '심야 안개 속 푸른 영혼 화로와 암자색 신사 기둥이 어우러진 인주시티 고스트 타입 전용 경기장입니다.',
    image: './media/shot_arena_ecruteak.jpg',
  },
  {
    id: 'title-launcher',
    title: '몬스터볼 리그 엠블럼 & 26트레이너 통합 커리어 시작 화면',
    caption:
      '레드·그린·리프·심향·금선·크리스·실버·공명 등 주인공 11명과 트레이너 클래스 15종(하드코어 제한/너즐록)을 관동·성도 20도시 어디서나 251종 파트너와 조합해 출발합니다.',
    image: './media/shot_00_title.jpg',
  },
  {
    id: 'kanto-hof',
    title: '[H] 관동 8배지 타임라인 · 커리어 체육관 MVP 일지 · 전당등록',
    caption:
      '배지 획득 타임라인과 함께 모든 체육관전의 전술 등급·MVP 평점 기록을 누적 열람하고 원클릭으로 리포트를 다시 봅니다.',
    image: './media/shot_05_kanto_hof.jpg',
  },
  {
    id: 'options-ui',
    title: '[O] 환경 설정 · 버전 v2.7.0 자동 업데이트 확인 · 파도타기 6종',
    caption:
      '사운드·화면 크기·파도타기 탑승 6종·카메라·배틀 속도와 함께 macOS·Windows·WebGL 자동 업데이트 확인 기능을 제공합니다.',
    image: './media/shot_07_options.jpg',
  },
];

export const PORTAL_RELEASES: PortalRelease[] = [
  {
    version: 'v2.7.0',
    date: '2026. 12. 05.',
    isLatest: true,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 179 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: PORTAL_META.winExeUrl,
        filename: PORTAL_META.winExeFilename,
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: PORTAL_META.dmgDirectUrl,
        filename: PORTAL_META.dmgFilename,
      },
    ],
    highlights: [
      '엄격한 배지 연동 프렌들리숍 & 마트 경제 개편: 초반 몬스터볼 5개 시작 + 포켓몬센터 무료 볼 리필 전면 폐지, AI 감독이 실제 마을 마트(20개 지점)에 직접 걸어 들어가 구매하며, 배지 0/2/5개별 품목 해금·무지개/금빛 백화점 특선 특수볼(퀵/네트/다이브/다크볼)·몬스터볼 10개 구매마다 프리미어볼 +1 보너스 및 파산 시 자력 회생 루프 완비',
      '야외 7색 규토리 채집 & 고동마을 강집 규토리 볼 공방 신설: 관동·성도 야외 도로/숲에서 7색 규토리를 채집해 강집 공방 모달에서 스피드·루어·레벨·프렌드(포획 즉시 유대감 80+)·러브러브·문·헤비볼 7종 제작 및 세이브/로드 완벽 보존',
      '이로치 야생 포켓몬(1/128) & 분노의호수 붉은 갸라도스 + 스마트 볼 AI: 오버월드 황금 반짝임과 AI 최우선 추적·과다딜 자제 보호, 상단 ★ 이로치 VS 배지/황금 발밑 링, 상황별 최적 볼(루어볼 낚시 4×·퀵볼 개막·마스터볼 전설/이로치 전용) 자동 선택 & 7색 규토리 볼 전용 VFX 실장',
      '리그 연승/8강/우승 마일스톤 보상 수령([L] 배너 + 자동 지급) 및 핵심 버그 일괄 수정: 너즐록 전멸 시 은퇴 포켓몬 부활 방지 순서 교정, 마른 땅 낚시 차단, 실내 8강전 복귀·체육관 선택기·하드코어 파티 상한/트레이드 소프트락·파트너 제자리 보행/360° 문 진입 정밀 교정',
    ],
  },
  {
    version: 'v2.6.0',
    date: '2026. 12. 05.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 182 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.6.0/Pokemon-Trainer-Simulator-v2.6.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v2.6.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.6.0/Pokemon-Trainer-Simulator-v2.6.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v2.6.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '360° 부드러운 연속 이동 전면 개편: 오버월드 1칸 끊김 보행을 폐기하고 대각선 스트링풀링(0.32m 마진)·부드러운 가감속·보행 프레임 연속 유지·파트너 브레드크럼 연속 추종·통합 unscaledDeltaTime 카메라 스무딩·타깃 락 히스테리시스 적용',
      '실시간 배틀 물리 안정화: 속도 감쇠 스티어링·±0.45m 거리 데드밴드·4방향 히스테리시스로 대각선 방향 떨림과 진동 완전 제거',
      '16인 포켓몬 리그 시즌 경영실([L]) 신설: 15명 라이벌 AI 트레이너와 매주 순위·승점·득실 경쟁 및 한글 속보, 주간 특훈 5종, 12종 성격·5단계 컨디션/피로도·개체별 5종 전투 스타일(균형/인파이터/카이터/회피반격/광선특화)이 실제 실시간 배틀 능력치에 직결',
      '스카우트 유망주 시장(3~5★ 잠재력·숨은 재능 6종) · 라이벌 트레이드 제안 · 상위 8강→4강→결승 챔피언십 3D 스타디움 토너먼트(우승 트로피 + ₽30,000) · 원자적 JSON 세이브/로드 완전 보존',
    ],
  },
  {
    version: 'v2.5.0',
    date: '2026. 12. 05.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 179 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.5.0/Pokemon-Trainer-Simulator-v2.5.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v2.5.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.5.0/Pokemon-Trainer-Simulator-v2.5.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v2.5.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '페이커급 실시간 자율 AI 고도화: 약한 공격은 회피 스택을 아끼고 걸어서 옆으로 회피하며, 강공격·장판·빔에는 ★ 퍼펙트 회피 후 1초 이내 즉시 반격 콤보 연계, 공중날기/구멍파기/다이빙 착지 순간 카운터 대기, 광선 맞대결 정면 응전까지 AI가 스스로 수행',
      '실시간 2.2초 광선·근접 맞대결(힘겨루기) 구현: 마주 쏜 광선이 정면 충돌하면 쌍방 빔과 백금 충돌 구체가 밀고 밀리는 실시간 힘겨루기(상단 모멘텀 게이지 + 중앙 맞대결! 연출) 후 승자가 1.3× 돌파 피해로 폭발',
      '신규 3종 실시간 아키타입(부채꼴 파동·공중/지중 기습·연속 홀드 연사) + 격투게임형 상단 풀폭 VS 헤더(양측 초상화·파티 볼·분절 HP바·발동 기술 배너) 및 포켓몬 발밑 시안/크림슨 팀 링 도입',
      '『포켓몬 레조넌스 (Pokémon Resonance) — 개발자 Boying (reso.jhcloud.kr)』 영감 출처 크레딧을 타이틀 크레딧 모달·환경설정·웹 포털에 공식 수록',
    ],
  },
  {
    version: 'v2.4.0',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 180 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.4.0/Pokemon-Trainer-Simulator-v2.4.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v2.4.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.4.0/Pokemon-Trainer-Simulator-v2.4.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v2.4.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '실시간 액션 배틀 엔진(Real-Time Action Battle) 전면 개편: 정적인 턴제 주고받기 대신 양측 포켓몬이 360° 연속 무빙·거리 조절·카이팅·돌진하며 싸우는 순수 C# 결정론적 실시간 시뮬레이션 엔진 구축(필드 전장 + 16개 체육관 전용 광폭 경기장 전면 적용)',
      '6종 실시간 기술 아키타입 & 3D 텔레그래프 VFX: 근접 돌진·비행 발사체·직선 빔(예고선+에너지 빔)·바닥 AoE 장판(충전 위험 링+폭발 기둥)·자가 버프/회복·상태이상 파동을 18타입 픽셀아트 이펙트로 구현',
      '회피 2스택·퍼펙트 회피 & 공중 스킬 맞대결(상쇄/압도): 위험 발사체·장판을 감지해 잔상을 남기며 회피하며, 직전 회피 시 ★ 퍼펙트 회피!(무적+전 스킬 쿨타임 -1.2초 단축), 마주친 투사체·빔은 공중에서 ◆ 스킬 상쇄 / ★ 스킬 압도로 충돌',
      '실시간 배틀 HUD 신설: 움직이는 양측 포켓몬 머리 위 3D 실시간 HP·시전바·회피 스택(◆◆), 하단 4기술 실시간 쿨타임 게이지(READY/카운트다운/★ 시전 중), 교체 쿨타임 및 터치라인 전술(균형·화력집중·안전교체·포획우선·후퇴지시) 완벽 연동',
    ],
  },
  {
    version: 'v2.3.0',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 180 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.3.0/Pokemon-Trainer-Simulator-v2.3.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v2.3.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.3.0/Pokemon-Trainer-Simulator-v2.3.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v2.3.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '확률 기반 야생 포켓몬 심볼 스폰(젠) 전면 도입: 각 도로·숲·동굴·해상·연안 수역의 실제 출현 확률표(Encounters JSON)에 따라 야생 포켓몬이 풀숲·물 위에 직접 출현(육상 최대 16마리 + 연안 수역 4마리)하며 서식지 반경 3타일 내를 생동감 있게 배회',
      '돌발 랜덤 인카운터 완전 비활성화: 빈 풀숲·동굴·물 위를 걸을 때 갑자기 보이지 않던 야생 포켓몬이 튀어나오지 않도록 기본 설정 변경(심볼 인카운터 100%) 및 풀숲 위 시인성 오프셋 적용으로 구구·꼬렛 등 야생 개체가 또렷하게 보이도록 개선',
      'AI 감독 자율 심볼 추적 & 중복 스프라이트 제거: AI 감독이 눈에 보이는 야생 포켓몬(비전머신 요원·미포획 도감 우선)을 직접 발견해 걸어가 필드 몬스터볼 배틀을 개시하며, 전투 중 원 심볼은 숨김 처리 후 승리/포획 시 10초 뒤 확률 재젠',
    ],
  },
  {
    version: 'v2.2.1',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 186 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.1/Pokemon-Trainer-Simulator-v2.2.1-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v2.2.1-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.1/Pokemon-Trainer-Simulator-v2.2.1-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v2.2.1-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '오버월드 카메라 과도한 줌인 전면 해소: 기본 시야 거리를 17.0m에서 29.5m로 넓혀 캐릭터와 주변 마을·건물·NPC가 시원하게 한눈에 들어오도록 개선(실내는 23.0m 자동 조정) 및 [O] 환경설정 카메라 시야 3단계(가까이/표준/넓게) 추가',
      '상단 [관동]/[성도] 임의 전환 버튼 및 구버전 캠페인 UI 완전 제거: 현재 캐릭터가 서 있는 실제 지역·도시명(예: 관동 지방 · 태초마을)이 자동 표시되며, 배지·비전머신·소지금·목표가 실제 플레이 데이터와 100% 실시간 동기화되도록 통합',
      '전 맵 파트너 포켓몬 자동 동행 보강 및 타이틀 화면 시작 흐름 단순화',
    ],
  },
  {
    version: 'v2.2.0',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 188 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.0/Pokemon-Trainer-Simulator-v2.2.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v2.2.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.2.0/Pokemon-Trainer-Simulator-v2.2.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v2.2.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '하이브리드 실전 포켓몬 배틀 연출 대개편: 야생 조우 및 길거리·도로 트레이너전은 해당 맵 위에서 트레이너가 몬스터볼을 포물선으로 투척해 포켓몬을 꺼내 배틀하고, 16개 체육관전은 전용 광폭 3D 경기장에서 시네마틱 연출로 진행',
      '18타입 픽셀아트 전용 기술 VFX & 파티클 엔진 전면 교체: 구형(Sphere) 이펙트를 완전 제거하고 18타입별 멀티 파티클 연출(번개·물대포·화염·잎날·얼음결정·암석낙하·염동력 파동·할퀴기 등)과 상태이상(화상·마비·독·얼음·잠듦)·능력변화(▲/▼)·회복·포획 반짝임·교체 회수 빔 실장',
      '양측 포켓몬 풀 애니메이션 & 타격감 강화: 필드 배틀에서도 아군 포켓몬 돌진·도약·스쿼시/스트레치·피격 점멸·넉백 반동·기절 연출을 완벽 지원하고, 트라우마 기반 카메라 쉐이크(오버월드 0% 줌 불변 유지)와 체육관 급소/약점 임팩트 줌 펄스·안전 히트스톱 적용',
      '중계 컷인 & 3D 플로팅 데미지 팝업 신설: 기술 사용 시 타입 컬러 강조 중계 컷인 배너와 피격 지점 위 3D 투영 플로팅 데미지(-44)·약점(★ 굉장했다!)·급소(★ 급소!)·회복(+32)·능력변화 팝업을 상단 UI와 겹침 없이 선명하게 표시',
    ],
  },
  {
    version: 'v2.1.0',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 119 MB / DMG 179 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.1.0/Pokemon-Trainer-Simulator-v2.1.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v2.1.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v2.1.0/Pokemon-Trainer-Simulator-v2.1.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v2.1.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '관동·성도 16개 체육관 전용 광폭 3D 경기장 구축: 도라지시티(비상) 광폭 목조 경기장 1:1 실장 + 나머지 15개 체육관(블루 수영장·회색 채석장·검은먹 용암 신전·인주 영혼 신사 등) 원작 고증 전용 3D 경기장 16종 생성 및 입장·와이드 중계·문 앞 복귀 파이프라인 완결',
      '100% 순수 감독(디렉터) 시뮬레이션 전면 개편: 수동 WASD 이동·수동 배틀 클릭·가상 터치 패드 전면 제거, 4프레임 실제 보행 애니메이션 적용, 하단 감독 도크(목표 지시·1×/2×/4× 배속) 및 배틀 중 터치라인 전술 외침(균형·화력집중·안전교체·포획우선) 신설',
      '16개 체육관 배지 수 동적 스케일링 + 비전머신 포켓몬 요건 + 레벨 맞춤 4기술 배치실: 보유 배지 수(0~7+)에 맞춰 관장 포켓몬 2~6마리(Lv.11~53) 동적 조정, 파도타기·공중날기 등 비전머신 요원 미보유 시 AI 자율 낚시·풀숲 포획, [P] 기술 4칸 무료 교체 완비',
      '순수 감독 심화 기능 신설: 체육관전 상단 중계 배너, 경기 종료 후 전술 등급(S/A/B/C)·MVP 평점(5.0~10.0) 결산 카드 및 커리어 경기 일지, [P] 다음 체육관 예상 승률 스카우트 & 1클릭 최적 선발 자동편성 추가',
      '전 102개 맵 290개 건물 입구 문 진입 정밀 감사·교정(115/115 건물 문 3D 메시 정렬 + 실제 문 앞 진입 시에만 열리도록 엄격 가드) + 포켓몬 몬스터볼 리그 아이콘 전면 교체 + macOS·Windows·WebGL 자동 업데이트 확인기 탑재',
    ],
  },
  {
    version: 'v1.2.2',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 118 MB / DMG 179 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.2/Pokemon-Trainer-Simulator-v1.2.2-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v1.2.2-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.2/Pokemon-Trainer-Simulator-v1.2.2-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v1.2.2-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '웹(WebGL) 고해상도(Retina 2x/3x) 메뉴 자동 확대 스케일링 및 모바일 세로·가로 반응형 UI 전면 대응',
      '[O] 환경 설정 메뉴 크기(자동/크게/더 크게) 영구 저장 옵션 추가',
    ],
  },
  {
    version: 'v1.2.1',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 118 MB / DMG 179 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.1/Pokemon-Trainer-Simulator-v1.2.1-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v1.2.1-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.1/Pokemon-Trainer-Simulator-v1.2.1-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v1.2.1-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '관동 11개 도시 · 성도 11개 도시(전 22개 도시) NPC 완전 구현: 각 도시당 5명씩 총 110명의 신규 주민 NPC와 동행 포켓몬을 길막·시야 가림 없는 지점에 배치(태초마을 엄마·오박사·데이지, 상록 할아버지, 회색 박물관 화석연구원, 블루 자전거점 주인, 갈색 낚시 명인·애호가 회장, 무지개·금빛 백화점 점원·할머니 찻집, 노랑 에스퍼 아저씨·흉내쟁이, 석영고원·은빛산 간호순·보급 점원 등)',
      '도시별 특화 인터랙션 4종 정식 지원: 무료 파티 완치(엄마·찻집 할머니·담청 카페·석영고원/은빛산 간호순), 야외 상점 즉시 오픈(백화점·보급 점원), 친밀도 미용 케어(데이지·금빛 지하 미용사), 중복 없는 1회성 아이템 선물(하이퍼볼·만병통치약·자전거·이상한사탕 등, 세이브 영구 기록)',
      '기존 도시 NPC 27종 고유 한국어 대사 전원 보강: 단풍/유빈/수호/목탄 장인/사파리 가이드/자전거 사이클리스트/게임코너 단원 등 기존에 공용 대사를 쓰던 모든 도시 NPC에게 지역 맞춤 대사와 이모트 적용',
      '포털 홈페이지 및 인게임 표기 전면 정비: 불필요한 외부 명칭·문구를 정리하고 포켓몬 트레이너 시뮬레이터 고유의 깔끔한 안내 문구로 통일',
    ],
  },
  {
    version: 'v1.2.0',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 118 MB / DMG 176 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.0/Pokemon-Trainer-Simulator-v1.2.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v1.2.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.0/Pokemon-Trainer-Simulator-v1.2.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v1.2.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '관동 · 성도 전설 · 환상 포켓몬 11종 완전 이벤트 시스템 신설: 썬더(10번 도로 무인발전소)·칠색조(인주시티 방울탑 성역)·뮤츠(블루시티 하늘동굴 앞)·뮤(태초마을 남서 숲가)·라이코(37번 도로)·앤테이(38번 도로) 포함 전 11종 완전체 배치',
      '단계별 해금 & 키 아이템 스토리 이벤트 구현: 불탄 탑 유빈·수호 삼전설 각성, 고동마을 강집 [GS볼](세레비), 인주시티 방울탑 장로 [무지개빛날개](칠색조), 금빛 라디오타워 국장/담청 선원 [은빛날개](루기아), 실프컴퍼니 사장/8배지 [마스터볼 ×1] + 배지 자동 해금 이중 루트 지원',
      '전설 전용 배틀 OST 6곡 추가(총 65곡): 칠색조·루기아·라이코·앤테이·스이쿤·고대전설(삼새/뮤츠/뮤/세레비) 각각 전용 배틀곡 자동 재생',
      '전설 연출 · 보스 HUD · 영구 저장 완비: 조우 화면 플래시 + ★ LEGENDARY 배틀 보스 HUD + 포획 시 영구 소멸(격파/도망 시 재방문 재도전) + F5/F9 및 웹 3중 세이브 영구 보존',
      '[H] ★ 전설 이벤트 트래커 탭(키 아이템 칩 + 11종 현황 + 1클릭 공중날기) 및 [M] 관동·성도 타운맵 황금 ★ 전설 마커·지역 정보 카드 신설',
    ],
  },
  {
    version: 'v1.1.1',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 111 MB / DMG 166 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.1/Pokemon-Trainer-Simulator-v1.1.1-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v1.1.1-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.1/Pokemon-Trainer-Simulator-v1.1.1-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v1.1.1-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '타이틀 모드 분리 제거 — [새 커리어 | 이어하기] 단일 통합 UI로 개편: 스토리 출발과 자유 커리어의 경계를 없애고 한 화면에서 주인공·라이벌 11명 + 트레이너 클래스 15종(총 26종)과 관동·성도 20도시·전국 251종 파트너를 자유롭게 조합해 출발',
      '실시간 캐릭터·클래스 설명칸(Dossier Card) 신설: 캐릭터 선택 그리드 바로 아래에 선택된 트레이너의 픽셀 초상화, 조합된 트레이너명(예: 벌레잡이 소년 철수), 역할·하드코어 배지, 간단한 클래스 소개 문구, 초기 특전 및 하드코어 제한 룰을 한눈에 표시',
      '전용 [이어하기] 탭 신설: 저장된 슬롯 개수 배지 표시와 함께 각 슬롯의 저장된 트레이너 픽셀 초상화·이름·하드코어 태그·지역·배지·자금을 깔끔하게 열람',
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 111 MB / DMG 168 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.0/Pokemon-Trainer-Simulator-v1.1.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v1.1.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.1.0/Pokemon-Trainer-Simulator-v1.1.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v1.1.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '클래스별 하드코어 제한 룰 구현(ON/OFF 가능, 클래스 선택 시 기본 ON): 벌레잡이 소년(벌레 단일 22종), 낚시꾼(물 단일), 태권왕(격투 단일), 등산가(바위·땅), 반바지 꼬마(노말·비행), 미니치마(노말·전기·물·불꽃), 포켓몬 레인저(자연 5속성), 연구원(전기·에스퍼·강철·독+폴리곤), 로켓단원(악·독·고스트+나옹), 엘리트 트레이너·브리더(배틀 회복템 금지 + 주타입 중복 금지), 베테랑 트레이너(파티 4인 제한 + 배틀 회복템 금지)',
      '실전 게임플레이 4중 강제 적용: 파트너 선택 모달 자동 필터링, 야생 배틀 볼 투척 차단(볼 소모 없음), 배틀 중 회복템 차단, PC박스([B]/[P]) 파티 편입 차단',
      '선택형 너즐록(기절 시 영구 은퇴) 챌린지 토글 신설: 전투에서 쓰러진 동료는 PC 추모 박스로 이동하며 포켓몬센터·기력의조각 부활 불가',
      '트레이너 이름 직접 입력(전체 캐릭터 지원): 데스크톱 직접 입력 + 웹(WebGL) 전용 네이티브 한글 IME 입력 모달 + 랜덤 이름 추천 버튼(클래스 선택 시 "벌레잡이 소년 철수" 표기 자동 조합)',
      '상단 파트너 독 하드코어 뱃지·커스텀 이름 표시 및 F5/F9·웹 3중 세이브 완벽 영구 보존',
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026. 12. 04.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 111 MB / DMG 166 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.0.0/Pokemon-Trainer-Simulator-v1.0.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v1.0.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.0.0/Pokemon-Trainer-Simulator-v1.0.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v1.0.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      '자유 커리어(트레이너 오리진) 신설: 벌레잡이 소년·엘리트 트레이너(남/여)·반바지 꼬마·미니치마·포켓몬 레인저(남/여)·태권왕·낚시꾼·등산가·연구원·베테랑 트레이너·포켓몬 브리더·로켓단원(남/여) 15종 클래스로 관동·성도 20개 도시 아무 곳에서나 출발',
      '관동·성도·하나 주인공 & 라이벌 11명 완비: 레드·그린·리프(관동) · 심향·금선·크리스·실버(성도) · 공명·명희·투지·투희(하나) 한국어 명칭 반영',
      '전국도감 251종 자유 파트너 선택 모달: 클래스별 추천 6종 외 관동 #001~#151 · 성도 #152~#251 전 251종(지역·18타입 필터) 중 원하는 포켓몬 1마리와 클래식 Lv.8 / 도시 적정 레벨로 즉시 출발',
      '실제 4방향 도트 오버월드 외형 교체 + 클래스별 초기 특전(네트볼/하이퍼볼/다크볼/다이브볼/헤비볼 등) + 파트너 독 트레이너 아이덴티티 표시 및 F5/F9·웹 3중 세이브 완벽 영구 보존',
      '크로스 타깃 빌드 안정화(macOS/Windows/WebGL 명시적 타깃 전환) 및 다중 파트너 씬(상록시티 등) 인접 파트너 매칭 보정',
    ],
  },
  {
    version: 'v0.99.0',
    date: '2026. 12. 03.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 111 MB / DMG 167 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v0.99.0/Pokemon-Trainer-Simulator-v0.99.0-Setup-x64.exe',
        filename: 'Pokemon-Trainer-Simulator-v0.99.0-Setup-x64.exe',
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v0.99.0/Pokemon-Trainer-Simulator-v0.99.0-macOS-arm64.dmg',
        filename: 'Pokemon-Trainer-Simulator-v0.99.0-macOS-arm64.dmg',
      },
    ],
    highlights: [
      'Darkrabbit 웹 즉시 플레이(Unity WebGL) 정식 지원: <38MB 청크 스트리밍 로더, Pretendard 한글 폰트 완전 내장, 사운드트랙·251종 울음소리·효과음 Web Audio 스트리밍, LocalStorage + IndexedDB + .json 3중 세이브 보호',
      '관동·성도 16종 체육관 뱃지 아이콘 전 화면 적용 (상단 HUD · [H] 8배지 타임라인 · [B] 배지함 · [P] 다음 상대 스카우트, 미획득 슬롯 다크 슬레이트 실루엣 자동 표시)',
      '포켓몬 상세 프로필 & 개별 육성실 신설: 6능력치 실능/IV/EV 분포 바, 개별 노력치 특훈(+24 EV), Lv.50+ 은왕관/금왕관 대단한 특훈, 510 EV 리본, 돌/통신/보류 즉시 진화, 지닌 물건 8종, 기술 순서(위/아래)·떠올리기·기술머신(TM) 습득',
      '251종 전국 포켓몬 도감 & 실시간 야생 서식지 레이더([X]) 신설: 지역/포획/타입 필터, 종족값 정렬, 실 울음소리, 클릭형 진화 계통, 78개 지역 인카운터 테이블 기반 실시간 서식지 1클릭 공중날기 이동',
      '실전 3D 필드 배틀 기술 상성 프리뷰(4× 초특효 / 2× 굉장 / 0.5× 반감 / 0× 무효 + 자속) 및 [P] 포켓몬 리그 선발 라인업 보드 · 다음 주요 상대 스카우팅 스트립 완비',
      '전 86개 3D HD-2.5D 씬(관동 40 · 성도 38 · 실프컴퍼니/라디오타워/용의 굴/용의 사당 등 특수 실내 8) + 동굴/숲/수로 바닥 조우 & 필드 야생 포켓몬 25초 자동 리젠 완결',
    ],
  },
];

export const PORTAL_FAQS: PortalFaq[] = [
  {
    question: '웹 플레이(WebGL)는 설치 없이 바로 실행되나요? 세이브도 유지되나요?',
    answer:
      '네! 상단의 <strong>▶ 웹에서 바로 플레이</strong> 버튼을 누르면 크롬·엣지·사파리·파이어폭스에서 별도 설치 없이 바로 실행됩니다. <code>F5</code> 또는 메뉴에서 저장하면 즉시 <strong>LocalStorage + IndexedDB</strong>에 이중 영구 기록되며, 상단 바의 <strong>⬇ 세이브 백업(.json) / ⬆ 세이브 복원(.json)</strong>으로 파일을 보관하거나 다른 PC로 옮길 수 있습니다.',
  },
  {
    question: 'Windows에서 SmartScreen("Windows의 PC 보호") 경고가 뜹니다.',
    answer:
      '비상업 개인 팬게임이라 유료 코드 서명이 적용되지 않아 최초 실행 시 SmartScreen 창이 뜰 수 있습니다. 창 왼쪽의 <strong>추가 정보</strong> → <strong>실행</strong>을 누르면 관리자 권한 없이 설치되며, 완료 즉시 게임을 바로 실행할 수 있습니다.',
  },
  {
    question: 'macOS에서 "손상되었기 때문에 열 수 없습니다" 또는 확인되지 않은 개발자 경고가 뜹니다.',
    answer:
      '비상업 개인 팬게임 빌드이므로 Apple 공증(Notarization) 대신 애드혹 서명이 적용되어 있습니다. 응용 프로그램 폴더로 옮긴 뒤 아래 터미널 명령을 한 번 실행해 주세요: <code>xattr -cr "/Applications/PokemonTrainerSimulator.app"</code>',
  },
  {
    question: '직접 조작 없이 감독 모드로만 진행되나요? 어떻게 지휘하나요?',
    answer:
      '네! <code>v2.0+</code>부터는 100% 순수 감독 시뮬레이션으로 개편되었습니다. 하단 <strong>감독 커맨드 도크</strong>에서 목표(자동 리그·레벨업·낚시·풀숲·도감·체육관 지정)와 <code>1×/2×/4×</code> 배속을 고르고, <code>[P]</code> 전술·스쿼드실에서 <strong>4기술 배치</strong>와 <strong>1클릭 체육관 맞춤 선발</strong>을 지시하면 AI가 4프레임 보행으로 관동·성도 102개 3D 월드와 16개 전용 경기장에서 직접 싸웁니다.',
  },
  {
    question: '개체 상세 프로필과 251종 전국 도감은 어떻게 열 수 있나요?',
    answer:
      '<code>X</code> 키 또는 상단 바의 <strong>도감</strong>을 누르면 251종 전국 도감과 실시간 야생 서식지 레이더가 열립니다. 개체 상세 프로필(IV/EV·노력치 특훈·왕관 특훈·진화·기술 떠올리기/TM)은 <code>P</code>(전술·스쿼드) 또는 <code>B</code>(파티·가방) 화면에서 각 포켓몬 우측의 <strong>상세</strong> 버튼을 눌러 바로 열 수 있습니다.',
  },
  {
    question: '상업적 목적이나 수익 창출이 있는 프로젝트인가요?',
    answer:
      '아닙니다. 본 프로젝트는 포켓몬스터 1~2세대(관동·성도)와 HD-2.5D 전략 트레이너 시뮬레이션을 좋아하는 개인이 제작한 100% 비영리·비상업 팬메이드 게임입니다.',
  },
];
