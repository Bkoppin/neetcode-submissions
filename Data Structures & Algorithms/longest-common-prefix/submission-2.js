class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    // array [prefix prefire premed]

    // for a single word compare it to all other words for each letter
    // for each letter in blank
    // look at each word in strs

    longestCommonPrefix(strs) {

        let result = ""
        let curr = strs[0]
        let flag = false
        for(let j = 0; j < curr.length; j++) {
            for(let i = 0; i < strs.length; i++) {
                console.log(curr[j] === strs[i][j])
                if(curr[j] && strs[i] && curr[j] === strs[i][j]) {
                    flag = true
                } else {
                    flag = false
                    break
                }
            }
            if(flag) {
                result += curr[j]
            } else {
                break
            }
        }
        return result
    }
}
