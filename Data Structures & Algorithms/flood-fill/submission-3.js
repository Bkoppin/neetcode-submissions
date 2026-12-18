class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(image, sr, sc, color) {
        let row = image.length
        let col = image[0].length
        let visit = new Set()
        let start = image[sr][sc]
        if(start === color) {
            return image
        }

        const dfs = (r, c) => {
            if(r === row ||
            c === col ||
            Math.min(r,c) < 0 ||
            image[r][c] !== start ||
            visit.has(`${r},${c}`)) {
                return
            }

            if(image[r][c] === start) {
                image[r][c] = color
            }

            dfs(r + 1, c)
            dfs(r, c + 1)
            dfs(r - 1, c)
            dfs(r, c - 1)
            return
        }
        dfs(sr,sc)
        return image
    }
}
