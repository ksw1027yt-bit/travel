// 관광지 데이터 (예상 경비는 참고용 대략적인 금액입니다)
// hours: 대략 관람 시간(시간 단위), color: 사진이 없을 때 보여 줄 배경색
export const places = [
  // ---------- 서울 ----------
  {
    id: 'gyeongbok', name: '경복궁', region: '서울', category: '역사', emoji: '🏯', color: '#b91c1c',
    price: 3000, hours: 2, tags: ['궁궐', '한복', '야간개장'],
    description: '조선 왕조의 대표 궁궐로, 수문장 교대식과 한복 입고 둘러보기가 인기예요.',
  },
  {
    id: 'changdeok', name: '창덕궁', region: '서울', category: '역사', emoji: '🏛️', color: '#a16207',
    price: 3000, hours: 2, tags: ['궁궐', '세계유산', '정원'],
    description: '유네스코 세계유산. 자연과 어우러진 후원(비원)이 특히 아름답습니다.',
  },
  {
    id: 'bukchon', name: '북촌한옥마을', region: '서울', category: '문화', emoji: '🏘️', color: '#9a3412',
    price: 0, hours: 1.5, tags: ['한옥', '골목길', '사진'],
    description: '경복궁과 창덕궁 사이 전통 한옥이 모여 있는 골목길 산책 코스예요.',
  },
  {
    id: 'namsan', name: '남산서울타워', region: '서울', category: '도시', emoji: '🗼', color: '#1e3a8a',
    price: 16000, hours: 1.5, tags: ['전망', '야경', '케이블카'],
    description: '서울 도심을 한눈에 내려다볼 수 있는 전망대예요. 야경 명소로도 유명해요.',
  },
  {
    id: 'gwangjang', name: '광장시장', region: '서울', category: '체험', emoji: '🥟', color: '#be123c',
    price: 10000, hours: 1.5, tags: ['먹거리', '전통시장', '빈대떡'],
    description: '빈대떡, 마약김밥 같은 전통 먹거리를 맛볼 수 있는 시장이에요.',
  },
  {
    id: 'cheonggye', name: '청계천', region: '서울', category: '도시', emoji: '🌉', color: '#0f766e',
    price: 0, hours: 1, tags: ['산책', '야경', '도심'],
    description: '도심 한가운데를 흐르는 개울을 따라 걷는 산책로예요.',
  },

  // ---------- 부산 ----------
  {
    id: 'haeundae', name: '해운대 해수욕장', region: '부산', category: '자연', emoji: '🏖️', color: '#0369a1',
    price: 0, hours: 2, tags: ['바다', '해변', '야경'],
    description: '넓은 백사장과 푸른 바다가 펼쳐진 부산의 대표 해변이에요.',
  },
  {
    id: 'gamcheon', name: '감천문화마을', region: '부산', category: '문화', emoji: '🎨', color: '#f59e0b',
    price: 0, hours: 2, tags: ['벽화', '골목', '사진'],
    description: '계단식 주택마다 그려진 벽화가 독특한 예술 마을이에요.',
  },
  {
    id: 'gwangalli', name: '광안리 해수욕장', region: '부산', category: '자연', emoji: '🌊', color: '#1d4ed8',
    price: 0, hours: 1.5, tags: ['야경', '광안대교', '바다'],
    description: '밤이 되면 광안대교 불빛이 켜져 낭만적인 풍경을 만들어요.',
  },
  {
    id: 'taejongdae', name: '태종대', region: '부산', category: '자연', emoji: '⛰️', color: '#166534',
    price: 0, hours: 2, tags: ['절벽', '등대', '산책'],
    description: '깎아지른 절벽과 등대를 따라 걷는 바닷가 숲길이에요.',
  },
  {
    id: 'jagalchi', name: '자갈치시장', region: '부산', category: '체험', emoji: '🦀', color: '#0e7490',
    price: 15000, hours: 1.5, tags: ['해산물', '시장', '활어회'],
    description: '부산 바다의 싱싱한 해산물을 구경하고 맛볼 수 있는 시장이에요.',
  },
  {
    id: 'haedong', name: '해동용궁사', region: '부산', category: '역사', emoji: '🪷', color: '#0c4a6e',
    price: 0, hours: 1.5, tags: ['사찰', '바다', '일출'],
    description: '바닷가 절벽 위에 자리한 사찰로, 바다 풍경이 아주 아름다워요.',
  },

  // ---------- 제주 ----------
  {
    id: 'seongsan', name: '성산일출봉', region: '제주', category: '자연', emoji: '🌋', color: '#c2410c',
    price: 2000, hours: 2, tags: ['일출', '화산', '트레킹'],
    description: '바다 위로 떠오르는 일출을 볼 수 있는 화산 분화구 절경이에요.',
  },
  {
    id: 'hyeopjae', name: '협재해수욕장', region: '제주', category: '자연', emoji: '🏝️', color: '#0891b2',
    price: 0, hours: 2, tags: ['에메랄드', '바다', '해변'],
    description: '맑고 투명한 에메랄드빛 바다가 펼쳐지는 제주의 대표 해변이에요.',
  },
  {
    id: 'manjang', name: '만장굴', region: '제주', category: '자연', emoji: '🕳️', color: '#44403c',
    price: 2000, hours: 1.5, tags: ['용암동굴', '자연', '체험'],
    description: '화산 활동으로 만들어진 거대한 용암동굴을 직접 걸어 볼 수 있어요.',
  },
  {
    id: 'udo', name: '우도', region: '제주', category: '자연', emoji: '🛵', color: '#65a30d',
    price: 17000, hours: 4, tags: ['섬', '자전거', '땅콩아이스크림'],
    description: '배를 타고 들어가는 작은 섬으로, 자전거나 스쿠터로 한 바퀴 돌아볼 수 있어요.',
  },
  {
    id: 'seongpan', name: '한라산 성판악', region: '제주', category: '자연', emoji: '🥾', color: '#15803d',
    price: 0, hours: 6, tags: ['등산', '백록담', '숲길'],
    description: '한라산 정상 백록담으로 오르는 대표 등산 코스예요. 체력 준비가 필요해요.',
  },
  {
    id: 'olle', name: '제주 올레시장', region: '제주', category: '체험', emoji: '🐖', color: '#7c2d12',
    price: 12000, hours: 1.5, tags: ['흑돼지', '간식', '시장'],
    description: '제주의 먹거리와 간식을 한곳에서 즐길 수 있는 시장이에요.',
  },

  // ---------- 경주 ----------
  {
    id: 'daereungwon', name: '대릉원', region: '경주', category: '역사', emoji: '🌳', color: '#15803d',
    price: 3000, hours: 1.5, tags: ['고분', '산책', '신라'],
    description: '신라 고분들이 공원처럼 펼쳐져 있는 역사 산책 코스예요.',
  },
  {
    id: 'bulguksa', name: '불국사', region: '경주', category: '역사', emoji: '🛕', color: '#a16207',
    price: 6000, hours: 2, tags: ['세계유산', '사찰', '석굴암'],
    description: '신라 불교 문화를 대표하는 세계유산 사찰이에요.',
  },
  {
    id: 'anapji', name: '동궁과 월지', region: '경주', category: '역사', emoji: '🌙', color: '#1e40af',
    price: 3000, hours: 1.5, tags: ['야경', '연못', '신라'],
    description: '밤에 연못에 비친 누각의 야경이 특히 아름다운 곳이에요.',
  },
  {
    id: 'bomun', name: '보문호수', region: '경주', category: '자연', emoji: '🦢', color: '#0d9488',
    price: 0, hours: 1.5, tags: ['호수', '산책', '자전거'],
    description: '호수를 따라 산책하거나 자전거를 타기 좋은 공원이에요.',
  },
  {
    id: 'cheomseong', name: '첨성대', region: '경주', category: '역사', emoji: '🔭', color: '#78716c',
    price: 0, hours: 0.5, tags: ['천문대', '신라', '사진'],
    description: '동양에서 가장 오래된 천문대로 알려진 신라의 상징이에요.',
  },
  {
    id: 'yangdong', name: '양동마을', region: '경주', category: '문화', emoji: '🏡', color: '#854d0e',
    price: 5000, hours: 2, tags: ['한옥', '전통마을', '세계유산'],
    description: '조선 시대 양반 마을의 옛 모습이 잘 남아 있는 세계유산 마을이에요.',
  },

  // ---------- 강릉 ----------
  {
    id: 'gangneung', name: '강릉 커피거리', region: '강릉', category: '체험', emoji: '☕', color: '#6d4c41',
    price: 10000, hours: 2, tags: ['카페', '바다뷰', '커피'],
    description: '바다를 보며 즐기는 카페 투어로 유명한 강릉의 명소예요.',
  },
  {
    id: 'gyeongpo', name: '경포해수욕장', region: '강릉', category: '자연', emoji: '🐚', color: '#0284c7',
    price: 0, hours: 2, tags: ['해변', '호수', '일출'],
    description: '넓은 백사장과 경포호가 함께 있어 여유롭게 쉬기 좋아요.',
  },
  {
    id: 'ojukheon', name: '오죽헌', region: '강릉', category: '역사', emoji: '🎋', color: '#3f6212',
    price: 3000, hours: 1, tags: ['율곡', '고택', '대나무'],
    description: '율곡 이이가 태어난 집으로, 대나무 숲과 고택이 어우러진 곳이에요.',
  },
  {
    id: 'anmok', name: '안목해변', region: '강릉', category: '도시', emoji: '🌅', color: '#e11d48',
    price: 0, hours: 1, tags: ['카페거리', '노을', '바다'],
    description: '카페가 줄지어 있어 바다 노을을 감상하기 좋은 해변이에요.',
  },
  {
    id: 'jeongdongjin', name: '정동진 썬크루즈', region: '강릉', category: '자연', emoji: '🌄', color: '#7e22ce',
    price: 0, hours: 1.5, tags: ['일출', '해돋이', '기차'],
    description: '바다와 가장 가까운 기차역에서 보는 해돋이로 유명해요.',
  },

  // ---------- 전주 ----------
  {
    id: 'hanok', name: '전주 한옥마을', region: '전주', category: '문화', emoji: '🏘️', color: '#8e5b3a',
    price: 0, hours: 2, tags: ['한옥', '골목', '한복'],
    description: '전통 기와집이 모여 있어 걷기만 해도 좋은 마을이에요.',
  },
  {
    id: 'gyeonggijeon', name: '경기전', region: '전주', category: '역사', emoji: '🏯', color: '#b91c1c',
    price: 1000, hours: 1, tags: ['조선', '어진', '고궁'],
    description: '조선 태조의 어진을 모신 전각으로, 고즈넉한 분위기가 좋아요.',
  },
  {
    id: 'jeonju-bibim', name: '전주비빔밥 골목', region: '전주', category: '체험', emoji: '🍚', color: '#ca8a04',
    price: 12000, hours: 1.5, tags: ['비빔밥', '맛집', '전통음식'],
    description: '전주를 대표하는 비빔밥을 맛볼 수 있는 음식 골목이에요.',
  },
  {
    id: 'deokjin', name: '덕진공원', region: '전주', category: '자연', emoji: '🪷', color: '#047857',
    price: 0, hours: 1.5, tags: ['연못', '산책', '연꽃'],
    description: '연못 위에 떠 있는 정자와 산책로가 평화로운 공원이에요.',
  },
  {
    id: 'jeonju-street', name: '남부시장 야시장', region: '전주', category: '도시', emoji: '🏮', color: '#c2410c',
    price: 8000, hours: 1.5, tags: ['야시장', '먹거리', '야경'],
    description: '저녁이면 열리는 야시장에서 길거리 음식을 즐길 수 있어요.',
  },

  // ---------- 여수 ----------
  {
    id: 'odongdo', name: '오동도', region: '여수', category: '자연', emoji: '🌿', color: '#166534',
    price: 0, hours: 1.5, tags: ['섬', '동백', '산책'],
    description: '방파제 다리로 이어진 작은 섬으로, 동백나무 숲길이 유명해요.',
  },
  {
    id: 'yeosu-night', name: '여수 밤바다', region: '여수', category: '도시', emoji: '🌃', color: '#1e3a8a',
    price: 0, hours: 1, tags: ['야경', '바다', '낭만'],
    description: '바닷가 야경과 바람이 어우러지는 여수의 대표 밤 산책 코스예요.',
  },
  {
    id: 'yeosu-ocean', name: '해상케이블카', region: '여수', category: '도시', emoji: '🚡', color: '#0369a1',
    price: 15000, hours: 1, tags: ['케이블카', '바다', '전망'],
    description: '바다 위를 가로지르는 케이블카에서 여수 앞바다를 내려다볼 수 있어요.',
  },
  {
    id: 'humyeon', name: '향일암', region: '여수', category: '역사', emoji: '🌞', color: '#ea580c',
    price: 1000, hours: 1.5, tags: ['일출', '사찰', '바위절벽'],
    description: '바위틈 사이 절벽에 자리한 사찰로, 해돋이 명소로도 유명해요.',
  },
  {
    id: 'dolsan', name: '돌산대교 전망대', region: '여수', category: '도시', emoji: '🌉', color: '#334155',
    price: 0, hours: 1, tags: ['다리', '야경', '전망'],
    description: '다리 위 불빛과 바다 풍경을 함께 볼 수 있는 전망 좋은 곳이에요.',
  },
  {
    id: 'yeosu-market', name: '여수 수산시장', region: '여수', category: '체험', emoji: '🐟', color: '#0e7490',
    price: 20000, hours: 1.5, tags: ['해산물', '시장', '회'],
    description: '신선한 생선과 해산물을 고르고 바로 맛볼 수 있는 시장이에요.',
  },
];

export const regions = ['서울', '부산', '제주', '경주', '강릉', '전주', '여수'];

export const categories = ['전체', '역사', '자연', '도시', '문화', '체험'];

// 지역별 대표 이미지 타일 (상단 지역 바로가기 등에서 사용)
export const regionIcons = {
  서울: '🏛️',
  부산: '🌊',
  제주: '🌴',
  경주: '🏯',
  강릉: '☕',
  전주: '🏘️',
  여수: '🚢',
};
