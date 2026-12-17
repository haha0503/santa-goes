// 화면 전체에 내리는 눈 생성
const snowLayer = document.getElementById("snowLayer");
const snowSymbols = ["❄", "❅", "❆", "•"];
for (let i = 0; i < 38; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = snowSymbols[i % snowSymbols.length];
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = 10 + Math.random() * 14 + "px";
  flake.style.animationDuration = 6 + Math.random() * 8 + "s";
  flake.style.animationDelay = -Math.random() * 10 + "s";
  snowLayer.appendChild(flake);
}

// 토스트 알림 헬퍼
const toastEl = document.getElementById("toast");
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

// 오늘의 캐롤 플레이어
const carols = [
  {
    title: "울면 안 돼 (Santa Claus Is Coming to Town)",
    lyrics: [
      "♪ 울면 안 돼~ 울면 안 돼~ 산타 할아버지는 우는 아이에겐 선물을 안 주신대 ♪",
      "♪ 오늘 밤에 다녀가신대~ 누가 착한 아이인지 누가 나쁜 아이인지 ♪",
      "♪ 오늘 밤에 찾아오신대~ 마스크 쓰고 깔끔하게 오신대! ♪"
    ]
  },
  {
    title: "징글벨 (Jingle Bells)",
    lyrics: [
      "♪ 흰 눈 사이로 썰매를 타고 달리는 기분 상쾌도 하다 ♪",
      "♪ 종이 울려서 장단 맞추니 흥겨워서 소리 높여 노래 부르자 ♪",
      "♪ 징글벨 징글벨 종소리 울려~ 우리 집에 진짜 산타가 온다네 ♪"
    ]
  },
  {
    title: "창밖을 보라",
    lyrics: [
      "♪ 창밖을 보라 흰 눈이 내린다~ 창밖을 보라 찬 겨울이 왔다 ♪",
      "♪ 썰매를 타는 어린애들아 발이 시려도 재미가 있다 ♪",
      "♪ 트리 설치도 다 해주고 가는 산타 출장샵 최고다~ ♪"
    ]
  }
];

let carolIdx = 0;
let lyricIdx = 0;
let isPlaying = false;
let lyricTimer = null;

const carolTitleEl = document.getElementById("carolTitle");
const carolLyricEl = document.getElementById("carolLyric");
const carolPlayBtn = document.getElementById("carolPlayBtn");
const carolNextBtn = document.getElementById("carolNextBtn");

function renderCarol() {
  carolTitleEl.textContent = carols[carolIdx].title;
  carolLyricEl.textContent = carols[carolIdx].lyrics[lyricIdx];
}

carolPlayBtn.addEventListener("click", () => {
  isPlaying = !isPlaying;
  carolPlayBtn.textContent = isPlaying ? "⏸ 일시정지" : "▶ 재생";
  if (isPlaying) {
    lyricTimer = setInterval(() => {
      lyricIdx = (lyricIdx + 1) % carols[carolIdx].lyrics.length;
      renderCarol();
    }, 3200);
  } else {
    clearInterval(lyricTimer);
  }
});

carolNextBtn.addEventListener("click", () => {
  carolIdx = (carolIdx + 1) % carols.length;
  lyricIdx = 0;
  renderCarol();
});

// 상품 데이터
const products = [
  {
    id: "santa-run",
    tag: "BEST 인기",
    name: "달려가는 기본 산타 출장",
    price: 89000,
    rating: "4.9 (후기 128)",
    img: "images/달려가는 산타.png",
    desc: "약속한 시간에 맞춰 산타가 직접 달려가 선물을 전달하고 기념사진까지 찍어드리는 베스트 코스입니다.",
    highlight: "※ 기본 구성: 산타 1명 방문(20분) + 선물 전달 + 포토타임",
    reviews: [
      {
        user: "dongsim_95",
        date: "2025.12.24",
        star: "★★★★★",
        opt: "추가옵션: 방역 산타(마스크 착용)",
        img: "images/선물 받은 남성.png",
        shortText: "진짜로 뛰어오시는 열정에 빵 터졌습니다ㅋㅋ 사진도 예쁘게 찍어주셨어요!",
        fullText: "솔직히 반신반의하면서 예약했는데, 약속 시간 5분 전에 골목에서부터 진짜로 뛰어오시더라구요ㅋㅋㅋ\n현관 앞에서 마스크 단단히 쓰신 채로 '호호호!' 하시는데 가족들 다 뒤집어졌습니다.\n선물도 정성스럽게 건네주시고 포토타임까지 여유롭게 챙겨주셔서 평생 잊지 못할 크리스마스였습니다!",
        managerReply: "소중한 후기 정말 감사합니다, dongsim_95님! 저희 산타가 추운 날씨에도 땀 흘리며 뛰어간 보람이 있네요^^ 올겨울도 감기 조심하시고 따뜻하고 행복한 연말 보내세요! 늘 건강하세요~ 🎄",
        authorReply: "헉 이렇게 정성스럽게 답글까지 달아주셔서 감사합니다!! 담당자님도 올겨울 감기 조심하시고 메리 크리스마스 되세요~~ 내년에 또 예약할게요!"
      },
      {
        user: "happy_mom",
        date: "2025.12.25",
        star: "★★★★★",
        opt: "추가옵션: 방역 산타, 산타 인형",
        img: "images/선물 받은 여성.png",
        shortText: "아이가 아직도 산타 할아버지 이야기만 해요. 추가 옵션으로 마스크 체크했는데 완벽!",
        fullText: "아이한테 특별한 추억 만들어 주고 싶어서 신청했습니다. 혹시 위생이 걱정돼서 방역 산타 옵션을 체크했는데, 현관 앞에서부터 손 소독하고 마스크까지 깔끔하게 착용해 주셔서 정말 안심됐어요.\n같이 추가한 레트로 산타 인형도 아이가 꼭 안고 자네요. 강추합니다!",
        managerReply: "happy_mom님, 예쁜 후기 남겨주셔서 진심으로 감사드립니다! 아이가 기뻐했다니 저희 산타 할아버지도 기분이 날아갈 것 같답니다. 올겨울 내내 온 가족이 따뜻하고 행복한 날들 보내시길 바랄게요!",
        authorReply: "덕분에 아이에게 잊지 못할 선물이 되었어요. 감사합니다, 담당자님도 따뜻한 겨울 보내세요! 😊"
      }
    ]
  },
  {
    id: "rudolph",
    tag: "안심 추천",
    name: "루돌프 동행 특별 코스",
    price: 129000,
    rating: "5.0 (후기 84)",
    img: "images/루돌프.png",
    altImg: "images/귀여운 루돌프.png",
    desc: "산타와 함께 루돌프가 방문하는 스페셜 코스! 사진이 정말 잘 나와서 홈파티 단골 코스입니다.",
    highlight: "루돌프라 놀라셨나요? 전혀 무섭지 않아요! 아래 버튼으로 귀여운 모습도 확인해 보세요.",
    reviews: [
      {
        user: "rudolph_luv",
        date: "2025.12.24",
        star: "★★★★★",
        opt: "추가옵션: 방역 산타",
        img: "images/행복한 남성.png",
        shortText: "처음엔 루돌프라길래 무서울까 봐 걱정했는데, 전혀 안 무섭고 너무 귀여워서 심쿵했습니다.",
        fullText: "상세 설명에 '루돌프라 놀라셨나요? 전혀 무섭지 않아요!'라고 적혀 있어서 설마 했는데, 진짜로 문 열고 들어오는 순간 너무 귀여워서 다들 환호성 질렀습니다ㅋㅋ\n산타랑 둘이서 호흡도 척척 맞고, 사진 찍을 때 포즈도 다양하게 잡아주셔서 인생샷 수십 장 건졌어요!",
        managerReply: "rudolph_luv님! 저희 루돌프를 예뻐해 주시고 멋진 후기까지 남겨주셔서 감사합니다! 올겨울 루돌프와 함께한 기분 좋은 기억처럼 따뜻하고 포근한 연말 보내시길 바랍니다! 🦌💗",
        authorReply: "루돌프님께도 꼭 고맙다고 전해주세요ㅎㅎ 담당자님도 메리 크리스마스, 행복한 겨울 보내세요!"
      },
      {
        user: "party_king",
        date: "2025.12.23",
        star: "★★★★★",
        opt: "추가옵션: 트리 설치 풀세트",
        img: "images/귀여운 루돌프.png",
        shortText: "친구들 모임에 불렀는데 루돌프가 분위기 다 살렸어요. 인생샷 건졌습니다!",
        fullText: "연말 친구들 홈파티에 서프라이즈로 불렀는데 반응 폭발했습니다. 트리 설치까지 같이 부탁드렸더니 루돌프가 전구도 같이 정리해 줘서 완전 감동이었어요. 돈이 하나도 안 아까운 구성입니다!",
        managerReply: "감사합니다, party_king님! 친구분들과의 소중한 자리에 함께할 수 있어 영광이었습니다. 추운 겨울 감기 조심하시고, 앞으로도 즐거운 일만 가득하시길 응원하겠습니다!",
        authorReply: "친절한 답글 감사합니다!! 친구들도 다들 너무 좋아했어요. 따뜻한 겨울 보내세요!"
      }
    ]
  },
  {
    id: "dance-santa",
    tag: "분위기 UP",
    name: "춤추는 흥부자 산타",
    price: 119000,
    rating: "4.9 (후기 63)",
    img: "images/춤추는 산타.png",
    desc: "캐롤에 맞춰 신나는 댄스 타임! 조용했던 집 안을 단숨에 콘서트장으로 만들어 드립니다.",
    highlight: "★ 캐롤 댄스 2곡 + 기념촬영 + 분위기 메이커 풀서비스!",
    reviews: [
      {
        user: "heung_santa",
        date: "2025.12.24",
        star: "★★★★★",
        opt: "추가옵션: 방역 산타",
        img: "images/춤추는 산타.png",
        shortText: "춤선이 예사롭지 않으십니다... 어른들이 아이보다 더 좋아했어요!",
        fullText: "집안 분위기가 조금 조용해서 고민하다가 춤추는 흥부자 산타 코스로 골랐는데, 신의 한 수였습니다.\n징글벨 틀자마자 문 앞부터 스텝 밟으며 들어오시는데 춤선이 보통이 아니십니다ㅋㅋ 부모님도 손뼉 치며 웃으시고 연말 최고의 추억을 만들었어요!",
        managerReply: "heung_santa님, 넘치는 칭찬과 감사 후기에 저희 산타가 오늘도 연습에 불타오르고 있습니다^^ 웃음 가득한 연말 되시길 바라며, 올겨울도 건강하고 따뜻하게 보내세요!",
        authorReply: "산타님 열정 진짜 리스펙합니다!! 담당자님도 올겨울 따스하게 보내세요 감사합니다!"
      }
    ]
  },
  {
    id: "tree-set",
    tag: "트리 설치",
    name: "산타의 트리 설치 풀패키지",
    price: 65000,
    rating: "4.8 (후기 51)",
    img: "images/트리 설치.png",
    desc: "귀찮은 트리 조립, 전구 감기, 오너먼트 장식까지! 산타가 방문해서 완벽하게 세팅해 드립니다.",
    highlight: "🎄 150cm 트리 본체 + 소품 풀세트 + 전문 설치 완료!",
    reviews: [
      {
        user: "lazy_xmas",
        date: "2025.12.18",
        star: "★★★★★",
        opt: "기본 구성: 트리 본체 + 소품 + 설치",
        img: "images/트리 설치.png",
        shortText: "매년 트리 꺼내기 귀찮아서 미뤘는데 전문가 손길은 역시 다르네요. 30분 만에 뚝딱!",
        fullText: "혼자 살다 보니 트리 하나 놓는 것도 일이고 전구 감다가 엉켜서 포기했었는데, 산타가 와서 30분 만에 백화점 퀄리티로 세팅해 주셨어요.\n남은 오너먼트도 예쁘게 정리해 주시고 가셔서 너무 만족스럽습니다. 거실 불 꺼놓고 트리만 켜두면 그 시절 감성 폭발해요!",
        managerReply: "lazy_xmas님, 예쁜 트리 사진이 눈앞에 그려지네요! 소중한 후기 진심으로 감사합니다. 반짝이는 트리와 함께 올겨울 포근하고 행복한 저녁 시간 보내세요! 🎄✨",
        authorReply: "덕분에 집에 들어올 때마다 기분이 좋아요! 답글 감사드리고 따뜻한 겨울 되세요!"
      }
    ]
  },
  {
    id: "santa-friend",
    tag: "VIP 프리미엄",
    name: "산타와 친구 더블 방문",
    price: 159000,
    rating: "5.0 (후기 39)",
    img: "images/산타와 친구.png",
    desc: "산타 혼자서 아쉽다면 친구와 함께! 풍성한 선물 전달과 유쾌한 상황극까지 가능한 VIP 코스입니다.",
    highlight: "🎁 공식 정품 인증 산타 출동 (사칭 산타에 주의하세요!)",
    reviews: [
      {
        user: "vip_guest",
        date: "2025.12.25",
        star: "★★★★★",
        opt: "추가옵션: 방역 산타, 트리 설치",
        img: "images/산타와 친구.png",
        shortText: "두 분 티키타카가 개그맨 수준이에요. 온 가족이 배 잡고 웃었습니다.",
        fullText: "가족들이 다 모이는 날이라 특별하게 더블 방문 코스로 예약했습니다. 두 분이서 준비해 오신 미니 상황극도 너무 재밌었고, 어르신들께도 싹싹하게 인사해 주셔서 집안 분위기가 정말 훈훈했어요. 내년 연말에도 고민 없이 재예약할게요!",
        managerReply: "vip_guest님! 온 가족이 웃음꽃 피우셨다는 말씀에 저희가 더 감사드립니다. 올겨울 내내 건강하시고, 가정에 행복과 온기가 가득하시길 기원하겠습니다! 늘 감사합니다!",
        authorReply: "마음 따뜻한 답글 정말 감사합니다! 운영팀 분들도 행복한 연말 보내세요~!"
      }
    ]
  },
  {
    id: "fake-check",
    tag: "정품 안내",
    name: "사칭 산타 방지 인증 안내",
    price: 0,
    rating: "안심 100%",
    img: "images/사칭하는 산타.png",
    desc: "비슷한 코스프레 업체에 속지 마세요! 저희 샵은 정품 인증 스티커와 투명한 예약 내역을 보증합니다.",
    highlight: "✔ 현관 앞에서 '산타가 간다!' 공식 카드와 마스크 착용 여부를 꼭 확인하세요.",
    reviews: [
      {
        user: "safe_check",
        date: "2025.12.20",
        star: "★★★★★",
        opt: "정품 인증 확인 완료",
        img: "images/사칭하는 산타.png",
        shortText: "이런 안내까지 따로 해주시니까 믿고 예약할 수 있었어요!",
        fullText: "연말이라 여기저기 비슷한 출장 업체가 많던데, 사칭 방지 안내와 공식 카드 확인법을 미리 알려주셔서 안심하고 예약했습니다. 세심한 배려가 느껴지는 곳이에요!",
        managerReply: "safe_check님, 믿고 이용해 주셔서 감사합니다! 앞으로도 안심하고 즐기실 수 있는 산타가 간다 출장샵이 되겠습니다. 따뜻하고 안전한 겨울 보내세요!",
        authorReply: "항상 신경 써주셔서 감사합니다! 좋은 겨울 보내세요~!"
      }
    ]
  }
];

const bestPhotoReviews = [
  {
    productName: "달려가는 기본 산타 출장",
    user: "minho99",
    date: "2025.12.24",
    star: "★★★★★",
    opt: "추가옵션: 방역 산타",
    img: "images/선물 받은 남성.png",
    shortText: "“선물 받는 순간 동심 복귀 완료! 완전 강추합니다.”",
    fullText: "어른이 되어서 산타에게 선물 받을 일이 뭐가 있을까 싶었는데, 막상 문을 열고 마주하니까 20년 전 어린 시절로 돌아간 기분이었어요.\n마스크까지 깔끔하게 쓰고 오셔서 안심됐고, 진심으로 축하해 주셔서 울컥했습니다. 올해 가장 잘한 소비였어요!",
    managerReply: "minho99님, 가슴 뭉클한 후기 정말 감사합니다! 어른들에게도 동심의 온기를 전하는 것이 저희의 작은 보람입니다. 올겨울 감기 조심하시고, 앞으로도 반짝이는 날들 보내세요! 🎁",
    authorReply: "정말 고맙습니다! 담당자님도 올겨울 따스하고 건강하게 보내세요!"
  },
  {
    productName: "산타의 트리 설치 풀패키지",
    user: "snow_girl",
    date: "2025.12.22",
    star: "★★★★★",
    opt: "추가옵션: 트리 설치 풀세트",
    img: "images/선물 받은 여성.png",
    shortText: "“트리도 예쁘게 달아주시고 감동 그 자체였어요ㅠㅠ”",
    fullText: "방이 좁아서 트리 설치를 고민했는데, 공간에 딱 맞게 아담하고 풍성하게 꾸며주셔서 너무 예뻤어요ㅠㅠ\n선물까지 예쁘게 세팅해 주시고 사진도 여러 장 찍어주셔서 정말 감사했습니다!",
    managerReply: "snow_girl님! 예쁜 후기 감사합니다^^ 방 안에 가득할 트리 불빛처럼 올겨울도 포근하고 행복한 일들만 가득하시길 바라겠습니다! 메리 크리스마스~!",
    authorReply: "친절하게 답글 달아주셔서 또 감동받았어요ㅠㅠ 감사합니다, 따뜻한 겨울 보내세요!"
  },
  {
    productName: "루돌프 동행 특별 코스",
    user: "rudolph_fan",
    date: "2025.12.24",
    star: "★★★★★",
    opt: "추가옵션: 방역 산타",
    img: "images/행복한 남성.png",
    shortText: "“루돌프가 전혀 안 무섭고 너무 귀여워서 웃음 터졌어요.”",
    fullText: "친구들과 같이 보냈는데 루돌프 등장하자마자 다들 빵 터졌습니다. 전혀 안 무섭고 너무 귀여워서 계속 사진 찍었어요. 분위기 살리는 데 최고입니다!",
    managerReply: "rudolph_fan님, 유쾌한 후기 감사합니다! 즐거운 웃음으로 가득한 크리스마스가 되셨길 바랍니다. 올겨울도 행복하고 따뜻하게 보내세요! 🦌",
    authorReply: "감사합니다!! 내년 크리스마스에도 또 불러야겠어요!"
  },
  {
    productName: "달려가는 기본 산타 출장",
    user: "xmas_love",
    date: "2025.12.25",
    star: "★★★★★",
    opt: "추가옵션: 방역 산타, 산타 인형",
    img: "images/행복한 여성.png",
    shortText: "“마스크까지 챙겨 오셔서 안심하고 즐겼습니다!”",
    fullText: "겨울철이라 위생이 제일 신경 쓰였는데, 예약할 때 방역 산타 옵션을 선택하니 처음부터 끝까지 마스크를 잘 쓰고 계셔서 너무 안심됐어요. 마스크 쓴 채로 활짝 웃어주시는데 마음이 놓였습니다!",
    managerReply: "xmas_love님, 소중한 후기 감사드립니다! 고객님의 건강과 안전이 언제나 1순위입니다. 올겨울 내내 건강하시고, 따뜻한 연말 보내세요! 💗",
    authorReply: "세심한 응대 정말 고맙습니다! 담당자님도 메리 크리스마스 되세요!"
  }
];

const formatWon = (num) => num.toLocaleString("ko-KR") + "원";
const applyDiscountRate = (num) => (discountApplied ? Math.round(num * 0.8) : num);

let selectedProduct = products[0];
let altToggle = false;
let cart = [];
let discountApplied = false;

const productGrid = document.getElementById("productGrid");
const detailSection = document.getElementById("detailSection");
const detailTitle = document.getElementById("detailTitle");
const detailImg = document.getElementById("detailImg");
const detailExtraControls = document.getElementById("detailExtraControls");
const detailTag = document.getElementById("detailTag");
const detailName = document.getElementById("detailName");
const detailPrice = document.getElementById("detailPrice");
const detailDesc = document.getElementById("detailDesc");
const detailHighlight = document.getElementById("detailHighlight");
const optMask = document.getElementById("optMask");
const optTree = document.getElementById("optTree");
const optDoll = document.getElementById("optDoll");
const totalPriceEl = document.getElementById("totalPrice");
const reviewBoxTitle = document.getElementById("reviewBoxTitle");
const productReviewList = document.getElementById("productReviewList");
const bestPhotoReviewGrid = document.getElementById("bestPhotoReviewGrid");

function getCurrentOptionsAndPrice() {
  const opts = [];
  let extra = 0;
  if (optMask.checked) opts.push("방역 산타");
  if (optTree.checked && selectedProduct.id !== "tree-set") {
    opts.push("트리 설치");
    extra += 65000;
  } else if (selectedProduct.id === "tree-set") {
    opts.push("트리 설치 포함");
  }
  if (optDoll.checked) {
    opts.push("산타 인형");
    extra += 29000;
  }
  return {
    optsText: opts.length ? opts.join(", ") : "추가 옵션 없음",
    unitPrice: selectedProduct.price + extra
  };
}

function updateTotal() {
  const basePrice = getCurrentOptionsAndPrice().unitPrice;
  const finalPrice = applyDiscountRate(basePrice);
  totalPriceEl.textContent = discountApplied
    ? `${formatWon(finalPrice)} (20% 할인 적용!)`
    : formatWon(basePrice);
}

function renderProducts() {
  productGrid.innerHTML = "";
  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card" + (p.id === selectedProduct.id ? " active" : "");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <span class="p-tag">${p.tag}</span>
      <div class="p-name">${p.name}</div>
      <div class="p-price">${p.price === 0 ? "무료 안내" : formatWon(p.price)}</div>
      <div class="p-rating">★ ${p.rating}</div>
    `;
    card.addEventListener("click", () => {
      selectedProduct = p;
      altToggle = false;
      renderProducts();
      renderDetail();
      detailSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    productGrid.appendChild(card);
  });
}

const reviewModal = document.getElementById("reviewModal");
function openReviewModal(review, productName) {
  document.getElementById("rmProductTitle").textContent = `후기 상세 보기 · ${productName}`;
  document.getElementById("rmImg").src = review.img;
  document.getElementById("rmStars").textContent = review.star;
  document.getElementById("rmUser").textContent = review.user;
  document.getElementById("rmDate").textContent = review.date;
  document.getElementById("rmOpt").textContent = review.opt;
  document.getElementById("rmFullText").textContent = review.fullText;
  document.getElementById("rmManagerReply").textContent = review.managerReply;
  document.getElementById("rmAuthorReplyBadge").textContent = `↳ 작성자 재답글 (${review.user})`;
  document.getElementById("rmAuthorReply").textContent = review.authorReply;
  reviewModal.hidden = false;
}

document.getElementById("closeReviewBtn").addEventListener("click", () => {
  reviewModal.hidden = true;
});
document.getElementById("closeReviewBottomBtn").addEventListener("click", () => {
  reviewModal.hidden = true;
});

function renderDetail() {
  detailTitle.textContent = `▣ 상품 상세 소개 - ${selectedProduct.name}`;
  detailImg.src = selectedProduct.img;
  detailImg.alt = selectedProduct.name;
  detailTag.textContent = selectedProduct.tag;
  detailName.textContent = selectedProduct.name;
  detailPrice.textContent = selectedProduct.price === 0 ? "무료 안내" : formatWon(selectedProduct.price);
  detailDesc.textContent = selectedProduct.desc;
  detailHighlight.textContent = selectedProduct.highlight;

  detailExtraControls.innerHTML = "";
  if (selectedProduct.id === "rudolph") {
    const btn = document.createElement("button");
    btn.className = "retro-btn green";
    btn.textContent = "귀여운 루돌프 모습 보기";
    btn.addEventListener("click", () => {
      altToggle = !altToggle;
      detailImg.src = altToggle ? selectedProduct.altImg : selectedProduct.img;
      btn.textContent = altToggle ? "기본 루돌프 보기" : "귀여운 루돌프 모습 보기";
    });
    detailExtraControls.appendChild(btn);
  }

  reviewBoxTitle.textContent = `▣ [${selectedProduct.name}] 생생 후기 (${selectedProduct.reviews.length})`;
  productReviewList.innerHTML = "";
  selectedProduct.reviews.forEach((r) => {
    const div = document.createElement("div");
    div.className = "review-item";
    div.innerHTML = `
      <div class="review-meta">
        <span><strong>${r.user}</strong> · <span style="color:#e67e22;">${r.star}</span></span>
        <span>${r.date}</span>
      </div>
      <div class="review-preview-text">
        <span>${r.shortText}</span>
        <span class="review-detail-btn">상세 보기 + 답글</span>
      </div>
    `;
    div.addEventListener("click", () => openReviewModal(r, selectedProduct.name));
    productReviewList.appendChild(div);
  });

  optTree.disabled = selectedProduct.id === "tree-set";
  if (selectedProduct.id === "tree-set") {
    optTree.checked = true;
  }
  updateTotal();
}

function renderBestPhotoReviews() {
  bestPhotoReviewGrid.innerHTML = "";
  bestPhotoReviews.forEach((r) => {
    const card = document.createElement("div");
    card.className = "story-card clickable";
    card.innerHTML = `
      <img src="${r.img}" alt="${r.user} 후기" />
      <div class="stars">${r.star}</div>
      <p>${r.shortText}</p>
      <div class="author">- ${r.user}</div>
      <span class="read-more-tag">클릭해서 전체 글 & 답글 보기</span>
    `;
    card.addEventListener("click", () => openReviewModal(r, r.productName));
    bestPhotoReviewGrid.appendChild(card);
  });
}

// 장바구니 로직
const cartModal = document.getElementById("cartModal");
const cartItemsWrap = document.getElementById("cartItemsWrap");
const cartTotalPriceEl = document.getElementById("cartTotalPrice");
const cartCountTop = document.getElementById("cartCountTop");
const cartCountFloat = document.getElementById("cartCountFloat");

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountTop.textContent = totalQty;
  cartCountFloat.textContent = totalQty;
}

function renderCart() {
  cartItemsWrap.innerHTML = "";
  if (cart.length === 0) {
    cartItemsWrap.innerHTML = `<div class="cart-empty">장바구니가 비어 있습니다. 마음에 드는 코스를 담아보세요!</div>`;
    cartTotalPriceEl.textContent = "0원";
    return;
  }
  let sum = 0;
  cart.forEach((item, idx) => {
    const linePrice = applyDiscountRate(item.unitPrice * item.qty);
    sum += item.unitPrice * item.qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-opts">${item.optsText}</div>
        <div class="cart-item-price">${formatWon(linePrice)}</div>
      </div>
      <div class="cart-qty-ctrl">
        <button type="button" data-action="minus" data-idx="${idx}">-</button>
        <span>${item.qty}</span>
        <button type="button" data-action="plus" data-idx="${idx}">+</button>
      </div>
      <button type="button" class="cart-del-btn" data-action="del" data-idx="${idx}">삭제</button>
    `;
    cartItemsWrap.appendChild(row);
  });

  const finalSum = applyDiscountRate(sum);
  cartTotalPriceEl.textContent = discountApplied
    ? `${formatWon(finalSum)} (20% 할인!)`
    : formatWon(sum);

  cartItemsWrap.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      const act = btn.dataset.action;
      if (act === "plus") cart[idx].qty += 1;
      if (act === "minus") cart[idx].qty = Math.max(1, cart[idx].qty - 1);
      if (act === "del") cart.splice(idx, 1);
      updateCartBadge();
      renderCart();
    });
  });
}

document.getElementById("addCartBtn").addEventListener("click", () => {
  const { optsText, unitPrice } = getCurrentOptionsAndPrice();
  const key = `${selectedProduct.id}|${optsText}`;
  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      name: selectedProduct.name,
      img: selectedProduct.img,
      optsText,
      unitPrice,
      qty: 1
    });
  }
  updateCartBadge();
  showToast(`🛒 [${selectedProduct.name}] 장바구니에 담았습니다!`);
});

function openCartModal() {
  renderCart();
  cartModal.hidden = false;
}

document.getElementById("openCartTopBtn").addEventListener("click", openCartModal);
document.getElementById("openCartFloatBtn").addEventListener("click", openCartModal);
document.getElementById("closeCartBtn").addEventListener("click", () => {
  cartModal.hidden = true;
});
document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  updateCartBadge();
  renderCart();
});
document.getElementById("checkoutCartBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("장바구니가 비어 있어요!");
    return;
  }
  const summary = cart.map((i) => `${i.name} x${i.qty}`).join(", ");
  const total = cartTotalPriceEl.textContent;
  cartModal.hidden = true;
  document.getElementById("modalSummary").textContent = `[장바구니 예약 완료] ${summary} / 총 예상 금액 ${total} 예약이 접수되었습니다!`;
  document.getElementById("reserveModal").hidden = false;
  cart = [];
  updateCartBadge();
});

optMask.addEventListener("change", updateTotal);
optTree.addEventListener("change", updateTotal);
optDoll.addEventListener("change", updateTotal);

document.getElementById("scrollListBtn").addEventListener("click", () => {
  productGrid.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("goTopBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 바로 예약 모달
const reserveModal = document.getElementById("reserveModal");
const modalSummary = document.getElementById("modalSummary");
document.getElementById("reserveBtn").addEventListener("click", () => {
  const { optsText, unitPrice } = getCurrentOptionsAndPrice();
  const finalPrice = applyDiscountRate(unitPrice);
  const discTag = discountApplied ? " / 20% 할인 적용" : "";
  modalSummary.textContent = `[${selectedProduct.name}] (${optsText}) - 예상 금액 ${formatWon(finalPrice)}${discTag} 예약이 접수되었습니다!`;
  reserveModal.hidden = false;
});
document.getElementById("closeModalBtn").addEventListener("click", () => {
  reserveModal.hidden = true;
});

[cartModal, reviewModal, reserveModal].forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m) m.hidden = true;
  });
});

// 마스크 쓴 산타 1 <-> 2 전환 + 하트 뿜뿜
const maskScenes = [
  {
    img: "images/마스크 쓴 산타1.png",
    speaker: "산타 할아버지 (마스크 착용 1컷)",
    text: "“호호호! 혹시 병을 옮길까 봐 걱정되시나요? 저 산타는 이미 마스크 단단히 쓰고 있답니다!”"
  },
  {
    img: "images/마스크 쓴 산타2.png",
    speaker: "산타 할아버지 (마스크 쓴 채로 활짝 웃음!)",
    text: "“마스크 쓰고도 활짝 웃는 중이에요! 안심하고 크리스마스 선물 받으세요~ 💗”"
  }
];

let maskIndex = 0;
let typingTimer = null;

const maskCard = document.getElementById("maskCard");
const maskSantaImg = document.getElementById("maskSantaImg");
const maskSpeaker = document.getElementById("maskSpeaker");
const maskDialogue = document.getElementById("maskDialogue");
const heartLayer = document.getElementById("heartLayer");

function typeDialogue(text) {
  clearInterval(typingTimer);
  maskDialogue.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    maskDialogue.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(typingTimer);
  }, 25);
}

function burstHearts() {
  const hearts = ["💗", "💖", "💕", "❤️", "✨"];
  for (let i = 0; i < 8; i++) {
    const h = document.createElement("span");
    h.className = "floating-heart";
    h.textContent = hearts[i % hearts.length];
    h.style.left = 35 + Math.random() * 35 + "%";
    h.style.top = 35 + Math.random() * 30 + "%";
    const dx = (Math.random() - 0.5) * 140;
    const dy = -50 - Math.random() * 90;
    h.style.setProperty("--dx", `${dx}px`);
    h.style.setProperty("--dy", `${dy}px`);
    heartLayer.appendChild(h);
    setTimeout(() => h.remove(), 1000);
  }
}

function showMaskScene(idx, withHearts = false) {
  const scene = maskScenes[idx];
  maskSantaImg.src = scene.img;
  maskSpeaker.textContent = scene.speaker;
  typeDialogue(scene.text);
  if (withHearts) burstHearts();
}

maskCard.addEventListener("click", () => {
  maskIndex = (maskIndex + 1) % maskScenes.length;
  showMaskScene(maskIndex, maskIndex === 1);
});

// 산타에게 메시지 보내고 20% 할인 적용
const santaMessageInput = document.getElementById("santaMessageInput");
const applyDiscountBtn = document.getElementById("applyDiscountBtn");
const discountStatus = document.getElementById("discountStatus");

applyDiscountBtn.addEventListener("click", () => {
  const msg = santaMessageInput.value.trim();
  if (!msg) {
    showToast("산타에게 보낼 메시지를 한 줄 이상 입력해 주세요!");
    santaMessageInput.focus();
    return;
  }
  discountApplied = true;
  applyDiscountBtn.textContent = "✅ 20% 할인 적용 완료!";
  applyDiscountBtn.disabled = true;
  santaMessageInput.disabled = true;
  discountStatus.textContent = "메시지 전송 완료! 모든 금액에서 20%가 할인됩니다.";
  updateTotal();
  if (!cartModal.hidden) renderCart();
  showToast("💌 산타에게 메시지가 전달되어 20% 할인이 적용되었습니다!");
});

renderCarol();
renderProducts();
renderDetail();
renderBestPhotoReviews();
showMaskScene(0, false);
