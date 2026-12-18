class Solution {
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid) {
        let row = grid.length
        let col = grid[0].length
        let visit = new Set()

        let dfs = (r, c) => {
            if(
                Math.min(r,c) < 0 ||
                r === row ||
                c === col ||
                grid[r][c] === 1 ||
                visit.has(`${r},${c}`)) {
                    return 0
                }
            if(r === row - 1 && c === col - 1) {
                return 1
            }

            visit.add(`${r},${c}`)
            let count = 0;
            count += dfs(r + 1,c)
            count += dfs(r,c + 1)
            count += dfs(r - 1,c)
            count += dfs(r, c - 1)

            visit.delete(`${r},${c}`)
            return count
        }
        let result = dfs(0,0)
        return result
    }
}
