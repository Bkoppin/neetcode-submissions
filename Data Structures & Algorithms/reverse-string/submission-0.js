class Solution {
    /**
     * @param {character[]} s
     * @return {void} Do not return anything, modify s in-place instead.
     */
    reverseString(s) {
        let r = s.length - 1
        let l = 0;
        while(l < r) {
            let tmp = s[l]
            s[l] = s[r]
            s[r] = tmp
            l++
            r--
        }
        return s
    }
}
