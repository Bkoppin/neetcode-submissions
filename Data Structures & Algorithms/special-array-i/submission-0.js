class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    isArraySpecial(nums) {
        if(nums.length <= 1) {
            return true
        }
        let l = 0
        let r = 1
        while(r < nums.length) {
            if(nums[r]%2 === 0 && nums[l]%2 !== 0 ||
            nums[r]%2 !== 0 && nums[l]%2 === 0 ) {
                l++
                r++
            } else {
                return false
            }
        }
        return true
    }
}
