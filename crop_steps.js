const sharp = require('sharp');
const path = require('path');

// 이미지: 2480 x 3508 (A4 300DPI)
// 오른쪽 페달 3단계 사진 좌표 (top, 높이는 공통)
// 왼쪽 페달 3단계 사진 좌표

const cols = [
  { left: 30,   width: 795 }, // 1번째 열
  { left: 843,  width: 795 }, // 2번째 열
  { left: 1655, width: 795 }, // 3번째 열
];

const rows = [
  { top: 1640, height: 490 }, // 오른쪽 페달 행
  { top: 2760, height: 490 }, // 왼쪽 페달 행
];

const labels = [
  ['right_step1', 'right_step2', 'right_step3'],
  ['left_step1',  'left_step2',  'left_step3'],
];

async function cropAll() {
  const src = './images/페달 장착 방법.jpg';
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < cols.length; c++) {
      const out = `./images/steps/${labels[r][c]}.jpg`;
      await sharp(src)
        .extract({
          left:   cols[c].left,
          top:    rows[r].top,
          width:  cols[c].width,
          height: rows[r].height,
        })
        .jpeg({ quality: 92 })
        .toFile(out);
      console.log(`저장: ${out}`);
    }
  }
  console.log('완료!');
}

cropAll().catch(console.error);
