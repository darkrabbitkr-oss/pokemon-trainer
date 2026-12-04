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
  heroHeadline: '관동에서 은빛산까지, 원하는 트레이너로 시작해 리그를 제패하다.',
  heroDescription:
    '레드·그린·리프·심향·금선·크리스·실버·공명·명희·투지·투희 11명의 주인공과 벌레잡이 소년·엘리트 트레이너·로켓단원 등 15종 트레이너 클래스(총 26명)로 관동·성도 20개 도시 어디서나 251종 파트너와 출발하세요. 전 22개 도시 NPC 완전 구현(110명+동행 포켓몬·무료 회복·야외 상점·선물·친밀도 미용), 전설·환상 11종 이벤트, 사운드트랙 65곡을 모두 담았습니다.',
  latestVersion: 'v1.2.2',
  webPlayUrl: './play/',
  winExeUrl:
    'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.2/Pokemon-Trainer-Simulator-v1.2.2-Setup-x64.exe',
  winExeFilename: 'Pokemon-Trainer-Simulator-v1.2.2-Setup-x64.exe',
  dmgDirectUrl:
    'https://github.com/darkrabbitkr-oss/pokemon-trainer/releases/download/v1.2.2/Pokemon-Trainer-Simulator-v1.2.2-macOS-arm64.dmg',
  dmgFilename: 'Pokemon-Trainer-Simulator-v1.2.2-macOS-arm64.dmg',
  gatekeeperCmd: 'xattr -cr "/Applications/PokemonTrainerSimulator.app"',
  legalNotice:
    '© Pokémon / Nintendo / Creatures Inc. / GAME FREAK inc.',
};

export const PORTAL_SYSTEMS: PortalSystemCard[] = [
  {
    id: 'all-22-city-npcs',
    pillLabel: 'NEW · 전 22도시 NPC 풀구현',
    pillTone: 'gold',
    title: '관동 11도시 · 성도 11도시 주민 NPC 110명+ & 도시별 특화 서비스',
    description:
      '태초마을 엄마·오박사·데이지부터 무지개·금빛 백화점 야외 점원, 갈색시티 낚시 명인·포켓몬 애호가 회장, 노랑시티 에스퍼 아저씨·흉내쟁이, 석영고원·은빛산 간호순·보급 점원까지 전 22개 도시마다 5명씩(총 110명 + 동행 포켓몬)과 기존 도시 NPC 27종의 고유 대사·무료 회복·상점·1회성 선물·친밀도 미용을 완비했습니다.',
  },
  {
    id: 'legendary-events-11',
    pillLabel: '전설 · 환상 11종 이벤트',
    pillTone: 'gold',
    title: '관동 5종 · 성도 6종 전설 이벤트 & 전설 전용 배틀 BGM 6곡',
    description:
      '불탄 탑 삼전설 각성(라이코·앤테이·스이쿤), 방울탑 장로의 무지개빛날개(칠색조), 은빛날개(루기아), 강집의 GS볼(세레비), 무인발전소 썬더·쌍둥이섬 프리져·챔피언로드 파이어·하늘동굴 뮤츠·태초마을 뮤까지 전 11종 이벤트를 전용 전설 배틀곡 6종과 [H] 전설 트래커·타운맵 ★ 마커로 완비했습니다.',
  },
  {
    id: 'free-career-26-origins',
    pillLabel: '하드코어 커리어 & 이름 설정',
    pillTone: 'crimson',
    title: '26트레이너 · 클래스별 하드코어 제한(벌레 단일 등) · 너즐록 · 직접 이름 지정',
    description:
      '트레이너 이름을 직접 짓고(웹 한글 IME 입력 지원), 벌레잡이 소년(벌레 단일)·낚시꾼(물 단일)·태권왕(격투 단일)·등산가(바위·땅)·엘리트(배틀 회복템/주타입 중복 금지)·베테랑(파티 4인 제한)·로켓단원(악·독·고스트) 등 클래스 전용 하드코어 룰과 너즐록(기절 영구 은퇴)에 도전하세요.',
  },
  {
    id: 'world-86-scenes',
    pillLabel: '86개 3D HD-2.5D 월드',
    pillTone: 'gold',
    title: '관동 40 · 성도 38 · 특수 실내 8종 완결',
    description:
      '태초마을·상록숲·달맞이산·석영고원부터 연두마을·인주시티·불탄 탑·소용돌이섬·은빛산 정상, 그리고 실프컴퍼니·금빛 라디오타워·용의 굴·용의 사당까지 전 86개 3D 필드를 45° HD-2.5D 시점과 파도타기 탑승체(라프라스 등 6종)로 자유롭게 탐험합니다.',
  },
  {
    id: 'league-tactics-roster',
    pillLabel: '전술 · 스카우트 · 자율 원정',
    pillTone: 'gold',
    title: '포켓몬 리그 선발 라인업 & 다음 상대 스카우팅',
    description:
      '선두 에이스(1번)·주력 교대(2–3번)·후발 예비(4–6번) 출전 순서를 클릭 한 번으로 교체하고, 다음 체육관 관장·사천왕·챔피언·은빛산 레드의 전문 타입과 현재 파티의 상성 유불리를 실시간으로 진단합니다. 자율 원정 관전(1x/2x/4x)과 직접 탐험을 자유롭게 오갑니다.',
  },
  {
    id: 'profile-training-room',
    pillLabel: '개별 육성실 · IV/EV · TM',
    pillTone: 'crimson',
    title: '6능력치 정밀 분석 · 노력치 특훈 · 기술 떠올리기/TM',
    description:
      '파티와 박스의 모든 포켓몬을 상세 프로필로 열어 6능력치 실능·개체값(IV)·노력치(EV 510)를 한눈에 확인합니다. 물리/특수 스위퍼·탱커 개별 노력치 특훈, Lv.50+ 은왕관/금왕관 대단한 특훈, 510 EV 리본, 진화의돌/통신 즉시 진화, 지닌 물건 8종, 기술 떠올리기 & 기술머신(TM)까지 완비했습니다.',
  },
  {
    id: 'pokedex-251-radar',
    pillLabel: '251종 전국 도감 · [X]',
    pillTone: 'gold',
    title: '관동·성도 251종 도감 & 실시간 야생 서식지 1클릭 이동',
    description:
      '관동 151종과 성도 100종 전원의 종족값·포획률·진화 계통·실제 울음소리를 열람하고, 78개 지역 인카운터 테이블을 실시간 파싱해 풀숲·동굴·수상 서식지와 출현 확률을 즉시 조회한 뒤 1클릭 공중날기로 바로 이동합니다.',
  },
  {
    id: 'live-3d-battle',
    pillLabel: '무줌인 3D 노상 배틀 · 사운드',
    pillTone: 'default',
    title: '실전 턴제 3D 필드 배틀 · 사운드트랙 65곡 · 16종 뱃지',
    description:
      '풀숲·동굴 바닥·수면 파도타기 조우와 필드 야생 포켓몬(25초 자동 리젠), 16관장·사천왕·챔피언·레드·고정 전설 배틀을 카메라 줌인 없는 3D 현장 배틀로 치릅니다. 4×/2×/0.5×/0× 기술 상성 배지, 사운드트랙 65곡·251종 울음소리·16종 체육관 뱃지와 3중 영구 저장을 완비했습니다.',
  },
];

export const PORTAL_EDITIONS: PortalEdition[] = [
  {
    id: 'web-play',
    platformKey: 'web',
    platformLabel: 'Web Play',
    badge: 'INSTANT BROWSER',
    title: '웹에서 바로 플레이 (PC · 모바일 터치 지원)',
    version: 'v1.2.2',
    sizeText: '브라우저 즉시 실행',
    summary:
      '별도 설치 없이 PC와 스마트폰 브라우저에서 바로 즐기는 웹 버전입니다. 고해상도(Retina) 자동 메뉴 확대·모바일 세로/가로 반응형 UI·온스크린 터치 패드(D-Pad·A/B·달리기), 전 22도시 NPC 풀구현, 전설 11종 이벤트, 사운드트랙 65곡, 3중 영구 저장을 모두 지원합니다.',
    image: './media/shot_11_legendary_events.jpg',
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
    version: 'v1.2.2',
    sizeText: '118 MB',
    summary:
      '압축을 풀 필요 없이 실행해 바로 설치·플레이하는 Windows x64 설치파일(Setup.exe)입니다. 한글 폰트(Pretendard)와 사운드트랙 65곡(전설 배틀 6곡 포함)이 완전 내장되어 있으며 바탕화면 바로가기를 자동 생성합니다.',
    image: './media/shot_12_legendary_hooh.jpg',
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
    version: 'v1.2.2',
    sizeText: '179 MB',
    summary:
      'Unity 6 Metal 네이티브 앱번들(PokemonTrainerSimulator.app)과 응용 프로그램 링크가 담긴 macOS용 디스크 이미지입니다. 사운드트랙 65곡과 86개 전 3D 씬, 전 22도시 NPC 월드를 가장 쾌적한 프레임으로 즐깁니다.',
    image: './media/shot_08_profile_training.jpg',
    actionLabel: 'DMG 받기',
    actionHref: PORTAL_META.dmgDirectUrl,
    downloadFilename: PORTAL_META.dmgFilename,
    external: false,
    requirement: 'macOS 12+ (Apple Silicon)',
  },
];

export const PORTAL_PREVIEWS: PortalPreviewShot[] = [
  {
    id: 'legendary-events-tracker',
    title: '[H] ★ 전설 · 환상 포켓몬 11종 이벤트 트래커 & 키 아이템 현황',
    caption:
      '관동 5종(프리져·썬더·파이어·뮤츠·뮤)과 성도 6종(라이코·앤테이·스이쿤·루기아·칠색조·세레비)의 해금 조건·키 아이템 보유 현황(불탄 탑 각성·GS볼·무지개빛날개·은빛날개·마스터볼)을 한눈에 보고 1클릭 공중날기로 즉시 출동합니다.',
    image: './media/shot_11_legendary_events.jpg',
  },
  {
    id: 'legendary-hooh-ecruteak',
    title: '인주시티 방울탑 성역 칠색조(#250) 강림 · 전용 전설 BGM',
    caption:
      '방울탑 장로에게 무지개빛날개를 받는 즉시 칠색조가 강림하며, 6곡의 전용 전설 배틀 OST·황금 플래시·★ LEGENDARY 보스 HUD와 함께 포획 시 영구 소멸 및 세이브 영구 기록이 적용됩니다.',
    image: './media/shot_12_legendary_hooh.jpg',
  },
  {
    id: 'title-launcher',
    title: '통합 캐릭터 선택 · 주인공·라이벌 11명 & 실시간 캐릭터 설명칸',
    caption:
      '모드 구분 없이 하나의 새 커리어 화면에서 레드·그린·리프·심향·금선·크리스·실버·공명·명희·투지·투희의 소개·초기 특전을 설명칸으로 바로 확인하고 관동·성도 20도시 어디서나 출발합니다.',
    image: './media/shot_00_title.jpg',
  },
  {
    id: 'free-career-title',
    title: '트레이너 클래스 15종 설명칸 · 하드코어 단일타입 · 커스텀 이름',
    caption:
      '벌레잡이 소년·엘리트 트레이너·반바지 꼬마·태권왕·낚시꾼·등산가·연구원·로켓단원 등 클래스 선택 시 고유 클래스 소개와 하드코어 제한 룰(벌레 단일 등)을 설명칸에서 즉시 확인하고 ON/OFF 전환합니다.',
    image: './media/shot_00b_free_career.jpg',
  },
  {
    id: 'bugcatcher-viridian',
    title: '실제 4방향 도트 외형 교체 · 벌레잡이 소년 × 스라크 상록시티 출발',
    caption:
      '선택한 트레이너 클래스의 실제 4방향 픽셀 스프라이트와 클래스 전용 특전(네트볼·다크볼·하이퍼볼 등)이 3D 월드·상단 HUD·세이브에 그대로 반영되며, 상록시티 주민 NPC들과 바로 대화할 수 있습니다.',
    image: './media/shot_10_bugcatcher_viridian.jpg',
  },
  {
    id: 'overworld-hud',
    title: 'HD-2.5D 3D 오버월드 · 전 22도시 NPC · 16종 뱃지 랙 · 파트너 동행',
    caption:
      '통합 상단 바와 16종 체육관 뱃지 랙, 관동·성도 전 22개 도시 주민 NPC와 동행 포켓몬, 1~2세대 파트너 팔로워 동행, 야생 풀숲/동굴/수면 파도타기 실시간 탐험 화면입니다.',
    image: './media/shot_01_overworld_hud.jpg',
  },
  {
    id: 'kanto-map',
    title: '[M] 관동 40거점 한국어 타운맵 & 1클릭 공중날기',
    caption:
      '태초마을부터 블루시티·노랑시티·홍련섬·석영고원까지 관동 전 40거점을 한국어 지명과 관장·야생 스카우팅·전설 ★ 마커, 1클릭 공중날기 이동과 함께 확인합니다.',
    image: './media/shot_02_kanto_map.jpg',
  },
  {
    id: 'johto-map',
    title: '[M] 성도 38거점 한국어 타운맵 & 은빛산',
    caption:
      '연두마을·금빛시티·인주시티·분노의 호수·검은먹시티·은빛산 정상까지 성도 전 38거점과 리니어모터카 관동↔성도 직통 이동을 지원합니다.',
    image: './media/shot_03_johto_map.jpg',
  },
  {
    id: 'tactics-squad',
    title: '[P] 포켓몬 리그 선발 라인업 보드 & 다음 상대 스카우트',
    caption:
      '포켓볼 엠블럼 전술 보드에서 선두·주력·예비 순서를 클릭 교체하고, 다음 체육관 관장/사천왕·챔피언/레드 대비 파티 상성 판정을 실시간 확인합니다.',
    image: './media/shot_04_tactics_squad.jpg',
  },
  {
    id: 'profile-training',
    title: '포켓몬 상세 프로필 & 개별 육성실 (IV/EV · 특훈 · TM)',
    caption:
      '6능력치 실능·IV·EV 분포 바, 개별 노력치 특훈, 은왕관/금왕관 대단한 특훈, 노력 리본, 진화의돌/통신 진화, 지닌 물건, 기술 떠올리기 & TM 습득을 한 화면에 담았습니다.',
    image: './media/shot_08_profile_training.jpg',
  },
  {
    id: 'pokedex-scout',
    title: '[X] 251종 전국 포켓몬 도감 & 실시간 야생 서식지 레이더',
    caption:
      '지역·포획·타입 필터와 종족값 정렬, 실제 울음소리 재생, 클릭형 진화 계통, 78개 인카운터 테이블 기반 실시간 야생 서식지 1클릭 공중날기를 제공합니다.',
    image: './media/shot_09_pokedex_scout.jpg',
  },
  {
    id: 'kanto-hof',
    title: '[H] 관동 8배지 타임라인 & 석영리그 전당등록 우승 스쿼드',
    caption:
      '웅이부터 상록 그린까지 8개 관동 뱃지 획득 일지와 사천왕·챔피언 격파 전당등록 우승 파티를 기록합니다.',
    image: './media/shot_05_kanto_hof.jpg',
  },
  {
    id: 'johto-mtsilver',
    title: '[H] 성도 8배지 타임라인 & 은빛산 정상 레드 격파 전설 기록',
    caption:
      '비상부터 검은먹 이향까지 성도 8뱃지와 최종 결전 은빛산 정상 레드 격파 스쿼드를 기록으로 남깁니다.',
    image: './media/shot_06_johto_mtsilver.jpg',
  },
  {
    id: 'options-ui',
    title: '[O] 환경 설정 · 파도타기 탑승 6종 · 사운드 · 카메라',
    caption:
      '사운드 ON/OFF 및 BGM·효과음·울음소리 볼륨, 라프라스·갸라도스·거북왕·장크로다일·만타인 등 파도타기 탑승체 6종, 시점·배틀 속도를 즉시 전환합니다.',
    image: './media/shot_07_options.jpg',
  },
];

export const PORTAL_RELEASES: PortalRelease[] = [
  {
    version: 'v1.2.2',
    date: '2026. 12. 04.',
    isLatest: true,
    platform: '웹(PC·모바일) · Windows .exe · macOS .dmg',
    sizeText: 'EXE 118 MB / DMG 179 MB',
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
      '웹(WebGL) 고해상도(Retina 2x/3x) 메뉴 축소 문제 완전 해결: 실제 캔버스 DPI 비율에 맞춰 전 화면 UI(타이틀·상단 바·배틀·도감·타운맵·전술·육성실·파티/가방·상점·대화창·설정)를 자동 확대 스케일링해 크고 선명한 메뉴 크기 구현',
      '모바일 세로·가로 반응형 UI 전면 대응: 스마트폰·태블릿·좁은 창에서 타이틀 카드 중앙 풀폭 배치, 2줄 상단 내비게이션(타운맵·전술·도감·전당·파티·설정 상시 노출), 1열 스택/탭 전환(도감·타운맵·전술·결산·프로필·파티/가방·배틀 커맨드 풀폭) 적용',
      '모바일 온스크린 터치 게임패드 신설: 좌하단 4방향 터치 D-Pad(꾹 누르기·슬라이드 연속 이동), 우하단 A(대화·조사)/B(메뉴)/파티·가방/달리기 토글 및 NPC 말풍선 터치 넘김 지원 + 모바일 브라우저 100dvh·안전 영역·터치 제스처 보호',
      '[O] 환경 설정에 [메뉴 크기(자동/크게/더 크게)] 및 [터치 패드(자동/항상 표시/숨김)] 옵션 추가(세이브 영구 저장)',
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
    question: '직접 걸어 다니는 RPG 모드와 자율 관전 모드의 차이는 무엇인가요?',
    answer:
      '둘 다 한 게임 안에서 실시간으로 오갈 수 있습니다! <code>WASD</code>로 직접 86개 3D 마을·도로·동굴·수로를 걸으며 22개 도시 주민 NPC 대화·야생 배틀·포획·체육관 도전·전설 이벤트를 즐길 수 있고, 상단 바의 <strong>관동 리그 진행 / 성도 여정 진행</strong>을 누르면 1x/2x/4x 배속으로 스쿼드의 자율 모험과 전당등록·은빛산 결전을 지휘·관전할 수 있습니다.',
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
