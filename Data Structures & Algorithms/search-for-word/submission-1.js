class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        let row = board.length;
        let col = board[0].length;
        let visit = new Set();
        let flag = false;

        const dfs = (r,c,i) => {
            if(i === word.length) {
                return true
            }
            if(row === r ||
            col === c ||
            Math.min(r,c) < 0 ||
            visit.has(`${r},${c}`) ||
            word[i] !== board[r][c]) {
                return false
            }
            visit.add(`${r},${c}`)


            flag = dfs(r + 1,c, i + 1) || dfs(r - 1,c,i+1) || dfs(r,c + 1,i+1) || dfs(r,c - 1,i+1)

            visit.delete(`${r},${c}`)

            return flag
        }

        for(let m = 0; m < row; m++) {
            for(let n = 0; n < col; n++) {
                if(dfs(m, n, 0)) {
                    return true
                }
            }
        }
        return false
    }
}
