class Solution {
    /**
     * @param {number[][]}
     * @returns {number}
     */
    shortestPath(grid) {
        let row = grid.length;
        let col = grid[0].length
        if (grid[0][0] === 1 || grid[row - 1][col - 1] === 1) {
            return -1;
        }
        let visit = new Set()
        let que = []
        let length = 0
        let directions = [[0,1],[1,0],[-1,0],[0,-1]]

        visit.add('0,0');
        que.push([0,0])

        while(que.length > 0) {
            let size = que.length;
            for(let i = 0; i < size; i++) {
                let cell = que.shift();
                let r = cell[0]
                let c = cell[1]
                if (r === row - 1 && c === col - 1) {
                    return length;
                }

                for(let direction of directions) {
                    let dr = r + direction[0]
                    let dc = c + direction[1]
                    if( Math.min(dr, dc) < 0 || dr === row ||
                    dc === col ||
                    grid[dr][dc] === 1 ||
                    visit.has(`${dr},${dc}`)) {
                        continue
                    }
                    visit.add((`${dr},${dc}`))
                    que.push([dr,dc])
                }

            }
            length += 1
        }
        return -1
    }
}
