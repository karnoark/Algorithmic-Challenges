function minCostToMoveChips(position: number[]): number {
    let even = 0
    let odd = 0
    position.forEach(i => i % 2 === 0 ? even++ : odd++)
    return Math.min(even, odd)
};