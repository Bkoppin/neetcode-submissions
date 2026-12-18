class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let row = grid.length
        let col = grid[0].length
        let islands = 0;
        let visit = new Set()

        const dfs = (r,c) => {
            if(row <= r ||
            col <= c ||
            Math.min(r,c) < 0 ||
            grid[r][c] === '0' ||
            visit.has(`${r},${c}`)) {
                return
            }

            visit.add(`${r},${c}`)
            dfs(r + 1,c)
            dfs(r - 1,c)
            dfs(r,c + 1)
            dfs(r,c - 1)
        }

        for(let r = 0; r < row; r++) {
            for(let c = 0; c < col; c++) {
                if(grid[r][c] === '1' && !visit.has(`${r},${c}`)) {
                    dfs(r,c)
                    islands++
                }
            }
        }
        return islands
    }
}
