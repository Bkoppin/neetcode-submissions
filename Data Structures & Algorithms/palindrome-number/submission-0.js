class Solution {
    /**
     * @param {number} x
     * @return {boolean}
     */
    isPalindrome(x) {
        let string = x.toString()
        if(string.length <= 1) {
            return true
        }
        let l = 0
        let r = string.length - 1
        while(l < r) {
            if(string[r] !== string[l]) {
                return false
            }
            l++
            r--
        }
        return true
    }
}
