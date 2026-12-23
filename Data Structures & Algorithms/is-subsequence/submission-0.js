class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */

    // what do we need to find?
    // does t contain all letters in order, inside t
    // search t if it contains all letters, loop through the whole word
    // each character we come accross increment a count and change what we are looking for

    isSubsequence(s, t) {
        if(t.length < 0 || s.length < 0) {
            return false
        }
        let count = 0
        for(let i = 0; i < t.length; i++) {
            if(t[i] === s[count]) {
                count++
            }
        }
        console.log(count)
        return count === s.length
    }
}
