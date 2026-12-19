// PRISM by SimpleMkt, MIT. See LICENSE.txt. Portfolio build.
(()=>{
'use strict';
const modules = Object.create(null);
modules['cards-config']=(()=>{
/**
 * 卡池、稀有度概率与包装配置文件（唯一数据入口）
 *
 * 自定义卡面说明：
 * 1. 仅替换角色图：修改 `character.image` 指向你的透明 PNG/WebP；不需要表情绑定时设 `character.rigged = false`。
 * 2. 整张卡面直出：在卡片对象上增加 `fullArtImage: 'assets/your-card.png'`，保留全息闪膜、卡背悬念翻牌与厚度。
 */

const PACK_BRAND = {
  logo: 'PRISM',
  seriesCode: 'ARCHIVE · S01',
  tearHint: '◀ TEAR SEAL ⟶',
  footerLeft: 'SERIES 01 // ARCHIVE',
  footerRight: '5 FOIL CARDS',
  microSpec: 'METALLIZED EDITION · HOLO GUARANTEED',
  backHeadline: '12 Archival Sprites\nHolo Foil or Higher Guaranteed',
  backSpec: 'AUTHENTIC MYLAR FOIL PACK · LOT 2026-S01',
};

const PACK_THEMES = [
  { name: 'COBALT', code: 'CBL-01', color: '#1e38dc', highlight: '#7ba2ff', shadow: '#081042' },
  { name: 'CRIMSON', code: 'CRM-02', color: '#cc292b', highlight: '#ff8566', shadow: '#3d070c' },
  { name: 'VIOLET', code: 'VLT-03', color: '#5928db', highlight: '#b594ff', shadow: '#180742' },
  { name: 'EMERALD', code: 'EMR-04', color: '#0b7d5e', highlight: '#63ebb9', shadow: '#04291f' },
  { name: 'OBSIDIAN', code: 'OBS-05', color: '#1d2336', highlight: '#8a9bc4', shadow: '#070912' },
  { name: 'ROSE', code: 'RSE-06', color: '#c42b74', highlight: '#ff91c7', shadow: '#3d0823' },
];

// 稀有度视觉与悬念光环定义
const RARITY_META = {
  common: { rank: 1, aura: 'rgba(180, 195, 220, 0.0)', shockColor: '#ffffff', autoFlip: true },
  rare: { rank: 2, aura: '#7c6bff', shockColor: '#9b8cff', autoFlip: false },
  holo: { rank: 3, aura: '#3ad8ff', shockColor: '#5ce6ff', autoFlip: false },
  ultra: { rank: 4, aura: '#ffbe2e', shockColor: '#ffd454', autoFlip: false },
  secret: { rank: 5, aura: '#ff5cd6', shockColor: '#ff7ae6', autoFlip: false },
};

const MASCOT_CONFIG = {
  image: 'assets/characters/mascot.png',
  eyeLeft: { x: 37.5, y: 45.5, size: 7.4 },
  eyeRight: { x: 54.5, y: 44.5, size: 7.4 },
  mouth: { x: 46.2, y: 52.5, width: 7.2 },
  sweat: { x: 63.0, y: 34.0, width: 6.2 },
};

// 12 张完整图鉴卡池（4 Common · 3 Rare · 2 Holo · 2 Ultra · 1 Secret）
const CARD_POOL = [
  {
    id: 'mochi',
    name: 'Mochi',
    tag: 'SPARK',
    trait: '初生暖焰 · Ember Puff',
    serial: '001/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: 'COMMON',
    frameBg: 'linear-gradient(155deg, #e8d8ce 0%, #cfb4a4 48%, #9e7e6e 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(252, 246, 242, 0.94), rgba(238, 225, 216, 0.96))',
    edgeColor: '#8c6d5e',
    textColor: '#231712',
    windowBg:
      'radial-gradient(85% 65% at 50% 26%, rgba(255, 244, 224, 0.9) 0%, rgba(255, 179, 138, 0.55) 44%, transparent 76%), ' +
      'radial-gradient(90% 70% at 50% 88%, #6e2b23 0%, transparent 72%), ' +
      'linear-gradient(170deg, #ff9d76 0%, #d95b49 56%, #4a1c1d 100%)',
    character: {
      image: 'assets/characters/mochi.png',
      rigged: true,
      eyeLeft: { x: 35.5, y: 49.0, size: 8.6 },
      eyeRight: { x: 55.5, y: 49.0, size: 8.6 },
      mouth: { x: 46.2, y: 58.0, width: 8.2 },
    },
  },
  {
    id: 'voxel',
    name: 'Voxel',
    tag: 'MATRIX',
    trait: '晶格构筑 · Jade Tessera',
    serial: '002/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: 'COMMON',
    frameBg: 'linear-gradient(155deg, #d7e4dc 0%, #a9c2b5 48%, #6f8c7e 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(244, 250, 246, 0.94), rgba(223, 236, 228, 0.96))',
    edgeColor: '#5c786a',
    textColor: '#13221b',
    windowBg:
      'radial-gradient(75% 60% at 50% 30%, rgba(150, 255, 214, 0.45) 0%, transparent 68%), ' +
      'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.08) 75%, transparent 75%) 0 0 / 28px 28px, ' +
      'linear-gradient(175deg, #1b7a64 0%, #0d473b 62%, #06211c 100%)',
    character: {
      image: 'assets/characters/voxel.png',
      rigged: true,
      eyeLeft: { x: 40.5, y: 46.5, size: 8.2 },
      eyeRight: { x: 58.5, y: 45.0, size: 8.2 },
      mouth: { x: 50.0, y: 54.8, width: 7.6 },
    },
  },
  {
    id: 'sprout',
    name: 'Sprout',
    tag: 'FLORA',
    trait: '晨露新芽 · Canopy Dew',
    serial: '003/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: 'COMMON',
    frameBg: 'linear-gradient(155deg, #dcebd9 0%, #b1cfa9 48%, #76996f 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(245, 251, 243, 0.94), rgba(226, 239, 222, 0.96))',
    edgeColor: '#63855d',
    textColor: '#142416',
    windowBg:
      'radial-gradient(80% 55% at 50% 22%, rgba(226, 255, 189, 0.78) 0%, rgba(114, 214, 134, 0.32) 52%, transparent 78%), ' +
      'radial-gradient(100% 60% at 50% 100%, #0c331e 0%, transparent 70%), ' +
      'linear-gradient(175deg, #5ec279 0%, #267847 58%, #0f3b22 100%)',
    character: {
      image: 'assets/characters/sprout.png',
      rigged: true,
      eyeLeft: { x: 38.0, y: 52.0, size: 8.0 },
      eyeRight: { x: 55.0, y: 52.0, size: 8.0 },
      mouth: { x: 47.0, y: 60.5, width: 7.4 },
    },
  },
  {
    id: 'cloudy',
    name: 'Nimbus',
    tag: 'ZEPHYR',
    trait: '高空流云 · Stratosphere',
    serial: '004/012',
    rarity: 'common',
    rarityMark: '◆',
    rarityLabel: 'COMMON',
    frameBg: 'linear-gradient(155deg, #dde7f2 0%, #b3c7de 48%, #7891ad 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(245, 249, 254, 0.94), rgba(225, 234, 245, 0.96))',
    edgeColor: '#647d99',
    textColor: '#14202e',
    windowBg:
      'radial-gradient(90% 60% at 50% 20%, rgba(255, 255, 255, 0.88) 0%, rgba(173, 219, 255, 0.42) 48%, transparent 78%), ' +
      'linear-gradient(175deg, #6bb5ff 0%, #3778c2 58%, #18365e 100%)',
    character: {
      image: 'assets/characters/cloudy.png',
      rigged: true,
      eyeLeft: { x: 37.5, y: 50.5, size: 7.8 },
      eyeRight: { x: 54.5, y: 50.5, size: 7.8 },
      mouth: { x: 46.5, y: 58.5, width: 7.2 },
    },
  },
  {
    id: 'blaze',
    name: 'Ember',
    tag: 'IGNIS',
    trait: '熔核炽羽 · Magma Core',
    serial: '005/012',
    rarity: 'rare',
    rarityMark: '◆◆',
    rarityLabel: 'RARE',
    frameBg: 'linear-gradient(155deg, #59202b 0%, #2e0f17 50%, #17070c 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(40, 14, 21, 0.93), rgba(24, 8, 13, 0.96))',
    edgeColor: '#1f080e',
    textColor: '#fff0f2',
    windowBg:
      'radial-gradient(70% 58% at 50% 54%, rgba(255, 198, 92, 0.88) 0%, rgba(235, 68, 62, 0.62) 45%, transparent 76%), ' +
      'radial-gradient(90% 50% at 50% 10%, rgba(255, 110, 74, 0.35), transparent 70%), ' +
      'linear-gradient(175deg, #5c1020 0%, #2e0712 62%, #120308 100%)',
    character: {
      image: 'assets/characters/blaze.png',
      rigged: true,
      eyeLeft: { x: 38.5, y: 53.5, size: 7.8 },
      eyeRight: { x: 54.5, y: 53.5, size: 7.8 },
      mouth: { x: 47.0, y: 61.5, width: 7.0 },
    },
  },
  {
    id: 'ripple',
    name: 'Tide',
    tag: 'ABYSS',
    trait: '深海潮汐 · Pelagic Pulse',
    serial: '006/012',
    rarity: 'rare',
    rarityMark: '◆◆',
    rarityLabel: 'RARE',
    frameBg: 'linear-gradient(155deg, #184459 0%, #0c2533 50%, #06131c 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(13, 35, 48, 0.93), rgba(7, 20, 29, 0.96))',
    edgeColor: '#071722',
    textColor: '#e8faff',
    windowBg:
      'radial-gradient(80% 50% at 50% 18%, rgba(120, 242, 255, 0.68) 0%, rgba(26, 150, 196, 0.36) 48%, transparent 78%), ' +
      'radial-gradient(65% 55% at 50% 68%, rgba(56, 214, 235, 0.28), transparent 72%), ' +
      'linear-gradient(175deg, #0d5d7a 0%, #072f45 58%, #03131f 100%)',
    character: {
      image: 'assets/characters/ripple.png',
      rigged: true,
      eyeLeft: { x: 39.5, y: 47.5, size: 7.4 },
      eyeRight: { x: 53.5, y: 47.5, size: 7.4 },
      mouth: { x: 46.8, y: 55.2, width: 6.8 },
    },
  },
  {
    id: 'amethyst',
    name: 'Facet',
    tag: 'CRYSTAL',
    trait: '紫晶折射 · Geode Prism',
    serial: '007/012',
    rarity: 'rare',
    rarityMark: '◆◆',
    rarityLabel: 'RARE',
    frameBg: 'linear-gradient(155deg, #372975 0%, #1b1440 50%, #0e0a24 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(27, 20, 58, 0.93), rgba(15, 11, 34, 0.96))',
    edgeColor: '#110c2b',
    textColor: '#f2efff',
    windowBg:
      'linear-gradient(125deg, rgba(255, 255, 255, 0.14) 0%, transparent 32%, rgba(176, 138, 255, 0.18) 54%, transparent 78%), ' +
      'radial-gradient(70% 60% at 50% 42%, rgba(168, 130, 255, 0.78) 0%, rgba(76, 42, 176, 0.48) 52%, transparent 80%), ' +
      'linear-gradient(175deg, #2d1b70 0%, #170d42 62%, #09051f 100%)',
    character: {
      image: 'assets/characters/amethyst.png',
      rigged: true,
      eyeLeft: { x: 38.5, y: 47.0, size: 8.2 },
      eyeRight: { x: 56.5, y: 46.0, size: 8.2 },
      mouth: { x: 48.0, y: 55.5, width: 7.4 },
    },
  },
  {
    id: 'saturn',
    name: 'Orbit',
    tag: 'COSMOS',
    trait: '星环巡游 · Celestial Ring',
    serial: '008/012',
    rarity: 'holo',
    rarityMark: '◆◆◆',
    rarityLabel: 'HOLO RARE',
    frameBg: 'linear-gradient(155deg, #2b3f8c 0%, #152052 48%, #0b102e 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(18, 28, 68, 0.93), rgba(10, 16, 42, 0.96))',
    edgeColor: '#0c1336',
    textColor: '#edf3ff',
    windowBg:
      'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0 1px, transparent 1.6px) 0 0 / 32px 32px, ' +
      'radial-gradient(circle, rgba(168, 212, 255, 0.65) 0 0.9px, transparent 1.5px) 15px 11px / 23px 23px, ' +
      'radial-gradient(75% 58% at 50% 46%, rgba(88, 148, 255, 0.62) 0%, rgba(38, 68, 184, 0.35) 54%, transparent 82%), ' +
      'linear-gradient(170deg, #0b133b 0%, #162b78 55%, #070b24 100%)',
    character: {
      image: 'assets/characters/saturn.png',
      rigged: true,
      eyeLeft: { x: 39.0, y: 49.5, size: 7.4 },
      eyeRight: { x: 54.0, y: 48.5, size: 7.4 },
      mouth: { x: 46.8, y: 56.8, width: 6.8 },
    },
  },
  {
    id: 'nebula',
    name: 'Vortex',
    tag: 'NEBULA',
    trait: '星云坍缩 · Event Horizon',
    serial: '009/012',
    rarity: 'holo',
    rarityMark: '◆◆◆',
    rarityLabel: 'HOLO RARE',
    frameBg: 'linear-gradient(155deg, #54206e 0%, #260d38 50%, #12051c 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(36, 13, 52, 0.93), rgba(19, 6, 29, 0.96))',
    edgeColor: '#160624',
    textColor: '#fcedff',
    windowBg:
      'radial-gradient(circle, rgba(255, 230, 255, 0.78) 0 1px, transparent 1.6px) 6px 8px / 28px 28px, ' +
      'radial-gradient(70% 58% at 50% 46%, rgba(255, 102, 224, 0.75) 0%, rgba(118, 34, 196, 0.5) 48%, transparent 82%), ' +
      'linear-gradient(170deg, #24083d 0%, #4d136e 52%, #11041f 100%)',
    character: {
      image: 'assets/characters/nebula.png',
      rigged: true,
      eyeLeft: { x: 41.5, y: 46.5, size: 6.8 },
      eyeRight: { x: 53.0, y: 46.5, size: 6.8 },
      mouth: { x: 47.5, y: 53.8, width: 6.2 },
    },
  },
  {
    id: 'prismix',
    name: 'Prismix',
    tag: 'ORIGIN',
    trait: '原初棱镜 · Genesis Spectrum',
    serial: '010/012',
    rarity: 'ultra',
    rarityMark: '★★★',
    rarityLabel: 'ULTRA RARE',
    frameBg: 'linear-gradient(135deg, #f4f7ff 0%, #c5d6ff 26%, #ffffff 50%, #d8c7ff 74%, #dce8ff 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(248, 250, 255, 0.94), rgba(232, 238, 252, 0.97))',
    edgeColor: '#7b8ec4',
    textColor: '#161d36',
    windowBg:
      'radial-gradient(68% 58% at 50% 45%, rgba(255, 255, 255, 0.92) 0%, rgba(132, 224, 255, 0.62) 38%, rgba(162, 132, 255, 0.48) 68%, transparent 92%), ' +
      'linear-gradient(125deg, #3264d6 0%, #5b3fd6 36%, #249ec9 72%, #1d2659 100%)',
    character: {
      image: 'assets/characters/mascot.png',
      rigged: true,
      eyeLeft: { x: 37.5, y: 45.5, size: 7.4 },
      eyeRight: { x: 54.5, y: 44.5, size: 7.4 },
      mouth: { x: 46.2, y: 52.5, width: 7.2 },
    },
  },
  {
    id: 'helios',
    name: 'Helios',
    tag: 'SOLAR',
    trait: '曜金日冕 · Sovereign Corona',
    serial: '011/012',
    rarity: 'ultra',
    rarityMark: '★★★',
    rarityLabel: 'ULTRA RARE',
    frameBg: 'linear-gradient(135deg, #fff0ba 0%, #d9a136 28%, #fff7d6 50%, #bd821c 74%, #f5d67f 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(255, 249, 232, 0.94), rgba(244, 228, 188, 0.97))',
    edgeColor: '#8c5e14',
    textColor: '#2e1c00',
    windowBg:
      'radial-gradient(66% 56% at 50% 46%, rgba(255, 248, 196, 0.96) 0%, rgba(255, 166, 58, 0.72) 42%, rgba(194, 58, 48, 0.48) 74%, transparent 95%), ' +
      'linear-gradient(165deg, #6e2219 0%, #b8531e 48%, #36100d 100%)',
    character: {
      image: 'assets/characters/helios.png',
      rigged: true,
      eyeLeft: { x: 38.5, y: 47.5, size: 7.6 },
      eyeRight: { x: 55.0, y: 47.0, size: 7.6 },
      mouth: { x: 47.0, y: 55.5, width: 7.2 },
    },
  },
  {
    id: 'astral',
    name: 'Astral',
    tag: 'RELIC',
    trait: '秘藏星骸 · Eternal Relic',
    serial: '012/012',
    rarity: 'secret',
    rarityMark: '✦✦✦',
    rarityLabel: 'SECRET RARE',
    frameBg: 'linear-gradient(135deg, #242033 0%, #40325e 28%, #14121f 52%, #2d3c59 76%, #181526 100%)',
    plaqueBg: 'linear-gradient(180deg, rgba(24, 21, 36, 0.94), rgba(14, 12, 23, 0.97))',
    edgeColor: '#d4af5a',
    textColor: '#fff5d6',
    windowBg:
      'radial-gradient(circle, rgba(255, 232, 166, 0.85) 0 1px, transparent 1.7px) 4px 6px / 24px 24px, ' +
      'radial-gradient(68% 56% at 50% 46%, rgba(255, 214, 118, 0.56) 0%, rgba(168, 78, 235, 0.45) 46%, rgba(42, 168, 224, 0.26) 74%, transparent 92%), ' +
      'linear-gradient(165deg, #0d0b18 0%, #22163d 52%, #090812 100%)',
    character: {
      image: 'assets/characters/astral.png',
      rigged: true,
      eyeLeft: { x: 42.0, y: 47.5, size: 6.4 },
      eyeRight: { x: 53.0, y: 47.5, size: 6.4 },
      mouth: { x: 47.6, y: 54.5, width: 5.8 },
    },
  },
];

return {PACK_BRAND,PACK_THEMES,RARITY_META,MASCOT_CONFIG,CARD_POOL};})();
modules['game-config']=(()=>{
// Design baseline v0.1. Values are tunable prototype data, not playtest results.
const CONFIG = Object.freeze({
  version: 'incremental-0.1.0', saveVersion: 1, storageKey: 'sueberry.trial.lucky.v1',
  intervalMs: 1500, intervalReductionMs: 150, groupLimit: 4, extraDraws: 2,
  promotionCards: 2, promotionWeight: 0.3, multiplierStep: 0.5,
  earlyEventBoost: 30, earlyEventBoostUntilLuck: 50, showcaseThreshold: 10,
  multiplierWeight: 0.4, criticalBonus: 1, earlyCriticalRatePerLuck: 3, wealthGoal: 1.25e14,
  stages: [0, 1200, 1e7], qualityComplete: 100, overflowSlope: 0.025,
});
const RARITIES = [
  { key: 'common', label: '普通', min: 4, max: 12, color: '#bbc8d6' },
  { key: 'rare', label: '稀有', min: 10, max: 80, color: '#a99eff' },
  { key: 'holo', label: '全息', min: 70, max: 800, color: '#6cdeef' },
  { key: 'ultra', label: '超稀有', min: 700, max: 10000, color: '#ffd17c' },
  { key: 'secret', label: '秘藏', min: 9000, max: 1000000, color: '#f7a6d8' },
];
const QUALITY_ANCHORS = [
  { luck: 0, p: [0.87, 0.115, 0.014, 0.00099, 0.00001] },
  { luck: 20, p: [0.5, 0.36, 0.12, 0.019, 0.001] },
  { luck: 40, p: [0, 0.5, 0.35, 0.14, 0.01] },
  { luck: 60, p: [0, 0, 0.5, 0.4, 0.1] },
  { luck: 80, p: [0, 0, 0, 0.4, 0.6] },
  { luck: 100, p: [0, 0, 0, 0, 1] },
];
// Mechanisms have hard prerequisites. Ordinary choices use staggered price jumps.
const NODES = [
  { id: 'Q1', name: '首次扩充', track: '数量', stage: 0, max: 1, base: 64, growth: 1, requires: [], description: '每次抽取由 1 件奖品增加到 3 件。' },
  { id: 'Q2', name: '批量升级', track: '数量', stage: 0, max: 8, base: 480, growth: 1.65, jumps: [[4, 2.32], [7, 1.96]], requires: ['Q1'], description: '每级增加 2 件奖品，点按与蓄力共同生效。' },
  { id: 'Q3', name: '持续扩充', track: '数量', stage: 2, max: null, base: 1510000000, growth: 2.25, requires: ['Q2'], prerequisiteLevels: { Q2: 6 }, description: '无限成长：每级再增加 3 件奖品。' },
  { id: 'V1', name: '基础价值', track: '价值', stage: 0, max: 8, base: 180, growth: 1.55, jumps: [[5, 2.175]], requires: [], description: '每级增加 30% 基础价值，按加法累计。' },
  { id: 'V2', name: '价值强化', track: '价值', stage: 1, max: 10, base: 450000, growth: 1.7, jumps: [[5, 2.32], [8, 2.465]], requires: ['V1'], prerequisiteLevels: { V1: 4 }, description: '每级增加 100% 基础价值。' },
  { id: 'V3', name: '持续增值', track: '价值', stage: 2, max: null, base: 4000000000, growth: 2.25, requires: ['V2'], description: '无限成长：每级增加 200% 基础价值。' },
  { id: 'L1', name: '幸运入门', track: '幸运', stage: 1, max: 5, base: 3000, growth: 2, jumps: [[3, 2.2475]], requires: [], description: '每级幸运 +5，改善品质、暴击与事件概率。' },
  { id: 'L2', name: '幸运进阶', track: '幸运', stage: 1, max: 10, base: 17400000, growth: 2, jumps: [[2, 2.32], [6, 2.465]], requires: ['L1'], prerequisiteLevels: { L1: 3 }, description: '每级幸运 +5，逐步淘汰低品质奖品。' },
  { id: 'L3', name: '幸运延伸', track: '幸运', stage: 2, max: null, base: 56100000000, growth: 2.25, requires: ['L2'], prerequisiteLevels: { L2: 8 }, description: '每级幸运 +5；幸运 100 后继续增加奖品价值。' },
  { id: 'U1', name: '蓄力抽取', track: '机制', stage: 1, max: 1, base: 4800, growth: 1, requires: ['Q1', 'L1'], description: '按住积累抽取，每个周期判定追加包数或卡牌升档；松手一次揭晓。' },
  { id: 'U2', name: '幸运暴击', track: '机制', stage: 1, max: 1, base: 5400, growth: 1, requires: ['L1'], description: '每件奖品独立暴击，超过 100% 产生多重暴击。' },
  { id: 'U3', name: '整轮增值', track: '机制', stage: 2, max: 1, base: 63700000, growth: 1, requires: ['U1'], description: '加入整轮增值事件。每次触发让整轮收益加成增加 50 个百分点。' },
  { id: 'U4', name: '蓄力提速', track: '机制', stage: 1, max: 3, base: 8500, growth: 12, requires: ['U1'], description: '每级将一个蓄力周期缩短 0.15 秒，同时加快正常抽取和事件判定。' },
  { id: 'U5', name: '事件扩容', track: '机制', stage: 1, max: 3, base: 50000, growth: 2000, requires: ['U1'], description: '每级让一轮蓄力多触发 1 组事件。组内追加触发无需额外额度。' },
];
const NODE_BY_ID = Object.fromEntries(NODES.map(n => [n.id, n]));

return {CONFIG,RARITIES,QUALITY_ANCHORS,NODES,NODE_BY_ID};})();
modules['game-engine']=(()=>{
const { CONFIG, RARITIES, QUALITY_ANCHORS, NODES, NODE_BY_ID }=modules['game-config'];

// This module has no DOM or wall-clock dependencies. Simulations use the same rules.
const clone = value => structuredClone(value);
const safe = n => Number.isFinite(n) && n >= 0;
function multiRoll(percent, rng) {
  if (!safe(percent)) throw new Error('概率必须是非负有限数值');
  const guaranteed = Math.floor(percent / 100);
  const remainder = (percent % 100) / 100;
  return guaranteed + (remainder > 0 && rng() < remainder ? 1 : 0);
}
function qualityProbabilities(luck) {
  const value = Math.max(0, luck);
  for (let i = 1; i < QUALITY_ANCHORS.length; i++) {
    const a = QUALITY_ANCHORS[i - 1], b = QUALITY_ANCHORS[i];
    if (value <= b.luck) {
      const t = (value - a.luck) / (b.luck - a.luck);
      return a.p.map((p, j) => p + (b.p[j] - p) * t);
    }
  }
  return [0, 0, 0, 0, 1];
}
function newGame(seed = Date.now() >>> 0) {
  return { version: CONFIG.saveVersion, configVersion: CONFIG.version, rng: seed >>> 0,
    balance: 0, lifetime: 0, levels: Object.fromEntries(NODES.map(n => [n.id, 0])),
    activeMs: 0, nextRoundId: 1, round: null, result: null, lastResult: null,
    milestone: null, milestoneSeen: false, logs: [],
    stats: { rounds: 0, draws: 0, prizes: 0, bestRound: 0, groups: 0, events: 0,
      criticalPrizes: 0, holdMs: 0, rarityCounts: [0, 0, 0, 0, 0], purchases: [] } };
}
function random(state) {
  state.rng = (state.rng + 0x6D2B79F5) >>> 0;
  let t = state.rng;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function stageOf(state) {
  return state.lifetime >= CONFIG.stages[2] ? 2 : state.lifetime >= CONFIG.stages[1] ? 1 : 0;
}
function parameters(state) {
  const l = state.levels;
  const luck = (l.L1 + l.L2 + l.L3) * 5;
  const earlyEventBoost = l.U1 ? CONFIG.earlyEventBoost * Math.max(0, 1 - luck / CONFIG.earlyEventBoostUntilLuck) : 0;
  const criticalRate = Math.max(luck * 2, Math.min(luck * CONFIG.earlyCriticalRatePerLuck, 200));
  return { luck, quantity: (l.Q1 ? 3 : 1) + 2 * l.Q2 + 3 * l.Q3,
    valueFactor: 1 + .3 * l.V1 + l.V2 + 2 * l.V3,
    qualityFactor: 1 + CONFIG.overflowSlope * Math.max(0, luck - CONFIG.qualityComplete),
    probabilities: qualityProbabilities(luck), criticalRate: l.U2 ? criticalRate : 0,
    eventRate: l.U1 ? 25 + luck * 2.5 + earlyEventBoost : 0, hold: l.U1 > 0,
    multiplierWeight: l.U3 ? CONFIG.multiplierWeight : 0,
    intervalMs: CONFIG.intervalMs - CONFIG.intervalReductionMs * (l.U4 ?? 0), groupLimit: CONFIG.groupLimit + (l.U5 ?? 0),
    extraDraws: CONFIG.extraDraws, multiplierStep: CONFIG.multiplierStep,
    criticalBonus: CONFIG.criticalBonus,
    promotionWeight: l.U1 ? CONFIG.promotionWeight : 0, promotionCards: CONFIG.promotionCards, earlyEventBoost };
}
function chargeEventWeights(p) {
  const increase = p.multiplierWeight;
  const promote = p.probabilities.at(-1) < 1 ? p.promotionWeight ?? 0 : 0;
  return { extra: 1 - increase - promote, promote, increase };
}
function costOf(state, id) {
  const n = NODE_BY_ID[id];
  if (!n) return Infinity;
  const level = state.levels[id];
  if (n.max !== null && level >= n.max) return Infinity;
  const jump = (n.jumps ?? []).reduce((factor, [threshold, multiplier]) => level >= threshold ? factor * multiplier : factor, 1);
  return Math.ceil(n.base * n.growth ** level * jump);
}
function nodeStatus(state, id) {
  const n = NODE_BY_ID[id];
  if (!n) return { reason: '未知节点', available: false };
  const level = state.levels[id], cost = costOf(state, id);
  if (n.max !== null && level >= n.max) return { reason: '已完成', available: false, maxed: true, cost };
  if (stageOf(state) < n.stage) return { reason: `累计收入达到 ${CONFIG.stages[n.stage]}`, available: false, cost };
  const missing = n.requires.flatMap(id => {
    const pre = NODE_BY_ID[id];
    const needed = n.prerequisiteLevels?.[id] ?? (n.track === '机制' ? 1 : pre.max ?? 1);
    return state.levels[id] < needed ? [`${pre.name} ${needed} 级`] : [];
  });
  if (missing.length) return { reason: `前置：${missing.join('、')}`, available: false, cost };
  if (!Number.isSafeInteger(cost)) return { reason: '已超出当前原型的数值精度范围', available: false, cost };
  return { reason: state.balance >= cost ? '可升级' : '金币不足', available: true, affordable: state.balance >= cost, cost };
}
function log(state, type, detail) {
  state.logs.push({ timeMs: Math.round(state.activeMs), type, ...detail });
  if (state.logs.length > 2000) state.logs.splice(0, state.logs.length - 2000);
}
function buyUpgrade(state, id) {
  if (state.round || state.result) return false;
  const status = nodeStatus(state, id);
  if (!status.available || !status.affordable) return false;
  state.balance -= status.cost;
  state.levels[id] += 1;
  const record = { id, level: state.levels[id], cost: status.cost, timeMs: state.activeMs, lifetime: state.lifetime };
  state.stats.purchases.push(record);
  log(state, 'upgrade', record);
  return true;
}
function startRound(state) {
  if (state.round || state.result) return false;
  state.round = { id: state.nextRoundId++, snapshot: parameters(state), holdMs: 0, remainderMs: 0,
    normalDraws: 1, extraDraws: 0, multiplier: 1, usedGroups: 0, totalEvents: 0,
    extraEvents: 0, multiplierEvents: 0, qualityBoosts: 0, recentEvents: [] };
  log(state, 'round_start', { id: state.round.id });
  return true;
}
function advanceRound(state, elapsedMs, rng = () => random(state)) {
  const round = state.round;
  if (!round || !round.snapshot.hold || !safe(elapsedMs)) return [];
  round.holdMs += elapsedMs;
  round.remainderMs += elapsedMs;
  const summaries = [];
  const { increase, promote } = chargeEventWeights(round.snapshot);
  const promotionEnd = increase + promote;
  while (round.remainderMs >= round.snapshot.intervalMs) {
    round.remainderMs -= round.snapshot.intervalMs;
    round.normalDraws++;
    if (round.usedGroups >= round.snapshot.groupLimit) continue;
    const count = multiRoll(round.snapshot.eventRate, rng);
    if (count === 0) continue;
    round.usedGroups++;
    round.totalEvents += count;
    let extra = 0, multipliers = 0, promotions = 0;
    for (let i = 0; i < count; i++) {
      const roll = rng();
      if (roll < increase) multipliers++;
      else if (roll < promotionEnd) promotions++;
      else extra++;
    }
    round.extraEvents += extra;
    round.multiplierEvents += multipliers;
    round.extraDraws += extra * round.snapshot.extraDraws;
    round.multiplier += multipliers * round.snapshot.multiplierStep;
    const promotedCards = promotions * (round.snapshot.promotionCards ?? 0);
    round.qualityBoosts = (round.qualityBoosts ?? 0) + promotedCards;
    const item = { group: round.usedGroups, count, extraDraws: extra * round.snapshot.extraDraws,
      promotedCards, multiplierGain: multipliers * round.snapshot.multiplierStep };
    summaries.push(item);
    round.recentEvents.push(item);
    round.recentEvents = round.recentEvents.slice(-5);
    log(state, 'event_group', { roundId: round.id, ...item });
  }
  return summaries;
}
function rarityIndex(probabilities, rng) {
  const value = rng();
  let sum = 0;
  for (let i = 0; i < probabilities.length; i++) { sum += probabilities[i]; if (value < sum) return i; }
  return 4;
}
function rollPrize(p, multiplier, index, rng, promote = false) {
  const originalRarity = rarityIndex(p.probabilities, rng);
  const rarity = originalRarity < RARITIES.length - 1 && promote ? originalRarity + 1 : originalRarity;
  const range = RARITIES[rarity];
  const base = range.min + Math.floor(rng() * (range.max - range.min + 1));
  const critical = multiRoll(p.criticalRate, rng);
  const value = base * p.valueFactor * p.qualityFactor * (1 + p.criticalBonus * critical) * multiplier;
  const result = { rarity, base, critical, value, index };
  if (rarity !== originalRarity) result.upgradedFrom = originalRarity;
  return result;
}
function replayPrize(receipt, index) {
  if (!receipt.prizeStream || index < 0 || index >= receipt.count) return null;
  const { snapshot, seed } = receipt.prizeStream;
  // Each prize consumes two random values, plus one when the crit rate has a remainder.
  const calls = snapshot.criticalRate % 100 > 0 ? 3 : 2;
  const rng = { rng: (seed + Math.imul(index, Math.imul(calls, 0x6D2B79F5))) >>> 0 };
  return rollPrize(snapshot, receipt.multiplier, index, () => random(rng), receipt.promotedPrizes?.includes(index));
}
// Chunked exact settlement: large rewards remain random without allocating one DOM object per prize.
function* settlementSteps(round, rng) {
  const p = round.snapshot, count = (round.normalDraws + round.extraDraws) * p.quantity;
  if (!Number.isSafeInteger(count) || count <= 0) throw new Error('本轮奖品数量超出安全范围');
  const receipt = { id: round.id, count, draws: round.normalDraws + round.extraDraws,
    holdMs: round.holdMs, multiplier: round.multiplier, usedGroups: round.usedGroups,
    totalEvents: round.totalEvents, criticalPrizes: 0, criticalLayers: 0,
    rarityCounts: [0, 0, 0, 0, 0], rarityValue: [0, 0, 0, 0, 0], best: null, samples: [],
    credits: [], promotedPrizes: [], tallyIncome: 0, paidIncome: 0, revealed: [], income: 0 };
  const byRarity = round.holdMs >= p.intervalMs ? Array.from({ length: 5 }, () => []) : null;
  const bestByRarity = byRarity && count > CONFIG.showcaseThreshold ? Array(RARITIES.length).fill(null) : null;
  let peakCritical = null, bestPromoted = null;
  let sum = 0;
  for (let i = 0; i < count; i++) {
    const item = rollPrize(p, round.multiplier, i, rng, receipt.promotedPrizes.length < (round.qualityBoosts ?? 0));
    if (item.upgradedFrom !== undefined) receipt.promotedPrizes.push(i);
    const { rarity, critical, value } = item;
    receipt.rarityCounts[rarity]++;
    receipt.rarityValue[rarity] += value;
    receipt.criticalPrizes += critical > 0 ? 1 : 0;
    receipt.criticalLayers += critical;
    if (!receipt.best || value > receipt.best.value) receipt.best = item;
    if (bestByRarity) {
      if (!bestByRarity[rarity] || value > bestByRarity[rarity].value) bestByRarity[rarity] = item;
      if (critical >= 2 && (!peakCritical || critical > peakCritical.critical || (critical === peakCritical.critical && value > peakCritical.value))) peakCritical = item;
      if (item.upgradedFrom !== undefined && (!bestPromoted || value > bestPromoted.value)) bestPromoted = item;
    }
    if (receipt.samples.length < 16) receipt.samples.push(item);
    const prior = Math.floor(sum);
    sum += value;
    receipt.credits.push(Math.floor(sum) - prior);
    byRarity?.[rarity].push(i);
    if (i % 2000 === 1999) yield { processed: i + 1, total: count };
  }
  receipt.income = Math.floor(sum);
  if (byRarity) receipt.displayOrder = byRarity.reverse().flat();
  if (bestByRarity) receipt.showcase = [...new Set([receipt.best, peakCritical, bestPromoted, ...bestByRarity.reverse()]
    .filter(Boolean).map((prize) => prize.index))].slice(0, 5);
  if (!Number.isSafeInteger(receipt.income)) throw new Error('本轮收益超出当前原型的整数精度范围，请导出存档');
  return receipt;
}
function commitSettlement(state, receipt) {
  if (!state.round || state.round.id !== receipt.id || state.result) return false;
  if (!Number.isSafeInteger(state.balance + receipt.income) || !Number.isSafeInteger(state.lifetime + receipt.income))
    throw new Error('累计收益超出当前原型的整数精度范围，请导出存档');
  const stats = state.stats;
  stats.rounds++; stats.draws += receipt.draws; stats.prizes += receipt.count;
  stats.holdMs += receipt.holdMs; stats.groups += receipt.usedGroups; stats.events += receipt.totalEvents;
  stats.criticalPrizes += receipt.criticalPrizes;
  stats.bestRound = Math.max(stats.bestRound, receipt.income);
  stats.rarityCounts = stats.rarityCounts.map((n, i) => n + receipt.rarityCounts[i]);
  state.result = receipt;
  state.round = null;
  log(state, 'settlement', { roundId: receipt.id, income: receipt.income, lifetime: state.lifetime,
    count: receipt.count, holdMs: receipt.holdMs, usedGroups: receipt.usedGroups, totalEvents: receipt.totalEvents,
    promotedCards: receipt.promotedPrizes.length });
  return true;
}

function payResult(state, amount) {
  if (!amount) return;
  state.result.paidIncome += amount;
  state.balance += amount;
  state.lifetime += amount;
  if (!state.milestone && state.lifetime >= CONFIG.wealthGoal) {
    state.milestone = { activeMs: state.activeMs, lifetime: state.lifetime, stats: clone(state.stats), levels: clone(state.levels) };
    log(state, 'first_completion', { activeMs: state.activeMs });
  }
}

function revealPrize(state, index) {
  const result = state.result;
  if (!result || !Number.isInteger(index) || index < 0 || index >= result.count || result.revealed.includes(index)) return null;
  result.revealed.push(index);
  const amount = result.credits?.[index] ?? 0;
  result.tallyIncome += amount;
  log(state, 'prize_revealed', { roundId: result.id, prizeIndex: index, amount });
  return amount;
}
function settleRound(state) {
  if (!state.round || state.result) return null;
  const snapshot = state.round.snapshot;
  const stream = { rng: state.rng };
  const seed = stream.rng;
  const generator = settlementSteps(state.round, () => random(stream));
  let next = generator.next();
  while (!next.done) next = generator.next();
  next.value.prizeStream = { snapshot, seed };
  commitSettlement(state, next.value);
  state.rng = stream.rng;
  return next.value;
}
function closeResult(state) {
  if (!state.result) return false;
  const remaining = state.result.income - state.result.paidIncome;
  state.result.tallyIncome = state.result.income;
  payResult(state, remaining);
  log(state, 'result_closed', { roundId: state.result.id, amount: remaining, lifetime: state.lifetime });
  const { id, count, income, best, multiplier } = state.result;
  state.lastResult = { id, count, income, best, multiplier };
  state.result = null;
  return true;
}
function expectedPrize(p) {
  return RARITIES.reduce((sum, r, i) => sum + (r.min + r.max) / 2 * p.probabilities[i], 0)
    * p.valueFactor * p.qualityFactor * (1 + p.criticalBonus * p.criticalRate / 100);
}
function encodeSave(state) { return JSON.stringify(state); }
function decodeSave(json) {
  const s = JSON.parse(json);
  if (!s || s.version !== CONFIG.saveVersion || s.configVersion !== CONFIG.version) throw new Error('存档版本不兼容');
  for (const field of ['balance', 'lifetime', 'activeMs', 'rng', 'nextRoundId']) if (!safe(s[field])) throw new Error('存档数值无效');
  if (!Number.isSafeInteger(s.balance) || !Number.isSafeInteger(s.lifetime) || s.balance > s.lifetime) throw new Error('金币记录无效');
  for (const id of ['U4', 'U5']) {
    if (s.levels && !Object.hasOwn(s.levels, id)) s.levels[id] = 0;
  }
  for (const n of NODES) {
    const level = s.levels?.[n.id];
    if (!Number.isSafeInteger(level) || level < 0 || (n.max !== null && level > n.max)) throw new Error('技能等级无效');
  }
  if (!s.stats || !Array.isArray(s.stats.rarityCounts) || s.stats.rarityCounts.length !== 5 || !Array.isArray(s.logs) || !Array.isArray(s.stats.purchases)) throw new Error('统计记录无效');
  if (s.round && s.result) throw new Error('结算状态冲突');
  if (s.round) {
    const r = s.round;
    for (const key of ['id','holdMs','remainderMs','normalDraws','extraDraws','multiplier','usedGroups','totalEvents'])
      if (!safe(r[key])) throw new Error('蓄力记录无效');
    const { promotionWeight, promotionCards, earlyEventBoost, ...previous } = parameters(s);
    // A saved round keeps its original event curve and pool until opened.
    const actual = r.snapshot?.earlyEventBoost !== undefined
      ? { ...previous, promotionWeight, promotionCards, earlyEventBoost }
      : { ...previous, eventRate: previous.hold ? 25 + previous.luck * 2.5 : 0,
        ...(r.snapshot?.promotionWeight !== undefined ? { promotionWeight, promotionCards } : {}) };
    const legacyCriticalRate = s.levels.U2 ? actual.luck * 2 : 0;
    const originalSnapshot = { ...actual, criticalRate: r.snapshot?.criticalRate === legacyCriticalRate ? legacyCriticalRate : actual.criticalRate };
    if (JSON.stringify(r.snapshot) !== JSON.stringify(originalSnapshot) || r.usedGroups > actual.groupLimit || r.remainderMs >= actual.intervalMs || !Array.isArray(r.recentEvents)) throw new Error('本轮参数无效');
  }
  if (s.result) {
    const result = s.result;
    if (!Number.isSafeInteger(result.income) || !result.best || !Array.isArray(result.rarityCounts)) throw new Error('结算记录无效');
    // Previous saves credited the whole pack at opening. Keep their balances and receipt intact.
    result.paidIncome ??= result.income;
    result.revealed ??= [];
    if (!Number.isSafeInteger(result.paidIncome) || result.paidIncome < 0 || result.paidIncome > result.income || !Array.isArray(result.revealed)) throw new Error('到账记录无效');
    result.tallyIncome ??= result.revealed.reduce((total, index) => total + (result.credits?.[index] ?? 0), 0);
    if (!Number.isSafeInteger(result.tallyIncome) || result.tallyIncome < 0 || result.tallyIncome > result.income) throw new Error('翻牌记录无效');
  }
  return s;
}

return {multiRoll,qualityProbabilities,newGame,random,stageOf,parameters,chargeEventWeights,costOf,nodeStatus,buyUpgrade,startRound,advanceRound,rollPrize,replayPrize,settlementSteps,commitSettlement,revealPrize,settleRound,closeResult,expectedPrize,encodeSave,decodeSave};})();
modules['sound']=(()=>{
/**
 * 零外部音频文件的 Web Audio 实时音效合成器
 * 含铝箔揉捏、随手速变化的撕裂声、摇包验包声、悬念感应音与高罕翻牌和弦爆发
 */

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const BELL_PARTIALS = [[1, 1, 1], [3.95, 0.17, 0.22], [9.1, 0.05, 0.08]];
const COIN_PARTIALS = [[1, 1, 1], [1.47, .64, .72], [2.18, .27, .45], [2.93, .14, .31]];

function pentatonicFreq(step) {
  const scale = [0, 2, 4, 7, 9];
  const octave = Math.floor(step / 5);
  const midi = 72 + octave * 12 + scale[((step % 5) + 5) % 5];
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function createSoundController() {
  let ctx = null;
  let api = null;
  let muted = false;

  try {
    muted = localStorage.getItem('sueberry.trial.smkt-pack-muted') === '1';
  } catch {}

  function initAudio() {
    if (api) {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      ctx = new AudioCtx({ latencyHint: 'interactive' });
      const sr = ctx.sampleRate;
      const now = () => ctx.currentTime;

      const master = ctx.createGain();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -10;
      compressor.knee.value = 6;
      compressor.ratio.value = 8;
      compressor.attack.value = 0.002;
      compressor.release.value = 0.1;

      const reverb = ctx.createConvolver();
      const wet = ctx.createGain();
      wet.gain.value = 0.3;
      master.gain.value = muted ? 0 : 0.78;

      master.connect(compressor).connect(ctx.destination);
      reverb.connect(wet).connect(master);

      const buildBuffer = (channels, seconds, filler) => {
        const buf = ctx.createBuffer(channels, Math.floor(seconds * sr), sr);
        for (let ch = 0; ch < channels; ch++) filler(buf.getChannelData(ch));
        return buf;
      };

      const whiteNoise = buildBuffer(1, 2.0, (data) => {
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      });

      const foilCrackle = buildBuffer(1, 2.0, (data) => {
        for (let n = 0; n < 880; n++) {
          const offset = Math.floor(Math.random() * (data.length - 380));
          const amp = Math.pow(Math.random(), 2.9) * (Math.random() < 0.5 ? -1 : 1);
          const span = 28 + Math.floor(Math.random() * 240);
          for (let i = 0; i < span; i++) {
            data[offset + i] += amp * (Math.random() * 2 - 1) * Math.exp((-i / span) * 4.8);
          }
        }
      });

      reverb.buffer = buildBuffer(2, 0.85, (data) => {
        let lp = 0;
        for (let i = 0; i < data.length; i++) {
          const u = i / data.length;
          lp += (Math.random() * 2 - 1 - lp) * (0.48 - 0.4 * u);
          data[i] = lp * Math.pow(1 - u, 3);
        }
      });

      const route = (node, sendLevel = 0) => {
        node.connect(master);
        if (sendLevel > 0) {
          const send = ctx.createGain();
          send.gain.value = sendLevel;
          node.connect(send).connect(reverb);
        }
      };

      const envelope = (param, start, peak, attack, duration) => {
        param.setValueAtTime(0.0001, start);
        param.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + attack);
        param.exponentialRampToValueAtTime(0.0001, start + duration);
      };

      const playFilteredNoise = ({
        at = now(),
        buffer = whiteNoise,
        filterType = 'bandpass',
        freqStart = 1200,
        freqEnd = 2400,
        q = 0.9,
        gain = 0.1,
        attack = 0.004,
        dur = 0.15,
        send = 0,
        panStart = 0,
        panEnd = 0,
        smoothBell = false,
      }) => {
        const src = ctx.createBufferSource();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        const panner = ctx.createStereoPanner();

        src.buffer = buffer;
        src.loop = true;
        filter.type = filterType;
        filter.Q.value = q;
        filter.frequency.setValueAtTime(freqStart, at);
        filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), at + dur);

        if (smoothBell) {
          const curve = Float32Array.from({ length: 40 }, (_, i) => gain * Math.pow(Math.sin((Math.PI * i) / 39), 2));
          g.gain.setValueCurveAtTime(curve, at, dur);
        } else {
          envelope(g.gain, at, gain, attack, dur);
        }

        panner.pan.setValueAtTime(clamp(panStart, -1, 1), at);
        panner.pan.linearRampToValueAtTime(clamp(panEnd, -1, 1), at + dur);

        src.connect(filter).connect(g).connect(panner);
        route(panner, send);
        src.start(at, Math.random() * 1.5);
        src.stop(at + dur + 0.02);
      };

      const playToneContour = (baseFreq, points, { at = now(), gain = 0.06, attack = 0.008, vibrato = 0, send = 0.25, pan = 0, wave = 'triangle' } = {}) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const panner = ctx.createStereoPanner();
        const dur = points[points.length - 1][0] + 0.05;

        osc.type = wave;
        panner.pan.value = clamp(pan, -1, 1);
        for (const [sec, mult] of points) {
          if (sec === 0) osc.frequency.setValueAtTime(baseFreq * mult, at);
          else osc.frequency.exponentialRampToValueAtTime(baseFreq * mult, at + sec);
        }
        envelope(g.gain, at, gain, attack, dur);

        if (vibrato > 0) {
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 23;
          lfoGain.gain.value = baseFreq * vibrato;
          lfo.connect(lfoGain).connect(osc.frequency);
          lfo.start(at);
          lfo.stop(at + dur + 0.02);
        }

        osc.connect(g).connect(panner);
        route(panner, send);
        osc.start(at);
        osc.stop(at + dur + 0.02);
      };

      const playResonance = (freq, partials, { at = now(), gain = .09, dur = .45, send = .55, pan = 0, minLife = .03 } = {}) => {
        const g = ctx.createGain();
        const panner = ctx.createStereoPanner();
        g.gain.value = gain;
        panner.pan.value = clamp(pan, -1, 1);
        g.connect(panner);
        route(panner, send);

        for (const [frequencyRatio, amp, decayRatio] of partials) {
          const osc = ctx.createOscillator();
          const og = ctx.createGain();
          const life = Math.max(minLife, dur * decayRatio);
          osc.frequency.value = freq * frequencyRatio;
          envelope(og.gain, at, amp, 0.002, life);
          osc.connect(og).connect(g);
          osc.start(at);
          osc.stop(at + life + 0.02);
        }
      };

      const playBell = (freq, options) => playResonance(freq, BELL_PARTIALS, options);

      const playCoinDrop = ({ freq, gain, dur, pan = 0 }) => {
        const at = now();
        playFilteredNoise({
          at, freqStart: 6800, freqEnd: 3500, q: 1.1, gain: gain * .4,
          attack: .001, dur: .013, panStart: pan, panEnd: pan,
        });
        playResonance(freq, COIN_PARTIALS, { at, gain, dur, pan, send: .12, minLife: .015 });
      };

      const ripSource = ctx.createBufferSource();
      const ripBand = ctx.createBiquadFilter();
      const ripLowpass = ctx.createBiquadFilter();
      const ripGain = ctx.createGain();

      ripSource.buffer = foilCrackle;
      ripSource.loop = true;
      ripBand.type = 'bandpass';
      ripBand.Q.value = 0.65;
      ripLowpass.type = 'lowpass';
      ripLowpass.frequency.value = 6200;
      ripGain.gain.value = 0;

      ripSource.connect(ripBand).connect(ripLowpass).connect(ripGain);
      route(ripGain, 0.12);
      ripSource.start();

      let currentRip = 0;

      api = {
        setMuted(flag) {
          master.gain.setTargetAtTime(flag ? 0 : 0.78, now(), 0.015);
        },
        setRip(intensity) {
          const v = clamp(intensity, 0, 1);
          if (Math.abs(v - currentRip) < 0.01 && (v > 0 || currentRip === 0)) return;
          const t = now();
          const rising = v > currentRip;
          currentRip = v;
          ripGain.gain.setTargetAtTime(Math.pow(v, 0.8) * 0.16, t, rising ? 0.008 : 0.048);
          ripBand.frequency.setTargetAtTime(1750 + 2100 * v, t, 0.02);
          ripSource.playbackRate.setTargetAtTime(0.72 + 0.82 * v, t, 0.02);
        },
        grab() {
          playFilteredNoise({ buffer: foilCrackle, freqStart: 3100, freqEnd: 2100, q: 0.7, gain: 0.28, attack: 0.003, dur: 0.09 });
        },
        shake(maxRank = 2) {
          const t = now();
          playFilteredNoise({ at: t, buffer: foilCrackle, freqStart: 2400, freqEnd: 3600, q: 0.8, gain: 0.22, attack: 0.005, dur: 0.11, panStart: -0.35, panEnd: 0.35 });
          playFilteredNoise({ at: t + 0.08, buffer: foilCrackle, freqStart: 3200, freqEnd: 2000, q: 0.8, gain: 0.18, attack: 0.005, dur: 0.1, panStart: 0.35, panEnd: -0.2 });
          if (maxRank >= 4) {
            playBell(pentatonicFreq(maxRank === 5 ? 12 : 9), { at: t + 0.06, gain: 0.045, dur: 0.45, send: 0.8 });
          }
        },
        ouch() {
          playToneContour(1220, [[0, 0.84], [0.05, 1.26], [0.13, 1.02]], { gain: 0.05, vibrato: 0.04 });
        },
        relief() {
          const t = now();
          playToneContour(880, [[0, 1.1], [0.24, 0.62]], { at: t, gain: 0.05, send: 0.42 });
          playFilteredNoise({ at: t, freqStart: 1500, freqEnd: 680, q: 0.6, gain: 0.03, attack: 0.02, dur: 0.25 });
        },
        boing() {
          playToneContour(330, [[0, 0.82], [0.05, 1.58], [0.12, 0.86], [0.21, 1.24], [0.3, 1]], { gain: 0.11, send: 0.2 });
        },
        burst(isGodPack = false) {
          const t = now();
          playFilteredNoise({ at: t, freqStart: 4800, freqEnd: 1750, q: 0.9, gain: 0.15, attack: 0.002, dur: 0.1 });
          playToneContour(310, [[0, 0.8], [0.05, 3.3]], { at: t, gain: 0.28, send: 0.15 });
          playFilteredNoise({ at: t + 0.01, freqStart: 520, freqEnd: 3300, q: 0.8, gain: 0.09, attack: 0.2, dur: 0.68, send: 0.6 });
          const bellCount = isGodPack ? 9 : 4;
          for (let i = 0; i < bellCount; i++) {
            const step = (isGodPack ? 9 : 7) + Math.floor(Math.random() * 6);
            playBell(pentatonicFreq(step), {
              at: t + 0.08 + i * 0.055,
              gain: 0.032,
              dur: 0.42,
              send: 0.85,
              pan: Math.random() * 1.4 - 0.7,
            });
          }
        },
        swirl(duration) {
          playFilteredNoise({ freqStart: 720, freqEnd: 1850, q: 0.9, gain: 0.11, attack: duration * 0.38, dur: duration, send: 0.4, panStart: -0.65, panEnd: 0.55 });
        },
        cardLand(slotIndex) {
          const pan = (slotIndex - 2) * 0.18;
          playFilteredNoise({ freqStart: 2500, freqEnd: 1250, q: 0.6, gain: 0.065, attack: 0.002, dur: 0.05, panStart: pan, panEnd: pan });
        },
        cardTease(rarity, slotIndex) {
          const pan = (slotIndex - 2) * 0.18;
          const stepMap = { rare: 5, holo: 7, ultra: 9, secret: 11 };
          const step = stepMap[rarity] || 5;
          playBell(pentatonicFreq(step), { gain: 0.022, dur: 0.28, send: 0.75, pan });
        },
        chargeReady() {
          const t = now();
          [5, 8, 12].forEach((step, index) => {
            playBell(pentatonicFreq(step), { at: t + index * .075, gain: .065, dur: .42, send: .7 });
          });
        },
        goldTransferCoin() {
          playCoinDrop({
            freq: 1710 + Math.random() * 520, gain: .087 + Math.random() * .022,
            dur: .115, pan: Math.random() * .26 - .13,
          });
        },
        goldTransferLand() {
          playCoinDrop({ freq: 1800, gain: .129, dur: .165 });
        },
        cardFlip(rarity, slotIndex) {
          const t = now();
          const pan = (slotIndex - 2) * 0.18;
          // 翻牌破空声
          playFilteredNoise({ at: t, freqStart: 900, freqEnd: 2900, q: 0.75, gain: 0.11, attack: 0.008, dur: 0.14, panStart: pan, panEnd: pan });

          if (rarity === 'common') {
            playToneContour(520, [[0, 0.92], [0.05, 1.08]], { at: t + 0.03, gain: 0.032, pan, wave: 'sine' });
          } else if (rarity === 'rare') {
            playBell(pentatonicFreq(5), { at: t + 0.04, gain: 0.05, dur: 0.4, send: 0.6, pan });
            playBell(pentatonicFreq(7), { at: t + 0.10, gain: 0.045, dur: 0.45, send: 0.65, pan });
          } else if (rarity === 'holo') {
            [5, 7, 9].forEach((st, idx) => {
              playBell(pentatonicFreq(st), { at: t + 0.03 + idx * 0.055, gain: 0.055, dur: 0.52, send: 0.75, pan });
            });
          } else if (rarity === 'ultra') {
            playToneContour(196, [[0, 1], [0.22, 2]], { at: t, gain: 0.09, send: 0.5, pan, wave: 'triangle' });
            [5, 7, 9, 12].forEach((st, idx) => {
              playBell(pentatonicFreq(st), { at: t + 0.02 + idx * 0.055, gain: 0.07, dur: 0.7, send: 0.85, pan });
            });
          } else if (rarity === 'secret') {
            playToneContour(164.8, [[0, 1], [0.32, 2.5]], { at: t, gain: 0.11, send: 0.6, pan });
            playFilteredNoise({ at: t + 0.02, freqStart: 600, freqEnd: 4200, q: 0.9, gain: 0.09, attack: 0.08, dur: 0.55, send: 0.8 });
            [5, 7, 9, 11, 12, 14].forEach((st, idx) => {
              playBell(pentatonicFreq(st), { at: t + 0.02 + idx * 0.05, gain: 0.075, dur: 0.85, send: 0.92, pan: clamp(pan + (idx - 2.5) * 0.12, -1, 1) });
            });
          }
        },
        cardHover(slotIndex) {
          const pan = (slotIndex - 2) * 0.18;
          playFilteredNoise({ filterType: 'lowpass', freqStart: 760, freqEnd: 480, q: 0.32, gain: 0.04, smoothBell: true, dur: 0.2, panStart: pan, panEnd: pan });
        },
        packArrive() {
          const t = now();
          playFilteredNoise({ at: t, freqStart: 900, freqEnd: 2550, gain: 0.06, attack: 0.28, dur: 0.72, send: 0.4, panStart: 0.7, panEnd: 0 });
          playFilteredNoise({ at: t + 0.70, buffer: foilCrackle, freqStart: 3000, freqEnd: 2150, q: 0.7, gain: 0.15, attack: 0.003, dur: 0.09 });
          playToneContour(pentatonicFreq(3), [[0, 0.9], [0.05, 1.03]], { at: t + 0.76, gain: 0.048 });
          playToneContour(pentatonicFreq(5), [[0, 0.9], [0.06, 1.03]], { at: t + 0.85, gain: 0.048 });
        },
        click() {
          playToneContour(880, [[0, 0.9], [0.045, 1.14]], { gain: 0.04, send: 0 });
        },
      };
    } catch {
      api = null;
    }
  }

  for (const evt of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
    window.addEventListener(evt, initAudio, { capture: true, passive: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) api?.setRip(0);
  });

  return {
    get isMuted() {
      return muted;
    },
    toggleMute() {
      initAudio();
      muted = !muted;
      api?.setMuted(muted);
      if (!muted) api?.click();
      try {
        localStorage.setItem('sueberry.trial.smkt-pack-muted', muted ? '1' : '0');
      } catch {}
      return muted;
    },
    call(method, ...args) {
      try {
        window.__smktSfxHook?.(method, args);
        api?.[method]?.(...args);
      } catch {}
    },
  };
}

return {createSoundController};})();
modules['prism-progress']=(()=>{
const { CONFIG, RARITIES }=modules['game-config'];
const { CARD_POOL, RARITY_META }=modules['cards-config'];
const { newGame, decodeSave, encodeSave, startRound, settleRound, replayPrize }=modules['game-engine'];

const PAGE_SIZE = 5;
const numberFormat = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 });
const money = (value) => numberFormat.format(value);
const formatGold = (value) => '$' + money(value);
const pools = RARITIES.map(({ key }) => CARD_POOL.filter((card) => card.rarity === key));

function loadProgress() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (raw) return decodeSave(raw);
  } catch (error) {
    console.warn('无法读取幸运增量存档', error);
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (raw) localStorage.setItem(`${CONFIG.storageKey}-recovery`, raw);
    } catch {}
  }
  return newGame();
}

function saveProgress(state) {
  try { localStorage.setItem(CONFIG.storageKey, encodeSave(state)); return true; }
  catch { return false; }
}

function prizeEntry(receipt, index) {
  const prize = replayPrize(receipt, index) ?? (index === receipt.best.index ? receipt.best : receipt.samples.find((item) => item.index === index));
  if (!prize) return null;
  const pool = pools[prize.rarity];
  const styleSeed = (Math.imul(prize.index + 1, 2654435761) ^ Math.imul(receipt.id, 16319)) >>> 0;
  const def = pool[(styleSeed >>> 8) % pool.length];
  const threshold = prize.rarity === 0 ? 16 : 24;
  const foilVariant = styleSeed % 100 < threshold
    ? (styleSeed & 1 ? { key: 'reverse', label: '逆闪异画' } : { key: 'prism', label: '棱镜星尘' }) : null;
  return { def, foilVariant, prize, credit: receipt.credits?.[index] ?? prize.value };
}

function packResult(receipt, entries) {
  const topRarity = RARITIES[receipt.rarityCounts.findLastIndex((count) => count > 0)]?.key ?? 'common';
  return { entries, topRarity, maxRank: RARITY_META[topRarity].rank,
    isGodPack: receipt.count >= 5 && !receipt.rarityCounts[0] && !receipt.rarityCounts[1] };
}

function packPage(receipt, page = 0) {
  const first = page * PAGE_SIZE;
  const entries = [];
  for (let index = first; index < Math.min(first + PAGE_SIZE, receipt.count); index++) {
    const highlight = Math.min(2, receipt.count - 1);
    const best = receipt.best.index;
    const actual = receipt.displayOrder?.[index] ?? (index === highlight ? best : index === best ? highlight : index);
    const entry = prizeEntry(receipt, actual);
    if (entry) entries.push(entry);
  }
  return packResult(receipt, entries);
}

function showsRepresentativePack(receipt) {
  return Boolean(receipt?.prizeStream && !receipt.displayPage && receipt.holdMs >= receipt.prizeStream.snapshot.intervalMs && receipt.count > CONFIG.showcaseThreshold);
}

function representativePack(receipt) {
  const candidates = new Set(receipt.showcase ?? [receipt.best.index]);
  for (let i = 0; candidates.size < PAGE_SIZE && i < receipt.count; i++) candidates.add(receipt.displayOrder?.[i] ?? i);
  const entries = [...candidates].map((index) => prizeEntry(receipt, index)).filter(Boolean);
  entries.sort((a, b) => b.prize.rarity - a.prize.rarity || b.credit - a.credit);
  return packResult(receipt, entries);
}

function visiblePrizeCount(receipt) {
  return receipt.prizeStream ? receipt.count : Math.min(receipt.count, receipt.samples.length);
}

function previewPack(state) {
  if (state.result) return packPage(state.result);
  const trial = { ...state, stats: structuredClone(state.stats), round: structuredClone(state.round), logs: [] };
  if (!trial.round) startRound(trial);
  return packPage(settleRound(trial));
}

return {PAGE_SIZE,money,formatGold,loadProgress,saveProgress,prizeEntry,packPage,showsRepresentativePack,representativePack,visiblePrizeCount,previewPack};})();
const playPack=()=>{
const { PACK_BRAND, PACK_THEMES, RARITY_META, MASCOT_CONFIG, CARD_POOL }=modules['cards-config'];
const { createSoundController }=modules['sound'];
const { CONFIG, RARITIES, NODE_BY_ID }=modules['game-config'];
const { parameters, startRound, advanceRound, settleRound, revealPrize, closeResult }=modules['game-engine'];
const { PAGE_SIZE, money, formatGold, loadProgress, saveProgress, packPage, representativePack, showsRepresentativePack, visiblePrizeCount }=modules['prism-progress'];

const incremental = document.body.hasAttribute('data-incremental');
const progress = incremental ? loadProgress() : null;
const GOLD_TRANSFER_MS = 620;
let chargeAt = null;
let progressTick = performance.now();
let lastProgressSave = progressTick;
let resultPage = progress?.result?.displayPage ?? 0;
let payoutAnimation = null;
let chargeBadgeWidth = 0;
let chargeBadgeHeight = 0;
let chargeKey = null;
let openPointerId = null;
let settling = false;
let progressChangedElsewhere = false;
const valueTimers = new Set();
const $ = (sel) => document.querySelector(sel);
function persistProgress() { if (!progressChangedElsewhere) saveProgress(progress); }
if (incremental) {
  $('#stageGold').textContent = formatGold(progress.balance);
  for (let index = 0; index < 16; index++) {
    const streak = document.createElement('i');
    streak.style.setProperty('--ray-angle', `${index * 22.5}deg`);
    streak.style.setProperty('--ray-delay', `${-(index % 7) * .14}s`);
    $('#chargeLight').append(streak);
  }
}

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const rand = (min, max) => min + Math.random() * (max - min);
const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];

const stageEl = $('#stage');
const scene = $('#scene');
const pack = $('#pack');
const packAura = $('#packAura');
const tearFlap = $('#tearFlap');
const grabZone = $('#grabZone');
const groundShadow = $('#groundShadow');
const shakeBtn = $('#shakeBtn');
const flipAllBtn = $('#flipAllBtn');
const continueCardsBtn = $('#continueCardsBtn');
const againBtn = $('#againBtn');
const muteBtn = $('#muteBtn');
const themeModeBtn = $('#themeModeBtn');
const themeModeLabel = $('#themeModeLabel');
const gestureHint = $('#gestureHint');
const liveStatus = $('#liveStatus');
const lightJet = $('#lightJet');
const jetAnchor = $('#jetAnchor');
const confettiCanvas = $('#confettiCanvas');
const ctx2d = confettiCanvas.getContext('2d');

const binderBtn = $('#binderBtn');
const binderCountEl = $('#binderCount');
const pityBadge = $('#pityBadge');
const pityTextEl = $('#pityText');
const pityPips = [...pityBadge.querySelectorAll('.pity-pip')];
const luckBtn = $('#luckBtn');
const luckLabel = $('#luckLabel');
const pullBanner = $('#pullBanner');
const bannerKicker = $('#bannerKicker');
const bannerTitle = $('#bannerTitle');

const binderModal = $('#binderModal');
const binderBackdrop = $('#binderBackdrop');
const binderGrid = $('#binderGrid');
const binderStatsText = $('#binderStatsText');
const closeBinderBtn = $('#closeBinderBtn');
const resetBinderBtn = $('#resetBinderBtn');

const pouchFaces = [...pack.querySelectorAll(':scope > .pouch-face')];
const bodyLip = $('#bodyLip');
const editionTag = $('#editionTag');
const mascotSlot = $('#mascotSlot');

// 初始化品牌文案
$('#brandLogo').textContent = PACK_BRAND.logo;
$('#backLogo').textContent = PACK_BRAND.logo;
$('#tearLabel').textContent = incremental ? 'PRISM · OPEN' : PACK_BRAND.tearHint;
$('#footLeft').textContent = PACK_BRAND.footerLeft;
$('#footRight').textContent = PACK_BRAND.footerRight;
$('#microSpec').textContent = PACK_BRAND.microSpec;
$('#backBlurb').innerHTML = PACK_BRAND.backHeadline.replace(/\n/g, '<br>');
$('#backSpec').textContent = PACK_BRAND.backSpec;

const sound = createSoundController();
muteBtn.setAttribute('aria-pressed', String(sound.isMuted));
muteBtn.addEventListener('click', () => {
  const nowMuted = sound.toggleMute();
  muteBtn.setAttribute('aria-pressed', String(nowMuted));
});

/* ---------- 舞台灯光主题切换（默认暗房聚光 / 可切换白昼展台） ---------- */
const LIGHT_STORAGE_KEY = 'sueberry.trial.smkt-pack-lighting';
function applyStudioLight(mode) {
  const next = mode === 'day' ? 'day' : 'dark';
  document.documentElement.dataset.studioLight = next;
  themeModeLabel.textContent = next === 'dark' ? '暗房聚光' : '白昼展台';
  try {
    localStorage.setItem(LIGHT_STORAGE_KEY, next);
  } catch {}
}
try {
  const savedLight = localStorage.getItem(LIGHT_STORAGE_KEY);
  applyStudioLight(savedLight === 'day' ? 'day' : 'dark');
} catch {
  applyStudioLight('dark');
}
themeModeBtn.addEventListener('click', () => {
  sound.call('click');
  const current = document.documentElement.dataset.studioLight;
  applyStudioLight(current === 'dark' ? 'day' : 'dark');
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

/* ---------- 图鉴存档与保底状态（localStorage 持久化） ---------- */
const STORAGE_KEY = 'sueberry.trial.smkt-pack-binder-v2';
const PITY_THRESHOLD = 3; // 每 3 包必出 Ultra / Secret

const FOIL_VARIANTS = [
  { key: 'reverse', label: '逆闪异画' },
  { key: 'prism', label: '棱镜星尘' },
];

function loadBinderState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && typeof raw === 'object' && raw.owned) {
      return {
        packsOpened: Number(raw.packsOpened) || 0,
        pitySinceUltra: Number(raw.pitySinceUltra) || 0,
        owned: raw.owned,
      };
    }
  } catch {}
  return { packsOpened: 0, pitySinceUltra: 0, owned: {} };
}

let binderState = loadBinderState();
let luckArmed = false;
let currentPackRoll = null; // { entries: [{ def, foilVariant }], isGodPack, maxRank, topRarity }
let bannerHideTimer = null;
let peekAuraTimer = null;

function saveBinderState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(binderState));
  } catch {}
}

function recordCardUnlock(def, foilVariant) {
  const prev = binderState.owned[def.id];
  const isNew = !prev;
  const entry = prev || { count: 0, foils: [] };
  entry.count += 1;
  if (foilVariant && !entry.foils.includes(foilVariant.label)) {
    entry.foils.push(foilVariant.label);
  }
  binderState.owned[def.id] = entry;
  saveBinderState();
  updateHud();
  return isNew;
}

function updateHud() {
  const unlockedCount = Object.keys(binderState.owned).length;
  binderCountEl.textContent = `${unlockedCount} / ${CARD_POOL.length}`;
  binderBtn.style.setProperty('--binder-pct', `${Math.round((unlockedCount / CARD_POOL.length) * 100)}%`);

  if (incremental) {
    const groups = progress.round;
    pityBadge.hidden = !groups?.snapshot.hold || chargeAt === null;
    if (!pityBadge.hidden) pityTextEl.textContent = `事件${groups.usedGroups}/${groups.snapshot.groupLimit}`;
    return;
  }

  const remaining = Math.max(1, PITY_THRESHOLD - binderState.pitySinceUltra);
  const isGodReady = luckArmed || Boolean(currentPackRoll?.isGodPack);

  if (isGodReady) {
    pityTextEl.textContent = '欧皇全闪包';
    pityBadge.classList.add('pity-ready');
    pityPips.forEach((pip) => pip.classList.add('active'));
  } else if (remaining === 1) {
    pityTextEl.textContent = '本包必出金';
    pityBadge.classList.add('pity-ready');
    pityPips.forEach((pip) => pip.classList.add('active'));
  } else {
    const litCount = clamp(PITY_THRESHOLD - remaining + 1, 1, PITY_THRESHOLD);
    pityTextEl.textContent = `${remaining} 包内必金`;
    pityBadge.classList.remove('pity-ready');
    pityPips.forEach((pip, i) => pip.classList.toggle('active', i < litCount));
  }

  luckBtn.setAttribute('aria-pressed', String(luckArmed));
  luckLabel.textContent = luckArmed ? '欧皇已装填' : '欧皇待命';
}

function showPullBanner(kicker, title, durationMs = 2900) {
  clearTimeout(bannerHideTimer);
  bannerKicker.textContent = kicker;
  bannerTitle.textContent = title;
  pullBanner.hidden = false;
  bannerHideTimer = setTimeout(() => {
    pullBanner.hidden = true;
  }, durationMs);
}

/* ---------- 抽卡权重与欧皇包生成器 ---------- */
const POOL_BY_RARITY = {
  common: CARD_POOL.filter((c) => c.rarity === 'common'),
  rare: CARD_POOL.filter((c) => c.rarity === 'rare'),
  holo: CARD_POOL.filter((c) => c.rarity === 'holo'),
  ultra: CARD_POOL.filter((c) => c.rarity === 'ultra'),
  secret: CARD_POOL.filter((c) => c.rarity === 'secret'),
};

function rollRarityByWeights(weights) {
  const total = weights.reduce((acc, [, w]) => acc + w, 0);
  let r = Math.random() * total;
  for (const [key, w] of weights) {
    r -= w;
    if (r <= 0) return key;
  }
  return weights[weights.length - 1][0];
}

function generatePackRoll({ forceGod = false } = {}) {
  const isGodPack = forceGod || Math.random() < 0.08;
  const hitPity = binderState.pitySinceUltra >= PITY_THRESHOLD - 1;
  const usedIds = new Set();

  const pickFromRarity = (rarity) => {
    const pool = POOL_BY_RARITY[rarity] || CARD_POOL;
    const fresh = pool.filter((c) => !usedIds.has(c.id));
    const chosen = pickOne(fresh.length ? fresh : pool);
    usedIds.add(chosen.id);
    return chosen;
  };

  let defs = [];
  if (isGodPack) {
    // 欧皇全闪包：5 张全为 Holo / Ultra / Secret，且至少含 1 张 Secret 或双 Ultra
    const rarities = [
      'holo',
      'holo',
      Math.random() < 0.65 ? 'ultra' : 'holo',
      'ultra',
      Math.random() < 0.72 ? 'secret' : 'ultra',
    ];
    defs = rarities.map(pickFromRarity);
  } else {
    // 常规 5 卡包：前 3 槽常规/偶发升阶 + 第 4 槽保底 Rare+ + 第 5 槽命中位（Holo / Ultra / Secret）
    const slot1 = pickFromRarity(rollRarityByWeights([['common', 78], ['rare', 22]]));
    const slot2 = pickFromRarity(rollRarityByWeights([['common', 74], ['rare', 22], ['holo', 4]]));
    const slot3 = pickFromRarity(rollRarityByWeights([['common', 68], ['rare', 25], ['holo', 7]]));
    const slot4 = pickFromRarity(rollRarityByWeights([['rare', 72], ['holo', 22], ['ultra', 6]]));
    const hitRarity = hitPity
      ? rollRarityByWeights([['ultra', 72], ['secret', 28]])
      : rollRarityByWeights([['holo', 54], ['ultra', 34], ['secret', 12]]);
    const slot5 = pickFromRarity(hitRarity);
    defs = [slot1, slot2, slot3, slot4, slot5];
  }

  // 打乱槽位但让最高罕偏向中间位置（第 2~4 槽）更有戏剧感
  const sorted = [...defs].sort((a, b) => RARITY_META[a.rarity].rank - RARITY_META[b.rarity].rank);
  const topCard = sorted.pop();
  const rest = sorted.sort(() => Math.random() - 0.5);
  const centerIdx = Math.floor(rand(1, 4));
  rest.splice(centerIdx, 0, topCard);

  const entries = rest.map((def) => {
    const foilChance = isGodPack ? 0.55 : def.rarity === 'common' ? 0.16 : 0.24;
    const foilVariant = Math.random() < foilChance ? pickOne(FOIL_VARIANTS) : null;
    return { def, foilVariant };
  });

  let maxRank = 1;
  let topRarity = 'common';
  for (const e of entries) {
    const rk = RARITY_META[e.def.rarity].rank;
    if (rk > maxRank) {
      maxRank = rk;
      topRarity = e.def.rarity;
    }
  }

  return { entries, isGodPack, maxRank, topRarity };
}

/* ---------- 角色表情矢量生成 ---------- */
function eyeSvg() {
  return `<svg class="rig-pupil" viewBox="0 0 24 28" aria-hidden="true">
    <ellipse cx="12" cy="14" rx="9.5" ry="11.5" fill="#1b1417"/>
    <circle cx="8.5" cy="9.5" r="3.3" fill="#ffffff"/>
    <circle cx="15.5" cy="18.2" r="1.4" fill="#ffffff" fill-opacity="0.85"/>
  </svg>`;
}

function mouthSvg() {
  return `<svg viewBox="0 0 28 14" width="100%" height="100%" aria-hidden="true">
    <path d="M4 4.5 Q14 13 24 4.5" fill="none" stroke="#1b1417" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`;
}

function joyOverlaySvg(rig) {
  const lx = rig.eyeLeft.x + rig.eyeLeft.size * 0.5;
  const ly = rig.eyeLeft.y + rig.eyeLeft.size * 0.55;
  const rx = rig.eyeRight.x + rig.eyeRight.size * 0.5;
  const ry = rig.eyeRight.y + rig.eyeRight.size * 0.55;
  const mx = rig.mouth.x + rig.mouth.width * 0.5;
  const my = rig.mouth.y + 1.5;
  const r = rig.eyeLeft.size * 0.48;
  return `<svg class="rig-joy" viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="${(lx - r * 0.9).toFixed(1)}" cy="${(ly + r * 1.05).toFixed(1)}" rx="${(r * 0.85).toFixed(1)}" ry="${(r * 0.48).toFixed(1)}" fill="#ff6b8b" fill-opacity="0.45"/>
    <ellipse cx="${(rx + r * 0.9).toFixed(1)}" cy="${(ry + r * 1.05).toFixed(1)}" rx="${(r * 0.85).toFixed(1)}" ry="${(r * 0.48).toFixed(1)}" fill="#ff6b8b" fill-opacity="0.45"/>
    <path d="M${(lx - r).toFixed(1)} ${(ly + r * 0.2).toFixed(1)} Q${lx.toFixed(1)} ${(ly - r * 1.05).toFixed(1)} ${(lx + r).toFixed(1)} ${(ly + r * 0.2).toFixed(1)}" fill="none" stroke="#1b1417" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M${(rx - r).toFixed(1)} ${(ry + r * 0.2).toFixed(1)} Q${rx.toFixed(1)} ${(ry - r * 1.05).toFixed(1)} ${(rx + r).toFixed(1)} ${(ry + r * 0.2).toFixed(1)}" fill="none" stroke="#1b1417" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M${(mx - 4.2).toFixed(1)} ${my.toFixed(1)} Q${mx.toFixed(1)} ${(my + 6.2).toFixed(1)} ${(mx + 4.2).toFixed(1)} ${my.toFixed(1)} Z" fill="#d9385a" stroke="#1b1417" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`;
}

function ouchOverlaySvg(rig) {
  const lx = rig.eyeLeft.x + rig.eyeLeft.size * 0.5;
  const ly = rig.eyeLeft.y + rig.eyeLeft.size * 0.55;
  const rx = rig.eyeRight.x + rig.eyeRight.size * 0.5;
  const ry = rig.eyeRight.y + rig.eyeRight.size * 0.55;
  const mx = rig.mouth.x + rig.mouth.width * 0.5;
  const my = rig.mouth.y + 2.2;
  const s = rig.eyeLeft.size * 0.46;
  return `<svg class="rig-ouch" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M${(lx - s).toFixed(1)} ${(ly - s * 0.75).toFixed(1)} L${(lx + s * 0.85).toFixed(1)} ${ly.toFixed(1)} L${(lx - s).toFixed(1)} ${(ly + s * 0.75).toFixed(1)}" fill="none" stroke="#1b1417" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${(rx + s).toFixed(1)} ${(ry - s * 0.75).toFixed(1)} L${(rx - s * 0.85).toFixed(1)} ${ry.toFixed(1)} L${(rx + s).toFixed(1)} ${(ry + s * 0.75).toFixed(1)}" fill="none" stroke="#1b1417" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M${(mx - 4.6).toFixed(1)} ${(my + 1.2).toFixed(1)} Q${(mx - 2.3).toFixed(1)} ${(my - 1.6).toFixed(1)} ${mx.toFixed(1)} ${(my + 1.2).toFixed(1)} T${(mx + 4.6).toFixed(1)} ${(my + 1.2).toFixed(1)}" fill="none" stroke="#1b1417" stroke-width="2.2" stroke-linecap="round"/>
  </svg>
  <svg class="rig-sweat" style="left:${rig.sweat.x}%;top:${rig.sweat.y}%;width:${rig.sweat.width}%" viewBox="0 0 20 28" aria-hidden="true">
    <path d="M10 1 C10 1 18 12 18 18.5 A8 8 0 1 1 2 18.5 C2 12 10 1 10 1 Z" fill="#5ce1ff" stroke="#1b6ca8" stroke-width="1.4"/>
    <ellipse cx="7.2" cy="17" rx="2" ry="3.2" fill="#ffffff" fill-opacity="0.8"/>
  </svg>`;
}

function buildRigMarkup(rig, { withShadow = false, withOuch = false, withJoy = false } = {}) {
  const shadow = withShadow ? `<img class="char-drop-shadow" src="${rig.image}" alt="">` : '';
  const body = `<img class="char-body" src="${rig.image}" alt="">`;
  if (rig.rigged === false) return shadow + body;

  const eyeL = `<i class="rig-eye" style="left:${rig.eyeLeft.x}%;top:${rig.eyeLeft.y}%;width:${rig.eyeLeft.size}%">${eyeSvg()}</i>`;
  const eyeR = `<i class="rig-eye" style="left:${rig.eyeRight.x}%;top:${rig.eyeRight.y}%;width:${rig.eyeRight.size}%">${eyeSvg()}</i>`;
  const mouth = `<i class="rig-mouth" style="left:${rig.mouth.x}%;top:${rig.mouth.y}%;width:${rig.mouth.width}%">${mouthSvg()}</i>`;
  const joy = withJoy ? joyOverlaySvg(rig) : '';
  const ouch = withOuch ? ouchOverlaySvg(rig) : '';
  return shadow + body + eyeL + eyeR + mouth + joy + ouch;
}

function triggerBlink(eyeElements, count = 1) {
  for (const el of eyeElements) {
    el.animate(
      [{ scale: '1 1' }, { scale: '1 0.08' }, { scale: '1 1' }],
      { duration: 165, iterations: count, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }
    );
  }
}

// 装配封面吉祥物并预解码全部贴图
mascotSlot.innerHTML = buildRigMarkup(MASCOT_CONFIG, { withShadow: true, withOuch: true });
const packEyes = [...mascotSlot.querySelectorAll('.rig-eye')];
const packPupils = [...mascotSlot.querySelectorAll('.rig-pupil')];

const preloadedImages = [
  'assets/brand/simplemkt-wordmark-reverse.png',
  'assets/brand/simplemkt-wordmark.png',
  'assets/brand/stage-optical-dark.webp',
  'assets/brand/stage-optical-light.webp',
  MASCOT_CONFIG.image,
  ...CARD_POOL.flatMap((c) => [c.fullArtImage, c.character?.image].filter(Boolean)),
].map((src) => {
  const img = new Image();
  img.src = src;
  img.decode?.().catch(() => {});
  return img;
});
void preloadedImages;

/* ---------- 阻尼弹簧求解器 ---------- */
class SpringValue {
  constructor(initial = 0, response = 0.5, bounce = 0) {
    this.x = initial;
    this.to = initial;
    this.v = 0;
    this.configure(response, bounce);
  }
  configure(response, bounce = 0) {
    const omega = (2 * Math.PI) / response;
    this.k = omega * omega;
    this.c = (4 * Math.PI * (1 - bounce)) / response;
    return this;
  }
  step(dt) {
    this.v += (this.k * (this.to - this.x) - this.c * this.v) * dt;
    this.x += this.v * dt;
  }
}

function createSpringGroup(initObj, response, bounce) {
  const out = {};
  for (const [k, val] of Object.entries(initObj)) {
    out[k] = new SpringValue(val, response, bounce);
  }
  return out;
}

/* ---------- 袋身圆润侧边切片 ---------- */
const polyFromPoints = (pts) => `polygon(${pts.map(([x, y]) => `${(+x).toFixed(2)}% ${(+y).toFixed(2)}%`).join(',')})`;
const mirrorPointsX = (pts) => pts.map(([x, y]) => [100 - x, y]);

const gussetSlices = [];
for (const sideSign of [-1, 1]) {
  for (const angleDeg of [80, 60, 40, 20, 0, -20, -40, -60, -80]) {
    const rad = (angleDeg * Math.PI) / 180;
    const depthRatio = (1 - Math.sin(rad)) / 2;
    const baseW = 4;
    const bulgeW = 5 * Math.cos(rad);
    const el = document.createElement('i');
    const curve = Array.from({ length: 13 }, (_, i) => [
      ((baseW + bulgeW * Math.pow(Math.sin((Math.PI * i) / 12), 0.8)) / (baseW + bulgeW)) * 100,
      (i / 12) * 100,
    ]);
    const shape = [[0, 0], ...curve, [0, 100]];
    const mixTone = sideSign > 0 ? `#000 ${(10 + depthRatio * 40).toFixed(0)}%` : `#fff ${(45 * (1 - depthRatio)).toFixed(0)}%`;
    const topInset = 11.5 + depthRatio * 13;

    el.className = 'gusset-slice';
    el.style.cssText =
      `${sideSign > 0 ? 'left' : 'right'}:calc(50% + var(--pack-w)*0.476 - ${baseW}px);` +
      `width:${(baseW + bulgeW).toFixed(2)}px;` +
      `top:${topInset.toFixed(2)}%;bottom:${topInset.toFixed(2)}%;` +
      `transform:translateZ(calc(var(--pack-depth)*${(Math.sin(rad) / 2).toFixed(3)}));` +
      `clip-path:${polyFromPoints(sideSign > 0 ? shape : mirrorPointsX(shape))};` +
      `background:color-mix(in srgb, var(--pack-color), ${mixTone});`;

    pack.insertBefore(el, tearFlap);
    gussetSlices.push({ el, sideSign, defaultTop: topInset });
  }
}

/* ---------- 封口随机反光折痕与底部褶皱阴影 ---------- */
const inlineSvgUrl = (inner) =>
  `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>${inner}</svg>")`;

function randomizeFoilShading(styleTarget) {
  const fmt = (n) => n.toFixed(2);
  let streaks = '';
  for (let x = 0; x < 100; ) {
    const w = rand(0.5, 2.5);
    streaks += `<rect x='${fmt(x)}' y='6.8' width='${fmt(w)}' height='${fmt(rand(3.2, 8.4))}' fill='url(%23g)' fill-opacity='${fmt(rand(0.08, 0.42))}'/>`;
    x += w + rand(0, 1.4);
  }
  let foldPath = 'M0 93.2V91.6';
  for (let x = 0; x < 100; ) {
    const w = rand(2.5, 6.8);
    const peak = x + w * rand(0.35, 0.65);
    x = Math.min(100, x + w);
    foldPath += `Q${fmt(peak)} ${fmt(rand(86.6, 90.0))} ${fmt(x)} ${fmt(rand(91.1, 91.7))}`;
  }

  styleTarget.setProperty(
    '--foil-shine',
    inlineSvgUrl(
      `<linearGradient id='g' x2='0' y2='1'><stop stop-color='%23fff' stop-opacity='.72'/><stop offset='1' stop-color='%23fff' stop-opacity='0'/></linearGradient>` +
      `<filter id='b'><feGaussianBlur stdDeviation='.28 .5'/></filter><g filter='url(%23b)'>${streaks}</g>`
    )
  );
  styleTarget.setProperty(
    '--foil-shade',
    inlineSvgUrl(`<filter id='b'><feGaussianBlur stdDeviation='.35 .24'/></filter><path d='${foldPath}V93.2Z' fill-opacity='.11' filter='url(%23b)'/>`)
  );
}

/* ---------- 96 段可偏折锯齿撕裂几何 + 12 段卷曲封条 ---------- */
const TEAR_BASE_Y = 10.6;
const TEAR_SEGMENTS = 96;
const STRIP_SLICES = isCoarsePointer ? 8 : 12;
const TEAR_MIN_Y = 8.0;
const TEAR_MAX_Y = 19.5;

const stripSegments = Array.from({ length: STRIP_SLICES }, () => {
  const el = document.createElement('div');
  el.className = 'strip-segment';
  el.hidden = true;
  el.innerHTML =
    `<div class="pouch-face front"><span class="tear-label">${PACK_BRAND.tearHint}</span><i class="foil-lip"></i><i class="curl-shade"></i></div>` +
    `<div class="pouch-face foil-lining"><i class="curl-shade"></i></div>`;
  tearFlap.append(el);
  const [frontEl, liningEl] = el.children;
  return {
    el,
    frontEl,
    liningEl,
    lipEl: frontEl.querySelector('.foil-lip'),
    frontShade: frontEl.querySelector('.curl-shade'),
    backShade: liningEl.querySelector('.curl-shade'),
    locked: false,
  };
});

let tearVertices = [];
let curlTightness = 1;

function applyVertexBend(vert, bendOffset) {
  vert[5] = bendOffset;
  vert[1] = clamp(vert[2] + bendOffset, TEAR_MIN_Y, TEAR_MAX_Y) + vert[3];
}

function generateTearLine() {
  curlTightness = rand(0.7, 1.38);
  const slope = rand(-7.0, 7.0);
  const arch = rand(-2.8, 2.8);
  const waveFreq = rand(1.6, 3.4);
  const wavePhase = rand(0, Math.PI * 2);
  const waveAmp = rand(0.3, 1.05);
  const startY = rand(10.6, 13.8);
  let drift = 0;

  tearVertices = Array.from({ length: TEAR_SEGMENTS + 1 }, (_, i) => {
    const x = (i / TEAR_SEGMENTS) * 100;
    const normX = x / 50 - 1;
    drift = clamp(drift + rand(-0.24, 0.24) + (Math.random() < 0.05 ? rand(-1.4, 1.4) : 0), -2.1, 2.1);
    const px = i > 0 && i < TEAR_SEGMENTS ? x + rand(-0.28, 0.28) : x;
    const baseY = startY + slope * normX + arch * (1 - normX * normX) + waveAmp * Math.sin(normX * waveFreq * Math.PI + wavePhase) + drift;
    const microTooth = rand(-0.4, 0.4) + (Math.random() < 0.14 ? rand(-1.15, 1.15) : 0);
    const lipWidth = Math.random() < 0.12 ? rand(1.2, 2.05) : rand(0.36, 1.08);
    const v = [px, 0, baseY, microTooth, lipWidth, 0];
    applyVertexBend(v, 0);
    return v;
  });
}

function tearYAt(xPercent) {
  const f = (clamp(xPercent, 0, 100) / 100) * TEAR_SEGMENTS;
  const idx = Math.min(TEAR_SEGMENTS - 1, Math.floor(f));
  return tearVertices[idx][1] + (tearVertices[idx + 1][1] - tearVertices[idx][1]) * (f - idx);
}

function steerRemainingTear(steerSlope, progress, dir) {
  const pivotIdx = clamp(Math.round((dir > 0 ? progress : 1 - progress) * TEAR_SEGMENTS), 0, TEAR_SEGMENTS);
  for (let i = pivotIdx + dir; i >= 0 && i <= TEAR_SEGMENTS; i += dir) {
    const dist = (Math.abs(i - pivotIdx) * 100) / TEAR_SEGMENTS;
    applyVertexBend(tearVertices[i], tearVertices[pivotIdx][5] + steerSlope * dist);
  }
}

const buildLipBand = (pts, dirSign) => [
  ...pts,
  ...pts.slice().reverse().map((q) => [q[0], q[1] + dirSign * q[4]]),
];

/* ---------- 舞台状态变量 ---------- */
const packPose = createSpringGroup({ x: 0, y: 0, rx: 0, ry: 0, rz: 0 }, 0.7, 0.28);
const pupilOffset = createSpringGroup({ x: 0, y: 0 }, 0.18, 0.3);
const tearState = {
  p: new SpringValue(0, 0.1),
  zAngle: new SpringValue(0, 0.28, 0.35),
  xAngle: new SpringValue(0, 0.3, 0.2),
  dir: 1,
  prevP: 0,
};
const squeezeSpring = new SpringValue(0, 0.3, 0.45);
const jetGlowSpring = new SpringValue(0, 0.5);

const pointer = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  prevX: window.innerWidth / 2,
  inside: false,
  down: false,
  isTouch: false,
  tapped: false,
};

let stageState = 'enter';
let currentTheme = null;
let enterTimer = null;
let dragSession = null;
let didDragMove = false;
let openedByKeyboard = false;
let packFall = null;
let stripFlight = null;
let jetAnchorFrozen = { y: 0, rx: 0, ry: 0, rz: 0, sq: 0 };
let cards = [];
let zoomedCard = null;
let showcaseCard = null;
let confettiBits = [];
let sparkParticles = [];
let shockRings = [];
let confettiDirty = false;
let clockSec = 0;
let lastFrameMs = performance.now();
let openedAtSec = 0;
let orbitStartedAt = 0;
let nextBlinkSec = 2.4;
let nextIdleNudgeSec = 5.0;
let lastShakeAtSec = -2;
let pointerShakeEnergy = 0;
let sparkCarry = 0;
let packWidth = 280;
let packHeight = 406;

function measureStage() {
  packWidth = pack.offsetWidth || 280;
  packHeight = pack.offsetHeight || 406;
  const dpr = Math.min(isCoarsePointer ? 1.5 : 2, window.devicePixelRatio || 1);
  confettiCanvas.width = Math.floor(window.innerWidth * dpr);
  confettiCanvas.height = Math.floor(window.innerHeight * dpr);
}

function updateTearClips(p) {
  const d = tearState.dir;
  const tipX = d > 0 ? p * 100 : 100 - p * 100;
  const tipY = tearYAt(tipX);
  const tipVert = [tipX, tipY, 0, 0, 0];

  const tornPart = tearVertices.filter(([x]) => (d > 0 ? x < tipX : x > tipX));
  const bodyPoly =
    d > 0
      ? [[tipX, 0], [100, 0], [100, 100], [0, 100], ...tornPart, [tipX, tipY]]
      : [[0, 0], [tipX, 0], [tipX, tipY], ...tornPart, [100, 100], [0, 100]];

  pouchFaces[0].style.clipPath = polyFromPoints(bodyPoly);
  pouchFaces[1].style.clipPath = polyFromPoints(mirrorPointsX(bodyPoly));
  bodyLip.style.clipPath = polyFromPoints(buildLipBand(d > 0 ? [...tornPart, tipVert] : [tipVert, ...tornPart], 1));

  for (const g of gussetSlices) {
    const edgeX = g.sideSign > 0 ? 100 : 0;
    if (d > 0 ? edgeX <= tipX : edgeX >= tipX) {
      g.el.style.top = Math.max(g.defaultTop, tearYAt(edgeX) + 1.4).toFixed(2) + '%';
    }
  }

  tearFlap.style.transformOrigin = `${tipX}% ${tipY}%`;
  const sliceW = 100 / STRIP_SLICES;
  const seamOverlap = 0.25;

  stripSegments.forEach((seg, idx) => {
    const lo = d > 0 ? idx * sliceW : Math.max(idx * sliceW, tipX);
    const hi = d > 0 ? Math.min((idx + 1) * sliceW, tipX) : (idx + 1) * sliceW;
    if (hi <= lo) {
      seg.el.hidden = true;
      return;
    }
    seg.el.hidden = false;
    if (!seg.locked) {
      const leftEdge = d < 0 && lo === tipX ? lo : Math.max(0, lo - seamOverlap);
      const rightEdge = d > 0 && hi === tipX ? hi : Math.min(100, hi + seamOverlap);
      const span = [
        [leftEdge, tearYAt(leftEdge), 0, 0, 0.8],
        ...tearVertices.filter((q) => q[0] > leftEdge && q[0] < rightEdge),
        [rightEdge, tearYAt(rightEdge), 0, 0, 0.8],
      ];
      const flapPoly = [[leftEdge, 0], [rightEdge, 0], ...span.slice().reverse()];
      seg.frontEl.style.clipPath = polyFromPoints(flapPoly);
      seg.liningEl.style.clipPath = polyFromPoints(mirrorPointsX(flapPoly));
      seg.lipEl.style.clipPath = polyFromPoints(buildLipBand(span, -1));
      seg.locked = d > 0 ? hi < tipX || tipX >= 100 : lo > tipX || tipX <= 0;
    }
  });

  const activeSlice = clamp(Math.floor((d > 0 ? tipX - 1e-6 : tipX) / sliceW), 0, STRIP_SLICES - 1);
  const curlBase = (2.6 + 2.6 * p) * curlTightness;
  const flutter = Math.min(1, Math.abs(tearState.p.v) * 0.4) * 1.6;
  let matrixChain = '';
  let totalAngle = 0;

  for (let n = 0, k = activeSlice; k >= 0 && k < STRIP_SLICES; n++, k -= d) {
    const hingePx = (((n ? (d > 0 ? k + 1 : k) * sliceW : tipX) / 100) * packWidth).toFixed(2);
    const degY = d * (curlBase * (0.4 + 0.3 * n) + Math.sin(clockSec * 16 + n * 0.9) * flutter);
    const degZ = (d * 0.9 * n) / 4;
    totalAngle += degY;
    matrixChain += `translateX(${hingePx}px) rotateY(${degY.toFixed(2)}deg) rotateZ(${degZ.toFixed(2)}deg) translateX(-${hingePx}px) `;

    const seg = stripSegments[k];
    seg.el.style.transform = matrixChain;
    seg.frontShade.style.opacity = Math.min(0.5, Math.abs(totalAngle) / 200).toFixed(2);
    seg.backShade.style.opacity = Math.max(0, 0.34 - Math.abs(totalAngle) / 420).toFixed(2);
  }
}

/* ---------- 袋口 32 道矢量彩虹流光 ---------- */
const RAINBOW_PALETTE = ['#ff3d6e', '#ff8a3d', '#ffd34d', '#4fd9a0', '#4fb2ff', '#8b6cff', '#ff5cc8'];
const RIBBON_COUNT = 32;
const JET_ORIGIN_Y = 107.5;
const JET_SPAN = 1500;
const JET_TIP = 36;
const JET_STEP = isCoarsePointer ? 3.5 : 2.5;

let jetEdges = [];
let jetRibbons = [];
let jetMotes = [];
let bandPaths = [];
let seamPaths = [];
let fadeStops = [];
let jetReach = 0;
let jetDrained = false;
let jetStartY = 62.5;
let jetRadius0 = 45;

const lightenHex = (hex, ratio) =>
  '#' +
  [1, 3, 5]
    .map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - ratio) + 255 * ratio).toString(16).padStart(2, '0'))
    .join('');

function initLightJet() {
  const colorOffset = Math.floor(rand(0, 7));
  const unit = packWidth / 100;
  jetStartY = 62.5 + (((TEAR_MAX_Y - TEAR_BASE_Y) / 100) * packHeight) / unit;
  jetRadius0 = JET_ORIGIN_Y - jetStartY;

  jetEdges = Array.from({ length: RIBBON_COUNT + 1 }, (_, j) => {
    const ox = 3 + (94 * j) / RIBBON_COUNT;
    const x = 50 + ((ox - 50) * jetRadius0) / 45;
    const angle = Math.atan2(x - 50, jetRadius0) + rand(-0.012, 0.012);
    return { ox, x, ux: Math.sin(angle), uy: -Math.cos(angle), phase: j * 0.35 + rand(-0.1, 0.1), r: Math.hypot(x - 50, jetRadius0) };
  });

  jetRibbons = Array.from({ length: RIBBON_COUNT }, (_, j) => {
    const r = (jetEdges[j].r + jetEdges[j + 1].r) / 2;
    return {
      midX: (jetEdges[j].ox + jetEdges[j + 1].ox) / 2,
      gradX: (jetEdges[j].x + jetEdges[j + 1].x) / 2,
      r,
      maxLen: 0,
      color: RAINBOW_PALETTE[(j + colorOffset) % 7],
      active: false,
      len: 0,
      growth: new SpringValue(0, 0.4, prefersReducedMotion ? 0 : 0.3),
    };
  });

  lightJet.innerHTML = `<defs>
    <radialGradient id="jetMote"><stop offset=".2" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    ${jetRibbons
      .map((b, j) => {
        const ux = (jetEdges[j].ux + jetEdges[j + 1].ux) / 2;
        const uy = (jetEdges[j].uy + jetEdges[j + 1].uy) / 2;
        const hotDist = 26 + jetStartY - 62.5;
        return `<linearGradient id="jb${j}" gradientUnits="userSpaceOnUse" x1="${b.gradX.toFixed(2)}" y1="${jetStartY}" x2="${(b.gradX + ux * hotDist).toFixed(2)}" y2="${(jetStartY + uy * hotDist).toFixed(2)}"><stop stop-color="${lightenHex(b.color, 0.7)}"/><stop offset="1" stop-color="${b.color}"/></linearGradient>`;
      })
      .join('')}
    <radialGradient id="jetFadeGrad" gradientUnits="userSpaceOnUse" cx="50" cy="${jetStartY + jetRadius0}" r="${JET_SPAN}">
      <stop stop-color="#fff" stop-opacity="0"/><stop stop-color="#fff"/><stop stop-color="#fff"/><stop stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="jetFadeMask" maskUnits="userSpaceOnUse"><rect fill="url(#jetFadeGrad)"/></mask>
    <filter id="jetBloom" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2.4"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <g${isCoarsePointer ? '' : ' filter="url(#jetBloom)"'}>
    <g${isCoarsePointer ? '' : ' mask="url(#jetFadeMask)"'}>
      ${jetRibbons.map((_, j) => `<path class="jet-band" fill="url(#jb${j})"/>`).join('')}
      ${isCoarsePointer ? '' : `<g fill="none" stroke="#fff" stroke-opacity=".68" stroke-width=".4">${'<path class="jet-seam"/>'.repeat(RIBBON_COUNT + 1)}</g>`}
      ${'<circle class="jet-spark" fill="url(#jetMote)"/>'.repeat(10)}
    </g>
  </g>`;

  bandPaths = [...lightJet.querySelectorAll('.jet-band')];
  seamPaths = [...lightJet.querySelectorAll('.jet-seam')];
  fadeStops = [...lightJet.querySelectorAll('#jetFadeGrad stop')];
  jetMotes = [...lightJet.querySelectorAll('.jet-spark')].map((el) => ({
    el,
    bandIdx: -1,
    u: Math.random(),
    v: rand(0.2, 0.8),
    speed: rand(0.3, 0.5),
    radius: rand(1.6, 3.0),
  }));

  fitLightJetBounds();
}

function fitLightJetBounds() {
  const unit = packWidth / 100;
  const topRoom = 2.5 + (window.innerHeight / 2 - packHeight * (0.5 - TEAR_BASE_Y / 100)) / unit;
  const halfSpanW = Math.min(window.innerWidth / 2 / unit, topRoom * 1.2 + 60) + 20;
  jetReach = prefersReducedMotion ? 45 + topRoom * 0.6 : (45 + topRoom) * Math.hypot(47 / 45, 1) + JET_TIP + 20;
  for (const b of jetRibbons) b.maxLen = jetReach - b.r;

  const bbox = { x: 50 - halfSpanW, y: 32.5 - topRoom, width: 2 * halfSpanW, height: topRoom + 60 };
  for (const el of lightJet.querySelectorAll('#jetFadeMask, #jetFadeMask rect, #jetBloom')) {
    for (const [k, val] of Object.entries(bbox)) el.setAttribute(k, val.toFixed(1));
  }
}

function stepLightJet(dt) {
  const animT = prefersReducedMotion ? 0 : clockSec;
  const tipX = tearState.dir > 0 ? tearState.p.x * 100 : 100 - tearState.p.x * 100;
  const sway = Math.sin(animT * 0.9) * 1.5;
  const released = !prefersReducedMotion && (stageState === 'open' || stageState === 'spread');
  const elapsed = clockSec - openedAtSec;
  const unit = packWidth / 100;
  const rzRad = (jetAnchorFrozen.rz * Math.PI) / 180;
  const screenRoof = 60 + ((-window.innerHeight / 2 - jetAnchorFrozen.y) / Math.cos(rzRad) + packHeight * (0.5 - TEAR_BASE_Y / 100)) / unit;

  const fullThrow = ((jetStartY + jetRadius0 - screenRoof) * jetRibbons[0].r) / jetRadius0 + JET_TIP + 20;
  const farDist = released ? jetReach + (fullThrow - jetReach) * (1 - Math.pow(1 - Math.min(1, elapsed / 0.5), 2)) : jetReach;
  const tailDist = jetRadius0 - 5 + (released ? (fullThrow + 21 - jetRadius0) * Math.pow(clamp((elapsed - 0.35) / 0.55, 0, 1), 2) : 0);
  const waveCarry = released ? (45 * elapsed * elapsed) / (elapsed + 0.25) : 0;

  for (const b of jetRibbons) {
    if (stageState === 'idle' && tearState.p.x > 0 && (tearState.dir > 0 ? b.midX < tipX : b.midX > tipX)) {
      b.active = true;
    }
    b.growth.to = b.active ? 1 : 0;
    b.len = b.maxLen * Math.max(0, b.growth.x) + farDist - jetReach;
  }

  if (!isCoarsePointer) {
    [tailDist - 16, tailDist, farDist - JET_TIP, farDist].forEach((val, idx) => {
      fadeStops[idx]?.setAttribute('offset', clamp(Math.min(val, farDist) / JET_SPAN, 0, 1).toFixed(4));
    });
  }

  const pointAlongEdge = (edgeIdx, dist) => {
    const e = jetEdges[edgeIdx];
    const k = Math.min(1, dist / 90);
    const wave = (0.4 + 2 * k) * Math.sin(((dist - waveCarry) / 22 - animT * 1.4) * Math.PI * 2 + e.phase) + sway * k;
    return [e.x + e.ux * dist - e.uy * wave, jetStartY + e.uy * dist + e.ux * wave];
  };

  const leadPad = isCoarsePointer ? 0 : 20;
  const maxSide = window.innerWidth / 2 / unit + 14;
  const snap = (n) => Math.round(n * 20) / 20;

  const sampledEdges = jetEdges.map((e, j) => {
    const stopLimit = Math.min((jetStartY - screenRoof) / -e.uy, (maxSide - Math.abs(e.x - 50)) / Math.abs(e.ux)) + 24;
    const len = Math.min(Math.max(jetRibbons[j - 1]?.len || 0, jetRibbons[j]?.len || 0), stopLimit);
    const iStart = Math.max(0, Math.floor((tailDist - leadPad - e.r) / JET_STEP));
    const pts = [];
    if (len > iStart * JET_STEP) {
      for (let i = iStart; ; i++) {
        const d = Math.min(i * JET_STEP, len);
        const [px, py] = pointAlongEdge(j, d);
        pts.push(`${snap(px)} ${snap(py)}`);
        if (d >= len) break;
      }
    }
    return { iStart, pts };
  });

  const slicePts = (edgeObj, len) => edgeObj.pts.slice(0, Math.max(0, Math.ceil(len / JET_STEP) - edgeObj.iStart + 1));

  jetRibbons.forEach((b, j) => {
    const leftPts = slicePts(sampledEdges[j], b.len);
    const rightPts = slicePts(sampledEdges[j + 1], b.len);
    bandPaths[j].setAttribute('d', leftPts.length > 1 && rightPts.length > 1 ? `M${leftPts.join('L')}L${rightPts.slice().reverse().join('L')}Z` : '');
  });

  seamPaths.forEach((el, j) => {
    el.setAttribute('d', sampledEdges[j].pts.length > 1 ? `M${sampledEdges[j].pts.join('L')}` : '');
  });

  jetDrained = released && elapsed > 0.92;

  const activeIndices = jetRibbons.flatMap((b, j) => (b.active ? [j] : []));
  for (const m of jetMotes) {
    if (!prefersReducedMotion) m.u += dt * m.speed;
    if (m.u > 1 || !jetRibbons[m.bandIdx]?.active) {
      if (m.u > 1) m.u -= 1;
      if (!activeIndices.length) {
        m.el.setAttribute('opacity', '0');
        continue;
      }
      m.bandIdx = activeIndices[Math.floor(rand(0, activeIndices.length))];
    }
    const len = jetRibbons[m.bandIdx].len;
    const d0 = Math.max(0, tailDist - jetEdges[m.bandIdx].r);
    const dist = d0 + m.u * (len - d0);
    const [x1, y1] = pointAlongEdge(m.bandIdx, dist);
    const [x2, y2] = pointAlongEdge(m.bandIdx + 1, dist);
    m.el.setAttribute('cx', (x1 + (x2 - x1) * m.v).toFixed(2));
    m.el.setAttribute('cy', (y1 + (y2 - y1) * m.v).toFixed(2));
    m.el.setAttribute('r', (m.radius * (0.6 + m.u * 0.7)).toFixed(2));
    m.el.setAttribute('opacity', (Math.sin(Math.PI * m.u) * Math.min(1, len / 20)).toFixed(2));
  }
}

/* ---------- Canvas 2D 纸屑、撕口火花与翻牌冲击波 ---------- */
const CONFETTI_SHAPES = [new Path2D(), new Path2D(), new Path2D('M0-6 1.3-1.3 6 0 1.3 1.3 0 6-1.3 1.3-6 0-1.3-1.3Z')];
CONFETTI_SHAPES[0].arc(0, 0, 4.4, 0, Math.PI * 2);
CONFETTI_SHAPES[1].roundRect(-3.4, -6, 6.8, 12, 2);

const STAR_SPARK_PATH = new Path2D('M0-7 1.4-1.4 7 0 1.4 1.4 0 7-1.4 1.4-7 0-1.4-1.4Z');

function stageToScreen(x, y, z = 0) {
  const persp = 1400 / Math.max(200, 1400 - z);
  return [
    window.innerWidth / 2 + x * persp,
    window.innerHeight * 0.4 + (window.innerHeight * 0.1 + y) * persp,
    persp,
  ];
}

function preloadConfettiPool(isGodPack = false) {
  confettiBits = [];
  const count = isCoarsePointer ? 120 : isGodPack ? 260 : 210;
  const colors = isGodPack
    ? ['#ffd454', '#fff4b8', '#ff66dc', '#5ce6ff', '#a288ff', '#ffffff']
    : [...RAINBOW_PALETTE, '#ffffff'];
  for (let i = 0; i < count; i++) {
    confettiBits.push({ shapeIdx: i % 3, color: colors[i % colors.length] });
  }
}

function packLocalToStage(lx, ly, lz) {
  const deg = Math.PI / 180;
  const cx = Math.cos(packPose.rx.x * deg), sx = Math.sin(packPose.rx.x * deg);
  const cy = Math.cos(packPose.ry.x * deg), sy = Math.sin(packPose.ry.x * deg);
  const cz = Math.cos(packPose.rz.x * deg), sz = Math.sin(packPose.rz.x * deg);
  const x0 = ((lx - 50) / 100) * packWidth;
  const y0 = ((ly - 50) / 100) * packHeight;
  const x1 = x0 * cz - y0 * sz;
  const y1 = x0 * sz + y0 * cz;
  const x2 = x1 * cy + lz * sy;
  const z2 = -x1 * sy + lz * cy;
  return [x2 + packPose.x.x, y1 * cx - z2 * sx + packPose.y.x + (packFall ? packFall.y : 0), y1 * sx + z2 * cx];
}

function launchConfetti() {
  confettiBits.forEach((bit, i) => {
    if (bit.age !== undefined) return;
    const lx = rand(6, 94);
    const termVel = 260 + 400 * Math.pow(Math.random(), 1.5);
    Object.assign(bit, {
      insidePouch: true,
      lx,
      ly: tearYAt(lx) + rand(1, 16),
      lz: rand(4.5, 7.0),
      upSpeed: rand(900, 2550),
      spreadAngle: ((lx - 50) / 50 + rand(-0.5, 0.5)) * clamp(window.innerWidth / 1000, 0.5, 1),
      burstSpeed: rand(520, 2650),
      rot: rand(0, 360),
      spin: rand(-700, 700),
      dragCoeff: 2600 / (termVel * termVel),
      flutterAmp: rand(900, 2500),
      driftX: Math.sign(lx - 50) * rand(-180, 880),
      scale: rand(0.9, 1.85),
      phase: rand(0, Math.PI * 2),
      age: i < 48 ? 0 : -rand(0, 0.22),
      x: 0,
      y: 0,
      z: 0,
    });
  });
}

function emitScreenSparks(sx, sy, { count = 12, colors = ['#ffffff'], speedMin = 120, speedMax = 420, gravity = 680, lifeMin = 0.28, lifeMax = 0.62, scaleMin = 0.55, scaleMax = 1.25 } = {}) {
  if (prefersReducedMotion) return;
  for (let i = 0; i < count; i++) {
    const ang = rand(0, Math.PI * 2);
    const spd = rand(speedMin, speedMax);
    sparkParticles.push({
      x: sx,
      y: sy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - rand(20, 90),
      gravity,
      age: 0,
      life: rand(lifeMin, lifeMax),
      scale: rand(scaleMin, scaleMax),
      rot: rand(0, Math.PI * 2),
      spin: rand(-8, 8),
      color: pickOne(colors),
    });
  }
}

function spawnFlipBurst(cardObj) {
  if (prefersReducedMotion) return;
  const { rarity } = cardObj.def;
  const meta = RARITY_META[rarity];
  if (meta.rank <= 1 && !cardObj.foilVariant) return;

  const [sx, sy, persp] = stageToScreen(cardObj.pose.x.x, cardObj.pose.y.x, cardObj.pose.z.x + 24);
  const baseRadius = packWidth * 0.34 * persp;

  if (rarity === 'secret') {
    ['#ff5cd6', '#ffd454', '#5ce6ff'].forEach((col, i) => {
      shockRings.push({ x: sx, y: sy, r0: baseRadius * 0.35, r1: baseRadius * (2.5 + i * 0.45), age: -i * 0.055, life: 0.58, color: col, width: 4.5 - i * 0.8 });
    });
    emitScreenSparks(sx, sy, {
      count: isCoarsePointer ? 34 : 58,
      colors: ['#ffd454', '#ff66dc', '#5ce6ff', '#ffffff', '#a98cff'],
      speedMin: 180,
      speedMax: 660,
      gravity: 520,
      lifeMin: 0.42,
      lifeMax: 0.88,
      scaleMin: 0.8,
      scaleMax: 1.65,
    });
  } else if (rarity === 'ultra') {
    ['#ffd454', '#ffffff'].forEach((col, i) => {
      shockRings.push({ x: sx, y: sy, r0: baseRadius * 0.35, r1: baseRadius * (2.15 + i * 0.35), age: -i * 0.05, life: 0.5, color: col, width: 4 - i });
    });
    emitScreenSparks(sx, sy, {
      count: isCoarsePointer ? 24 : 40,
      colors: ['#ffd454', '#fff3b0', '#ff9e44', '#ffffff'],
      speedMin: 160,
      speedMax: 540,
      gravity: 560,
      lifeMin: 0.36,
      lifeMax: 0.75,
      scaleMin: 0.7,
      scaleMax: 1.45,
    });
  } else {
    const col = meta.shockColor || '#5ce6ff';
    shockRings.push({ x: sx, y: sy, r0: baseRadius * 0.35, r1: baseRadius * 1.75, age: 0, life: 0.42, color: col, width: 3 });
    emitScreenSparks(sx, sy, {
      count: rarity === 'holo' ? 24 : 15,
      colors: [col, '#ffffff'],
      speedMin: 120,
      speedMax: 400,
      gravity: 620,
      lifeMin: 0.3,
      lifeMax: 0.6,
      scaleMin: 0.6,
      scaleMax: 1.2,
    });
  }
}

function triggerStageImpact(rarity) {
  if (prefersReducedMotion) return;
  const cls = rarity === 'secret' ? 'impact-secret' : rarity === 'ultra' ? 'impact-ultra' : '';
  if (!cls) return;
  stageEl.classList.remove('impact-ultra', 'impact-secret');
  void stageEl.offsetWidth;
  stageEl.classList.add(cls);
}

/* ---------- 摇一摇验包（拆封前透视最高稀有度气息） ---------- */
const PEEK_RARITY_NAMES = {
  common: '常规卡包',
  rare: '稀有微光',
  holo: '全息虹彩',
  ultra: '超稀有金光',
  secret: '秘藏幻彩神迹',
};

function shakePackPeek() {
  if (incremental) return;
  if ((stageState !== 'idle' && stageState !== 'enter') || tearState.p.to > 0.05 || !currentPackRoll) return;
  if (clockSec - lastShakeAtSec < 0.32) return;
  lastShakeAtSec = clockSec;

  if (stageState === 'enter') {
    clearTimeout(enterTimer);
    stageState = 'idle';
  }

  const { maxRank, topRarity, isGodPack } = currentPackRoll;
  const auraColor = isGodPack ? 'rgba(255, 198, 58, 0.78)' : RARITY_META[topRarity].aura || 'rgba(130, 175, 255, 0.45)';

  // 给卡包物理摇晃冲量
  packPose.rz.v += (Math.random() < 0.5 ? -1 : 1) * (210 + maxRank * 35);
  packPose.x.v += (Math.random() < 0.5 ? -1 : 1) * 320;
  packPose.y.v -= 180;
  squeezeSpring.v += 11;

  sound.call('shake', maxRank);

  // 点亮封口光晕与顶部缝隙星火
  packAura.style.setProperty('--peek-aura', auraColor);
  packAura.classList.add('active');
  clearTimeout(peekAuraTimer);
  peekAuraTimer = setTimeout(() => {
    packAura.classList.remove('active');
  }, 1350);

  const sparkColor = isGodPack ? '#ffd454' : RARITY_META[topRarity].shockColor;
  for (let i = 0; i < 4; i++) {
    const [wx, wy, wz] = packLocalToStage(rand(18, 82), 8, 8);
    const [sx, sy] = stageToScreen(wx, wy, wz);
    emitScreenSparks(sx, sy, {
      count: 4 + maxRank,
      colors: isGodPack ? ['#ffd454', '#ff66dc', '#5ce6ff', '#ffffff'] : [sparkColor, '#ffffff'],
      speedMin: 80,
      speedMax: 280 + maxRank * 35,
      gravity: 420,
      lifeMin: 0.3,
      lifeMax: 0.68,
    });
  }

  const label = isGodPack ? '欧皇全闪气息' : PEEK_RARITY_NAMES[topRarity];
  gestureHint.textContent = `验包感应：封口透出【${label}】· 拖动顶部撕开`;
  gestureHint.classList.remove('hidden');
}

/* ---------- 双面卡牌构建、螺旋出包与悬念翻牌 ---------- */
const ORBIT_DURATION = 1.22;
const smoothStep = (a, b, x) => {
  const k = clamp((x - a) / (b - a), 0, 1);
  return k * k * (3 - 2 * k);
};

function buildCardBackMarkup() {
  return (
    `<div class="card-back" aria-hidden="true">` +
    `<svg class="card-back-guilloche" viewBox="0 0 200 280" aria-hidden="true">` +
    `<rect x="14" y="14" width="172" height="252" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.26" stroke-width="0.9"/>` +
    `<rect x="20" y="20" width="160" height="240" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.14" stroke-width="0.65" stroke-dasharray="2.5 3"/>` +
    `<path d="M14 34 L34 14 M166 14 L186 34 M14 246 L34 266 M166 266 L186 246" fill="none" stroke="currentColor" stroke-opacity="0.32" stroke-width="0.85"/>` +
    `<circle cx="100" cy="132" r="64" fill="none" stroke="currentColor" stroke-opacity="0.16" stroke-width="0.7"/>` +
    `<circle cx="100" cy="132" r="53" fill="none" stroke="currentColor" stroke-opacity="0.26" stroke-width="0.8" stroke-dasharray="2 3.5"/>` +
    `<ellipse cx="100" cy="132" rx="62" ry="25" transform="rotate(-32 100 132)" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="0.75"/>` +
    `<ellipse cx="100" cy="132" rx="62" ry="25" transform="rotate(32 100 132)" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="0.75"/>` +
    `<path d="M100 62 L110 122 L170 132 L110 142 L100 202 L90 142 L30 132 L90 122 Z" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-opacity="0.36" stroke-width="0.85"/>` +
    `<path d="M100 84 L106 126 L148 132 L106 138 L100 180 L94 138 L52 132 L94 126 Z" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="0.7"/>` +
    `</svg>` +
    `<div class="card-back-crest"><span class="card-back-gem">◆</span></div>` +
    `<span class="card-back-top">ARCHIVE · S01</span>` +
    `<span class="card-back-sub">PRISM COLLECTIBLE</span>` +
    `</div>`
  );
}

function buildCardMarkup(cardDef, { foilVariant = null, showNew = false } = {}) {
  const edges = '<i class="card-edge"></i><i class="card-edge"></i><i class="card-edge"></i>';
  const back = buildCardBackMarkup();
  const stampHtml = foilVariant ? `<span class="foil-stamp">${foilVariant.label}</span>` : '';
  const newHtml = showNew ? `<span class="new-badge">NEW</span>` : `<span class="new-badge" hidden>NEW</span>`;

  if (cardDef.fullArtImage) {
    return (
      edges +
      back +
      `<div class="card-face">${newHtml}${stampHtml}<img class="card-full-art" src="${cardDef.fullArtImage}" alt="${cardDef.name}">` +
      `<i class="foil-holo"></i><i class="foil-glare"></i><i class="foil-clearcoat"></i></div>`
    );
  }
  return (
    edges +
    back +
    `<div class="card-face">` +
    `${newHtml}${stampHtml}` +
    `<i class="card-inner-bevel"></i>` +
    `<div class="art-window"><i class="art-vignette"></i><i class="art-floor-shadow"></i></div>` +
    `<i class="foil-holo"></i>` +
    `<i class="foil-glare"></i>` +
    `<div class="card-plaque">` +
    `<div class="card-head-row">` +
    `<b class="card-title">${cardDef.name}</b>` +
    `<span class="card-tag">${cardDef.tag}</span>` +
    `</div>` +
    `<p class="card-trait">${cardDef.trait || ''}</p>` +
    `<div class="card-foot-row">` +
    `<span class="card-serial">NO. ${cardDef.serial}</span>` +
    `<span class="card-rarity"><i class="rarity-gems">${cardDef.rarityMark}</i> ${cardDef.rarityLabel}</span>` +
    `</div>` +
    `</div>` +
    `<i class="foil-clearcoat"></i>` +
    `</div>` +
    `<div class="char-pop">${buildRigMarkup(cardDef.character, { withJoy: true })}</div>`
  );
}

function computeFanSlot(cardObj) {
  const total = cards.length || 5;
  const offsetIdx = cardObj.slot - (total - 1) / 2;
  const baseW = cardObj.el.offsetWidth || packWidth * 0.84;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (total === 1) return { x: 0, y: -vh * 0.025, z: 0, rz: 0, s: 1 };

  if (vh > vw * 1.15) {
    const targetW = Math.min((vw - 34) / 2, (vh - 170) / 2.72 / 1.4, baseW);
    const grid = (total === 2 ? [[-1, 0, -4], [1, 0, 4]]
      : total === 3 ? [[-1, -0.66, -4], [0, 0.44, 0], [1, -0.66, 4]]
      : total === 4 ? [[-1, -.5, -4], [1, -.5, 4], [-1, .5, 3], [1, .5, -3]] : [
      [-1, -1, -4],
      [1, -1, 4],
      [0, 0, 0],
      [-1, 1, 3],
      [1, 1, -3],
    ])[cardObj.slot];
    return {
      x: grid[0] * (targetW / 2 + 5),
      y: -12 + grid[1] * targetW * 1.4 * 0.85,
      z: grid[0] || grid[1] ? 0 : 40,
      rz: grid[2],
      s: targetW / baseW,
    };
  }

  const s = clamp((vw - 48) / (baseW * (1 + (total - 1) * 1.08)), 0.6, 1);
  const scaledW = baseW * s;
  const idealStep = Math.min(scaledW * 1.08, (vw - 40 - scaledW) / (total - 1));
  const isTight = idealStep < scaledW;
  const halfEnds = (total - 1) / 2;
  const leanRad = (halfEnds * 7 * Math.PI) / 180;
  const perspBoost = 1400 / (1400 - halfEnds * 40);
  const stepX = isTight
    ? Math.max(6, Math.min(idealStep, (vw / 2 - 8 - (scaledW * 0.5 * Math.cos(leanRad) + scaledW * 0.7 * Math.sin(leanRad)) * perspBoost) / (halfEnds * perspBoost)))
    : idealStep;

  return {
    x: offsetIdx * stepX,
    y: -vh * 0.025 + offsetIdx * offsetIdx * (isTight ? 9 : 5) * s,
    z: isTight ? offsetIdx * 40 : 0,
    rz: offsetIdx * (isTight ? 7 : 2),
    s,
  };
}

function updateDockButtons() {
  if (stageState !== 'spread') return;
  const unrevealed = cards.filter((c) => !c.revealed);
  if (incremental) {
    if (!progress.result || settling) return;
    updatePageAmount();
    flipAllBtn.hidden = unrevealed.length === 0;
    flipAllBtn.textContent = `一键翻开 (${unrevealed.length})`;
    againBtn.hidden = false;
    continueCardsBtn.hidden = unrevealed.length > 0;
    const next = hasMoreCardGroups();
    continueCardsBtn.firstChild.textContent = next ? '下一组 ' : '结算 ';
    if (unrevealed.length === 0) {
      gestureHint.textContent = next ? '点一下舞台或按空格继续' : '点一下舞台或按空格结算';
      gestureHint.classList.remove('hidden');
    }
    return;
  }
  if (unrevealed.length > 0) {
    flipAllBtn.hidden = false;
    flipAllBtn.textContent = `一键翻开 (${unrevealed.length})`;
    againBtn.hidden = false;
    againBtn.classList.remove('primary');
    againBtn.classList.add('secondary');
  } else {
    flipAllBtn.hidden = true;
    againBtn.hidden = false;
    againBtn.classList.remove('secondary');
    againBtn.classList.add('primary');
  }
}

function updatePageAmount() {
  const receipt = progress.result;
  if (!receipt) return;
  const indicator = $('#pageAmount');
  indicator.hidden = false;
  indicator.classList.toggle('is-complete', receipt.revealed.length === receipt.count);
  const amount = `+${formatGold(pendingTally(receipt))}`;
  if ($('#pageAmountValue').textContent !== amount) {
    $('#pageAmountValue').textContent = amount;
    kickNumber(indicator, 1.09);
  }
}

function pendingTally(receipt) {
  return clamp(receipt.tallyIncome - receipt.paidIncome, 0, receipt.income - receipt.paidIncome);
}

function kickNumber(element, peak = 1.15) {
  if (prefersReducedMotion) return;
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate([{ scale: 1 }, { scale: peak, offset: .25 }, { scale: 1 }], { duration: 250, easing: 'ease-out' });
}

function countProgress(elapsed, duration, steps) {
  const ratio = clamp(elapsed / duration, 0, 1);
  return ratio === 1 ? 1 : Math.floor((1 - (1 - ratio) ** 1.7) * steps) / steps;
}

function flipCard(cardObj, { silentBanner = false } = {}) {
  if (!cardObj || cardObj.revealed || (incremental && (!progress.result || settling))) return;
  cardObj.revealed = true;
  cardObj.flippedAt = clockSec;
  cardObj.el.classList.remove('unrevealed');
  cardObj.el.classList.add('revealed');

  const { def, foilVariant } = cardObj;
  const rank = RARITY_META[def.rarity].rank;
  const counted = incremental ? revealPrize(progress, cardObj.prize.index) : null;
  const isNew = (!incremental || counted !== null) && recordCardUnlock(def, foilVariant);
  if (incremental) {
    if (counted !== null) persistProgress();
    cuePrizeValue(cardObj);
  }

  if (isNew && cardObj.newBadgeEl) {
    cardObj.newBadgeEl.hidden = false;
  }

  cardObj.el.setAttribute(
    'aria-label',
    `${def.name}，${def.rarityLabel}${foilVariant ? ' · ' + foilVariant.label : ''}，编号 ${def.serial}。${incremental ? `${money(cardObj.credit)} 金币，${cardObj.prize.critical} 层暴击。` : ''}点击可放大检视。`
  );

  cardObj.flip.configure(rank >= 4 ? 0.58 : 0.44, 0.25);
  cardObj.flip.to = 0;

  if (!prefersReducedMotion) {
    const strongImpact = rank >= 4;
    cardObj.pose.z.v += strongImpact ? 540 : 280;
    cardObj.pose.y.v -= strongImpact ? 250 : 135;
  } else {
    cardObj.flip.x = 0;
    cardObj.el.classList.add('front-visible');
  }

  sound.call('cardFlip', def.rarity, cardObj.slot);
  spawnFlipBurst(cardObj);
  triggerStageImpact(def.rarity);

  if (!silentBanner && rank >= 4) {
    showPullBanner(
      def.rarity === 'secret' ? 'SECRET RARE DISCOVERED' : 'ULTRA RARE HIT',
      `${def.rarity === 'secret' ? '秘藏幻彩出货' : '超稀有金卡'} · ${def.name}${foilVariant ? ' (' + foilVariant.label + ')' : ''}`
    );
  }

  updateDockButtons();
}

function appendCardTally(cardObj) {
  const { prize, credit, el } = cardObj;
  const tally = document.createElement('span');
  tally.className = 'value-tally';
  tally.textContent = `+${formatGold(credit)}`;
  if (prize.critical) {
    const critical = document.createElement('small');
    critical.textContent = `${prize.critical} 重暴击`;
    tally.append(critical);
  }
  el.querySelector('.card-face').append(tally);
  if (prize.upgradedFrom !== undefined) {
    const promotion = document.createElement('span');
    promotion.className = 'prize-promotion';
    promotion.textContent = '↑ 升档';
    el.querySelector('.card-face').append(promotion);
  }
}

function cuePrizeValue(cardObj) {
  const { prize, credit, el } = cardObj;
  appendCardTally(cardObj);
  liveStatus.textContent = `${cardObj.def.name}，${money(credit)} 金币${prize.critical ? `，${prize.critical} 重暴击` : ''}`;
  if (prefersReducedMotion) return;
  const timer = setTimeout(() => {
    valueTimers.delete(timer);
    if (!el.isConnected) return;
    const bounds = el.getBoundingClientRect();
    const amount = `+${formatGold(credit)}`;
    const maxFont = prize.critical ? 46 : 34;
    const textWidth = Math.min(Math.max(bounds.width, 86) * .8, 220);
    const font = clamp(textWidth / (amount.length * .59), 14, maxFont);
    const inset = Math.max(40, Math.min(textWidth / 2 + 8, innerWidth / 2));
    const impact = document.createElement('div');
    impact.className = `value-impact${prize.critical ? ' value-impact--crit' : ''}`;
    impact.style.setProperty('--impact-size', `${font}px`);
    impact.style.left = `${clamp(bounds.left + bounds.width / 2, inset, innerWidth - inset)}px`;
    impact.style.top = `${Math.max(65, bounds.top + bounds.height * .42)}px`;
    impact.style.setProperty('--value-color', RARITIES[prize.rarity].color);
    impact.append(amount);
    if (prize.critical) { const caption = document.createElement('small'); caption.textContent = `${prize.critical} 重暴击`; impact.append(caption); }
    $('#valueImpacts').append(impact);
    impact.addEventListener('animationend', () => impact.remove(), { once: true });
  }, 115);
  valueTimers.add(timer);
}

function spawnPackCards() {
  zoomedCard = null;
  dismissShowcaseCard();

  const entries = currentPackRoll.entries;
  const maxTearY = Math.max(...tearVertices.map((q) => q[1]));

  cards = entries.map((entry, idx) => {
    const { def, foilVariant, prize, credit } = entry;
    const meta = RARITY_META[def.rarity];
    const el = document.createElement('div');
    el.className = `card rarity-${def.rarity} unrevealed${foilVariant ? ` variant-${foilVariant.key}` : ''}`;
    el.style.setProperty('--card-frame-bg', def.frameBg);
    el.style.setProperty('--card-plaque-bg', def.plaqueBg || 'rgba(20, 20, 28, 0.92)');
    el.style.setProperty('--card-edge-color', def.edgeColor);
    el.style.setProperty('--card-text-color', def.textColor);
    el.style.setProperty('--card-window-bg', def.windowBg);
    el.style.setProperty('--aura-color', meta.aura);
    el.innerHTML = buildCardMarkup(def, { foilVariant });
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', '未翻开的神秘卡牌，点击翻开揭晓。');
    el.style.zIndex = String(entries.length - idx);
    el.tabIndex = 0;

    const cardObj = {
      el,
      def,
      foilVariant,
      prize,
      credit,
      idx,
      slot: incremental && progress.result?.displayOrder ? idx : entries.length - 1 - idx,
      faceEl: el.querySelector('.card-face'),
      newBadgeEl: el.querySelector('.new-badge'),
      eyes: [...el.querySelectorAll('.rig-eye')],
      nextBlink: clockSec + rand(0.8, 3.2),
      phase: 'inside',
      revealed: false,
      frontShown: false,
      flippedAt: -10,
      autoFlipScheduled: false,
      hovered: false,
      wasHovered: false,
      kbFocused: false,
      hx: 0.5,
      hy: 0.5,
      touchHoldUntil: 0,
      flip: new SpringValue(180, 0.46, 0.24),
      pose: createSpringGroup(
        {
          x: packPose.x.x,
          y: packPose.y.x + packHeight * ((maxTearY + 39.0) / 100 - 0.5),
          z: 3.5 - idx * 1.75,
          rx: 0,
          ry: 0,
          rz: packPose.rz.x,
          s: 0.94,
        },
        0.55,
        0.22
      ),
    };

    if (incremental && progress.result?.revealed.includes(prize.index)) {
      cardObj.revealed = true;
      cardObj.flip.x = cardObj.flip.to = 0;
      el.classList.remove('unrevealed');
      el.classList.add('revealed', 'front-visible');
      el.setAttribute('aria-label', `${def.name}，${money(credit)} 金币`);
      appendCardTally(cardObj);
    }

    el.addEventListener('focus', () => {
      cardObj.kbFocused = el.matches(':focus-visible');
    });
    el.addEventListener('blur', () => {
      cardObj.kbFocused = false;
    });
    el.addEventListener('click', (e) => {
      if (cardObj.phase !== 'fanned') return;
      e.stopPropagation();
      if (incremental && cardObj.revealed && clockSec - cardObj.flippedAt >= .24 && continueCardGroup()) return;
      if (!cardObj.revealed) {
        flipCard(cardObj);
        return;
      }
      if (clockSec - cardObj.flippedAt < 0.24) return;
      sound.call('click');
      zoomedCard = zoomedCard === cardObj ? null : cardObj;
    });
    el.addEventListener('keydown', (event) => {
      if (event.defaultPrevented || event.repeat || ![' ', 'Enter'].includes(event.key)) return;
      event.preventDefault();
      el.click();
    });

    return cardObj;
  });

  for (const c of cards.slice().reverse()) scene.append(c.el);

  if (prefersReducedMotion) {
    for (const c of cards) {
      c.phase = 'fanned';
      c.fan = computeFanSlot(c);
      c.el.classList.add('settled');
      for (const [k, val] of Object.entries(c.fan)) {
        c.pose[k].x = c.pose[k].to = val;
      }
      if (!progress?.result?.displayOrder && RARITY_META[c.def.rarity].autoFlip && !c.foilVariant) {
        flipCard(c, { silentBanner: true });
      }
    }
  }
}

function scheduleCardAutoFlipIfCommon(c) {
  if (c.autoFlipScheduled || progress?.result?.displayOrder) return;
  c.autoFlipScheduled = true;
  // 普通无异画卡自动轻盈翻开，把交互焦点留给发光高罕悬念卡
  if (RARITY_META[c.def.rarity].autoFlip && !c.foilVariant) {
    setTimeout(() => {
      if (cards.includes(c) && !c.revealed) {
        flipCard(c, { silentBanner: true });
      }
    }, 110 + c.slot * 85);
  }
}

function beginCardOrbit() {
  orbitStartedAt = clockSec;
  scene.classList.add('flat');
  sound.call('swirl', ORBIT_DURATION);

  for (const c of cards) {
    const p = c.pose;
    const f = (c.fan = computeFanSlot(c));
    Object.assign(c, {
      phase: 'orbit',
      orbitStart: clockSec + c.idx * 0.03,
      startX: p.x.x,
      startY: p.y.x,
      ejectVy: p.y.v,
      startRz: p.rz.x,
      ringAngle: (-c.slot * 2 * Math.PI) / cards.length,
      endAngle: Math.PI / 2 - (c.slot - (cards.length - 1) / 2) * 0.55,
    });
    c.landAt = c.orbitStart + ORBIT_DURATION;
    p.s.to = f.s;
    for (const k of Object.keys(p)) {
      if (k !== 's') p[k].k = p[k].c = p[k].v = 0;
    }
  }
}

function stepCardOrbit(c) {
  const p = c.pose;
  const f = c.fan;
  const u = clamp((clockSec - c.orbitStart) / ORBIT_DURATION, 0, 1);
  const easeTurn = 1 - Math.pow(1 - u, 2);
  const blendFan = smoothStep(0.52, 1, u);
  const ringWeight = Math.sin(Math.min(1, u / 0.42) * (Math.PI / 2)) * (1 - blendFan);

  const angle = c.endAngle + (1 - easeTurn) * (c.ringAngle - c.endAngle + Math.PI * 2.5);
  const sinA = Math.sin(angle);
  const cosA = Math.cos(angle);
  const radiusX = Math.min(window.innerWidth * 0.33, 430);
  const decelY = c.startY + (c.ejectVy / 9) * (1 - Math.exp(-9 * Math.max(0, clockSec - c.orbitStart)));
  const centerY = decelY + (-window.innerHeight * 0.025 - decelY) * smoothStep(0, 0.42, u);

  p.x.x = c.startX * (1 - blendFan) + f.x * blendFan + cosA * radiusX * ringWeight;
  p.y.x = centerY * (1 - blendFan) + f.y * blendFan + sinA * radiusX * 0.2 * ringWeight;
  p.z.x = f.z * blendFan + sinA * 300 * ringWeight;
  p.rz.x = c.startRz * (1 - blendFan) + f.rz * blendFan - cosA * 8 * ringWeight;
  p.ry.x = -cosA * 26 * ringWeight;
  p.rx.x = 7 * ringWeight;

  if (u === 1) {
    c.phase = 'fanned';
    c.el.classList.add('settled');
    for (const k of Object.keys(p)) p[k].configure(0.5, 0.22);
    sound.call('cardLand', c.slot);
    scheduleCardAutoFlipIfCommon(c);
  }
}

function hitTestHoveredCard() {
  if (showcaseCard) {
    const cardW = packWidth * 0.84 * 1.35;
    const cardH = cardW * 1.4;
    showcaseCard.hx = clamp((pointer.x - window.innerWidth / 2) / cardW + 0.5, 0, 1);
    showcaseCard.hy = clamp((pointer.y - window.innerHeight * 0.46) / cardH + 0.5, 0, 1);
    return showcaseCard;
  }

  if (zoomedCard) {
    const cardW = packWidth * 0.84 * 1.38;
    const cardH = cardW * 1.4;
    const hx = (pointer.x - window.innerWidth / 2) / cardW + 0.5;
    const hy = (pointer.y - window.innerHeight * 0.46) / cardH + 0.5;
    zoomedCard.hx = clamp(hx, 0, 1);
    zoomedCard.hy = clamp(hy, 0, 1);
    return zoomedCard;
  }

  let picked = null;
  for (const c of cards) {
    if (c.phase !== 'fanned') continue;
    const f = c.fan;
    const persp = 1400 / (1400 - f.z);
    const rad = (f.rz * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const w = packWidth * 0.84 * f.s * persp;
    const h = w * 1.4;
    const dx = pointer.x - (window.innerWidth / 2 + f.x * persp);
    const dy = pointer.y - (window.innerHeight * 0.4 + (window.innerHeight * 0.1 + f.y) * persp);
    const hx = (dx * cos + dy * sin) / w + 0.5;
    const hy = (dy * cos - dx * sin) / h + 0.5;
    if (hx >= 0 && hx <= 1 && hy >= 0 && hy <= 1 && (!picked || f.z >= picked.fan.z)) {
      picked = c;
      c.hx = hx;
      c.hy = hy;
    }
  }
  return picked;
}

/* ---------- 图鉴弹窗渲染与 3D 独立检视 ---------- */
function spawnShowcaseCard(def, foilLabel = null) {
  dismissShowcaseCard();
  const foilVariant = FOIL_VARIANTS.find((f) => f.label === foilLabel) || null;
  const el = document.createElement('div');
  el.className = `card rarity-${def.rarity} settled revealed front-visible${foilVariant ? ` variant-${foilVariant.key}` : ''}`;
  el.style.setProperty('--card-frame-bg', def.frameBg);
  el.style.setProperty('--card-plaque-bg', def.plaqueBg || 'rgba(20, 20, 28, 0.92)');
  el.style.setProperty('--card-edge-color', def.edgeColor);
  el.style.setProperty('--card-text-color', def.textColor);
  el.style.setProperty('--card-window-bg', def.windowBg);
  el.innerHTML = buildCardMarkup(def, { foilVariant });
  el.style.zIndex = '45';
  scene.append(el);

  showcaseCard = {
    el,
    def,
    faceEl: el.querySelector('.card-face'),
    hx: 0.5,
    hy: 0.5,
    pose: createSpringGroup({ x: 0, y: 24, z: 60, rx: 0, ry: -24, rz: 0, s: 0.85 }, 0.48, 0.24),
  };
  showcaseCard.pose.y.to = -window.innerHeight * 0.03;
  showcaseCard.pose.z.to = 270;
  showcaseCard.pose.ry.to = 0;
  showcaseCard.pose.s.to = Math.min(1.32, (window.innerWidth * 0.78) / (packWidth * 0.84));

  el.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.call('click');
    dismissShowcaseCard();
  });
}

function dismissShowcaseCard() {
  if (!showcaseCard) return;
  showcaseCard.el.remove();
  showcaseCard = null;
}

function renderBinderGrid() {
  const unlockedCount = Object.keys(binderState.owned).length;
  const totalCards = Object.values(binderState.owned).reduce((sum, rec) => sum + rec.count, 0);
  binderStatsText.textContent = `图鉴进度 ${unlockedCount} / ${CARD_POOL.length} · 已拆 ${binderState.packsOpened} 包 · 累计收录 ${totalCards} 张`;

  binderGrid.innerHTML = CARD_POOL.map((def) => {
    const rec = binderState.owned[def.id];
    const unlocked = Boolean(rec);
    const foilTag = unlocked && rec.foils?.length ? `<span class="binder-foil-pill">${rec.foils[0]}</span>` : '';
    const countTag = unlocked ? `<span class="binder-count-pill">x${rec.count}</span>` : '';

    return `<button
      class="binder-slot ${unlocked ? 'unlocked' : 'locked'}"
      type="button"
      data-card-id="${def.id}"
      ${unlocked ? '' : 'disabled'}
      style="${unlocked ? `--slot-bg:${def.frameBg};--slot-plaque:${def.plaqueBg};--slot-ink:${def.textColor};--slot-win:${def.windowBg}` : ''}"
    >
      <div class="binder-art">
        ${foilTag}
        ${countTag}
        <img src="${def.character.image}" alt="${unlocked ? def.name : '未解锁角色'}">
      </div>
      <div class="binder-plaque">
        <span class="binder-meta-name">${unlocked ? def.name : 'UNREVEALED'}</span>
        <div class="binder-meta-sub">
          <span>NO. ${def.serial}</span>
          <span>${def.rarityMark}</span>
        </div>
      </div>
    </button>`;
  }).join('');
}

function openBinder() {
  sound.call('click');
  renderBinderGrid();
  binderModal.hidden = false;
}

function closeBinder() {
  if (binderModal.hidden) return;
  binderModal.hidden = true;
}

binderBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  dismissShowcaseCard();
  openBinder();
});

closeBinderBtn.addEventListener('click', () => {
  sound.call('click');
  closeBinder();
});

binderBackdrop.addEventListener('click', closeBinder);

resetBinderBtn.addEventListener('click', () => {
  sound.call('click');
  binderState = { packsOpened: 0, pitySinceUltra: 0, owned: {} };
  saveBinderState();
  updateHud();
  renderBinderGrid();
});

binderGrid.addEventListener('click', (e) => {
  const slotBtn = e.target.closest('.binder-slot.unlocked');
  if (!slotBtn) return;
  const def = CARD_POOL.find((c) => c.id === slotBtn.dataset.cardId);
  if (!def) return;
  const rec = binderState.owned[def.id];
  sound.call('click');
  closeBinder();

  const onStage = stageState === 'spread' && cards.find((c) => c.def.id === def.id && c.revealed);
  if (onStage) {
    zoomedCard = onStage;
  } else {
    spawnShowcaseCard(def, rec?.foils?.[0] || null);
  }
});

/* ---------- 欧皇包武装切换 ---------- */
luckBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  sound.call('click');
  if (incremental) {
    finishCharge();
    persistProgress();
    location.replace('#skills');
    return;
  }
  luckArmed = !luckArmed;

  // 若当前卡包尚未开始撕裂，实时切换当前卡包内容与流光，并触发 360° 炫金觉醒翻转
  if ((stageState === 'idle' || stageState === 'enter') && tearState.p.to === 0) {
    currentPackRoll = generatePackRoll({ forceGod: luckArmed });
    syncPackGodVisual();
    if (luckArmed) {
      if (!prefersReducedMotion) {
        packPose.ry.configure(0.62, 0.24);
        packPose.ry.x -= 360;
        packPose.y.v -= 260;
        const [sx, sy] = stageToScreen(packPose.x.x, packPose.y.x, 18);
        shockRings.push(
          { x: sx, y: sy, r0: packWidth * 0.25, r1: packWidth * 1.15, age: 0, life: 0.48, color: '#ffd454', width: 4 },
          { x: sx, y: sy, r0: packWidth * 0.2, r1: packWidth * 1.42, age: -0.06, life: 0.54, color: '#32ad62', width: 2.8 }
        );
        emitScreenSparks(sx, sy, {
          count: isCoarsePointer ? 18 : 30,
          colors: ['#ffd454', '#fff4b8', '#32ad62', '#5ce6ff', '#ff66dc'],
          speedMin: 140,
          speedMax: 480,
          gravity: 480,
          lifeMin: 0.34,
          lifeMax: 0.72,
          scaleMin: 0.65,
          scaleMax: 1.35,
        });
      }
      shakePackPeek();
    }
  }
  updateHud();
});

function syncPackGodVisual() {
  const isGod = Boolean(currentPackRoll?.isGodPack);
  pack.classList.toggle('god-pack', isGod);
  packAura.classList.toggle('god-mode', isGod && (stageState === 'enter' || stageState === 'idle'));
  editionTag.textContent = isGod ? 'GOD PACK · OMNI' : `${currentTheme.name} · ${currentTheme.code}`;
}

/* ---------- 新卡包入场与撕包事件 ---------- */
function enterFreshPack() {
  stageState = 'enter';
  zoomedCard = null;
  dismissShowcaseCard();
  pullBanner.hidden = true;

  const candidates = PACK_THEMES.filter((t) => t !== currentTheme);
  currentTheme = candidates[Math.floor(rand(0, candidates.length))];

  currentPackRoll = incremental ? (progress.result ? currentResultPack() : null)
    : generatePackRoll({ forceGod: luckArmed });
  if (incremental) {
    const quantity = parameters(progress).quantity;
    $('#footRight').textContent = `${money(quantity)} FOIL ${quantity === 1 ? 'CARD' : 'CARDS'}`;
    $('#microSpec').textContent = 'METALLIZED EDITION · PRISM';
    $('#backBlurb').textContent = 'Free Opening · Foil Rewards';
    continueCardsBtn.hidden = true;
    $('#batchSummary').hidden = true;
  }

  pack.style.setProperty('--pack-color', currentTheme.color);
  pack.style.setProperty('--pack-highlight', currentTheme.highlight);
  pack.style.setProperty('--pack-shadow', currentTheme.shadow);
  randomizeFoilShading(pack.style);
  generateTearLine();
  syncPackGodVisual();
  updateHud();

  gestureHint.textContent = incremental && parameters(progress).hold
    ? '点按或空格开包 · 长按蓄力'
    : incremental ? '点按或空格开包' : '按住封口横向拖动撕开 · 可先摇包透视稀有度';
  gestureHint.classList.remove('hidden');
  if (shakeBtn) shakeBtn.hidden = false;
  flipAllBtn.hidden = true;
  againBtn.hidden = true;

  for (const f of pouchFaces) f.style.clipPath = '';
  bodyLip.style.clipPath = '';
  for (const seg of stripSegments) {
    seg.el.hidden = true;
    seg.locked = false;
    seg.el.style.transform = '';
  }
  for (const g of gussetSlices) g.el.style.top = g.defaultTop + '%';

  tearFlap.className = 'tear-flap';
  tearFlap.style.transform = '';
  lightJet.style.cssText = '';
  pack.style.visibility = '';
  jetAnchor.style.visibility = '';
  pack.classList.remove('tearing', 'wincing', 'tugging', 'prism-charging', 'prism-opening');
  scene.classList.remove('flat');

  initLightJet();
  if (!prefersReducedMotion) {
    preloadConfettiPool(Boolean(currentPackRoll?.isGodPack));
    sound.call('packArrive');
  }

  grabZone.disabled = false;
  packFall = null;
  stripFlight = null;
  dragSession = null;
  orbitStartedAt = 0;
  tearState.prevP = 0;
  tearState.dir = 1;

  for (const s of [tearState.p, tearState.zAngle, tearState.xAngle, squeezeSpring, jetGlowSpring, ...Object.values(packPose)]) {
    s.x = s.to = s.v = 0;
  }
  for (const s of Object.values(packPose)) s.configure(0.7, 0.28);

  if (!prefersReducedMotion) {
    packPose.x.x = window.innerWidth * 0.62;
    packPose.y.x = -50;
    packPose.ry.x = -200;
    packPose.rz.x = 16;
  }

  clearTimeout(enterTimer);
  enterTimer = setTimeout(() => {
    stageState = 'idle';
    if (incremental && progress.result?.cashoutRequested) {
      pack.style.visibility = 'hidden';
      grabZone.disabled = true;
      finishRewardSequence();
    }
    else if (incremental && progress.result) triggerPackBurst();
    else if (incremental && progress.round && progress.round.holdMs >= progress.round.snapshot.intervalMs) {
      gestureHint.textContent = '点按释放 · 长按继续蓄力';
    }
  }, prefersReducedMotion ? 0 : 900);
}

function activateTearingFeedback() {
  gestureHint.classList.add('hidden');
  shakeBtn.hidden = true;
  packAura.classList.remove('active', 'god-mode');
  if (!pack.classList.contains('wincing')) sound.call('ouch');
  tearFlap.classList.add('visible');
  pack.classList.remove('tugging');
  pack.classList.add('tearing', 'wincing');
}

function autoCompleteTear(responseSec) {
  tearState.p.configure(responseSec);
  tearState.p.to = 1;
  tearState.zAngle.to = rand(14, 30);
  tearState.xAngle.to = -rand(20, 44);
}

function triggerPackBurst() {
  const resumed = incremental && Boolean(progress.result);
  if (incremental && !resumed) {
    finishCharge();
    if (!progress.round) startRound(progress);
    try {
      settleRound(progress);
      resultPage = 0;
      currentPackRoll = currentResultPack();
      persistProgress();
    } catch (error) {
      tearState.p.to = 0;
      pack.classList.remove('tearing', 'wincing', 'tugging');
      stageState = 'idle';
      grabZone.disabled = false;
      gestureHint.textContent = error.message;
      gestureHint.classList.remove('hidden');
      return;
    }
  }
  const releasedPointer = dragSession?.id;
  stageState = 'open';
  openedAtSec = clockSec;
  dragSession = null;
  if (releasedPointer !== undefined && grabZone.hasPointerCapture(releasedPointer)) grabZone.releasePointerCapture(releasedPointer);
  if (shakeBtn) shakeBtn.hidden = true;
  packAura.classList.remove('active', 'god-mode');

  // 结算开包计数与保底进度
  if (!resumed) binderState.packsOpened += 1;
  if (!incremental && currentPackRoll.maxRank >= 4) {
    binderState.pitySinceUltra = 0;
  } else if (!incremental) {
    binderState.pitySinceUltra += 1;
  }
  luckArmed = false;
  saveBinderState();
  updateHud();

  tearState.p.x = tearState.p.to = 1;
  if (!incremental) updateTearClips(1);
  grabZone.disabled = true;
  if (incremental) {
    againBtn.hidden = false;
    updateBatchSummary();
    gestureHint.classList.add('hidden');
    pack.classList.remove('prism-opening');
  }

  const godBurst = currentPackRoll.isGodPack && !resumed;
  if (godBurst) {
    const count = incremental ? money(progress.result.count) : '5';
    showPullBanner('GOD PACK TRIGGERED', `欧皇全闪包降临 · ${count} 张全高罕悬念卡`, 3600);
  }

  liveStatus.textContent = `${currentTheme.name} 卡包已拆开，点击发光卡背揭晓稀有卡牌。`;
  packPose.rx.configure(0.3);
  packPose.ry.configure(0.3);
  packPose.rx.to = 0;
  packPose.ry.to = 0;

  if (prefersReducedMotion) {
    pack.style.visibility = 'hidden';
    jetAnchor.style.visibility = 'hidden';
    tearFlap.className = 'tear-flap';
  } else {
    if (!incremental) stripFlight = {
      x: 0,
      y: 0,
      vx: tearState.dir * 245,
      vy: -1880,
      rz: tearState.zAngle.x,
      vrz: 520,
      rx: tearState.xAngle.x,
      vrx: -320,
    };
    packPose.y.v += 320;
    packPose.rz.v -= tearState.dir * 40;
    if (incremental) preloadConfettiPool(godBurst);
    launchConfetti();

    const [mx, my] = stageToScreen(packPose.x.x, packPose.y.x - packHeight * 0.34, 20);
    shockRings.push(
      { x: mx, y: my, r0: packWidth * 0.22, r1: packWidth * 1.35, age: 0, life: 0.46, color: godBurst ? '#ffd454' : '#5ce6ff', width: 4.2 },
      { x: mx, y: my, r0: packWidth * 0.18, r1: packWidth * 1.65, age: -0.05, life: 0.52, color: '#ff66dc', width: 2.8 }
    );
    emitScreenSparks(mx, my, {
      count: isCoarsePointer ? 24 : 42,
      colors: ['#ffd454', '#ffffff', '#5ce6ff', '#ff66dc', '#4fd9a0'],
      speedMin: 180,
      speedMax: 620,
      gravity: 540,
      lifeMin: 0.36,
      lifeMax: 0.78,
      scaleMin: 0.75,
      scaleMax: 1.5,
    });
    if (!resumed) triggerStageImpact(godBurst ? 'secret' : 'ultra');
  }

  spawnPackCards();
  sound.call('setRip', 0);
  sound.call('burst', godBurst);
  if (prefersReducedMotion) {
    for (const c of cards) sound.call('cardLand', c.slot);
  }
}

/* ---------- 指针、横扫翻牌与键盘交互 ---------- */
function startCharge() {
  if (!incremental || progress.result || !parameters(progress).hold) return false;
  if (!progress.round) startRound(progress);
  chargeAt = performance.now();
  $('#chargePacks').hidden = false;
  $('#chargeLight').hidden = prefersReducedMotion;
  pack.classList.add('prism-charging');
  renderChargeStatus(progress.round);
  updateHud();
  positionChargeEffects();
  pulsePack(false);
  return true;
}

function pulsePack(eventHit) {
  if (prefersReducedMotion) return;
  const strength = eventHit ? 1.55 : 1;
  packPose.rz.v += (Math.random() < .5 ? -1 : 1) * 310 * strength;
  packPose.x.v += (Math.random() < .5 ? -1 : 1) * 390 * strength;
  packPose.y.v -= 260 * strength;
  squeezeSpring.v += 7 * strength;
  const light = $('#chargeLight');
  light.getAnimations().forEach((animation) => animation.cancel());
  light.animate([{ scale: 1.25, opacity: .7 }, { scale: .9, opacity: 1, offset: .45 }, { scale: 1, opacity: 1 }], { duration: 370 });
  const [x, y] = stageToScreen(...packLocalToStage(50, 45, 18));
  const color = eventHit ? '#ffd454' : '#5ce6ff';
  shockRings.push({ x, y, r0: packWidth * .28, r1: packWidth * (eventHit ? 1.35 : .9), age: 0, life: .46, color, width: eventHit ? 4.3 : 2.7 });
  emitScreenSparks(x, y, { count: eventHit ? 32 : 12, colors: [color, '#a288ff', '#ffffff'], speedMin: 70, speedMax: eventHit ? 340 : 220, gravity: 60 });
}

function renderChargeStatus(round) {
  const counter = $('#chargePacks');
  counter.textContent = `×${money(round.normalDraws + round.extraDraws)}`;
  counter.dataset.quotaReady = String(round.usedGroups >= round.snapshot.groupLimit);
  chargeBadgeWidth = counter.offsetWidth;
  chargeBadgeHeight = counter.offsetHeight;
  if (!prefersReducedMotion) {
    counter.getAnimations().forEach((animation) => animation.cancel());
    counter.animate([{ scale: .88 }, { scale: 1.3, offset: .32 }, { scale: 1 }], { duration: 330, easing: 'ease-out' });
  }
}

function positionChargeEffects() {
  const [x, y] = stageToScreen(...packLocalToStage(50, 48, 26));
  const { right, top } = pack.getBoundingClientRect();
  const edge = innerWidth - chargeBadgeWidth - 12;
  const gap = innerWidth < 600 ? 16 : 32;
  const fitsAtSide = right + gap + Math.max(chargeBadgeWidth, 112) <= innerWidth - 12;
  const left = clamp(fitsAtSide ? right + gap : right - chargeBadgeWidth * .48, 12, Math.max(12, edge));
  const badgeTop = clamp(fitsAtSide ? top + 22 : top - chargeBadgeHeight - gap, 57, innerHeight - chargeBadgeHeight - 76);
  $('#chargeLight').style.transform = `translate(${x}px, ${y}px)`;
  $('#chargePacks').style.translate = `${left}px ${badgeTop}px`;
  const effects = $('#chargeEffects');
  effects.dataset.position = fitsAtSide ? 'below' : 'beside';
  effects.style.left = `${fitsAtSide ? left : left - 10}px`;
  effects.style.top = `${badgeTop + chargeBadgeHeight + (fitsAtSide ? 12 : 0)}px`;
}

function showChargeEffects(events) {
  const extra = events.reduce((total, group) => total + group.extraDraws, 0);
  const promoted = events.reduce((total, group) => total + group.promotedCards, 0);
  const increase = events.reduce((total, group) => total + group.multiplierGain, 0);
  const layer = $('#chargeEffects');
  layer.replaceChildren();
  const pulses = [
    { count: extra, text: `+${money(extra)} 包`, style: '' },
    { count: promoted, text: `↑ ${money(promoted)} 张`, style: 'is-promotion' },
    { count: increase, text: `+${money(increase * 100)}%`, style: 'is-multiplier' },
  ];
  for (const { count, text, style } of pulses) {
    if (!count) continue;
    const effect = document.createElement('strong');
    effect.textContent = text;
    effect.className = ['charge-effect', style].filter(Boolean).join(' ');
    layer.append(effect);
  }
}

function updateCharge(now) {
  if (chargeAt === null) return;
  const elapsed = Math.max(0, now - chargeAt);
  chargeAt = Math.max(now, chargeAt);
  const round = progress.round;
  const prior = round.normalDraws;
  const wasFull = round.usedGroups >= round.snapshot.groupLimit;
  const events = advanceRound(progress, elapsed);
  $('#chargeLight').style.setProperty('--charge-energy', `${.45 + .55 * round.remainderMs / round.snapshot.intervalMs}`);
  if (round.normalDraws === prior) return;
  pulsePack(events.length > 0);
  const recent = events.at(-1);
  const quotaFilled = !wasFull && round.usedGroups === round.snapshot.groupLimit;
  if (quotaFilled) {
    sound.call('chargeReady');
    liveStatus.textContent = '事件额度已满，可以松手开包';
  } else if (recent) sound.call('cardTease', recent.multiplierGain ? 'ultra' : 'holo', 2);
  if (recent) showChargeEffects(events);
  renderChargeStatus(round);
  if (quotaFilled) kickNumber($('#chargePacks'), 1.32);
  updateHud();
  persistProgress();
}

function hideCharge() {
  chargeAt = null;
  $('#chargePacks').hidden = true;
  $('#chargeLight').hidden = true;
  $('#chargeEffects').replaceChildren();
  pack.classList.remove('prism-charging');
  updateHud();
}

function finishCharge() {
  if (chargeAt === null) return false;
  if (!document.hidden && document.hasFocus()) updateCharge(performance.now());
  hideCharge();
}

function initiateTear() {
  if (!tearState.p.to) tearState.dir = Math.random() < 0.5 ? -1 : 1;
  activateTearingFeedback();
  autoCompleteTear(tearState.p.to ? 0.18 : 0.52);
}

function openPrismPack() {
  if (stageState !== 'idle' || progress.result || settling) return;
  finishCharge();
  stageState = 'opening';
  grabZone.disabled = true;
  gestureHint.classList.add('hidden');
  if (prefersReducedMotion) { triggerPackBurst(); return; }
  const [x, y] = stageToScreen(...packLocalToStage(50, 48, 22));
  const flash = $('#openingFlash');
  flash.style.setProperty('--burst-x', `${x}px`);
  flash.style.setProperty('--burst-y', `${y}px`);
  flash.hidden = false;
  pack.classList.add('prism-opening');
  setTimeout(triggerPackBurst, 205);
  setTimeout(() => { flash.hidden = true; }, 620);
}

function clearDisplayedCards(keepTally = false) {
  for (const timer of valueTimers) clearTimeout(timer);
  valueTimers.clear();
  $('#valueImpacts')?.replaceChildren();
  if (incremental && !keepTally) $('#pageAmount').hidden = true;
  cards.forEach((card) => card.el.remove());
  cards = [];
  zoomedCard = null;
}

function currentResultPack() {
  const receipt = progress.result;
  return showsRepresentativePack(receipt) ? representativePack(receipt) : packPage(receipt, resultPage);
}

function hasMoreCardGroups() {
  return !showsRepresentativePack(progress.result) && (resultPage + 1) * PAGE_SIZE < visiblePrizeCount(progress.result);
}

function updateBatchSummary() {
  const receipt = progress.result;
  const summary = $('#batchSummary');
  const condensed = showsRepresentativePack(receipt);
  summary.hidden = !condensed;
  summary.replaceChildren();
  if (!condensed) return;
  const title = document.createElement('strong');
  title.textContent = `${money(receipt.count)} 张`;
  summary.append(title);
  for (const [index, count] of receipt.rarityCounts.entries()) {
    if (!count) continue;
    const piece = document.createElement('span');
    piece.dataset.rarity = RARITIES[index].key;
    piece.textContent = `${RARITIES[index].label} ${money(count)}`;
    summary.append(piece);
  }
}

function showNextCards() {
  if (!progress.result || settling) return;
  progress.result.displayPage = ++resultPage;
  persistProgress();
  clearDisplayedCards(true);
  currentPackRoll = packPage(progress.result, resultPage);
  stageState = 'open';
  openedAtSec = clockSec;
  orbitStartedAt = 0;
  flipAllBtn.hidden = true;
  continueCardsBtn.hidden = true;
  gestureHint.classList.add('hidden');
  spawnPackCards();
  if (!prefersReducedMotion) {
    for (const card of cards) { card.phase = 'ejected'; card.pose.y.x = 0; }
    beginCardOrbit();
  }
}

function canContinueCardGroup() {
  return stageState === 'spread' && Boolean(progress.result) && !settling && cards.length > 0 && cards.every((card) => card.revealed);
}

function continueCardGroup() {
  if (!canContinueCardGroup()) return false;
  const hasMore = hasMoreCardGroups();
  sound.call('click');
  if (hasMore) showNextCards();
  else finishRewardSequence();
  return true;
}

function finishRewardSequence() {
  const receipt = progress.result;
  if (!receipt || settling) return;
  settling = true;
  flipAllBtn.hidden = true;
  continueCardsBtn.hidden = true;
  againBtn.hidden = true;
  gestureHint.classList.add('hidden');
  receipt.cashoutRequested = true;
  persistProgress();
  const indicator = $('#pageAmount');
  indicator.hidden = false;
  const from = pendingTally(receipt);
  const total = receipt.income - receipt.paidIncome;
  indicator.dataset.phase = 'collect';
  $('#pageAmountValue').textContent = `+${formatGold(from)}`;
  kickNumber(indicator);
  payoutAnimation = {
    from, total, balance: progress.balance, started: performance.now(),
    phase: 'collect', moved: -1, lastBeat: -150, lastCoinAt: -Infinity,
  };
}

function updatePayout(now) {
  const animation = payoutAnimation;
  if (!animation) return;
  const indicator = $('#pageAmount');
  const amount = $('#pageAmountValue');
  const gold = $('#stageGold');
  const elapsed = now - animation.started;

  if (animation.phase === 'collect') {
    const collected = animation.from + Math.floor((animation.total - animation.from) * countProgress(elapsed, 360, 10));
    amount.textContent = `+${formatGold(collected)}`;
    if (elapsed >= 360) {
      indicator.classList.add('is-complete');
      indicator.dataset.phase = animation.phase = 'ready';
      animation.started = now;
      kickNumber(indicator, 1.18);
      sound.call('click');
    }
    return;
  }

  if (animation.phase === 'ready') {
    if (elapsed >= 200) {
      indicator.dataset.phase = gold.dataset.phase = animation.phase = 'transfer';
      animation.started = now;
      kickNumber(gold);
    }
    return;
  }

  if (animation.phase === 'transfer') {
    const moved = Math.floor(animation.total * countProgress(elapsed, GOLD_TRANSFER_MS, 14));
    if (moved !== animation.moved) {
      animation.moved = moved;
      amount.textContent = `+${formatGold(animation.total - moved)}`;
      gold.textContent = formatGold(animation.balance + moved);
      if (moved > 0 && elapsed - animation.lastBeat >= 150) {
        animation.lastBeat = elapsed;
        kickNumber(indicator, .96);
        kickNumber(gold, 1.08);
      }
      if (moved > 0 && moved < animation.total && elapsed - animation.lastCoinAt >= 42) {
        animation.lastCoinAt = elapsed;
        sound.call('goldTransferCoin');
      }
    }
    if (elapsed >= GOLD_TRANSFER_MS) {
      closeResult(progress);
      persistProgress();
      gold.textContent = formatGold(progress.balance);
      indicator.dataset.phase = gold.dataset.phase = animation.phase = 'done';
      animation.started = now;
      kickNumber(gold, 1.13);
      if (animation.total > 0) sound.call('goldTransferLand');
    }
    return;
  }

  if (elapsed >= 180) {
    delete indicator.dataset.phase;
    delete gold.dataset.phase;
    payoutAnimation = null;
    clearDisplayedCards();
    resultPage = 0;
    settling = false;
    enterFreshPack();
    showMilestone();
    if (openedByKeyboard && !$('#wealthMilestone').open) grabZone.focus({ preventScroll: true });
  }
}

function showMilestone() {
  if (!progress.milestone || progress.milestoneSeen || progress.result) return;
  const { activeMs, stats, levels } = progress.milestone;
  $('#wealthSummary').textContent = `用时 ${Math.floor(activeMs / 60000)} 分 ${Math.floor(activeMs / 1000) % 60} 秒 · 抽取 ${money(stats.draws)} 次 · 奖品 ${money(stats.prizes)} 件 · 最佳一轮 ${formatGold(stats.bestRound)}`;
  $('#wealthGrowth').textContent = `已解锁：${['U1', 'U2', 'U3', 'U4', 'U5'].filter((id) => levels[id]).map((id) => NODE_BY_ID[id].name).join('、') || '基础抽取'}`;
  $('#wealthMilestone').showModal();
}

if (incremental) {
  continueCardsBtn.addEventListener('click', continueCardGroup);
  stageEl.addEventListener('click', (event) => {
    if (event.button === 0 && binderModal.hidden && !$('#wealthMilestone').open && cards.every((card) => clockSec - card.flippedAt >= .24)) continueCardGroup();
  });
  $('#continueWealth').addEventListener('click', () => $('#wealthMilestone').close());
  $('#wealthMilestone').addEventListener('close', () => {
    progress.milestoneSeen = true;
    persistProgress();
  });
  window.addEventListener('keydown', (event) => {
    const isSpace = event.key === ' ';
    if (!isSpace && !(event.key === 'Enter' && event.target === grabZone)) return;
    if (event.altKey || event.ctrlKey || event.metaKey || !binderModal.hidden || $('#wealthMilestone').open
      || event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    if (event.repeat || chargeKey) return;
    if (isSpace && stageState === 'spread' && progress.result && !settling) {
      openedByKeyboard = true;
      if (!continueCardGroup() && !flipAllBtn.hidden) flipAllBtn.click();
      return;
    }
    if (!['enter', 'idle'].includes(stageState) || progress.result || settling) return;
    if (openPointerId !== null) {
      const pointerId = openPointerId;
      openPointerId = null;
      if (grabZone.hasPointerCapture(pointerId)) grabZone.releasePointerCapture(pointerId);
    }
    clearTimeout(enterTimer);
    stageState = 'idle';
    openedByKeyboard = true;
    if (chargeAt !== null || startCharge()) chargeKey = event.key;
    else openPrismPack();
  }, { capture: true });
  window.addEventListener('keyup', (event) => {
    if (event.key !== chargeKey) return;
    event.preventDefault();
    chargeKey = null;
    finishCharge();
    openedByKeyboard = true;
    openPrismPack();
  });
  document.addEventListener('visibilitychange', () => {
    progressTick = performance.now();
    if (document.hidden) {
      hideCharge();
      chargeKey = null;
      openPointerId = null;
      persistProgress();
    }
  });
  window.addEventListener('pagehide', () => { finishCharge(); persistProgress(); });
  window.addEventListener('pageshow', (event) => { if (event.persisted) location.reload(); });
  window.addEventListener('storage', (event) => {
    if (event.key !== CONFIG.storageKey) return;
    progressChangedElsewhere = true;
    if (document.hasFocus()) location.reload();
  });
  window.addEventListener('focus', () => { if (progressChangedElsewhere) location.reload(); });
}

shakeBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  dismissShowcaseCard();
  shakePackPeek();
});

flipAllBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  sound.call('click');
  const pending = cards
    .filter((c) => !c.revealed)
    .sort((a, b) => progress?.result?.displayOrder ? a.idx - b.idx : RARITY_META[a.def.rarity].rank - RARITY_META[b.def.rarity].rank);
  pending.forEach((c, idx) => {
    setTimeout(() => {
      if (cards.includes(c) && !c.revealed) flipCard(c);
    }, idx * 145);
  });
});

grabZone.addEventListener('pointerdown', (e) => {
  openedByKeyboard = false;
  dismissShowcaseCard();
  if (e.button !== 0 || dragSession || (incremental && (progress.result || chargeKey || settling || openPointerId !== null))) return;
  if (stageState === 'enter') {
    clearTimeout(enterTimer);
    stageState = 'idle';
    squeezeSpring.v -= 6;
    for (const s of Object.values(packPose)) s.configure(0.28, 0.25);
  }
  if (stageState !== 'idle') return;
  grabZone.setPointerCapture(e.pointerId);
  sound.call('grab');
  if (incremental) {
    openPointerId = e.pointerId;
    startCharge();
    return;
  }
  dragSession = {
    id: e.pointerId,
    x0: e.clientX,
    y0: e.clientY,
    p0: tearState.p.to,
    moved: false,
    dy: 0,
    steer: 0,
  };
});

grabZone.addEventListener('pointermove', (e) => {
  if (!dragSession || e.pointerId !== dragSession.id || stageState !== 'idle') return;
  if (e.pointerType === 'mouse' && !e.buttons) {
    endDrag(e);
    return;
  }

  const dx = e.clientX - dragSession.x0;
  let dy = e.clientY - dragSession.y0;

  if (!dragSession.moved) {
    if (Math.hypot(dx, dy) < 6) return;
    dragSession.moved = true;
    tearState.p.configure(0.1);
    pack.classList.add('tugging');
  }

  if (tearState.p.to === 0) {
    dragSession.dy = dy;
    if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 0.5) return;
    tearState.dir = dx < 0 ? -1 : 1;
    dragSession.y0 = e.clientY;
    dy = 0;
  }

  activateTearingFeedback();
  const deltaP = (dragSession.p0 ? Math.abs(dx) : dx * tearState.dir) / (packWidth * 0.85);
  tearState.p.to = clamp(dragSession.p0 + deltaP, tearState.p.to, 1);
  tearState.zAngle.to = 6 + tearState.p.to * 14 + clamp(-dy * 0.16, -6, 22);
  tearState.xAngle.to = -(8 + tearState.p.to * 22) - clamp(-dy * 0.2, 0, 24);

  const targetSteer = clamp(dy / Math.max(60, Math.abs(dx)), -0.7, 0.7) * (packWidth / packHeight);
  dragSession.steer += (targetSteer - dragSession.steer) * 0.3;
  steerRemainingTear(dragSession.steer, tearState.p.x, tearState.dir);
});

function endDrag(e) {
  if (incremental) {
    if (openPointerId === null || (e.pointerId !== undefined && e.pointerId !== openPointerId)) return;
    openPointerId = null;
    finishCharge();
    if (e.type === 'pointerup') openPrismPack();
    else persistProgress();
    return;
  }
  if (!dragSession || (e.pointerId !== undefined && e.pointerId !== dragSession.id)) return;
  didDragMove = dragSession.moved;
  dragSession = null;
  if (!didDragMove || stageState !== 'idle') return;

  if (tearState.p.to > 0.54) {
    autoCompleteTear(0.18);
    return;
  }
  sound.call(pack.classList.contains('wincing') ? 'relief' : 'boing');
  pack.classList.remove('tearing', 'wincing', 'tugging');
  tearState.zAngle.to = 3 + tearState.p.to * 10;
  tearState.xAngle.to = -tearState.p.to * 14;
}

for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  grabZone.addEventListener(evt, endDrag);
}

grabZone.addEventListener('click', (e) => {
  if (incremental) {
    if (e.detail === 0) openPrismPack();
    return;
  }
  if (didDragMove && e.detail) {
    didDragMove = false;
    return;
  }
  if (stageState !== 'idle' || (incremental && (progress.result || tearState.p.to >= 1))) return;
  openedByKeyboard = e.detail === 0;
  initiateTear();
});

window.addEventListener('click', () => {
  if (showcaseCard) dismissShowcaseCard();
  if (zoomedCard) zoomedCard = null;
});

window.addEventListener('pointermove', (e) => {
  const vx = Math.abs(e.clientX - pointer.prevX);
  pointer.prevX = e.clientX;
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.inside = true;
  pointer.isTouch = e.pointerType !== 'mouse';

  // 未拆封时快速左右晃动指针自动触发摇包验包
  if (!incremental && stageState === 'idle' && !dragSession && tearState.p.to === 0 && binderModal.hidden) {
    if (vx > 34) {
      pointerShakeEnergy += vx;
      if (pointerShakeEnergy > 290) {
        pointerShakeEnergy = 0;
        shakePackPeek();
      }
    }
  }

  // 扇形阶段按住指针横扫滑过未翻开卡牌即可丝滑连翻
  if (stageState === 'spread' && pointer.down && !zoomedCard && binderModal.hidden) {
    const hit = hitTestHoveredCard();
    if (hit && hit.phase === 'fanned' && !hit.revealed) {
      flipCard(hit);
    }
  }
});

window.addEventListener('pointerdown', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.prevX = e.clientX;
  pointer.inside = true;
  pointer.down = true;
  pointer.isTouch = e.pointerType !== 'mouse';
  pointer.tapped = true;
});

window.addEventListener('pointerup', () => {
  pointer.down = false;
});
window.addEventListener('pointercancel', () => {
  pointer.down = false;
});

document.documentElement.addEventListener('pointerleave', () => {
  pointer.inside = false;
  pointer.down = false;
});

window.addEventListener('blur', (e) => {
  if (incremental) { hideCharge(); chargeKey = null; persistProgress(); }
  endDrag(e);
  pointer.inside = false;
  pointer.down = false;
});

window.addEventListener('resize', () => {
  if (!window.innerWidth || !window.innerHeight) return;
  measureStage();
  fitLightJetBounds();
  if (stageState === 'idle' && tearState.p.x > 0) {
    updateTearClips(Math.min(1, tearState.p.x));
  }
  for (const c of cards) {
    if (c.fan) c.fan = computeFanSlot(c);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!binderModal.hidden) {
      closeBinder();
      return;
    }
    if (showcaseCard) {
      dismissShowcaseCard();
      return;
    }
    if (zoomedCard) {
      zoomedCard = null;
      return;
    }
  }
  if (stageState !== 'spread' || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
  const step = e.key === 'ArrowLeft' ? -1 : 1;
  const focused = cards.find((c) => c.el === document.activeElement);
  const nextSlot = focused ? clamp(focused.slot + step, 0, cards.length - 1) : step > 0 ? 0 : cards.length - 1;
  cards.find((c) => c.slot === nextSlot)?.el.focus({ preventScroll: true });
  e.preventDefault();
});

againBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  sound.call('click');
  if (incremental) {
    finishRewardSequence();
    return;
  }
  clearDisplayedCards();
  flipAllBtn.hidden = true;
  againBtn.hidden = true;
  enterFreshPack();
  if (openedByKeyboard) grabZone.focus();
});

/* ---------- 主渲染循环 ---------- */
function tick(nowMs) {
  if (incremental) {
    updatePayout(nowMs);
    if (!document.hidden && document.hasFocus()) {
      if (!$('#wealthMilestone').open) progress.activeMs += Math.max(0, Math.min(250, nowMs - progressTick));
      updateCharge(nowMs);
      if (nowMs - lastProgressSave >= 5000) { lastProgressSave = nowMs; persistProgress(); }
    }
    progressTick = nowMs;
  }
  const dt = Math.min(0.05, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  clockSec += dt;
  pointerShakeEnergy *= Math.exp(-dt * 4.5);

  const motionScale = prefersReducedMotion ? 0 : 1;
  const isBeingTorn = pack.classList.contains('tearing');
  const verticalTug =
    motionScale && dragSession?.moved && !tearState.p.to
      ? Math.sign(dragSession.dy) * 170 * (1 - 1 / (1 + Math.abs(dragSession.dy) / 170))
      : 0;

  squeezeSpring.to = verticalTug ? -Math.abs(verticalTug) / 90 : isBeingTorn && stageState === 'idle' ? motionScale : 0;

  if (stageState === 'enter' || stageState === 'idle') {
    const dragDamp = dragSession?.moved ? 0.25 : 1;
    const tiltFactor = dragDamp * (prefersReducedMotion ? 0.5 : 1);
    const nx = pointer.inside ? clamp((pointer.x / window.innerWidth) * 2 - 1, -1, 1) : 0;
    const ny = pointer.inside ? clamp((pointer.y / window.innerHeight) * 2 - 1, -1, 1) : 0;

    packPose.y.to = Math.sin(clockSec * 1.4) * 7 * motionScale + verticalTug;
    packPose.ry.to = nx * 22 * tiltFactor;
    packPose.rx.to = -ny * 16 * tiltFactor - squeezeSpring.x * 6;
    packPose.rz.to = Math.sin(clockSec * 0.9) * 1.6 * motionScale - (isBeingTorn && tearState.p.x > 0 ? tearState.dir * tearState.p.x * 3 : 0);

    if (stageState === 'idle' && !dragSession && tearState.p.to < 1 && motionScale && clockSec > nextIdleNudgeSec) {
      packPose.rz.v += (Math.random() < 0.5 ? -1 : 1) * 68;
      if (tearState.p.to > 0) tearState.zAngle.v += 115;
      nextIdleNudgeSec = clockSec + rand(4.2, 7.0);
    }
  }

  if (clockSec > nextBlinkSec) {
    nextBlinkSec = clockSec + rand(2.2, 5.4);
    if (motionScale && !isBeingTorn) triggerBlink(packEyes);
  }

  // 吉祥物瞳孔跟随指针
  {
    const dx = pointer.x - (window.innerWidth / 2 + packPose.x.x);
    const dy = pointer.y - (window.innerHeight / 2 + packPose.y.x - packHeight * 0.02);
    const dist = Math.hypot(dx, dy) || 1;
    const maxShift = pointer.inside ? Math.min(1, dist / 260) * packWidth * 0.035 : 0;
    pupilOffset.x.to = (dx / dist) * maxShift;
    pupilOffset.y.to = (dy / dist) * maxShift;
  }

  // 240Hz 子步进更新全部弹簧
  const allSprings = [
    ...Object.values(packPose),
    ...Object.values(pupilOffset),
    tearState.p,
    tearState.zAngle,
    tearState.xAngle,
    squeezeSpring,
    jetGlowSpring,
    ...jetRibbons.map((r) => r.growth),
    ...cards.flatMap((c) => [...Object.values(c.pose), c.flip]),
    ...(showcaseCard ? Object.values(showcaseCard.pose) : []),
  ];
  const substeps = Math.max(1, Math.ceil(dt * 240));
  const subDt = dt / substeps;
  for (let s = 0; s < substeps; s++) {
    for (const sp of allSprings) sp.step(subDt);
  }

  // 撕裂推进、铝箔裂口星火与音效联动
  if (stageState === 'idle' && tearState.p.x > 0) {
    const p = Math.min(1, tearState.p.x);
    const dp = p - tearState.prevP;
    tearState.prevP = p;

    sound.call('setRip', dp > 0 ? Math.pow(dp / Math.max(dt, 0.004) / 4, 0.6) : 0);

    if (dp > 0 && motionScale) {
      packPose.rz.v += rand(-1, 1) * Math.min(dp, 0.02) * 880;
      packPose.y.v += dp * 410;
      tearState.zAngle.v += dp * 290;
      squeezeSpring.v += dp * 19;
      for (const b of jetRibbons) if (b.active) b.growth.v += dp * 6;

      // 沿撕裂尖端实时迸射铝箔金属与虹彩火花
      sparkCarry += dp * 46;
      const emitCount = Math.min(6, Math.floor(sparkCarry));
      if (emitCount > 0) {
        sparkCarry -= emitCount;
        const tipX = tearState.dir > 0 ? p * 100 : 100 - p * 100;
        const tipY = tearYAt(tipX);
        const [wx, wy, wz] = packLocalToStage(tipX, tipY, 8);
        const [sx, sy] = stageToScreen(wx, wy, wz);
        emitScreenSparks(sx, sy, {
          count: emitCount,
          colors: ['#ffffff', '#dce8ff', '#ffd454', '#5ce6ff', '#ff66dc'],
          speedMin: 70,
          speedMax: 250,
          gravity: 640,
          lifeMin: 0.18,
          lifeMax: 0.42,
          scaleMin: 0.45,
          scaleMax: 0.95,
        });
      }
    }

    if (dp > 0 || Math.abs(tearState.p.v) > 0.001) {
      updateTearClips(p);
    }

    const breeze = dragSession ? 0 : motionScale * (Math.sin(clockSec * 5.3) + Math.sin(clockSec * 8.7) * 0.5);
    tearFlap.style.transform = `rotateZ(${(tearState.zAngle.x + breeze) * tearState.dir}deg) rotateX(${tearState.xAngle.x + breeze * 1.5}deg)`;

    if (p > 0.985 && tearState.p.to >= 1) {
      triggerPackBurst();
    }
  }

  // 彩虹光流步进
  jetGlowSpring.to =
    (stageState === 'idle' && tearState.p.x > 0) || ((stageState === 'open' || stageState === 'spread') && !prefersReducedMotion && !jetDrained)
      ? 1
      : 0;
  if (jetGlowSpring.x > 0.003 || jetGlowSpring.to) {
    lightJet.style.opacity = jetGlowSpring.x.toFixed(3);
    stepLightJet(dt);
  }

  // 撕断封口条抛物线飞走
  if (stripFlight) {
    stripFlight.vy += 2600 * dt;
    stripFlight.x += stripFlight.vx * dt;
    stripFlight.y += stripFlight.vy * dt;
    stripFlight.rz += stripFlight.vrz * dt;
    stripFlight.rx += stripFlight.vrx * dt;
    tearFlap.style.transform = `translate3d(${stripFlight.x}px, ${stripFlight.y}px, 0) rotateZ(${stripFlight.rz * tearState.dir}deg) rotateX(${stripFlight.rx}deg)`;
    if (clockSec - openedAtSec > 1.6) {
      stripFlight = null;
      tearFlap.className = 'tear-flap';
    }
  }

  // 空铝箔袋反冲坠落
  if (stageState === 'open' && !packFall && !prefersReducedMotion && clockSec - openedAtSec > 0.02) {
    packFall = { y: 0, v: (1500 * packHeight) / 420 };
  }
  if (packFall && packFall.y < window.innerHeight) {
    packFall.v += 2800 * dt;
    packFall.y += packFall.v * dt;
    packPose.rz.to = tearState.dir * 9;
  }

  if (pack.style.visibility !== 'hidden') {
    const fallY = packFall ? packFall.y : 0;
    pack.style.transform =
      `translate3d(${packPose.x.x}px, ${packPose.y.x + fallY}px, 0) ` +
      `rotateX(${packPose.rx.x}deg) rotateY(${packPose.ry.x}deg) rotateZ(${packPose.rz.x}deg) ` +
      `scale3d(${1 + 0.03 * squeezeSpring.x}, ${1 - 0.06 * squeezeSpring.x}, 1)`;

    if (!packFall) {
      pack.style.setProperty('--glint-x', clamp(-packPose.ry.x * 0.12, -1.5, 3).toFixed(2));
      pack.style.setProperty('--glint-op', clamp(0.8 - packPose.ry.x * 0.012, 0.45, 1).toFixed(2));
      pack.style.setProperty('--shine-pos', clamp(50 + packPose.ry.x * 1.2, 20, 80).toFixed(1));
      pack.style.setProperty('--shine-op', clamp(0.85 + packPose.rx.x * 0.015, 0.5, 1).toFixed(2));
      pack.style.setProperty('--hue-shift', clamp(packPose.ry.x * 1.2 + packPose.rx.x * 0.8, -22, 22).toFixed(1));
      for (const pEl of packPupils) {
        pEl.style.transform = `translate(${pupilOffset.x.x}px, ${pupilOffset.y.x}px)`;
      }
    }
    if (fallY > window.innerHeight) pack.style.visibility = 'hidden';
  }

  if (!packFall) {
    jetAnchorFrozen = { y: packPose.y.x, rx: packPose.rx.x, ry: packPose.ry.x, rz: packPose.rz.x, sq: squeezeSpring.x };
    jetAnchor.style.transform = pack.style.transform;
    if (chargeAt !== null) positionChargeEffects();
  } else if (Math.abs(jetAnchorFrozen.rz) + Math.abs(jetAnchorFrozen.rx) + Math.abs(jetAnchorFrozen.sq) > 0.01) {
    const decay = Math.exp(-dt / 0.05);
    jetAnchorFrozen.rz *= decay;
    jetAnchorFrozen.rx *= decay;
    jetAnchorFrozen.ry *= decay;
    jetAnchorFrozen.sq *= decay;
    jetAnchor.style.transform =
      `translate3d(${packPose.x.x}px, ${jetAnchorFrozen.y}px, 0) ` +
      `rotateX(${jetAnchorFrozen.rx}deg) rotateY(${jetAnchorFrozen.ry}deg) rotateZ(${jetAnchorFrozen.rz}deg) ` +
      `scale3d(${1 + 0.03 * jetAnchorFrozen.sq}, ${1 - 0.06 * jetAnchorFrozen.sq}, 1)`;
  }

  groundShadow.style.transform = `translate3d(${packPose.x.x}px, ${packHeight / 2 + 26}px, 0) scale(${1 - packPose.y.x / 300})`;
  groundShadow.style.opacity = String(
    stageState === 'enter' || stageState === 'idle'
      ? clamp(1 - Math.abs(packPose.x.x) / 300, 0, 1)
      : packFall
        ? clamp(1 - packFall.y / 160, 0, 1)
        : 0
  );

  // 卡牌出包、螺旋与扇形交互
  if (stageState === 'open' && !orbitStartedAt && prefersReducedMotion) {
    orbitStartedAt = clockSec;
    scene.classList.add('flat');
  }
  if (stageState === 'open' && !orbitStartedAt && !prefersReducedMotion && cards.length && cards.every((c) => c.phase === 'ejected')) {
    const mouthY = packPose.y.x + (packFall ? packFall.y : 0) + packHeight * (Math.max(...tearVertices.map((q) => q[1])) / 100 - 0.5);
    const cardHeightApprox = packWidth * 1.176;
    if (cards.every((c) => c.pose.y.x + cardHeightApprox * 0.36 < mouthY)) {
      beginCardOrbit();
    }
  }

  for (const c of cards) {
    if (c.phase === 'orbit') stepCardOrbit(c);
  }

  [...cards].sort((a, b) => a.pose.z.x - b.pose.z.x).forEach((c, rankIdx) => {
    c.depthRank = rankIdx + 1;
  });

  const hoveredTarget = binderModal.hidden && (pointer.inside || pointer.tapped) ? hitTestHoveredCard() : null;
  const isPortraitLayout = window.innerHeight > window.innerWidth * 1.15;
  pointer.tapped = false;

  for (const c of cards) {
    const p = c.pose;
    const sinceOpen = clockSec - openedAtSec;

    if (c.phase === 'inside' && !prefersReducedMotion && sinceOpen > c.idx * 0.022) {
      c.phase = 'ejected';
      p.s.to = 1;
      p.y.k = 0;
      p.y.c = 1.2;
      p.y.v = (-rand(1260, 1450) * packHeight) / 420;
    }

    // 翻面跨过 90 度瞬间弹出 3D 角色立绘
    if (!c.frontShown && c.flip.x < 90) {
      c.frontShown = true;
      c.el.classList.add('front-visible');
    }

    if (c.phase === 'fanned') {
      const isZoomed = zoomedCard === c;
      if (c === hoveredTarget) {
        c.touchHoldUntil = clockSec + (pointer.isTouch ? 1.1 : 0);
      }
      const active = isZoomed || c === hoveredTarget || clockSec < c.touchHoldUntil || c.kbFocused;
      c.hovered = active;

      if (c.kbFocused && c !== hoveredTarget) {
        c.hx = 0.5 + Math.sin(clockSec * 1.7) * 0.22 * motionScale;
        c.hy = 0.5 + Math.cos(clockSec * 1.3) * 0.16 * motionScale;
      }

      if (active !== c.wasHovered) {
        c.wasHovered = active;
        c.el.classList.toggle('hovered', active);
        if (active) {
          if (!c.revealed && RARITY_META[c.def.rarity].rank >= 2) {
            sound.call('cardTease', incremental ? 'rare' : c.def.rarity, c.slot);
          } else {
            sound.call('cardHover', c.slot);
          }
        }
      }

      if (motionScale && c.revealed && clockSec > c.nextBlink) {
        c.nextBlink = clockSec + rand(2.2, 5.4);
        triggerBlink(c.eyes, Math.random() < 0.25 ? 2 : 1);
      }

      const f = c.fan;
      const idleWave = clockSec * 0.8 + c.idx * 1.9;
      // 未翻开高罕卡在悬停时带有细微蓄力震颤
      const suspenseTremor =
        !c.revealed && active && motionScale && RARITY_META[c.def.rarity].rank >= 3
          ? Math.sin(clockSec * 44) * (RARITY_META[c.def.rarity].rank - 1.5) * 0.55
          : 0;

      if (isZoomed) {
        p.x.to = 0;
        p.y.to = -window.innerHeight * 0.04;
        p.z.to = 260;
        p.rz.to = 0;
        p.s.to = Math.min(1.32, (window.innerWidth * 0.78) / (packWidth * 0.84));
        p.rx.to = (0.5 - c.hy) * 32;
        p.ry.to = (c.hx - 0.5) * 36;
      } else if (zoomedCard || showcaseCard) {
        p.x.to = f.x * 1.06;
        p.y.to = f.y + 18;
        p.z.to = f.z - 80;
        p.rz.to = f.rz;
        p.s.to = f.s * 0.92;
        p.rx.to = 0;
        p.ry.to = 0;
      } else {
        const tiltSign = c.revealed ? 1 : -1;
        p.x.to = f.x;
        p.s.to = f.s;
        p.y.to = f.y + (active ? -18 : Math.sin(idleWave * 1.2) * 5 * motionScale);
        p.z.to = f.z + (active ? 115 : 0);
        p.rz.to = (active ? f.rz * 0.3 : f.rz) + suspenseTremor;
        p.rx.to = active ? (0.5 - c.hy) * 32 : Math.cos(idleWave * 0.9) * 4 * motionScale;
        p.ry.to = active ? (c.hx - 0.5) * 36 * tiltSign : Math.sin(idleWave) * 8 * motionScale;
      }
    }

    const isFree = c.phase === 'fanned' || c.phase === 'orbit';
    const rx = isFree ? p.rx.x - clamp(p.y.v * 0.006, -8, 8) : packPose.rx.x;
    const tiltRy = isFree ? p.ry.x + clamp(p.x.v * 0.008, -12, 12) : packPose.ry.x;
    const totalRy = tiltRy + c.flip.x;

    c.el.style.transform =
      `translate3d(${p.x.x}px, ${p.y.x}px, ${p.z.x}px) ` +
      `rotateZ(${p.rz.x}deg) rotateX(${rx}deg) rotateY(${totalRy}deg) scale(${p.s.x})`;

    if (isFree) {
      c.elevated = zoomedCard === c || (!zoomedCard && (c.hovered || (c.elevated && p.z.x > c.fan.z + 30)));
    }
    c.el.style.zIndex = String(zoomedCard === c ? 20 : c.elevated ? 10 : c.phase === 'orbit' || isPortraitLayout ? c.depthRank : cards.length - c.idx);

    if (c.phase === 'fanned' && c.frontShown) {
      const nx = clamp(tiltRy / 24, -1, 1);
      const ny = clamp(rx / 24, -1, 1);
      c.faceEl.style.setProperty('--px', (50 + nx * 50).toFixed(1));
      c.faceEl.style.setProperty('--py', (50 - ny * 50).toFixed(1));
      c.faceEl.style.setProperty('--hyp', Math.min(1, Math.hypot(nx, ny)).toFixed(3));
    }
  }

  // 图鉴独立 3D 展示卡更新
  if (showcaseCard) {
    const sp = showcaseCard.pose;
    const active = hoveredTarget === showcaseCard;
    sp.rx.to = active ? (0.5 - showcaseCard.hy) * 32 : Math.cos(clockSec * 1.1) * 6 * motionScale;
    sp.ry.to = active ? (showcaseCard.hx - 0.5) * 36 : Math.sin(clockSec * 0.9) * 14 * motionScale;
    showcaseCard.el.style.transform =
      `translate3d(${sp.x.x}px, ${sp.y.x}px, ${sp.z.x}px) ` +
      `rotateX(${sp.rx.x}deg) rotateY(${sp.ry.x}deg) scale(${sp.s.x})`;
    const nx = clamp(sp.ry.x / 24, -1, 1);
    const ny = clamp(sp.rx.x / 24, -1, 1);
    showcaseCard.faceEl.style.setProperty('--px', (50 + nx * 50).toFixed(1));
    showcaseCard.faceEl.style.setProperty('--py', (50 - ny * 50).toFixed(1));
    showcaseCard.faceEl.style.setProperty('--hyp', Math.min(1, Math.hypot(nx, ny)).toFixed(3));
  }

  if (stageState === 'open' && orbitStartedAt && clockSec > orbitStartedAt + (prefersReducedMotion ? 0.1 : ORBIT_DURATION + 0.22)) {
    stageState = 'spread';
    updateDockButtons();
    if (openedByKeyboard) (flipAllBtn.hidden ? (incremental && !continueCardsBtn.hidden ? continueCardsBtn : againBtn) : flipAllBtn).focus();
  }

  // 绘制纸屑、火花与翻牌冲击波
  if (confettiDirty) {
    ctx2d.setTransform(1, 0, 0, 1, 0, 0);
    ctx2d.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiDirty = false;
  }

  const dpr = confettiCanvas.width / window.innerWidth;
  const originX = window.innerWidth / 2;
  const originY = window.innerHeight * 0.4;
  const deg = Math.PI / 180;

  // 1. 冲击波扩散光环
  if (shockRings.length) {
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    shockRings = shockRings.filter((ring) => {
      ring.age += dt;
      if (ring.age < 0) return true;
      const u = ring.age / ring.life;
      if (u >= 1) return false;
      const ease = 1 - Math.pow(1 - u, 3);
      const r = ring.r0 + (ring.r1 - ring.r0) * ease;
      ctx2d.save();
      ctx2d.globalAlpha = Math.pow(1 - u, 1.6) * 0.9;
      ctx2d.strokeStyle = ring.color;
      ctx2d.lineWidth = Math.max(0.5, ring.width * (1 - u * 0.7));
      ctx2d.beginPath();
      ctx2d.arc(ring.x, ring.y, r, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.restore();
      confettiDirty = true;
      return true;
    });
  }

  // 2. 四芒星火花粒子
  if (sparkParticles.length) {
    sparkParticles = sparkParticles.filter((sp) => {
      sp.age += dt;
      if (sp.age >= sp.life) return false;
      sp.vy += sp.gravity * dt;
      sp.vx *= 1 - Math.min(0.9, 2.4 * dt);
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.rot += sp.spin * dt;
      const u = sp.age / sp.life;
      const k = dpr * sp.scale * (1 - u * 0.65);
      const cr = Math.cos(sp.rot);
      const sr = Math.sin(sp.rot);
      ctx2d.setTransform(k * cr, k * sr, -k * sr, k * cr, sp.x * dpr, sp.y * dpr);
      ctx2d.globalAlpha = Math.pow(1 - u, 1.25);
      ctx2d.fillStyle = sp.color;
      ctx2d.fill(STAR_SPARK_PATH);
      ctx2d.globalAlpha = 1;
      confettiDirty = true;
      return true;
    });
  }

  // 3. 3D 翻滚彩纸屑
  confettiBits = confettiBits.filter((b) => {
    if (b.age === undefined || (b.age += dt) < 0) return true;
    if (b.insidePouch) {
      b.ly -= (b.upSpeed * dt / packHeight) * 100;
      b.rot += b.spin * dt;
      if (b.ly > tearYAt(b.lx)) return true;
      [b.x, b.y, b.z] = packLocalToStage(b.lx, b.ly, b.lz);
      b.insidePouch = false;
      b.age = 0;
      b.rot0 = b.rot;
      b.vx = Math.sin(b.spreadAngle) * b.burstSpeed;
      b.vy = -Math.cos(b.spreadAngle) * b.burstSpeed;
      b.vz = rand(0, 160);
    }

    b.z += b.vz * dt;
    b.vy += 2600 * dt;
    b.vx += (Math.sin(b.phase) * b.flutterAmp + b.driftX) * dt;

    const speed = Math.hypot(b.vx, b.vy);
    const dragFactor = 1 / (1 + b.dragCoeff * Math.min(1, 0.06 + b.age / 0.45) * speed * dt);
    const tumbleRate = 0.35 + speed / 800;

    b.vx *= dragFactor;
    b.vy *= dragFactor;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.rot += b.spin * tumbleRate * dt;
    b.phase += 7 * tumbleRate * dt;

    if (b.y >= window.innerHeight / 2 + 40) return false;

    const persp = 1400 / (1400 - b.z);
    const k = dpr * persp * b.scale;
    const cr = Math.cos(b.rot * deg);
    const sr = Math.sin(b.rot * deg);
    const foreshorten = Math.cos((b.rot - b.rot0) * 0.7 * deg);

    ctx2d.setTransform(k * cr, k * sr, -k * sr * foreshorten, k * cr * foreshorten, (originX + b.x * persp) * dpr, (originY + (window.innerHeight * 0.1 + b.y) * persp) * dpr);
    ctx2d.fillStyle = b.color;
    ctx2d.fill(CONFETTI_SHAPES[b.shapeIdx]);
    confettiDirty = true;
    return true;
  });

  requestAnimationFrame(tick);
}

measureStage();
enterFreshPack();
if (incremental) showMilestone();
requestAnimationFrame(tick);

};
const playTree=()=>{
const { CONFIG, NODES, NODE_BY_ID, RARITIES }=modules['game-config'];
const { buyUpgrade, chargeEventWeights, nodeStatus, parameters }=modules['game-engine'];
const { loadProgress, money, formatGold, saveProgress }=modules['prism-progress'];
const { createSoundController }=modules['sound'];

const $ = (id) => document.getElementById(id);
let state = loadProgress();
let selected = 'Q1';
const sound = createSoundController();
const color = { 数量: '#63c997', 价值: '#d5a747', 幸运: '#ac85f7', 机制: '#5eb5dd' };
const positions = {
  root: [50, 50], Q1: [35, 45], Q2: [21, 53], Q3: [9, 41],
  V1: [46, 35], V2: [55, 22], V3: [47, 8],
  L1: [65, 45], L2: [79, 53], L3: [91, 41],
  U1: [42, 70], U2: [74, 72], U3: [29, 91], U4: [15, 72], U5: [58, 91],
};
const nodes = new Map();
const pct = (rate) => `${Number(rate.toFixed(4))}%`;
const describe = (rate) => {
  const guaranteed = Math.floor(rate / 100);
  const remainder = rate % 100;
  return guaranteed ? `必定 ${guaranteed} 次${remainder ? `，${pct(remainder)} 再追加一次` : ''}` : `${pct(remainder)} 触发一次`;
};
try { document.documentElement.dataset.studioLight = localStorage.getItem('sueberry.trial.smkt-pack-lighting') === 'day' ? 'day' : 'dark'; } catch {}
for (const [track, tint] of Object.entries(color)) {
  const label = document.createElement('span');
  label.style.setProperty('--node-color', tint);
  label.textContent = track;
  $('treeLegend').append(label);
}

const edges = [...NODES.flatMap((node) => node.requires.length
  ? node.requires.map((from) => [from, node.id]) : [['root', node.id]]), ['root', 'U1']];
const lines = edges.map(([from, to]) => {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', positions[from][0]); line.setAttribute('y1', positions[from][1]);
  line.setAttribute('x2', positions[to][0]); line.setAttribute('y2', positions[to][1]);
  line.style.setProperty('--line-color', color[NODE_BY_ID[to].track]);
  line.classList.toggle('cross-line', from !== 'root' && NODE_BY_ID[from].track !== NODE_BY_ID[to].track);
  $('treeLines').append(line);
  return [to, line];
});
for (const node of NODES) {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'tree-node'; button.dataset.node = node.id;
  button.style.setProperty('--x', `${positions[node.id][0]}%`);
  button.style.setProperty('--y', `${positions[node.id][1]}%`);
  button.style.setProperty('--node-color', color[node.track]);
  button.innerHTML = `<i class="tree-node-glyph" aria-hidden="true"></i><strong>${node.name}</strong>`;
  button.addEventListener('click', () => { selected = node.id; sound.call('click'); render(); });
  $('treeNodes').append(button); nodes.set(node.id, button);
}

function effectList(before, after, node) {
  if (node.track === '数量') return [['每次奖品', `${money(before.quantity)} → ${money(after.quantity)}`]];
  if (node.track === '价值') return [['基础价值', `×${money(before.valueFactor)} → ×${money(after.valueFactor)}`]];
  if (node.track === '幸运') return [
    ['幸运', `${before.luck} → ${after.luck}`],
    ...RARITIES.map((item, index) => [item.label, `${pct(before.probabilities[index] * 100)} → ${pct(after.probabilities[index] * 100)}`]),
    ['暴击触发率', `${pct(before.criticalRate)} → ${pct(after.criticalRate)}`],
    ['事件触发率', `${pct(before.eventRate)} → ${pct(after.eventRate)}`],
    ['品质溢出价值', `×${money(before.qualityFactor)} → ×${money(after.qualityFactor)}`],
  ];
  if (node.id === 'U1') return [['事件触发率', `${pct(before.eventRate)} → ${pct(after.eventRate)}`], ['本轮事件额度', `${after.groupLimit} 组`], ['蓄力周期', `${money(after.intervalMs / 1000)} 秒`]];
  if (node.id === 'U2') return [['暴击触发率', `${pct(before.criticalRate)} → ${pct(after.criticalRate)}`]];
  if (node.id === 'U4') return [['蓄力周期', `${money(before.intervalMs / 1000)} 秒 → ${money(after.intervalMs / 1000)} 秒`]];
  if (node.id === 'U5') return [['事件额度', `${before.groupLimit} 组 → ${after.groupLimit} 组`]];
  return [['整轮增值事件权重', `${pct(before.multiplierWeight * 100)} → ${pct(after.multiplierWeight * 100)}`]];
}

function render() {
  const current = parameters(state), node = NODE_BY_ID[selected], status = nodeStatus(state, selected);
  $('treeBalance').textContent = formatGold(state.balance);
  const goal = state.milestone ? '已达成' : formatGold(CONFIG.wealthGoal);
  $('treeGoal').textContent = `${formatGold(state.lifetime)} / ${goal}`;
  $('treeProgress').value = state.milestone ? 100 : Math.min(100, state.lifetime / CONFIG.wealthGoal * 100);
  $('treeQuantity').textContent = money(current.quantity);
  $('treeValue').textContent = `×${money(current.qualityFactor * current.valueFactor)}`;
  $('treeLuck').textContent = money(current.luck);
  $('treeOwned').textContent = `已习得 ${NODES.filter(({ id }) => state.levels[id] > 0).length} / ${NODES.length}`;
  for (const [id, button] of nodes) {
    button.dataset.available = nodeStatus(state, id).affordable === true;
    button.dataset.owned = state.levels[id] > 0;
    button.setAttribute('aria-pressed', String(id === selected));
    button.setAttribute('aria-label', `${NODE_BY_ID[id].name}，${state.levels[id]} 级`);
  }
  lines.forEach(([id, line]) => line.classList.toggle('owned-line', state.levels[id] > 0));
  $('nodeTrack').textContent = `${node.track} · Lv. ${state.levels[node.id]} / ${node.max ?? '∞'}`;
  $('nodeTrack').closest('.tree-detail').style.setProperty('--node-color', color[node.track]);
  $('nodeBadge').textContent = status.maxed ? '已满级' : status.affordable ? '可升级' : status.available ? '尚缺金币' : '未解锁';
  $('nodeName').textContent = node.name;
  $('nodeDescription').textContent = node.description;
  const after = parameters({ ...state, levels: { ...state.levels, [selected]: state.levels[selected] + 1 } });
  $('nodeEffects').innerHTML = status.maxed ? '' : effectList(current, after, node).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  const busy = Boolean(state.round || state.result);
  $('nodeState').textContent = busy ? '请回到拆包页，先完成并关闭本轮结算。' : status.reason;
  $('buyNode').disabled = busy || !status.affordable;
  $('buyNode').textContent = status.maxed ? '已完成' : Number.isFinite(status.cost) ? `${formatGold(status.cost)} · 升级` : '暂不可购买';
  $('currentOdds').innerHTML = RARITIES.map((item, i) => `<div style="--node-color:${item.color}"><dt>${item.label}</dt><dd>${pct(current.probabilities[i] * 100)}<br>${formatGold(item.min)}–${formatGold(item.max)}</dd></div>`).join('');
  $('triggerOdds').textContent = `每件暴击 ${state.levels.U2 ? describe(current.criticalRate) : '未解锁'} · 每周期事件 ${current.hold ? describe(current.eventRate) : '未解锁'}${current.hold ? ` · 每 ${money(current.intervalMs / 1000)} 秒判定 · 每轮 ${current.groupLimit} 组` : ''}`;
  const eventPool = chargeEventWeights(current);
  $('triggerPool').hidden = !current.hold;
  $('triggerPool').textContent = `触发后：追加 ${current.extraDraws} 包 ${pct(eventPool.extra * 100)} · 最多 ${current.promotionCards} 张非顶档牌升一档 ${pct(eventPool.promote * 100)} · 整轮增值 ${pct(eventPool.increase * 100)}`;
  $('treeStats').textContent = `已拆 ${money(state.stats.rounds)} 包 · ${money(state.stats.prizes)} 件奖品 · 最佳一轮 ${formatGold(state.stats.bestRound)} · 升级 ${state.stats.purchases.length} 次`;
}
$('buyNode').addEventListener('click', () => {
  if (!buyUpgrade(state, selected)) return;
  const saved = saveProgress(state);
  if (!saved) state = loadProgress();
  sound.call(saved ? 'cardFlip' : 'click', 'holo', 2);
  render();
  if (!saved) $('nodeState').textContent = '保存失败，请检查浏览器存储设置。';
});
function renderMute() {
  $('treeMute').textContent = sound.isMuted ? '开启声音' : '静音';
  $('treeMute').setAttribute('aria-pressed', String(sound.isMuted));
}
$('treeMute').addEventListener('click', () => { sound.toggleMute(); renderMute(); });
$('exportProgress').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'prism-playtest.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
window.addEventListener('storage', (event) => { if (event.key === CONFIG.storageKey) { state = loadProgress(); render(); } });
window.addEventListener('pageshow', (event) => { if (event.persisted) { state = loadProgress(); render(); } });
renderMute();
render();

};
const skill=location.hash==='#skills';
document.body.className=skill?'tree-page':'';
document.body.toggleAttribute('data-incremental',!skill);
document.body.append(document.getElementById(skill?'skills-view':'pack-view').content.cloneNode(true));
window.addEventListener('hashchange',()=>{if((location.hash==='#skills')!==skill)location.reload()});
if(skill){
  document.title='技能树 · 幸运增量';
  document.querySelector('.tree-back').addEventListener('click',e=>{e.preventDefault();location.replace('#pack')});
  playTree();
}else playPack();
})();