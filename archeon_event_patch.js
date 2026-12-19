// 아르케온VS트레이너 승리 시 신등급 '아르케온·창세' 지급 패치
if (b.mode === 'archeon_event') {
  const archCat = PET_CATALOG.find(p => p.id === 'g001');
  if (archCat && !state.user.party.some(p => p.name === archCat.name)) {
    state.user.party.push({
      uid: 'arch_' + Date.now(),
      catalogId: archCat.id,
      name: archCat.name,
      rarity: archCat.rarity,
      type: archCat.type,
      level: 1,
      mega: false,
      atk: archCat.baseAtk,
      hp: archCat.baseHp,
      maxHp: archCat.baseHp,
      color: archCat.color
    });
    log += ` · 신등급 ${archCat.name} 획득!`;
  } else {
    log += ` · 보스 전용 아르케온·창세 격파!`;
  }
  log += ` +${reward} 코인 (남은 HP 유지)`;
}
