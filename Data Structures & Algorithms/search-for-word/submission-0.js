class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        let row = board.length
        let col = board[0].length
        let path = new Set()
        let directions = [[0,1],[1,0],[-1,0],[0,-1]]

        const dfs = (r, c, i) => {
            if(i === word.length) {
                return true
            }
            if(Math.min(r,c) < 0 || r === row
            || c === col || 
            board[r][c] !== word[i] ||
            path.has(`${r},${c}`)) {
                return false
            }

            path.add(`${r},${c}`)
            let result = dfs(r + 1, c, i + 1) ||
                dfs(r , c + 1, i + 1) ||
                dfs(r - 1, c, i + 1) ||
                dfs(r , c - 1, i + 1)
            path.delete((`${r},${c}`))
            return result
        }

        for(let m = 0; m < row; m++) {
            for(let  n = 0; n < col; n++) {
                if(board[m][n] === word[0]) {
                    if(dfs(m,n, 0)){
                        return true
                    }
                }
            }
        }
        return false
    }
}
