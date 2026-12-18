class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let row = grid.length
        let col = grid[0].length
        let islands = 0

        const dfs = (r,c) => {
            if(r === row ||
            c === col ||
            Math.min(r,c) < 0 ||
            grid[r][c] === "0") {
                return
            }

            grid[r][c] = '0'
            dfs(r + 1,c)
            dfs(r,c + 1)
            dfs(r - 1,c)
            dfs(r,c - 1)
        }

        for (let r = 0; r < row; r++) {
            for (let c = 0; c < col; c++) {
                if (grid[r][c] === '1') {
                    dfs(r, c);
                    islands++;
                }
            }
        }
        return islands
    }
}
